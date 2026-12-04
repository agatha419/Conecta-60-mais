'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { chromium } = require('playwright-core');

test('pessoa e familiar controlam vínculo e compartilhamento pela interface', async () => {
  assert.match(process.env.DB_NAME || '', /_test$/, 'Use um banco de testes separado.');
  const { app, pool } = require('../family-server');
  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const seniorContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const familyContext = await browser.newContext();
  const senior = await seniorContext.newPage();
  const family = await familyContext.newPage();
  const suffix = crypto.randomBytes(5).toString('hex');

  async function openArea(page) {
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-action="family"]').click();
    await page.locator('#family-auth-form').waitFor();
  }
  async function register(page, prefix, role) {
    await page.getByRole('button', { name: 'Criar minha conta' }).click();
    await page.getByLabel('Seu nome').fill(prefix);
    await page.getByLabel('Tipo de conta').selectOption(role);
    await page.getByLabel('Nome de usuário').fill(`${prefix.toLowerCase()}_${suffix}`);
    await page.getByLabel('Senha').fill('senha-de-teste-123');
    await page.getByRole('button', { name: 'Criar conta', exact: true }).click();
    await page.getByText('Conta criada. Agora entre com seus dados.').waitFor();
    await page.getByLabel('Nome de usuário').fill(`${prefix.toLowerCase()}_${suffix}`);
    await page.getByLabel('Senha').fill('senha-de-teste-123');
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await page.locator('.family-account').waitFor();
  }
  async function refreshArea(page) {
    await page.locator('[data-action="home"]').click();
    await page.locator('[data-action="family"]').click();
    await page.locator('.family-account').waitFor();
  }

  try {
    await senior.route('https://**', (route) => route.abort());
    await family.route('https://**', (route) => route.abort());
    await openArea(senior);
    await register(senior, 'Pessoa', 'senior');
    await openArea(family);
    await register(family, 'Familiar', 'family');
    await senior.getByRole('button', { name: 'Criar convite' }).click();
    await senior.locator('.family-invite p').waitFor();
    const code = await senior.locator('.family-invite p').innerText();
    await family.getByLabel('Código do convite').fill(code);
    await family.getByRole('button', { name: 'Enviar pedido de vínculo' }).click();
    await family.getByText('Aguardando confirmação').waitFor();
    await refreshArea(senior);
    await senior.getByRole('button', { name: 'Confirmar vínculo' }).click();
    await senior.getByRole('button', { name: 'Autorizar compartilhamento' }).waitFor();
    await senior.evaluate(() => localStorage.setItem('conecta60-progress', JSON.stringify({ tutorialId: 'aumentar-letras-ios', step: 1 })));
    await senior.getByLabel('Incluir a etapa salva deste tutorial neste navegador').check();
    await senior.getByRole('button', { name: 'Compartilhar minha escolha' }).click();
    await senior.getByText('Sua escolha foi salva. Somente familiares autorizados podem vê-la.').waitFor();
    await refreshArea(family);
    await family.getByRole('button', { name: 'Ver compartilhamento' }).click();
    await family.getByText('Esta pessoa ainda não autorizou o compartilhamento ou encerrou o vínculo.').waitFor();
    assert.equal(await family.locator('.family-shared-view').count(), 0);
    await senior.getByRole('button', { name: 'Autorizar compartilhamento' }).click();
    await senior.getByText('Compartilhamento autorizado para este familiar.').waitFor();
    await refreshArea(family);
    await family.getByRole('button', { name: 'Ver compartilhamento' }).click();
    await family.locator('.family-shared-view').getByText('Aumentar o tamanho das letras · etapa 2 de 3').waitFor();
    await family.getByRole('button', { name: 'Enviar recomendação' }).click();
    await family.getByText('Recomendação enviada. A pessoa decide se deseja aceitá-la.').waitFor();
    await refreshArea(senior);
    await senior.getByRole('button', { name: 'Aceitar', exact: true }).click();
    await senior.getByRole('button', { name: 'Abrir tutorial aceito' }).waitFor();
    await senior.getByRole('button', { name: 'Desativar compartilhamento' }).click();
    await senior.getByText('Compartilhamento desativado para este familiar.').waitFor();
    await family.getByRole('button', { name: 'Ver compartilhamento' }).click();
    await family.getByText('Esta pessoa ainda não autorizou o compartilhamento ou encerrou o vínculo.').waitFor();
    assert.equal(await family.locator('.family-shared-view').count(), 0);
    await senior.getByRole('button', { name: 'Desvincular' }).click();
    await senior.getByText('Vínculo encerrado e acesso ao compartilhamento revogado.').waitFor();
    await senior.locator('.accessibility-settings summary').click();
    for (let count = 0; count < 4; count++) await senior.locator('[data-setting="larger"]').click();
    const viewport = await senior.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.equal(viewport.width, viewport.scroll);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  }
});