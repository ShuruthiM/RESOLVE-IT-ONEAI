import { useState } from "react";
import axios from "axios";

export default function AdminAddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData();
    data.append("name", form.name);
    data.append("description", form.description);
    data.append("price", form.price);
    data.append("category", form.category);
    data.append("image", image);
    try {
      await axios.post("http://localhost:5000/api/products/add", data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setForm({ name: "", description: "", price: "", category: "" });
      setImage(null);
      setPreview(null);
    } catch (err) {
      alert("Error adding product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --navy-deep:    #050d1a;
          --navy-mid:     #0a1628;
          --navy-card:    #0d1f3c;
          --navy-border:  rgba(56, 139, 253, 0.15);
          --navy-hover:   rgba(56, 139, 253, 0.08);
          --blue-main:    #1a6dff;
          --blue-bright:  #388bfd;
          --blue-glow:    rgba(56, 139, 253, 0.35);
          --cyan-accent:  #29e3c8;
          --text-primary: #e8f0fe;
          --text-muted:   #6b82a8;
          --text-label:   #8ba3c7;
          --success:      #29e3c8;
        }

        .ap-wrap * { box-sizing: border-box; margin: 0; padding: 0; }

        .ap-wrap {
          font-family: 'DM Sans', sans-serif;
          background: var(--navy-deep);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          position: relative;
          overflow: hidden;
        }

        /* ── BACKGROUND GRID ── */
        .ap-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(56,139,253,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,139,253,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        /* ── GLOW ORBS ── */
        .ap-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
        }
        .ap-orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(26,109,255,0.18) 0%, transparent 65%);
          top: -200px; right: -100px;
        }
        .ap-orb-2 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(41,227,200,0.10) 0%, transparent 65%);
          bottom: -100px; left: -80px;
        }

        /* ── CARD ── */
        .ap-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 580px;
          background: var(--navy-card);
          border: 1px solid var(--navy-border);
          border-radius: 24px;
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(56,139,253,0.08),
            0 24px 64px rgba(5,13,26,0.8),
            0 0 80px rgba(26,109,255,0.06);
          animation: slideUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── CARD HEADER ── */
        .ap-header {
          background: linear-gradient(135deg, #071224 0%, #0a1f3a 100%);
          border-bottom: 1px solid var(--navy-border);
          padding: 28px 36px 24px;
          position: relative;
          overflow: hidden;
        }

        .ap-header::after {
          content: '';
          position: absolute;
          bottom: 0; left: 36px; right: 36px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--blue-bright), transparent);
          opacity: 0.4;
        }

        .ap-header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .ap-badge {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--cyan-accent);
          background: rgba(41,227,200,0.08);
          border: 1px solid rgba(41,227,200,0.2);
          padding: 4px 12px;
          border-radius: 100px;
        }

        .ap-brand {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.5px;
        }

        .ap-title {
          font-family: 'Syne', sans-serif;
          font-size: 26px;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        .ap-title span { color: var(--blue-bright); }

        .ap-subtitle {
          font-size: 13px;
          color: var(--text-muted);
          margin-top: 6px;
        }

        /* ── BODY ── */
        .ap-body { padding: 30px 36px 36px; }

        /* ── IMAGE UPLOAD ── */
        .ap-upload-zone {
          border: 1.5px dashed rgba(56,139,253,0.3);
          border-radius: 14px;
          background: rgba(26,109,255,0.04);
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
          margin-bottom: 24px;
        }

        .ap-upload-zone:hover {
          border-color: var(--blue-bright);
          background: rgba(26,109,255,0.08);
        }

        .ap-upload-zone input {
          position: absolute;
          inset: 0;
          opacity: 0;
          cursor: pointer;
          width: 100%;
          height: 100%;
        }

        .ap-upload-preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 13px;
        }

        .ap-upload-placeholder {
          text-align: center;
          pointer-events: none;
        }

        .ap-upload-icon {
          font-size: 28px;
          display: block;
          margin-bottom: 8px;
        }

        .ap-upload-text {
          font-size: 13px;
          color: var(--text-muted);
        }

        .ap-upload-text strong {
          color: var(--blue-bright);
          display: block;
          font-size: 14px;
          margin-bottom: 2px;
        }

        /* ── FIELD ROW ── */
        .ap-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .ap-field { margin-bottom: 16px; }
        .ap-field:last-of-type { margin-bottom: 0; }

        .ap-label {
          display: block;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: var(--text-label);
          margin-bottom: 8px;
        }

        .ap-input,
        .ap-textarea,
        .ap-select {
          width: 100%;
          background: rgba(10,22,40,0.8);
          border: 1px solid rgba(56,139,253,0.15);
          border-radius: 10px;
          padding: 12px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--text-primary);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }

        .ap-input::placeholder,
        .ap-textarea::placeholder {
          color: rgba(107,130,168,0.5);
        }

        .ap-input:focus,
        .ap-textarea:focus,
        .ap-select:focus {
          border-color: var(--blue-bright);
          background: rgba(26,109,255,0.05);
          box-shadow: 0 0 0 3px rgba(56,139,253,0.12);
        }

        .ap-textarea { resize: none; height: 88px; }

        .ap-select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236b82a8' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          cursor: pointer;
        }

        .ap-select option { background: var(--navy-mid); }

        /* ── PRICE INPUT WITH ₹ ── */
        .ap-price-wrap {
          position: relative;
        }

        .ap-price-wrap .ap-input {
          padding-left: 38px;
        }

        .ap-currency {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 15px;
          color: var(--blue-bright);
          font-weight: 600;
          pointer-events: none;
        }

        /* ── DIVIDER ── */
        .ap-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--navy-border), transparent);
          margin: 24px 0;
        }

        /* ── SUBMIT ── */
        .ap-submit {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--blue-main) 0%, #0052d4 100%);
          color: #fff;
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,109,255,0.4);
        }

        .ap-submit::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent);
          opacity: 0;
          transition: opacity 0.2s;
        }

        .ap-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(26,109,255,0.55);
        }

        .ap-submit:hover::before { opacity: 1; }

        .ap-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* ── SUCCESS TOAST ── */
        .ap-toast {
          position: fixed;
          bottom: 32px;
          right: 32px;
          background: linear-gradient(135deg, #0a2a1f, #0d3526);
          border: 1px solid rgba(41,227,200,0.3);
          border-radius: 14px;
          padding: 16px 22px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--cyan-accent);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(41,227,200,0.1);
          animation: toastIn 0.4s cubic-bezier(0.22,1,0.36,1) both;
          z-index: 100;
        }

        @keyframes toastIn {
          from { opacity: 0; transform: translateX(40px) scale(0.95); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }

        .ap-toast-icon { font-size: 20px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 560px) {
          .ap-card { border-radius: 18px; }
          .ap-header, .ap-body { padding: 22px 20px; }
          .ap-row { grid-template-columns: 1fr; }
          .ap-title { font-size: 22px; }
        }
      `}</style>

      <div className="ap-wrap">
        <div className="ap-orb ap-orb-1" />
        <div className="ap-orb ap-orb-2" />

        <div className="ap-card">

          {/* ── HEADER ── */}
          <div className="ap-header">
            <div className="ap-header-top">
              <span className="ap-badge">Admin Panel</span>
              <span className="ap-brand">ResolveIt OneAI</span>
            </div>
            <h1 className="ap-title">Add <span>Product</span></h1>
            <p className="ap-subtitle">List a new item to the storefront</p>
          </div>

          {/* ── BODY ── */}
          <div className="ap-body">

            {/* Image Upload */}
            <div className="ap-upload-zone">
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
              />
              {preview ? (
                <img className="ap-upload-preview" src={preview} alt="preview" />
              ) : (
                <div className="ap-upload-placeholder">
                  <span className="ap-upload-icon">🖼️</span>
                  <div className="ap-upload-text">
                    <strong>Click to upload image</strong>
                    PNG, JPG, WEBP up to 10MB
                  </div>
                </div>
              )}
            </div>

            {/* Name + Category */}
            <div className="ap-row">
              <div className="ap-field">
                <label className="ap-label">Product Name</label>
                <input
                  className="ap-input"
                  type="text"
                  name="name"
                  placeholder="e.g. Sony WH-1000XM5"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="ap-field">
                <label className="ap-label">Category</label>
                <select
                  className="ap-select"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="">Select…</option>
                  <option value="headphones">Headphones</option>
                  <option value="laptops">Laptops</option>
                  <option value="phones">Phones</option>
                  <option value="accessories">Accessories</option>
                  <option value="storage">Storage</option>
                  <option value="cables">Cables</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="ap-field">
              <label className="ap-label">Description</label>
              <textarea
                className="ap-textarea"
                name="description"
                placeholder="Short product description…"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            {/* Price */}
            <div className="ap-field">
              <label className="ap-label">Price</label>
              <div className="ap-price-wrap">
                <span className="ap-currency">₹</span>
                <input
                  className="ap-input"
                  type="number"
                  name="price"
                  placeholder="0"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="ap-divider" />

            <button
              className="ap-submit"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? "Adding Product…" : "✦ Add Product to Store"}
            </button>

          </div>
        </div>

        {/* Success Toast */}
        {success && (
          <div className="ap-toast">
            <span className="ap-toast-icon">✅</span>
            Product added successfully!
          </div>
        )}
      </div>
    </>
  );
}