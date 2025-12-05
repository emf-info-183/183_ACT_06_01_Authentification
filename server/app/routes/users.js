// routes/users.js
// Routes for user management (CRUD)

const express = require("express");
const router = express.Router();

// Import controller
const userController = require("../controllers/userController");

// Create a new user
router.post("/", userController.createUser);

// Get all users
router.get("/", userController.getAllUsers);

// Get all students
router.get("/students", userController.getAllStudents);

// Get a single user by ID
router.get("/:id", userController.getUserById);

// Update a user (without password)
router.put("/:id", userController.updateUser);

// Delete a user
router.delete("/:id", userController.deleteUser);

module.exports = router;
