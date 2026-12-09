// @ts-check
const {themes: prismThemes} = require('prism-react-renderer');
const demoteExtraH1s = require('./src/remark/demote-extra-h1s');

const repoUrl = 'https://github.com/uk-gov-cyber/data-sharing-risk-framework';

// PR previews are built with BASE_URL set to their own subpath
// (see .github/workflows/preview.yml).
const isPreview = Boolean(process.env.BASE_URL);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Data Sharing Risk Framework',
  tagline:
    'A set of tools to help organisations assess the risk of sharing data',

  url: 'https://uk-gov-cyber.github.io',
  baseUrl: process.env.BASE_URL || '/data-sharing-risk-framework/',
  // Keep PR previews out of search engines
  noIndex: isPreview,
  organizationName: 'uk-gov-cyber',
  projectName: 'data-sharing-risk-framework',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en-GB',
    locales: ['en-GB'],
  },

  markdown: {
    // Parse .md files as CommonMark rather than MDX, so plain Markdown
    // doesn't need escaping. Use .mdx for files that need components.
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Serve docs from the site root, e.g. /introduction
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: `${repoUrl}/edit/main/`,
          beforeDefaultRemarkPlugins: [demoteExtraH1s],
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          blogTitle: 'Blog',
          blogDescription: 'News and updates about the Data Sharing Risk Framework',
          blogSidebarTitle: 'All posts',
          editUrl: `${repoUrl}/edit/main/`,
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
      }),
    ],
  ],

  plugins: [
    [
      'docusaurus-plugin-sass',
      {
        sassOptions: {
          quietDeps: true,
        },
      },
    ],
  ],

  themes: ['docusaurus-theme-govuk'],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Data Sharing Risk Framework',
        // Each docs tab is a sidebar defined in sidebars.js. Items with
        // `position: 'right'` sit at the right of the navigation.
        items: [
          {type: 'docSidebar', sidebarId: 'introduction', label: 'Introduction'},
          {type: 'docSidebar', sidebarId: 'dataModel', label: 'Data model'},
          {type: 'docSidebar', sidebarId: 'glossary', label: 'Glossary'},
          {to: '/blog', label: 'Blog', position: 'right'},
          {
            href: repoUrl,
            label: 'GitHub repository',
            icon: 'github',
            position: 'right',
          },
        ],
      },
      footer: {
        links: [
          {href: repoUrl, label: 'GitHub repository'},
          {href: 'mailto:NSDC@dsit.gov.uk', label: 'Contact'},
        ],
      },
      govuk: {
        phaseBanner: {
          tag: 'Beta',
          text: 'This framework is in development. Your <a class="govuk-link" href="mailto:NSDC@dsit.gov.uk">feedback</a> will help us to improve it.',
        },
        licence: 'ogl',
        copyright: 'crown',
      },
      prism: {
        theme: prismThemes.github,
      },
    }),
};

module.exports = config;
