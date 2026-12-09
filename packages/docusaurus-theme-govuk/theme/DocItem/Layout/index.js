import {useDoc} from '@docusaurus/plugin-content-docs/client';
import ContentVisibility from '@theme/ContentVisibility';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import DocItemContent from '@theme/DocItem/Content';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocVersionBanner from '@theme/DocVersionBanner';

/**
 * Single column doc page. The page's table of contents is rendered as a
 * GOV.UK style "Contents" list beneath the title by DocItem/Content.
 */
export default function DocItemLayout({children}) {
  const {metadata} = useDoc();
  return (
    <div className="app-doc">
      <ContentVisibility metadata={metadata} />
      <DocVersionBanner />
      <DocBreadcrumbs />
      <article className="app-doc__article">
        <DocVersionBadge />
        <DocItemContent>{children}</DocItemContent>
        <DocItemFooter />
      </article>
      <DocItemPaginator />
    </div>
  );
}
