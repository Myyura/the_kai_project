/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {useWindowSize} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ContentVisibility from '@theme/ContentVisibility';
import {
  AnnotationSidebar,
  DocumentAnnotationsProvider,
  DocumentChangeNotice,
  InlineAnnotationController,
  MobileAnnotationAccess,
} from '@site/src/components/DocumentAnnotations';
import {useAuth} from '@site/src/hooks/useAuth';
import {getCanonicalDocumentId} from '@site/src/services/documentIdentity';
import type {Props} from '@theme/DocItem/Layout';

import styles from './styles.module.css';

/**
 * Decide if the toc should be rendered, on mobile or desktop viewports
 */
function useDocTOC() {
  const {frontMatter, toc} = useDoc();
  const windowSize = useWindowSize();

  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;

  const mobile = canRender ? <DocItemTOCMobile /> : undefined;

  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;

  return {
    hidden,
    mobile,
    desktop,
  };
}

export default function DocItemLayout({children}: Props): ReactNode {
  const docTOC = useDocTOC();
  const {metadata} = useDoc();
  const docId = getCanonicalDocumentId(metadata);
  const {user} = useAuth();
  // Keep pending note saves, annotation drafts and undo history with their owner.
  return (
    <DocumentAnnotationsProvider key={`${docId}:${user?.id ?? ''}`} docId={docId}>
      <div className="row">
        <div className={clsx('col', !docTOC.hidden && styles.docItemCol)}>
          <ContentVisibility metadata={metadata} />
          <DocVersionBanner />
          <div className={styles.docItemContainer}>
            <article>
              <DocBreadcrumbs />
              <DocVersionBadge />
              {docTOC.mobile}
              <DocumentChangeNotice />
              <DocItemContent>{children}</DocItemContent>
              <InlineAnnotationController />
              <DocItemFooter />
            </article>
            <DocItemPaginator />
          </div>
        </div>
        {docTOC.desktop && (
          <div className="col col--3">
            <div className={styles.docRightRail}>
              <div className={styles.tocPane}>{docTOC.desktop}</div>
              <AnnotationSidebar />
            </div>
          </div>
        )}
      </div>
      <MobileAnnotationAccess />
    </DocumentAnnotationsProvider>
  );
}
