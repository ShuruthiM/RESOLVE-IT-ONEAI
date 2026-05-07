const db = require("../config/db");
exports.getFraudAnalytics = (req, res) => {
  const query = `
    SELECT issue_type, status, COUNT(*) as count
    FROM user_complaints
    GROUP BY issue_type, status
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json(err);
    const riskWeights = {
      "Item damaged": 0.9,
      "Missing parts": 0.8,
      "Wrong product delivered": 0.85,
      "Quality not good": 0.5,
      "Other": 0.4
    };
    let total = 0;
    let fraudCases = 0;
    const breakdown = results.map(r => {
      let score = riskWeights[r.issue_type] || 0.3;
      if (r.status === "Pending") score += 0.2;
      let level = "low";
      if (score > 0.7) level = "high";
      else if (score > 0.4) level = "medium";
      total += r.count;
      if (level === "high") fraudCases += r.count;
      return {
        type: r.issue_type,
        status: r.status,
        count: r.count,
        risk_level: level
      };
    });
    const fraudRisk = ((fraudCases / total) * 100).toFixed(1);
    res.json({
      totalComplaints: total,
      fraudCases,
      fraudRisk,
      breakdown
    });
  });
};