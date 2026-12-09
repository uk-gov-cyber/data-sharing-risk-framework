import {Pagination} from '@theme/Govuk';

export default function DocPaginator({previous, next}) {
  return <Pagination previous={previous} next={next} />;
}
