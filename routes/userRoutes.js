import express from 'express';
import auth from '../middlewares/authMiddleware.js';
import validateUser from '../middlewares/validateUser.js';
import {
    listUsers,
    showCreate,
    storeUser,
    showEdit,
    update,
    destroy,
    welcome
} from '../controllers/userController.js';

const router = express.Router();

router.get('/welcome', auth, welcome);

router.get('/users', auth, listUsers);
router.get('/users/create', auth, showCreate);
router.post('/users/create', auth, validateUser, storeUser);
router.get('/users/edit/:id', auth, showEdit);
router.post('/users/edit/:id', auth, validateUser, update);
router.get('/users/delete/:id', auth, destroy);

export default router;