const db = require("../config/db");

// 📊 INSIGHTS
exports.getInsights = (req, res) => {
  const userId = req.params.userId;

  const query = `
    SELECT 
      COUNT(*) AS totalOrders,
      IFNULL(SUM(total), 0) AS totalSpent
    FROM orders
    WHERE user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(result[0]);
  });
};

// 🛍️ RECOMMENDATIONS (FIXED)
exports.getRecommendations = (req, res) => {

  const query = `
    SELECT * FROM products 
    ORDER BY id DESC
    LIMIT 6
  `;

  db.query(query, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
};