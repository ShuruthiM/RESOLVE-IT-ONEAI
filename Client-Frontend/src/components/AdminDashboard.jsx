import { useEffect, useState } from "react";
import {
  FaShoppingCart, FaRupeeSign, FaClock, FaCheckCircle, FaPlus, FaUserCircle
} from "react-icons/fa";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Tooltip, Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import AdminAddProduct from "./AdminAddProduct";
import AIVerification from "./AIVerification";
import FraudDashboard from "./FraudDashboard";
import ComplaintsPage from "./ComplaintsPage";
import AdminDecisionPage from './AdminDecisionPage';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

/* ─────────────────────────────────────────
   CSS VARIABLES  — change one place to retheme
   ───────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    /* layout */
    --sidebar-w: 260px;

    /* palette */
    --bg:          #080d18;
    --surface:     #0f1729;
    --elevated:    #162038;
    --hover:       #1a2845;
    --border:      #1c2e4a;
    --border-lt:   #243654;

    /* blue accent */
    --blue:        #2563eb;
    --blue-bright: #3b82f6;
    --blue-glow:   rgba(37,99,235,0.22);
    --blue-dim:    rgba(37,99,235,0.09);

    /* status */
    --red:         #ef4444;
    --amber:       #f59e0b;
    --green:       #22c55e;
    --red-dim:     rgba(239,68,68,0.10);
    --amber-dim:   rgba(245,158,11,0.10);
    --green-dim:   rgba(34,197,94,0.10);

    /* text */
    --t1:  #eef2ff;
    --t2:  rgb(255, 255, 255);
    --t3:  rgb(255, 255, 255);

    /* typography */
    --sans: 'IBM Plex Sans', sans-serif;
    --mono: 'IBM Plex Mono', monospace;

    /* adjustable font sizes — change these to scale all text */
    --fs-xs:   18px;
    --fs-sm:   17px;
    --fs-md:   15px;
    --fs-lg:   15px;
    --fs-xl:   24px;
    --fs-2xl:  32px;
    --fs-3xl:  42px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: var(--bg); }

  /* ── Shell ── */
  .adm-root {
    display: flex;
    min-height: 100vh;
    font-family: var(--sans);
    background: var(--bg);
    color: var(--t1);
  }

  /* ══════════════════════════════
     SIDEBAR
  ══════════════════════════════ */
  .adm-sidebar {
    width: var(--sidebar-w);
    min-height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 0;
    position: sticky;
    top: 0;
    flex-shrink: 0;
    overflow: hidden;
  }

  /* top accent bar */
  .adm-sidebar::before {
    content: '';
    display: block;
    height: 3px;
    background: linear-gradient(90deg, var(--blue), var(--blue-bright), transparent);
    flex-shrink: 0;
  }

  .adm-sidebar-inner {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 28px 18px 28px;
    gap: 4px;
    overflow-y: auto;
  }

  /* logo */
  .adm-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 10px;
    margin-bottom: 36px;
  }

  .adm-logo-mark {
    width: 36px; height: 36px;
    background: var(--blue);
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: var(--fs-md);
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
    box-shadow: 0 4px 16px var(--blue-glow);
  }

  .adm-logo-text {
    font-family: var(--mono);
    font-size: var(--fs-lg);
    font-weight: 500;
    color: var(--t1);
    letter-spacing: -0.3px;
  }

  .adm-logo-text span { color: var(--blue-bright); }

  /* section group label */
  .adm-nav-group {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--t3);
    padding: 0 12px;
    margin: 18px 0 8px;
  }

  /* nav item */
  .adm-nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 13px 14px;
    border-radius: 10px;
    font-size: var(--fs-sm);
    font-weight: 500;
    color: var(--t2);
    cursor: pointer;
    transition: background 0.17s, color 0.17s;
    user-select: none;
    position: relative;
  }

  .adm-nav-item:hover {
    background: var(--elevated);
    color: var(--t1);
  }

  .adm-nav-item.active {
    background: var(--blue-dim);
    color: #93c5fd;
    font-weight: 600;
    border: 1px solid rgba(37,99,235,0.28);
  }

  /* active left indicator */
  .adm-nav-item.active::before {
    content: '';
    position: absolute;
    left: 0; top: 20%; bottom: 20%;
    width: 3px;
    background: var(--blue-bright);
    border-radius: 0 3px 3px 0;
  }

  .adm-nav-icon { font-size: var(--fs-md); width: 20px; text-align: center; }

  .adm-nav-disabled { pointer-events: none; opacity: 0.28; }

  .adm-nav-tag {
    margin-left: auto;
    font-family: var(--mono);
    font-size: 10px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    color: var(--t3);
    padding: 2px 7px;
    border-radius: 4px;
  }

  /* sidebar footer */
  .adm-sidebar-footer {
    border-top: 1px solid var(--border);
    padding: 18px 28px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .adm-sidebar-avatar {
    width: 34px; height: 34px;
    background: var(--blue-dim);
    border: 1px solid var(--border-lt);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: var(--blue-bright);
    font-size: var(--fs-md);
    flex-shrink: 0;
  }

  .adm-sidebar-user { font-size: var(--fs-sm); font-weight: 600; color: var(--t1); }
  .adm-sidebar-role { font-size: var(--fs-xs); color: var(--t3); font-family: var(--mono); }

  /* ══════════════════════════════
     MAIN
  ══════════════════════════════ */
  .adm-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }

  /* topbar */
  .adm-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 36px;
    height: 64px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
    flex-shrink: 0;
  }

  .adm-topbar-left { display: flex; flex-direction: column; gap: 2px; }

  .adm-topbar-title {
    font-size: var(--fs-lg);
    font-weight: 700;
    color: var(--t1);
    letter-spacing: -0.3px;
  }

  .adm-topbar-breadcrumb {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    color: var(--t3);
    letter-spacing: 0.3px;
  }

  .adm-topbar-right { display: flex; align-items: center; gap: 12px; }

  .adm-add-btn {
    display: flex; align-items: center; gap: 8px;
    padding: 10px 18px;
    background: var(--blue);
    border: none; border-radius: 9px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: #fff;
    cursor: pointer;
    transition: background 0.15s, box-shadow 0.15s;
    box-shadow: 0 3px 14px var(--blue-glow);
  }

  .adm-add-btn:hover {
    background: var(--blue-bright);
    box-shadow: 0 5px 20px var(--blue-glow);
  }

  /* content area */
  .adm-content {
    flex: 1;
    padding: 32px 36px 48px;
    overflow-y: auto;
  }

  /* ── Section heading ── */
  .adm-section-heading {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .adm-section-heading::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ══════════════════════════════
     KPI CARDS
  ══════════════════════════════ */
  .adm-kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 28px;
  }

  .adm-kpi-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 24px 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }

  .adm-kpi-card:hover {
    border-color: var(--border-lt);
    transform: translateY(-2px);
  }

  /* colour bar on top */
  .adm-kpi-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    border-radius: 14px 14px 0 0;
  }

  .adm-kpi-card.c-blue::after  { background: linear-gradient(90deg, var(--blue), transparent); }
  .adm-kpi-card.c-red::after   { background: linear-gradient(90deg, var(--red), transparent); }
  .adm-kpi-card.c-amber::after { background: linear-gradient(90deg, var(--amber), transparent); }
  .adm-kpi-card.c-green::after { background: linear-gradient(90deg, var(--green), transparent); }

  .adm-kpi-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .adm-kpi-label {
    font-size: var(--fs-sm);
    font-weight: 500;
    color: var(--t2);
  }

  .adm-kpi-icon {
    width: 38px; height: 38px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: var(--fs-md);
  }

  .c-blue  .adm-kpi-icon { background: var(--blue-dim);  color: var(--blue-bright); }
  .c-red   .adm-kpi-icon { background: var(--red-dim);   color: var(--red); }
  .c-amber .adm-kpi-icon { background: var(--amber-dim); color: var(--amber); }
  .c-green .adm-kpi-icon { background: var(--green-dim); color: var(--green); }

  .adm-kpi-value {
    font-family: var(--mono);
    font-size: var(--fs-3xl);
    font-weight: 500;
    color: var(--t1);
    line-height: 1;
    letter-spacing: -1px;
  }

  .adm-kpi-sub {
    font-size: var(--fs-xs);
    color: var(--t3);
  }

  /* ══════════════════════════════
     CHART CARD
  ══════════════════════════════ */
  .adm-chart-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 28px 28px 24px;
  }

  .adm-chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .adm-chart-title {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .adm-chart-dot {
    width: 9px; height: 9px;
    border-radius: 50%;
    background: var(--blue-bright);
    animation: pulse 2s ease-in-out infinite;
    flex-shrink: 0;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 var(--blue-glow); }
    50%       { opacity: 0.6; box-shadow: 0 0 0 6px transparent; }
  }

  .adm-chart-badge {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    color: var(--green);
    background: var(--green-dim);
    border: 1px solid rgba(34,197,94,0.2);
    padding: 4px 12px;
    border-radius: 20px;
    letter-spacing: 0.5px;
  }

  /* ══════════════════════════════
     MODAL
  ══════════════════════════════ */
  .adm-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.72);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    z-index: 200;
    animation: fadein 0.2s ease;
  }

  @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }

  .adm-modal {
    background: var(--surface);
    border: 1px solid var(--border-lt);
    border-radius: 18px;
    width: 500px;
    max-width: 95vw;
    box-shadow: 0 32px 72px rgba(0,0,0,0.6);
    animation: slideup 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    overflow: hidden;
  }

  @keyframes slideup {
    from { transform: translateY(24px); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }

  .adm-modal-hdr {
    display: flex; align-items: center; justify-content: space-between;
    padding: 22px 28px;
    border-bottom: 1px solid var(--border);
  }

  .adm-modal-hdr-title {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
  }

  .adm-modal-close {
    width: 32px; height: 32px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 8px;
    color: var(--t2);
    cursor: pointer;
    font-size: var(--fs-sm);
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s, color 0.15s;
  }

  .adm-modal-close:hover { background: var(--red-dim); color: var(--red); border-color: rgba(239,68,68,0.3); }

  .adm-modal-body { padding: 28px; }
`;

const NAV = [
  { key: "dashboard", icon: "⊞", label: "AI Dashboard" },
  { key: "ai", icon: "✦", label: "AI Verification Module" },
  { key: "fraud", icon: "⚠", label: "AI Fraud Analytics" },
  { key: "payments", icon: "🧠", label: "AI Complaint Text Intelligence" },
  { key: "decisions", icon: "⚖", label: "AI Decision Management" },
];

const PAGE_TITLES = {
  dashboard: "Dashboard",
  ai: "Complaint Intelligence",
  fraud: "Fraud & Refund Analytics",
  payments: "AI Complaint Text Intelligence",
 decisions: "Decision Management",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [activePage, setActivePage] = useState("dashboard");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [chartData, setChartData] = useState({
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Orders",
      data: [10, 15, 12, 20, 18, 25, 22],
      borderColor: "#3b82f6",
      backgroundColor: "rgba(37,99,235,0.12)",
      tension: 0.45,
      fill: true,
      pointBackgroundColor: "#3b82f6",
      pointBorderColor: "#0f1729",
      pointBorderWidth: 2,
      pointRadius: 5,
    }],
  });

  useEffect(() => {
    if (activePage === "dashboard") {
      fetch("http://localhost:5000/api/admin/dashboard-stats")
        .then(r => r.json())
        .then(d => setStats(d))
        .catch(console.error);
    }
  }, [activePage]);

  useEffect(() => {
    const t = setInterval(() => {
      setChartData(prev => {
        const d = [...prev.datasets[0].data];
        d.shift(); d.push(Math.floor(Math.random() * 30) + 5);
        return { ...prev, datasets: [{ ...prev.datasets[0], data: d }] };
      });
    }, 2200);
    return () => clearInterval(t);
  }, []);

  const chartOptions = {
    responsive: true,
    animation: { duration: 700 },
    plugins: {
      legend: {
        labels: { color: "rgba(148,168,200,0.8)", font: { family: "'IBM Plex Sans'", size: 13 } },
      },
    },
    scales: {
      x: {
        ticks: { color: "rgba(90,112,144,0.9)", font: { family: "'IBM Plex Mono'", size: 12 } },
        grid: { color: "rgba(28,46,74,0.9)" },
      },
      y: {
        ticks: { color: "rgba(90,112,144,0.9)", font: { family: "'IBM Plex Mono'", size: 12 } },
        grid: { color: "rgba(28,46,74,0.9)" },
      },
    },
  };

  const kpis = [
    { icon: <FaShoppingCart />, label: "Total Orders", value: stats.totalOrders ?? 0, color: "c-blue" },
    { icon: <FaRupeeSign />, label: "Total Revenue", value: `₹${stats.totalRevenue ?? 0}`, color: "c-green" },
    { icon: <FaClock />, label: "Pending Payments", value: stats.pendingPayments ?? 0, color: "c-amber" },
    { icon: <FaCheckCircle />, label: "Completed Payments", value: stats.completedPayments ?? 0, color: "c-blue" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="adm-root">

        {/* ── SIDEBAR ── */}
        <aside className="adm-sidebar">
          <div className="adm-sidebar-inner">
            <div className="adm-logo">
              <div className="adm-logo-mark">🤖</div>
              <div className="adm-logo-text">ResolveIT<span>OneAI</span></div>
            </div>

            <div className="adm-nav-group">Main Menu</div>
            {NAV.map(({ key, icon, label, disabled, tag }) => (
              <div
                key={key}
                className={`adm-nav-item ${activePage === key ? "active" : ""} ${disabled ? "adm-nav-disabled" : ""}`}
                onClick={() => !disabled && setActivePage(key)}
              >
                <span className="adm-nav-icon">{icon}</span>
                {label}
                {tag && <span className="adm-nav-tag">{tag}</span>}
              </div>
            ))}
          </div>

          <div className="adm-sidebar-footer">
            <div className="adm-sidebar-avatar"><FaUserCircle /></div>
            <div>
              <div className="adm-sidebar-user">Admin</div>
              <div className="adm-sidebar-role">Super Admin</div>
            </div>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main className="adm-main">

          {/* Topbar */}
          <div className="adm-topbar">
            <div className="adm-topbar-left">
              <div className="adm-topbar-title">{PAGE_TITLES[activePage]}</div>
              <div className="adm-topbar-breadcrumb">ResolveITOneAI / {PAGE_TITLES[activePage]}</div>
            </div>
            {activePage === "dashboard" && (
              <div className="adm-topbar-right">
                <button className="adm-add-btn" onClick={() => setShowAddProduct(true)}>
                  <FaPlus style={{ fontSize: 12 }} /> Add Product
                </button>
              </div>
            )}
          </div>

          {/* ── Dashboard Page ── */}
          {activePage === "dashboard" && (
            <div className="adm-content">
              <div className="adm-section-heading">Overview</div>
              <div className="adm-kpi-grid">
                {kpis.map(({ icon, label, value, color }) => (
                  <div className={`adm-kpi-card ${color}`} key={label}>
                    <div className="adm-kpi-header">
                      <div className="adm-kpi-label">{label}</div>
                      <div className="adm-kpi-icon">{icon}</div>
                    </div>
                    <div className="adm-kpi-value">{value}</div>
                    <div className="adm-kpi-sub">Updated just now</div>
                  </div>
                ))}
              </div>

              <div className="adm-section-heading" style={{ marginTop: 8 }}>Live Activity</div>
              <div className="adm-chart-card">
                <div className="adm-chart-header">
                  <div className="adm-chart-title">
                    <div className="adm-chart-dot" />
                    Orders Live Timeline
                  </div>
                  <div className="adm-chart-badge">● LIVE</div>
                </div>
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>
          )}

          {/* ── AI Page ── */}
          {activePage === "ai" && (
            <div className="adm-content" style={{ padding: 0 }}>
              <AIVerification />
            </div>
          )}
          {activePage === "decisions" && (
            <div className="adm-content" style={{ padding: 0 }}>
              <AdminDecisionPage />
            </div>
          )}
          {/* ── Fraud Page ── */}
          {activePage === "fraud" && (
            <div className="adm-content" style={{ padding: 0 }}>
              <FraudDashboard />
            </div>
          )}
          {activePage === "payments" && (
            <div className="adm-content" style={{ padding: 0 }}>
              <ComplaintsPage />
            </div>
          )}
        </main>

        {/* ── MODAL ── */}
        {showAddProduct && (
          <div className="adm-overlay" onClick={() => setShowAddProduct(false)}>
            <div className="adm-modal" onClick={e => e.stopPropagation()}>
              <div className="adm-modal-hdr">
                <div className="adm-modal-hdr-title">Add New Product</div>
                <button className="adm-modal-close" onClick={() => setShowAddProduct(false)}>✕</button>
              </div>
              <div className="adm-modal-body">
                <AdminAddProduct />
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
