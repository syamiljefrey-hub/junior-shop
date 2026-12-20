require("dotenv").config();
const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post("/api/order", async (req, res) => {
  const { orderId, items, total, payment, name, phone, address } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ ok: false, error: "Cart is empty." });
  }

  const itemsText = items
    .map((item) => `• ${item.name} x${item.qty} (RM ${(Number(item.price) * Number(item.qty)).toFixed(2)})`)
    .join("\n");

  const mailOptions = {
    from: `"Junior's Shop" <${process.env.EMAIL_USER}>`,
    to: process.env.SELLER_EMAIL,
    subject: `New Order ${orderId} from ${name || "Customer"}`,
    text: [
      "New order received!",
      "",
      `Order ID: ${orderId}`,
      "",
      "Items:",
      itemsText,
      "",
      `Total: RM ${Number(total).toFixed(2)}`,
      `Payment Method: ${payment || "-"}`,
      "",
      "Customer Details:",
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      `Address: ${address || "-"}`,
    ].join("\n"),
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ ok: true, message: "Order emailed to seller." });
  } catch (err) {
    console.error("Order email failed:", err);
    res.status(500).json({ ok: false, error: "Failed to send email notification." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});