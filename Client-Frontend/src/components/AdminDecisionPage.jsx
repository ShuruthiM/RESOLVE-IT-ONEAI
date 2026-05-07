import React, { useState, useEffect, useCallback } from 'react';

const API = 'http://localhost:5000/api/admin-decisions';

// ── tiny fetch helpers ───────────────────────────────────────
const apiFetch = async (url, opts = {}) => {
  const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opts });
  const j = await r.json();
  if (!j.success) throw new Error(j.error || 'Request failed');
  return j.data;
};

// ── Risk badge ───────────────────────────────────────────────
const RiskBadge = ({ level }) => {
  const cfg = {
    critical: { bg: 'rgba(239,68,68,0.15)',  color: '#f87171', border: 'rgba(239,68,68,0.3)'  },
    high:     { bg: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: 'rgba(245,158,11,0.3)' },
    medium:   { bg: 'rgba(251,191,36,0.10)', color: '#fcd34d', border: 'rgba(251,191,36,0.25)'},
    low:      { bg: 'rgba(34,197,94,0.10)',  color: '#4ade80', border: 'rgba(34,197,94,0.25)' },
  };
  const s = cfg[level] || cfg.low;
  return (
    <span style={{
      padding: '2px 9px', borderRadius: 20, fontSize: 11, fontWeight: 700,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      fontFamily: "'IBM Plex Mono', monospace", textTransform: 'uppercase',
    }}>{level || '—'}</span>
  );
};

// ── Decision badge ───────────────────────────────────────────
const DecisionBadge = ({ decision }) => {
  const cfg = {
    approved:     { bg: 'rgba(34,197,94,0.10)',  color: '#4ade80' },
    rejected:     { bg: 'rgba(239,68,68,0.10)',  color: '#f87171' },
    escalated:    { bg: 'rgba(245,158,11,0.10)', color: '#fbbf24' },
    under_review: { bg: 'rgba(37,99,235,0.10)',  color: '#93c5fd' },
  };
  const s = cfg[decision] || { bg: 'rgba(90,112,144,0.10)', color: '#5a7090' };
  return (
    <span style={{
      padding: '2px 9px', borderRadius: 20, fontSize: 11, fontWeight: 700,
      background: s.bg, color: s.color,
      fontFamily: "'IBM Plex Mono', monospace", textTransform: 'uppercase',
    }}>{decision || 'Pending'}</span>
  );
};

// ── Fraud bar ────────────────────────────────────────────────
const FraudBar = ({ score }) => {
  const pct   = score ?? 0;
  const color = pct >= 70 ? '#ef4444' : pct >= 45 ? '#f59e0b' : pct >= 20 ? '#fbbf24' : '#22c55e';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 70, height: 5, borderRadius: 4, background: '#162038', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.5s' }} />
      </div>
      <span style={{ fontSize: 11, color, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>{pct}%</span>
    </div>
  );
};

// ── KPI card ────────────────────────────────────────────────
const KpiCard = ({ label, value, accent }) => (
  <div style={{
    background: '#0f1729', border: '1px solid #1c2e4a', borderRadius: 12,
    padding: '18px 20px', borderTop: `3px solid ${accent}`,
  }}>
    <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 28, fontWeight: 500, color: '#eef2ff', lineHeight: 1 }}>{value ?? 0}</div>
    <div style={{ fontSize: 12, color: '#5a7090', marginTop: 6 }}>{label}</div>
  </div>
);

// ── Decision Modal ───────────────────────────────────────────
const DecisionModal = ({ complaint, onClose, onSaved }) => {
  const [decision, setDecision] = useState('approved');
  const [reason,   setReason]   = useState('');
  const [notes,    setNotes]    = useState('');
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState('');

  const submit = async () => {
    if (!reason.trim()) { setError('Please provide a reason.'); return; }
    setSaving(true);
    try {
      await apiFetch(`${API}/decide/${complaint.id}`, {
        method: 'POST',
        body: JSON.stringify({ decision, reason, notes }),
      });
      onSaved();
      onClose();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const btnStyle = (d) => ({
    flex: 1, padding: '10px 0', borderRadius: 8, fontWeight: 700, fontSize: 13,
    cursor: 'pointer', border: '1px solid',
    fontFamily: "'IBM Plex Sans', sans-serif",
    background: decision === d
      ? (d === 'approved' ? '#16a34a' : d === 'rejected' ? '#dc2626' : d === 'escalated' ? '#d97706' : '#2563eb')
      : '#162038',
    color: decision === d ? '#fff' : '#5a7090',
    borderColor: decision === d
      ? (d === 'approved' ? '#16a34a' : d === 'rejected' ? '#dc2626' : d === 'escalated' ? '#d97706' : '#2563eb')
      : '#1c2e4a',
    transition: 'all 0.15s',
  });

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 300,
    }} onClick={onClose}>
      <div style={{
        background: '#0f1729', border: '1px solid #243654', borderRadius: 18,
        width: 480, maxWidth: '95vw', boxShadow: '0 32px 72px rgba(0,0,0,0.6)',
        overflow: 'hidden',
      }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #1c2e4a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#eef2ff' }}>Make Decision</div>
            <div style={{ fontSize: 12, color: '#5a7090', marginTop: 2, fontFamily: "'IBM Plex Mono',monospace" }}>
              #{complaint.id} · {complaint.user_name}
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: 8, background: '#162038',
            border: '1px solid #1c2e4a', color: '#94a8c8', cursor: 'pointer', fontSize: 14,
          }}>✕</button>
        </div>

        {/* Body */}
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>

          {/* Complaint preview */}
          <div style={{ background: '#162038', borderRadius: 10, padding: 14, border: '1px solid #1c2e4a' }}>
            <p style={{ fontSize: 12, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>{complaint.description}</p>
            {complaint.fraud_score != null && (
              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 11, color: '#5a7090' }}>Fraud Score:</span>
                <FraudBar score={complaint.fraud_score} />
                <RiskBadge level={complaint.risk_level} />
              </div>
            )}
          </div>

          {/* Decision buttons */}
          <div>
            <div style={{ fontSize: 12, color: '#5a7090', marginBottom: 8, fontWeight: 600 }}>Decision</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['approved','rejected','escalated','under_review'].map(d => (
                <button key={d} style={btnStyle(d)} onClick={() => setDecision(d)}>
                  {d === 'under_review' ? 'Review' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Reason */}
          <div>
            <div style={{ fontSize: 12, color: '#5a7090', marginBottom: 6, fontWeight: 600 }}>Reason <span style={{ color: '#ef4444' }}>*</span></div>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Why are you making this decision..."
              rows={3}
              style={{
                width: '100%', background: '#162038', border: '1px solid #1c2e4a',
                borderRadius: 8, padding: '10px 12px', color: '#eef2ff', fontSize: 13,
                fontFamily: "'IBM Plex Sans',sans-serif", resize: 'vertical', outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Notes */}
          <div>
            <div style={{ fontSize: 12, color: '#5a7090', marginBottom: 6, fontWeight: 600 }}>Internal Notes (optional)</div>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Additional notes for the team..."
              rows={2}
              style={{
                width: '100%', background: '#162038', border: '1px solid #1c2e4a',
                borderRadius: 8, padding: '10px 12px', color: '#eef2ff', fontSize: 13,
                fontFamily: "'IBM Plex Sans',sans-serif", resize: 'vertical', outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {error && <div style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 8, padding: '8px 12px', color: '#f87171', fontSize: 12 }}>{error}</div>}

          {/* Submit */}
          <button
            onClick={submit}
            disabled={saving}
            style={{
              padding: '12px', borderRadius: 10, background: '#2563eb', border: 'none',
              color: '#fff', fontWeight: 700, fontSize: 14, cursor: saving ? 'not-allowed' : 'pointer',
              opacity: saving ? 0.6 : 1, fontFamily: "'IBM Plex Sans',sans-serif",
              transition: 'background 0.15s',
            }}
          >
            {saving ? 'Saving...' : '⚖ Confirm Decision'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════
//  MAIN PAGE
// ════════════════════════════════════════════════════════════
export default function AdminDecisionPage() {
  const [complaints, setComplaints] = useState([]);
  const [stats,      setStats]      = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [analyzing,  setAnalyzing]  = useState(false);
  const [selected,   setSelected]   = useState(null);
  const [showModal,  setShowModal]  = useState(false);
  const [activeTab,  setActiveTab]  = useState('all');    // all | high | pending
  const [logs,       setLogs]       = useState([]);
  const [showLogs,   setShowLogs]   = useState(false);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filterRisk, setFilterRisk] = useState('');

  const fetchAll = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const risk   = activeTab === 'high' ? 'high' : filterRisk || '';
      const status = activeTab === 'pending' ? 'Pending' : '';
      const d = await apiFetch(`${API}/complaints?page=${page}&limit=10${risk ? `&risk=${risk}` : ''}${status ? `&status=${status}` : ''}`);
      setComplaints(d.complaints || []);
      setPagination(d.pagination || {});
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [activeTab, filterRisk]);

  const fetchStats = useCallback(async () => {
    try { setStats(await apiFetch(`${API}/stats`)); }
    catch (e) { console.error(e); }
  }, []);

  const fetchLogs = useCallback(async () => {
    try { setLogs(await apiFetch(`${API}/logs`)); }
    catch (e) { console.error(e); }
  }, []);

  useEffect(() => { fetchAll(); fetchStats(); }, [fetchAll, fetchStats]);

 const runAnalyzeAll = async () => {
  setAnalyzing(true);
  try {
    const result = await fetch(`${API}/complaints`, {
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await result.json();

    if (!data.success) throw new Error(data.error);

    const complaints = data.data.complaints;

    for (let c of complaints) {
      await fetch(`${API}/analyze/${c.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
    }

    await fetchAll();
    await fetchStats();

  } catch (e) {
    alert(e.message);
  } finally {
    setAnalyzing(false);
  }
};

  const runAnalyzeOne = async (id) => {
    try {
      await apiFetch(`${API}/analyze/${id}`, { method: 'POST' });
      await fetchAll();
    } catch (e) { alert(e.message); }
  };

  const handleUserStatus = async (userId, status) => {
    if (!window.confirm(`Set user status to "${status}"?`)) return;
    try {
      await apiFetch(`${API}/users/${userId}/status`, {
        method: 'PATCH', body: JSON.stringify({ status }),
      });
      await fetchAll();
    } catch (e) { alert(e.message); }
  };

  // ── TAB styles ─────────────────────────────────────────────
  const tab = (key, label) => (
    <button
      onClick={() => setActiveTab(key)}
      style={{
        padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
        fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 600, fontSize: 13,
        background: activeTab === key ? '#2563eb' : 'transparent',
        color: activeTab === key ? '#fff' : '#5a7090',
        transition: 'all 0.15s',
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ background: '#080d18', minHeight: '100vh', padding: '28px 32px 48px', fontFamily: "'IBM Plex Sans',sans-serif" }}>

      {/* ── KPI row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 28 }}>
        <KpiCard label="Total Complaints"   value={stats?.complaints?.total_complaints} accent="#3b82f6" />
        <KpiCard label="Pending Decisions"  value={stats?.complaints?.pending}          accent="#f59e0b" />
        <KpiCard label="Resolved"           value={stats?.complaints?.resolved}         accent="#22c55e" />
        <KpiCard label="High Fraud Alerts"  value={stats?.complaints?.high_fraud}       accent="#ef4444" />
        <KpiCard label="Decisions Made"     value={stats?.decisions?.total_decisions}   accent="#8b5cf6" />
        <KpiCard label="Followed AI"        value={stats?.decisions?.followed_ai}       accent="#06b6d4" />
      </div>

      {/* ── Toolbar ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 4, background: '#0f1729', border: '1px solid #1c2e4a', borderRadius: 10, padding: 4 }}>
          {tab('all',     'All Complaints')}
          {tab('high',    '🔴 High Risk')}
          {tab('pending', '⏳ Pending')}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => { setShowLogs(true); fetchLogs(); }}
            style={{
              padding: '9px 16px', borderRadius: 9, border: '1px solid #1c2e4a',
              background: '#162038', color: '#94a8c8', cursor: 'pointer', fontSize: 13, fontWeight: 600,
            }}
          >
            📋 Action Logs
          </button>
          <button
            onClick={runAnalyzeAll}
            disabled={analyzing}
            style={{
              padding: '9px 18px', borderRadius: 9, border: 'none',
              background: analyzing ? '#1a2845' : '#7c3aed', color: '#fff',
              cursor: analyzing ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 700,
              opacity: analyzing ? 0.7 : 1, transition: 'background 0.15s',
            }}
          >
            {analyzing ? '⏳ Analyzing...' : '🤖 Run AI Analysis All'}
          </button>
        </div>
      </div>

      {/* ── Main table + detail panel ── */}
      <div style={{ display: 'flex', gap: 20 }}>

        {/* Table */}
        <div style={{ flex: 1, background: '#0f1729', borderRadius: 16, border: '1px solid #1c2e4a', overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 48, textAlign: 'center', color: '#5a7090' }}>
              <div style={{ width: 28, height: 28, border: '3px solid #1c2e4a', borderTopColor: '#3b82f6', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              <p style={{ marginTop: 12, fontSize: 13 }}>Loading complaints...</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#0d1525', borderBottom: '1px solid #1c2e4a' }}>
                    {['ID','User','Issue','Fraud Score','Risk','Decision','Status','Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 14px', textAlign: 'left', color: '#5a7090', fontWeight: 600, fontSize: 11, fontFamily: "'IBM Plex Mono',monospace", whiteSpace: 'nowrap', letterSpacing: '0.5px' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {complaints.map(c => {
                    const isSel = selected?.id === c.id;
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelected(c)}
                        style={{
                          borderBottom: '1px solid #1c2e4a', cursor: 'pointer',
                          background: isSel ? 'rgba(37,99,235,0.09)' : '#0f1729',
                          borderLeft: isSel ? '3px solid #3b82f6' : '3px solid transparent',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => { if (!isSel) e.currentTarget.style.background = '#162038'; }}
                        onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = '#0f1729'; }}
                      >
                        <td style={{ padding: '11px 14px', color: '#3b82f6', fontWeight: 700, fontFamily: "'IBM Plex Mono',monospace" }}>#{c.id}</td>
                        <td style={{ padding: '11px 14px' }}>
                          <div style={{ color: '#94a8c8', fontWeight: 500 }}>{c.user_name || `User-${c.user_id}`}</div>
                          <div style={{ fontSize: 11, color: '#5a7090' }}>{c.user_email}</div>
                        </td>
                        <td style={{ padding: '11px 14px', maxWidth: 200 }}>
                          <span style={{ color: '#eef2ff' }}>{c.description?.slice(0, 60)}{c.description?.length > 60 ? '…' : ''}</span>
                        </td>
                        <td style={{ padding: '11px 14px' }}>
                          {c.fraud_score != null
                            ? <FraudBar score={c.fraud_score} />
                            : <span style={{ color: '#5a7090', fontSize: 12 }}>Not analyzed</span>
                          }
                        </td>
                        <td style={{ padding: '11px 14px' }}><RiskBadge level={c.risk_level} /></td>
                        <td style={{ padding: '11px 14px' }}><DecisionBadge decision={c.decision} /></td>
                        <td style={{ padding: '11px 14px' }}>
                          <span style={{
                            fontSize: 11, padding: '2px 8px', borderRadius: 12, fontWeight: 600,
                            fontFamily: "'IBM Plex Mono',monospace",
                            background: c.status === 'Resolved' ? 'rgba(34,197,94,0.10)' : c.status === 'Rejected' ? 'rgba(239,68,68,0.10)' : 'rgba(245,158,11,0.10)',
                            color: c.status === 'Resolved' ? '#4ade80' : c.status === 'Rejected' ? '#f87171' : '#fbbf24',
                          }}>{c.status}</span>
                        </td>
                        <td style={{ padding: '11px 14px' }} onClick={e => e.stopPropagation()}>
                          <div style={{ display: 'flex', gap: 6 }}>
                            {c.fraud_score == null && (
                              <button
                                onClick={() => runAnalyzeOne(c.id)}
                                title="Run AI fraud analysis"
                                style={{ padding: '4px 8px', borderRadius: 6, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa', cursor: 'pointer', fontSize: 12 }}
                              >🤖</button>
                            )}
                            <button
                              onClick={() => { setSelected(c); setShowModal(true); }}
                              style={{ padding: '4px 8px', borderRadius: 6, background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)', color: '#93c5fd', cursor: 'pointer', fontSize: 12 }}
                            >⚖</button>
                            {c.user_status !== 'banned' && (
                              <button
                                onClick={() => handleUserStatus(c.user_id, c.user_status === 'suspended' ? 'active' : 'suspended')}
                                title={c.user_status === 'suspended' ? 'Unsuspend user' : 'Suspend user'}
                                style={{ padding: '4px 8px', borderRadius: 6, background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', cursor: 'pointer', fontSize: 12 }}
                              >{c.user_status === 'suspended' ? '✓' : '🚫'}</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {!complaints.length && (
                    <tr><td colSpan={8} style={{ padding: 40, textAlign: 'center', color: '#5a7090', fontSize: 13 }}>No complaints found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderTop: '1px solid #1c2e4a', background: '#0d1525' }}>
              <span style={{ fontSize: 12, color: '#5a7090', fontFamily: "'IBM Plex Mono',monospace" }}>
                {pagination.total} complaints
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => fetchAll(p)}
                    style={{
                      width: 30, height: 30, borderRadius: 6, border: 'none', cursor: 'pointer',
                      background: p === pagination.page ? '#2563eb' : '#162038',
                      color: p === pagination.page ? '#fff' : '#94a8c8', fontSize: 12,
                      fontFamily: "'IBM Plex Mono',monospace",
                    }}
                  >{p}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div style={{ width: 280, flexShrink: 0, background: '#0f1729', borderRadius: 16, border: '1px solid #1c2e4a', overflow: 'hidden' }}>
          {!selected ? (
            <div style={{ padding: 32, textAlign: 'center', color: '#5a7090' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>⚖️</div>
              <p style={{ fontSize: 13, lineHeight: 1.6 }}>Select a complaint to view details and take action</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

              {/* Header */}
              <div style={{ padding: '16px 18px', borderBottom: '1px solid #1c2e4a', background: '#0d1525' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#eef2ff' }}>#{selected.id} · {selected.user_name}</div>
                <div style={{ fontSize: 11, color: '#5a7090', marginTop: 2, fontFamily: "'IBM Plex Mono',monospace" }}>{selected.user_email}</div>
              </div>

              {/* Fraud analysis */}
              <div style={{ padding: '14px 18px', borderBottom: '1px solid #1c2e4a' }}>
                <div style={{ fontSize: 10, color: '#5a7090', fontWeight: 700, letterSpacing: '1.5px', fontFamily: "'IBM Plex Mono',monospace", marginBottom: 12, textTransform: 'uppercase' }}>
                  🤖 AI Fraud Analysis
                </div>
                {selected.fraud_score != null ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: '#5a7090' }}>Fraud Score</span>
                      <FraudBar score={selected.fraud_score} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: '#5a7090' }}>Risk Level</span>
                      <RiskBadge level={selected.risk_level} />
                    </div>
                    {selected.recommendation && (
                      <div style={{ background: '#162038', borderRadius: 8, padding: '10px 12px', border: '1px solid #1c2e4a', marginTop: 4 }}>
                        <div style={{ fontSize: 10, color: '#3b82f6', fontWeight: 700, fontFamily: "'IBM Plex Mono',monospace", marginBottom: 4 }}>AI RECOMMENDATION</div>
                        <p style={{ fontSize: 11, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>{selected.recommendation}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '12px 0' }}>
                    <button
                      onClick={() => runAnalyzeOne(selected.id)}
                      style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}
                    >🤖 Run Analysis</button>
                  </div>
                )}
              </div>

              {/* Current decision */}
              <div style={{ padding: '14px 18px', borderBottom: '1px solid #1c2e4a' }}>
                <div style={{ fontSize: 10, color: '#5a7090', fontWeight: 700, letterSpacing: '1.5px', fontFamily: "'IBM Plex Mono',monospace", marginBottom: 10, textTransform: 'uppercase' }}>
                  Current Decision
                </div>
                <DecisionBadge decision={selected.decision} />
                {selected.reason && <p style={{ fontSize: 12, color: '#94a8c8', marginTop: 8, lineHeight: 1.5 }}>{selected.reason}</p>}
                {selected.followed_ai != null && (
                  <div style={{ marginTop: 8, fontSize: 11, color: selected.followed_ai ? '#22c55e' : '#f87171' }}>
                    {selected.followed_ai ? '✓ Followed AI recommendation' : '✗ Overrode AI recommendation'}
                  </div>
                )}
              </div>

              {/* Complaint text */}
              <div style={{ padding: '14px 18px', borderBottom: '1px solid #1c2e4a' }}>
                <div style={{ fontSize: 10, color: '#5a7090', fontWeight: 700, letterSpacing: '1.5px', fontFamily: "'IBM Plex Mono',monospace", marginBottom: 8, textTransform: 'uppercase' }}>
                  Complaint
                </div>
                <p style={{ fontSize: 12, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>{selected.description}</p>
              </div>

              {/* User status */}
              <div style={{ padding: '14px 18px' }}>
                <div style={{ fontSize: 10, color: '#5a7090', fontWeight: 700, letterSpacing: '1.5px', fontFamily: "'IBM Plex Mono',monospace", marginBottom: 10, textTransform: 'uppercase' }}>
                  User Management
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    onClick={() => { setShowModal(true); }}
                    style={{ flex: 1, padding: '8px 0', borderRadius: 8, background: '#2563eb', border: 'none', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >⚖ Decide</button>
                  <button
                    onClick={() => handleUserStatus(selected.user_id, selected.user_status === 'suspended' ? 'active' : 'suspended')}
                    style={{ flex: 1, padding: '8px 0', borderRadius: 8, background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >{selected.user_status === 'suspended' ? '✓ Unsuspend' : '🚫 Suspend'}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Action Logs Modal ── */}
      {showLogs && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}
          onClick={() => setShowLogs(false)}>
          <div style={{ background: '#0f1729', border: '1px solid #243654', borderRadius: 18, width: 580, maxWidth: '95vw', maxHeight: '80vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid #1c2e4a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#eef2ff' }}>📋 Admin Action Logs</div>
              <button onClick={() => setShowLogs(false)} style={{ background: '#162038', border: '1px solid #1c2e4a', borderRadius: 8, color: '#94a8c8', cursor: 'pointer', width: 28, height: 28, fontSize: 13 }}>✕</button>
            </div>
            <div style={{ overflowY: 'auto', padding: '12px 24px 24px' }}>
              {logs.length === 0 ? (
                <p style={{ color: '#5a7090', fontSize: 13, textAlign: 'center', padding: 24 }}>No logs yet</p>
              ) : logs.map(l => (
                <div key={l.id} style={{ padding: '10px 0', borderBottom: '1px solid #1c2e4a', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 12, color: '#eef2ff', fontWeight: 600 }}>{l.action.replace(/_/g, ' ').toUpperCase()}</div>
                    <div style={{ fontSize: 11, color: '#5a7090', marginTop: 2, fontFamily: "'IBM Plex Mono',monospace" }}>
                      {l.admin_name} · {l.complaint_id ? `#${l.complaint_id}` : 'user action'}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: '#5a7090', fontFamily: "'IBM Plex Mono',monospace", whiteSpace: 'nowrap' }}>
                    {new Date(l.created_at).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Decision Modal ── */}
      {showModal && selected && (
        <DecisionModal
          complaint={selected}
          onClose={() => setShowModal(false)}
          onSaved={() => { fetchAll(); fetchStats(); setSelected(null); }}
        />
      )}
    </div>
  );
}
