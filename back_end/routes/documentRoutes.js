const express = require("express");
const router = express.Router();
const multer = require("multer");
const documentController = require("../controllers/documentController");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/certificates");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Upload route
router.post(
  "/upload",
  upload.single("document"),
  documentController.uploadDocument
);

module.exports = router;
