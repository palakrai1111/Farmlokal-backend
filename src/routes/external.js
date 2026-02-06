const express = require("express");
const axios = require("axios");

const router = express.Router();

// simple retry helper
async function fetchWithRetry(url, retries = 3) {
  try {
    return await axios.get(url, { timeout: 2000 }); // 2s timeout
  } catch (err) {
    if (retries === 0) throw err;
    return fetchWithRetry(url, retries - 1);
  }
}

// GET /external/price
router.get("/price", async (req, res) => {
  try {
    const response = await fetchWithRetry(
      "https://jsonplaceholder.typicode.com/todos/1"
    );

    res.json({
      source: "external-api",
      data: response.data,
    });
  } catch (err) {
    res.status(500).json({ error: "External API failed" });
  }
});

module.exports = router;
