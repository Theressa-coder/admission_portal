const digilockerDB = require("../db_digilocker");

/* -------------------- VALIDATE AADHAAR NUMBER -------------------- */
exports.validateAadhaar = (req, res) => {
  const { aadhaar_id } = req.body;

  if (!aadhaar_id) {
    return res.status(400).json({
      success: false,
      message: "Aadhaar ID is required"
    });
  }

  const sql = "SELECT * FROM aadhaar WHERE aadhaar_id = ?";
  digilockerDB.query(sql, [aadhaar_id], (err, result) => {
    if (err) {
      console.error("Aadhaar SQL Error:", err);
      return res.status(500).json({ success: false, message: "DB Error" });
    }

    if (result.length === 0) {
      return res.json({
        success: false,
        valid: false,
        message: "Invalid Aadhaar Number"
      });
    }

    return res.json({
      success: true,
      valid: true,
      data: result[0]
    });
  });
};

/* -------------------- VERIFY AADHAAR NAME MATCH -------------------- */
exports.verifyAadhaarName = (req, res) => {
  const { aadhaar_id, name } = req.body;

  if (!aadhaar_id || !name) {
    return res.status(400).json({
      success: false,
      message: "Aadhaar ID and Name are required"
    });
  }

  const sql = "SELECT name FROM aadhaar WHERE aadhaar_id = ?";
  digilockerDB.query(sql, [aadhaar_id], (err, result) => {
    if (err) {
      console.error("Aadhaar Name SQL Error:", err);
      return res.status(500).json({ success: false, message: "DB Error" });
    }

    if (result.length === 0) {
      return res.json({
        success: false,
        match: false,
        message: "Aadhaar number not found"
      });
    }

    const dbName = result[0].name.trim().toLowerCase();
    const enteredName = name.trim().toLowerCase();

    if (dbName === enteredName) {
      return res.json({
        success: true,
        match: true,
        message: "Aadhaar name matches"
      });
    } else {
      return res.json({
        success: false,
        match: false,
        message: "Aadhaar name does NOT match"
      });
    }
  });
};

/* -------------------- CLASS 10 FETCH -------------------- */
exports.fetchClass10 = (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.status(400).json({
      success: false,
      message: "Class 10 register number is required"
    });
  }

  const sql = "SELECT average FROM class_10 WHERE reg_no = ?";
  digilockerDB.query(sql, [reg_no], (err, result) => {
    if (err) {
      console.error("Class 10 SQL Error:", err);
      return res.status(500).json({ success: false, message: "DB Error" });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: "Class 10 record not found" });
    }

    res.json({
      success: true,
      percentage: result[0].average
    });
  });
};

/* -------------------- CLASS 12 FETCH -------------------- */
exports.fetchClass12 = (req, res) => {
  const { reg_no } = req.body;

  if (!reg_no) {
    return res.status(400).json({
      success: false,
      message: "Class 12 register number is required"
    });
  }

  const sql = "SELECT average FROM class_12 WHERE reg_no = ?";
  digilockerDB.query(sql, [reg_no], (err, result) => {
    if (err) {
      console.error("Class 12 SQL Error:", err);
      return res.status(500).json({ success: false, message: "DB Error" });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: "Class 12 record not found" });
    }

    res.json({
      success: true,
      percentage: result[0].average
    });
  });
};
