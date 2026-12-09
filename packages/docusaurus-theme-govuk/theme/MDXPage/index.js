import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ContentVisibility from '@theme/ContentVisibility';
import DocTocContext from '@theme/Govuk/DocTocContext';

/**
 * Standalone Markdown pages (src/pages/*.md), laid out in a GOV.UK
 * two-thirds column with a "Contents" list after the title.
 */
export default function MDXPage({content: MDXPageContent}) {
  const {metadata, assets} = MDXPageContent;
  const {title, description, frontMatter} = metadata;
  const {keywords, wrapperClassName, hide_table_of_contents} = frontMatter;

  return (
    <HtmlClassNameProvider
      className={`${wrapperClassName ?? ThemeClassNames.wrapper.mdxPages} ${ThemeClassNames.page.mdxPage}`}>
      <Layout>
        <PageMetadata
          title={title}
          description={description}
          keywords={keywords}
          image={assets.image ?? frontMatter.image}
        />
        <div className="govuk-width-container">
          <main className="govuk-main-wrapper">
            <div className="govuk-grid-row">
              <div className="govuk-grid-column-two-thirds-from-desktop">
                <ContentVisibility metadata={metadata} />
                <article className="app-prose">
                  <DocTocContext.Provider
                    value={hide_table_of_contents ? null : MDXPageContent.toc}>
                    <MDXContent>
                      <MDXPageContent />
                    </MDXContent>
                  </DocTocContext.Provider>
                </article>
              </div>
            </div>
          </main>
        </div>
      </Layout>
    </HtmlClassNameProvider>
  );
}
