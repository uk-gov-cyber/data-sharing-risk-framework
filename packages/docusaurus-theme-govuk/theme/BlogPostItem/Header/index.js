import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {usePluralForm} from '@docusaurus/theme-common';

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function useReadingTime(readingTime) {
  const {selectMessage} = usePluralForm();
  const minutes = Math.ceil(readingTime);
  return selectMessage(minutes, `${minutes} minute read|${minutes} minutes read`);
}

/**
 * Post title, then the date, reading time and authors as GOV.UK metadata.
 */
export default function BlogPostItemHeader() {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {permalink, title, date, readingTime, authors} = metadata;
  const readingTimeText = useReadingTime(readingTime ?? 0);
  const authorNames = authors.map((author) => author.name).filter(Boolean);

  return (
    <header className="app-blog__header">
      {isBlogPostPage ? (
        <h1 className="govuk-heading-xl">{title}</h1>
      ) : (
        <h2 className="govuk-heading-l">
          <Link className="govuk-link govuk-link--no-visited-state" to={permalink}>
            {title}
          </Link>
        </h2>
      )}
      <p className="govuk-body-s app-blog__meta">
        <time dateTime={date}>{formatDate(date)}</time>
        {readingTime !== undefined && <> · {readingTimeText}</>}
        {authorNames.length > 0 && <> · By {authorNames.join(', ')}</>}
      </p>
    </header>
  );
}
