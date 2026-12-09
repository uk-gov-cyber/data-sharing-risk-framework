const path = require('path');

/**
 * docusaurus-theme-govuk
 *
 * Layers the GOV.UK Design System (govuk-frontend) on top of
 * @docusaurus/theme-classic by overriding a small set of layout components
 * and mapping Markdown elements to GOV.UK Frontend classes.
 *
 * @param {import('@docusaurus/types').LoadContext} context
 * @param {{injectStyles?: boolean}} options
 * @returns {import('@docusaurus/types').Plugin}
 */
module.exports = function themeGovuk(context, options = {}) {
  const {injectStyles = true} = options;

  return {
    name: 'docusaurus-theme-govuk',

    getThemePath() {
      return path.resolve(__dirname, 'theme');
    },

    getClientModules() {
      // Sites that need to configure GOV.UK Frontend Sass settings can turn
      // this off and `@use` the partials from their own stylesheet instead.
      return injectStyles ? [path.resolve(__dirname, 'css/index.scss')] : [];
    },
  };
};

module.exports.validateOptions = ({options = {}}) => {
  if (
    options.injectStyles !== undefined &&
    typeof options.injectStyles !== 'boolean'
  ) {
    throw new Error(
      'docusaurus-theme-govuk: `injectStyles` option must be a boolean',
    );
  }
  return options;
};

module.exports.validateThemeConfig = ({themeConfig}) => {
  const govuk = themeConfig.govuk ?? {};
  return {
    ...themeConfig,
    govuk: {
      // Only set `govukBranding` to true if your site is on a GOV.UK domain.
      // It enables the GOV.UK logo in the header and the crown in the footer.
      govukBranding: false,
      serviceName: undefined,
      serviceUrl: undefined,
      phaseBanner: undefined,
      licence: 'ogl',
      copyright: undefined,
      ...govuk,
    },
  };
};
