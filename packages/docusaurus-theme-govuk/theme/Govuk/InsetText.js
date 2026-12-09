import clsx from 'clsx';

/**
 * @see https://design-system.service.gov.uk/components/inset-text/
 */
export default function InsetText({className, children}) {
  return <div className={clsx('govuk-inset-text', className)}>{children}</div>;
}
