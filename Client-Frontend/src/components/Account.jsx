import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getInsights, getRecommendations } from "../services/accountService";
/* ─── ENUMS ─────────────────────────────────────────── */
const ROUTES = {
  ORDERS:   "/my-orders",
  CART:     "/cart",
  SETTINGS: "/settings",
};
const PROFILE_FIELDS = [
  { icon: "✉",  key: "email",   fallback: null        },
  { icon: "📱", key: "phone",   fallback: "Not Added" },
  { icon: "📍", key: "address", fallback: "Not Added" },
];
const QUICK_ACTIONS = [
  { label: "My Orders", icon: "📦", path: ROUTES.ORDERS   },
  { label: "Cart",      icon: "🛒", path: ROUTES.CART     },
  { label: "Settings",  icon: "⚙️", path: ROUTES.SETTINGS },
];
/* ─── COMPONENT ──────────────────────────────────────── */
export default function Account() {
  const user     = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [insights,        setInsights]        = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [loaded,          setLoaded]          = useState(false);
  useEffect(() => {
    loadData();
    setTimeout(() => setLoaded(true), 100);
  }, []);
  const loadData = async () => {
    try {
      const insightsData = await getInsights(user.id);
      const recData      = await getRecommendations(user.id);
      setInsights(insightsData);
      setRecommendations(recData);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --navy-deep:     #050d1a;
          --navy-mid:      #0a1628;
          --navy-card:     #0d1f3c;
          --navy-elevated: #102244;
          --navy-border:   rgba(56, 139, 253, 0.14);
          --navy-hover:    rgba(56, 139, 253, 0.07);
          --blue-main:     #1a6dff;
          --blue-bright:   #388bfd;
          --blue-glow:     rgba(56, 139, 253, 0.3);
          --blue-chip:     rgba(26, 109, 255, 0.1);
          --cyan:          #29e3c8;
          --cyan-chip:     rgba(41, 227, 200, 0.08);
          --text-pri:      #e8f0fe;
          --text-sec:      #a8bdd8;
          --text-muted:    #6b82a8;
          --shadow-card:   0 4px 24px rgba(5, 13, 26, 0.7);
          --shadow-lg:     0 12px 48px rgba(5, 13, 26, 0.8);
        }

        /* ── RESET ── */
        .acc * { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── ROOT ── */
        .acc {
          font-family: 'DM Sans', sans-serif;
          background: var(--navy-deep);
          min-height: 100vh;
          color: var(--text-pri);
          padding-bottom: 80px;

          /* grid background matching your app */
          background-image:
            linear-gradient(rgba(56,139,253,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,139,253,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        /* ══════════════════════════════
           BANNER
        ══════════════════════════════ */
        .acc-banner {
          position: relative;
          height: 220px;
          background: linear-gradient(135deg, #050d1a 0%, #081429 45%, #0c1e3d 100%);
          border-bottom: 1px solid var(--navy-border);
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          padding: 0 48px 36px;
        }

        /* scanline texture */
        .acc-banner::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(56,139,253,0.015) 2px,
            rgba(56,139,253,0.015) 4px
          );
          pointer-events: none;
        }

        /* grid lines */
        .acc-banner-dots {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(56,139,253,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,139,253,0.06) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .acc-banner-orb1 {
          position: absolute;
          width: 420px; height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(26,109,255,0.22) 0%, transparent 65%);
          top: -220px; right: -80px;
          pointer-events: none;
          filter: blur(10px);
        }

        .acc-banner-orb2 {
          position: absolute;
          width: 180px; height: 180px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(41,227,200,0.12) 0%, transparent 65%);
          bottom: -60px; left: 120px;
          pointer-events: none;
          filter: blur(6px);
        }

        /* "LIVE" indicator like your admin panel */
        .acc-banner-badge {
          position: absolute;
          top: 24px; right: 48px;
          display: flex;
          align-items: center;
          gap: 7px;
          background: rgba(10, 22, 40, 0.7);
          border: 1px solid rgba(56,139,253,0.2);
          backdrop-filter: blur(8px);
          color: var(--text-sec);
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          padding: 5px 13px;
          border-radius: 100px;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .acc-banner-badge::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 6px var(--cyan);
          animation: pulse-dot 2s ease infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }

        .acc-banner-title {
          font-family: 'Syne', sans-serif;
          font-size: 38px;
          font-weight: 800;
          color: var(--text-pri);
          position: relative;
          letter-spacing: -1px;
          line-height: 1;
        }

        .acc-banner-title span { color: var(--blue-bright); }

        /* ══════════════════════════════
           CONTENT WRAPPER
        ══════════════════════════════ */
        .acc-content {
          max-width: 980px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ══════════════════════════════
           PROFILE CARD
        ══════════════════════════════ */
        .acc-profile-card {
          background: var(--navy-card);
          border: 1px solid var(--navy-border);
          border-radius: 18px;
          box-shadow: var(--shadow-lg);
          padding: 26px 32px;
          display: flex;
          gap: 28px;
          align-items: center;
          margin-top: -48px;
          position: relative;
          z-index: 10;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .acc-profile-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* top-left accent line like your admin cards */
        .acc-profile-card::before {
          content: '';
          position: absolute;
          top: 0; left: 24px; right: 24px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--blue-bright), transparent);
          opacity: 0.4;
          border-radius: 100px;
        }

        /* ── AVATAR ── */
        .acc-avatar-wrap { position: relative; flex-shrink: 0; }

        .acc-avatar {
          width: 84px; height: 84px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          border: 2px solid var(--blue-main);
          box-shadow: 0 0 0 4px rgba(26,109,255,0.12), 0 0 20px rgba(26,109,255,0.25);
        }

        .acc-avatar-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1.5px dashed rgba(56,139,253,0.35);
          animation: spin 20s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── USER INFO ── */
        .acc-profile-name {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.3px;
          margin-bottom: 10px;
          color: var(--text-pri);
        }

        .acc-profile-detail {
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 5px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .acc-edit-btn {
          margin-top: 14px;
          padding: 8px 20px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--blue-main), #0052d4);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(26,109,255,0.35);
          letter-spacing: 0.2px;
        }

        .acc-edit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(26,109,255,0.5);
        }

        /* ── DIVIDER ── */
        .acc-divider {
          width: 1px; height: 90px;
          background: var(--navy-border);
          align-self: center;
          flex-shrink: 0;
        }

        /* ── STATS ── */
        .acc-stats {
          display: flex;
          gap: 40px;
          flex: 1;
          justify-content: center;
        }

        .acc-stat { text-align: center; }

        .acc-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          color: var(--blue-bright);
          line-height: 1;
          text-shadow: 0 0 20px rgba(56,139,253,0.3);
        }

        .acc-stat-label {
          font-size: 10.5px;
          color: var(--text-muted);
          margin-top: 5px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 500;
        }

        /* ══════════════════════════════
           SECTION TITLE  (matches your admin "OVERVIEW", "LIVE ACTIVITY" style)
        ══════════════════════════════ */
        .acc-sec-title {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin: 36px 0 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .acc-sec-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--navy-border);
        }

        /* ══════════════════════════════
           QUICK ACTIONS
        ══════════════════════════════ */
        .acc-actions { display: flex; gap: 12px; flex-wrap: wrap; }

        .acc-action-btn {
          padding: 12px 20px;
          border-radius: 10px;
          border: 1px solid var(--navy-border);
          background: var(--navy-card);
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          color: var(--text-sec);
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: var(--shadow-card);
        }

        .acc-action-btn:hover {
          border-color: var(--blue-bright);
          background: var(--blue-chip);
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(26,109,255,0.2);
          color: var(--blue-bright);
        }

        .acc-action-icon {
          width: 32px; height: 32px;
          border-radius: 7px;
          background: rgba(56,139,253,0.08);
          border: 1px solid rgba(56,139,253,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          transition: background 0.2s;
        }

        .acc-action-btn:hover .acc-action-icon {
          background: rgba(56,139,253,0.18);
          border-color: rgba(56,139,253,0.3);
        }

        /* ══════════════════════════════
           PRODUCT GRID
        ══════════════════════════════ */
        .acc-product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
          gap: 14px;
        }

        .acc-product-card {
          background: var(--navy-card);
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid var(--navy-border);
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s;
          box-shadow: var(--shadow-card);
        }

        .acc-product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(5,13,26,0.8), 0 0 0 1px rgba(56,139,253,0.25);
          border-color: rgba(56,139,253,0.3);
        }

        .acc-product-img {
          width: 100%; height: 145px;
          object-fit: cover;
          display: block;
          background: var(--navy-elevated);
          /* slight blue tint overlay on image like your product cards */
          filter: brightness(0.95);
          transition: filter 0.2s;
        }

        .acc-product-card:hover .acc-product-img {
          filter: brightness(1.05);
        }

        .acc-product-info { padding: 11px 13px 8px; }

        .acc-product-name {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--text-sec);
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .acc-product-price {
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--blue-bright);
        }

        .acc-product-price span {
          font-size: 12px;
          font-weight: 600;
          opacity: 0.8;
        }

        /* matches "Add to Cart" button from your product page exactly */
        .acc-add-btn {
          display: block;
          width: calc(100% - 26px);
          margin: 8px 13px 13px;
          padding: 9px;
          border: none;
          border-radius: 7px;
          background: linear-gradient(135deg, var(--blue-main), #0052d4);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 3px 12px rgba(26,109,255,0.35);
          letter-spacing: 0.2px;
        }

        .acc-add-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 18px rgba(26,109,255,0.5);
        }

        /* ══════════════════════════════
           FADE ANIMATIONS
        ══════════════════════════════ */
        .fade-up {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .fade-up.visible { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 0.12s; }
        .d2 { transition-delay: 0.24s; }

        /* ══════════════════════════════
           RESPONSIVE
        ══════════════════════════════ */
        @media (max-width: 640px) {
          .acc-banner { padding: 0 20px 26px; height: 190px; }
          .acc-banner-title { font-size: 26px; }
          .acc-banner-badge { display: none; }
          .acc-profile-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 20px;
            gap: 16px;
            margin-top: -36px;
          }
          .acc-divider { display: none; }
          .acc-stats { justify-content: flex-start; gap: 28px; }
          .acc-content { padding: 0 14px; }
          .acc-stat-num { font-size: 26px; }
        }
      `}</style>

      <div className="acc">

        {/* ── BANNER ── */}
        <div className="acc-banner">
          <div className="acc-banner-dots" />
          <div className="acc-banner-orb1" />
          <div className="acc-banner-orb2" />
          <div className="acc-banner-badge">ResolveIt OneAI</div>
          <h1 className="acc-banner-title">My <span>Account</span></h1>
        </div>

        <div className="acc-content">

          {/* ── PROFILE ── */}
          <div className={`acc-profile-card ${loaded ? "visible" : ""}`}>
            <div className="acc-avatar-wrap">
              <img
                className="acc-avatar"
                src={
                  user?.profilePic
                    ? `http://localhost:5000/uploads/${user.profilePic}`
                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="profile"
              />
              <div className="acc-avatar-ring" />
            </div>

            <div>
              <div className="acc-profile-name">{user?.name || "Your Name"}</div>
              {PROFILE_FIELDS.map(({ icon, key, fallback }) => (
                <div key={key} className="acc-profile-detail">
                  {icon} {user?.[key] || fallback}
                </div>
              ))}
              <button
                className="acc-edit-btn"
                onClick={() => navigate(ROUTES.SETTINGS)}
              >
                ✏️ Edit Profile
              </button>
            </div>

            <div className="acc-divider" />

            <div className="acc-stats">
              <div className="acc-stat">
                <div className="acc-stat-num">{insights.totalOrders || 0}</div>
                <div className="acc-stat-label">Orders</div>
              </div>
              <div className="acc-stat">
                <div className="acc-stat-num">₹{insights.totalSpent || 0}</div>
                <div className="acc-stat-label">Total Spent</div>
              </div>
            </div>
          </div>

          {/* ── QUICK ACTIONS ── */}
          <div className={`fade-up d1 ${loaded ? "visible" : ""}`}>
            <div className="acc-sec-title">⚡ Quick Actions</div>
            <div className="acc-actions">
              {QUICK_ACTIONS.map(({ label, icon, path }) => (
                <button
                  key={label}
                  className="acc-action-btn"
                  onClick={() => navigate(path)}
                >
                  <span className="acc-action-icon">{icon}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ── RECOMMENDATIONS ── */}
          <div className={`fade-up d2 ${loaded ? "visible" : ""}`}>
            <div className="acc-sec-title">🛍️ Recommended for You</div>
            <div className="acc-product-grid">
              {recommendations.map((p) => (
                <div key={p.id} className="acc-product-card">
                  <img
                    className="acc-product-img"
                    src={`http://localhost:5000/uploads/${p.image}`}
                    alt={p.name}
                  />
                  <div className="acc-product-info">
                    <div className="acc-product-name">{p.name}</div>
                    <div className="acc-product-price">
                      <span>₹</span>{p.price}
                    </div>
                  </div>
                  <button className="acc-add-btn">Add to Cart</button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}