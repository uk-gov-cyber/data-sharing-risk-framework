import Tag from './Tag';

/**
 * @see https://design-system.service.gov.uk/components/phase-banner/
 */
export default function PhaseBanner({tag, children}) {
  return (
    <div className="govuk-phase-banner govuk-width-container">
      <p className="govuk-phase-banner__content">
        <Tag className="govuk-phase-banner__content__tag">{tag}</Tag>
        <span className="govuk-phase-banner__text">{children}</span>
      </p>
    </div>
  );
}
