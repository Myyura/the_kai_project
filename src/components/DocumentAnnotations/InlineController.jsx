import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {createPortal} from 'react-dom';
import {FaNoteSticky} from 'react-icons/fa6';
import {
  canonicalizeAnnotationText,
  findAnnotationTextOffsets,
} from '@site/src/services/annotationTextMatch';
import {getContainedSelectionRange} from '@site/src/services/annotationSelection';
import {useDocumentAnnotations} from './context';
import styles from './styles.module.css';

const SOURCE_LINE_ATTRIBUTE = 'data-kl';
const BLOCK_SELECTOR = `[${SOURCE_LINE_ATTRIBUTE}]`;

const getLine = (element) => Number(element?.getAttribute(SOURCE_LINE_ATTRIBUTE)) || 1;

const shouldIgnoreTextNode = (node) => Boolean(
  node.parentElement?.closest?.('.katex-mathml, script, style, [hidden]')
);

const getRenderableTextModel = (block) => {
  const textNodes = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  let node;
  let fullText = '';

  while ((node = walker.nextNode())) {
    if (shouldIgnoreTextNode(node)) continue;
    textNodes.push({
      node,
      start: fullText.length,
      end: fullText.length + node.nodeValue.length,
    });
    fullText += node.nodeValue;
  }

  return {fullText, textNodes};
};

const hashText = (value) => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `v1-${(hash >>> 0).toString(36)}`;
};

const computeDocumentHash = (blocks) => {
  const source = blocks
    .map(({line, fullText}) => (
      `${line}:${canonicalizeAnnotationText(fullText)}`
    ))
    .join('\n');
  return hashText(source);
};

const findTextRange = ({fullText, textNodes}, exact) => {
  if (!exact) return null;
  const offsets = findAnnotationTextOffsets(fullText, exact);
  const ranges = offsets.map(({start, end}) => {
    const startNode = textNodes.find((item) => start >= item.start && start < item.end);
    const endNode = textNodes.find((item) => end > item.start && end <= item.end);
    if (!startNode || !endNode) return null;

    const range = document.createRange();
    range.setStart(startNode.node, start - startNode.start);
    range.setEnd(endNode.node, end - endNode.start);
    return range;
  }).filter(Boolean);

  return ranges.find((range) => Array.from(range.getClientRects()).some((rect) => (
    rect.width > 0 && rect.height > 0
  ))) || ranges[0] || null;
};

const getRenderableSelectionText = (block, range) => {
  const {textNodes} = getRenderableTextModel(block);
  let selected = '';

  textNodes.forEach(({node}) => {
    try {
      if (!range.intersectsNode(node)) return;
    } catch {
      return;
    }
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
    selected += node.nodeValue.slice(start, end);
  });

  return canonicalizeAnnotationText(selected);
};

const resolveAnnotation = (blocks, annotation) => {
  const candidates = blocks
    .map((model) => ({model, range: findTextRange(model, annotation.exact)}))
    .filter((candidate) => candidate.range)
    .sort((a, b) => {
      const lineDistance = Math.abs(a.model.line - annotation.line) - Math.abs(b.model.line - annotation.line);
      if (lineDistance !== 0) return lineDistance;
      return a.model.fullText.length - b.model.fullText.length;
    });
  const block = candidates[0]?.model.block || null;
  const range = candidates[0]?.range || null;
  const currentLine = candidates[0]?.model.line ?? null;
  return {
    found: Boolean(block),
    block,
    range,
    currentLine,
    moved: Boolean(block && currentLine !== annotation.line),
  };
};

const resolveDocumentAnnotations = (container, annotations) => {
  if (!container) return {resolved: {}, documentHash: ''};
  // Reuse one text snapshot for matching, ordering, and hashing in this pass.
  const blocks = Array.from(container.querySelectorAll(BLOCK_SELECTOR), (block) => ({
    block,
    line: getLine(block),
    ...getRenderableTextModel(block),
  }));
  return {
    documentHash: computeDocumentHash(blocks),
    resolved: Object.fromEntries(annotations.map((annotation) => [
      annotation.id,
      resolveAnnotation(blocks, annotation),
    ])),
  };
};

export default function InlineAnnotationController() {
  const {
    enabled,
    annotations,
    activeId,
    setSelectionDraft,
    dismissSelection,
    composerOpen,
    setDocumentHash,
    setResolutions,
    focusAnnotation,
    registerFocusHandler,
  } = useDocumentAnnotations();
  const [container, setContainer] = useState(null);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    const next = document.querySelector('.theme-doc-markdown');
    setContainer(next || null);
  }, []);

  const {resolved, documentHash} = useMemo(
    () => resolveDocumentAnnotations(container, annotations),
    [annotations, container],
  );

  const updateMarkerPositions = useCallback(() => {
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const positioned = annotations.map((annotation) => {
      const resolution = resolved[annotation.id];
      if (!resolution?.block) return null;
      const rangeRect = resolution.range?.getClientRects?.()[0];
      const rect = rangeRect && rangeRect.height > 0
        ? rangeRect
        : resolution.block.getBoundingClientRect();
      return {
        id: annotation.id,
        title: annotation.title,
        top: rect.top - containerRect.top + Math.min(10, rect.height / 2),
        left: container.clientWidth + 4,
      };
    }).filter(Boolean).sort((a, b) => a.top - b.top);

    let previousTop = -Infinity;
    setMarkers(positioned.map((marker) => {
      const top = Math.max(marker.top, previousTop + 28);
      previousTop = top;
      return {...marker, top};
    }));
  }, [annotations, container, resolved]);

  useEffect(() => {
    if (!container) return undefined;
    setDocumentHash(documentHash);
    setResolutions(Object.fromEntries(Object.entries(resolved).map(([id, value]) => [id, {
      found: value.found,
      currentLine: value.currentLine,
      moved: value.moved,
    }])));

    const previousPosition = container.style.position;
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    updateMarkerPositions();

    const resizeObserver = typeof ResizeObserver === 'function'
      ? new ResizeObserver(updateMarkerPositions)
      : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', updateMarkerPositions);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateMarkerPositions);
      container.style.position = previousPosition;
    };
  }, [container, documentHash, resolved, setDocumentHash, setResolutions, updateMarkerPositions]);

  useEffect(() => {
    if (!container || !enabled) return undefined;

    let pendingFrame = null;
    const scheduleSelectionUpdate = (callback) => {
      if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = null;
        callback();
      });
    };

    const captureSelection = () => {
      scheduleSelectionUpdate(() => {
        if (composerOpen) return;
        const selection = window.getSelection();
        const range = getContainedSelectionRange(selection, container);
        if (!range) {
          dismissSelection();
          return;
        }

        const startElement = range.startContainer.nodeType === Node.TEXT_NODE
          ? range.startContainer.parentElement
          : range.startContainer;
        const endElement = range.endContainer.nodeType === Node.TEXT_NODE
          ? range.endContainer.parentElement
          : range.endContainer;
        const startBlock = startElement?.closest?.(BLOCK_SELECTOR);
        const endBlock = endElement?.closest?.(BLOCK_SELECTOR);
        if (!startBlock || startBlock !== endBlock) {
          dismissSelection();
          return;
        }

        const exact = getRenderableSelectionText(startBlock, range);
        if (!exact) {
          dismissSelection();
          return;
        }
        const rect = range.getBoundingClientRect();
        setSelectionDraft({
          exact,
          line: getLine(startBlock),
          rect: {
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
          },
        });
      });
    };

    const dismissInvalidSelection = () => {
      scheduleSelectionUpdate(() => {
        if (composerOpen) return;
        const selection = window.getSelection();
        const range = getContainedSelectionRange(selection, container);
        if (!range) {
          dismissSelection();
        }
      });
    };

    container.addEventListener('mouseup', captureSelection);
    container.addEventListener('touchend', captureSelection);
    container.addEventListener('keyup', captureSelection);
    document.addEventListener('selectionchange', dismissInvalidSelection);
    return () => {
      if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
      container.removeEventListener('mouseup', captureSelection);
      container.removeEventListener('touchend', captureSelection);
      container.removeEventListener('keyup', captureSelection);
      document.removeEventListener('selectionchange', dismissInvalidSelection);
    };
  }, [
    composerOpen,
    container,
    dismissSelection,
    enabled,
    setSelectionDraft,
  ]);

  useEffect(() => {
    if (!container || typeof CSS === 'undefined' || !CSS.highlights || typeof Highlight === 'undefined') {
      return undefined;
    }
    const ranges = Object.values(resolved).map((item) => item.range).filter(Boolean);
    if (ranges.length > 0) CSS.highlights.set('kai-annotations', new Highlight(...ranges));
    else CSS.highlights.delete('kai-annotations');

    const activeRange = activeId ? resolved[activeId]?.range : null;
    if (activeRange) CSS.highlights.set('kai-active-annotation', new Highlight(activeRange));
    else CSS.highlights.delete('kai-active-annotation');

    return () => {
      CSS.highlights.delete('kai-annotations');
      CSS.highlights.delete('kai-active-annotation');
    };
  }, [activeId, container, resolved]);

  useEffect(() => registerFocusHandler((annotationId) => {
    const resolution = resolved[annotationId];
    resolution?.block?.scrollIntoView({behavior: 'smooth', block: 'center'});
  }), [registerFocusHandler, resolved]);

  useEffect(() => {
    if (!container) return undefined;
    const handleClick = (event) => {
      for (const annotation of annotations) {
        const range = resolved[annotation.id]?.range;
        if (!range) continue;
        const hit = Array.from(range.getClientRects()).some((rect) => (
          event.clientX >= rect.left && event.clientX <= rect.right
          && event.clientY >= rect.top && event.clientY <= rect.bottom
        ));
        if (hit) {
          event.preventDefault();
          focusAnnotation(annotation.id, {openMobile: window.innerWidth <= 996});
          return;
        }
      }
    };
    container.addEventListener('click', handleClick);
    return () => container.removeEventListener('click', handleClick);
  }, [annotations, container, focusAnnotation, resolved]);

  if (!container || markers.length === 0) return null;

  return createPortal(
    <div className={styles.markerLayer} aria-hidden="false">
      {markers.map((marker) => (
        <button
          key={marker.id}
          type="button"
          className={`${styles.annotationMarker} ${activeId === marker.id ? styles.annotationMarkerActive : ''}`}
          style={{top: marker.top, left: marker.left}}
          onClick={() => focusAnnotation(marker.id, {openMobile: window.innerWidth <= 996})}
          aria-label={marker.title}>
          <FaNoteSticky aria-hidden="true" />
        </button>
      ))}
    </div>,
    container
  );
}
