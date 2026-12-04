'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const AxeBuilder = require('@axe-core/playwright').default;

test('segurança digital apresenta ajuda, três assuntos e as situações existentes', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    assert.equal(await page.locator('h1').textContent(), 'Aprenda a se proteger na internet');
    const buttons = page.locator('[data-action="safety-topic"]');
    assert.equal(await buttons.count(), 3);
    await page.locator('.safety-help summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.safety-help').evaluate((element) => element.open), true);
    assert.equal(await page.getByText('Uma senha é uma chave para entrar em uma conta.', { exact: false }).isVisible(), true);

    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    const homeResults = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(homeResults.violations, []);

    for (let index = 0; index < 3; index++) {
      const title = await buttons.nth(index).locator('strong').textContent();
      await buttons.nth(index).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('h1').textContent(), title);
      assert.equal(await page.locator('.guidance li').count(), 3);
      assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H1');
      const topicResults = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      assert.deepEqual(topicResults.violations, []);
      await page.locator('.back-link').click();
    }
    await page.locator('[data-action="safety-open"]').first().click();
    assert.equal(await page.locator('[data-action="safety-answer"]').count(), 2);
    await page.locator('[data-action="safety-answer"]').first().click();
    assert.equal(await page.locator('#safety-feedback').isVisible(), true);
    await page.locator('[data-action="education-complete"]').click();
    await page.locator('.back-link').click();
    assert.equal(await page.locator('h1').textContent(), 'Aprenda a se proteger na internet');
    await page.locator('[data-action="education-resume"][data-id="safety-whatsapp"]').click();
    assert.equal(await page.locator('h1').textContent(), 'Mensagem suspeita no WhatsApp');
    assert.equal(await page.locator('#safety-feedback').count(), 0);
  } finally {
    await browser.close();
  }
});

test('tutorial de senhas usa exemplos fictícios e permite praticar sem coletar senhas', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  const requests = [];
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-topic="criar-senhas"]').click();
    const saved = await page.evaluate(() => JSON.stringify(localStorage));
    page.on('request', (request) => {
      if (request.method() !== 'GET' || !request.url().startsWith('file:')) requests.push(request.url());
    });

    await page.getByRole('button', { name: /Vamos aprender a criar uma senha forte/ }).click();
    assert.equal(await page.locator('h1').textContent(), 'Vamos aprender a criar uma senha forte?');
    assert.match(await page.locator('.password-tutorial').textContent(), /fictícios e fracos/);
    assert.equal(await page.locator('.password-tutorial li').count(), 3);

    for (let step = 0; step < 3; step++) {
      assert.equal(await page.locator('#app input, #app textarea, #app [contenteditable]').count(), 0);
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      }
      const results = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      assert.deepEqual(results.violations, []);
      if (step < 2) await page.getByRole('button', { name: /Próxima etapa/ }).click();
    }

    const choices = page.locator('[data-action="password-answer"]');
    assert.equal(await choices.count(), 4);
    await choices.nth(1).focus();
    await page.keyboard.press('Enter');
    assert.match(await page.locator('#password-feedback').textContent(), /outras contas também podem ficar expostas/);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'password-feedback');
    await choices.first().click();
    assert.match(await page.locator('#password-feedback').textContent(), /Isso ajuda/);
    assert.equal(await choices.first().getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'Voltar', exact: true }).click();
    await page.getByRole('button', { name: /Próxima etapa/ }).click();
    assert.equal(await page.locator('#password-feedback').count(), 0);
    await page.getByRole('button', { name: /Concluir tutorial/ }).click();
    await page.getByRole('button', { name: /Vamos aprender a criar uma senha forte/ }).click();
    assert.match(await page.locator('.kicker').textContent(), /ETAPA 1 DE 3/);
    assert.deepEqual(requests, []);
    assert.equal(await page.evaluate(() => JSON.stringify(localStorage)), saved);
  } finally {
    await browser.close();
  }
});

test('guias de senhas e recuperação orientam sem acessar contas ou coletar dados', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  const requests = [];
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-topic="guardar-senhas"]').click();
    const saved = await page.evaluate(() => JSON.stringify(localStorage));
    page.on('request', (request) => {
      if (request.method() !== 'GET' || !request.url().startsWith('file:')) requests.push(request.url());
    });
    await page.locator('[data-guide="google"]').click();
    assert.equal(await page.locator('h1').textContent(), 'Como usar o Gerenciador de senhas do Google');
    await page.locator('[data-action="guide-next"]').click();
    assert.match(await page.locator('.guidance').textContent(), /compatibilidade/);
    for (const [platform, expected] of [['android', /Android/], ['iphone', /iPhone/], ['computador', /computador/], ['outro', /Outros navegadores/]]) {
      await page.locator(`[data-platform="${platform}"]`).focus();
      await page.keyboard.press('Enter');
      assert.match(await page.locator('.guidance').textContent(), expected);
      assert.equal(await page.locator(`[data-platform="${platform}"]`).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator(`[data-platform="${platform}"]`).evaluate((element) => element === document.activeElement), true);
    }
    await page.locator('[data-platform="iphone"]').click();
    await page.locator('[data-action="guide-next"]').click();
    assert.match(await page.locator('.guidance').textContent(), /Ajustes/);
    for (const heading of ['Salve quando o Google oferecer', 'Use o preenchimento automático', 'Consulte ou atualize uma senha salva', 'Proteja sua conta Google', 'Desconfie de pedidos inesperados']) {
      await page.locator('[data-action="guide-next"]').click();
      assert.equal(await page.locator('.guidance h2').textContent(), heading);
      assert.equal(await page.locator('#app input, #app textarea, #app [contenteditable]').count(), 0);
    }
    assert.match(await page.locator('.kicker').textContent(), /ETAPA 8 DE 8/);
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    const googleResults = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(googleResults.violations, []);
    await page.locator('[data-action="guide-exit"]').last().click();

    await page.locator('[data-guide="recovery"]').click();
    assert.equal(await page.locator('h1').textContent(), 'Esqueci minha senha. O que faço?');
    for (const heading of ['Abra o canal oficial', 'Confira o endereço', 'Procure a recuperação de senha', 'Siga as instruções oficiais', 'Crie uma nova senha', 'Atualize o gerenciador']) {
      await page.locator('[data-action="guide-next"]').click();
      assert.equal(await page.locator('.guidance h2').textContent(), heading);
      assert.equal(await page.locator('#app input, #app textarea, #app [contenteditable]').count(), 0);
      if (heading === 'Siga as instruções oficiais') assert.match(await page.locator('.guidance').textContent(), /Nunca forneça códigos.*nunca pague/);
    }
    assert.match(await page.locator('.kicker').textContent(), /ETAPA 7 DE 7/);
    await page.locator('[data-action="guide-previous"]').click();
    assert.equal(await page.locator('.guidance h2').textContent(), 'Crie uma nova senha');
    const recoveryResults = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(recoveryResults.violations, []);
    await page.locator('[data-action="guide-exit"]').first().click();
    assert.equal(await page.locator('h1').textContent(), 'Aprender a guardar minhas senhas com segurança');
    assert.deepEqual(requests, []);
    assert.equal(await page.evaluate(() => JSON.stringify(localStorage)), saved);
  } finally {
    await browser.close();
  }
});

test('orientações para conferir notícias apresentam os seis passos sem afirmar que sinais provam falsidade', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-topic="noticias"]').click();
    await page.getByRole('button', { name: /Antes de compartilhar, confira!/ }).focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('h1').textContent(), 'Antes de compartilhar, confira!');
    assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H1');
    const expected = [
      ['Confira a fonte', /veículo.*instituição.*autor.*publicação original/],
      ['Confira a data', /antiga.*atual/],
      ['Leia além do título', /título.*exagerado.*conteúdo completo/i],
      ['Procure outras fontes confiáveis', /jornalísticos.*instituições reconhecidas/],
      ['Confira imagens e vídeos', /antigo.*fora de contexto.*alterado.*publicação original/],
      ['Desconfie de mensagens alarmantes', /compartilhe antes que apaguem.*promessas extraordinárias.*pedidos urgentes.*não provam/s]
    ];
    for (let index = 0; index < expected.length; index++) {
      assert.equal(await page.locator('.guidance h2').textContent(), `Passo ${index + 1} — ${expected[index][0]}`);
      assert.match(await page.locator('.guidance').textContent(), expected[index][1]);
      if (index < expected.length - 1) await page.locator('[data-action="news-next"]').click();
    }
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    const results = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(results.violations, []);
    await page.locator('.back-link').click();
    assert.equal(await page.locator('h1').textContent(), 'Descobrir se uma notícia pode ser falsa');
    await page.locator('.back-link').click();
    assert.equal(await page.locator('h1').textContent(), 'Aprenda a se proteger na internet');
  } finally {
    await browser.close();
  }
});

test('atividade fictícia permite ouvir, responder e retomar sem salvar respostas', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: { width: 320, height: 900 } });
  await context.addInitScript(() => {
    window.spoken = [];
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
    Object.defineProperty(window, 'speechSynthesis', { value: {
      getVoices: () => [], cancel: () => {}, pause: () => {}, resume: () => {},
      speak: (utterance) => { window.spoken.push(utterance.text); if (utterance.onend) utterance.onend(); }
    } });
  });
  const page = await context.newPage();
  const sent = [];
  page.on('request', (request) => { if (request.method() !== 'GET') sent.push(request.url()); });
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-topic="noticias"]').click();
    await page.locator('[data-action="activity-start"]').click();
    assert.match(await page.locator('.flow-heading').textContent(), /inventadas|inventados/);
    await page.waitForFunction(() => {
      const image = document.querySelector('.education-image img');
      return image && image.complete && image.naturalWidth > 0;
    });
    assert.equal(await page.locator('[data-action="activity-answer"]').count(), 3);
    await page.getByRole('button', { name: 'Ouvir instrução' }).click();
    await page.getByRole('button', { name: 'Repetir áudio' }).click();
    assert.equal(await page.evaluate(() => window.spoken.length), 2);
    assert.match(await page.evaluate(() => window.spoken[0]), /Mensagem fictícia/);
    await page.locator('.education-tools summary').click();
    assert.equal(await page.locator('.education-tools details').evaluate((element) => element.open), true);
    await page.locator('[data-action="activity-answer"]').nth(1).click();
    assert.match(await page.locator('#news-feedback').textContent(), /aparência não comprova/);
    assert.match(await page.locator('#news-feedback').textContent(), /Informação confirmada pelas fontes consultadas/);
    await page.locator('[data-action="activity-next"]').click();
    await page.locator('[data-action="activity-answer"]').first().click();
    assert.match(await page.locator('#news-feedback').textContent(), /Informação desmentida por evidências confiáveis/);
    assert.equal(await page.evaluate(() => localStorage.getItem('conecta60-education-progress')), null);
    await page.locator('[data-action="education-save"]').click();
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('conecta60-education-progress'))), { activity: { step: 1, completed: false } });
    await page.reload();
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-action="education-resume"][data-id="activity"]').click();
    assert.match(await page.locator('.flow-heading').textContent(), /EXEMPLO FICTÍCIO 2 DE 3/);
    assert.equal(await page.locator('#news-feedback').count(), 0);
    await page.locator('[data-action="activity-next"]').click();
    await page.locator('[data-action="activity-answer"]').nth(2).click();
    assert.match(await page.locator('#news-feedback').textContent(), /Informação que ainda não foi confirmada/);
    assert.match(await page.locator('#news-feedback').textContent(), /Pessoas conhecidas também podem receber informações incorretas/);
    await page.locator('[data-action="education-complete"]').click();
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('conecta60-education-progress'))), { activity: { step: 2, completed: true } });
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    const result = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(result.violations, []);
    await page.setViewportSize({ width: 320, height: 900 });
    await page.evaluate(() => { document.documentElement.style.fontSize = '180%'; document.documentElement.classList.add('high-contrast'); });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    const contrast = await new AxeBuilder({ page }).include('.safety-flow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    assert.deepEqual(contrast.violations, []);
    await page.locator('.brand').click();
    await page.locator('[data-action="safety"]').click();
    assert.match(await page.locator('[data-action="education-resume"][data-id="activity"]').textContent(), /concluído/);
    await page.locator('[data-action="education-delete"][data-id="activity"]').click();
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('conecta60-education-progress'))), {});
    assert.deepEqual(sent, []);
  } finally {
    await browser.close();
  }
});

test('avisa quando não consegue salvar e abre a ajuda oficial somente ao selecionar o link', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.route('https://**', (route) => route.abort());
    await page.route('https://support.google.com/chrome/answer/95606?hl=pt-BR', (route) => route.fulfill({ contentType: 'text/html', body: '<title>Ajuda simulada</title>' }));
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    await page.locator('[data-action="safety"]').click();
    await page.locator('[data-topic="guardar-senhas"]').click();
    await page.locator('[data-guide="google"]').click();
    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'conecta60-education-progress') throw new Error('armazenamento bloqueado');
        return original.call(this, key, value);
      };
    });
    await page.locator('[data-action="education-save"]').click();
    assert.match(await page.locator('.education-tools .save-status').textContent(), /Não foi possível salvar/);
    assert.equal(await page.evaluate(() => localStorage.getItem('conecta60-education-progress')), null);
    await page.getByRole('link', { name: 'Consultar a ajuda oficial do Google sobre senhas' }).click();
    assert.equal(page.url(), 'https://support.google.com/chrome/answer/95606?hl=pt-BR');
    assert.equal(await page.title(), 'Ajuda simulada');
  } finally {
    await browser.close();
  }
});

test('tutoriais prioritários oferecem ajuda, imagem e progresso local explícito', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.route('https://**', (route) => route.abort());
    await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
    for (const [topic, action, id] of [['criar-senhas', 'password-start', 'password'], ['guardar-senhas', 'guide-start', 'google'], ['noticias', 'news-guide', 'news']]) {
      await page.locator('[data-action="safety"]').click();
      await page.locator(`[data-topic="${topic}"]`).click();
      await page.locator(`[data-action="${action}"]`).first().click();
      assert.equal(await page.locator('.education-image img').evaluate((image) => image.complete && image.naturalWidth > 0), true);
      assert.equal(await page.getByRole('button', { name: 'Ouvir instrução' }).count(), 1);
      assert.equal(await page.getByRole('button', { name: 'Repetir áudio' }).count(), 1);
      assert.equal(await page.locator('.education-tools summary').textContent(), 'Preciso de ajuda');
      await page.locator('[data-action="education-save"]').click();
      assert.equal(await page.evaluate((key) => JSON.parse(localStorage.getItem('conecta60-education-progress'))[key].step, id), 0);
      if (id === 'google') assert.equal(await page.locator('.guidance a').getAttribute('href'), 'https://support.google.com/chrome/answer/95606?hl=pt-BR');
      await page.locator('.brand').click();
    }
    await page.locator('[data-action="safety"]').click();
    assert.equal(await page.locator('[data-action="education-resume"]').count(), 3);
    await page.locator('[data-action="education-resume"][data-id="google"]').click();
    assert.equal(await page.locator('h1').textContent(), 'Como usar o Gerenciador de senhas do Google');
  } finally {
    await browser.close();
  }
});
