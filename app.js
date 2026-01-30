// const express = require('express');
// const bodyParser = require('body-parser');
// const db = require('./db');

// const app = express();

// // Middleware
// app.set('view engine', 'ejs');
// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(express.static('public'));

// // ------------------ READ ------------------
// app.get('/', (req, res) => {
//     const sql = 'SELECT * FROM users';
//     db.query(sql, (err, results) => {
//         if (err) throw err;
//         res.render('index', { users: results });
//     });
// });

// // ------------------ CREATE ------------------
// app.get('/create', (req, res) => {
//     res.render('create');
// });

// app.post('/create', (req, res) => {
//     const { name, email } = req.body;
//     const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
//     db.query(sql, [name, email], (err) => {
//         if (err) throw err;
//         res.redirect('/');
//     });
// });

// // ------------------ UPDATE ------------------
// app.get('/edit/:id', (req, res) => {
//     const sql = 'SELECT * FROM users WHERE id = ?';
//     db.query(sql, [req.params.id], (err, results) => {
//         if (err) throw err;
//         res.render('edit', { user: results[0] });
//     });
// });

// app.post('/edit/:id', (req, res) => {
//     const { name, email } = req.body;
//     const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
//     db.query(sql, [name, email, req.params.id], (err) => {
//         if (err) throw err;
//         res.redirect('/');
//     });
// });

// // ------------------ DELETE ------------------
// app.get('/delete/:id', (req, res) => {
//     const sql = 'DELETE FROM users WHERE id = ?';
//     db.query(sql, [req.params.id], (err) => {
//         if (err) throw err;
//         res.redirect('/');
//     });
// });

// app.listen(3000, () => {
//     console.log('Server running on port 3000');
// });

// const crypto = require('crypto');

// const algorithm = 'aes-256-cbc';
// const key = crypto.randomBytes(32);
// const iv = crypto.randomBytes(16);
// const data = "Sensitive API data";
// // Convert to buffer
// const bufferData = Buffer.from(data, 'utf8');
// // Encrypt
// const cipher = crypto.createCipheriv(algorithm, key, iv);
// let encrypted = cipher.update(bufferData);
// encrypted = Buffer.concat([encrypted, cipher.final()]);

// // Store encrypted data
// const encryptedData = {
//   iv: iv.toString('hex'),
//   content: encrypted.toString('hex')
// };
// console.log(encryptedData);
//............................................................................................
// const express = require('express');
// const bodyParser = require('body-parser');

// const userController = require('./controllers/userController');
// const validateUser = require('./middlewares/validateUser');

// const app = express();

// // App settings
// app.set('view engine', 'ejs');
// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(express.static('public'));

// // Routes
// app.get('/', userController.getUsers);

// app.get('/create', userController.showCreateForm);
// app.post('/create', validateUser, userController.createUser);

// app.get('/edit/:id', userController.showEditForm);
// app.post('/edit/:id', validateUser, userController.updateUser);

// app.get('/delete/:id', userController.deleteUser);

// // Server
// app.listen(3000, () => {
//     console.log('Server running on http://localhost:3000');
// });


import express from 'express';
import session from 'express-session';
import bodyParser from 'body-parser';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));

app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: false
}));

app.use(authRoutes);
app.use(userRoutes);

app.listen(3000, () =>
    console.log('🚀 Server running on http://localhost:3000')
);