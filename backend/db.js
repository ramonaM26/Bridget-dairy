const Database = require('Better-sqlite3');
const db = new Database('./diary.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS diary (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL
    );
    
`);

module.exports = db;