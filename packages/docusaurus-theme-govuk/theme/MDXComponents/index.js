import {useContext} from 'react';
import clsx from 'clsx';
import MDXComponents from '@theme-init/MDXComponents';
import {
  Button,
  ContentsList,
  Details,
  InsetText,
  NotificationBanner,
  Tag,
  WarningText,
} from '@theme/Govuk';
import DocTocContext from '@theme/Govuk/DocTocContext';

function withClassName(Component, className) {
  return function GovukElement(props) {
    return (
      <Component {...props} className={clsx(className, props.className)} />
    );
  };
}

function heading(as, className) {
  const Heading = MDXComponents[as];
  return withClassName(Heading, className);
}

function Header(props) {
  const toc = useContext(DocTocContext);
  return (
    <>
      <header {...props} />
      {toc && <ContentsList toc={toc} />}
    </>
  );
}

function Table(props) {
  return (
    <div className="app-table-wrapper">
      <table {...props} className={clsx('govuk-table', props.className)} />
    </div>
  );
}

function Ul({className, ...props}) {
  const Base = MDXComponents.ul;
  // Leave task lists (- [ ] item) unstyled
  const isTaskList = className?.includes('contains-task-list');
  return (
    <Base
      {...props}
      className={clsx(
        'govuk-list',
        !isTaskList && 'govuk-list--bullet',
        className,
      )}
    />
  );
}

export default {
  ...MDXComponents,
  header: Header,
  h1: heading('h1', 'govuk-heading-xl'),
  h2: heading('h2', 'govuk-heading-l'),
  h3: heading('h3', 'govuk-heading-m'),
  h4: heading('h4', 'govuk-heading-s'),
  h5: heading('h5', 'govuk-heading-s'),
  h6: heading('h6', 'govuk-heading-s'),
  p: withClassName('p', 'govuk-body'),
  a: withClassName(MDXComponents.a, 'govuk-link'),
  ul: Ul,
  ol: withClassName('ol', 'govuk-list govuk-list--number'),
  blockquote: withClassName('blockquote', 'govuk-inset-text'),
  hr: withClassName(
    'hr',
    'govuk-section-break govuk-section-break--l govuk-section-break--visible',
  ),
  table: Table,
  caption: withClassName('caption', 'govuk-table__caption govuk-table__caption--m'),
  thead: withClassName('thead', 'govuk-table__head'),
  tbody: withClassName('tbody', 'govuk-table__body'),
  tr: withClassName('tr', 'govuk-table__row'),
  th: withClassName('th', 'govuk-table__header'),
  td: withClassName('td', 'govuk-table__cell'),

  // GOV.UK components available in MDX without importing them
  Button,
  Details,
  InsetText,
  NotificationBanner,
  Tag,
  WarningText,
};
