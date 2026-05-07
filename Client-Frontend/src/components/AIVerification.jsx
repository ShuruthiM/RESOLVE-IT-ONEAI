// import { useState } from "react";
// import axios from "axios";
// import { Doughnut } from "react-chartjs-2";
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend);

// /* ─────────────────────────────────────────
//    CSS VARIABLES — change to retheme
//    ───────────────────────────────────────── */
// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

//   :root {
//     --bg:#080d18; --surface:#0f1729; --elevated:#162038; --hover:#1a2845;
//     --border:#1c2e4a; --border-lt:#243654;
//     --blue:#2563eb; --blue-bright:#3b82f6; --blue-glow:rgba(37,99,235,0.22); --blue-dim:rgba(37,99,235,0.09);
//     --red:#ef4444; --amber:#f59e0b; --green:#22c55e;
//     --red-dim:rgba(239,68,68,0.10); --amber-dim:rgba(245,158,11,0.10); --green-dim:rgba(34,197,94,0.10);
//     --t1:#eef2ff; --t2:#94a8c8; --t3:#5a7090;
//     --sans:'IBM Plex Sans',sans-serif; --mono:'IBM Plex Mono',monospace;
//     --fs-xs:11px; --fs-sm:13px; --fs-md:14px; --fs-lg:16px; --fs-xl:22px; --fs-3xl:40px;
//   }

//   *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

//   .aiv-root { font-family:var(--sans); background:var(--bg); color:var(--t1); min-height:100vh; padding:32px 36px 60px; }

//   /* Header */
//   .aiv-page-header { margin-bottom:28px; }
//   .aiv-page-title { font-size:var(--fs-xl); font-weight:700; color:var(--t1); letter-spacing:-0.4px; margin-bottom:4px; }
//   .aiv-page-sub { font-family:var(--mono); font-size:var(--fs-sm); color:var(--t3); }

//   /* Section label */
//   .aiv-section-label { font-family:var(--mono); font-size:var(--fs-xs); letter-spacing:2px; text-transform:uppercase; color:var(--t3); margin-bottom:14px; display:flex; align-items:center; gap:10px; }
//   .aiv-section-label::after { content:''; flex:1; height:1px; background:var(--border); }

//   /* Upload grid */
//   .aiv-upload-grid { display:flex; gap:16px; margin-bottom:24px; }
//   .aiv-upload-box { flex:1; height:220px; background:var(--surface); border:1.5px dashed var(--border-lt); border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; padding-top:28px; gap:8px; cursor:pointer; position:relative; overflow:hidden; transition:border-color 0.2s, background 0.2s, transform 0.2s; }
//   .aiv-upload-box:hover { border-color:var(--blue-bright); background:var(--elevated); transform:translateY(-2px); }
//   .aiv-upload-box.has-file { border-style:solid; border-color:var(--green); background:var(--green-dim); padding-top:0; justify-content:center; }

//   .aiv-upload-icon-wrap { width:44px; height:44px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:18px; background:var(--blue-dim); border:1px solid rgba(59,130,246,0.25); flex-shrink:0; }
//   .aiv-upload-title { font-size:var(--fs-sm); font-weight:600; color:var(--t1); }
//   .aiv-upload-hint { font-size:var(--fs-xs); color:var(--t3); }
//   .aiv-preview { width:100%; height:100%; object-fit:cover; border-radius:13px; }
//   .aiv-upload-btn { position:absolute; bottom:10px; font-size:var(--fs-xs); font-weight:600; padding:6px 14px; background:rgba(0,0,0,0.6); color:#fff; border-radius:6px; border:none; cursor:pointer; letter-spacing:0.3px; }
//   .aiv-upload-input { display:none; }

//   /* Run button */
//   .aiv-run-btn { width:100%; padding:16px; background:var(--blue); border:none; border-radius:12px; font-family:var(--sans); font-size:var(--fs-md); font-weight:700; color:#fff; cursor:pointer; transition:background 0.15s, transform 0.15s; box-shadow:0 6px 24px var(--blue-glow); margin-bottom:32px; display:flex; align-items:center; justify-content:center; gap:10px; letter-spacing:0.2px; }
//   .aiv-run-btn:hover:not(:disabled) { background:var(--blue-bright); transform:translateY(-1px); }
//   .aiv-run-btn:disabled { opacity:0.5; cursor:not-allowed; transform:none; }

//   /* Spinner */
//   .aiv-spinner { width:17px; height:17px; border:2.5px solid rgba(255,255,255,0.25); border-top-color:#fff; border-radius:50%; animation:spin 0.7s linear infinite; flex-shrink:0; }
//   @keyframes spin { to { transform:rotate(360deg); } }
//   @keyframes fadeup { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }

//   /* Result row — equal height */
//   .aiv-result-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px; align-items:stretch; animation:fadeup 0.4s ease; }

//   /* Panel */
//   .aiv-panel { background:var(--surface); border:1px solid var(--border); border-radius:14px; overflow:hidden; display:flex; flex-direction:column; }
//   .aiv-panel-header { padding:14px 20px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:9px; flex-shrink:0; }
//   .aiv-panel-title { font-size:var(--fs-md); font-weight:700; color:var(--t1); display:flex; align-items:center; gap:9px; }
//   .aiv-panel-dot { width:8px; height:8px; border-radius:50%; background:var(--blue-bright); flex-shrink:0; }
//   .aiv-panel-body { padding:24px 20px; display:flex; flex-direction:column; align-items:center; gap:16px; flex:1; }
//   .aiv-panel-body.left-align { align-items:flex-start; }

//   /* Donut */
//   .aiv-donut-wrap { width:164px; height:164px; position:relative; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
//   .aiv-donut-center { position:absolute; text-align:center; }
//   .aiv-score-num { font-family:var(--mono); font-size:var(--fs-3xl); font-weight:500; color:var(--t1); line-height:1; }
//   .aiv-score-label { font-size:var(--fs-sm); color:var(--t3); margin-top:2px; font-family:var(--mono); }

//   /* Risk badge */
//   .aiv-risk-badge { display:inline-flex; align-items:center; gap:7px; padding:8px 16px; border-radius:100px; font-size:var(--fs-sm); font-weight:700; }
//   .aiv-risk-badge::before { content:''; width:6px; height:6px; border-radius:50%; background:currentColor; flex-shrink:0; }
//   .risk-green  { background:var(--green-dim); color:var(--green); border:1px solid rgba(34,197,94,0.25); }
//   .risk-orange { background:var(--amber-dim); color:var(--amber); border:1px solid rgba(245,158,11,0.25); }
//   .risk-red    { background:var(--red-dim);   color:var(--red);   border:1px solid rgba(239,68,68,0.25); }

//   /* Status strip */
//   .aiv-status-strip { width:100%; display:flex; align-items:center; justify-content:space-between; padding-top:14px; border-top:1px solid var(--border); margin-top:auto; }
//   .aiv-status-key { font-size:var(--fs-xs); color:var(--t3); font-weight:500; text-transform:uppercase; letter-spacing:0.8px; font-family:var(--mono); }
//   .aiv-status-val { font-size:var(--fs-md); font-weight:700; }
//   .sv-verified { color:var(--green); }
//   .sv-rejected { color:var(--red); }

//   /* Detail rows */
//   .aiv-detail-row { width:100%; display:flex; align-items:center; justify-content:space-between; padding:11px 0; border-bottom:1px solid var(--border); gap:12px; }
//   .aiv-detail-row:last-child { border-bottom:none; }
//   .aiv-detail-key { font-size:var(--fs-sm); color:var(--t3); font-weight:500; white-space:nowrap; }
//   .aiv-detail-val { font-size:var(--fs-sm); font-weight:600; color:var(--t1); text-align:right; word-break:break-word; }

//   /* Details card */
//   .aiv-details-grid { display:grid; grid-template-columns:1fr 1fr; }
//   .aiv-details-col { padding:20px 24px; }
//   .aiv-details-col:first-child { border-right:1px solid var(--border); }
//   .aiv-details-col-title { font-family:var(--mono); font-size:var(--fs-xs); letter-spacing:2px; text-transform:uppercase; color:var(--blue-bright); font-weight:500; margin-bottom:14px; }
// `


// export default function AIVerification() {
//   const [userImage,    setUserImage]    = useState(null);
//   const [productImage, setProductImage] = useState(null);
//   const [preview1,     setPreview1]     = useState(null);
//   const [preview2,     setPreview2]     = useState(null);
//   const [result,       setResult]       = useState(null);
//   const [details,      setDetails]      = useState(null);
//   const [loading,      setLoading]      = useState(false);

//   const compare = async () => {
//     if (!userImage || !productImage) { alert("Upload both images"); return; }
//     const form = new FormData();
//     form.append("userImage",    userImage);
//     form.append("productImage", productImage);
//     form.append("complaintId",  1);
//     try {
//       setLoading(true);
//       const res = await axios.post("http://localhost:5000/api/ai/compare", form, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setResult(res.data);
//       setDetails(res.data.details);
//     } catch (err) {
//       console.error(err);
//       alert("AI compare failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* risk logic */
//   let riskClass = "risk-green";
//   let riskText  = "High Similarity — Safe";
//   let riskColor = "#22c55e";

//   if (result) {
//     if (result.similarity < 40) {
//       riskClass = "risk-red";    riskText = "Low Similarity — High Risk"; riskColor = "#ef4444";
//     } else if (result.similarity < 70) {
//       riskClass = "risk-orange"; riskText = "Medium Similarity";          riskColor = "#f59e0b";
//     }
//   }

//   const donutData = result ? {
//     datasets: [{
//       data: [result.similarity, 100 - result.similarity],
//       backgroundColor: [riskColor, "rgba(28,46,74,0.9)"],
//       borderWidth: 0,
//     }],
//   } : null;

//   const UPLOADS = [
//     { label: "User Image",    icon: "🧑", preview: preview1, setFile: setUserImage,    setPreview: setPreview1 },
//     { label: "Product Image", icon: "📦", preview: preview2, setFile: setProductImage, setPreview: setPreview2 },
//   ];

//   return (
//     <>
//       <style>{styles}</style>
//       <div className="aiv-root">

//         {/* Page header */}
//         <div className="aiv-page-header">
//           <div className="aiv-page-title">AI Complaint Verification</div>
//           <div className="aiv-page-sub">Upload images to run similarity analysis</div>
//         </div>

//         {/* Upload section */}
//         <div className="aiv-section-label">Image Upload</div>
//         <div className="aiv-upload-grid">
//           {UPLOADS.map(({ label, icon, preview, setFile, setPreview }, i) => (
//             <div className={`aiv-upload-box ${preview ? "has-file" : ""}`} key={i}>
//               <div className="aiv-upload-icon-wrap">{preview ? "✅" : icon}</div>
//               <div className="aiv-upload-title">{label}</div>

//               {preview
//                 ? <img src={preview} alt={label} className="aiv-preview" />
//                 : <div className="aiv-upload-hint">PNG · JPG · up to 10 MB</div>
//               }

//               <label className="aiv-upload-btn">
//                 {preview ? "↺ Change Image" : "↑ Choose File"}
//                 <input
//                   type="file"
//                   className="aiv-upload-input"
//                   accept="image/*"
//                   onChange={e => {
//                     const file = e.target.files[0];
//                     setFile(file);
//                     setPreview(URL.createObjectURL(file));
//                   }}
//                 />
//               </label>
//             </div>
//           ))}
//         </div>

//         {/* Run button */}
//         <button className="aiv-run-btn" onClick={compare} disabled={loading}>
//           {loading ? <><div className="aiv-spinner" /> Analysing Images…</> : "⚡ Run AI Comparison"}
//         </button>

//         {/* Result */}
//         {result && (
//           <>
//             <div className="aiv-section-label">Analysis Result</div>
//             <div className="aiv-result-row">

//               {/* Similarity score */}
//               <div className="aiv-panel">
//                 <div className="aiv-panel-header">
//                   <div className="aiv-panel-title">
//                     <div className="aiv-panel-dot" /> Similarity Score
//                   </div>
//                 </div>
//                 <div className="aiv-panel-body">
//                   <div className="aiv-donut-wrap">
//                     <Doughnut
//                       data={donutData}
//                       options={{ cutout: "74%", plugins: { legend: { display: false }, tooltip: { enabled: false } } }}
//                     />
//                     <div className="aiv-donut-center">
//                       <div className="aiv-score-num">{result.similarity}</div>
//                       <div className="aiv-score-label">/ 100</div>
//                     </div>
//                   </div>

//                   <span className={`aiv-risk-badge ${riskClass}`}>{riskText}</span>

//                   <div className="aiv-status-strip">
//                     <span className="aiv-status-key">Verification Status</span>
//                     <span className={`aiv-status-val ${result.verified ? "sv-verified" : "sv-rejected"}`}>
//                       {result.verified ? "✓ Verified" : "✕ Rejected"}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Breakdown */}
//               <div className="aiv-panel">
//                 <div className="aiv-panel-header">
//                   <div className="aiv-panel-title">
//                     <div className="aiv-panel-dot" /> Analysis Breakdown
//                   </div>
//                 </div>
//                 <div className="aiv-panel-body left-align">
//                   {[
//                     ["Match Level",  riskText],
//                     ["Verified",     result.verified ? "Yes" : "No"],
//                     ["Confidence",   `${result.similarity}%`],
//                     ["Risk Rating",  riskClass === "risk-red" ? "High" : riskClass === "risk-orange" ? "Medium" : "Low"],
//                   ].map(([k, v]) => (
//                     <div className="aiv-detail-row" key={k}>
//                       <span className="aiv-detail-key">{k}</span>
//                       <span className="aiv-detail-val">{v}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>
//           </>
//         )}

//         {/* Details card */}
//         {details && (
//           <>
//             <div className="aiv-section-label">Return & Invoice Details</div>
//             <div className="aiv-panel" style={{ animation: "fadeup 0.4s ease" }}>
//               <div className="aiv-details-grid">
//                 <div className="aiv-details-col">
//                   <div className="aiv-details-col-title">Return Info</div>
//                   {[
//                    ["Return ID", details?.return_id || "-"],
//         ["Issue Type", details?.issue_type || "-"],
//         ["Description", details?.description || "-"],
//                   ].map(([k, v]) => (
//                     <div className="aiv-detail-row" key={k}>
//                       <span className="aiv-detail-key">{k}</span>
//                       <span className="aiv-detail-val">{v}</span>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="aiv-details-col">
//                   <div className="aiv-details-col-title">Invoice</div>
//                   {[
//                    ["Order ID", details?.order_id || "-"],
//         ["Product", details?.product_name || "-"],
//         ["Price", `₹${details?.price ?? 0}`],
//                   ].map(([k, v]) => (
//                     <div className="aiv-detail-row" key={k}>
//                       <span className="aiv-detail-key">{k}</span>
//                       <span className="aiv-detail-val">{v}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </>
//         )}

//       </div>
//     </>
//   );
// }

import { useState } from "react";
import axios from "axios";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  :root {
    --bg:           #020617;
    --surface:      #0f172a;
    --elevated:     #1e293b;
    --border:       #1e293b;
    --border-hover: #334155;
    --blue:         #3b82f6;
    --blue-glow:    rgba(59, 130, 246, 0.2);
    --green:        #10b981;
    --green-dim:    rgba(16, 185, 129, 0.1);
    --red:          #ef4444;
    --amber:        #f59e0b;
    --t1:           #f8fafc;
    --t2:           rgb(255, 255, 255);
    --t3:           #ffffff;
    --sans:         'Inter', sans-serif;
    --mono:         'JetBrains Mono', monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .aiv-root {
    font-family: var(--sans);
    background: var(--bg);
    color: var(--t1);
    min-height: 100vh;
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── Page Header ── */
  .aiv-page-header { 
    margin-bottom: 48px; 
    text-align: center;
  }
  .aiv-page-title {
    font-size: 32px;
    font-weight: 800;
    letter-spacing: -0.04em;
    margin-bottom: 8px;
    background: linear-gradient(to bottom right, #fff, rgb(255, 255, 255));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .aiv-page-sub {
    font-size: 16px;
    color: var(--t3);
    font-weight: 400;
  }

  /* ── Section Labels ── */
  .aiv-section-label {
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--blue);
    margin: 40px 0 20px;
    display: flex;
    align-items: center;
    gap: 15px;
  }
  .aiv-section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border), transparent);
  }

  /* ── Upload Grid ── */
  .aiv-upload-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 24px;
    margin-bottom: 32px;
  }

  .aiv-upload-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    display: flex;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    min-height: 140px;
  }

  .aiv-upload-card:hover {
    border-color: var(--blue);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -15px rgba(0,0,0,0.7);
  }

  .aiv-upload-card.has-file {
    border-color: var(--green);
    background: rgba(16, 185, 129, 0.02);
  }

  .aiv-thumb {
    width: 140px;
    background: #020617;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .aiv-thumb img { width: 100%; height: 100%; object-fit: cover; }

  .aiv-thumb-icon { font-size: 24px; opacity: 0.5; }
  .aiv-thumb-hint { font-family: var(--mono); font-size: 9px; color: var(--t3); }

  .aiv-card-info {
    padding: 24px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .aiv-card-label { font-weight: 700; font-size: 16px; margin-bottom: 4px; color: #fff; }
  .aiv-card-sub { font-size: 13px; color: var(--t3); margin-bottom: 12px; }
  .aiv-card-filename { font-family: var(--mono); font-size: 10px; color: var(--blue); margin-bottom: 12px; }

  .aiv-upload-btn {
    display: inline-block;
    background: var(--elevated);
    color: var(--t1);
    border: 1px solid var(--border-hover);
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
    width: fit-content;
  }

  .aiv-upload-btn:hover {
    background: var(--blue);
    border-color: var(--blue);
    color: white;
  }

  /* ── Action Button ── */
  .aiv-run-btn {
    width: 100%;
    padding: 18px;
    background: var(--blue);
    color: white;
    border: none;
    border-radius: 14px;
    font-weight: 700;
    font-size: 16px;
    cursor: pointer;
    transition: 0.3s;
    box-shadow: 0 10px 25px var(--blue-glow);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-bottom: 40px;
  }

  .aiv-run-btn:hover:not(:disabled) {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 15px 30px rgba(37, 99, 235, 0.3);
  }

  .aiv-run-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* ── Result Row ── */
  .aiv-result-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 24px;
    margin-bottom: 24px;
    animation: fadeup 0.5s ease-out;
  }

  .aiv-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 32px;
    position: relative;
  }

  .aiv-panel-header {
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .aiv-panel-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--t2);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .aiv-panel-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--blue); }

  /* ── Score & Donut ── */
  .aiv-score-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  .aiv-donut-wrap { width: 180px; height: 180px; position: relative; }
  .aiv-donut-center {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
  }
  .aiv-score-num { font-family: var(--mono); font-size: 48px; font-weight: 700; color: #fff; line-height: 1; }
  .aiv-score-label { font-size: 12px; color: var(--t3); margin-top: 4px; font-family: var(--mono); }

  /* ── Status Bars & Badges ── */
  .aiv-risk-badge {
    padding: 8px 20px;
    border-radius: 99px;
    font-size: 12px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .risk-green { background: var(--green-dim); color: var(--green); border: 1px solid rgba(16,185,129,0.2); }
  .risk-orange { background: rgba(245,158,11,0.1); color: var(--amber); border: 1px solid rgba(245,158,11,0.2); }
  .risk-red { background: rgba(239,68,68,0.1); color: var(--red); border: 1px solid rgba(239,68,68,0.2); }

  .aiv-detail-row {
    display: flex;
    justify-content: space-between;
    padding: 16px 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .aiv-detail-row:last-child { border-bottom: none; }
  .aiv-detail-key { color: var(--t3); font-size: 14px; }
  .aiv-detail-val { font-weight: 600; font-size: 14px; color: var(--t1); }

  /* ── Invoice Grid ── */
  .aiv-details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
  .aiv-details-col-title {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--blue);
    font-weight: 600;
    margin-bottom: 20px;
    text-transform: uppercase;
  }

  @keyframes fadeup {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .aiv-spinner {
    width: 20px; height: 20px;
    border: 3px solid rgb(249, 244, 244);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
`;

export default function AIVerification() {
  const [userImage, setUserImage] = useState(null);
  const [productImage, setProductImage] = useState(null);
  const [preview1, setPreview1] = useState(null);
  const [preview2, setPreview2] = useState(null);
  const [filename1, setFilename1] = useState("");
  const [filename2, setFilename2] = useState("");
  const [result, setResult] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const compare = async () => {
    if (!userImage || !productImage) { alert("Please upload both images"); return; }
    const form = new FormData();
    form.append("userImage", userImage);
    form.append("productImage", productImage);
    form.append("complaintId", 1);
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/ai/compare", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
      setDetails(res.data.details);
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  let riskClass = "risk-green";
  let riskText = "High Similarity — Safe";
  let riskColor = "#10b981";
  
  if (result) {
    if (result.similarity < 40) {
      riskClass = "risk-red"; riskText = "Low Similarity — High Risk"; riskColor = "#ef4444";
    } else if (result.similarity < 70) {
      riskClass = "risk-orange"; riskText = "Medium Similarity"; riskColor = "#f59e0b";
    }
  }

  const score = result ? Math.round(result.similarity) : 0;
  const donutData = {
    datasets: [{
      data: [score, 100 - score],
      backgroundColor: [riskColor, "rgba(30, 41, 59, 0.5)"],
      borderWidth: 0,
      hoverOffset: 0,
    }],
  };

  return (
    <>
      <style>{styles}</style>
      <div className="aiv-root">
        
        <header className="aiv-page-header">
          <h1 className="aiv-page-title">AI Complaint Verification</h1>
          <p className="aiv-page-sub">Intelligent visual analysis for return validation and fraud prevention</p>
        </header>

        <section>
          <div className="aiv-section-label">Source Materials</div>
          <div className="aiv-upload-grid">
            {[
              { label: "User Upload", icon: "📷", prev: preview1, name: filename1, setF: setUserImage, setP: setPreview1, setN: setFilename1 },
              { label: "Product Master", icon: "📦", prev: preview2, name: filename2, setF: setProductImage, setP: setPreview2, setN: setFilename2 }
            ].map((item, i) => (
              <div className={`aiv-upload-card ${item.prev ? "has-file" : ""}`} key={i}>
                <div className="aiv-thumb">
                  {item.prev ? <img src={item.prev} alt="upload" /> : (
                    <>
                      <div className="aiv-thumb-icon">{item.icon}</div>
                      <div className="aiv-thumb-hint">JPG / PNG</div>
                    </>
                  )}
                </div>
                <div className="aiv-card-info">
                  <div>
                    <div className="aiv-card-label">{item.label}</div>
                    <div className="aiv-card-sub">{item.prev ? "Ready for analysis" : "Awaiting selection"}</div>
                    {item.name && <div className="aiv-card-filename">{item.name}</div>}
                  </div>
                  <label className="aiv-upload-btn">
                    {item.prev ? "Change" : "Upload Image"}
                    <input type="file" style={{display:'none'}} accept="image/*" onChange={e => {
                      const f = e.target.files[0];
                      if (!f) return;
                      item.setF(f); item.setP(URL.createObjectURL(f)); item.setN(f.name);
                    }}/>
                  </label>
                </div>
              </div>
            ))}
          </div>

          <button className="aiv-run-btn" onClick={compare} disabled={loading}>
            {loading ? <><div className="aiv-spinner" /> Processing...</> : <>⚡ Run AI Comparison</>}
          </button>
        </section>

        {result && (
          <section>
            <div className="aiv-section-label">Analysis Result</div>
            <div className="aiv-result-row">
              <div className="aiv-panel">
                <div className="aiv-panel-header">
                  <div className="aiv-panel-dot" />
                  <div className="aiv-panel-title">Similarity Engine</div>
                </div>
                <div className="aiv-score-container">
                  <div className="aiv-donut-wrap">
                    <Doughnut data={donutData} options={{ cutout: "82%", plugins: { legend: { display: false }, tooltip: { enabled: false } } }} />
                    <div className="aiv-donut-center">
                      <div className="aiv-score-num">{score}</div>
                      <div className="aiv-score-label">MATCH %</div>
                    </div>
                  </div>
                  <div className={`aiv-risk-badge ${riskClass}`}>{riskText}</div>
                </div>
              </div>

              <div className="aiv-panel">
                <div className="aiv-panel-header">
                  <div className="aiv-panel-dot" />
                  <div className="aiv-panel-title">Data Breakdown</div>
                </div>
                {[
                  ["Verification Status", result.verified ? "APPROVED" : "REJECTED"],
                  ["AI Confidence Level", `${score}%`],
                  ["Risk Rating", riskClass.includes("red") ? "HIGH" : riskClass.includes("orange") ? "MEDIUM" : "LOW"],
                  ["Match Categorization", riskText.split('—')[0]]
                ].map(([k, v]) => (
                  <div className="aiv-detail-row" key={k}>
                    <span className="aiv-detail-key">{k}</span>
                    <span className="aiv-detail-val" style={{color: k === "Verification Status" ? (result.verified ? "#10b981" : "#ef4444") : "inherit"}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {details && (
          <section>
            <div className="aiv-section-label">Transaction Metadata</div>
            <div className="aiv-panel">
              <div className="aiv-details-grid">
                <div className="aiv-details-col">
                  <div className="aiv-details-col-title">Return Parameters</div>
                  {[
                    ["Return ID", details?.return_id || "-"],
                    ["Issue Category", details?.issue_type || "-"],
                    ["User Description", details?.description || "-"],
                  ].map(([k, v]) => (
                    <div className="aiv-detail-row" key={k}>
                      <span className="aiv-detail-key">{k}</span>
                      <span className="aiv-detail-val">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="aiv-details-col">
                  <div className="aiv-details-col-title">Invoice Validation</div>
                  {[
                    ["Order Reference", details?.order_id || "-"],
                    ["Product Model", details?.product_name || "-"],
                    ["Unit Price", `₹${Number(details?.price ?? 0).toLocaleString("en-IN")}`],
                  ].map(([k, v]) => (
                    <div className="aiv-detail-row" key={k}>
                      <span className="aiv-detail-key">{k}</span>
                      <span className="aiv-detail-val">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}