// const db = require("../config/db");
// const { spawn } = require("child_process");
// const path = require("path");

// // Function to run Python AI script
// function runPythonAI(userImagePath, productImagePath) {
//     return new Promise((resolve, reject) => {
//         const py = spawn("python", [
//             path.resolve("./ai/imageCompare.py"),
//             path.resolve(userImagePath),
//             path.resolve(productImagePath),
//         ]);

//         let stdoutData = "";
//         let stderrData = "";

//         py.stdout.on("data", (data) => {
//             stdoutData += data.toString();
//         });

//         py.stderr.on("data", (data) => {
//             stderrData += data.toString();
//         });

//         py.on("close", (code) => {
//             if (code === 0) {
//                 // Successfully ran Python, parse stdout
//                 resolve(parseFloat(stdoutData));
//             } else {
//                 // Python script errored
//                 console.error("Python script error:", stderrData);
//                 reject(stderrData);
//             }
//         });
//     });
// }

// // Compare Images endpoint
// exports.compareImages = async (req, res) => {
//     try {
//         const complaintId = req.body.complaintId || null;

//         // Uploaded files from multer
//         const userImage = req.files.userImage[0].path;
//         const productImage = req.files.productImage[0].path;

//         const similarity = await runPythonAI(userImage, productImage);
//         const verified = similarity >= 90 ? 1 : 0;

//         if (complaintId) {
//             // Save AI verification
//             await db.promise().query(
//                 "INSERT INTO ai_verifications (complaint_id, similarity, verified) VALUES (?, ?, ?)",
//                 [complaintId, similarity, verified]
//             );

//             // Update complaint status
//             await db.promise().query(
//                 "UPDATE user_complaints SET status = ? WHERE id = ?",
//                 [verified ? "verified" : "rejected", complaintId]
//             );

//             // Update user trust score
//             const [userRow] = await db.promise().query(
//                 `SELECT u.id, u.trust_score 
//                  FROM user_complaints uc
//                  JOIN users u ON uc.user_id = u.id
//                  WHERE uc.id = ?`,
//                 [complaintId]
//             );

//             const userId = userRow[0].id;
//             const oldScore = userRow[0].trust_score;
//             const delta = verified ? 2 : -5;
//             const newScore = Math.max(0, Math.min(100, oldScore + delta));

//             await db.promise().query(
//                 "UPDATE users SET trust_score = ? WHERE id = ?",
//                 [newScore, userId]
//             );

//             await db.promise().query(
//                 "INSERT INTO trust_score_history (user_id, old_score, new_score, reason) VALUES (?, ?, ?, ?)",
//                 [userId, oldScore, newScore, verified ? "Verified complaint" : "Rejected complaint"]
//             );

//             res.json({ similarity: similarity.toFixed(2), verified, newTrustScore: newScore });
//         } else {
//             res.json({ similarity: similarity.toFixed(2), verified });
//         }
//     } catch (err) {
//         console.error("AI Compare Error:", err);
//         res.status(500).json({ message: "AI compare error", error: err.toString() });
//     }
// };

// // Get complaint + order + product
// const [details] = await db.promise().query(
// `
// SELECT 
// uc.id AS return_id,
// uc.issue_type,
// uc.description,
// uc.image AS user_image,
// uc.status,

// o.id AS order_id,
// o.price,

// p.name AS product_name,
// p.image AS product_image

// FROM user_complaints uc
// JOIN orders o ON uc.order_id = o.id
// JOIN products p ON o.product_id = p.id
// WHERE uc.id = ?
// `,
// [complaintId]
// );

// // User history
// const [history] = await db.promise().query(
// `
// SELECT issue_type,status
// FROM user_complaints
// WHERE user_id = ?
// ORDER BY created_at DESC
// LIMIT 5
// `,
// [userId]
// );

// res.json({
//   similarity: similarity.toFixed(2),
//   verified,
//   newTrustScore: newScore,
//   details: details[0],
//   history
// });


// const db = require("../config/db");
// const { spawn } = require("child_process");
// const path = require("path");

// function runPythonAI(userImagePath, productImagePath) {

//   return new Promise((resolve, reject) => {

//     const py = spawn("python", [
//       path.resolve("./ai/imageCompare.py"),
//       path.resolve(userImagePath),
//       path.resolve(productImagePath)
//     ]);

//     let output = "";

//     py.stdout.on("data", (data) => {
//       output += data.toString();
//     });

//     py.on("close", (code) => {

//       if (code === 0) {
//         resolve(parseFloat(output));
//       } else {
//         reject("Python AI Error");
//       }

//     });

//   });

// }

// exports.compareImages = async (req, res) => {

//   try {

//     const complaintId = req.body.complaintId;

//     const userImage = req.files.userImage[0].path;
//     const productImage = req.files.productImage[0].path;

//     const similarity = await runPythonAI(userImage, productImage);

//     const verified = similarity >= 70 ? 1 : 0;

//     await db.promise().query(
//       "UPDATE user_complaints SET status=? WHERE id=?",
//       [verified ? "verified" : "rejected", complaintId]
//     );

//     const [rows] = await db.promise().query(

//       `SELECT 
//       uc.id AS return_id,
//       uc.issue_type,
//       uc.description,
//       o.id AS order_id,
//       p.name AS product_name,
//       p.price

//       FROM user_complaints uc
//       LEFT JOIN orders o ON uc.order_id = o.id
//       LEFT JOIN order_items oi ON oi.order_id = o.id
//       LEFT JOIN products p ON oi.product_id = p.id

//       WHERE uc.id = ?`,
//       [complaintId]

//     );

//     const details = rows[0];

//     const [history] = await db.promise().query(

//       `SELECT issue_type,status
//        FROM user_complaints
//        WHERE user_id = (
//          SELECT user_id FROM user_complaints WHERE id=?
//        )
//        ORDER BY created_at DESC
//        LIMIT 5`,
//       [complaintId]

//     );

//     res.json({

//       similarity: similarity.toFixed(2),
//       verified,
//       details,
//       history

//     });

//   } catch (err) {

//     console.log(err);

//     res.status(500).json({
//       message: "AI compare error"
//     });

//   }

// };

const db = require("../config/db");
const { spawn } = require("child_process");
const path = require("path");

function runPythonAI(userImagePath, productImagePath) {
  return new Promise((resolve, reject) => {

    const py = spawn("python", [
      path.resolve("./ai/imageCompare.py"),
      path.resolve(userImagePath),
      path.resolve(productImagePath)
    ]);

    let output = "";
    let errorOutput = "";

    py.stdout.on("data", (data) => {
      output += data.toString();
    });

    py.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    py.on("close", (code) => {
      console.log("Python Raw Output:", output);
      console.log("Python Error:", errorOutput);

      if (code === 0) {
        const similarity = parseFloat(output.trim());

        if (isNaN(similarity)) {
          return reject("Invalid similarity value");
        }

        resolve(similarity);
      } else {
        reject(errorOutput || "Python AI Error");
      }
    });

  });
}

exports.compareImages = async (req, res) => {
  try {
    console.log("FILES:", req.files);
    console.log("BODY:", req.body);

    // ✅ Validation
    if (!req.files || !req.files.userImage || !req.files.productImage) {
      return res.status(400).json({ error: "Images missing" });
    }

    const complaintId = req.body.complaintId;

    if (!complaintId) {
      return res.status(400).json({ error: "Complaint ID missing" });
    }

    const userImage = req.files.userImage[0].path;
    const productImage = req.files.productImage[0].path;

    // 🔥 Run AI
    const similarity = await runPythonAI(userImage, productImage);
    const verified = similarity >= 70 ? 1 : 0;

    // ✅ Update complaint status
    await db.promise().query(
      "UPDATE user_complaints SET status=? WHERE id=?",
      [verified ? "verified" : "rejected", complaintId]
    );

console.log("Complaint ID:", complaintId);

const [rows] = await db.promise().query(
  `SELECT 
    uc.id AS return_id,
    uc.issue_type,
    uc.description,
    uc.order_id,
    oi.product_name,
    oi.price
  FROM user_complaints uc
  LEFT JOIN order_items oi 
    ON uc.order_id = oi.order_id
  WHERE uc.id = ?`,
  [complaintId]
);

console.log("ROWS:", rows);

let details = {};

if (rows.length > 0) {
  details = {
    return_id: rows[0].return_id,
    issue_type: rows[0].issue_type,
    description: rows[0].description,
    order_id: rows[0].order_id,
    product_name: rows[0].product_name || "No Product",
    price: rows[0].price || 0
  };
}

console.log("FINAL DETAILS:", details);

    // ✅ History
    const [history] = await db.promise().query(
      `SELECT issue_type, status
       FROM user_complaints
       WHERE user_id = (
         SELECT user_id FROM user_complaints WHERE id=?
       )
       ORDER BY created_at DESC
       LIMIT 5`,
      [complaintId]
    );

    // ✅ Final response
    res.json({
      similarity: Number(similarity.toFixed(2)),
      verified,
      details,
      history
    });

  } catch (err) {
    console.error("🔥 FINAL ERROR:", err);
    res.status(500).json({
      message: "AI compare error",
      error: err.message
    });
  }
};