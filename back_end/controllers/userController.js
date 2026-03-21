const db = require("../db");

/* ============================================
   REGISTER USER
============================================ */
exports.registerUser = (req, res) => {
  const { name, dob, mobile, email } = req.body;

  if (!name || !dob || !mobile || !email) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  const sql = `
      INSERT INTO users (name, dob, mobile, email, status)
      VALUES (?, ?, ?, ?, 'PENDING')
  `;

  db.query(sql, [name, dob, mobile, email], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    // Auto ID = admission_no
    return res.status(201).json({
      success: true,
      admission_no: result.insertId.toString()
    });
  });
};


/* ============================================
   LOGIN USER USING ADMISSION NO + DOB
============================================ */
exports.loginUser = (req, res) => {
  const { admission_no, dob } = req.body;

  if (!admission_no || !dob) {
    return res.status(400).json({
      success: false,
      message: "Admission number and Date of Birth are required"
    });
  }

  const sql = `
      SELECT id, name, dob, mobile, email, status, marks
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

    const user = results[0];

    return res.json({
      success: true,
      message: "Login successful",
      admission_no: user.id,
      name: user.name,
      dob: user.dob,
      email: user.email,
      mobile: user.mobile,
      status: user.status,
      completedRegistration: user.marks !== null
    });
  });
};

/* ============================================
   GET STUDENT OFFERS (Check if in Top 60 Rank Lists)
============================================ */
exports.getMyOffers = (req, res) => {
  const { id } = req.params;
  
  const queryCse = `
    SELECT id FROM users 
    WHERE (preference_course1 = 'CSE' OR preference_course2 = 'CSE') 
      AND marks IS NOT NULL AND (allotted_course IS NULL OR allotted_course = 'CSE')
    ORDER BY CAST(marks AS DECIMAL(5,2)) DESC LIMIT 60
  `;
  
  const queryEce = `
    SELECT id FROM users 
    WHERE (preference_course1 = 'ECE' OR preference_course2 = 'ECE') 
      AND marks IS NOT NULL AND (allotted_course IS NULL OR allotted_course = 'ECE')
    ORDER BY CAST(marks AS DECIMAL(5,2)) DESC LIMIT 60
  `;

  db.query(queryCse, (err1, cseResults) => {
    if (err1) return res.status(500).json({ success: false });
    
    db.query(queryEce, (err2, eceResults) => {
      if (err2) return res.status(500).json({ success: false });
      
      const inCse = cseResults.some(r => r.id == id);
      const inEce = eceResults.some(r => r.id == id);
      
      res.json({ success: true, offers: { 'CSE': inCse, 'ECE': inEce } });
    });
  });
};

/* ============================================
   CONFIRM SEAT
============================================ */
exports.confirmSeat = (req, res) => {
  const { id, course } = req.body;
  if (!id || !course) return res.json({ success: false, message: "Missing data" });

  const sql = `UPDATE users SET allotted_course = ?, status = 'ADMITTED' WHERE id = ?`;
  db.query(sql, [course, id], (err, results) => {
    if (err) return res.status(500).json({ success: false });
    res.json({ success: true, message: `Successfully admitted to ${course}!` });
  });
};
