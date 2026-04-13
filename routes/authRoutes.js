const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Debugging check to ensure functions are imported
if (!authController.register || !authController.login) {
    console.log("❌ ERROR: authController functions are not loading correctly in authRoutes.js");
}

// Routes for Pakachere Hub Authentication
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;