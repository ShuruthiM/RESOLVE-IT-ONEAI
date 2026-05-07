import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .login-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Sora', sans-serif;
    background: #0d0d1a;
    overflow: hidden;
    position: relative;
  }

  /* Dotted background matching your app */
  .login-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
    background-size: 24px 24px;
    pointer-events: none;
    z-index: 0;
  }

  /* Purple glow top */
  .login-root::after {
    content: '';
    position: fixed;
    top: -180px;
    left: 50%;
    transform: translateX(-50%);
    width: 700px;
    height: 380px;
    background: radial-gradient(ellipse, rgba(120, 40, 200, 0.55) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  /* ── LEFT PANEL ── */
  .login-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 80px 70px;
    position: relative;
    z-index: 1;
  }

  .brand {
    font-family: 'Space Mono', monospace;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 60px;
    letter-spacing: -0.5px;
  }

  .brand span {
    color: #9b59f7;
  }

  .login-headline {
    font-size: 52px;
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
    margin-bottom: 18px;
    letter-spacing: -1.5px;
  }

  .login-headline em {
    font-style: normal;
    color: #9b59f7;
  }

  .login-sub {
    font-size: 16px;
    color: rgba(255,255,255,0.45);
    font-weight: 300;
    line-height: 1.7;
    max-width: 380px;
  }

  .floating-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(155, 89, 247, 0.15);
    border: 1px solid rgba(155, 89, 247, 0.3);
    border-radius: 100px;
    padding: 8px 16px;
    font-size: 12px;
    color: #c4a0ff;
    margin-bottom: 28px;
    width: fit-content;
    letter-spacing: 0.5px;
  }

  .floating-badge::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #9b59f7;
    box-shadow: 0 0 8px #9b59f7;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  /* ── RIGHT PANEL (FORM) ── */
  .login-right {
    width: 480px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 50px;
    position: relative;
    z-index: 1;
  }

  .login-card {
    width: 100%;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 44px 40px;
    backdrop-filter: blur(20px);
    box-shadow: 0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08);
    animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .card-title {
    font-size: 24px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 6px;
    letter-spacing: -0.5px;
  }

  .card-sub {
    font-size: 13px;
    color: rgba(255,255,255,0.35);
    margin-bottom: 36px;
  }

  /* Role Toggle */
  .role-toggle {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 4px;
    margin-bottom: 28px;
    gap: 4px;
  }

  .role-btn {
    padding: 10px;
    border: none;
    border-radius: 9px;
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    color: rgba(255,255,255,0.4);
    background: transparent;
    letter-spacing: 0.3px;
  }

  .role-btn.active {
    background: #7c3aed;
    color: #fff;
    box-shadow: 0 4px 16px rgba(124, 58, 237, 0.4);
  }

  /* Field */
  .field {
    margin-bottom: 18px;
  }

  .field label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: rgba(255,255,255,0.45);
    margin-bottom: 8px;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .field input {
    width: 100%;
    padding: 13px 16px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    font-family: 'Sora', sans-serif;
    font-size: 14px;
    color: #fff;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .field input::placeholder {
    color: rgba(255,255,255,0.2);
  }

  .field input:focus {
    border-color: rgba(124, 58, 237, 0.6);
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
  }

  /* Submit */
  .submit-btn {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #7c3aed, #5b21b6);
    border: none;
    border-radius: 12px;
    font-family: 'Sora', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    letter-spacing: 0.3px;
    margin-top: 8px;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
    position: relative;
    overflow: hidden;
  }

  .submit-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent);
    border-radius: inherit;
  }

  .submit-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 32px rgba(124, 58, 237, 0.55);
  }

  .submit-btn:active {
    transform: translateY(0);
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  /* Divider */
  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 24px 0;
  }

  .divider::before, .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.08);
  }

  .divider span {
    font-size: 11px;
    color: rgba(255,255,255,0.25);
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  /* Footer */
  .card-footer {
    text-align: center;
    font-size: 13px;
    color: rgba(255,255,255,0.35);
    margin-top: 24px;
  }

  .card-footer a {
    color: #9b59f7;
    cursor: pointer;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;
  }

  .card-footer a:hover {
    text-decoration: underline;
  }

  /* Loading spinner */
  .spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    margin-right: 8px;
    vertical-align: middle;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  /* Responsive */
  @media (max-width: 900px) {
    .login-left { display: none; }
    .login-right { width: 100%; }
  }
`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role,
      });

      localStorage.setItem("token", res.data.token);
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      if (role === "admin") navigate("/admin");
      else navigate("/products");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      <div className="login-root">

        {/* ── LEFT PANEL ── */}
        <div className="login-left">
          <div className="brand">ResolveIT<span>OneAI</span></div>

          <div className="floating-badge">AI-Powered Complaint Resolution</div>

          <h1 className="login-headline">
            Resolve smarter.<br />
            <em>Not harder.</em>
          </h1>

          <p className="login-sub">
            Track orders, file returns, and let AI handle the rest —
            all from one intelligent dashboard.
          </p>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="login-right">
          <div className="login-card">

            <h2 className="card-title">Welcome back</h2>
            <p className="card-sub">Sign in to continue to your account</p>

            {/* Role toggle */}
            <div className="role-toggle">
              <button
                type="button"
                className={`role-btn ${role === "customer" ? "active" : ""}`}
                onClick={() => setRole("customer")}
              >
                Customer
              </button>
              <button
                type="button"
                className={`role-btn ${role === "admin" ? "active" : ""}`}
                onClick={() => setRole("admin")}
              >
                Admin
              </button>
            </div>

            <form onSubmit={handleLogin}>

              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading && <span className="spinner" />}
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            <div className="divider"><span>or</span></div>

            <p className="card-footer">
              Don't have an account?
              <a onClick={() => navigate("/register")}>Create one</a>
            </p>

          </div>
        </div>

      </div>
    </>
  );
}