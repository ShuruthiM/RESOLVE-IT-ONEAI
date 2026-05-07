const db = require("../config/db.js");

/* ================= GET PRODUCTS ================= */
exports.getAllProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error("GET PRODUCTS ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
};

/* ================= ADD PRODUCT ================= */
exports.addProduct = (req, res) => {
  const { name, description, price, category } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!name || !price || !image) {
    return res.status(400).json({ message: "Name, price & image required" });
  }

  const sql = `
    INSERT INTO products (name, description, price, image, category)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, description || null, price, image, category || null],
    (err, result) => {
      if (err) {
        console.error("INSERT PRODUCT ERROR:", err);
        return res.status(500).json({ message: "Insert failed" });
      }

      res.status(201).json({
        message: "Product added successfully",
        id: result.insertId
      });
    }
  );
};