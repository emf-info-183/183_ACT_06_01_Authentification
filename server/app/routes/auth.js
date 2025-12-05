// routes/auth.js
// Routes for user authentication

const express = require("express");
const router = express.Router();

// Import controller
const authController = require("../controllers/authController");

// Authenticate a user
router.post("/login", authController.login);

module.exports = router;
