import React from 'react';

export const StatusBadge = ({ status }) => {
  const config = {
    Pending:  { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: 'rgba(245,158,11,0.30)' },
    Reviewed: { bg: 'rgba(34,211,238,0.10)', color: '#22d3ee', border: 'rgba(34,211,238,0.25)' },
    Resolved: { bg: 'rgba(34,197,94,0.10)',  color: '#22c55e', border: 'rgba(34,197,94,0.25)'  },
    Rejected: { bg: 'rgba(239,68,68,0.10)',  color: '#f87171', border: 'rgba(239,68,68,0.25)'  },
    verified: { bg: 'rgba(37,99,235,0.12)',  color: '#93c5fd', border: 'rgba(37,99,235,0.30)'  },
  };
  const s = config[status] || config['Pending'];
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 600,
      backgroundColor: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap',
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      {status}
    </span>
  );
};

export const UrgencyBadge = ({ urgency }) => {
  const config = {
    High:   { bg: 'rgba(239,68,68,0.10)',  color: '#f87171', border: 'rgba(239,68,68,0.25)'  },
    Medium: { bg: 'rgba(245,158,11,0.10)', color: '#fbbf24', border: 'rgba(245,158,11,0.25)' },
    Low:    { bg: 'rgba(34,197,94,0.10)',  color: '#4ade80', border: 'rgba(34,197,94,0.25)'  },
    Normal: { bg: 'rgba(148,168,200,0.08)',color: '#94a8c8', border: 'rgba(148,168,200,0.15)'},
  };
  const s = config[urgency] || config['Normal'];
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 600,
      backgroundColor: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap',
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      {urgency || '—'}
    </span>
  );
};

export const AiVerifiedBadge = () => (
  <span style={{
    padding: '3px 10px', borderRadius: 20,
    fontSize: 12, fontWeight: 600,
    background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    color: '#fff', whiteSpace: 'nowrap',
    boxShadow: '0 2px 8px rgba(37,99,235,0.35)',
    fontFamily: "'IBM Plex Mono', monospace",
  }}>
    ✦ AI Verified
  </span>
);

export const SentimentBadge = ({ sentiment }) => {
  const config = {
    Negative: { bg: 'rgba(239,68,68,0.10)',  color: '#f87171' },
    Positive: { bg: 'rgba(34,197,94,0.10)',  color: '#4ade80' },
    Neutral:  { bg: 'rgba(148,168,200,0.08)',color: '#94a8c8' },
  };
  const s = config[sentiment] || config['Neutral'];
  return (
    <span style={{
      padding: '2px 8px', borderRadius: 12,
      fontSize: 11, fontWeight: 700,
      backgroundColor: s.bg, color: s.color,
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      {sentiment}
    </span>
  );
};

export const CategoryBadge = ({ category }) => (
  <span style={{
    padding: '2px 8px', borderRadius: 12,
    fontSize: 11, fontWeight: 700,
    background: 'rgba(37,99,235,0.12)',
    color: '#93c5fd',
    border: '1px solid rgba(37,99,235,0.25)',
    fontFamily: "'IBM Plex Mono', monospace",
  }}>
    {category}
  </span>
);
