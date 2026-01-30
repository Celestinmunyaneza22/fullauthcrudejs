// const db = require('../db');

// exports.getAllUsers = (callback) => {
//     const sql = 'SELECT * FROM users';
//     db.query(sql, callback);
// };

// exports.getUserById = (id, callback) => {
//     const sql = 'SELECT * FROM users WHERE id = ?';
//     db.query(sql, [id], callback);
// };

// exports.createUser = (user, callback) => {
//     const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
//     db.query(sql, [user.name, user.email], callback);
// };

// exports.updateUser = (id, user, callback) => {
//     const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
//     db.query(sql, [user.name, user.email, id], callback);
// };

// exports.deleteUser = (id, callback) => {
//     const sql = 'DELETE FROM users WHERE id = ?';
//     db.query(sql, [id], callback);
// };

import db from '../db.js';

export const getAllUsers = async () => {
    const [rows] = await db.query('SELECT * FROM users');
    return rows;
};

export const getUserById = async (id) => {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
};

export const createUser = async ({ name, email, password }) => {
    await db.query(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, password]
    );
};

export const updateUser = async (id, { name, email }) => {
    await db.query(
        'UPDATE users SET name = ?, email = ? WHERE id = ?',
        [name, email, id]
    );
};

export const deleteUser = async (id) => {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
};

export const findByEmail = async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};