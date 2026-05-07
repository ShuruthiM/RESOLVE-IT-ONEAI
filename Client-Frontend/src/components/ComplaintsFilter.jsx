import React, { useState } from 'react';

const STATUSES  = ['All', 'Pending', 'Reviewed', 'Resolved', 'Rejected', 'verified'];
const TYPES     = ['Any', 'Item damaged', 'Missing parts', 'Wrong product delivered', 'Quality not good', 'Other'];
const URGENCIES = ['Any', 'High', 'Medium', 'Low', 'Normal'];

const Select = ({ value, onChange, options, label }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 6,
    background: '#162038',
    border: '1px solid #1c2e4a',
    borderRadius: 8, padding: '7px 12px', fontSize: 13,
  }}>
    <span style={{ color: '#5a7090', fontWeight: 500 }}>{label}</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        border: 'none', outline: 'none', fontSize: 13,
        color: '#94a8c8', cursor: 'pointer',
        background: 'transparent',
      }}
    >
      {options.map(o => <option key={o} value={o} style={{ background: '#0f1729', color: '#eef2ff' }}>{o}</option>)}
    </select>
  </div>
);

const ComplaintsFilter = ({ filters, onFilterChange }) => {
  const [searchInput, setSearchInput] = useState(filters.search || '');

  const handleSearch = () => onFilterChange({ search: searchInput });
  const handleKeyDown = (e) => { if (e.key === 'Enter') handleSearch(); };

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      flexWrap: 'wrap', padding: '16px 20px',
      background: '#0d1525',
      borderBottom: '1px solid #1c2e4a',
    }}>
      <span style={{ fontSize: 13, color: '#5a7090', fontWeight: 600 }}>Filter:</span>

      <Select label="Status"  value={filters.status  || 'All'} onChange={(v) => onFilterChange({ status:  v === 'All' ? '' : v })} options={STATUSES}  />
      <Select label="Type"    value={filters.type    || 'Any'} onChange={(v) => onFilterChange({ type:    v === 'Any' ? '' : v })} options={TYPES}     />
      <Select label="Urgency" value={filters.urgency || 'Any'} onChange={(v) => onFilterChange({ urgency: v === 'Any' ? '' : v })} options={URGENCIES} />

      <div style={{
        display: 'flex', alignItems: 'center',
        border: '1px solid #1c2e4a', borderRadius: 8,
        overflow: 'hidden', marginLeft: 'auto',
      }}>
        <input
          type="text"
          placeholder="Search complaints..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            border: 'none', outline: 'none',
            padding: '7px 12px', fontSize: 13,
            color: '#eef2ff',
            background: '#162038',
            width: 190,
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: '7px 16px',
            background: '#2563eb',
            color: '#fff', border: 'none',
            cursor: 'pointer', fontSize: 13, fontWeight: 600,
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => e.target.style.background = '#3b82f6'}
          onMouseLeave={(e) => e.target.style.background = '#2563eb'}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default ComplaintsFilter;
