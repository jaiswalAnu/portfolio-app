const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/auth.routes");
const app = express();
app.use(cors({
  origin: "http://localhost:5173",
}));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/projects", require("./routes/project.routes"));
app.use("/api/blogs", require("./routes/blog.routes"));
app.use("/api/contact", require("./routes/contact.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/auth", authRoutes);
app.listen(process.env.PORT, () =>
  console.log(`Backend running on ${process.env.PORT}`)
);
