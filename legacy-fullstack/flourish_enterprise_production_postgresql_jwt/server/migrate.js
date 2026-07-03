
require('dotenv').config();
const { initDb, closeDb, usePostgres } = require('./db');

initDb()
  .then(() => {
    console.log(`Migration complete. Mode: ${usePostgres ? 'PostgreSQL' : 'JSON file fallback'}`);
  })
  .catch(err => {
    console.error('Migration failed:', err);
    process.exit(1);
  })
  .finally(() => closeDb());
