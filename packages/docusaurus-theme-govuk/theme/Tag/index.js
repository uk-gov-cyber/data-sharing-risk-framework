import Link from '@docusaurus/Link';
import {Tag as GovukTag} from '@theme/Govuk';

export default function Tag({permalink, label, count, description}) {
  return (
    <Link
      href={permalink}
      title={description}
      className="app-tag-link govuk-link--no-visited-state">
      <GovukTag colour="grey">
        {label}
        {count !== undefined && <> ({count})</>}
      </GovukTag>
    </Link>
  );
}
