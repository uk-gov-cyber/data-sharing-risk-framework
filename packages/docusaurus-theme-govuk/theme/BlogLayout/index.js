import clsx from 'clsx';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';

/**
 * Two column blog layout, matching DocRoot/Layout: a side navigation listing
 * posts, and the page content. The `toc` prop is ignored, as blog posts show
 * a "Contents" list beneath the title instead.
 */
export default function BlogLayout({sidebar, toc, children, ...layoutProps}) {
  const hasSidebar = sidebar && sidebar.items.length > 0;
  return (
    <Layout {...layoutProps}>
      <div className="govuk-width-container">
        <div
          className={clsx(
            'app-docs-layout',
            !hasSidebar && 'app-docs-layout--single',
          )}>
          {hasSidebar && <BlogSidebar sidebar={sidebar} />}
          <main className="govuk-main-wrapper app-docs-layout__main">
            <div className="app-doc app-blog">{children}</div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
