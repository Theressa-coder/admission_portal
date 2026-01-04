const axios = require("axios");

// DigiLocker mock base URL (PORT 3001)
const DIGILOCKER_BASE_URL = "http://localhost:3001/api/digilocker";

// ---------------- Aadhaar Validation ----------------
exports.validateAadhaar = async (req, res) => {
  const { aadhaar_no } = req.body;

  if (!aadhaar_no) {
    return res.json({ valid: false });
  }

  try {
    // Call DigiLocker mock API
    const response = await axios.post(
      `${DIGILOCKER_BASE_URL}/aadhaar/validate`,
      { aadhaar_no }
    );

    // Parse response & return SAME structure
    if (response.data.valid) {
      return res.json({ valid: true });
    } else {
      return res.json({ valid: false });
    }

  } catch (error) {
    console.error("Aadhaar validation error:", error.message);
    return res.json({ valid: false });
  }
};

// ---------------- Class 10 Result Fetch ----------------
exports.fetchClass10 = async (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.json({ success: false });
  }

  try {
    // Call DigiLocker mock API
    const response = await axios.post(
      `${DIGILOCKER_BASE_URL}/class10`,
      { reg_no }
    );

    // Parse response & return SAME structure
    if (response.data.success) {
      return res.json({
        success: true,
        percentage: response.data.result.average + "%"
      });
    } else {
      return res.json({ success: false });
    }

  } catch (error) {
    console.error("Class 10 fetch error:", error.message);
    return res.json({ success: false });
  }
};

// ---------------- Class 12 Result Fetch ----------------
exports.fetchClass12 = async (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.json({ success: false });
  }

  try {
    // Call DigiLocker mock API
    const response = await axios.post(
      `${DIGILOCKER_BASE_URL}/class12`,
      { reg_no }
    );

    // Parse response & return SAME structure
    if (response.data.success) {
      return res.json({
        success: true,
        percentage: response.data.result.average + "%"
      });
    } else {
      return res.json({ success: false });
    }

  } catch (error) {
    console.error("Class 12 fetch error:", error.message);
    return res.json({ success: false });
  }
};
