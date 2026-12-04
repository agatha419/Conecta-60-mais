'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

test('build do Hosting publica apenas arquivos previstos e desativa recursos de servidor', async () => {
  const root = path.join(__dirname, '..');
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'conecta-hosting-'));
  const files = ['build-hosting.js', 'index.html', 'styles.css', 'tutorials.js', 'safety-lessons.js', 'news-activity.js', 'catalog.js', 'assistant.js', 'family.js', 'firebase.bundle.js', 'accessibility.js', 'app.js'];
  let browser;
  try {
    for (const file of files) fs.copyFileSync(path.join(root, file), path.join(fixture, file));
    fs.cpSync(path.join(root, 'images'), path.join(fixture, 'images'), { recursive: true });
    const build = () => spawnSync(process.execPath, [path.join(fixture, 'build-hosting.js')], { encoding: 'utf8' });
    const first = build();
    assert.equal(first.status, 0, first.stderr);
    const output = path.join(fixture, 'hosting-public');
    assert.deepEqual(fs.readdirSync(output).sort(), [...files.filter((file) => file !== 'build-hosting.js'), 'images'].sort());
    assert.deepEqual(fs.readdirSync(path.join(output, 'images')).sort(), ['configuracoes.svg', 'letras.svg', 'senhas.svg', 'situacao-ficticia.svg', 'tela.svg']);

    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
    const page = await browser.newPage();
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(output, 'index.html')).href);
    assert.equal(await page.locator('[data-action="family"]').count(), 0);
    await page.locator('[data-action="cellphone"]').click();
    await page.locator('[data-action="select-tutorial"]').first().click();
    await page.locator('input[name="brand"]').first().check();
    await page.locator('input[name="os"]').first().check();
    await page.locator('#device-form button[type="submit"]').click();
    await page.locator('[data-action="help"]').click();
    assert.equal(await page.locator('.help-content').count(), 1);
    assert.equal(await page.locator('.ai-help').count(), 0);
    assert.equal(await page.locator('.illustration img').evaluate((image) => image.complete && image.naturalWidth > 0), true);

    fs.writeFileSync(path.join(output, 'privado.txt'), 'privado');
    const second = build();
    assert.notEqual(second.status, 0);
    assert.match(second.stderr, /Arquivo inesperado/);
  } finally {
    if (browser) await browser.close();
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});
