const router = require("express").Router();
const Blog = require("../models/Blog");

router.get("/", async (req, res) => {
  res.json(await Blog.find());
});

router.post("/", async (req, res) => {
  res.json(await Blog.create(req.body));
});

module.exports = router;
