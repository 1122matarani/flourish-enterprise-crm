
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { readDb, initDb, closeDb } = require('./db');

(async () => {
  await initDb();
  const backupDir = path.join(__dirname, 'backups');
  fs.mkdirSync(backupDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(backupDir, `db-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(await readDb(), null, 2));
  console.log('Backup created:', file);
  await closeDb();
})();
