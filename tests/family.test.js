'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

test('contas, consentimento e revogação são aplicados no servidor', async () => {
  assert.match(process.env.DB_NAME || '', /_test$/, 'Use um banco de testes separado.');
  const { app, pool } = require('../family-server');
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const suffix = crypto.randomBytes(5).toString('hex');
  const clients = { senior: {}, family: {}, stranger: {} };

  async function request(client, method, url, body, origin = base) {
    const headers = { Origin: origin };
    if (client.cookie) headers.Cookie = client.cookie;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(base + url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const cookie = response.headers.get('set-cookie');
    if (cookie) client.cookie = cookie.split(';')[0];
    return { status: response.status, body: await response.json() };
  }
  async function registerAndLogin(client, prefix, role) {
    const username = `${prefix}_${suffix}`;
    assert.equal((await request(client, 'POST', '/api/family/register', { name: prefix, username, password: 'senha-de-teste-123', role })).status, 201);
    assert.equal((await request(client, 'POST', '/api/family/login', { username, password: 'senha-de-teste-123' })).status, 200);
  }

  try {
    assert.equal((await request({}, 'GET', '/api/family/state')).status, 401);
    assert.equal((await request({}, 'POST', '/api/family/login', { username: 'x', password: 'x' }, 'http://site-estranho.invalid')).status, 403);
    await registerAndLogin(clients.senior, 'senior', 'senior');
    await registerAndLogin(clients.family, 'familiar', 'family');
    await registerAndLogin(clients.stranger, 'outro', 'family');
    const learner = (await request(clients.senior, 'GET', '/api/family/me')).body.user;
    const entry = { tutorialId: 'aumentar-letras', brand: 'Samsung', os: 'Android', model: '', version: '', step: 1, inProgress: true, completed: false };
    assert.equal((await request(clients.family, 'GET', '/api/family/learning')).status, 403);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/entry', { userId: learner.id, entry })).status, 403);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/settings', { userId: learner.id, enabled: true })).status, 200);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/entry', { userId: learner.id + 1, entry })).status, 400);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/entry', { userId: learner.id, entry })).status, 200);
    assert.equal((await request(clients.senior, 'GET', '/api/family/learning')).body.entries[0].step, 1);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/settings', { userId: learner.id, enabled: false })).status, 200);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/entry', { userId: learner.id, entry })).status, 403);
    assert.equal((await request(clients.senior, 'POST', '/api/family/learning/remove', { userId: learner.id, tutorialId: entry.tutorialId })).status, 200);
    assert.equal((await request(clients.senior, 'GET', '/api/family/learning')).body.entries.length, 0);
    const invite = await request(clients.senior, 'POST', '/api/family/invites', {});
    assert.equal(invite.status, 201);
    assert.equal((await request(clients.family, 'POST', '/api/family/invites/redeem', { code: invite.body.code })).status, 200);
    assert.equal((await request(clients.stranger, 'POST', '/api/family/invites/redeem', { code: invite.body.code })).status, 400);
    const before = await request(clients.senior, 'GET', '/api/family/state');
    const link = before.body.links[0];
    assert.equal(link.status, 'pending');
    assert.equal((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.family, 'POST', `/api/family/links/${link.id}/recommendations`, { tutorialId: 'aumentar-letras' })).status, 403);
    assert.equal((await request(clients.family, 'POST', `/api/family/links/${link.id}/approve`, {})).status, 403);
    assert.equal((await request(clients.senior, 'POST', `/api/family/links/${link.id}/approve`, {})).status, 200);
    assert.equal((await request(clients.senior, 'POST', '/api/family/shared', { tutorialId: 'aumentar-letras', stepIndex: 1 })).status, 200);
    assert.equal((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.stranger, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.senior, 'POST', `/api/family/links/${link.id}/sharing`, { enabled: true })).status, 200);
    const shared = await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`);
    assert.deepEqual(shared.body.shared.map((item) => [item.id, item.step, item.total]), [['aumentar-letras', 2, 3]]);
    assert.equal((await request(clients.family, 'POST', `/api/family/links/${link.id}/recommendations`, { tutorialId: 'aumentar-letras' })).status, 201);
    assert.equal((await request(clients.family, 'POST', `/api/family/links/${link.id}/recommendations`, { tutorialId: 'aumentar-letras' })).status, 201);
    const state = await request(clients.senior, 'GET', '/api/family/state');
    assert.equal(state.body.recommendations.length, 2);
    assert.ok(state.body.audit.some((entry) => entry.event_type === 'sharing_enabled'));
    assert.equal((await request(clients.senior, 'POST', `/api/family/recommendations/${state.body.recommendations[0].id}/decision`, { decision: 'accepted' })).status, 200);
    assert.equal((await request(clients.senior, 'POST', `/api/family/recommendations/${state.body.recommendations[1].id}/decision`, { decision: 'ignored' })).status, 200);
    assert.equal((await request(clients.senior, 'POST', '/api/family/shared/remove', { tutorialId: 'aumentar-letras' })).status, 200);
    assert.deepEqual((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).body.shared, []);
    assert.equal((await request(clients.stranger, 'POST', `/api/family/consents/${link.id}/revoke`, {})).status, 403);
    assert.equal((await request(clients.senior, 'POST', `/api/family/consents/${link.id}/revoke`, {})).status, 200);
    assert.equal((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.senior, 'POST', `/api/family/links/${link.id}/revoke`, {})).status, 200);
    assert.equal((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.family, 'POST', `/api/family/links/${link.id}/recommendations`, { tutorialId: 'aumentar-letras' })).status, 403);
    const newInvite = await request(clients.senior, 'POST', '/api/family/invites', {});
    assert.equal((await request(clients.family, 'POST', '/api/family/invites/redeem', { code: newInvite.body.code })).status, 200);
    assert.equal((await request(clients.senior, 'POST', `/api/family/links/${link.id}/approve`, {})).status, 200);
    assert.equal((await request(clients.family, 'GET', `/api/family/links/${link.id}/shared`)).status, 403);
    assert.equal((await request(clients.family, 'POST', '/api/family/logout', {})).status, 200);
    assert.equal((await request(clients.family, 'GET', '/api/family/state')).status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  }
});