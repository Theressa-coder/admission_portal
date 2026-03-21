const express = require("express");
const router = express.Router();
const db = require("../db");
const userController = require("../controllers/userController");

// ---------------- REGISTER ----------------
router.post("/register", userController.registerUser);

// ---------------- LOGIN ----------------
router.post("/login", userController.loginUser);

router.get("/offers/:id", userController.getMyOffers);
router.post("/confirm-seat", userController.confirmSeat);

// ---------------- COMPLETE REGISTRATION ----------------
router.post("/complete-registration", (req, res) => {

    const { userId, preference_course1, preference_course2, marks } = req.body;

    const sql = `
        UPDATE users 
        SET 
            preference_course1 = ?, 
            preference_course2 = ?, 
            marks = ?
        WHERE id = ?
    `;

    db.query(sql, [preference_course1, preference_course2, marks, userId], (err, result) => {
        if (err) {
            console.error(err);
            return res.json({ success: false });
        }

        res.json({ success: true });
    });
});

module.exports = router;