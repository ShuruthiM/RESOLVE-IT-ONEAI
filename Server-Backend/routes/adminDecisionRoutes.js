const express = require('express');
const router  = express.Router();
const axios   = require('axios');

const mysql = require('mysql2');

// DB CONNECTION
const db = mysql.createConnection({
  host:     'localhost',
  user:     'root',
  password: '12345',
  database: 'resolveit',
});

db.connect((err) => {
  if (err) console.error('❌ DB error:', err);
  else console.log('✅ adminDecisions DB connected');
});

// Promise wrapper
const query = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.query(sql, params, (err, results) =>
      err ? reject(err) : resolve(results)
    )
  );

// CONFIG
const FRAUD_SERVICE = process.env.FRAUD_SERVICE_URL || 'http://localhost:8000';
const ADMIN_ID = 1;

// RESPONSE HELPERS
const ok  = (res, data) => res.json({ success: true, data });
const err = (res, msg, code = 500) =>
  res.status(code).json({ success: false, error: msg });

/* ================= LOG ================= */
async function logAction(admin_id, complaint_id, action, details = {}) {
  try {
    await query(
      `INSERT INTO admin_action_logs (admin_id, complaint_id, action, details)
       VALUES (?, ?, ?, ?)`,
      [admin_id, complaint_id, action, JSON.stringify(details)]
    );
  } catch (e) {
    console.error('Log error:', e.message);
  }
}

/* ================= STATS ================= */
router.get('/stats', async (req, res) => {
  try {
    const complaints = await query(`
      SELECT
        COUNT(*) AS total_complaints,
        SUM(status = 'Pending') AS pending,
        SUM(status = 'Resolved') AS resolved,
        SUM(status = 'Rejected') AS rejected
      FROM user_complaints
    `);

    const fraud = await query(`
      SELECT
        SUM(risk_level = 'high') AS high_risk,
        SUM(risk_level = 'medium') AS medium_risk,
        SUM(risk_level = 'low') AS low_risk
      FROM fraud_analysis
    `);

    ok(res, {
      complaints: complaints[0],
      fraud: fraud[0]
    });
  } catch (e) {
    err(res, e.message);
  }
});

/* ================= LIST ================= */
router.get('/complaints', async (req, res) => {
  try {
    const { status, risk, search, page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;
    const where = [];
    const params = [];

    if (status) {
      where.push('c.status = ?');
      params.push(status);
    }

    if (risk) {
      where.push('fa.risk_level = ?');
      params.push(risk);
    }

    if (search) {
      where.push('c.description LIKE ?');
      params.push(`%${search}%`);
    }

    const whereSQL = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const complaints = await query(`
      SELECT
        c.*,
        fa.fraud_score,
        fa.risk_level,
        fa.recommendation,
        ad.decision,
        ad.reason,
        ad.notes,
        ad.created_at AS decided_at
      FROM user_complaints c
      LEFT JOIN fraud_analysis fa ON fa.complaint_id = c.id
      LEFT JOIN admin_decisions ad ON ad.complaint_id = c.id
      ${whereSQL}
      ORDER BY c.created_at DESC
      LIMIT ? OFFSET ?
    `, [...params, Number(limit), Number(offset)]);

    const count = await query(`
      SELECT COUNT(*) AS total
      FROM user_complaints c
      LEFT JOIN fraud_analysis fa ON fa.complaint_id = c.id
      ${whereSQL}
    `, params);

    ok(res, {
      complaints,
      pagination: {
        total: count[0].total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(count[0].total / limit)
      }
    });

  } catch (e) {
    err(res, e.message);
  }
});

/* ================= SINGLE ================= */
router.get('/complaints/:id', async (req, res) => {
  try {
    const rows = await query(`
      SELECT
        c.*,
        fa.fraud_score,
        fa.risk_level,
        fa.recommendation,
        ad.decision,
        ad.reason,
        ad.notes
      FROM user_complaints c
      LEFT JOIN fraud_analysis fa ON fa.complaint_id = c.id
      LEFT JOIN admin_decisions ad ON ad.complaint_id = c.id
      WHERE c.id = ?
    `, [req.params.id]);

    if (!rows.length) return err(res, 'Complaint not found', 404);

    ok(res, rows[0]);
  } catch (e) {
    err(res, e.message);
  }
});

/* ================= ANALYZE ================= */
router.post('/analyze/:id', async (req, res) => {
  try {
    const [complaint] = await query(
      'SELECT * FROM user_complaints WHERE id = ?',
      [req.params.id]
    );

    if (!complaint) return err(res, 'Complaint not found', 404);

    // Safe payload
    const payload = {
      id: complaint.id,
      description: complaint.description || '',
      complaint_type: complaint.complaint_type || '',
      status: complaint.status || '',
      urgency: complaint.urgency || ''
    };

    let ml;
    try {
      const response = await axios.post(
        `${FRAUD_SERVICE}/analyze`,
        payload
      );
      ml = response.data;
    } catch (aiErr) {
      console.error('AI ERROR:', aiErr.message);
      return err(res, 'AI service failed');
    }

    await query(`
      INSERT INTO fraud_analysis (complaint_id, fraud_score, risk_level, features)
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        fraud_score = VALUES(fraud_score),
        risk_level = VALUES(risk_level),
        features = VALUES(features)
    `, [
      complaint.id,
      ml.fraud_score,
      ml.risk_level,
      JSON.stringify(ml.features || {})
    ]);

    await logAction(ADMIN_ID, complaint.id, 'analyze', ml);

    ok(res, ml);

  } catch (e) {
    err(res, e.message);
  }
});

/* ================= DECISION ================= */
router.post('/decide/:id', async (req, res) => {
  try {
    const { decision, reason, notes } = req.body;

    await query(`
      INSERT INTO admin_decisions (complaint_id, admin_id, decision, reason, notes)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        decision = VALUES(decision),
        reason = VALUES(reason),
        notes = VALUES(notes)
    `, [req.params.id, ADMIN_ID, decision, reason, notes]);

    await query(
      'UPDATE user_complaints SET status = ? WHERE id = ?',
      [decision === 'approved' ? 'Resolved' : 'Rejected', req.params.id]
    );

    await logAction(ADMIN_ID, req.params.id, 'decision', { decision });

    ok(res, { message: 'Decision saved' });

  } catch (e) {
    err(res, e.message);
  }
});

/* ================= LOGS ================= */
router.get('/logs', async (req, res) => {
  try {
    const logs = await query(`
      SELECT * FROM admin_action_logs
      ORDER BY created_at DESC
      LIMIT 50
    `);

    ok(res, logs);
  } catch (e) {
    err(res, e.message);
  }
});
router.patch('/users/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    await query(
      'UPDATE avatars SET status = ? WHERE id = ?',
      [status, req.params.id]
    );

    ok(res, { message: 'User status updated' });
  } catch (e) {
    err(res, e.message);
  }
});
module.exports = router;