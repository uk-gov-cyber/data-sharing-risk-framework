import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {GovukCrown, OglLogo} from './icons';

const OGL_URL =
  'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/';
const CROWN_COPYRIGHT_URL =
  'https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/';

function Html({html}) {
  return <span dangerouslySetInnerHTML={{__html: html}} />;
}

/**
 * @see https://design-system.service.gov.uk/components/footer/
 *
 * @param {{
 *   links?: Array<{label: string, to?: string, href?: string}>,
 *   licence?: 'ogl' | string | false,
 *   copyright?: 'crown' | string | false,
 *   govukBranding?: boolean,
 * }} props `licence` and `copyright` may be HTML strings.
 */
export default function Footer({
  links = [],
  licence = 'ogl',
  copyright,
  govukBranding,
}) {
  return (
    <footer className="govuk-footer">
      <div className="govuk-width-container">
        {govukBranding && <GovukCrown className="govuk-footer__crown" />}
        <div className="govuk-footer__meta">
          <div className="govuk-footer__meta-item govuk-footer__meta-item--grow">
            {links.length > 0 && (
              <>
                <h2 className="govuk-visually-hidden">Support links</h2>
                <ul className="govuk-footer__inline-list">
                  {links.map((link) => (
                    <li
                      key={link.label}
                      className="govuk-footer__inline-list-item">
                      <Link
                        className="govuk-footer__link"
                        to={link.to}
                        href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {licence === 'ogl' ? (
              <>
                <OglLogo className="govuk-footer__licence-logo" />
                <span className="govuk-footer__licence-description">
                  All content is available under the{' '}
                  <a className="govuk-footer__link" href={OGL_URL} rel="license">
                    Open Government Licence v3.0
                  </a>
                  , except where otherwise stated
                </span>
              </>
            ) : (
              licence && (
                <span className="govuk-footer__licence-description">
                  <Html html={licence} />
                </span>
              )
            )}
          </div>
          {copyright && (
            <div className="govuk-footer__meta-item">
              {copyright === 'crown' ? (
                <a
                  className={clsx(
                    'govuk-footer__link',
                    'govuk-footer__copyright-logo',
                  )}
                  href={CROWN_COPYRIGHT_URL}>
                  © Crown copyright
                </a>
              ) : (
                <Html html={copyright} />
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
