// services/commentModel.js
// Comment CRUD using prepared SQL statements with SQL constants at top

const pool = require("../config/database");

// -------------------------
// SQL CONSTANTS
// -------------------------

const SQL_INSERT_Comment = `
    INSERT INTO t_comment (comment, student_id, professor_id, date_creation)
    VALUES (?, ?, ?, NOW())
`;

const SQL_GET_ALL_COMMENTS = `
    SELECT 
        c.pk_comment,
        c.comment,
        c.student_id,
        c.professor_id,
        c.date_creation,
        p.firstname AS professor_firstname,
        p.lastname  AS professor_lastname,
        s.firstname AS student_firstname,
        s.lastname  AS student_lastname
    FROM t_comment c
    LEFT JOIN t_user p ON p.pk_user = c.professor_id
    LEFT JOIN t_user s ON s.pk_user = c.student_id
`;

const SQL_GET_COMMENTS_BY_STUDENT = `
    SELECT 
        c.pk_comment,
        c.comment,
        c.student_id,
        c.professor_id,
        c.date_creation,
        p.firstname AS professor_firstname,
        p.lastname  AS professor_lastname
    FROM t_comment c
    LEFT JOIN t_user p ON p.pk_user = c.professor_id
    WHERE c.student_id = ?
`;

const SQL_GET_COMMENTS_BY_PROFESSOR = `
    SELECT 
        c.pk_comment,
        c.comment,
        c.student_id,
        c.professor_id,
        c.date_creation,
        p.firstname AS professor_firstname,
        p.lastname  AS professor_lastname
    FROM t_comment c
    LEFT JOIN t_user p ON p.pk_user = c.professor_id
    WHERE c.professor_id = ?
`;

const SQL_UPDATE_Comment = `
    UPDATE t_comment
    SET comment = ?, student_id = ?, professor_id = ?
    WHERE pk_comment = ?
`;

const SQL_DELETE_Comment = `
    DELETE FROM t_comment
    WHERE pk_comment = ?
`;

// -------------------------
// FUNCTIONS
// -------------------------

exports.createComment = async (data) => {
    const { comment, student_id, professor_id } = data;

    const values = [comment, student_id, professor_id];

    const [result] = await pool.query(SQL_INSERT_Comment, values);

    return {
        pk_comment: result.insertId,
        comment,
        student_id,
        professor_id,
    };
};

exports.getAllComments = async () => {
    const [rows] = await pool.query(SQL_GET_ALL_COMMENTS);
    return rows;
};

exports.getCommentsByStudent = async (id) => {
    const [rows] = await pool.query(SQL_GET_COMMENTS_BY_STUDENT, [id]);
    return rows;
};

exports.getCommentsByProfessor = async (id) => {
    const [rows] = await pool.query(SQL_GET_COMMENTS_BY_PROFESSOR, [id]);
    return rows;
};

exports.updateComment = async (id, data) => {
    const { comment, student_id, professor_id } = data;

    const values = [comment, student_id, professor_id, id];

    const [result] = await pool.query(SQL_UPDATE_Comment, values);

    if (result.affectedRows === 0) return null;

    return {
        pk_comment: id,
        comment,
        student_id,
        professor_id,
    };
};

exports.deleteComment = async (id) => {
    const [result] = await pool.query(SQL_DELETE_Comment, [id]);
    return result.affectedRows > 0;
};
