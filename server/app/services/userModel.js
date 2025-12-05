// services/userModel.js
// User CRUD using prepared SQL statements with SQL constants at top

const pool = require("../config/database");

// -------------------------
// SQL CONSTANTS
// -------------------------

const SQL_INSERT_USER = `
    INSERT INTO t_user (email, lastname, firstname, password, last_connection, role)
    VALUES (?, ?, ?, ?, ?, ?)
`;

const SQL_GET_ALL_USERS = `
    SELECT pk_user, email, lastname, firstname, role, last_connection
    FROM t_user
`;

const SQL_GET_ALL_STUDENTS = `
    SELECT pk_user, email, lastname, firstname, role, last_connection
    FROM t_user
    WHERE role = 'student'
`;

const SQL_GET_USER_BY_ID = `
    SELECT pk_user, email, name, firstname, role, last_connection
    FROM t_user
    WHERE pk_user = ?
`;

const SQL_UPDATE_USER = `
    UPDATE t_user
    SET email = ?, lastname = ?, firstname = ?, role = ?, last_connection = ?
    WHERE pk_user = ?
`;

const SQL_DELETE_USER = `
    DELETE FROM t_user
    WHERE pk_user = ?
`;

// -------------------------
// FUNCTIONS
// -------------------------

exports.createUser = async (data) => {
    const { email, lastname, firstname, password, last_connection, role } = data;

    const values = [email, lastname, firstname, password, last_connection || null, role];

    const [result] = await pool.query(SQL_INSERT_USER, values);

    return {
        pk_user: result.insertId,
        email,
        lastname,
        firstname,
        role,
    };
};

exports.getAllUsers = async () => {
    const [rows] = await pool.query(SQL_GET_ALL_USERS);
    return rows;
};

exports.getAllStudents = async () => {
    const [rows] = await pool.query(SQL_GET_ALL_STUDENTS);
    return rows;
};

exports.getUserById = async (id) => {
    const [rows] = await pool.query(SQL_GET_USER_BY_ID, [id]);
    return rows.length === 0 ? null : rows[0];
};

exports.updateUser = async (id, data) => {
    const { email, lastname, firstname, role, last_connection } = data;

    const values = [email, lastname, firstname, role, last_connection || null, id];

    const [result] = await pool.query(SQL_UPDATE_USER, values);

    if (result.affectedRows === 0) return null;

    return {
        pk_user: id,
        email,
        lastname,
        firstname,
        role,
    };
};

exports.deleteUser = async (id) => {
    const [result] = await pool.query(SQL_DELETE_USER, [id]);
    return result.affectedRows > 0;
};
