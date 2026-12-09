import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import {Details, SideNav} from '@theme/Govuk';

// A side navigation with a single page in it would only link to itself
function hasSideNav(sidebar) {
  return (
    !!sidebar &&
    (sidebar.items.length > 1 || sidebar.items[0]?.type === 'category')
  );
}

/**
 * Two column docs layout: side navigation and page content. On mobile the
 * side navigation is collapsed into a details component above the content.
 * Sidebars with only one page get a single column.
 */
export default function DocRootLayout({children}) {
  const sidebar = useDocsSidebar();
  const {pathname} = useLocation();
  const showSideNav = hasSideNav(sidebar);

  return (
    <div className="govuk-width-container">
      <div
        className={clsx(
          'app-docs-layout',
          !showSideNav && 'app-docs-layout--single',
        )}>
        {showSideNav && (
          <aside className="app-docs-layout__sidebar">
            <div className="app-docs-layout__mobile-nav">
              <Details summary="Pages in this section">
                <SideNav items={sidebar.items} activePath={pathname} />
              </Details>
            </div>
            <div className="app-docs-layout__desktop-nav">
              <SideNav items={sidebar.items} activePath={pathname} />
            </div>
          </aside>
        )}
        <main className="govuk-main-wrapper app-docs-layout__main">
          {children}
        </main>
      </div>
    </div>
  );
}
