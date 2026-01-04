// controllers/mockController.js

// Aadhaar validation (mock)
exports.validateAadhaar = (req, res) => {
  const { aadhaar_no } = req.body;

  if (!aadhaar_no) {
    return res.json({ valid: false });
  }

  // Mock rule: 12 digits = valid
  if (aadhaar_no.length === 12) {
    res.json({ valid: true });
  } else {
    res.json({ valid: false });
  }
};

// Class 10 result fetch (mock)
exports.fetchClass10 = (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.json({ success: false });
  }

  // Mock data
  res.json({
    success: true,
    percentage: "78%"
  });
};

// Class 12 result fetch (mock)
exports.fetchClass12 = (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.json({ success: false });
  }

  res.json({
    success: true,
    percentage: "82%"
  });
};
