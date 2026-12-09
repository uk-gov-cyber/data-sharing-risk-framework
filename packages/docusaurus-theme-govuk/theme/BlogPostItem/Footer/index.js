import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import TagsListInline from '@theme/TagsListInline';

export default function BlogPostItemFooter() {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {tags, title, editUrl, hasTruncateMarker, permalink} = metadata;
  const truncated = !isBlogPostPage && hasTruncateMarker;
  const showEditLink = isBlogPostPage && editUrl;

  if (tags.length === 0 && !truncated && !showEditLink) {
    return null;
  }

  return (
    <footer className={isBlogPostPage ? 'app-doc__footer' : undefined}>
      {tags.length > 0 && <TagsListInline tags={tags} />}
      {truncated && (
        <p className="govuk-body">
          <Link className="govuk-link" to={permalink}>
            Read more<span className="govuk-visually-hidden"> about {title}</span>
          </Link>
        </p>
      )}
      {showEditLink && (
        <p className="govuk-body-s">
          <a
            className="govuk-link"
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer">
            Edit this post (opens in new tab)
          </a>
        </p>
      )}
    </footer>
  );
}
