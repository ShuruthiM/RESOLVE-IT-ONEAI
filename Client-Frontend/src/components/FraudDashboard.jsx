import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --bg-base:      #0b0f1a;
    --bg-surface:   #111827;
    --bg-elevated:  #1a2236;
    --bg-hover:     #1e2a40;
    --border:       #1e2d45;
    --border-light: #253550;

    --blue-primary: #2563eb;
    --blue-bright:  #3b82f6;
    --blue-subtle:  rgba(37,99,235,0.08);

    --red:          #ef4444;
    --red-subtle:   rgba(239,68,68,0.08);
    --amber:        #f59e0b;
    --amber-subtle: rgba(245,158,11,0.08);
    --green:        #22c55e;
    --green-subtle: rgba(34,197,94,0.08);

    --text-primary:   #f0f4ff;
    --text-secondary: rgb(255, 255, 255);
    --text-muted:     rgb(255, 255, 255);

    --font-ui:   'IBM Plex Sans', sans-serif;
    --font-mono: 'IBM Plex Mono', monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .fd-root {
    font-family: var(--font-ui);
    background: var(--bg-base);
    color: var(--text-primary);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* ── Topbar ── */
  .fd-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32px;
    height: 56px;
    background: var(--bg-surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .fd-topbar-left { display: flex; align-items: center; gap: 12px; }

  .fd-logo-mark {
    width: 28px; height: 28px;
    background: var(--blue-primary);
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 19px; font-weight: 700; color: #fff; flex-shrink: 0;
  }

  .fd-topbar-title { font-size: 20px; font-weight: 600; color: var(--text-primary); }

  .fd-topbar-divider { width: 1px; height: 18px; background: var(--border-light); }

  .fd-topbar-subtitle {
    font-family: var(--font-mono); font-size: 20px;
    color: var(--text-muted); letter-spacing: 0.5px;
  }

  .fd-topbar-right { display: flex; align-items: center; gap: 16px; }

  .fd-live-pill {
    display: flex; align-items: center; gap: 7px;
    background: rgba(34,197,94,0.1);
    border: 1px solid rgba(34,197,94,0.2);
    border-radius: 20px; padding: 4px 12px 4px 8px;
    font-family: var(--font-mono); font-size: 20px; font-weight: 500;
    color: var(--green); letter-spacing: 1px; text-transform: uppercase;
  }

  .fd-live-dot {
    width: 6px; height: 6px;
    background: var(--green); border-radius: 50%;
    animation: blink 1.6s ease-in-out infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.7); }
  }

  .fd-topbar-date { font-family: var(--font-mono); font-size: 20px; color: var(--text-muted); }

  /* ── Content ── */
  .fd-content { padding: 28px 32px 40px; }

  .fd-section-label {
    font-family: var(--font-mono); font-size: 12px;
    letter-spacing: 2px; text-transform: uppercase;
    color: var(--text-muted); margin-bottom: 14px;
    display: flex; align-items: center; gap: 10px;
  }
  .fd-section-label::after {
    content: ''; flex: 1; height: 1px; background: var(--border);
  }

  /* ── KPI Grid ── */
  .fd-kpi-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 12px; margin-bottom: 28px;
  }

  .fd-kpi {
    background: var(--bg-surface);
    border: 1px solid var(--border);
    border-radius: 10px; padding: 20px 22px;
    position: relative; overflow: hidden;
    transition: border-color 0.2s, background 0.2s;
    cursor: default;
  }

  .fd-kpi::after {
    content: ''; position: absolute;
    bottom: 0; left: 0; right: 0; height: 2px;
    border-radius: 0 0 10px 10px;
    opacity: 0; transition: opacity 0.2s;
  }

  .fd-kpi:hover { background: var(--bg-hover); border-color: var(--border-light); }
  .fd-kpi:hover::after { opacity: 1; }

  .fd-kpi.blue::after  { background: var(--blue-bright); }
  .fd-kpi.red::after   { background: var(--red); }
  .fd-kpi.amber::after { background: var(--amber); }
  .fd-kpi.green::after { background: var(--green); }

  .fd-kpi-top {
    display: flex; align-items: center;
    justify-content: space-between; margin-bottom: 14px;
  }

  .fd-kpi-label { font-size: 20px; font-weight: 500; color: var(--text-secondary); letter-spacing: 0.3px; }

  .fd-kpi-icon {
    width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
  }

  .fd-kpi.blue  .fd-kpi-icon { background: var(--blue-subtle); }
  .fd-kpi.red   .fd-kpi-icon { background: var(--red-subtle); }
  .fd-kpi.amber .fd-kpi-icon { background: var(--amber-subtle); }
  .fd-kpi.green .fd-kpi-icon { background: var(--green-subtle); }

  .fd-kpi-value {
    font-family: var(--font-mono); font-size: 42px; font-weight: 500;
    color: var(--text-primary); line-height: 1; margin-bottom: 6px;
    letter-spacing: -0.5px;
  }
  .fd-kpi.red .fd-kpi-value { color: var(--red); }
  .fd-kpi-sub { font-size: 17px; color: var(--text-muted); }

  /* ── Body ── */
  .fd-body {
    display: grid; grid-template-columns: 1.6fr 1fr;
    gap: 16px; align-items: start;
  }

  .fd-panel {
    background: var(--bg-surface);
    border: 1px solid var(--border);
    border-radius: 12px; overflow: hidden;
  }

  .fd-panel-header {
    display: flex; align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
  }

  .fd-panel-title {
    font-size: 20px; font-weight: 600; color: var(--text-primary);
    display: flex; align-items: center; gap: 8px;
  }

  .fd-panel-title-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--blue-primary); flex-shrink: 0;
  }

  .fd-panel-badge {
    font-family: var(--font-mono); font-size: 16px;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--text-muted); background: var(--bg-elevated);
    border: 1px solid var(--border); padding: 3px 9px; border-radius: 4px;
  }

  .fd-panel-body { padding: 16px 20px 20px; }

  /* Map */
  .fd-map-wrap {
    border-radius: 8px; overflow: hidden;
    height: 340px; border: 1px solid var(--border);
  }

  .fd-map-legend { display: flex; gap: 16px; margin-top: 12px; }

  .fd-legend-item {
    display: flex; align-items: center; gap: 6px;
    font-size: 16px; color: var(--text-muted);
    font-family: var(--font-mono);
  }

  .fd-legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

  /* Breakdown */
  .fd-breakdown-list {
    display: flex; flex-direction: column; gap: 8px;
    max-height: 390px; overflow-y: auto; padding-right: 2px;
  }
  .fd-breakdown-list::-webkit-scrollbar { width: 3px; }
  .fd-breakdown-list::-webkit-scrollbar-track { background: transparent; }
  .fd-breakdown-list::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 2px; }

  .fd-bd-item {
    background: var(--bg-elevated); border: 1px solid var(--border);
    border-radius: 8px; padding: 13px 16px;
    display: flex; align-items: center; gap: 14px;
    transition: background 0.15s, border-color 0.15s; cursor: default;
  }
  .fd-bd-item:hover { background: var(--bg-hover); border-color: var(--border-light); }
  .fd-bd-item.high   { border-left: 3px solid var(--red); }
  .fd-bd-item.medium { border-left: 3px solid var(--amber); }
  .fd-bd-item.low    { border-left: 3px solid var(--green); }

  .fd-bd-icon {
    width: 34px; height: 34px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; flex-shrink: 0;
  }
  .high   .fd-bd-icon { background: var(--red-subtle); }
  .medium .fd-bd-icon { background: var(--amber-subtle); }
  .low    .fd-bd-icon { background: var(--green-subtle); }

  .fd-bd-info { flex: 1; min-width: 0; }

  .fd-bd-type {
    font-size: 20px; font-weight: 600; color: var(--text-primary);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 3px;
  }

  .fd-bd-status {
    font-size: 12px; color: var(--text-muted);
    text-transform: capitalize; font-family: var(--font-mono);
  }

  .fd-bd-right { text-align: right; flex-shrink: 0; }

  .fd-bd-count {
    font-family: var(--font-mono); font-size: 22px;
    font-weight: 500; color: var(--text-primary); line-height: 1; margin-bottom: 3px;
  }

  .fd-bd-risk {
    font-family: var(--font-mono); font-size: 11px;
    letter-spacing: 1px; text-transform: uppercase;
    font-weight: 500; padding: 2px 7px; border-radius: 3px;
  }
  .high   .fd-bd-risk { color: var(--red);   background: var(--red-subtle);   }
  .medium .fd-bd-risk { color: var(--amber); background: var(--amber-subtle); }
  .low    .fd-bd-risk { color: var(--green); background: var(--green-subtle); }

  /* Status bar */
  .fd-statusbar {
    margin-top: 20px; padding-top: 16px;
    border-top: 1px solid var(--border);
    display: flex; align-items: center;
    justify-content: space-between; gap: 20px;
  }

  .fd-status-item {
    display: flex; align-items: center; gap: 6px;
    font-family: var(--font-mono); font-size: 12px;
    color: var(--text-muted); letter-spacing: 0.5px;
  }
  .fd-status-item span { color: var(--text-secondary); }

  /* Loading */
  .fd-loading {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    height: 100vh; background: var(--bg-base); gap: 16px;
  }

  .fd-loading-logo {
    width: 40px; height: 40px;
    background: var(--blue-primary); border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 4px;
    animation: loadpulse 1.4s ease-in-out infinite;
  }
  @keyframes loadpulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(37,99,235,0.4); }
    50%       { box-shadow: 0 0 0 12px rgba(37,99,235,0); }
  }

  .fd-loading-text {
    font-family: var(--font-mono); font-size: 11px;
    letter-spacing: 2px; text-transform: uppercase; color: var(--text-muted);
  }

  .fd-loading-bar { width: 140px; height: 2px; background: var(--border); border-radius: 2px; overflow: hidden; }
  .fd-loading-fill {
    height: 100%; width: 50%; background: var(--blue-primary);
    border-radius: 2px; animation: loadbar 1.2s ease-in-out infinite alternate;
  }
  @keyframes loadbar {
    from { transform: translateX(-100%); }
    to   { transform: translateX(220%); }
  }

  /* Leaflet popup override */
  .leaflet-popup-content-wrapper {
    background: var(--bg-elevated) !important;
    color: var(--text-primary) !important;
    border: 1px solid var(--border-light) !important;
    border-radius: 8px !important;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4) !important;
    font-family: var(--font-ui) !important;
    font-size: 12px !important;
  }
  .leaflet-popup-tip { background: var(--bg-elevated) !important; }
`;

const getRadius   = (c) => c * 5;
const getMapColor = (c) => c > 4 ? "#ef4444" : c > 2 ? "#f59e0b" : "#22c55e";
const bdIcon      = (risk) => risk === "HIGH" ? "⚠️" : risk === "MEDIUM" ? "🔔" : "✓";

export default function FraudDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/fraud/analytics")
      .then(res => setData(res.data))
      .catch(console.error);
  }, []);

  const now     = new Date();
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });

  if (!data) return (
    <>
      <style>{styles}</style>
      <div className="fd-loading">
        <div className="fd-loading-logo">F</div>
        <div className="fd-loading-text">Fetching analytics</div>
        <div className="fd-loading-bar"><div className="fd-loading-fill" /></div>
      </div>
    </>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="fd-root">

        {/* Topbar */}
        <div className="fd-topbar">
          <div className="fd-topbar-left">
            <div className="fd-logo-mark">F</div>
            <div className="fd-topbar-title">Fraud Analytics</div>
            <div className="fd-topbar-divider" />
            <div className="fd-topbar-subtitle">INDIA OPERATIONS</div>
          </div>
          <div className="fd-topbar-right">
            <div className="fd-live-pill"><div className="fd-live-dot" /> Live</div>
            <div className="fd-topbar-date">{dateStr} · {timeStr}</div>
          </div>
        </div>

        <div className="fd-content">

          <div className="fd-section-label">Key Metrics</div>

          {/* KPI Grid */}
          <div className="fd-kpi-grid">
            <div className="fd-kpi red">
              <div className="fd-kpi-top">
                <div className="fd-kpi-label">Fraud Risk Score</div>
                <div className="fd-kpi-icon">🚨</div>
              </div>
              <div className="fd-kpi-value">{data.fraudRisk}%</div>
              <div className="fd-kpi-sub">Current exposure index</div>
            </div>
            <div className="fd-kpi blue">
              <div className="fd-kpi-top">
                <div className="fd-kpi-label">Total Complaints</div>
                <div className="fd-kpi-icon">📋</div>
              </div>
              <div className="fd-kpi-value">{data.totalComplaints}</div>
              <div className="fd-kpi-sub">All categories combined</div>
            </div>
            <div className="fd-kpi amber">
              <div className="fd-kpi-top">
                <div className="fd-kpi-label">Fraud Cases</div>
                <div className="fd-kpi-icon">🔍</div>
              </div>
              <div className="fd-kpi-value">{data.fraudCases}</div>
              <div className="fd-kpi-sub">Confirmed incidents</div>
            </div>
            <div className="fd-kpi green">
              <div className="fd-kpi-top">
                <div className="fd-kpi-label">System Status</div>
                <div className="fd-kpi-icon">🟢</div>
              </div>
              <div className="fd-kpi-value" style={{ fontSize: 18, paddingTop: 6 }}>Operational</div>
              <div className="fd-kpi-sub">All systems nominal</div>
            </div>
          </div>

          <div className="fd-section-label">Analysis</div>

          {/* Body */}
          <div className="fd-body">

            {/* Map Panel */}
            <div className="fd-panel">
              <div className="fd-panel-header">
                <div className="fd-panel-title">
                  <div className="fd-panel-title-dot" /> Geographic Heatmap
                </div>
                <div className="fd-panel-badge">India · State-wise</div>
              </div>
              <div className="fd-panel-body">
                <div className="fd-map-wrap">
                  <MapContainer center={[20.59, 78.96]} zoom={5} style={{ height: "100%", width: "100%" }}>
                    <TileLayer
                      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                      attribution="© OpenStreetMap © CARTO"
                    />
                    {data.locations && data.locations.map((loc, i) => (
                      <CircleMarker
                        key={i}
                        center={[loc.lat, loc.lng]}
                        radius={getRadius(loc.count)}
                        pathOptions={{ color: getMapColor(loc.count), fillColor: getMapColor(loc.count), fillOpacity: 0.55, weight: 1.5 }}
                      >
                        <Popup><b>{loc.type}</b><br />Complaints: {loc.count}</Popup>
                      </CircleMarker>
                    ))}
                  </MapContainer>
                </div>
                <div className="fd-map-legend">
                  <div className="fd-legend-item"><div className="fd-legend-dot" style={{ background: "#ef4444" }} /> High (&gt;4)</div>
                  <div className="fd-legend-item"><div className="fd-legend-dot" style={{ background: "#f59e0b" }} /> Medium (3–4)</div>
                  <div className="fd-legend-item"><div className="fd-legend-dot" style={{ background: "#22c55e" }} /> Low (1–2)</div>
                </div>
              </div>
            </div>

            {/* Breakdown Panel */}
            <div className="fd-panel">
              <div className="fd-panel-header">
                <div className="fd-panel-title">
                  <div className="fd-panel-title-dot" /> Issue Breakdown
                </div>
                <div className="fd-panel-badge">{data.breakdown.length} Categories</div>
              </div>
              <div className="fd-panel-body">
                <div className="fd-breakdown-list">
                  {data.breakdown.map((item, i) => (
                    <div key={i} className={`fd-bd-item ${item.risk_level.toLowerCase()}`}>
                      <div className="fd-bd-icon">{bdIcon(item.risk_level)}</div>
                      <div className="fd-bd-info">
                        <div className="fd-bd-type">{item.type}</div>
                        <div className="fd-bd-status">{item.status}</div>
                      </div>
                      <div className="fd-bd-right">
                        <div className="fd-bd-count">{item.count}</div>
                        <div className="fd-bd-risk">{item.risk_level}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

         

        </div>
      </div>
    </>
  );
}
