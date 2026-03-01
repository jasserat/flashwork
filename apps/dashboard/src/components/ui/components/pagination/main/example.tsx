'use client';
import { useState } from 'react';
import { PaginationMain } from '.';

export const PaginationMainExample = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  return (
    <PaginationMain
      paginationSection={{
        displayedButtons: 6,
        page: page,
        pages: 20,
        setPage: setPage,
      }}
      paginationDetails={{
        from: 1,
        to: 8,
        itemsPerPageList: [5, 10, 15, 20],
        itemsPerPageSelected: perPage,
        totalItems: 50,
        onChangeItemsPerPage: setPerPage,
      }}
    />
  );
};
