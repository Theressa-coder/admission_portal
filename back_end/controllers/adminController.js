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
    SELECT admission_no, name, status, allotted_course
    FROM users
    ORDER BY admission_no DESC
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
    WHERE admission_no = ?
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
    WHERE admission_no = ?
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
