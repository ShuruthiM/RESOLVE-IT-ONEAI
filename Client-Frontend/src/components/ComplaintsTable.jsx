import React from 'react';
import { StatusBadge, UrgencyBadge, AiVerifiedBadge } from './Badges';

const ComplaintsTable = ({ complaints, loading, selectedId, onSelect, onStatusChange, onDelete }) => {
  const avatarUrl = (name) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'U')}&size=32&background=2563eb&color=fff&rounded=true`;

  if (loading) return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <div style={{
        display: 'inline-block', width: 32, height: 32,
        border: '3px solid #1c2e4a', borderTopColor: '#3b82f6',
        borderRadius: '50%', animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: '#5a7090', marginTop: 10, fontSize: 14 }}>Loading complaints...</p>
    </div>
  );

  if (!complaints.length) return (
    <div style={{ padding: 40, textAlign: 'center', color: '#5a7090', fontSize: 14 }}>
      No complaints found
    </div>
  );

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#0d1525', borderBottom: '1px solid #1c2e4a' }}>
            {['ID', 'User', 'Issue', 'Status', 'Urgency', 'Segments', 'Actions'].map(h => (
              <th key={h} style={{
                padding: '12px 16px', textAlign: 'left',
                fontWeight: 600, color: '#5a7090',
                whiteSpace: 'nowrap', fontSize: 12,
                fontFamily: "'IBM Plex Mono', monospace",
                letterSpacing: '0.5px',
              }}>
                {h} {['ID', 'Issue', 'Status', 'Urgency', 'Segments'].includes(h) &&
                  <span style={{ color: '#243654', marginLeft: 2 }}>⇅</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => {
            const isSelected  = c.id === selectedId;
            const isAiVerified = c.status === 'verified' || c.ai_verified;
            return (
              <tr
                key={c.id}
                onClick={() => onSelect(c.id)}
                style={{
                  borderBottom: '1px solid #1c2e4a',
                  cursor: 'pointer',
                  background: isSelected ? 'rgba(37,99,235,0.09)' : '#0f1729',
                  transition: 'background 0.15s',
                  borderLeft: isSelected ? '3px solid #3b82f6' : '3px solid transparent',
                }}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = '#162038'; }}
                onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = '#0f1729'; }}
              >
                <td style={{ padding: '12px 16px', fontWeight: 600, color: '#3b82f6', fontFamily: "'IBM Plex Mono', monospace" }}>
                  #{c.id}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <img src={avatarUrl(c.user_name)} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} />
                    <span style={{ color: '#94a8c8', fontWeight: 500 }}>{c.user_name || `User-${c.user_id}`}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 16px', maxWidth: 260 }}>
                  <span style={{ color: '#eef2ff' }}>{c.description}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <StatusBadge status={c.status} />
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <UrgencyBadge urgency={c.urgency} />
                </td>
                <td style={{ padding: '12px 16px' }}>
                  {isAiVerified
                    ? <AiVerifiedBadge />
                    : <span style={{ color: '#5a7090', fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>{c.segments || 0}</span>
                  }
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', gap: 4 }} onClick={(e) => e.stopPropagation()}>
                    <ActionMenu id={c.id} status={c.status} onStatusChange={onStatusChange} onDelete={onDelete} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const ActionMenu = ({ id, status, onStatusChange, onDelete }) => {
  const [open, setOpen] = React.useState(false);
  const nextStatuses = ['Pending', 'Reviewed', 'Resolved', 'Rejected'].filter(s => s !== status);

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: '#162038',
          border: '1px solid #1c2e4a',
          borderRadius: 6, padding: '4px 10px',
          cursor: 'pointer', color: '#94a8c8', fontSize: 15,
          transition: 'background 0.15s',
        }}
        onMouseEnter={(e) => e.target.style.background = '#1a2845'}
        onMouseLeave={(e) => e.target.style.background = '#162038'}
      >
        ⋯
      </button>
      {open && (
        <div
          style={{
            position: 'absolute', right: 0, top: '100%', zIndex: 50,
            background: '#0f1729',
            border: '1px solid #243654',
            borderRadius: 10,
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            minWidth: 160, padding: 4,
          }}
          onMouseLeave={() => setOpen(false)}
        >
          {nextStatuses.map(s => (
            <button
              key={s}
              onClick={() => { onStatusChange(id, { status: s }); setOpen(false); }}
              style={{
                display: 'block', width: '100%', padding: '8px 14px',
                textAlign: 'left', background: 'none', border: 'none',
                cursor: 'pointer', fontSize: 13, color: '#94a8c8', borderRadius: 6,
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={(e) => { e.target.style.background = '#162038'; e.target.style.color = '#eef2ff'; }}
              onMouseLeave={(e) => { e.target.style.background = 'none';    e.target.style.color = '#94a8c8'; }}
            >
              Mark as {s}
            </button>
          ))}
          <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #1c2e4a' }} />
          <button
            onClick={() => { if (window.confirm('Delete this complaint?')) { onDelete(id); setOpen(false); } }}
            style={{
              display: 'block', width: '100%', padding: '8px 14px',
              textAlign: 'left', background: 'none', border: 'none',
              cursor: 'pointer', fontSize: 13, color: '#ef4444', borderRadius: 6,
            }}
            onMouseEnter={(e) => { e.target.style.background = 'rgba(239,68,68,0.10)'; }}
            onMouseLeave={(e) => { e.target.style.background = 'none'; }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ComplaintsTable;
