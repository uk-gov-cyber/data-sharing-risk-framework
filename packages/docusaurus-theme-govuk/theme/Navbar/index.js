import {useThemeConfig} from '@docusaurus/theme-common';
import {isSamePath} from '@docusaurus/theme-common/internal';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {Header, PhaseBanner, ServiceNavigation} from '@theme/Govuk';

function isActiveLink(item, pathname, withBaseUrl) {
  if (item.activeBaseRegex) {
    return new RegExp(item.activeBaseRegex).test(pathname);
  }
  const base = item.activeBasePath ?? item.to;
  if (!base) {
    return false;
  }
  const path = withBaseUrl(base);
  if (path === withBaseUrl('/')) {
    return pathname === path;
  }
  return pathname === path || pathname.startsWith(path.replace(/\/?$/, '/'));
}

// The docs version to link to: the one containing the current page, or the
// latest version.
function getVersion(allDocsData, pluginId = 'default', pathname) {
  const versions = allDocsData[pluginId]?.versions ?? [];
  return (
    versions.find((version) =>
      version.docs.some((doc) => isSamePath(doc.path, pathname)),
    ) ??
    versions.find((version) => version.isLast) ??
    versions[0]
  );
}

function resolveDocsItem(item, version, pathname) {
  const currentDoc = version?.docs.find((doc) => isSamePath(doc.path, pathname));

  if (item.type === 'docSidebar') {
    const sidebar = version?.sidebars?.[item.sidebarId];
    if (!sidebar?.link) {
      throw new Error(
        `docusaurus-theme-govuk: navbar item uses sidebar "${item.sidebarId}", which does not exist or has no docs`,
      );
    }
    return {
      label: item.label ?? sidebar.link.label,
      to: sidebar.link.path,
      active: currentDoc?.sidebar === item.sidebarId,
    };
  }

  const doc = version?.docs.find((d) => d.id === item.docId);
  if (!doc) {
    throw new Error(
      `docusaurus-theme-govuk: navbar item uses doc "${item.docId}", which does not exist`,
    );
  }
  return {
    label: item.label ?? doc.id,
    to: doc.path,
    active:
      isSamePath(doc.path, pathname) ||
      (!!doc.sidebar && currentDoc?.sidebar === doc.sidebar),
  };
}

/**
 * Replaces the classic navbar with the GOV.UK header, service navigation and
 * an optional phase banner.
 *
 * Reads `themeConfig.navbar.title`, `themeConfig.govuk` and these
 * `themeConfig.navbar.items` types:
 *
 * - links, with `to` or `href`
 * - `docSidebar`: links to the first doc in a sidebar, and is active on any
 *   doc in it
 * - `doc`: links to a doc, and is active on any doc in the same sidebar
 *
 * Items with `position: 'right'` are placed at the end of the service
 * navigation. Items with `icon: 'github'` show the GitHub logo, with the label
 * as its accessible name.
 */
export default function Navbar() {
  const {navbar, govuk} = useThemeConfig();
  const {pathname} = useLocation();
  const {withBaseUrl} = useBaseUrlUtils();
  const allDocsData = useAllDocsData();

  const items = navbar.items.flatMap((item) => {
    const common = {end: item.position === 'right', icon: item.icon};
    if (item.type === 'docSidebar' || item.type === 'doc') {
      const version = getVersion(allDocsData, item.docsPluginId, pathname);
      return [{...resolveDocsItem(item, version, pathname), ...common}];
    }
    if (item.label && (item.to || item.href)) {
      return [
        {
          label: item.label,
          to: item.to,
          href: item.href,
          active: isActiveLink(item, pathname, withBaseUrl),
          ...common,
        },
      ];
    }
    return [];
  });

  return (
    <div className="app-site-header">
      <Header
        title={navbar.title}
        homepageUrl="/"
        govukBranding={govuk.govukBranding}
      />
      <ServiceNavigation
        serviceName={govuk.serviceName}
        serviceUrl={govuk.serviceUrl}
        items={items}
      />
      {govuk.phaseBanner && (
        <PhaseBanner tag={govuk.phaseBanner.tag}>
          <span dangerouslySetInnerHTML={{__html: govuk.phaseBanner.text}} />
        </PhaseBanner>
      )}
    </div>
  );
}
