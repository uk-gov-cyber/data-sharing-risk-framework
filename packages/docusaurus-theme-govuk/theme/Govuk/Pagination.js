import Link from '@docusaurus/Link';
import {PaginationArrow} from './icons';

function PaginationLink({direction, item}) {
  const isPrev = direction === 'prev';
  return (
    <div className={`govuk-pagination__${direction}`}>
      <Link
        className="govuk-link govuk-pagination__link"
        to={item.permalink}
        rel={direction}>
        <PaginationArrow direction={direction} />
        <span className="govuk-pagination__link-title">
          {isPrev ? 'Previous' : 'Next'}
          <span className="govuk-visually-hidden"> page</span>
        </span>
        {item.title && (
          <>
            <span className="govuk-visually-hidden">:</span>
            <span className="govuk-pagination__link-label">{item.title}</span>
          </>
        )}
      </Link>
    </div>
  );
}

/**
 * Previous and next page links, using the "block" pagination variant intended
 * for content pages.
 *
 * @see https://design-system.service.gov.uk/components/pagination/
 *
 * @param {{previous?: {title: string, permalink: string}, next?: {title: string, permalink: string}}} props
 */
export default function Pagination({previous, next}) {
  if (!previous && !next) {
    return null;
  }
  return (
    <nav
      className="govuk-pagination govuk-pagination--block"
      aria-label="Pagination">
      {previous && <PaginationLink direction="prev" item={previous} />}
      {next && <PaginationLink direction="next" item={next} />}
    </nav>
  );
}
