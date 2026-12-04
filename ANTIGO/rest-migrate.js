'use strict';

const mysql = require('mysql2/promise');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { fromRow } = require('./admin-router');
const { syncTutorial, syncProgress, parse } = require('./rest-store');

async function migrate(connection) {
  const [lock] = await connection.query("SELECT GET_LOCK('conecta60_rest_migration', 10) AS acquired");
  if (!lock[0].acquired) throw new Error('Não foi possível obter o bloqueio de migração.');
  try {
    const [completed] = await connection.execute('SELECT id FROM schema_migrations WHERE id = ?', ['rest-relations-v1']);
    if (completed.length) return 'Migração já aplicada; dados existentes preservados.';
    await connection.beginTransaction();
    try {
      for (const table of ['compatibilidade_tutorial', 'etapas_tutorial', 'progresso_usuario']) {
        const [existing] = await connection.query(`SELECT 1 FROM ${table} LIMIT 1 FOR UPDATE`);
        if (existing.length) throw new Error(`A tabela ${table} já contém registros. Revise e reconcilie os dados antes de migrar.`);
      }
      const context = { window: {} };
      vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'tutorials.js'), 'utf8'), context, { timeout: 1000 });
      for (const tutorial of context.window.TUTORIALS) {
        await connection.execute('INSERT IGNORE INTO managed_tutorials (id, title, description, task, category, difficulty, brand, model, operating_system, system_version, compatibility, status, last_review, keywords, steps) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [tutorial.id, tutorial.title, tutorial.description, tutorial.task, tutorial.category, tutorial.difficulty, tutorial.brand, tutorial.model, tutorial.operatingSystem, tutorial.version, tutorial.compatibility, 'published', tutorial.lastReviewed, JSON.stringify(tutorial.keywords), JSON.stringify(tutorial.steps)]);
      }
      const [rows] = await connection.query('SELECT * FROM managed_tutorials');
      const tutorials = new Map(rows.map((row) => [row.id, fromRow(row)]));
      for (const tutorial of tutorials.values()) await syncTutorial(connection, tutorial.id, tutorial);
      const [histories] = await connection.query('SELECT user_id, entries FROM learning_history');
      for (const history of histories) {
        const entries = parse(history.entries);
        if (!Array.isArray(entries)) throw new Error(`Histórico inválido para usuário ${history.user_id}; nenhuma alteração foi aplicada.`);
        const seen = new Set();
        for (const entry of entries) {
          const tutorial = entry && tutorials.get(entry.tutorialId);
          const validText = (value) => typeof value === 'string' && value.length <= 100;
          if (!tutorial || seen.has(entry.tutorialId) || !Number.isInteger(entry.step) || entry.step < 0 || entry.step >= tutorial.steps.length || typeof entry.inProgress !== 'boolean' || typeof entry.completed !== 'boolean' || (!entry.inProgress && !entry.completed) || !validText(entry.brand) || !validText(entry.os) || !validText(entry.model) || !validText(entry.version) || entry.os !== tutorial.operatingSystem) throw new Error(`Histórico incompatível para usuário ${history.user_id}; revise os dados antes de migrar.`);
          seen.add(entry.tutorialId);
          await syncProgress(connection, history.user_id, entry);
        }
      }
      await connection.execute('INSERT INTO schema_migrations (id) VALUES (?)', ['rest-relations-v1']);
      await connection.commit();
      return 'Migração concluída; os dados originais foram preservados.';
    } catch (error) { await connection.rollback(); throw error; }
  } finally { await connection.query("SELECT RELEASE_LOCK('conecta60_rest_migration')"); }
}

async function main() {
  const host = process.env.DB_HOST || '127.0.0.1';
  if (!['127.0.0.1', 'localhost', '::1'].includes(host) && !process.env.DB_TLS_CA) throw new Error('Conexões remotas ao banco exigem DB_TLS_CA.');
  const connection = await mysql.createConnection({ host, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'conecta', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME || 'conecta60', dateStrings: true, ...(process.env.DB_TLS_CA ? { ssl: { ca: fs.readFileSync(process.env.DB_TLS_CA), rejectUnauthorized: true } } : {}) });
  try { console.log(await migrate(connection)); } finally { await connection.end(); }
}
if (require.main === module) main().catch((error) => { console.error(error.message); process.exitCode = 1; });
module.exports = { migrate };