'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const { app, pool } = require('../family-server');

test('Firebase inicializa e Analytics depende de consentimento', async () => {
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const requests = [];
  await page.route('https://**', async (route) => {
    const url = route.request().url();
    if (/firebase|googletagmanager|google-analytics/.test(url)) requests.push(url);
    if (url.startsWith('https://firebase.googleapis.com/')) return route.fulfill({ json: { appId: '1:112503967995:web:bf38896cdeb0c7cba9a05e', measurementId: 'G-4ZBT8YDK5J' }, headers: { 'Access-Control-Allow-Origin': '*' } });
    if (url.startsWith('https://firebaseinstallations.googleapis.com/')) return route.abort();
    if (url.startsWith('https://www.googletagmanager.com/')) return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    return route.abort();
  });
  try {
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.ConectaFirebase?.app?.options?.projectId === 'conecta-60-mais');
    assert.equal(requests.length, 0);
    assert.equal(await page.locator('#analytics-consent').isChecked(), false);
    assert.equal(await page.evaluate(() => window['ga-disable-G-4ZBT8YDK5J']), true);
    await page.locator('.privacy-settings summary').click();
    await page.locator('#analytics-consent').check();
    await page.getByText('Estatísticas ativadas neste navegador.').waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('conecta60-analytics-consent')), 'yes');
    assert.equal(await page.evaluate(() => window['ga-disable-G-4ZBT8YDK5J']), false);
    await page.locator('#analytics-consent').uncheck();
    await page.getByText('Estatísticas desativadas.').waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('conecta60-analytics-consent')), 'no');
    assert.equal(await page.evaluate(() => window['ga-disable-G-4ZBT8YDK5J']), true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.ConectaFirebase?.app?.options?.projectId === 'conecta-60-mais');
    assert.equal(await page.locator('#analytics-consent').isChecked(), false);
    await page.locator('[data-action="family"]').click();
    await page.locator('#family-auth-form').waitFor();
    const viewport = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.equal(viewport.width, viewport.scroll);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  }
});

test('arquivo local mantém instruções e explica limitação do Analytics', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.ConectaFirebase?.app?.options?.projectId === 'conecta-60-mais');
    await page.locator('.privacy-settings summary').click();
    await page.locator('#analytics-consent').click();
    await page.getByText('Para usar estatísticas, abra o aplicativo pelo servidor local.').waitFor();
    assert.equal(await page.locator('#analytics-consent').isChecked(), false);
    assert.equal(await page.locator('[data-action="practice"]').count(), 1);
    await page.locator('.accessibility-settings summary').click();
    for (let count = 0; count < 4; count++) await page.locator('[data-setting="larger"]').click();
    const viewport = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.equal(viewport.width, viewport.scroll);
  } finally {
    await browser.close();
  }
});