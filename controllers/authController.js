import bcrypt from 'bcryptjs';
import { createUser, findByEmail } from '../models/userModel.js';

export const showRegister = (req, res) => {
    res.render('auth/register');
};

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    const user = await findByEmail(email);
    if (user) {
        return res.status(400).send('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await createUser({ name, email, password: hashedPassword });

    res.redirect('/login');
};

export const showLogin = (req, res) => {
    res.render('auth/login');
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await findByEmail(email);
    if (!user) {
        return res.status(401).send('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).send('Invalid credentials');
    }

    req.session.userId = user.id;
    res.redirect('/welcome');
};

export const logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};