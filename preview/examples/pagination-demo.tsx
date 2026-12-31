import { useState } from 'react';
import { Pagination } from '@wavegroup/design-system';

export default function Example() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <Pagination
      current={page}
      pageSize={pageSize}
      total={240}
      selectedCount={0}
      onChange={(nextPage, nextSize) => { setPage(nextPage); setPageSize(nextSize); }}
    />
  );
}
