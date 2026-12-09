import {processAdmonitionProps} from '@docusaurus/theme-common';
import {InsetText, NotificationBanner, WarningText} from '@theme/Govuk';

/**
 * Maps Docusaurus admonitions to GOV.UK components:
 *
 * - note, info, tip: inset text
 * - warning, caution, danger: warning text
 * - important: notification banner
 * - success: success notification banner
 */
export default function Admonition(unprocessedProps) {
  const {type, title, children} = processAdmonitionProps(unprocessedProps);

  switch (type) {
    case 'warning':
    case 'caution':
    case 'danger':
      return (
        <WarningText iconFallbackText={title ? undefined : 'Warning'}>
          {title && <p className="govuk-body govuk-!-font-weight-bold">{title}</p>}
          {children}
        </WarningText>
      );
    case 'important':
    case 'success':
      return (
        <NotificationBanner type={type} title={title}>
          {children}
        </NotificationBanner>
      );
    default:
      return (
        <InsetText>
          {title && <p className="govuk-body govuk-!-font-weight-bold">{title}</p>}
          {children}
        </InsetText>
      );
  }
}
