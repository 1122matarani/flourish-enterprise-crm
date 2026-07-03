
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

const usePostgres = !!process.env.DATABASE_URL;
const pool = usePostgres ? new Pool({ connectionString: process.env.DATABASE_URL }) : null;

const defaultDb = {
  users: [
    { role: 'super', email: 'admin@flourishdigital.in', pass: '123456', name: 'Super Admin', status: 'Active', color: '#281668', photo: '' }
  ],
  branches: [], employees: [], clients: [], packages: [], tasks: [], workCalendar: [],
  attendance: [], leaves: [], payroll: [], invoices: [], expenses: [], leads: [],
  notificationsEx: [], clientCredentials: [], employeeDocs: [], rules: [], trash: [], auditLogs: []
};

async function initDb() {
  if (usePostgres) {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS app_state (
        id INTEGER PRIMARY KEY DEFAULT 1,
        db JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    const found = await pool.query('SELECT id FROM app_state WHERE id = 1');
    if (!found.rows.length) {
      await pool.query('INSERT INTO app_state (id, db) VALUES (1, $1)', [defaultDb]);
    }
  } else {
    if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2));
  }
}

async function readDb() {
  if (usePostgres) {
    const result = await pool.query('SELECT db FROM app_state WHERE id = 1');
    return result.rows[0]?.db || defaultDb;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8') || '{}');
  } catch (err) {
    console.error('JSON DB read error:', err);
    return defaultDb;
  }
}

async function writeDb(db) {
  if (usePostgres) {
    await pool.query(
      'INSERT INTO app_state (id, db, updated_at) VALUES (1, $1, NOW()) ON CONFLICT (id) DO UPDATE SET db = EXCLUDED.db, updated_at = NOW()',
      [db || defaultDb]
    );
    return;
  }
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db || defaultDb, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

async function closeDb() {
  if (pool) await pool.end();
}

module.exports = { initDb, readDb, writeDb, closeDb, usePostgres, defaultDb };
