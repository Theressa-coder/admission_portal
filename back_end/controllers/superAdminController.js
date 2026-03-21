const db = require("../db");

/* =====================================================
   SUPER ADMIN LOGIN
===================================================== */
exports.login = (req, res) => {
  const { username, password } = req.body;

  const sql = `SELECT * FROM super_admin WHERE username=? AND password=?`;

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.log("LOGIN SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    res.json({
      success: true,
      message: "Super Admin Login Successful"
    });
  });
};

/* =====================================================
   CREATE A DEPARTMENT ADMIN
===================================================== */
exports.createDepartmentAdmin = (req, res) => {
  const { dept_name, username, password } = req.body;

  const sql = `
      INSERT INTO department_admins (dept_name, username, password)
      VALUES (?, ?, ?)
  `;

  db.query(sql, [dept_name, username, password], (err) => {
    if (err) {
      console.log("CREATE ADMIN SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    res.json({
      success: true,
      message: "Department Admin Created Successfully"
    });
  });
};

/* =====================================================
   GET ALL DEPARTMENT ADMINS
===================================================== */
exports.getAllAdmins = (req, res) => {
  const sql = `SELECT id, dept_name, username, active FROM department_admins`;

  db.query(sql, (err, result) => {
    if (err) {
      console.log("GET ADMINS SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    res.json({
      success: true,
      data: result
    });
  });
};

/* =====================================================
   GET ALL STUDENTS (Users Table)
===================================================== */
exports.getAllStudents = (req, res) => {
  const sql = `
    SELECT 
      id AS admission_no,
      name,
      email,
      dob,
      status,
      allotted_course
    FROM users
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log("GET STUDENTS SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    res.json({
      success: true,
      data: result
    });
  });
};

/* =====================================================
   APPROVE STUDENT
===================================================== */
exports.approveStudent = (req, res) => {
  const { admission_no, course } = req.body;

  const sql = `
    UPDATE users
    SET status='APPROVED', allotted_course=?
    WHERE id=?
  `;

  db.query(sql, [course, admission_no], (err) => {
    if (err) {
      console.log("APPROVE SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    res.json({
      success: true,
      message: "Student Approved Successfully"
    });
  });
};

/* =====================================================
   REJECT STUDENT
===================================================== */
exports.rejectStudent = (req, res) => {
  const { admission_no } = req.body;

  const sql = `
    UPDATE users
    SET status='REJECTED'
    WHERE id=?
  `;

  db.query(sql, [admission_no], (err) => {
    if (err) {
      console.log("REJECT SQL ERROR:", err);
      return res.json({ success: false, message: "DB Error" });
    }

    res.json({
      success: true,
      message: "Student Rejected Successfully"
    });
  });
};
