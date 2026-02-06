require("dotenv").config();
const express = require("express");
const rateLimit = require("express-rate-limit");

const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const webhookRoutes = require("./routes/webhook");
const externalRoutes = require("./routes/external");


const app = express();
app.use(express.json());

// ✅ RATE LIMITER (Reliability feature)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,             // 60 requests per IP per minute
});

app.use(limiter);

// test route
app.get("/", (req, res) => {
  res.send("FarmLokal Backend is running");
});

// routes
app.use("/products", productRoutes);
app.use("/auth", authRoutes);
app.use("/webhook", webhookRoutes);
app.use("/external", externalRoutes);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
