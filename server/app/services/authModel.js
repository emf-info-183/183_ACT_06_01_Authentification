// services/authModel.js
// Authentication queries using prepared SQL statements with SQL constants

const pool = require("../config/database");

// -------------------------
// SQL CONSTANTS
// -------------------------

const SQL_CHECK_CREDENTIALS = `
    SELECT pk_user, email, lastname, firstname, role
    FROM t_user
    WHERE email = ? AND password = ?
`;

// -------------------------
// FUNCTIONS
// -------------------------

// Check if email + password match a user
exports.checkCredentials = async (email, password) => {
    const values = [email, password];

    const [rows] = await pool.query(SQL_CHECK_CREDENTIALS, values);

    // No user found → return null
    return rows.length === 0 ? null : rows[0];
};
