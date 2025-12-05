// server.js (CommonJS version)

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

// Import database pool
const pool = require("./app/config/database");

// Import routes
const authRoutes = require("./app/routes/auth");
const userRoutes = require("./app/routes/users");
const commentRoutes = require("./app/routes/comments");

const app = express();
const port = process.env.PORT || 3000;

// -----------------------
// Enable CORS
// -----------------------
app.use(
    cors({
        origin: "*", // autorise toutes les origines (dev)
        methods: "GET,POST,PUT,DELETE",
        allowedHeaders: "Content-Type, Authorization",
    })
);

// Middleware to parse JSON
app.use(express.json());

// Health endpoint
app.get("/api/health", async (_req, res) => {
    try {
        const [rows] = await pool.query("SELECT 1 AS ok");

        res.json({
            success: true,
            message: "API is running",
            data: { db: rows[0].ok === 1 },
        });
    } catch (e) {
        res.status(500).json({
            success: false,
            message: e.message,
        });
    }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
