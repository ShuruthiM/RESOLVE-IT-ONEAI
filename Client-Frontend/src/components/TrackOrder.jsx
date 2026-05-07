import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const STATUS_STEPS = [
  { key: "PLACED",           label: "Order Placed",      icon: "📋" },
  { key: "SHIPPED",          label: "Shipped",            icon: "🚚" },
  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery",   icon: "📦" },
  { key: "DELIVERED",        label: "Delivered",          icon: "✅" },
];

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
    --green-glow:  rgba(34,197,94,0.25);

    --amber:       #f59e0b;
    --amber-dim:   rgba(245,158,11,0.10);

    --t1:  #eef2ff;
    --t2:  #94a8c8;
    --t3:  #5a7090;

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
  .tko-root {
    font-family: var(--sans);
    background: var(--bg);
    color: var(--t1);
    min-height: 100vh;
    padding-bottom: 60px;
  }

  /* ── Top bar ── */
  .tko-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 60px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .tko-back-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--elevated);
    border: 1px solid var(--border-lt);
    border-radius: 8px;
    padding: 8px 16px;
    font-family: var(--sans);
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t2);
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }

  .tko-back-btn:hover {
    background: var(--hover);
    color: var(--t1);
    border-color: var(--blue);
  }

  .tko-topbar-title {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
  }

  .tko-order-id {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    color: var(--blue-bright);
    background: var(--blue-dim);
    border: 1px solid rgba(37,99,235,0.25);
    padding: 6px 14px;
    border-radius: 6px;
  }

  /* ── Content ── */
  .tko-content {
    max-width: 860px;
    margin: 0 auto;
    padding: 36px 24px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* ── Section label ── */
  .tko-section-label {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--t3);
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .tko-section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Panel ── */
  .tko-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    animation: fadeup 0.4s ease both;
  }

  @keyframes fadeup {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .tko-panel-header {
    padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .tko-panel-title {
    font-size: var(--fs-md);
    font-weight: 700;
    color: var(--t1);
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .tko-panel-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--blue-bright);
    flex-shrink: 0;
  }

  .tko-panel-body {
    padding: 28px 24px;
  }

  /* ── Status badge ── */
  .tko-status-badge {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 20px;
  }

  .tko-status-badge.delivered  { color: var(--green); background: var(--green-dim); border: 1px solid rgba(34,197,94,0.25); }
  .tko-status-badge.shipped    { color: var(--blue-bright); background: var(--blue-dim); border: 1px solid rgba(59,130,246,0.25); }
  .tko-status-badge.placed     { color: var(--amber); background: var(--amber-dim); border: 1px solid rgba(245,158,11,0.25); }
  .tko-status-badge.default    { color: var(--t2); background: var(--elevated); border: 1px solid var(--border-lt); }

  /* ── Timeline ── */
  .tko-timeline {
    display: flex;
    align-items: flex-start;
    position: relative;
    gap: 0;
    margin-bottom: 20px;
  }

  /* Connector line behind steps */
  .tko-timeline-track {
    position: absolute;
    top: 22px;
    left: calc(12.5%);
    right: calc(12.5%);
    height: 3px;
    background: var(--border);
    border-radius: 3px;
    z-index: 0;
  }

  .tko-timeline-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--green), var(--blue-bright));
    transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 0 10px var(--green-glow);
  }

  /* Step */
  .tko-step {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    position: relative;
    z-index: 1;
  }

  .tko-step-circle {
    width: 46px; height: 46px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    border: 2.5px solid var(--border);
    background: var(--surface);
    transition: all 0.3s ease;
    position: relative;
  }

  .tko-step.done .tko-step-circle {
    border-color: var(--green);
    background: var(--green-dim);
    box-shadow: 0 0 16px var(--green-glow);
  }

  .tko-step.current .tko-step-circle {
    border-color: var(--blue-bright);
    background: var(--blue-dim);
    box-shadow: 0 0 16px var(--blue-glow);
    animation: stepPulse 2s ease-in-out infinite;
  }

  @keyframes stepPulse {
    0%, 100% { box-shadow: 0 0 16px var(--blue-glow); }
    50%       { box-shadow: 0 0 28px rgba(59,130,246,0.45); }
  }

  .tko-step-label {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t3);
    text-align: center;
    line-height: 1.3;
    transition: color 0.3s;
  }

  .tko-step.done .tko-step-label,
  .tko-step.current .tko-step-label {
    color: var(--t1);
  }

  .tko-step-sub {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--t3);
    text-align: center;
    margin-top: -8px;
  }

  .tko-step.done    .tko-step-sub { color: var(--green); }
  .tko-step.current .tko-step-sub { color: var(--blue-bright); }

  /* ── Items list ── */
  .tko-item {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 16px 0;
    border-bottom: 1px solid var(--border);
  }

  .tko-item:last-child { border-bottom: none; }

  .tko-item-img {
    width: 72px; height: 72px;
    object-fit: contain;
    border-radius: 10px;
    border: 1px solid var(--border-lt);
    background: var(--elevated);
    padding: 8px;
    flex-shrink: 0;
  }

  .tko-item-img-placeholder {
    width: 72px; height: 72px;
    border-radius: 10px;
    border: 1px solid var(--border-lt);
    background: var(--elevated);
    display: flex; align-items: center; justify-content: center;
    font-size: 26px;
    flex-shrink: 0;
  }

  .tko-item-info { flex: 1; min-width: 0; }

  .tko-item-name {
    font-size: var(--fs-md);
    font-weight: 600;
    color: var(--t1);
    margin-bottom: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .tko-item-qty {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    color: var(--t3);
  }

  .tko-item-price {
    font-family: var(--mono);
    font-size: var(--fs-lg);
    font-weight: 500;
    color: var(--t1);
    flex-shrink: 0;
  }

  /* ── Address card ── */
  .tko-address-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .tko-addr-field { display: flex; flex-direction: column; gap: 4px; }

  .tko-addr-key {
    font-family: var(--mono);
    font-size: var(--fs-xs);
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--t3);
  }

  .tko-addr-val {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--t1);
  }

  /* ── Loading ── */
  .tko-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: var(--bg);
    gap: 16px;
  }

  .tko-loading-logo {
    width: 44px; height: 44px;
    background: var(--blue);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; font-weight: 700; color: #fff;
    animation: logopulse 1.4s ease-in-out infinite;
  }

  @keyframes logopulse {
    0%, 100% { box-shadow: 0 0 0 0 var(--blue-glow); }
    50%       { box-shadow: 0 0 0 14px transparent; }
  }

  .tko-loading-text {
    font-family: var(--mono);
    font-size: var(--fs-sm);
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--t3);
  }

  .tko-loading-bar {
    width: 140px; height: 2px;
    background: var(--border);
    border-radius: 2px;
    overflow: hidden;
  }

  .tko-loading-fill-bar {
    height: 100%;
    width: 45%;
    background: var(--blue);
    border-radius: 2px;
    animation: loadslide 1.1s ease-in-out infinite alternate;
  }

  @keyframes loadslide {
    from { transform: translateX(-100%); }
    to   { transform: translateX(230%); }
  }

  /* ── Summary row ── */
  .tko-summary-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
    font-size: var(--fs-sm);
  }

  .tko-summary-row:last-child { border-bottom: none; }
  .tko-summary-key { color: var(--t3); }
  .tko-summary-val { font-weight: 600; color: var(--t1); font-family: var(--mono); }
  .tko-summary-val.total { color: var(--blue-bright); font-size: var(--fs-md); }
`;

function getStatusClass(status) {
  if (!status) return "default";
  const s = status.toUpperCase();
  if (s === "DELIVERED") return "delivered";
  if (s === "SHIPPED" || s === "OUT_FOR_DELIVERY") return "shipped";
  if (s === "PLACED") return "placed";
  return "default";
}

export default function TrackOrder() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [order, setOrder] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/orders/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrder(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchOrder();
  }, [id, token]);

  if (!order) return (
    <>
      <style>{styles}</style>
      <div className="tko-loading">
        <div className="tko-loading-logo">📦</div>
        <div className="tko-loading-text">Loading order</div>
        <div className="tko-loading-bar">
          <div className="tko-loading-fill-bar" />
        </div>
      </div>
    </>
  );

  const currentStep = STATUS_STEPS.findIndex(s => s.key === order.order_status);
  const fillPct     = currentStep <= 0 ? 0 : (currentStep / (STATUS_STEPS.length - 1)) * 100;

  return (
    <>
      <style>{styles}</style>
      <div className="tko-root">

        {/* ── Topbar ── */}
        <div className="tko-topbar">
          <button className="tko-back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <div className="tko-topbar-title">Track Order</div>
          <div className="tko-order-id">#{order.id}</div>
        </div>

        <div className="tko-content">

          {/* ── Tracking Timeline ── */}
          <div>
            <div className="tko-section-label">Delivery Progress</div>
            <div className="tko-panel">
              <div className="tko-panel-header">
                <div className="tko-panel-title">
                  <div className="tko-panel-dot" />
                  Order #{order.id}
                </div>
                <span className={`tko-status-badge ${getStatusClass(order.order_status)}`}>
                  {order.order_status?.replaceAll("_", " ") || "PLACED"}
                </span>
              </div>
              <div className="tko-panel-body">

                {/* Steps */}
                <div className="tko-timeline">
                  <div className="tko-timeline-track">
                    <div className="tko-timeline-fill" style={{ width: `${fillPct}%` }} />
                  </div>
                  {STATUS_STEPS.map((step, index) => {
                    const isDone    = index < currentStep;
                    const isCurrent = index === currentStep;
                    const cls = isDone ? "done" : isCurrent ? "current" : "";
                    return (
                      <div key={step.key} className={`tko-step ${cls}`}>
                        <div className="tko-step-circle">{step.icon}</div>
                        <div className="tko-step-label">{step.label}</div>
                        <div className="tko-step-sub">
                          {isDone ? "Completed" : isCurrent ? "In Progress" : "Pending"}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          </div>

          {/* ── Order Items ── */}
          <div>
            <div className="tko-section-label">Items Ordered</div>
            <div className="tko-panel">
              <div className="tko-panel-body" style={{ padding: "8px 24px" }}>
                {order.items.map((item) => (
                  <div key={item.id} className="tko-item">
                    {item.image
                      ? <img
                          className="tko-item-img"
                          src={`http://localhost:5000/uploads/${item.image}`}
                          alt={item.product_name}
                        />
                      : <div className="tko-item-img-placeholder">📦</div>
                    }
                    <div className="tko-item-info">
                      <div className="tko-item-name">{item.product_name}</div>
                      <div className="tko-item-qty">Qty: {item.quantity}</div>
                    </div>
                    <div className="tko-item-price">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Order Summary + Address (side by side) ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

            {/* Summary */}
            <div>
              <div className="tko-section-label">Order Summary</div>
              <div className="tko-panel">
                <div className="tko-panel-body">
                  {[
                    ["Subtotal",        `₹${Number(order.subtotal).toLocaleString("en-IN")}`],
                    ["Tax (5%)",        `₹${Number(order.tax).toLocaleString("en-IN")}`],
                    ["Payment Method",  order.payment_method],
                  ].map(([k, v]) => (
                    <div className="tko-summary-row" key={k}>
                      <span className="tko-summary-key">{k}</span>
                      <span className="tko-summary-val">{v}</span>
                    </div>
                  ))}
                  <div className="tko-summary-row">
                    <span className="tko-summary-key">Total</span>
                    <span className="tko-summary-val total">
                      ₹{Number(order.total).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <div className="tko-section-label">Delivery Address</div>
              <div className="tko-panel">
                <div className="tko-panel-body">
                  <div className="tko-address-grid">
                    {[
                      ["Name",         order.full_name],
                      ["Mobile",       order.mobile],
                      ["House / Flat", order.house_no],
                      ["Area",         order.area_street],
                      ["City",         order.city],
                      ["State",        order.state],
                      ["Pincode",      order.pincode],
                      ["Type",         order.address_type],
                    ].map(([k, v]) => (
                      <div className="tko-addr-field" key={k}>
                        <span className="tko-addr-key">{k}</span>
                        <span className="tko-addr-val">{v || "—"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}