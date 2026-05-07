// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const { compareImages } = require("../controllers/aiController");

// // Multer storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "./uploads"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });

// const upload = multer({ storage });

// // POST /api/ai/compare
// router.post(
//   "/compare",
//   upload.fields([
//     { name: "userImage", maxCount: 1 },
//     { name: "productImage", maxCount: 1 },
//   ]),
//   compareImages
// );

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const { compareImages } = require("../controllers/aiController");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "./uploads"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });

// const upload = multer({ storage });

// router.post(
//   "/compare",
//   upload.fields([
//     { name: "userImage", maxCount: 1 },
//     { name: "productImage", maxCount: 1 }
//   ]),
//   compareImages
// );

// module.exports = router;

const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const { compareImages } = require("../controllers/aiController");

// ✅ Ensure uploads folder exists
const uploadDir = "./uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ✅ Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// ✅ Route
router.post(
  "/compare",
  upload.fields([
    { name: "userImage", maxCount: 1 },
    { name: "productImage", maxCount: 1 }
  ]),
  compareImages
);

module.exports = router;