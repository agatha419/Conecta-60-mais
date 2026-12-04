'use strict';

const mysql = require('mysql2/promise');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { syncTutorial } = require('./rest-store');

async function main() {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'tutorials.js'), 'utf8'), context, { timeout: 1000 });
  const host = process.env.DB_HOST || '127.0.0.1';
  if (!['127.0.0.1', 'localhost', '::1'].includes(host) && !process.env.DB_TLS_CA) throw new Error('Conexões remotas ao banco exigem DB_TLS_CA.');
  const connection = await mysql.createConnection({ host, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'conecta', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME || 'conecta60', ...(process.env.DB_TLS_CA ? { ssl: { ca: fs.readFileSync(process.env.DB_TLS_CA), rejectUnauthorized: true } } : {}) });
  try {
    const [tables] = await connection.query("SHOW TABLES LIKE 'schema_migrations'");
    const [migration] = tables.length ? await connection.execute('SELECT id FROM schema_migrations WHERE id = ?', ['rest-relations-v1']) : [[]];
    await connection.beginTransaction();
    for (const tutorial of context.window.TUTORIALS) {
      const [result] = await connection.execute('INSERT IGNORE INTO managed_tutorials (id, title, description, task, category, difficulty, brand, model, operating_system, system_version, compatibility, status, last_review, keywords, steps) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [tutorial.id, tutorial.title, tutorial.description, tutorial.task, tutorial.category, tutorial.difficulty, tutorial.brand, tutorial.model, tutorial.operatingSystem, tutorial.version, tutorial.compatibility, 'published', tutorial.lastReviewed, JSON.stringify(tutorial.keywords), JSON.stringify(tutorial.steps)]);
      if (result.affectedRows && migration.length) await syncTutorial(connection, tutorial.id, tutorial);
    }
    await connection.commit();
    console.log('Tutoriais existentes importados sem substituir alterações anteriores.');
  } catch (error) { await connection.rollback(); throw error; } finally { await connection.end(); }
}
main().catch((error) => { console.error('Não foi possível importar os tutoriais. Confira a configuração do banco e o esquema administrativo.'); process.exitCode = 1; });