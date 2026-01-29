const router = require("express").Router();

router.post("/", (req, res) => {
  console.log(req.body);
  res.json({ message: "Message received" });
});

module.exports = router;
