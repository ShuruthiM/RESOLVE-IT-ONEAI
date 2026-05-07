// const db = require("../config/db");

// exports.submitComplaint = (req, res) => {
//   try {

//     const { order_id, issue_type, description, full_name } = req.body;
//     const user_id = req.user.id;
//     const image = req.file ? req.file.filename : null;

//     if (!order_id || !issue_type || !description || !full_name) {
//       return res.status(400).json({
//         message: "All fields are required"
//       });
//     }

//     // 🔥 Step 1: Fetch city from orders table
//     const getCitySql = `SELECT city FROM orders WHERE id = ?`;

//     db.query(getCitySql, [order_id], (err, result) => {

//       if (err) {
//         console.log("FETCH CITY ERROR:", err);
//         return res.status(500).json({ message: "Error fetching city" });
//       }

//       if (result.length === 0) {
//         return res.status(404).json({ message: "Order not found" });
//       }

//       const city = result[0].city; // ✅ GOT CITY

//       const status = "Pending";

//       // 🔥 Step 2: Insert complaint with city
//       const insertSql = `
//         INSERT INTO user_complaints
//         (user_id, full_name, order_id, issue_type, description, image, status, city)
//         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//       `;

//       db.query(
//         insertSql,
//         [user_id, full_name, order_id, issue_type, description, image, status, city],
//         (err2, result2) => {

//           if (err2) {
//             console.log("DB ERROR:", err2);
//             return res.status(500).json({ message: "Database error" });
//           }

//           const updateOrder = `
//             UPDATE orders
//             SET status = 'Complaint Raised'
//             WHERE id = ?
//           `;

//           db.query(updateOrder, [order_id], (err3) => {

//             if (err3) {
//               console.log("ORDER UPDATE ERROR:", err3);
//             }

//             res.status(201).json({
//               message: "Complaint submitted successfully"
//             });

//           });

//         }
//       );

//     });

//   } catch (error) {
//     console.log("SERVER ERROR:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const db = require("../config/db");
const axios = require("axios");

exports.submitComplaint = async (req, res) => {
  try {
    const { order_id, issue_type, description, full_name } = req.body;
    const user_id = req.user.id;
    const image = req.file ? req.file.filename : null;

    // ✅ Validation
    if (!order_id || !issue_type || !description || !full_name) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // 🔥 1. Get city
    const [orderResult] = await db.promise().query(
      "SELECT city FROM orders WHERE id = ?",
      [order_id]
    );

    if (orderResult.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const city = orderResult[0].city;

    // 🔥 2. AI CALL (Python)
    let decision = "REVIEW";
    let confidence = 0.5;
    let fraud_score = 50;

    try {
      const aiRes = await axios.post("http://localhost:8000/predict", {
        issue: issue_type,
        description
      });

      decision = aiRes.data.decision;
      confidence = aiRes.data.confidence;
      fraud_score = aiRes.data.fraud_score;

    } catch (aiErr) {
      console.log("AI ERROR:", aiErr.message);
    }

    const status = "Pending";

    // 🔥 3. Insert complaint with AI data
    const insertSql = `
      INSERT INTO user_complaints
      (user_id, full_name, order_id, issue_type, description, image, status, city, decision, ai_confidence, fraud_score)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await db.promise().query(insertSql, [
      user_id,
      full_name,
      order_id,
      issue_type,
      description,
      image,
      status,
      city,
      decision,
      confidence,
      fraud_score
    ]);

    // 🔥 4. Update order status
    await db.promise().query(
      "UPDATE orders SET status = 'Complaint Raised' WHERE id = ?",
      [order_id]
    );

    // ✅ Response
    res.status(201).json({
      message: "Complaint submitted successfully",
      ai: {
        decision,
        confidence,
        fraud_score
      }
    });

  } catch (error) {
    console.log("SERVER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};