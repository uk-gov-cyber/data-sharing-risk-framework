import {useId} from 'react';
import clsx from 'clsx';

/**
 * @see https://design-system.service.gov.uk/components/notification-banner/
 */
export default function NotificationBanner({
  title,
  type,
  titleHeadingLevel = 2,
  children,
}) {
  const id = useId();
  const success = type === 'success';
  const Title = `h${titleHeadingLevel}`;
  return (
    <div
      className={clsx(
        'govuk-notification-banner',
        success && 'govuk-notification-banner--success',
      )}
      role={success ? 'alert' : 'region'}
      aria-labelledby={id}>
      <div className="govuk-notification-banner__header">
        <Title className="govuk-notification-banner__title" id={id}>
          {title ?? (success ? 'Success' : 'Important')}
        </Title>
      </div>
      <div className="govuk-notification-banner__content">{children}</div>
    </div>
  );
}
