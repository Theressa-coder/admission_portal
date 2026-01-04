const db = require("../db");

// ---------------- Aadhaar Validation ----------------
exports.validateAadhaar = (req, res) => {
  const { aadhaar_no } = req.body;

  const sql = "SELECT * FROM aadhaar WHERE aadhaar_id = ?";

  db.query(sql, [aadhaar_no], (err, results) => {
    if (err) return res.status(500).json({ valid: false });

    if (results.length > 0) {
      res.json({
        valid: true,
        details: results[0]
      });
    } else {
      res.json({ valid: false });
    }
  });
};

// ---------------- Class 10 Result ----------------
exports.getClass10 = (req, res) => {
  const { reg_no } = req.body;

  const sql = "SELECT * FROM class_10 WHERE reg_no = ?";

  db.query(sql, [reg_no], (err, results) => {
    if (err) return res.status(500).json({ success: false });

    if (results.length > 0) {
      res.json({
        success: true,
        result: results[0]
      });
    } else {
      res.json({ success: false });
    }
  });
};

// ---------------- Class 12 Result ----------------
exports.getClass12 = (req, res) => {
  const { reg_no } = req.body;

  const sql = "SELECT * FROM class_12 WHERE reg_no = ?";

  db.query(sql, [reg_no], (err, results) => {
    if (err) return res.status(500).json({ success: false });

    if (results.length > 0) {
      res.json({
        success: true,
        result: results[0]
      });
    } else {
      res.json({ success: false });
    }
  });
};
