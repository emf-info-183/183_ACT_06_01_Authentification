// routes/comments.js
// Routes for comment management (CRUD)

const express = require("express");
const router = express.Router();

// Import controller
const commentController = require("../controllers/commentController");

// Create a comment
router.post("/", commentController.createComment);

// Get all comments
router.get("/", commentController.getAllComments);

// Get all comments for a specific student
router.get("/student/:id", commentController.getCommentsByStudent);

// Get all comments for a specific professor
router.get("/professor/:id", commentController.getCommentsByProfessor);

// Update a comment
router.put("/:id", commentController.updateComment);

// Delete a comment
router.delete("/:id", commentController.deleteComment);

module.exports = router;
