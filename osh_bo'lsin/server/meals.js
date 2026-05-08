const express = require('express');
const { v4: uuid } = require('uuid');
const db = require('./db');
const { auth } = require('./auth');

const router = express.Router();

/* ─── Yordamchi: sanalarni olish ─── */
function todayStr() {
    return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}
function daysAgoStr(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().split('T')[0];
}

/* ─── GET /api/meals/log?date=YYYY-MM-DD ─── */
// Muayyan kun uchun jurnal
router.get('/log', auth, (req, res) => {
    const date = req.query.date || todayStr();
    const logs = db.get('mealLogs')
        .filter({ userId: req.user.id, date })
        .value();
    res.json(logs);
});

/* ─── POST /api/meals/log ─── */
// Yangi ovqat qo'shish
router.post('/log', auth, (req, res) => {
    const { name, emoji, amount, kcal, prot, fat, carb, date } = req.body;

    const entry = {
        id: uuid(),
        userId: req.user.id,
        date: date || todayStr(),
        name: name || 'Noma\'lum',
        emoji: emoji || '🍽️',
        amount: Number(amount) || 100,
        kcal: Math.round(Number(kcal) || 0),
        prot: Math.round(Number(prot) || 0),
        fat: Math.round(Number(fat) || 0),
        carb: Math.round(Number(carb) || 0),
        createdAt: new Date().toISOString()
    };

    db.get('mealLogs').push(entry).write();
    res.json(entry);
});

/* ─── DELETE /api/meals/log/:id ─── */
// Bitta yozuvni o'chirish
router.delete('/log/:id', auth, (req, res) => {
    const item = db.get('mealLogs')
        .find({ id: req.params.id, userId: req.user.id })
        .value();
    if (!item) return res.status(404).json({ error: 'Topilmadi' });
    db.get('mealLogs').remove({ id: req.params.id }).write();
    res.json({ ok: true });
});

/* ─── DELETE /api/meals/log/clear/:date ─── */
// Bir kunni tozalash
router.delete('/log/clear/:date', auth, (req, res) => {
    db.get('mealLogs')
        .remove({ userId: req.user.id, date: req.params.date })
        .write();
    res.json({ ok: true });
});

/* ─── GET /api/meals/week ─── */
// So'nggi 7 kunning jami kcal
router.get('/week', auth, (req, res) => {
    const result = [];
    for (let i = 6; i >= 0; i--) {
        const date = daysAgoStr(i);
        const logs = db.get('mealLogs')
            .filter({ userId: req.user.id, date })
            .value();
        const total = logs.reduce((s, x) => s + (x.kcal || 0), 0);
        result.push({ date, total, logs });
    }
    res.json(result);
});

/* ─── GET /api/meals/month ─── */
// So'nggi 30 kun
router.get('/month', auth, (req, res) => {
    const result = [];
    for (let i = 29; i >= 0; i--) {
        const date = daysAgoStr(i);
        const logs = db.get('mealLogs')
            .filter({ userId: req.user.id, date })
            .value();
        const total = logs.reduce((s, x) => s + (x.kcal || 0), 0);
        result.push({ date, total });
    }
    res.json(result);
});

/* ─── GET /api/meals/plan?date=YYYY-MM-DD ─── */
// Muayyan kun uchun reja
router.get('/plan', auth, (req, res) => {
    const date = req.query.date || todayStr();
    const plan = db.get('mealPlans')
        .find({ userId: req.user.id, date })
        .value();
    res.json(plan || null);
});

/* ─── POST /api/meals/plan ─── */
// Reja saqlash (AI tomonidan)
router.post('/plan', auth, (req, res) => {
    const { date, meals, totalKcal, note } = req.body;
    const d = date || todayStr();

    // Eski rejani o'chirish
    db.get('mealPlans')
        .remove({ userId: req.user.id, date: d })
        .write();

    const plan = {
        id: uuid(),
        userId: req.user.id,
        date: d,
        meals: meals || [],
        totalKcal: totalKcal || 0,
        note: note || '',
        createdAt: new Date().toISOString()
    };

    db.get('mealPlans').push(plan).write();
    res.json(plan);
});

/* ─── GET /api/meals/stats ─── */
// Umumiy statistika
router.get('/stats', auth, (req, res) => {
    const all = db.get('mealLogs').filter({ userId: req.user.id }).value();
    const uniqueDays = [...new Set(all.map(l => l.date))].length;
    const totalKcal = all.reduce((s, x) => s + (x.kcal || 0), 0);
    const avgKcal = uniqueDays > 0 ? Math.round(totalKcal / uniqueDays) : 0;

    res.json({ totalKcal, avgKcal, days: uniqueDays, entries: all.length });
});

module.exports = router;