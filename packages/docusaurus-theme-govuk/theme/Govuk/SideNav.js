import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {isSamePath} from '@docusaurus/theme-common/internal';
import {isActiveSidebarItem} from '@docusaurus/plugin-content-docs/client';

function SideNavItems({items, activePath}) {
  return (
    <ul className="app-side-nav__list">
      {items.map((item, index) => (
        <SideNavItem key={index} item={item} activePath={activePath} />
      ))}
    </ul>
  );
}

function SideNavItem({item, activePath}) {
  if (item.type === 'html') {
    return (
      <li
        className="app-side-nav__item"
        dangerouslySetInnerHTML={{__html: item.value}}
      />
    );
  }

  const isCurrent = isSamePath(item.href, activePath);

  if (item.type === 'category') {
    return (
      <li className="app-side-nav__section">
        <h2 className="app-side-nav__heading">
          {item.href ? (
            <Link
              className="govuk-link govuk-link--no-visited-state"
              to={item.href}
              aria-current={isCurrent ? 'page' : undefined}>
              {item.label}
            </Link>
          ) : (
            item.label
          )}
        </h2>
        <SideNavItems items={item.items} activePath={activePath} />
      </li>
    );
  }

  return (
    <li
      className={clsx(
        'app-side-nav__item',
        isActiveSidebarItem(item, activePath) && 'app-side-nav__item--current',
      )}>
      <Link
        className="app-side-nav__link govuk-link govuk-link--no-visited-state"
        to={item.href}
        aria-current={isCurrent ? 'page' : undefined}>
        {item.label}
      </Link>
    </li>
  );
}

/**
 * Side navigation for a Docusaurus docs sidebar, styled after the
 * GOV.UK Design System website's sub navigation. Categories are always
 * expanded.
 */
export default function SideNav({items, activePath, label = 'Pages in this section'}) {
  return (
    <nav className="app-side-nav" aria-label={label}>
      <SideNavItems items={items} activePath={activePath} />
    </nav>
  );
}
