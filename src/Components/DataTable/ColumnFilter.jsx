import React from 'react';

export default function ColumnFilter({ column }) {
  const { filterValue, setFilter, preFilteredRows } = column;
  const count = preFilteredRows.length;

  return (
    <input
      className="form-control form-control-sm my-1 shadow-none"
      value={filterValue || ''}
      onChange={e => setFilter(e.target.value || undefined)}
      placeholder={`Filter ${count} records...`}
    />
  );
}
