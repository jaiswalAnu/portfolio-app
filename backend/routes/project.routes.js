// // const router = require("express").Router();
// // const Project = require("../models/Project");
// // const auth = require("../middleware/auth.middleware");

// // router.get("/", async (_, res) => {
// //   res.json(await Project.find());
// // });

// // router.post("/", auth, async (req, res) => {
// //   res.json(await Project.create(req.body));
// // });

// // router.delete("/:id", auth, async (req, res) => {
// //   await Project.findByIdAndDelete(req.params.id);
// //   res.send("Deleted");
// // });
// // router.put("/:id", auth, async (req, res) => {
// //   res.json(
// //     await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
// //   );
// // });


// // module.exports = router;
// const router = require("express").Router();
// const Project = require("../models/Project");
// const auth = require("../middleware/auth.middleware");
// const upload = require("../middleware/upload");
// const cloudinary = require("../cloudinary.config");

// router.post("/", auth, upload.single("image"), async (req, res) => {
//   const result = await cloudinary.uploader.upload(req.file.path);

//   const project = await Project.create({
//     title: req.body.title,
//     description: req.body.description,
//     image: result.secure_url
//   });

//   res.json(project);
// });

// router.get("/", async (_, res) => {
//   res.json(await Project.find());
// });

// module.exports = router;
const router = require("express").Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Public (viewer)
router.get("/", async (_, res) => {
  res.json(await Project.find());
});

// Admin + Editor
router.post("/", auth, role("admin", "editor"), async (req, res) => {
  res.json(await Project.create(req.body));
});

// Admin + Editor
router.put("/:id", auth, role("admin", "editor"), async (req, res) => {
  res.json(
    await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
});

// Admin only
router.delete("/:id", auth, role("admin"), async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});
// const router = express.Router();

// router.get("/", getProjects);
// router.post("/", adminAuth, addProject);


module.exports = router;
