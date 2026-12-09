import {blogPostContainerID} from '@docusaurus/utils-common';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import MDXContent from '@theme/MDXContent';
import {ContentsList} from '@theme/Govuk';

export default function BlogPostItemContent({children}) {
  const {isBlogPostPage, toc, frontMatter} = useBlogPost();
  return (
    <div
      // This ID is used for the feed generation to locate the main content
      id={isBlogPostPage ? blogPostContainerID : undefined}
      className="app-prose">
      {isBlogPostPage && !frontMatter.hide_table_of_contents && (
        <ContentsList toc={toc} />
      )}
      <MDXContent>{children}</MDXContent>
    </div>
  );
}
