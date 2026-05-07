const aiService = require("../services/aiService");
let userContext = {}; // store per user (simple demo)

exports.handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ reply: "⚠️ Message is required" });
    }

    const msg = message.toLowerCase();

    // 👉 identify user (simple demo)
    const userId = "demoUser";
    if (!userContext[userId]) {
      userContext[userId] = { lastTopic: null };
    }

    const context = userContext[userId];

    // 🔥 PRODUCTS FLOW
    if (msg.includes("latest") || msg.includes("product")) {
      context.lastTopic = "products";

      return res.json({
        reply: "🛍️ Here are the latest products! Want me to show them?",
      });
    }

    // 🔥 ORDER FLOW
    if (msg.includes("order")) {
      context.lastTopic = "orders";

      return res.json({
        reply: "📦 You can track your order in 'My Orders'. Want me to open it?",
      });
    }

    // 🔥 RETURN FLOW
    if (msg.includes("return")) {
      context.lastTopic = "return";

      return res.json({
        reply: "🔁 You can return items within 7 days. Need help with your order?",
      });
    }

    // 🔥 YES RESPONSE (MAIN MAGIC)
    if (msg.includes("yes")) {

      if (context.lastTopic === "products") {
        return res.json({
          reply: "👇 Showing latest products now!",
          action: "SHOW_PRODUCTS"
        });
      }

      if (context.lastTopic === "orders") {
        return res.json({
          reply: "📂 Opening your orders...",
          action: "GO_TO_ORDERS"
        });
      }

      if (context.lastTopic === "return") {
        return res.json({
          reply: "📦 Please go to 'My Orders' and select return.",
          action: "GO_TO_ORDERS"
        });
      }
    }
    if (res.data.action === "GO_TO_ACCOUNT") {
      navigate("/account");
    }

    // 🔥 NO RESPONSE (optional but nice)
    if (msg.includes("no")) {
      return res.json({
        reply: "👍 No problem! Let me know if you need anything else."
      });
    }

    // 🔥 iPHONE
    if (msg.includes("iphone")) {
      context.lastTopic = "iphone";

      return res.json({
        reply: "📱 Yes! iPhone 13 is available. Want me to add it to cart?"
      });
    }

    // YES for iPhone
    if (msg.includes("yes") && context.lastTopic === "iphone") {
      return res.json({
        reply: "🛒 Adding iPhone 13 to cart!",
        action: "ADD_TO_CART",
        productId: 1
      });
    }

    // 🔥 fallback
    return res.json({
      reply: "🤖 I can help with products, orders, returns, and cart!"
    });

  } catch (err) {
    res.status(500).json({ reply: "⚠️ Server error" });
  }
};