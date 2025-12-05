// controllers/userController.js
// Controller handling user CRUD operations

const userModel = require("../services/userModel");

// Create a new user
exports.createUser = async (req, res) => {
    try {
        const newUser = await userModel.createUser(req.body);

        res.status(201).json(newUser);
    } catch (error) {
        // SQL error returned directly
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all users
exports.getAllUsers = async (_req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all students
exports.getAllStudents = async (_req, res) => {
    try {
        const students = await userModel.getAllStudents();
        res.json(students);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get user by ID
exports.getUserById = async (req, res) => {
    try {
        const user = await userModel.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update user (excluding password)
exports.updateUser = async (req, res) => {
    try {
        const updated = await userModel.updateUser(req.params.id, req.body);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "User not found",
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

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        const result = await userModel.deleteUser(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
