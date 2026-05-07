const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

/* ===== LOGIN ===== */
exports.login = (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role)
    return res.status(400).json({ message: "Email, password, and role are required" });

  db.query("SELECT * FROM avatars WHERE email=? AND role=?", [email, role], async (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length === 0) return res.status(404).json({ message: "User not found" });

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role }, // must include role
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,   // make sure this exists
        email: user.email,
        role: user.role
      }
    });

  });
};

/* ===== REGISTER ===== */
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role)
    return res.status(400).json({ message: "All fields required" });

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO avatars (name,email,password,role) VALUES (?,?,?,?)",
    [name, email, hash, role],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });
      res.json({ message: "Registered successfully" });
    }
  );
};
