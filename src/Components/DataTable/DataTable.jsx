import React, { useMemo, useState } from 'react';
import { useTable, useSortBy, useFilters, useGlobalFilter, usePagination, useRowSelect } from 'react-table';
import GlobalFilter from './GlobalFilter';
import ColumnFilter from './ColumnFilter';
import { IndeterminateCheckbox } from './IndeterminateCheckbox';
import Pagination from './Pagination';
import { mockData } from '../../data/mockData';
import './DataTable.scss';
import { Filter, Download, RefreshCw } from 'lucide-react';

export default function DataTable() {
  const data = useMemo(() => mockData, []);
  const [exportLoading, setExportLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const columns = useMemo(() => [
    { Header: 'First Name', accessor: 'firstName', Filter: ColumnFilter },
    { Header: 'Last Name', accessor: 'lastName', Filter: ColumnFilter },
    { Header: 'Age', accessor: 'age', Filter: ColumnFilter },
    { Header: 'Status', accessor: 'status', Filter: ColumnFilter,
      Cell: ({ value }) => (
        <span className={`badge ${value === 'Active' ? 'bg-success' : value === 'Inactive' ? 'bg-danger' : 'bg-warning text-dark'} badge-animated`}>
          {value}
        </span>
      )
    },
    { Header: 'Visits', accessor: 'visits', Filter: ColumnFilter },
    { Header: 'Progress', accessor: 'progress', Filter: ColumnFilter,
      Cell: ({ value }) => (
        <div className="progress" style={{ height: '10px' }}>
          <div className="progress-bar progress-gradient" role="progressbar" style={{ width: `${value}%` }}></div>
        </div>
      )
    }
  ], []);

  const defaultColumn = useMemo(() => ({ Filter: ColumnFilter }), []);

  const {
    getTableProps, getTableBodyProps, headerGroups, prepareRow, page,
    canPreviousPage, canNextPage, pageOptions, pageCount, gotoPage, nextPage, previousPage,
    setPageSize, state, setGlobalFilter, selectedFlatRows, toggleAllRowsSelected
  } = useTable(
    { columns, data, defaultColumn, initialState: { pageIndex: 0, pageSize: 10 } },
    useFilters, useGlobalFilter, useSortBy, usePagination, useRowSelect,
    hooks => {
      hooks.visibleColumns.push(cols => [{ id: 'selection', Header: ({ getToggleAllRowsSelectedProps }) => (<IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />), Cell: ({ row }) => (<IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />) }, ...cols]);
    }
  );

  const { globalFilter, pageIndex, pageSize } = state;

  const exportToCSV = () => { /* same as previous */ };
  const refreshData = () => { setRefreshing(true); toggleAllRowsSelected(false); setTimeout(() => setRefreshing(false), 800); };

  return (
    <div className="data-table-container">
      <div className="card shadow-sm border-0 rounded-card">
        <div className="card-header gradient-header py-3 border-bottom d-flex justify-content-between align-items-center">
          <h5 className="text-white mb-0 d-flex align-items-center"><Filter size={18} className="me-2" />Interactive Table</h5>
          <GlobalFilter globalFilter={globalFilter} setGlobalFilter={setGlobalFilter} />
        </div>
        <div className="card-body">
          <div className="d-flex justify-content-between mb-3 flex-wrap">
            <div className="d-flex align-items-center">
              <select className="form-select form-select-sm me-2" value={pageSize} onChange={e => setPageSize(Number(e.target.value))} style={{ width: 'auto' }}>
                {[10,20,30,40,50].map(size => <option key={size} value={size}>Show {size}</option>)}
              </select>
              {selectedFlatRows.length > 0 && <span className="text-muted small">{selectedFlatRows.length} row(s) selected</span>}
            </div>
            <div className="d-flex">
              <button className="btn btn-sm btn-outline-secondary me-2 floating-btn" onClick={refreshData} disabled={refreshing}><RefreshCw size={16} className={`me-1 ${refreshing ? 'spin' : ''}`} /> Refresh</button>
              <button className="btn btn-sm btn-outline-primary floating-btn" onClick={exportToCSV} disabled={exportLoading}><Download size={16} className="me-1" /> {exportLoading ? 'Exporting...' : 'Export CSV'}</button>
            </div>
          </div>
          <div className="table-responsive">
            <table {...getTableProps()} className="table table-hover">
              <thead>
                {headerGroups.map(headerGroup => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map(column => (
                      <th {...column.getHeaderProps(column.getSortByToggleProps())} className="align-middle">
                        <div className="d-flex align-items-center justify-content-between">
                          {column.render('Header')}
                          <span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
                        </div>
                        <div>{column.canFilter ? column.render('Filter') : null}</div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody {...getTableBodyProps()}>
                {page.map(row => { prepareRow(row); return <tr {...row.getRowProps()} className={row.isSelected ? 'table-primary' : ''}>{row.cells.map(cell => <td {...cell.getCellProps()}>{cell.render('Cell')}</td>)}</tr>; })}
              </tbody>
            </table>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap">
            <div className="text-muted small">Showing page {pageIndex+1} of {pageOptions.length} ({data.length} total records)</div>
            <Pagination {...{ pageIndex, pageCount, canNextPage, canPreviousPage, gotoPage, nextPage, previousPage }} />
          </div>
        </div>
      </div>
    </div>
  );
}
