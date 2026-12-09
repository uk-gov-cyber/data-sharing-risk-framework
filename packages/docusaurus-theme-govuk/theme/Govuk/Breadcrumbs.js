import clsx from 'clsx';
import Link from '@docusaurus/Link';

/**
 * @see https://design-system.service.gov.uk/components/breadcrumbs/
 *
 * @param {{items: Array<{label: string, href?: string}>, collapseOnMobile?: boolean}} props
 */
export default function Breadcrumbs({items, collapseOnMobile, className}) {
  return (
    <nav
      className={clsx(
        'govuk-breadcrumbs',
        collapseOnMobile && 'govuk-breadcrumbs--collapse-on-mobile',
        className,
      )}
      aria-label="Breadcrumb">
      <ol className="govuk-breadcrumbs__list">
        {items.map((item, index) => (
          <li key={index} className="govuk-breadcrumbs__list-item">
            {item.href ? (
              <Link className="govuk-breadcrumbs__link" to={item.href}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
