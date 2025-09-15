import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

export default function GlobalFilter({ globalFilter, setGlobalFilter }) {
  const [value, setValue] = useState(globalFilter || '');

  useEffect(() => {
    const timeout = setTimeout(() => setGlobalFilter(value || undefined), 300);
    return () => clearTimeout(timeout);
  }, [value, setGlobalFilter]);

  return (
    <div className="input-group global-search">
      <span className="input-group-text bg-light border-end-0">
        <Search size={18} className="text-primary" />
      </span>
      <input
        className="form-control border-start-0 ps-0"
        value={value || ''}
        onChange={e => setValue(e.target.value)}
        placeholder="Search all columns..."
      />
    </div>
  );
}
