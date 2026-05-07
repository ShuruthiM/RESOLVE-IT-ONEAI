// require("dotenv").config(); // MUST be first

// const express = require("express");
// const cors = require("cors");

// const app = express();

// /* ================= MIDDLEWARE ================= */
// app.use(cors());
// app.use(express.json());

// /* ================= IMPORT ROUTES ================= */
// const authRoutes = require("./routes/authRoutes");
// const ordersRoutes = require("./routes/orders"); // correct path
// const productRoutes = require("./routes/productRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const paymentRoutes = require("./routes/paymentRoutes");

// /* ================= USE ROUTES ================= */
// app.use("/api/auth", authRoutes);
// app.use("/api/orders", ordersRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/payments", paymentRoutes);

// /* ================= TEST ROUTE ================= */
// app.get("/", (req, res) => {
//   res.send("ResolveIt Backend Running 🚀");
// });

// /* ================= SERVER ================= */
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= ROUTES ================= */
const authRoutes = require("./routes/authRoutes");
const ordersRoutes = require("./routes/ordersRoutes");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const aiRoutes = require("./routes/aiRoutes");
const fraudRoutes = require("./routes/fraudRoutes");
const chatRoutes = require("./routes/chatRoutes");
const accountRoutes = require("./routes/accountRoutes");
const complaintTextRoutes = require('./routes/complaintTextRoutes');
const adminDecisionRoutes = require("./routes/adminDecisionRoutes");
app.use("/api/account", accountRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/fraud", fraudRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin-decisions", adminDecisionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/products", productRoutes);
app.use("/api/ai", aiRoutes);
app.use('/api/complaints-text', complaintTextRoutes);
/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => res.send("ResolveIt Backend Running 🚀"));

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
console.log("API KEY:", process.env.OPENAI_API_KEY);