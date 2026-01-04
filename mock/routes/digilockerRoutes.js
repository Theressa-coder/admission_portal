const express = require("express");
const router = express.Router();
const controller = require("../controllers/digilockerController");

// Aadhaar
router.post("/aadhaar/validate", controller.validateAadhaar);

// Class 10
router.post("/class10", controller.getClass10);

// Class 12
router.post("/class12", controller.getClass12);

module.exports = router;
