const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,   // 👈 Cloudinary URL
  github: String,
  live: String
});

module.exports = mongoose.model("Project", projectSchema);
