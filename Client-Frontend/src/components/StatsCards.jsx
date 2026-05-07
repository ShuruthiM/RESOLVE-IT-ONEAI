const StatsCards = ({ stats }) => {
  if (!stats) return null;

  const pending  = stats.byStatus?.find(s => s.status === 'Pending')?.count  || 0;
  const reviewed = stats.byStatus?.find(s => s.status === 'Reviewed')?.count || 0;
  const high     = stats.byUrgency?.find(s => s.urgency === 'High')?.count   || 0;

  const cards = [
    { label: 'Total Complaints', value: stats.total || 0, icon: '📋', accent: '#3b82f6',  dim: 'rgba(37,99,235,0.12)'  },
    { label: 'Pending Review',   value: pending,           icon: '⏳', accent: '#f59e0b',  dim: 'rgba(245,158,11,0.12)' },
    { label: 'Reviewed',         value: reviewed,          icon: '✅', accent: '#22c55e',  dim: 'rgba(34,197,94,0.12)'  },
    { label: 'High Urgency',     value: high,              icon: '🔴', accent: '#ef4444',  dim: 'rgba(239,68,68,0.12)'  },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: 16,
      marginBottom: 4,
    }}>
      {cards.map(c => (
        <div key={c.label} style={{
          background: '#0f1729',
          border: `1px solid #1c2e4a`,
          borderRadius: 14,
          padding: '20px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          position: 'relative',
          overflow: 'hidden',
          borderTop: `3px solid ${c.accent}`,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: c.dim,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, flexShrink: 0,
          }}>
            {c.icon}
          </div>
          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 28, fontWeight: 500,
              color: '#eef2ff', margin: 0, lineHeight: 1,
              letterSpacing: '-1px',
            }}>
              {c.value}
            </p>
            <p style={{ fontSize: 13, color: '#5a7090', margin: '4px 0 0', fontWeight: 500 }}>
              {c.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
