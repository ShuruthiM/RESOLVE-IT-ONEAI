// const db = require("../config/db"); // your mysql connection file

// exports.getDashboardStats = async (req, res) => {
//   try {
//     // Total Orders
//     const [totalOrdersResult] = await db
//       .promise()
//       .query("SELECT COUNT(*) AS totalOrders FROM orders");

//     // Total Revenue
//     const [totalRevenueResult] = await db
//       .promise()
//       .query("SELECT SUM(total) AS totalRevenue FROM orders");

//     // Pending Payments
//     const [pendingResult] = await db
//       .promise()
//       .query(
//         "SELECT COUNT(*) AS pendingPayments FROM orders WHERE payment_status = 'pending'"
//       );

//     // Completed Payments
//     const [completedResult] = await db
//       .promise()
//       .query(
//         "SELECT COUNT(*) AS completedPayments FROM orders WHERE payment_status = 'completed'"
//       );

//     res.json({
//       totalOrders: totalOrdersResult[0].totalOrders,
//       totalRevenue: totalRevenueResult[0].totalRevenue || 0,
//       pendingPayments: pendingResult[0].pendingPayments,
//       completedPayments: completedResult[0].completedPayments,
//     });
//   } catch (error) {
//     console.error("Dashboard Error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// controllers/adminController.js
// controllers/adminController.js
const db = require("../config/db");

/* ─────────────────────────────────────────
   DASHBOARD STATS (FIXED & OPTIMIZED)
───────────────────────────────────────── */
exports.getDashboardStats = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
     SELECT 
  COUNT(*) AS totalOrders,
  SUM(total) AS totalRevenue,

  -- Pending Payments
  SUM(CASE WHEN payment_status = 'PENDING' THEN 1 ELSE 0 END) AS pendingPayments,

  -- Completed Payments (FIX HERE)
  SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completedPayments

FROM orders;
    `);

    res.json({
      totalOrders: rows[0].totalOrders,
      totalRevenue: rows[0].totalRevenue,
      pendingPayments: rows[0].pendingPayments,
      completedPayments: rows[0].completedPayments,
    });

  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ─────────────────────────────────────────
   GET ALL ORDERS
───────────────────────────────────────── */
exports.getOrders = async (req, res) => {
  try {
    const [orders] = await db.promise().query(
      "SELECT * FROM orders ORDER BY id DESC"
    );
    res.json(orders);
  } catch (error) {
    console.error("Orders Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* ─────────────────────────────────────────
   GET COMPLAINT BY ID (WITH IMAGES)
───────────────────────────────────────── */
exports.getComplaintById = async (req, res) => {
  const complaintId = req.params.id;

  try {
    const query = `
      SELECT 
        orders.image AS productImage,
        user_complaints.user_image AS userImage
      FROM user_complaints
      JOIN orders ON user_complaints.order_id = orders.id
      WHERE user_complaints.id = ?
    `;

    const [result] = await db.promise().query(query, [complaintId]);

    if (!result || result.length === 0) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(result[0]);

  } catch (error) {
    console.error("Complaint Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/* ─────────────────────────────────────────
   GET ALL COMPLAINTS
───────────────────────────────────────── */
exports.getAllComplaints = async (req, res) => {
  try {
    const [complaints] = await db.promise().query(
      "SELECT * FROM user_complaints ORDER BY id DESC"
    );
    res.json(complaints);
  } catch (error) {
    console.error("All Complaints Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};