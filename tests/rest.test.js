'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

test('API REST filtra tutoriais e protege progresso e consentimento', async () => {
  assert.match(process.env.DB_NAME || '', /_test$/, 'Use um banco de testes separado.');
  const { app, pool } = require('../family-server');
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const suffix = crypto.randomBytes(5).toString('hex');
  const first = {}; const second = {}; const family = {};
  async function request(client, method, url, body) {
    const headers = { Origin: base };
    if (client.cookie) headers.Cookie = client.cookie;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(base + url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    if (response.headers.get('set-cookie')) client.cookie = response.headers.get('set-cookie').split(';')[0];
    return { status: response.status, body: await response.json() };
  }
  async function login(client, prefix, role) {
    const username = `${prefix}_${suffix}`;
    assert.equal((await request(client, 'POST', '/api/family/register', { name: prefix, username, password: 'senha-de-teste-123', role })).status, 201);
    assert.equal((await request(client, 'POST', '/api/family/login', { username, password: 'senha-de-teste-123' })).status, 200);
    return (await request(client, 'GET', '/api/family/me')).body.user;
  }
  try {
    const result = await request({}, 'GET', `/api/tutorials?search=${encodeURIComponent('Quero aumentar as letras')}&brand=Samsung&os=Android`);
    assert.equal(result.status, 200);
    assert.ok(result.body.tutorials.some((item) => item.id === 'aumentar-letras'));
    assert.ok(result.body.tutorials.every((item) => item.operatingSystem === 'Android'));
    assert.equal((await request({}, 'GET', '/api/tutorials?os=invalido')).status, 400);
    assert.equal((await request({}, 'GET', '/api/tutorials?search=%27%20OR%201%3D1')).body.tutorials.length, 0);
    assert.equal((await request({}, 'GET', '/api/tutorials/inexistente')).status, 404);
    assert.equal((await request({}, 'GET', '/api/tutorials/aumentar-letras/steps')).body.steps.length, 3);
    assert.ok((await request({}, 'GET', '/api/categories')).body.categories.some((item) => item.name === 'Celular'));
    assert.equal((await request({}, 'GET', '/api/family/progress')).status, 401);
    const senior = await login(first, 'pessoa', 'senior');
    await login(second, 'outra', 'senior');
    await login(family, 'familiar', 'family');
    assert.equal((await request(family, 'GET', '/api/family/progress')).status, 403);
    const entry = { step: 1, inProgress: true, completed: false, device: { brand: 'Samsung', model: '', os: 'Android', version: '' } };
    assert.equal((await request(first, 'PUT', '/api/family/progress/aumentar-letras', entry)).status, 403);
    assert.equal((await request(first, 'POST', '/api/family/learning/settings', { userId: senior.id, enabled: true })).status, 200);
    assert.equal((await request(first, 'PUT', '/api/family/progress/aumentar-letras', { ...entry, userId: senior.id + 1 })).status, 200);
    assert.equal((await request(second, 'GET', '/api/family/progress')).body.progress.length, 0);
    assert.equal((await request(first, 'GET', '/api/family/progress')).body.progress[0].step, 1);
    assert.equal((await request(first, 'PUT', '/api/family/progress/aumentar-letras', { ...entry, step: 99 })).status, 400);
    assert.equal((await request(first, 'PUT', '/api/family/progress/aumentar-letras', { ...entry, inProgress: false, completed: true })).status, 200);
    assert.equal((await request(first, 'GET', '/api/family/progress/completed')).body.tutorials.length, 1);
    assert.equal((await request(second, 'GET', '/api/family/progress/completed')).body.tutorials.length, 0);
    assert.equal((await request(first, 'GET', '/api/family/consents')).body.learningEnabled, true);
    assert.equal((await request(first, 'POST', '/api/family/consents/history/revoke', {})).status, 200);
    assert.equal((await request(first, 'PUT', '/api/family/progress/aumentar-letras', entry)).status, 403);
    assert.equal((await request(first, 'DELETE', '/api/family/progress/aumentar-letras', {})).status, 200);
    assert.equal((await request(first, 'GET', '/api/family/progress')).body.progress.length, 0);
  } finally { await new Promise((resolve) => server.close(resolve)); await pool.end(); }
});