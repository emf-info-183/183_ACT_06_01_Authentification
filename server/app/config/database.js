// database.js
// MySQL connection pool using mysql2/promise

const mysql = require("mysql2/promise");

// Create the connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "dbEcole",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Export the pool for use in models
module.exports = pool;
