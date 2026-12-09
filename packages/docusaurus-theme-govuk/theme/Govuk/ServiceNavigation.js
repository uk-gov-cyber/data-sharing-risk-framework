import {useEffect, useId, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import NavIcon from './NavIcon';
import useMediaQuery, {TABLET_AND_UP} from './useMediaQuery';

function ItemLabel({item}) {
  const label = item.icon ? (
    <span className="app-service-navigation__icon-label">
      <NavIcon name={item.icon} />
      <span className="app-service-navigation__icon-text">{item.label}</span>
    </span>
  ) : (
    item.label
  );
  return item.active ? (
    <strong className="govuk-service-navigation__active-fallback">
      {label}
    </strong>
  ) : (
    label
  );
}

/**
 * GOV.UK service navigation. The mobile menu toggle is implemented in React
 * instead of using the GOV.UK Frontend JavaScript, so it works with
 * client-side routing.
 *
 * @see https://design-system.service.gov.uk/components/service-navigation/
 *
 * @param {{
 *   serviceName?: string,
 *   serviceUrl?: string,
 *   items?: Array<{
 *     label: string,
 *     to?: string,
 *     href?: string,
 *     active?: boolean,
 *     end?: boolean,
 *     icon?: 'github',
 *   }>,
 * }} props Items with `end` are placed at the end of the navigation from
 *   tablet size up. Items with an `icon` show only the icon from tablet size
 *   up, with the label as its accessible name.
 */
export default function ServiceNavigation({serviceName, serviceUrl, items = []}) {
  const id = useId();
  const isDesktop = useMediaQuery(TABLET_AND_UP);
  const [expanded, setExpanded] = useState(false);
  const {pathname} = useLocation();

  // Close the mobile menu after navigating
  useEffect(() => setExpanded(false), [pathname]);

  if (!serviceName && items.length === 0) {
    return null;
  }

  // Before hydration the toggle stays hidden so the list is visible without
  // JavaScript, matching GOV.UK Frontend's progressive enhancement.
  const showToggle = isDesktop === false;
  const Wrapper = serviceName ? 'section' : 'div';

  return (
    <Wrapper
      className="govuk-service-navigation"
      {...(serviceName && {'aria-label': 'Service information'})}>
      <div className="govuk-width-container">
        <div className="govuk-service-navigation__container">
          {serviceName && (
            <span className="govuk-service-navigation__service-name">
              {serviceUrl ? (
                <Link to={serviceUrl} className="govuk-service-navigation__link">
                  {serviceName}
                </Link>
              ) : (
                serviceName
              )}
            </span>
          )}
          {items.length > 0 && (
            <nav aria-label="Menu" className="govuk-service-navigation__wrapper">
              <button
                type="button"
                className="govuk-service-navigation__toggle"
                aria-controls={id}
                aria-expanded={showToggle ? expanded : undefined}
                hidden={!showToggle}
                aria-hidden={!showToggle}
                onClick={() => setExpanded((value) => !value)}>
                Menu
              </button>
              <ul
                className="govuk-service-navigation__list"
                id={id}
                hidden={showToggle && !expanded}>
                {items.map((item, index) => (
                  <li
                    key={item.label}
                    className={clsx(
                      'govuk-service-navigation__item',
                      item.active && 'govuk-service-navigation__item--active',
                      item.end &&
                        !items[index - 1]?.end &&
                        'app-service-navigation__item--end',
                    )}>
                    <Link
                      className="govuk-service-navigation__link"
                      to={item.to}
                      href={item.href}
                      aria-current={item.active ? 'true' : undefined}>
                      <ItemLabel item={item} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
