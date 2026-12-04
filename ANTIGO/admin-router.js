'use strict';

const express = require('express');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const multer = require('multer');
const sharp = require('sharp');
const { syncTutorial } = require('./rest-store');

const digest = (value) => crypto.createHash('sha256').update(value).digest('hex');
const wrap = (handler) => (request, response, next) => Promise.resolve(handler(request, response, next)).catch(next);
const failure = (status, message) => Object.assign(new Error(message), { status });
const uploads = path.join(__dirname, 'uploads');
const staticImages = new Set(['images/configuracoes.svg', 'images/tela.svg', 'images/letras.svg', 'images/situacao-ficticia.svg']);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 4 * 1024 * 1024, files: 1, fields: 0, parts: 1 } });

function parseJson(value) { return typeof value === 'string' ? JSON.parse(value) : value; }
function fromRow(row) {
  return { id: row.id, title: row.title, description: row.description, task: row.task, category: row.category, difficulty: row.difficulty, brand: row.brand, model: row.model, operatingSystem: row.operating_system, version: row.system_version, compatibility: row.compatibility, status: row.status, lastReviewed: row.last_review ? String(row.last_review).slice(0, 10) : null, keywords: parseJson(row.keywords), steps: parseJson(row.steps) };
}
function normalize(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw failure(400, 'Confira os dados do tutorial.');
  function text(value, maximum, optional = false) {
    if (optional && (value === null || value === undefined || value === '')) return null;
    if (typeof value !== 'string' || value.length > maximum) throw failure(400, 'Confira os campos: há textos inválidos ou muito longos.');
    return value.trim();
  }
  const steps = input.steps;
  if (!Array.isArray(steps) || steps.length > 30) throw failure(400, 'Informe até 30 etapas.');
  if (!Array.isArray(input.keywords) || input.keywords.length > 30) throw failure(400, 'Informe até 30 palavras de busca.');
  const result = {
    title: text(input.title, 160), description: text(input.description, 2000), task: text(input.task, 160), category: text(input.category, 80), difficulty: text(input.difficulty, 40),
    brand: text(input.brand, 100, true), model: text(input.model, 100, true), operatingSystem: text(input.operatingSystem, 16), version: text(input.version, 100, true),
    compatibility: text(input.compatibility, 16), status: text(input.status, 16), lastReviewed: text(input.lastReviewed, 10, true),
    keywords: input.keywords.map((item) => text(item, 100)).filter(Boolean),
    steps: steps.map((step) => {
      if (!step || typeof step !== 'object' || Array.isArray(step)) throw failure(400, 'Confira os dados das etapas.');
      return { title: text(step.title, 160), text: text(step.text, 2000), audioText: text(step.audioText, 2000), image: text(step.image, 180), imageAlt: text(step.imageAlt, 500), help: text(step.help, 2000) };
    })
  };
  if (!['draft', 'review', 'published', 'outdated'].includes(result.status) || !['specific', 'partial', 'generic'].includes(result.compatibility) || !['', 'Android', 'iOS'].includes(result.operatingSystem)) throw failure(400, 'Escolha um status, sistema e nível de compatibilidade válidos.');
  if (result.lastReviewed && (!datePattern.test(result.lastReviewed) || Number.isNaN(Date.parse(`${result.lastReviewed}T00:00:00Z`)) || new Date(`${result.lastReviewed}T00:00:00Z`).toISOString().slice(0, 10) !== result.lastReviewed)) throw failure(400, 'Informe uma data de revisão válida.');
  for (const step of result.steps) if (step.image && !staticImages.has(step.image) && !/^\/media\/[a-f0-9]{64}\.webp$/.test(step.image)) throw failure(400, 'Use uma imagem enviada pelo painel ou uma ilustração existente.');
  return result;
}
async function validatePublication(tutorial) {
  if (tutorial.status !== 'published') return;
  if (!tutorial.title || !tutorial.description || !tutorial.task || !tutorial.category || !tutorial.operatingSystem || !tutorial.lastReviewed) throw failure(400, 'Para publicar, preencha título, descrição, tarefa, categoria, sistema e data de revisão.');
  if (tutorial.compatibility === 'specific' && !tutorial.brand) throw failure(400, 'Um tutorial específico precisa informar a marca confirmada.');
  if (!tutorial.steps.length || tutorial.steps.some((step) => !step.title || !step.text || !step.audioText)) throw failure(400, 'Para publicar, inclua etapas com título, instrução e texto do áudio.');
  for (const step of tutorial.steps) {
    if (step.image && !step.imageAlt) throw failure(400, 'Informe a descrição de cada imagem.');
    if (step.image && step.image.startsWith('/media/')) {
      try { await fs.access(path.join(uploads, path.basename(step.image))); } catch (error) { throw failure(400, 'Uma imagem enviada não foi encontrada.'); }
    }
  }
}

function createAdminRouter(pool, secureCookies) {
  const router = express.Router();
  const cookie = { httpOnly: true, sameSite: 'strict', secure: secureCookies, path: '/api/admin', maxAge: 8 * 60 * 60 * 1000 };
  const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Muitas tentativas. Aguarde um pouco e tente novamente.' } });
  router.use(wrap(async (request, response, next) => {
    const token = request.cookies.conecta_admin;
    if (typeof token === 'string' && /^[A-Za-z0-9_-]{43}$/.test(token)) {
      const [rows] = await pool.execute('SELECT a.id, a.username FROM admin_sessions s JOIN admin_users a ON a.id = s.admin_id WHERE s.token_hash = ? AND s.expires_at > NOW()', [digest(token)]);
      request.admin = rows[0] || null;
      request.adminToken = token;
    }
    next();
  }));
  const requireAdmin = (request, response, next) => request.admin ? next() : next(failure(401, 'Entre com uma conta administrativa.'));
  router.post('/login', loginLimit, wrap(async (request, response) => {
    const { username, password } = request.body || {};
    if (typeof username !== 'string' || !/^[a-z0-9._-]{3,64}$/.test(username) || typeof password !== 'string' || password.length > 128) throw failure(400, 'Confira o usuário e a senha.');
    const [rows] = await pool.execute('SELECT id, password_hash FROM admin_users WHERE username = ?', [username]);
    const hash = rows[0]?.password_hash || '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYza/8ZbkgM0JJZmGFHVnyGxhfNo8lvW';
    if (!await bcrypt.compare(password, hash) || !rows.length) throw failure(401, 'Usuário ou senha não conferem.');
    if (request.adminToken) await pool.execute('DELETE FROM admin_sessions WHERE token_hash = ?', [digest(request.adminToken)]);
    const token = crypto.randomBytes(32).toString('base64url');
    await pool.execute('INSERT INTO admin_sessions (token_hash, admin_id, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 8 HOUR))', [digest(token), rows[0].id]);
    response.cookie('conecta_admin', token, cookie).json({ message: 'Acesso autorizado.' });
  }));
  router.post('/logout', requireAdmin, wrap(async (request, response) => {
    await pool.execute('DELETE FROM admin_sessions WHERE token_hash = ?', [digest(request.adminToken)]);
    response.clearCookie('conecta_admin', { ...cookie, maxAge: undefined }).json({ message: 'Você saiu do painel.' });
  }));
  router.get('/me', wrap(async (request, response) => response.json({ admin: request.admin || null })));
  router.get('/tutorials', requireAdmin, wrap(async (request, response) => {
    const [rows] = await pool.query('SELECT * FROM managed_tutorials ORDER BY updated_at DESC, id');
    response.json({ tutorials: rows.map(fromRow) });
  }));
  router.get('/media/:name', requireAdmin, wrap(async (request, response) => {
    if (!/^[a-f0-9]{64}\.webp$/.test(request.params.name)) throw failure(404, 'Imagem não encontrada.');
    response.set('Cache-Control', 'no-store').sendFile(path.join(uploads, request.params.name));
  }));
  router.post('/tutorials', requireAdmin, wrap(async (request, response) => {
    const tutorial = normalize(request.body);
    await validatePublication(tutorial);
    const id = `managed-${crypto.randomBytes(16).toString('hex')}`;
    await save(pool, request.admin.id, id, tutorial, true);
    response.status(201).json({ id, message: 'Tutorial cadastrado.' });
  }));
  router.put('/tutorials/:id', requireAdmin, wrap(async (request, response) => {
    const tutorial = normalize(request.body);
    await validatePublication(tutorial);
    await save(pool, request.admin.id, request.params.id, tutorial, false);
    response.json({ message: 'Tutorial atualizado.' });
  }));
  router.post('/images', requireAdmin, upload.single('image'), wrap(async (request, response) => {
    if (!request.file) throw failure(400, 'Escolha uma imagem PNG, JPEG ou WebP de até 4 MB.');
    let data;
    try {
      const image = sharp(request.file.buffer, { limitInputPixels: 20000000, animated: false });
      const metadata = await image.metadata();
      if (!['jpeg', 'png', 'webp'].includes(metadata.format)) throw new Error('invalid image');
      data = await image.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
    } catch (error) { throw failure(400, 'Não foi possível ler a imagem. Use PNG, JPEG ou WebP.'); }
    await fs.mkdir(uploads, { recursive: true });
    const name = `${crypto.randomBytes(32).toString('hex')}.webp`;
    await fs.writeFile(path.join(uploads, name), data, { flag: 'wx' });
    response.status(201).json({ image: `/media/${name}` });
  }));
  return router;
}

async function save(pool, adminId, id, tutorial, create) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const values = [tutorial.title, tutorial.description, tutorial.task, tutorial.category, tutorial.difficulty, tutorial.brand, tutorial.model, tutorial.operatingSystem, tutorial.version, tutorial.compatibility, tutorial.status, tutorial.lastReviewed, JSON.stringify(tutorial.keywords), JSON.stringify(tutorial.steps)];
    if (create) await connection.execute('INSERT INTO managed_tutorials (title, description, task, category, difficulty, brand, model, operating_system, system_version, compatibility, status, last_review, keywords, steps, id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [...values, id]);
    else {
      const [existing] = await connection.execute('SELECT id FROM managed_tutorials WHERE id = ? FOR UPDATE', [id]);
      if (!existing.length) throw failure(404, 'Tutorial não encontrado.');
      const [progress] = await connection.execute('SELECT usuario_id FROM progresso_usuario WHERE tutorial_id = ? AND etapa_atual >= ? LIMIT 1', [id, tutorial.steps.length]);
      const [shared] = await connection.execute('SELECT owner_id FROM family_shared_tutorials WHERE tutorial_id = ? AND step_index >= ? LIMIT 1', [id, tutorial.steps.length]);
      if (progress.length || shared.length) throw failure(409, 'Não é possível remover etapas com progresso ou compartilhamento registrado.');
      await connection.execute('UPDATE managed_tutorials SET title=?, description=?, task=?, category=?, difficulty=?, brand=?, model=?, operating_system=?, system_version=?, compatibility=?, status=?, last_review=?, keywords=?, steps=? WHERE id=?', [...values, id]);
    }
    await syncTutorial(connection, id, tutorial);
    await connection.execute('INSERT INTO admin_audit (admin_id, tutorial_id, action) VALUES (?, ?, ?)', [adminId, id, create ? 'created' : `saved_${tutorial.status}`]);
    await connection.commit();
  } catch (error) { await connection.rollback(); throw error; }
  finally { connection.release(); }
}

module.exports = { createAdminRouter, fromRow, uploads, normalize, validatePublication };