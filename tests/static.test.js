'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { app, pool } = require('../family-server');

test('servidor autenticado usa ícones locais e restringe scripts externos', async () => {
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const page = await fetch(base);
    const html = await page.text();
    assert.ok(html.includes('/vendor/lucide.min.js'));
    assert.ok(!html.includes('https://unpkg.com'));
    assert.match(page.headers.get('content-security-policy'), /script-src 'self'/);
    assert.ok(!page.headers.get('content-security-policy').includes('unpkg.com'));
    assert.equal((await fetch(`${base}/vendor/lucide.min.js`)).status, 200);
    assert.equal((await fetch(`${base}/news-activity.js`)).status, 200);
    assert.equal((await fetch(`${base}/images/senhas.svg`)).status, 200);
    assert.equal((await fetch(`${base}/family-server.js`)).status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  }
});