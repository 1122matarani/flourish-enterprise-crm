
require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const cron = require('node-cron');

const { initDb, readDb, writeDb, usePostgres } = require('./db');
const { signUser, authRequired, checkPassword, hashPassword } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const BACKUP_DIR = path.join(ROOT, process.env.BACKUP_DIR || 'server/backups');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(BACKUP_DIR, { recursive: true });

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(compression());
app.use(cors());
app.use(express.json({ limit: (process.env.MAX_UPLOAD_MB || 50) + 'mb' }));
app.use(express.urlencoded({ extended: true, limit: (process.env.MAX_UPLOAD_MB || 50) + 'mb' }));

app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1200,
  standardHeaders: true,
  legacyHeaders: false
}));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    cb(null, Date.now() + '_' + safe);
  }
});
const upload = multer({ storage });

async function makeBackup() {
  const db = await readDb();
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(BACKUP_DIR, `db-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(db, null, 2));
  return file;
}

app.get('/api/health', async (req, res) => {
  res.json({ ok: true, app: 'Flourish Enterprise Suite', mode: usePostgres ? 'postgresql' : 'json-file', time: new Date().toISOString() });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body || {};
  const db = await readDb();
  const user = (db.users || []).find(u =>
    String(u.email).toLowerCase() === String(email).toLowerCase()
    && (!role || u.role === role)
    && u.status !== 'Disabled'
  );
  if (!user || !checkPassword(String(password || ''), String(user.pass || ''))) {
    return res.status(401).json({ ok: false, error: 'Invalid login details' });
  }
  res.json({ ok: true, token: signUser(user), user: { ...user, pass: undefined } });
});

app.post('/api/auth/change-password', authRequired, async (req, res) => {
  const { oldPassword, newPassword } = req.body || {};
  const db = await readDb();
  const user = (db.users || []).find(u => String(u.email).toLowerCase() === String(req.auth.email).toLowerCase());
  if (!user || !checkPassword(String(oldPassword || ''), String(user.pass || ''))) {
    return res.status(400).json({ ok: false, error: 'Old password is incorrect' });
  }
  user.pass = hashPassword(String(newPassword || '123456'));
  await writeDb(db);
  res.json({ ok: true });
});

// Compatibility endpoint used by current frontend.
// In production, put this behind auth after fully converting frontend CRUD calls to secured role APIs.
app.get('/api/db', async (req, res) => {
  res.json({ ok: true, db: await readDb() });
});

app.post('/api/db', async (req, res) => {
  const db = req.body && req.body.db ? req.body.db : req.body;
  await writeDb(db || {});
  res.json({ ok: true, savedAt: new Date().toISOString(), mode: usePostgres ? 'postgresql' : 'json-file' });
});

app.get('/api/secure/db', authRequired, async (req, res) => {
  res.json({ ok: true, db: await readDb(), user: req.auth });
});

app.post('/api/secure/db', authRequired, async (req, res) => {
  const db = req.body && req.body.db ? req.body.db : req.body;
  await writeDb(db || {});
  res.json({ ok: true, savedAt: new Date().toISOString(), user: req.auth });
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ ok: false, error: 'No file uploaded' });
  res.json({ ok: true, file: { filename: req.file.filename, originalname: req.file.originalname, url: '/uploads/' + req.file.filename, size: req.file.size } });
});

app.post('/api/backup', async (req, res) => {
  const file = await makeBackup();
  res.json({ ok: true, file });
});

app.use('/uploads', express.static(UPLOAD_DIR));
app.use(express.static(PUBLIC_DIR));

app.get('*', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));

initDb().then(() => {
  const schedule = process.env.BACKUP_CRON || '0 2 * * *';
  cron.schedule(schedule, async () => {
    try {
      const file = await makeBackup();
      console.log('Backup created:', file);
    } catch (err) {
      console.error('Backup failed:', err);
    }
  });

  app.listen(PORT, () => {
    console.log(`Flourish Enterprise Suite Production running on http://localhost:${PORT}`);
    console.log(`Database mode: ${usePostgres ? 'PostgreSQL' : 'JSON file fallback'}`);
  });
}).catch(err => {
  console.error('Server start failed:', err);
  process.exit(1);
});
