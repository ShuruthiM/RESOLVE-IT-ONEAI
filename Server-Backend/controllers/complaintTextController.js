const db = require('../config/db');
const path = require('path');
const fs = require('fs');

// GET ALL
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT *
      FROM user_complaints
      WHERE 1=1
    `;
    const params = [];

    if (status && status !== 'All') {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (description LIKE ? OR full_name LIKE ? OR issue_type LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const [countResult] = await db.promise().query(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'),
      params
    );

    const total = countResult[0].total;

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.promise().query(query, params);

    res.json({
      success: true,
      data: rows,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    });

  } catch (err) {
    console.error("GET ALL ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET ONE
exports.getComplaintById = async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      'SELECT * FROM user_complaints WHERE id = ?',
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Not found' });
    }

    res.json({ success: true, data: rows[0] });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// CREATE
exports.createComplaint = async (req, res) => {
  try {
    const { user_id, full_name, order_id, issue_type, description, city } = req.body;
    const image = req.file ? req.file.filename : null;

    const [result] = await db.promise().query(
      `INSERT INTO user_complaints 
      (user_id, full_name, order_id, issue_type, description, city, image, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending', NOW())`,
      [user_id, full_name, order_id, issue_type, description, city, image]
    );

    res.json({
      success: true,
      message: "Complaint created",
      id: result.insertId,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE STATUS
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    await db.promise().query(
      'UPDATE user_complaints SET status = ? WHERE id = ?',
      [status, req.params.id]
    );

    res.json({ success: true, message: 'Updated' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE
exports.deleteComplaint = async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      'SELECT image FROM user_complaints WHERE id = ?',
      [req.params.id]
    );

    if (rows.length && rows[0].image) {
      const imgPath = path.join(__dirname, '../uploads', rows[0].image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await db.promise().query(
      'DELETE FROM user_complaints WHERE id = ?',
      [req.params.id]
    );

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// STATS
exports.getStats = async (req, res) => {
  try {
    const [statusStats] = await db.promise().query(
      'SELECT status, COUNT(*) as count FROM user_complaints GROUP BY status'
    );

    const [typeStats] = await db.promise().query(
      'SELECT issue_type, COUNT(*) as count FROM user_complaints GROUP BY issue_type'
    );

    const [total] = await db.promise().query(
      'SELECT COUNT(*) as total FROM user_complaints'
    );

    res.json({
      success: true,
      data: {
        total: total[0].total,
        byStatus: statusStats,
        byType: typeStats,
      },
    });

  } catch (err) {
    console.error("STATS ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};