'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const sharp = require('sharp');
const vm = require('node:vm');

test('painel exige administrador e publica apenas conteúdo validado', async () => {
  assert.match(process.env.DB_NAME || '', /_test$/, 'Use um banco de testes separado.');
  const { app, pool } = require('../family-server');
  const username = `admin_${crypto.randomBytes(5).toString('hex')}`;
  await pool.execute('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)', [username, await bcrypt.hash('senha-administrativa-teste', 12)]);
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  let cookie = '';
  async function request(method, url, body, authenticated = true) {
    const headers = { Origin: base };
    if (cookie && authenticated) headers.Cookie = cookie;
    const multipart = body instanceof FormData;
    if (body !== undefined && !multipart) headers['Content-Type'] = 'application/json';
    const response = await fetch(base + url, { method, headers, body: body === undefined ? undefined : multipart ? body : JSON.stringify(body) });
    if (response.headers.get('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0];
    return response;
  }
  async function visible() {
    const source = await (await request('GET', '/tutorials.js')).text();
    const context = { window: {} }; vm.runInNewContext(source, context); return context.window.TUTORIALS;
  }
  const tutorial = { title: 'Orientação teste', description: 'Uma descrição.', task: 'Tarefa de teste', category: 'Testes', difficulty: 'Fácil', brand: '', model: '', operatingSystem: 'Android', version: '', compatibility: 'generic', status: 'draft', lastReviewed: '2026-11-11', keywords: ['teste'], steps: [{ title: 'Primeira etapa', text: 'Uma instrução.', audioText: 'Uma instrução.', image: '', imageAlt: '', help: '' }] };
  try {
    assert.equal((await request('GET', '/api/admin/tutorials', undefined, false)).status, 401);
    assert.equal((await request('POST', '/api/admin/tutorials', tutorial, false)).status, 401);
    const familyName = `familia_${crypto.randomBytes(5).toString('hex')}`;
    assert.equal((await request('POST', '/api/family/register', { name: 'Familiar teste', username: familyName, password: 'senha-de-teste-123', role: 'family' }, false)).status, 201);
    const familyLogin = await request('POST', '/api/family/login', { username: familyName, password: 'senha-de-teste-123' }, false);
    assert.equal(familyLogin.status, 200);
    assert.equal((await request('GET', '/api/admin/tutorials')).status, 401);
    assert.equal((await request('POST', '/api/admin/tutorials', tutorial)).status, 401);
    assert.equal((await request('POST', '/api/admin/login', { username, password: 'senha-incorreta' })).status, 401);
    assert.equal((await request('POST', '/api/admin/login', { username, password: 'senha-administrativa-teste' })).status, 200);
    const created = await request('POST', '/api/admin/tutorials', tutorial);
    assert.equal(created.status, 201);
    const id = (await created.json()).id;
    assert.equal((await visible()).some((item) => item.id === id), false);
    tutorial.status = 'published'; tutorial.steps[0].text = '';
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, tutorial)).status, 400);
    assert.equal((await visible()).some((item) => item.id === id), false);
    tutorial.steps[0].text = 'Uma instrução.';
    tutorial.compatibility = 'specific';
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, tutorial)).status, 400);
    tutorial.brand = 'Samsung';
    tutorial.steps[0].image = 'https://exemplo.invalid/imagem.png';
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, tutorial)).status, 400);
    const buffer = await sharp({ create: { width: 10, height: 10, channels: 3, background: '#ffaa55' } }).png().toBuffer();
    const upload = new FormData(); upload.append('image', new Blob([buffer], { type: 'image/png' }), 'imagem.png');
    const imageResponse = await request('POST', '/api/admin/images', upload);
    assert.equal(imageResponse.status, 201);
    const image = (await imageResponse.json()).image;
    assert.equal((await request('GET', image, undefined, false)).status, 404);
    assert.equal((await request('GET', `/api/admin${image}`)).status, 200);
    tutorial.steps[0].image = image; tutorial.steps[0].imageAlt = 'Ilustração de teste';
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, tutorial)).status, 200);
    assert.equal((await visible()).find((item) => item.id === id).steps[0].image, image);
    assert.equal((await visible()).find((item) => item.id === id).brand, 'Samsung');
    assert.equal((await request('GET', image, undefined, false)).status, 200);
    const adminCookie = cookie;
    const learnerName = `aluno_${crypto.randomBytes(5).toString('hex')}`;
    assert.equal((await request('POST', '/api/family/register', { name: 'Pessoa teste', username: learnerName, password: 'senha-de-teste-123', role: 'senior' }, false)).status, 201);
    assert.equal((await request('POST', '/api/family/login', { username: learnerName, password: 'senha-de-teste-123' }, false)).status, 200);
    const learnerId = (await (await request('GET', '/api/family/me')).json()).user.id;
    assert.equal((await request('POST', '/api/family/learning/settings', { userId: learnerId, enabled: true })).status, 200);
    assert.equal((await request('PUT', `/api/family/progress/${id}`, { step: 0, inProgress: true, completed: false, device: { brand: 'Samsung', model: '', os: 'Android', version: '' } })).status, 200);
    cookie = adminCookie;
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, { ...tutorial, status: 'draft', steps: [] })).status, 409);
    tutorial.status = 'outdated';
    assert.equal((await request('PUT', `/api/admin/tutorials/${id}`, tutorial)).status, 200);
    assert.equal((await visible()).some((item) => item.id === id), false);
    assert.equal((await request('GET', image, undefined, false)).status, 404);
    const [audit] = await pool.execute('SELECT action FROM admin_audit WHERE tutorial_id = ? ORDER BY id', [id]);
    assert.deepEqual(audit.map((item) => item.action), ['created', 'saved_published', 'saved_outdated']);
    assert.equal((await request('POST', '/api/admin/logout', {})).status, 200);
    assert.equal((await request('GET', '/api/admin/tutorials')).status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  }
});