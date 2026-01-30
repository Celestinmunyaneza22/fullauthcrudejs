// const mysql = require('mysql2');

// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: '',
//     database: 'crud_app'
// });

// db.connect((err) => {
//     if (err) throw err;
//     console.log('MySQL Connected...');
// });

// module.exports = db;

import mysql from 'mysql2/promise';

const db = await mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud_app'
});

export default db;