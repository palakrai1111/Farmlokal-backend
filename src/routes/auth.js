const express = require("express");
const axios = require("axios");
const redis = require("../redis");

const router = express.Router();

const TOKEN_KEY = "oauth:access_token";

// Mock OAuth provider (simulate real one)
async function fetchNewToken() {
  // simulate external OAuth server
  return {
    access_token: "mock_access_token_" + Date.now(),
    expires_in: 60, // seconds
  };
}

router.get("/token", async (req, res) => {
  try {
    // 1️⃣ Check Redis first
    const cachedToken = await redis.get(TOKEN_KEY);
    if (cachedToken) {
      return res.json({
        source: "redis",
        access_token: cachedToken,
      });
    }

    // 2️⃣ Fetch new token
    const tokenResponse = await fetchNewToken();

    // 3️⃣ Save token in Redis with expiry
    await redis.setEx(
      TOKEN_KEY,
      tokenResponse.expires_in,
      tokenResponse.access_token
    );

    res.json({
      source: "oauth-provider",
      access_token: tokenResponse.access_token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OAuth error" });
  }
});

module.exports = router;
