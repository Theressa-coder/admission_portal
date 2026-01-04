const db = require("../db");

// ---------------- REGISTER USER ----------------
exports.registerUser = (req, res) => {
  const { name, dob, mobile, email } = req.body;

  if (!name || !dob || !mobile || !email) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  const sql = `
    INSERT INTO users (name, dob, mobile, email)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, dob, mobile, email], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    // Auto-generated admission number (primary key)
    res.status(201).json({
      success: true,
      admission_no: result.insertId.toString()
    });
  });
};

// ---------------- LOGIN USING ADMISSION NO + DOB ----------------
exports.loginUser = (req, res) => {
  const { admission_no, dob } = req.body;

  if (!admission_no || !dob) {
    return res.status(400).json({
      success: false,
      message: "Admission number and Date of Birth are required"
    });
  }

  const sql = `
    SELECT id, name, email, mobile
    FROM users
    WHERE id = ? AND dob = ?
  `;

  db.query(sql, [admission_no, dob], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid admission number or Date of Birth"
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      student: results[0]
    });
  });
};
