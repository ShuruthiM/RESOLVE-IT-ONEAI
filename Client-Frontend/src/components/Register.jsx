import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  .reg-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Sora', sans-serif;
    background: #0d0d1a;
    overflow: hidden;
    position: relative;
  }

  .reg-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
    background-size: 24px 24px;
    pointer-events: none;
    z-index: 0;
  }

  .reg-root::after {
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

  .reg-left {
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

  .brand span { color: #9b59f7; }

  .reg-headline {
    font-size: 48px;
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
    margin-bottom: 18px;
    letter-spacing: -1.5px;
  }

  .reg-headline em { font-style: normal; color: #9b59f7; }

  .reg-sub {
    font-size: 16px;
    color: #fff;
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
    color: #fff;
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

  .reg-right {
    width: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 50px;
    position: relative;
    z-index: 1;
  }

  .reg-card {
    width: 100%;
    background: rgba(255,255,255,0.04);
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
    color: #fff;
    margin-bottom: 32px;
  }

  .role-toggle {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 4px;
    margin-bottom: 24px;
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
    color: #fff;
    background: transparent;
    letter-spacing: 0.3px;
  }

  .role-btn.active {
    background: #7c3aed;
    color: #fff;
    box-shadow: 0 4px 16px rgba(124, 58, 237, 0.4);
  }

  .field { margin-bottom: 16px; }

  .field label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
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

  .field input::placeholder { color: rgba(255,255,255,0.2); }

  .field input:focus {
    border-color: rgba(124,58,237,0.6);
    box-shadow: 0 0 0 3px rgba(124,58,237,0.15);
  }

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
    margin-top: 8px;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    box-shadow: 0 8px 24px rgba(124,58,237,0.4);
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
    box-shadow: 0 12px 32px rgba(124,58,237,0.55);
  }

  .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .card-footer {
    text-align: center;
    font-size: 13px;
    color: #fff;
    margin-top: 20px;
  }

  .card-footer a {
    color: #fff;
    cursor: pointer;
    font-weight: 600;
    margin-left: 4px;
    text-decoration: none;
  }

  .card-footer a:hover { text-decoration: underline; }

  .spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid #fff;
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    margin-right: 8px;
    vertical-align: middle;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  @media (max-width: 900px) {
    .reg-left { display: none; }
    .reg-right { width: 100%; }
  }
`;

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/register", { name, email, password, role });
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="reg-root">

        {/* LEFT */}
        <div className="reg-left">
          <div className="brand">ResolveIT<span>OneAI</span></div>
          <div className="floating-badge">AI-Powered Complaint Resolution</div>
          <h1 className="reg-headline">Join the smarter<br /><em>resolution network.</em></h1>
          <p className="reg-sub">Create your account and start resolving complaints, tracking returns, and managing orders — all powered by AI.</p>
        </div>

        {/* RIGHT */}
        <div className="reg-right">
          <div className="reg-card">
            <h2 className="card-title">Create account</h2>
            <p className="card-sub">Get started with ResolveIt today</p>

            <div className="role-toggle">
              <button type="button" className={`role-btn ${role === "customer" ? "active" : ""}`} onClick={() => setRole("customer")}>Customer</button>
              <button type="button" className={`role-btn ${role === "admin" ? "active" : ""}`} onClick={() => setRole("admin")}>Admin</button>
            </div>

            <form onSubmit={register}>
              <div className="field">
                <label>Full Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading && <span className="spinner" />}
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="card-footer">
              Already have an account?
              <a onClick={() => navigate("/login")}>Sign in</a>
            </p>
          </div>
        </div>

      </div>
    </>
  );
}
