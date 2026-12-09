import Tag from '@theme/Tag';

export default function TagsListInline({tags}) {
  return (
    <div className="app-tags">
      <span className="govuk-visually-hidden">Tags:</span>
      <ul className="govuk-list app-tags__list">
        {tags.map((tag) => (
          <li key={tag.permalink}>
            <Tag {...tag} />
          </li>
        ))}
      </ul>
    </div>
  );
}
