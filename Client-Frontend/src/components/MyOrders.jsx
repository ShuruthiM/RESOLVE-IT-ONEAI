import { useState, useEffect } from "react";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ISSUE_TYPES = [
  "Item damaged",
  "Wrong product delivered",
  "Missing parts",
  "Quality not good",
  "Other",
];

const STATUS_COLORS = {
  DELIVERED: { color: "#22c55e", bg: "rgba(34,197,94,0.10)",  border: "rgba(34,197,94,0.25)"  },
  PENDING:   { color: "#f59e0b", bg: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.25)" },
  CANCELLED: { color: "#ef4444", bg: "rgba(239,68,68,0.10)",  border: "rgba(239,68,68,0.25)"  },
  DEFAULT:   { color: "#3b82f6", bg: "rgba(59,130,246,0.10)", border: "rgba(59,130,246,0.25)" },
};

function getStatusStyle(status) {
  return STATUS_COLORS[status] || STATUS_COLORS.DEFAULT;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --bg:          #080d18;
    --surface:     #0f1729;
    --elevated:    #162038;
    --hover:       #1a2845;
    --border:      #1c2e4a;
    --border-lt:   #243654;

    --blue:        #2563eb;
    --blue-bright: #3b82f6;
    --blue-glow:   rgba(37,99,235,0.22);
    --blue-dim:    rgba(37,99,235,0.09);

    --green:       #22c55e;
    --green-dim:   rgba(34,197,94,0.10);
    --red:         #ef4444;
    --red-dim:     rgba(239,68,68,0.10);
    --amber:       #f59e0b;
    --amber-dim:   rgba(245,158,11,0.10);

    --t1: #eef2ff;
    --t2: #94a8c8;
    --t3: #5a7090;

    --sans: 'IBM Plex Sans', sans-serif;
    --mono: 'IBM Plex Mono', monospace;

    --fs-xs:  12px;
    --fs-sm:  14px;
    --fs-md:  16px;
    --fs-lg:  20px;
    --fs-xl:  26px;
    --fs-2xl: 34px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* ── Root ── */
  .ord-root {
    font-family: var(--sans);
    background: var(--bg);
    color: var(--t1);
    min-height: 100vh;
    padding-bottom: 80px;
  }

  /* ── Hero Banner ── */
  .ord-hero {
    position: relative;
    height: 190px;
    background: linear-gradient(135deg, #060b14 0%, #0d1f3c 50%, #0f2354 100%);
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    padding: 0 44px 32px;
    border-bottom: 1px solid var(--border);
  }

  .ord-hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.25;
  }

  .ord-hero-glow {
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%);
    top: -200px; right: -60px;
    pointer-events: none;
  }

  .ord-back-btn {
    position: absolute; top: 22px; left: 40px;
    display: flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px;
    padding: 7px 14px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: rgba(255,255,255,0.65);
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
  }
  .ord-back-btn:hover { background: rgba(255,255,255,0.12); color: #fff; }

  .ord-hero-title {
    font-size: var(--fs-2xl);
    font-weight: 700;
    color: var(--t1);
    letter-spacing: -0.8px;
    line-height: 1;
    position: relative;
  }
  .ord-hero-title span { color: var(--blue-bright); }

  .ord-hero-sub {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    color: var(--t3);
    margin-top: 6px;
    position: relative;
  }

  /* ── Content ── */
  .ord-content {
    max-width: 980px;
    margin: 0 auto;
    padding: 32px 24px;
  }

  /* ── Filter Chips ── */
  .ord-filter-row {
    display: flex;
    gap: 10px;
    margin-bottom: 28px;
    flex-wrap: wrap;
  }

  .ord-chip {
    padding: 8px 18px;
    border-radius: 20px;
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t3);
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    transition: all 0.18s;
    font-family: var(--sans);
  }
  .ord-chip:hover { border-color: var(--border-lt); color: var(--t2); }
  .ord-chip.active {
    background: var(--blue-dim);
    border-color: rgba(37,99,235,0.35);
    color: #93c5fd;
  }

  /* ── Order Card ── */
  .ord-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    margin-bottom: 20px;
    overflow: hidden;
    animation: fadeUp 0.4s ease both;
    transition: border-color 0.2s;
  }
  .ord-card:hover { border-color: var(--border-lt); }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Card Header */
  .ord-card-header {
    background: var(--elevated);
    padding: 14px 24px;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 12px;
    border-bottom: 1px solid var(--border);
  }

  .ord-header-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--t3);
    margin-bottom: 4px;
  }

  .ord-header-val {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t1);
  }
  .ord-header-val.blue { color: var(--blue-bright); font-family: var(--mono); }
  .ord-header-right { text-align: right; }

  /* Card Body */
  .ord-card-body { padding: 8px 24px 20px; }

  /* Item Row */
  .ord-item {
    display: grid;
    grid-template-columns: 88px 1fr auto;
    gap: 20px;
    align-items: center;
    padding: 18px 0;
    border-bottom: 1px solid var(--border);
  }
  .ord-item:last-of-type { border-bottom: none; }

  .ord-item-img {
    width: 84px; height: 84px;
    object-fit: contain;
    border: 1px solid var(--border-lt);
    border-radius: 12px;
    padding: 8px;
    background: var(--elevated);
  }

  .ord-item-name {
    font-size: var(--fs-md);
    font-weight: 600;
    color: var(--t1);
    margin-bottom: 5px;
  }

  .ord-item-qty {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    color: var(--t3);
    margin-bottom: 8px;
  }

  .ord-status-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 20px;
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.5px;
    border: 1px solid;
  }

  .ord-status-badge::before {
    content: '';
    width: 6px; height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }

  /* Button group */
  .ord-btn-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
  }

  .ord-btn-primary {
    padding: 9px 18px;
    background: var(--blue);
    border: none;
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: #fff;
    cursor: pointer;
    transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
    white-space: nowrap;
    box-shadow: 0 3px 12px var(--blue-glow);
  }
  .ord-btn-primary:hover {
    background: var(--blue-bright);
    transform: translateY(-1px);
    box-shadow: 0 5px 18px var(--blue-glow);
  }

  .ord-btn-secondary {
    padding: 9px 18px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t2);
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
    white-space: nowrap;
  }
  .ord-btn-secondary:hover {
    background: var(--hover);
    border-color: var(--blue);
    color: #93c5fd;
  }

  .ord-btn-ghost {
    padding: 9px 18px;
    background: var(--red-dim);
    border: 1px solid rgba(239,68,68,0.25);
    border-radius: 8px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--red);
    cursor: pointer;
    transition: background 0.15s;
    white-space: nowrap;
  }
  .ord-btn-ghost:hover { background: rgba(239,68,68,0.18); }

  /* Address strip */
  .ord-address-strip {
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
    font-size: var(--fs-sm);
    color: var(--t3);
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono);
  }

  /* ── Modal ── */
  .ord-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.72);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000;
    animation: fadein 0.2s ease;
  }
  @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }

  .ord-modal {
    background: var(--surface);
    border: 1px solid var(--border-lt);
    border-radius: 18px;
    width: 460px; max-width: 95vw;
    box-shadow: 0 32px 72px rgba(0,0,0,0.6);
    overflow: hidden;
    animation: popIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.94) translateY(16px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  .ord-modal-header {
    padding: 20px 26px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    background: var(--elevated);
  }

  .ord-modal-title {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
  }

  .ord-modal-close {
    width: 32px; height: 32px;
    background: var(--surface);
    border: 1px solid var(--border-lt);
    border-radius: 8px;
    color: var(--t2);
    cursor: pointer;
    font-size: var(--fs-sm);
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s, color 0.15s;
  }
  .ord-modal-close:hover { background: var(--red-dim); color: var(--red); border-color: rgba(239,68,68,0.3); }

  .ord-modal-body { padding: 24px 26px; }

  .ord-field-label {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--t3);
    margin-bottom: 7px;
    display: block;
  }

  .ord-select, .ord-textarea {
    width: 100%;
    padding: 12px 14px;
    border-radius: 9px;
    border: 1.5px solid var(--border);
    font-family: var(--sans);
    font-size: var(--fs-sm);
    color: var(--t1);
    background: var(--elevated);
    margin-bottom: 18px;
    outline: none;
    transition: border-color 0.2s;
  }
  .ord-select:focus, .ord-textarea:focus { border-color: var(--blue); }
  .ord-select option { background: var(--elevated); }
  .ord-textarea { height: 100px; resize: none; }

  .ord-file-wrap {
    border: 1.5px dashed var(--border-lt);
    border-radius: 10px;
    padding: 20px;
    text-align: center;
    margin-bottom: 22px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    background: var(--elevated);
  }
  .ord-file-wrap:hover { border-color: var(--blue); background: var(--blue-dim); }
  .ord-file-wrap p { font-size: var(--fs-sm); color: var(--t3); margin-top: 6px; }

  .ord-file-input { display: none; }

  .ord-modal-footer {
    display: flex; gap: 10px; justify-content: flex-end;
    padding-top: 4px;
  }

  /* ── Empty state ── */
  .ord-empty {
    text-align: center;
    padding: 80px 20px;
    color: var(--t3);
  }
  .ord-empty-icon { font-size: 48px; margin-bottom: 16px; }
  .ord-empty-title { font-size: var(--fs-lg); font-weight: 600; color: var(--t2); margin-bottom: 8px; }
  .ord-empty-sub { font-size: var(--fs-sm); }

  /* ── Section label ── */
  .ord-count-label {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    color: var(--t3);
    letter-spacing: 1px;
    margin-bottom: 20px;
    text-transform: uppercase;
  }

  @media (max-width: 640px) {
    .ord-hero { height: 160px; padding: 0 20px 24px; }
    .ord-hero-title { font-size: 26px; }
    .ord-card-header { grid-template-columns: 1fr 1fr; }
    .ord-item { grid-template-columns: 72px 1fr; }
    .ord-btn-wrap { flex-direction: row; flex-wrap: wrap; grid-column: 1/-1; }
    .ord-content { padding: 24px 12px; }
  }
`;

export default function MyOrders() {
  const navigate = useNavigate();
  const [orders,         setOrders]         = useState([]);
  const [activeFilter,   setActiveFilter]   = useState("All");
  const [showComplaint,  setShowComplaint]  = useState(false);
  const [selectedOrder,  setSelectedOrder]  = useState(null);
  const [issueType,      setIssueType]      = useState("");
  const [complaintText,  setComplaintText]  = useState("");
  const [complaintImage, setComplaintImage] = useState(null);
  const [submitting,     setSubmitting]     = useState(false);

  const user  = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/orders/my-orders",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(data);
      } catch (err) { console.error(err); }
    };
    if (user && token) fetchOrders();
  }, []);

  const submitComplaint = async () => {
    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("full_name",   user.name);
      formData.append("order_id",    selectedOrder.id);
      formData.append("issue_type",  issueType);
      formData.append("description", complaintText);
      if (complaintImage) formData.append("image", complaintImage);

      await axios.post(
        "http://localhost:5000/api/complaints/user_complaints",
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );

      alert("Complaint submitted successfully");
      setShowComplaint(false);
      setIssueType(""); setComplaintText(""); setComplaintImage(null);
    } catch (err) {
      console.error(err);
      alert("Error submitting complaint");
    } finally { setSubmitting(false); }
  };

  if (!user) return (
    <>
      <style>{styles}</style>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#080d18", color: "#94a8c8", fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 16 }}>
        Please login to view your orders.
      </div>
    </>
  );

  const FILTERS = ["All", "Delivered", "In Progress", "Cancelled"];

  return (
    <>
      <style>{styles}</style>
      <div className="ord-root">

        {/* ── Hero ── */}
        <div className="ord-hero">
          <div className="ord-hero-grid" />
          <div className="ord-hero-glow" />
          <button className="ord-back-btn" onClick={() => navigate(-1)}>
            <FaArrowLeft size={11} /> Back
          </button>
          <div>
            <div className="ord-hero-title">Your <span>Orders</span></div>
            <div className="ord-hero-sub">{orders.length} order{orders.length !== 1 ? "s" : ""} found</div>
          </div>
        </div>

        <div className="ord-content">

          {/* ── Filter chips ── */}
          <div className="ord-filter-row">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`ord-chip ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {orders.length === 0 ? (
            <div className="ord-empty">
              <div className="ord-empty-icon">📦</div>
              <div className="ord-empty-title">No orders yet</div>
              <div className="ord-empty-sub">Your placed orders will appear here</div>
            </div>
          ) : (
            <>
              <div className="ord-count-label">{orders.length} Total Orders</div>
              {orders.map((order, i) => {
                const st = getStatusStyle(order.payment_status);
                return (
                  <div
                    key={order.id}
                    className="ord-card"
                    style={{ animationDelay: `${i * 0.06}s` }}
                  >
                    {/* Header */}
                    <div className="ord-card-header">
                      <div>
                        <div className="ord-header-label">Order Placed</div>
                        <div className="ord-header-val">
                          {new Date(order.created_at).toLocaleDateString("en-IN", {
                            day: "numeric", month: "short", year: "numeric"
                          })}
                        </div>
                      </div>
                      <div>
                        <div className="ord-header-label">Total</div>
                        <div className="ord-header-val blue">₹{Number(order.total).toLocaleString("en-IN")}</div>
                      </div>
                      <div>
                        <div className="ord-header-label">Ship To</div>
                        <div className="ord-header-val">{user.name}</div>
                      </div>
                      <div className="ord-header-right">
                        <div className="ord-header-label">Order #</div>
                        <div className="ord-header-val blue">{order.id}</div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="ord-card-body">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="ord-item">
                          <img
                            className="ord-item-img"
                            src={`http://localhost:5000/uploads/${item.image || "no-image.png"}`}
                            alt={item.product_name}
                          />
                          <div>
                            <div className="ord-item-name">{item.product_name}</div>
                            <div className="ord-item-qty">Qty: {item.quantity}</div>
                            <span
                              className="ord-status-badge"
                              style={{ color: st.color, background: st.bg, borderColor: st.border }}
                            >
                              {order.payment_status}
                            </span>
                          </div>
                          <div className="ord-btn-wrap">
                            <button className="ord-btn-primary" onClick={() => navigate(`/track/${order.id}`)}>
                              Track Order
                            </button>
                            <button className="ord-btn-secondary">
                              Buy Again
                            </button>
                            <button
                              className="ord-btn-ghost"
                              onClick={() => { setSelectedOrder(order); setShowComplaint(true); }}
                            >
                              Return / Replace
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="ord-address-strip">
                        📍 {order.house_no}, {order.area_street}, {order.city}, {order.state} — {order.pincode}
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* ── Complaint Modal ── */}
        {showComplaint && (
          <div className="ord-overlay" onClick={() => setShowComplaint(false)}>
            <div className="ord-modal" onClick={e => e.stopPropagation()}>
              <div className="ord-modal-header">
                <div className="ord-modal-title">Return or Replace Item</div>
                <button className="ord-modal-close" onClick={() => setShowComplaint(false)}>✕</button>
              </div>
              <div className="ord-modal-body">
                <label className="ord-field-label">What's the problem?</label>
                <select className="ord-select" value={issueType} onChange={e => setIssueType(e.target.value)}>
                  <option value="">Select Issue</option>
                  {ISSUE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>

                <label className="ord-field-label">Describe the issue</label>
                <textarea
                  className="ord-textarea"
                  value={complaintText}
                  onChange={e => setComplaintText(e.target.value)}
                  placeholder="Tell us what went wrong..."
                />

                <label className="ord-field-label">Upload Image Proof</label>
                <label className="ord-file-wrap">
                  <div style={{ fontSize: 28 }}>📎</div>
                  <p>{complaintImage ? complaintImage.name : "Click to upload photo"}</p>
                  <input type="file" className="ord-file-input" onChange={e => setComplaintImage(e.target.files[0])} />
                </label>

                <div className="ord-modal-footer">
                  <button className="ord-btn-secondary" onClick={() => setShowComplaint(false)}>Cancel</button>
                  <button className="ord-btn-primary" onClick={submitComplaint} disabled={submitting}>
                    {submitting ? "Submitting…" : "Submit Request"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
