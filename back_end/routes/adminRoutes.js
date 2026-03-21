const express = require("express");
const router = express.Router();
const db = require("../db");
const userController = require("../controllers/userController");

// ---------------- REGISTER ----------------
router.post("/register", userController.registerUser);

// ---------------- LOGIN ----------------
router.post("/login", userController.loginUser);

// ---------------- GET ADMIN APPLICATIONS ----------------
const adminController = require("../controllers/adminController");
router.get("/applications", adminController.getApplications);
router.get("/cse-applications", adminController.getCseApplications);
router.get("/ece-applications", adminController.getEceApplications);
router.get("/cse-ranklist", adminController.getCseRankList);
router.get("/ece-ranklist", adminController.getEceRankList);
router.post("/approve-student", adminController.approveStudent);
router.post("/reject-student", adminController.rejectStudent);
router.get("/documents/:admission_no", adminController.getUserDocuments);
router.post("/verify-document", adminController.verifyDocument);

// ---------------- COMPLETE REGISTRATION ----------------
router.post("/complete-registration", (req, res) => {

    const { id, preference_course1, preference_course2, marks } = req.body;

    const sql = `
        UPDATE users 
        SET 
            preference_course1 = ?, 
            preference_course2 = ?, 
            marks = ?
        WHERE id = ?
    `;

    db.query(sql, [preference_course1, preference_course2, marks, id], (err) => {
        if (err) {
            console.error(err);
            return res.json({ success: false });
        }

        res.json({ success: true });
    });
});

module.exports = router;