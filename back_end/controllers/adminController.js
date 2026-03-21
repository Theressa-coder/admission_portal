const db = require("../db");

/* ============================
      ADMIN LOGIN
============================ */
exports.loginAdmin = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM department_admins WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, rows) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials"
      });
    }

    return res.json({
      success: true,
      message: "Admin login successful",
      department: rows[0].department
    });
  });
};


/* ============================
     GET ALL APPLICATIONS
============================ */
exports.getApplications = (req, res) => {
  const sql = `
    SELECT id as admission_no, name, email, status, allotted_course, preference_course1, preference_course2, marks
    FROM users
    ORDER BY id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    res.json({
      success: true,
      data: results
    });
  });
};

/* ============================
    GET CSE APPLICATIONS
============================ */
exports.getCseApplications = (req, res) => {
  const sql = `
    SELECT id as admission_no, name, email, status, allotted_course, preference_course1, preference_course2, marks 
    FROM users 
    WHERE preference_course1 = 'CSE' OR preference_course2 = 'CSE'
    ORDER BY id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, data: results });
  });
};

/* ============================
    GET ECE APPLICATIONS
============================ */
exports.getEceApplications = (req, res) => {
  const sql = `
    SELECT id as admission_no, name, email, status, allotted_course, preference_course1, preference_course2, marks 
    FROM users 
    WHERE preference_course1 = 'ECE' OR preference_course2 = 'ECE'
    ORDER BY id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, data: results });
  });
};

/* ============================
    GET CSE RANK LIST
============================ */
exports.getCseRankList = (req, res) => {
  const sql = `
    SELECT id as admission_no, name, email, status, allotted_course, preference_course1, preference_course2, marks 
    FROM users 
    WHERE (preference_course1 = 'CSE' OR preference_course2 = 'CSE')
      AND marks IS NOT NULL
      AND (allotted_course IS NULL OR allotted_course = 'CSE')
    ORDER BY CAST(marks AS DECIMAL(5,2)) DESC
    LIMIT 60
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, data: results });
  });
};

/* ============================
    GET ECE RANK LIST
============================ */
exports.getEceRankList = (req, res) => {
  const sql = `
    SELECT id as admission_no, name, email, status, allotted_course, preference_course1, preference_course2, marks 
    FROM users 
    WHERE (preference_course1 = 'ECE' OR preference_course2 = 'ECE')
      AND marks IS NOT NULL
      AND (allotted_course IS NULL OR allotted_course = 'ECE')
    ORDER BY CAST(marks AS DECIMAL(5,2)) DESC
    LIMIT 60
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, data: results });
  });
};


/* ============================
       APPROVE STUDENT
============================ */
exports.approveStudent = (req, res) => {
  const { admission_no, course } = req.body;

  if (!admission_no || !course) {
    return res.json({
      success: false,
      message: "Admission number and course required"
    });
  }

  const sql = `
    UPDATE users
    SET status = 'APPROVED', allotted_course = ?
    WHERE id = ?
  `;

  db.query(sql, [course, admission_no], err => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    res.json({
      success: true,
      message: "Student approved successfully"
    });
  });
};


/* ============================
        REJECT STUDENT
============================ */
exports.rejectStudent = (req, res) => {
  const { admission_no } = req.body;

  if (!admission_no) {
    return res.json({
      success: false,
      message: "Admission number is required"
    });
  }

  const sql = `
    UPDATE users
    SET status = 'REJECTED'
    WHERE id = ?
  `;

  db.query(sql, [admission_no], err => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err
      });
    }

    res.json({
      success: true,
      message: "Student rejected successfully"
    });
  });
};

/* ============================
   GET USER DOCUMENTS
============================ */
exports.getUserDocuments = (req, res) => {
  const { admission_no } = req.params;
  
  const sql = `SELECT * FROM documents WHERE user_id = ? ORDER BY id DESC`;
  db.query(sql, [admission_no], (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, data: results });
  });
};

/* ============================
   VERIFY / UPDATE DOCUMENT
============================ */
exports.verifyDocument = (req, res) => {
  const { doc_id, status } = req.body; // status = 'APPROVED' or 'REJECTED'
  
  const sql = `UPDATE documents SET verification_status = ? WHERE id = ?`;
  db.query(sql, [status, doc_id], (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json({ success: true, message: "Document status updated", data: results });
  });
};
