import {useLocation} from '@docusaurus/router';
import {useVisibleBlogSidebarItems} from '@docusaurus/plugin-content-blog/client';
import {Details, SideNav} from '@theme/Govuk';

/**
 * Lists recent posts using the same side navigation as docs. On mobile it is
 * collapsed into a details component above the content.
 */
export default function BlogSidebar({sidebar}) {
  const {pathname} = useLocation();
  const posts = useVisibleBlogSidebarItems(sidebar?.items ?? []);
  if (posts.length === 0) {
    return null;
  }
  const items = [
    {
      type: 'category',
      label: sidebar.title,
      items: posts.map((post) => ({
        type: 'link',
        label: post.title,
        href: post.permalink,
      })),
    },
  ];
  return (
    <aside className="app-docs-layout__sidebar">
      <div className="app-docs-layout__mobile-nav">
        <Details summary={sidebar.title}>
          <SideNav items={items} activePath={pathname} label={sidebar.title} />
        </Details>
      </div>
      <div className="app-docs-layout__desktop-nav">
        <SideNav items={items} activePath={pathname} label={sidebar.title} />
      </div>
    </aside>
  );
}
