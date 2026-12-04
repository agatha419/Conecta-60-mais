'use strict';

const parse = (value) => typeof value === 'string' ? JSON.parse(value) : value;

async function deviceId(connection, device) {
  const [result] = await connection.execute('INSERT INTO dispositivos (marca, modelo, sistema_operacional, versao) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)', [device.brand || '', device.model || '', device.os, device.version || '']);
  return result.insertId;
}

async function syncTutorial(connection, id, tutorial) {
  let categoryId = null;
  if (tutorial.category) {
    const [result] = await connection.execute('INSERT INTO categorias (nome) VALUES (?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)', [tutorial.category]);
    categoryId = result.insertId;
  }
  const tutorialDevice = ['Android', 'iOS'].includes(tutorial.operatingSystem) ? await deviceId(connection, { brand: tutorial.brand, model: tutorial.model, os: tutorial.operatingSystem, version: tutorial.version }) : null;
  await connection.execute('INSERT INTO compatibilidade_tutorial (tutorial_id, categoria_id, dispositivo_id, nivel) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE categoria_id = VALUES(categoria_id), dispositivo_id = VALUES(dispositivo_id), nivel = VALUES(nivel)', [id, categoryId, tutorialDevice, tutorial.compatibility]);
  for (const [index, step] of tutorial.steps.entries()) {
    await connection.execute('INSERT INTO etapas_tutorial (tutorial_id, ordem, titulo, instrucao, texto_audio, imagem, imagem_alt, ajuda) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE titulo = VALUES(titulo), instrucao = VALUES(instrucao), texto_audio = VALUES(texto_audio), imagem = VALUES(imagem), imagem_alt = VALUES(imagem_alt), ajuda = VALUES(ajuda)', [id, index + 1, step.title || '', step.text || '', step.audioText || '', step.image || '', step.imageAlt || '', step.help || '']);
  }
  await connection.execute('DELETE FROM etapas_tutorial WHERE tutorial_id = ? AND ordem > ?', [id, tutorial.steps.length]);
}

async function syncProgress(connection, userId, entry) {
  const id = await deviceId(connection, { brand: entry.brand, model: entry.model, os: entry.os, version: entry.version });
  await connection.execute('INSERT INTO progresso_usuario (usuario_id, tutorial_id, dispositivo_id, etapa_atual, iniciado, concluido) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE dispositivo_id = VALUES(dispositivo_id), etapa_atual = VALUES(etapa_atual), iniciado = VALUES(iniciado), concluido = VALUES(concluido)', [userId, entry.tutorialId, id, entry.step, entry.inProgress, entry.completed]);
}

module.exports = { deviceId, syncTutorial, syncProgress, parse };