import Link from '@docusaurus/Link';
import {GovukLogo} from './icons';

/**
 * GOV.UK header (when `govukBranding` is set) or the generic header for sites
 * that are not on a GOV.UK domain.
 *
 * @see https://design-system.service.gov.uk/components/header/
 * @see https://design-system.service.gov.uk/components/generic-header/
 */
export default function Header({homepageUrl = '/', title, govukBranding}) {
  if (govukBranding) {
    return (
      <header className="govuk-header" data-module="govuk-header">
        <div className="govuk-header__container govuk-width-container">
          <div className="govuk-header__logo">
            <Link to={homepageUrl} className="govuk-header__homepage-link">
              <GovukLogo className="govuk-header__logotype" />
              {title && (
                <span className="govuk-header__product-name">{title}</span>
              )}
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="govuk-generic-header">
      <div className="govuk-generic-header__container govuk-width-container">
        <div className="govuk-generic-header__logo">
          <Link to={homepageUrl} className="govuk-generic-header__homepage-link">
            {title}
          </Link>
        </div>
      </div>
    </header>
  );
}
