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

        // Update last connection timestamp
        try {
            await authModel.updateLastConnection(user.pk_user);
            user.last_connection = new Date();
        } catch (updateErr) {
            console.error("Failed to update last_connection", updateErr);
            // Continue login even if update fails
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
