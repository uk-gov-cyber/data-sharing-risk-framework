import clsx from 'clsx';

/**
 * @see https://design-system.service.gov.uk/components/tag/
 *
 * @param {{colour?: 'grey'|'green'|'turquoise'|'blue'|'light-blue'|'purple'|'pink'|'red'|'orange'|'yellow'}} props
 */
export default function Tag({colour, className, children}) {
  return (
    <strong
      className={clsx('govuk-tag', colour && `govuk-tag--${colour}`, className)}>
      {children}
    </strong>
  );
}
