/**
 * @see https://design-system.service.gov.uk/components/warning-text/
 */
export default function WarningText({iconFallbackText = 'Warning', children}) {
  return (
    <div className="govuk-warning-text">
      <span className="govuk-warning-text__icon" aria-hidden="true">
        !
      </span>
      <div className="govuk-warning-text__text">
        <span className="govuk-visually-hidden">{iconFallbackText}</span>
        {children}
      </div>
    </div>
  );
}
