const express = require("express");
const router = express.Router();
const mockController = require("../controllers/mockController");

// Aadhaar validation
router.post("/validate-aadhaar", mockController.validateAadhaar);

// Class 10 result
router.post("/class10", mockController.fetchClass10);

// Class 12 result
router.post("/class12", mockController.fetchClass12);

module.exports = router;
