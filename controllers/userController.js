// const User = require('../models/userModel');

// // READ
// exports.getUsers = (req, res) => {
//     User.getAllUsers((err, users) => {
//         if (err) {
//             return res.status(500).send('Database error');
//         }
//         res.status(200).render('index', { users });
//     });
// };

// // CREATE (form)
// exports.showCreateForm = (req, res) => {
//     res.status(200).render('create');
// };

// // CREATE (save)
// exports.createUser = (req, res) => {
//     User.createUser(req.body, (err) => {
//         if (err) {
//             return res.status(500).send('Failed to create user');
//         }
//         res.status(201).redirect('/');
//     });
// };

// // UPDATE (form)
// exports.showEditForm = (req, res) => {
//     User.getUserById(req.params.id, (err, results) => {
//         if (err || results.length === 0) {
//             return res.status(404).send('User not found');
//         }
//         res.status(200).render('edit', { user: results[0] });
//     });
// };

// // UPDATE (save)
// exports.updateUser = (req, res) => {
//     User.updateUser(req.params.id, req.body, (err) => {
//         if (err) {
//             return res.status(500).send('Update failed');
//         }
//         res.status(200).redirect('/');
//     });
// };

// // DELETE
// exports.deleteUser = (req, res) => {
//     User.deleteUser(req.params.id, (err) => {
//         if (err) {
//             return res.status(500).send('Delete failed');
//         }
//         res.status(204).redirect('/');
//     });
// };



import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from '../models/userModel.js';

export const listUsers = async (req, res) => {
    const users = await getAllUsers();
    res.render('users/index', { users });
};

export const showCreate = (req, res) => {
    res.render('users/create');
};

export const storeUser = async (req, res) => {
    await createUser(req.body);
    res.redirect('/users');
};

export const showEdit = async (req, res) => {
    const user = await getUserById(req.params.id);
    if (!user) return res.status(404).send('User not found');

    res.render('users/edit', { user });
};

export const update = async (req, res) => {
    await updateUser(req.params.id, req.body);
    res.redirect('/users');
};

export const destroy = async (req, res) => {
    await deleteUser(req.params.id);
    res.redirect('/users');
};

export const welcome = (req, res) => {
    res.render('welcome');
};