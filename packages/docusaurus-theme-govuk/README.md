# docusaurus-theme-govuk

A [Docusaurus](https://docusaurus.io) theme that makes a classic Docusaurus site
look and feel like a GOV.UK documentation site, using
[GOV.UK Frontend](https://frontend.design-system.service.gov.uk/) v6.

It sits on top of `@docusaurus/theme-classic`, so docs, sidebars, versioning,
search plugins and so on keep working. It replaces the layout components with
GOV.UK Design System components and maps Markdown to GOV.UK Frontend classes.

| Docusaurus                    | GOV.UK Design System                                |
| ----------------------------- | --------------------------------------------------- |
| Navbar                        | Generic header (or GOV.UK header), service navigation, phase banner |
| Footer                        | Footer, with Open Government Licence and copyright  |
| Skip to content               | Skip link                                           |
| Docs sidebar                  | Side navigation (details component on mobile), hidden for single-page sidebars |
| Table of contents             | "Contents" list beneath the page title              |
| Breadcrumbs                   | Breadcrumbs                                         |
| Previous / next               | Pagination (block variant)                          |
| `:::note`, `:::info`, `:::tip`| Inset text                                          |
| `:::warning`, `:::danger`     | Warning text                                        |
| `:::important`                | Notification banner                                 |
| Headings, paragraphs, lists, tables, blockquotes, rules | GOV.UK typography, table, inset text, section break |
| 404 page                      | Page not found pattern                              |
| Blog list, post, tag and archive pages | GOV.UK typography, side navigation of posts, tags, pagination |

## GOV.UK branding

The GOV.UK logo, crown and the GDS Transport typeface
[must only be used on GOV.UK domains](https://design-system.service.gov.uk/styles/typeface/).
By default this theme uses the
[generic header](https://design-system.service.gov.uk/components/generic-header/),
no crown and Arial. If your site is on a GOV.UK domain, set
`govukBranding: true` (and see [Sass settings](#sass-settings) for the font).

## Installation

The theme needs Sass support, provided by `docusaurus-plugin-sass`.

```sh
npm install docusaurus-theme-govuk docusaurus-plugin-sass sass
```

(To copy the theme into another repository instead, copy this directory into
your site, for example as `packages/docusaurus-theme-govuk`, and add it as an
[npm workspace](https://docs.npmjs.com/cli/using-npm/workspaces).)

```js
// docusaurus.config.js
export default {
  presets: [['classic', {/* ... */}]],
  plugins: [['docusaurus-plugin-sass', {sassOptions: {quietDeps: true}}]],
  themes: ['docusaurus-theme-govuk'],
  themeConfig: {
    // GOV.UK Frontend has no dark mode
    colorMode: {disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'My documentation', // shown in the header
      items: [
        // Supported types: links (`to` or `href`), `docSidebar` and `doc`.
        // Dropdowns and other item types are ignored.
        {type: 'docSidebar', sidebarId: 'guides', label: 'Guides'},
        {type: 'doc', docId: 'reference/index', label: 'Reference'},
        // `position: 'right'` puts items at the end of the navigation
        {to: '/blog', label: 'Blog', position: 'right'},
        // `icon: 'github'` shows the GitHub logo, with `label` as its
        // accessible name. In the mobile menu the label is shown too.
        {
          href: 'https://github.com/org/repo',
          label: 'GitHub repository',
          icon: 'github',
          position: 'right',
        },
      ],
    },
    footer: {
      // Shown as a single inline list. Columns are flattened.
      links: [{href: 'https://github.com/org/repo', label: 'GitHub'}],
    },
    govuk: {
      govukBranding: false,
      serviceName: undefined, // optional service name in the service navigation
      serviceUrl: undefined,
      phaseBanner: {
        tag: 'Beta',
        text: 'This is a new service. Your <a class="govuk-link" href="/feedback">feedback</a> will help us to improve it.',
      },
      licence: 'ogl', // 'ogl', an HTML string, or false
      copyright: 'crown', // 'crown', an HTML string, or false. Defaults to footer.copyright
    },
  },
};
```

## Using GOV.UK components

`Button`, `Details`, `InsetText`, `NotificationBanner`, `Tag` and `WarningText`
are available in MDX without importing them:

```mdx
<WarningText>You can be fined up to £5,000 if you do not register.</WarningText>

<Details summary="Help with nationality">...</Details>
```

All components, including `Header`, `Footer`, `ServiceNavigation`,
`Pagination` and `SideNav`, can be imported in pages:

```jsx
import {Button, InsetText} from '@theme/Govuk';
```

## Sass settings

The stylesheet is split so that GOV.UK Frontend can be configured:

- `css/_govuk.scss`: GOV.UK Frontend, with Docusaurus-friendly defaults
- `css/_infima.scss`: stops Infima (classic's CSS framework) conflicting with GOV.UK Frontend
- `css/_docusaurus.scss`: styles for the docs layout, side navigation and contents list (classes prefixed `app-`)

To change [GOV.UK Frontend settings](https://frontend.design-system.service.gov.uk/sass-api-reference/),
stop the theme injecting its stylesheet and load the partials from your own:

```js
themes: [['docusaurus-theme-govuk', {injectStyles: false}]],
presets: [['classic', {theme: {customCss: './src/css/govuk.scss'}}]],
```

```scss
// src/css/govuk.scss
@use "docusaurus-theme-govuk/css/govuk" with (
  $govuk-page-width: 1200px,
  // Only on GOV.UK domains:
  $govuk-font-family: ("GDS Transport", arial, sans-serif)
);
@use "docusaurus-theme-govuk/css/docusaurus";
```

## Customising components

Every component can be [swizzled](https://docusaurus.io/docs/swizzling) as
usual. Components in `theme/Govuk` take plain props and don't depend on
Docusaurus data, so they can be reused or replaced independently of the
components that adapt Docusaurus to them (`theme/Navbar`, `theme/Footer`,
`theme/DocRoot/Layout` and so on).
