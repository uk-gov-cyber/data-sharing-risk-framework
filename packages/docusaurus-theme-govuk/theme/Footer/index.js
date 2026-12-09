import {useThemeConfig} from '@docusaurus/theme-common';
import {Footer as GovukFooter} from '@theme/Govuk';

/**
 * Replaces the classic footer with the GOV.UK footer.
 *
 * Links come from `themeConfig.footer.links`. Columns are flattened into a
 * single inline list. The copyright comes from `themeConfig.govuk.copyright`
 * ('crown' or HTML), falling back to `themeConfig.footer.copyright`.
 */
export default function Footer() {
  const {footer, govuk} = useThemeConfig();
  const links = (footer?.links ?? [])
    .flatMap((link) => link.items ?? [link])
    .filter((link) => link.label && (link.to || link.href));

  return (
    <GovukFooter
      links={links}
      licence={govuk.licence}
      copyright={govuk.copyright ?? footer?.copyright}
      govukBranding={govuk.govukBranding}
    />
  );
}
