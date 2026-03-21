const express = require("express");
const router = express.Router();
const multer = require("multer");
const documentController = require("../controllers/documentController");
const fs = require("fs");
const path = require("path");

const uploadDir = path.join(__dirname, "../uploads/certificates");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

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

router.post("/upload-digilocker", documentController.uploadDigilockerDocument);

module.exports = router;
