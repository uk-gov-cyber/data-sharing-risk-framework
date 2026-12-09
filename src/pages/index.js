import Link from '@docusaurus/Link';
import {useDocsData} from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme/Layout';
import {Button} from '@theme/Govuk';

// Docs sections link to the first page of their sidebar (see sidebars.js),
// so pages can be added, renamed and reordered without breaking these links.
const sections = [
  {
    sidebarId: 'introduction',
    title: 'Introduction',
    description:
      'What the Data Sharing Risk Framework is, and how to start using it.',
  },
  {
    sidebarId: 'dataModel',
    title: 'Data model',
    description:
      'How decisions are structured, and the core elements of the framework.',
  },
  {
    sidebarId: 'glossary',
    title: 'Glossary',
    description: 'Definitions of the terms used throughout the framework.',
  },
  {
    to: '/demo',
    title: 'Demo',
    description: 'See the framework in use.',
  },
];

function useSidebarLink(sidebarId) {
  const {versions} = useDocsData(undefined);
  const version = versions.find((v) => v.isLast) ?? versions[0];
  return version.sidebars[sidebarId].link.path;
}

function SidebarLink({sidebarId, children}) {
  return (
    <Link className="govuk-link" to={useSidebarLink(sidebarId)}>
      {children}
    </Link>
  );
}

export default function Home() {
  const introductionPath = useSidebarLink('introduction');
  return (
    <Layout description="A set of tools to help organisations assess the risk of sharing data">
      <div className="govuk-width-container">
        <main className="govuk-main-wrapper govuk-main-wrapper--l">
          <div className="govuk-grid-row">
            <div className="govuk-grid-column-two-thirds">
              <h1 className="govuk-heading-xl">Data Sharing Risk Framework</h1>
              <p className="govuk-body-l">
                A toolkit to help organisations make data-sharing decisions
                that are explicit, consistent and non-arbitrary, so data can
                be shared quickly and protected equivalently wherever it goes.
              </p>
              <Button to={introductionPath} isStartButton>
                Read the introduction
              </Button>
            </div>
          </div>

          <hr className="govuk-section-break govuk-section-break--l govuk-section-break--visible" />

          <h2 className="govuk-heading-l">Documentation</h2>
          <div className="govuk-grid-row">
            {sections.map((section) => (
              <div
                key={section.title}
                className="govuk-grid-column-one-quarter-from-desktop">
                <h3 className="govuk-heading-m">
                  {section.sidebarId ? (
                    <SidebarLink sidebarId={section.sidebarId}>
                      {section.title}
                    </SidebarLink>
                  ) : (
                    <Link className="govuk-link" to={section.to}>
                      {section.title}
                    </Link>
                  )}
                </h3>
                <p className="govuk-body">{section.description}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </Layout>
  );
}
