const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuid } = require('uuid');
const db = require('./db');

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'oshbolsin_secret';

/* ─── Token tekshiruvchi middleware ─── */
function auth(req, res, next) {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ error: 'Token kerak' });

    const token = header.split(' ')[1];
    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Token yaroqsiz yoki muddati o\'tgan' });
    }
}

/* ─── POST /api/auth/register ─── */
router.post('/register', async (req, res) => {
    const { name, email, password, age, weight, height, gender, goal, activity } = req.body;

    if (!name || !email || !password)
        return res.status(400).json({ error: 'Ism, email va parol majburiy' });

    if (password.length < 6)
        return res.status(400).json({ error: 'Parol kamida 6 ta belgi bo\'lsin' });

    // Email allaqachon bormi?
    const exists = db.get('users').find({ email }).value();
    if (exists)
        return res.status(400).json({ error: 'Bu email bilan allaqachon ro\'yxatdan o\'tilgan' });

    const hash = await bcrypt.hash(password, 10);

    const user = {
        id: uuid(),
        name,
        email,
        password: hash,
        age: Number(age) || 25,
        weight: Number(weight) || 70,
        height: Number(height) || 170,
        gender: gender || 'erkak',
        goal: goal || "Sog'lom hayot",
        activity: activity || "O'rta",
        allergies: [],
        createdAt: new Date().toISOString()
    };

    db.get('users').push(user).write();

    const token = jwt.sign({ id: user.id, email }, SECRET, { expiresIn: '30d' });
    const { password: _, ...safe } = user;

    res.json({ token, user: safe });
});

/* ─── POST /api/auth/login ─── */
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ error: 'Email va parol kiriting' });

    const user = db.get('users').find({ email }).value();
    if (!user)
        return res.status(400).json({ error: 'Foydalanuvchi topilmadi' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok)
        return res.status(400).json({ error: 'Parol noto\'g\'ri' });

    const token = jwt.sign({ id: user.id, email }, SECRET, { expiresIn: '30d' });
    const { password: _, ...safe } = user;

    res.json({ token, user: safe });
});

/* ─── GET /api/auth/me ─── */
router.get('/me', auth, (req, res) => {
    const user = db.get('users').find({ id: req.user.id }).value();
    if (!user) return res.status(404).json({ error: 'Topilmadi' });
    const { password: _, ...safe } = user;
    res.json(safe);
});

/* ─── PUT /api/auth/profile ─── */
router.put('/profile', auth, (req, res) => {
    const { name, age, weight, height, gender, goal, activity, allergies } = req.body;

    db.get('users')
        .find({ id: req.user.id })
        .assign({
            name, age: Number(age), weight: Number(weight), height: Number(height),
            gender, goal, activity, allergies: allergies || []
        })
        .write();

    const user = db.get('users').find({ id: req.user.id }).value();
    const { password: _, ...safe } = user;
    res.json(safe);
});

module.exports = { router, auth };