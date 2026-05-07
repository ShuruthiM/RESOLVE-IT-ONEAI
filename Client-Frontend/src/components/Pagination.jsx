const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, total, limit } = pagination;
  if (!totalPages || totalPages <= 1) return null;

  const from  = (page - 1) * limit + 1;
  const to    = Math.min(page * limit, total);
  const pages = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) pages.push(i);

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 20px',
      borderTop: '1px solid #1c2e4a',
      background: '#0d1525',
    }}>
      <span style={{
        fontSize: 13, color: '#5a7090',
        fontFamily: "'IBM Plex Mono', monospace",
      }}>
        Showing {from}–{to} of {total} complaints
      </span>
      <div style={{ display: 'flex', gap: 4 }}>
        <PBtn label="‹" disabled={page <= 1}          onClick={() => onPageChange(page - 1)} />
        {pages.map(p => (
          <PBtn key={p} label={p} active={p === page} onClick={() => onPageChange(p)} />
        ))}
        <PBtn label="›" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} />
      </div>
    </div>
  );
};

const PBtn = ({ label, active, disabled, onClick }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      width: 32, height: 32, borderRadius: 6,
      border: active ? 'none' : '1px solid #1c2e4a',
      background: active   ? '#2563eb'
                : disabled ? '#0d1525'
                :             '#162038',
      color: active   ? '#fff'
           : disabled ? '#243654'
           :             '#94a8c8',
      fontWeight: active ? 700 : 400,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontSize: 13,
      fontFamily: "'IBM Plex Mono', monospace",
      transition: 'background 0.15s',
    }}
    onMouseEnter={(e) => { if (!active && !disabled) e.target.style.background = '#1a2845'; }}
    onMouseLeave={(e) => { if (!active && !disabled) e.target.style.background = '#162038'; }}
  >
    {label}
  </button>
);

export default Pagination;
