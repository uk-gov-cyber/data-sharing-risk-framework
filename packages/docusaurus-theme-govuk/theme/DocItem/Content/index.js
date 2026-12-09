import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import MDXContent from '@theme/MDXContent';
import {ContentsList} from '@theme/Govuk';
import DocTocContext from '@theme/Govuk/DocTocContext';

/**
 * Renders the doc without Infima's `.markdown` class so GOV.UK Frontend
 * typography applies. The "Contents" list is placed after the page title:
 * MDXComponents renders it after the `<header>` that Docusaurus wraps around
 * a Markdown h1, or it is rendered here for front matter titles.
 */
export default function DocItemContent({children}) {
  const {metadata, frontMatter, contentTitle, toc} = useDoc();
  const showToc = !frontMatter.hide_table_of_contents;
  const syntheticTitle =
    !frontMatter.hide_title && typeof contentTitle === 'undefined'
      ? metadata.title
      : null;

  return (
    <div className={`${ThemeClassNames.docs.docMarkdown} app-prose`}>
      {syntheticTitle && (
        <>
          <header>
            <h1 className="govuk-heading-xl">{syntheticTitle}</h1>
          </header>
          {showToc && <ContentsList toc={toc} />}
        </>
      )}
      <DocTocContext.Provider value={showToc && !syntheticTitle ? toc : null}>
        <MDXContent>{children}</MDXContent>
      </DocTocContext.Provider>
    </div>
  );
}
