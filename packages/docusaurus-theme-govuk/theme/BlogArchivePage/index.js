import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';

function groupByYear(posts) {
  const years = new Map();
  for (const post of posts) {
    const year = post.metadata.date.split('-')[0];
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years];
}

export default function BlogArchivePage({archive}) {
  const title = 'Archive';
  return (
    <>
      <PageMetadata title={title} />
      <Layout>
        <div className="govuk-width-container">
          <main className="govuk-main-wrapper">
            <h1 className="govuk-heading-xl">{title}</h1>
            {groupByYear(archive.blogPosts).map(([year, posts]) => (
              <section key={year}>
                <h2 className="govuk-heading-l">{year}</h2>
                <ul className="govuk-list govuk-list--spaced">
                  {posts.map((post) => (
                    <li key={post.metadata.permalink}>
                      <Link className="govuk-link" to={post.metadata.permalink}>
                        {post.metadata.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </main>
        </div>
      </Layout>
    </>
  );
}
