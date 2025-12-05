// controllers/commentController.js
// Controller handling comment CRUD operations

const commentModel = require("../services/commentModel");

// Create a comment
exports.createComment = async (req, res) => {
    try {
        const comment = await commentModel.createComment(req.body);

        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all comments
exports.getAllComments = async (_req, res) => {
    try {
        const comments = await commentModel.getAllComments();

        res.json(comments);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get comments for a specific student
exports.getCommentsByStudent = async (req, res) => {
    try {
        const comments = await commentModel.getCommentsByStudent(req.params.id);

        res.json(comments);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get comments for a specific professor
exports.getCommentsByProfessor = async (req, res) => {
    try {
        const comments = await commentModel.getCommentsByProfessor(req.params.id);

        res.json(comments);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update a comment
exports.updateComment = async (req, res) => {
    try {
        const updated = await commentModel.updateComment(req.params.id, req.body);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Comment not found",
            });
        }

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete a comment
exports.deleteComment = async (req, res) => {
    try {
        const deleted = await commentModel.deleteComment(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Comment not found",
            });
        }

        res.json({
            success: true,
            message: "Comment deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
