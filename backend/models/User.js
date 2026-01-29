const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["admin", "editor", "viewer"],
    default: "viewer"
  }
});

module.exports = mongoose.model("User", userSchema);
