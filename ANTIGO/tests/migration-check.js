'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const mysql = require('mysql2/promise');
const { migrate } = require('../rest-migrate');
const { parse } = require('../rest-store');

test('migração preserva histórico e não ressuscita progresso removido', async () => {
  assert.match(process.env.DB_NAME || '', /_test$/, 'Use um banco de testes novo e separado.');
  const connection = await mysql.createConnection({ host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'conecta', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME, dateStrings: true });
  try {
    assert.equal((await connection.query('SELECT id FROM schema_migrations')).length && (await connection.query('SELECT id FROM schema_migrations'))[0].length, 0, 'Use uma base de testes ainda não migrada.');
    await connection.execute('INSERT INTO managed_tutorials (id, description, keywords, steps) VALUES (?, ?, ?, ?)', ['conflito-teste', '', '[]', '[]']);
    await connection.execute('INSERT INTO etapas_tutorial (tutorial_id, ordem, titulo, instrucao, texto_audio, imagem, imagem_alt, ajuda) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', ['conflito-teste', 1, 'Existente', '', '', '', '', '']);
    await assert.rejects(migrate(connection), /já contém registros/);
    assert.equal((await connection.query('SELECT titulo FROM etapas_tutorial WHERE tutorial_id = \'conflito-teste\''))[0][0].titulo, 'Existente');
    await connection.execute('DELETE FROM etapas_tutorial WHERE tutorial_id = ?', ['conflito-teste']);
    await connection.execute('DELETE FROM managed_tutorials WHERE id = ?', ['conflito-teste']);
    const [user] = await connection.execute('INSERT INTO family_users (display_name, username, password_hash, role) VALUES (?, ?, ?, ?)', ['Teste', `mig_${Date.now()}`, 'hash-de-teste', 'senior']);
    const entry = { tutorialId: 'aumentar-letras', brand: 'Samsung', os: 'Android', model: '', version: '', step: 1, inProgress: true, completed: false };
    await connection.execute('INSERT INTO learning_history (user_id, enabled, entries) VALUES (?, ?, ?)', [user.insertId, true, JSON.stringify([{ ...entry, step: 99 }])]);
    await assert.rejects(migrate(connection), /Histórico incompatível/);
    assert.equal((await connection.query('SELECT id FROM schema_migrations'))[0].length, 0);
    assert.equal((await connection.query('SELECT id FROM managed_tutorials'))[0].length, 0);
    await connection.execute('UPDATE learning_history SET entries = ? WHERE user_id = ?', [JSON.stringify([entry]), user.insertId]);
    await migrate(connection);
    const [old] = await connection.execute('SELECT entries FROM learning_history WHERE user_id = ?', [user.insertId]);
    assert.deepEqual(parse(old[0].entries), [entry]);
    assert.equal((await connection.execute('SELECT etapa_atual FROM progresso_usuario WHERE usuario_id = ?', [user.insertId]))[0][0].etapa_atual, 1);
    await connection.execute('DELETE FROM progresso_usuario WHERE usuario_id = ?', [user.insertId]);
    assert.match(await migrate(connection), /já aplicada/);
    assert.equal((await connection.execute('SELECT usuario_id FROM progresso_usuario WHERE usuario_id = ?', [user.insertId]))[0].length, 0);
  } finally { await connection.end(); }
});