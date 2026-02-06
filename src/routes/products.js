const express = require("express");
const router = express.Router();
const db = require("../db");
const redis = require("../redis");

router.get("/", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const cursor = parseInt(req.query.cursor) || 0;

    // NEW params
    const search = req.query.search || "";
    const category = req.query.category || null;
    const sort = req.query.sort || "id";        // id | price | name
    const order = req.query.order === "DESC" ? "DESC" : "ASC";

    // cache key includes all query params
    const cacheKey = `products:${cursor}:${limit}:${search}:${category}:${sort}:${order}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return res.json(JSON.parse(cached));
    }

    // build dynamic query
    let query = `
      SELECT * FROM products
      WHERE id > ?
    `;
    const params = [cursor];

    if (search) {
      query += " AND name LIKE ? ";
      params.push(`%${search}%`);
    }

    if (category) {
      query += " AND category = ? ";
      params.push(category);
    }

    query += ` ORDER BY ${sort} ${order} LIMIT ? `;
    params.push(limit);

    const [rows] = await db.query(query, params);

    const nextCursor = rows.length ? rows[rows.length - 1].id : null;

    const response = {
      data: rows,
      nextCursor,
    };

    // cache for 60 seconds
    await redis.setEx(cacheKey, 60, JSON.stringify(response));

    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

module.exports = router;
