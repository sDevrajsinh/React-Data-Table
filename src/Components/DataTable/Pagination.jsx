import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';

export default function Pagination({ 
  pageIndex, pageCount, canNextPage, canPreviousPage, gotoPage, nextPage, previousPage 
}) {
  const pagesToShow = 5;
  return (
    <ul className="pagination pagination-sm mb-0">
      <li className={`page-item ${!canPreviousPage ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
          <ChevronsLeft size={16} />
        </button>
      </li>
      <li className={`page-item ${!canPreviousPage ? 'disabled' : ''}`}>
        <button className="page-link" onClick={previousPage} disabled={!canPreviousPage}>
          <ChevronLeft size={16} />
        </button>
      </li>
      {Array.from({ length: pageCount > pagesToShow ? pagesToShow : pageCount }).map((_, i) => {
        const pageNum = pageIndex - 2 + i;
        if (pageNum < 0 || pageNum >= pageCount) return null;
        return (
          <li key={pageNum} className={`page-item ${pageIndex === pageNum ? 'active' : ''}`}>
            <button className="page-link" onClick={() => gotoPage(pageNum)}>
              {pageNum + 1}
            </button>
          </li>
        );
      })}
      <li className={`page-item ${!canNextPage ? 'disabled' : ''}`}>
        <button className="page-link" onClick={nextPage} disabled={!canNextPage}>
          <ChevronRight size={16} />
        </button>
      </li>
      <li className={`page-item ${!canNextPage ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
          <ChevronsRight size={16} />
        </button>
      </li>
    </ul>
  );
}
