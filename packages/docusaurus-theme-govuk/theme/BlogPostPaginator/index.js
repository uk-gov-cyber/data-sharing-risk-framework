import {Pagination} from '@theme/Govuk';

export default function BlogPostPaginator({prevItem, nextItem}) {
  return <Pagination previous={prevItem} next={nextItem} />;
}
