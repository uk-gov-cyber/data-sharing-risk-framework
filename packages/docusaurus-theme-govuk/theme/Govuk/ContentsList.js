/**
 * "Contents" list of headings on the current page, as used on GOV.UK
 * guidance pages.
 *
 * @param {{toc: Array<{id: string, value: string, level: number}>, minLevel?: number, maxLevel?: number}} props
 *   `toc` is the Docusaurus table of contents, where `value` is HTML.
 */
export default function ContentsList({toc, minLevel = 2, maxLevel = 2}) {
  const items = toc.filter(
    (item) => item.level >= minLevel && item.level <= maxLevel,
  );
  if (items.length === 0) {
    return null;
  }
  return (
    <nav className="app-contents-list" aria-label="Contents">
      <h2 className="app-contents-list__title">Contents</h2>
      <ol className="app-contents-list__list">
        {items.map((item) => (
          <li key={item.id} className="app-contents-list__item">
            <a
              className="govuk-link app-contents-list__link"
              href={`#${item.id}`}
              dangerouslySetInnerHTML={{__html: item.value}}
            />
          </li>
        ))}
      </ol>
    </nav>
  );
}
