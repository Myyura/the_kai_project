import React, {useEffect, useRef} from 'react';
import useDocumentColorMode from '@site/src/components/Chemistry/useDocumentColorMode';
import {markdownToHtml, renderMathInContainer, renderSmilesInContainer} from './markdownRenderer';

// React owns only the outer element. Editing or saving another field must not
// replace the KaTeX and SMILES nodes rendered inside it.
export default function MarkdownPreview({markdown, ...props}) {
  const ref = useRef(null);
  const colorMode = useDocumentColorMode();

  useEffect(() => {
    const container = ref.current;
    container.innerHTML = markdownToHtml(markdown);
    void renderMathInContainer(container);
    void renderSmilesInContainer(container, colorMode);
  }, [markdown, colorMode]);

  return <div {...props} ref={ref} />;
}
