import React, { useState, useEffect } from 'react';
import { SentimentBadge, CategoryBadge } from './Badges';
import { complaintsApi } from '../services/complaintsApi';

// ── Real Claude AI analysis ──────────────────────────────────────────────────
const analyzeWithClaude = async (complaint) => {
  const prompt = `You are an AI complaint analysis engine for an e-commerce platform. Analyze the following customer complaint and return a JSON object ONLY — no explanation, no markdown, no extra text.

Complaint ID: ${complaint.id}
Customer: ${complaint.user_name || 'Unknown'}
Description: "${complaint.description}"
Current Status: ${complaint.status || 'Pending'}
Location: ${complaint.location || 'Not provided'}

Return this exact JSON structure:
{
  "category": "<one of: Damaged Item | Missing Parts | Wrong Product | Quality Issue | Delivery Issue | Fraud Suspicion | Other>",
  "sentiment": "<one of: Negative | Neutral | Positive>",
  "urgency": "<one of: High | Medium | Low>",
  "fraud_probability": <integer 0-100>,
  "summary": "<2 sentence max — concise complaint summary>",
  "recommended_action": "<one specific action the support team should take>",
  "keywords": ["<keyword1>", "<keyword2>", "<keyword3>"]
}`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) throw new Error('Claude API call failed');
  const data = await response.json();
  const text = data.content?.map(b => b.text || '').join('') || '';
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};
// ─────────────────────────────────────────────────────────────────────────────

const AiAnalysisPanel = ({ complaint }) => {
  const [aiResult, setAiResult]   = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError]     = useState(null);

  useEffect(() => {
    if (!complaint) { setAiResult(null); setAiError(null); return; }
    let cancelled = false;
    const run = async () => {
      setAiLoading(true);
      setAiError(null);
      setAiResult(null);
      try {
        const result = await analyzeWithClaude(complaint);
        if (!cancelled) setAiResult(result);
      } catch (err) {
        if (!cancelled) setAiError('AI analysis failed. Please try again.');
      } finally {
        if (!cancelled) setAiLoading(false);
      }
    };
    run();
    return () => { cancelled = true; };
  }, [complaint?.id]);

  // ── Empty state ──
  if (!complaint) return (
    <div style={{ padding: 32, color: '#5a7090', textAlign: 'center' }}>
      <div style={{ fontSize: 44, marginBottom: 14 }}>🤖</div>
      <p style={{ fontSize: 14, color: '#5a7090', lineHeight: 1.6 }}>
        Select a complaint to view AI analysis
      </p>
    </div>
  );

  const imageUrl   = complaintsApi.getImageUrl?.(complaint.image_url);
  const fraudPct   = aiResult?.fraud_probability ?? complaint.ai_fraud_probability ?? 0;
  const fraudColor = fraudPct > 60 ? '#ef4444' : fraudPct > 30 ? '#f59e0b' : '#22c55e';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      {/* ── Claude AI Analysis ── */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #1c2e4a' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{
            fontSize: 11, fontWeight: 700, color: '#5a7090', margin: 0,
            textTransform: 'uppercase', letterSpacing: '1.5px',
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            ✦ Claude AI Analysis
          </h3>
          {aiLoading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 12, height: 12,
                border: '2px solid #1c2e4a', borderTopColor: '#3b82f6',
                borderRadius: '50%', animation: 'spin 0.7s linear infinite',
              }} />
              <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
              <span style={{ fontSize: 11, color: '#3b82f6', fontFamily: "'IBM Plex Mono', monospace" }}>
                Analyzing...
              </span>
            </div>
          )}
        </div>

        {/* Error */}
        {aiError && (
          <div style={{
            background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: 8, padding: '10px 12px', fontSize: 12, color: '#f87171', marginBottom: 12,
          }}>
            {aiError}
          </div>
        )}

        {/* Loading skeleton */}
        {aiLoading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[100, 75, 55, 90, 100, 80].map((w, i) => (
              <div key={i} style={{
                height: i > 3 ? 40 : 14, borderRadius: 6,
                background: 'linear-gradient(90deg,#162038 25%,#1a2845 50%,#162038 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.4s infinite',
                width: `${w}%`,
              }} />
            ))}
          </div>
        )}

        {/* Results */}
        {aiResult && !aiLoading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Row label="Category">
              <CategoryBadge category={aiResult.category} />
            </Row>
            <Row label="Sentiment">
              <SentimentBadge sentiment={aiResult.sentiment} />
            </Row>
            <Row label="Urgency">
              <span style={{
                fontWeight: 700, fontSize: 13,
                color: aiResult.urgency === 'High' ? '#ef4444'
                     : aiResult.urgency === 'Medium' ? '#f59e0b' : '#22c55e',
              }}>
                {aiResult.urgency}
              </span>
            </Row>
            <Row label="Fraud Risk">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 80, height: 6, borderRadius: 4, background: '#162038', overflow: 'hidden' }}>
                  <div style={{
                    width: `${fraudPct}%`, height: '100%',
                    background: fraudColor, borderRadius: 4,
                    transition: 'width 0.6s ease',
                  }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: fraudColor, fontFamily: "'IBM Plex Mono', monospace" }}>
                  {fraudPct}%
                </span>
              </div>
            </Row>

            {/* Summary */}
            <div style={{
              background: '#162038', borderRadius: 8,
              padding: '10px 12px', border: '1px solid #1c2e4a',
            }}>
              <p style={{ fontSize: 11, color: '#3b82f6', fontWeight: 600, marginBottom: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
                AI SUMMARY
              </p>
              <p style={{ fontSize: 12, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>
                {aiResult.summary}
              </p>
            </div>

            {/* Recommended Action */}
            <div style={{
              background: 'rgba(34,197,94,0.07)', borderRadius: 8,
              padding: '10px 12px', border: '1px solid rgba(34,197,94,0.20)',
            }}>
              <p style={{ fontSize: 11, color: '#22c55e', fontWeight: 600, marginBottom: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
                RECOMMENDED ACTION
              </p>
              <p style={{ fontSize: 12, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>
                {aiResult.recommended_action}
              </p>
            </div>

            {/* Keywords */}
            {aiResult.keywords?.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {aiResult.keywords.map(k => (
                  <span key={k} style={{
                    fontSize: 11, padding: '2px 8px', borderRadius: 12,
                    background: 'rgba(37,99,235,0.10)',
                    border: '1px solid rgba(37,99,235,0.22)',
                    color: '#93c5fd',
                    fontFamily: "'IBM Plex Mono', monospace",
                  }}>
                    #{k}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Complaint Details ── */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #1c2e4a' }}>
        <h3 style={{
          fontSize: 11, fontWeight: 700, color: '#5a7090', marginBottom: 12,
          textTransform: 'uppercase', letterSpacing: '1.5px',
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          Complaint Details
        </h3>
        <div style={{ background: '#162038', borderRadius: 10, padding: 14, border: '1px solid #1c2e4a' }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#3b82f6', marginBottom: 6 }}>
            #{complaint.id} · {complaint.user_name || `User-${complaint.user_id}`}
          </p>
          <p style={{ fontSize: 13, color: '#94a8c8', lineHeight: 1.6, margin: 0 }}>
            {complaint.description}
          </p>
        </div>
        {complaint.location && (
          <p style={{ fontSize: 12, color: '#5a7090', marginTop: 8 }}>📍 {complaint.location}</p>
        )}
      </div>

      {/* ── Evidence Image ── */}
      {imageUrl && (
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #1c2e4a' }}>
          <h3 style={{
            fontSize: 11, fontWeight: 700, color: '#5a7090', marginBottom: 12,
            textTransform: 'uppercase', letterSpacing: '1.5px',
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            Evidence Image
          </h3>
          <img
            src={imageUrl} alt="Complaint evidence"
            onError={(e) => { e.target.style.display = 'none'; }}
            style={{ width: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 10, border: '1px solid #1c2e4a' }}
          />
        </div>
      )}

      {/* ── Meta ── */}
      <div style={{ padding: '12px 20px 20px', marginTop: 'auto' }}>
        <p style={{ fontSize: 11, color: '#5a7090', fontFamily: "'IBM Plex Mono', monospace" }}>
          Created: {new Date(complaint.created_at).toLocaleString()}
        </p>
        {complaint.updated_at && (
          <p style={{ fontSize: 11, color: '#5a7090', marginTop: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
            Updated: {new Date(complaint.updated_at).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
};

const Row = ({ label, children }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: 13, color: '#5a7090' }}>{label}</span>
    {children}
  </div>
);

export default AiAnalysisPanel;