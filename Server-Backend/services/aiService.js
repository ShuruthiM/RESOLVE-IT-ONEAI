exports.getAIResponse = async (message) => {
  const msg = message.toLowerCase();

  // Smart fallback logic
  if (msg.includes("price")) {
    return "💰 Prices are shown on each product card. Want me to help you find something?";
  }

  if (msg.includes("offer") || msg.includes("discount")) {
    return "🎉 We have exciting offers! Check the homepage for latest deals.";
  }

  if (msg.includes("payment")) {
    return "💳 We support UPI, Cards, and Cash on Delivery.";
  }

  if (msg.includes("account") || msg.includes("login")) {
    return "👤 You can manage your account from the profile section.";
  }

  if (msg.includes("help")) {
    return "🤝 I can help with orders, products, cart, returns, and payments!";
  }

  // Final fallback (only if nothing matches)
  return "🤖 I'm here to help! Try asking about orders, products, cart, or returns.";
};