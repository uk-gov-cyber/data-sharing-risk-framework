import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';
import {Tag} from '@theme/Govuk';

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function DocItemFooter() {
  const {metadata} = useDoc();
  const {editUrl, lastUpdatedAt, lastUpdatedBy, tags} = metadata;

  if (!editUrl && !lastUpdatedAt && !lastUpdatedBy && tags.length === 0) {
    return null;
  }

  return (
    <footer className="app-doc__footer">
      {tags.length > 0 && (
        <ul className="govuk-list app-doc__tags">
          {tags.map((tag) => (
            <li key={tag.permalink}>
              <Link to={tag.permalink} className="govuk-link">
                <Tag colour="grey">{tag.label}</Tag>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {(lastUpdatedAt || lastUpdatedBy) && (
        <p className="govuk-body-s app-doc__last-updated">
          Last updated
          {lastUpdatedAt && (
            <>
              {' '}
              <time dateTime={new Date(lastUpdatedAt).toISOString()}>
                {formatDate(lastUpdatedAt)}
              </time>
            </>
          )}
          {lastUpdatedBy && <> by {lastUpdatedBy}</>}
        </p>
      )}
      {editUrl && (
        <p className="govuk-body-s">
          <a
            className="govuk-link"
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer">
            Edit this page (opens in new tab)
          </a>
        </p>
      )}
    </footer>
  );
}
