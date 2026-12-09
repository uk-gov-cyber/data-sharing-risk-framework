import {useSidebarBreadcrumbs} from '@docusaurus/plugin-content-docs/client';
import {useHomePageRoute} from '@docusaurus/theme-common/internal';
import DocBreadcrumbsStructuredData from '@theme/DocBreadcrumbs/StructuredData';
import {Breadcrumbs} from '@theme/Govuk';

/**
 * GOV.UK breadcrumbs. Following GOV.UK guidance the current page is not
 * included.
 */
export default function DocBreadcrumbs() {
  const breadcrumbs = useSidebarBreadcrumbs();
  const homePageRoute = useHomePageRoute();

  if (!breadcrumbs) {
    return null;
  }

  const items = [
    ...(homePageRoute ? [{label: 'Home', href: '/'}] : []),
    ...breadcrumbs.slice(0, -1).map((item) => ({
      label: item.label,
      href:
        item.type === 'category' && item.linkUnlisted ? undefined : item.href,
    })),
  ];

  return (
    <>
      <DocBreadcrumbsStructuredData breadcrumbs={breadcrumbs} />
      {items.length > 0 && <Breadcrumbs items={items} collapseOnMobile />}
    </>
  );
}
