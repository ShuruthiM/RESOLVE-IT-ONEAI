// // const db = require("../config/db");

// // // ================= PLACE ORDER =================
// // exports.placeOrder = (req, res) => {
// //   console.log("REQ BODY:", req.body); // 🔥 Debug (remove later)

// //   const userId = req.user.id;
// //   const userName = req.user.name;

// //   const {
// //     full_name,
// //     mobile,
// //     pincode,
// //     house_no,
// //     area_street,
// //     landmark,
// //     city,
// //     state,
// //     address_type,
// //     payment_method,
// //     cartItems
// //   } = req.body;

// //   // Validate Required Fields
// //   if (
// //     !full_name || !mobile || !pincode || !house_no || !area_street ||
// //     !city || !state || !address_type || !payment_method ||
// //     !Array.isArray(cartItems) || cartItems.length === 0
// //   ) {
// //     return res.status(400).json({ message: "Missing required fields" });
// //   }

// //   // Validate Address Type ENUM
// //   const validTypes = ["HOME", "WORK", "OTHER"];
// //   const finalAddressType = address_type.toUpperCase();

// //   if (!validTypes.includes(finalAddressType)) {
// //     return res.status(400).json({ message: "Invalid address type" });
// //   }

// //   // Calculate totals
// //   let subtotal = 0;
// //   cartItems.forEach(item => {
// //     subtotal += Number(item.price) * Number(item.quantity);
// //   });

// //   const tax = subtotal * 0.05;
// //   const total = subtotal + tax;

// // const orderQuery = `
// //   INSERT INTO orders
// //   (user_id, name, full_name, mobile, pincode, house_no,
// //    area_street, landmark, city, state, address_type,
// //    payment_method, subtotal, tax, total,
// //    payment_status, status)
// //   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// // `;

// // db.query(orderQuery, [
// //   userId,
// //   userName,
// //   full_name,
// //   mobile,
// //   pincode,
// //   house_no,
// //   area_street,
// //   landmark || null,
// //   city,
// //   state,
// //   address_type,
// //   payment_method,
// //   subtotal,
// //   tax,
// //   total,
// //   "PENDING",
// //   "PLACED"
// // ], (err, result) => {
// //     if (err) {
// //       console.error("ORDER INSERT ERROR:", err);
// //       return res.status(500).json({ message: "Order insert failed", error: err.message });
// //     }

// //     const orderId = result.insertId;

// //     const itemsData = cartItems.map(item => [
// //       orderId,
// //       item.id,
// //       item.name,
// //       item.quantity,
// //       item.price,
// //       item.price,
// //       item.image || null
// //     ]);

// //     const itemsQuery = `
// //       INSERT INTO order_items
// //       (order_id, product_id, product_name, quantity, price, discount_price, image)
// //       VALUES ?
// //     `;

// //     db.query(itemsQuery, [itemsData], (err2) => {
// //       if (err2) {
// //         console.error("ORDER ITEMS ERROR:", err2);
// //         return res.status(500).json({ message: "Order items insert failed", error: err2.message });
// //       }

// //       res.status(201).json({
// //         message: "Order placed successfully",
// //         orderId
// //       });
// //     });
// //   });
// // };

// // // ================= GET MY ORDERS =================
// // exports.getMyOrders = (req, res) => {
// //   const userId = req.user.id;

// //   const ordersQuery = `
// //     SELECT * FROM orders
// //     WHERE user_id = ?
// //     ORDER BY created_at DESC
// //   `;

// //   db.query(ordersQuery, [userId], (err, orders) => {
// //     if (err) {
// //       console.error("GET ORDERS ERROR:", err);
// //       return res.status(500).json({ message: "Failed to fetch orders" });
// //     }

// //     if (orders.length === 0) {
// //       return res.json([]);
// //     }

// //     const orderIds = orders.map(order => order.id);

// //     const itemsQuery = `
// //       SELECT * FROM order_items
// //       WHERE order_id IN (?)
// //     `;

// //     db.query(itemsQuery, [orderIds], (err2, items) => {
// //       if (err2) {
// //         console.error("GET ORDER ITEMS ERROR:", err2);
// //         return res.status(500).json({ message: "Failed to fetch order items" });
// //       }

// //       const ordersWithItems = orders.map(order => ({
// //         ...order,
// //         items: items.filter(item => item.order_id === order.id)
// //       }));

// //       res.json(ordersWithItems);
// //     });
// //   });
// // };
// // exports.getSingleOrder = (req, res) => {
// //   const orderId = req.params.id;

// //   const orderQuery = "SELECT * FROM orders WHERE id = ?";

// //   db.query(orderQuery, [orderId], (err, orderResult) => {
// //     if (err) return res.status(500).json(err);

// //     if (orderResult.length === 0) {
// //       return res.status(404).json({ message: "Order not found" });
// //     }

// //     const itemQuery = "SELECT * FROM order_items WHERE order_id = ?";

// //     db.query(itemQuery, [orderId], (err2, items) => {
// //       if (err2) return res.status(500).json(err2);

// //       res.json({
// //         ...orderResult[0],
// //         items
// //       });
// //     });
// //   });
// // };

// const db = require("../config/db");

// // ================= PLACE ORDER =================
// exports.placeOrder = (req, res) => {
//   const userId = req.user.id;
//   const userName = req.user.name;

//   const {
//     full_name,
//     mobile,
//     pincode,
//     house_no,
//     area_street,
//     landmark,
//     city,
//     state,
//     address_type,
//     payment_method,
//     cartItems
//   } = req.body;

//   // 🔒 Validation
//   if (
//     !full_name || !mobile || !pincode || !house_no || !area_street ||
//     !city || !state || !address_type || !payment_method ||
//     !Array.isArray(cartItems) || cartItems.length === 0
//   ) {
//     return res.status(400).json({ message: "Missing required fields" });
//   }

//   const validTypes = ["HOME", "WORK", "OTHER"];
//   const finalAddressType = address_type.toUpperCase();

//   if (!validTypes.includes(finalAddressType)) {
//     return res.status(400).json({ message: "Invalid address type" });
//   }

//   // 💰 Calculate total
//   let subtotal = 0;
//   cartItems.forEach(item => {
//     subtotal += Number(item.price) * Number(item.quantity);
//   });

//   const tax = +(subtotal * 0.05).toFixed(2);
//   const total = +(subtotal + tax).toFixed(2);

//   // 🔥 Payment status logic
//   const paymentStatus = payment_method === "COD" ? "PENDING" : "COMPLETED";

//   const orderQuery = `
//     INSERT INTO orders
//     (user_id, name, full_name, mobile, pincode, house_no,
//      area_street, landmark, city, state, address_type,
//      payment_method, subtotal, tax, total,
//      payment_status, order_status)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(orderQuery, [
//     userId,
//     userName,
//     full_name,
//     mobile,
//     pincode,
//     house_no,
//     area_street,
//     landmark || null,
//     city,
//     state,
//     finalAddressType,
//     payment_method,
//     subtotal,
//     tax,
//     total,
//     paymentStatus,
//     "PLACED"
//   ], (err, result) => {

//     if (err) {
//       console.error("ORDER INSERT ERROR:", err);
//       return res.status(500).json({ message: "Order insert failed", error: err.message });
//     }

//     const orderId = result.insertId;

//     const itemsData = cartItems.map(item => [
//       orderId,
//       item.id,
//       item.name,
//       item.quantity,
//       item.price,
//       item.price,
//       item.image || null
//     ]);

//     const itemsQuery = `
//       INSERT INTO order_items
//       (order_id, product_id, product_name, quantity, price, discount_price, image)
//       VALUES ?
//     `;

//     db.query(itemsQuery, [itemsData], (err2) => {
//       if (err2) {
//         console.error("ORDER ITEMS ERROR:", err2);
//         return res.status(500).json({ message: "Order items insert failed", error: err2.message });
//       }

//       return res.status(201).json({
//         message: "Order placed successfully",
//         orderId
//       });
//     });
//   });
// };

// // ================= GET MY ORDERS =================
// exports.getMyOrders = (req, res) => {
//   const userId = req.user.id;

//   const ordersQuery = `
//     SELECT * FROM orders
//     WHERE user_id = ?
//     ORDER BY created_at DESC
//   `;

//   db.query(ordersQuery, [userId], (err, orders) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ message: "Failed to fetch orders" });
//     }

//     if (!orders.length) return res.json([]);

//     const orderIds = orders.map(o => o.id);

//     db.query(
//       `SELECT * FROM order_items WHERE order_id IN (?)`,
//       [orderIds],
//       (err2, items) => {
//         if (err2) {
//           return res.status(500).json({ message: "Failed to fetch items" });
//         }

//         const final = orders.map(order => ({
//           ...order,
//           items: items.filter(i => i.order_id === order.id)
//         }));

//         res.json(final);
//       }
//     );
//   });
// };

// // ================= GET SINGLE ORDER =================
// exports.getSingleOrder = (req, res) => {
//   const orderId = req.params.id;

//   db.query(`SELECT * FROM orders WHERE id=?`, [orderId], (err, order) => {
//     if (err) return res.status(500).json(err);
//     if (!order.length) return res.status(404).json({ message: "Not found" });

//     db.query(`SELECT * FROM order_items WHERE order_id=?`, [orderId], (err2, items) => {
//       if (err2) return res.status(500).json(err2);

//       res.json({
//         ...order[0],
//         items
//       });
//     });
//   });
// };

const db = require("../config/db");

// ================= PLACE ORDER =================
exports.placeOrder = (req, res) => {
  const userId   = req.user.id;
  const userName = req.user.name;

  console.log("📦 ORDER BODY RECEIVED:", JSON.stringify(req.body, null, 2));

  const {
    full_name,
    mobile,
    pincode,
    house_no,
    area_street,
    landmark,
    city,
    state,
    address_type,
    payment_method,
    cartItems
  } = req.body;

  // 🔒 Field-by-field validation — logs exactly which field is missing
  const requiredFields = {
    full_name,
    mobile,
    pincode,
    house_no,
    area_street,
    city,
    state,
    address_type,
    payment_method
  };

  for (const [key, val] of Object.entries(requiredFields)) {
    if (!val || !String(val).trim()) {
      console.error(`❌ Missing field: ${key}`);
      return res.status(400).json({ message: `Missing required field: ${key}` });
    }
  }

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({ message: "Cart is empty or invalid" });
  }

  // ✅ Validate address_type ENUM — must be HOME, WORK or OTHER
  const validTypes    = ["HOME", "WORK", "OTHER"];
  const finalAddrType = address_type.toUpperCase().trim();

  if (!validTypes.includes(finalAddrType)) {
    return res.status(400).json({
      message: `Invalid address type: "${address_type}". Must be HOME, WORK or OTHER.`
    });
  }

  // 💰 Calculate totals
  let subtotal = 0;
  cartItems.forEach(item => {
    subtotal += Number(item.price) * Number(item.quantity);
  });

  const tax   = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  // ✅ FIXED: Use "PAID" — matches your DB ENUM ('PENDING','PAID','FAILED','DELIVERED')
  // "COMPLETED" does NOT exist in your schema and was silently falling back to PENDING
  const paymentStatus = "PAID";

  const orderQuery = `
    INSERT INTO orders
      (user_id, name, full_name, mobile, pincode, house_no,
       area_street, landmark, city, state, address_type,
       payment_method, subtotal, tax, total,
       payment_status, order_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(orderQuery, [
    userId,
    userName,
    full_name.trim(),
    mobile.trim(),
    pincode.trim(),
    house_no.trim(),
    area_street.trim(),
    landmark ? landmark.trim() : null,
    city.trim(),
    state.trim(),
    finalAddrType,
    payment_method.trim(),
    subtotal,
    tax,
    total,
    paymentStatus,   // ✅ "PAID" — valid ENUM value
    "PLACED"
  ], (err, result) => {

    if (err) {
      console.error("❌ ORDER INSERT ERROR:", err);
      return res.status(500).json({ message: "Order insert failed", error: err.message });
    }

    const orderId = result.insertId;

    const itemsData = cartItems.map(item => [
      orderId,
      item.id,
      item.name,
      item.quantity,
      item.price,
      item.price,
      item.image || null
    ]);

    const itemsQuery = `
      INSERT INTO order_items
        (order_id, product_id, product_name, quantity, price, discount_price, image)
      VALUES ?
    `;

    db.query(itemsQuery, [itemsData], (err2) => {
      if (err2) {
        console.error("❌ ORDER ITEMS ERROR:", err2);
        return res.status(500).json({ message: "Order items insert failed", error: err2.message });
      }

      console.log(`✅ Order #${orderId} placed — payment_status: PAID, order_status: PLACED`);
      return res.status(201).json({
        message: "Order placed successfully",
        orderId
      });
    });
  });
};

// ================= GET MY ORDERS =================
exports.getMyOrders = (req, res) => {
  const userId = req.user.id;

  db.query(
    `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
    [userId],
    (err, orders) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to fetch orders" });
      }

      if (!orders.length) return res.json([]);

      const orderIds = orders.map(o => o.id);

      db.query(
        `SELECT * FROM order_items WHERE order_id IN (?)`,
        [orderIds],
        (err2, items) => {
          if (err2) return res.status(500).json({ message: "Failed to fetch items" });

          const final = orders.map(order => ({
            ...order,
            items: items.filter(i => i.order_id === order.id)
          }));

          res.json(final);
        }
      );
    }
  );
};

// ================= GET SINGLE ORDER =================
exports.getSingleOrder = (req, res) => {
  const orderId = req.params.id;

  db.query(`SELECT * FROM orders WHERE id = ?`, [orderId], (err, order) => {
    if (err)           return res.status(500).json(err);
    if (!order.length) return res.status(404).json({ message: "Order not found" });

    db.query(`SELECT * FROM order_items WHERE order_id = ?`, [orderId], (err2, items) => {
      if (err2) return res.status(500).json(err2);

      res.json({ ...order[0], items });
    });
  });
};
