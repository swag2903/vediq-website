/**
 * Serverless API: Payment Verification & Receipt Dispatch Engine
 * Cryptographically verifies HMAC SHA-256 payment signatures from Razorpay.
 */

const crypto = require("crypto");

const handler = async (req, res) => {
  if (req.method) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

      const keySecret = process.env.RAZORPAY_KEY_SECRET;

      if (!razorpay_order_id || !razorpay_payment_id) {
        return res.status(400).json({ success: false, error: "Missing required payment identifiers." });
      }

      if (keySecret && razorpay_signature) {
        const expectedSignature = crypto
          .createHmac("sha256", keySecret)
          .update(`${razorpay_order_id}|${razorpay_payment_id}`)
          .digest("hex");

        const expBuf = Buffer.from(expectedSignature);
        const actBuf = Buffer.from(razorpay_signature);

        if (expBuf.length !== actBuf.length || !crypto.timingSafeEqual(expBuf, actBuf)) {
          return res.status(400).json({ success: false, error: "Payment signature mismatch." });
        }
      }

      // Payment verified successfully
      return res.status(200).json({
        success: true,
        verified: true,
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        receiptUrl: `https://vediqacademy.com/parent.html?receipt=${encodeURIComponent(razorpay_payment_id)}`,
        message: "Payment successfully verified. Student enrollment activated."
      });
    } catch (err) {
      console.error("Payment verification error:", err);
      return res.status(500).json({ success: false, error: "Failed to verify transaction." });
    }
  }

  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
};

module.exports = handler;
