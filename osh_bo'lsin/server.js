require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ──
const { router: authRouter } = require('./server/auth');
const mealsRouter = require('./server/meals');

app.use('/api/auth', authRouter);
app.use('/api/meals', mealsRouter);

// Health check
app.get('/api/ping', (req, res) => {
    res.json({ ok: true, time: new Date().toISOString() });
});

// Barcha boshqa so'rovlar uchun index.html qaytarish
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Serverni ishga tushirish ──
app.listen(PORT, () => {
    console.log('');
    console.log('✅ Osh Bolsin server ishga tushdi!');
    console.log('🌐 Brauzerda oching: http://localhost:' + PORT);
    console.log('');
});