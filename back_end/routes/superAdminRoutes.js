const express = require("express");
const router = express.Router();
const superAdmin = require("../controllers/superAdminController");

// SUPER ADMIN LOGIN
router.post("/login", superAdmin.login);

// CREATE DEPARTMENT ADMIN
router.post("/create-admin", superAdmin.createDepartmentAdmin);

// GET ALL DEPARTMENT ADMINS
router.get("/admins", superAdmin.getAllAdmins);

// GET ALL STUDENTS
router.get("/students", superAdmin.getAllStudents);

// APPROVE STUDENT
router.post("/approve", superAdmin.approveStudent);

// REJECT STUDENT
router.post("/reject", superAdmin.rejectStudent);

module.exports = router;
