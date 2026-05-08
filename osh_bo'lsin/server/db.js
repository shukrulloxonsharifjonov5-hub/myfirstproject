const low = require('lowdb');
const File = require('lowdb/adapters/FileSync');
const path = require('path');
const fs = require('fs');

// db/ papkasi yo'q bo'lsa yaratamiz
const dbDir = path.join(__dirname, '../db');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const adapter = new File(path.join(dbDir, 'data.json'));
const db = low(adapter);

// Boshlang'ich ma'lumotlar
db.defaults({
    users: [],   // foydalanuvchilar
    mealLogs: [],   // yeyilgan ovqatlar jurnali
    mealPlans: []    // AI tomonidan tuzilgan rejalar
}).write();

module.exports = db;