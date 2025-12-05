// controllers/authController.js
// Controller handling user authentication logic

const authModel = require("../services/authModel");

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Ask the model to validate credentials
        const user = await authModel.checkCredentials(email, password);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Successful login
        res.json(user);
    } catch (error) {
        // SQL error returned directly (Option A)
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
