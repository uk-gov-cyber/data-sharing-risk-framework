import clsx from 'clsx';
import Link from '@docusaurus/Link';

function StartIcon() {
  return (
    <svg
      className="govuk-button__start-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="17.5"
      height="19"
      viewBox="0 0 33 40"
      aria-hidden="true"
      focusable="false">
      <path fill="currentColor" d="M0 0h13l20 20-20 20H0l20-20z" />
    </svg>
  );
}

/**
 * Renders a link styled as a button when `to` or `href` is set, otherwise a
 * `<button>`.
 *
 * @see https://design-system.service.gov.uk/components/button/
 *
 * @param {{variant?: 'secondary'|'warning'|'inverse', isStartButton?: boolean}} props
 */
export default function Button({
  to,
  href,
  variant,
  isStartButton,
  className,
  children,
  ...props
}) {
  const classes = clsx(
    'govuk-button',
    variant && `govuk-button--${variant}`,
    isStartButton && 'govuk-button--start',
    className,
  );
  const content = (
    <>
      {children}
      {isStartButton && <StartIcon />}
    </>
  );

  if (to || href) {
    return (
      <Link
        to={to}
        href={href}
        role="button"
        draggable="false"
        className={classes}
        {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
