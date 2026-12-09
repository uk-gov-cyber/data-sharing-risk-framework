import {Pagination} from '@theme/Govuk';

export default function BlogListPaginator({metadata}) {
  const {previousPage, nextPage} = metadata;
  return (
    <Pagination
      previous={previousPage && {title: 'Newer posts', permalink: previousPage}}
      next={nextPage && {title: 'Older posts', permalink: nextPage}}
    />
  );
}
