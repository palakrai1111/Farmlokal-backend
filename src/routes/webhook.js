const express = require("express");
const redis = require("../redis");

const router = express.Router();

// POST /webhook/order
router.post("/order", async (req, res) => {
  const { eventId, payload } = req.body;

  if (!eventId) {
    return res.status(400).json({ error: "Missing eventId" });
  }

  // check idempotency
  const exists = await redis.get(`webhook:${eventId}`);
  if (exists) {
    return res.status(200).json({ status: "Duplicate event ignored" });
  }

  // mark event as processed
  await redis.set(`webhook:${eventId}`, "processed", {
    EX: 3600, // 1 hour
  });

  // simulate processing
  console.log("Processing webhook event:", eventId, payload);

  res.json({ status: "Webhook processed successfully" });
});

module.exports = router;
