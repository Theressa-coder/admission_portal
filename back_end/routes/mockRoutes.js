const express = require("express");
const router = express.Router();
const mock = require("../controllers/mockController");

// Aadhaar validation
router.post("/validate-aadhaar", mock.validateAadhaar);

// Aadhaar name verification
router.post("/verify-aadhaar-name", mock.verifyAadhaarName);

// Class 10
router.post("/class10", mock.fetchClass10);

// Class 12
router.post("/class12", mock.fetchClass12);

module.exports = router;
