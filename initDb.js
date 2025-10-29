// initDb.js
import fs from 'fs';
import path from 'path';
import pool from './config/db.js';

const schemaPath = path.join(process.cwd(), 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

async function tableExists(tableName) {
  const query = `
    SELECT EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_name = $1
    );
  `;
  const res = await pool.query(query, [tableName]);
  return res.rows[0].exists;
}

async function initDb() {
  try {
    console.log('🔍 Checking if tables exist...');

    const countriesTable = await tableExists('countries');

    if (countriesTable) {
      console.log('✅ Tables already exist. Skipping initialization.');
    } else {
      console.log('⚙️ Tables not found. Creating tables...');
      await pool.query(schema);
      console.log('✅ Database initialized successfully.');
    }

  } catch (err) {
    console.error('❌ Failed to initialize database:', err);
  } finally {
    await pool.end();
  }
}

initDb();