(() => {
  const root = document.getElementById('admin-app');
  const state = { admin: null, page: 'login', tutorials: [], model: null, message: '', previewStep: 0 };
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const labels = { draft: 'Rascunho', review: 'Em revisão', published: 'Publicado', outdated: 'Desatualizado' };
  const newStep = () => ({ title: '', text: '', audioText: '', image: '', imageAlt: '', help: '' });
  const newModel = () => ({ title: '', description: '', task: '', category: '', difficulty: 'Fácil', brand: '', model: '', operatingSystem: '', version: '', compatibility: 'generic', status: 'draft', lastReviewed: '', keywords: [], steps: [newStep()] });
  const choice = (value, label, current) => `<option value="${escape(value)}" ${value === current ? 'selected' : ''}>${escape(label)}</option>`;

  async function api(endpoint, method = 'GET', body) {
    const form = body instanceof FormData;
    const response = await fetch(`/api/admin${endpoint}`, { method, headers: body === undefined || form ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : form ? body : JSON.stringify(body) });
    let data;
    try { data = await response.json(); } catch (error) { throw new Error('O serviço administrativo está indisponível.'); }
    if (!response.ok) throw new Error(data.error || 'Não foi possível concluir a operação.');
    return data;
  }
  function show() {
    let content;
    if (!state.admin) content = `<div class="admin-heading"><span class="kicker">ACESSO RESTRITO</span><h1>Painel administrativo</h1><p>Entre com sua conta administrativa para gerenciar tutoriais. As contas são criadas pelo responsável no terminal, conforme a documentação.</p></div><form id="admin-login" class="family-form"><label>Usuário administrativo<input name="username" autocomplete="username" required></label><label>Senha<input name="password" type="password" autocomplete="current-password" required></label><button class="button primary" type="submit">${icon('log-in')} Entrar</button></form>`;
    else if (state.page === 'list') content = list();
    else if (state.page === 'preview') content = preview();
    else content = editor();
    root.innerHTML = `<div class="admin-status" role="status" tabindex="-1">${escape(state.message)}</div>${content}`.replace(/src="\/media\/([a-f0-9]{64}\.webp)"/g, 'src="/api/admin/media/$1"');
    root.querySelectorAll('.admin-image input[type="file"]').forEach((input) => {
      input.classList.add('sr-only');
      const label = document.createElement('span'); label.className = 'button secondary admin-file-button'; label.setAttribute('aria-hidden', 'true'); label.textContent = 'Escolher imagem'; input.after(label);
    });
    if (state.page === 'preview' && state.model?.steps[state.previewStep]?.audioText && state.model.steps[state.previewStep].audioText !== state.model.steps[state.previewStep].text) {
      const transcript = document.createElement('p'); transcript.textContent = `Texto do áudio: ${state.model.steps[state.previewStep].audioText}`; root.querySelector('.admin-preview > div')?.append(transcript);
    }
    if (window.lucide) window.lucide.createIcons();
    if (state.message) root.querySelector('.admin-status').focus({ preventScroll: true });
  }
  function list() {
    return `<div class="admin-toolbar"><div class="admin-heading"><span class="kicker">CONTEÚDO</span><h1>Tutoriais</h1><p>Organize, revise e publique as orientações.</p></div><div class="admin-actions"><button class="button primary" data-admin="new">${icon('plus')} Novo tutorial</button><button class="button secondary" data-admin="logout">${icon('log-out')} Sair</button></div></div><div class="admin-list">${state.tutorials.length ? state.tutorials.map((tutorial) => `<div class="admin-item"><div><strong>${escape(tutorial.title || 'Sem título')}</strong><span>${escape(tutorial.category || 'Sem categoria')} · ${escape(labels[tutorial.status])} · Revisão: ${escape(tutorial.lastReviewed || 'não informada')}</span><span>${tutorial.steps.filter((step) => !step.image).length ? `${tutorial.steps.filter((step) => !step.image).length} etapa(s) precisam de imagem` : 'Imagens informadas'}</span></div><button class="button secondary" data-admin="edit" data-id="${escape(tutorial.id)}">${icon('pencil')} Editar</button></div>`).join('') : '<p>Nenhum tutorial cadastrado.</p>'}</div>`;
  }
  function stepEditor(step, index) {
    return `<section class="admin-step" data-step="${index}"><div class="admin-step-heading"><h3>Etapa ${index + 1}</h3><div class="admin-step-actions"><button type="button" class="icon-button" data-admin="up" data-index="${index}" title="Mover etapa para cima" aria-label="Mover etapa ${index + 1} para cima" ${index === 0 ? 'disabled' : ''}>${icon('arrow-up')}</button><button type="button" class="icon-button" data-admin="down" data-index="${index}" title="Mover etapa para baixo" aria-label="Mover etapa ${index + 1} para baixo" ${index === state.model.steps.length - 1 ? 'disabled' : ''}>${icon('arrow-down')}</button><button type="button" class="icon-button" data-admin="remove-step" data-index="${index}" title="Remover etapa" aria-label="Remover etapa ${index + 1}">${icon('trash-2')}</button></div></div><div class="admin-fields"><label>Título da etapa<input name="stepTitle" maxlength="160" value="${escape(step.title)}"></label><label>Instrução<textarea name="stepText" maxlength="2000" rows="3">${escape(step.text)}</textarea></label><label>Texto do áudio<textarea name="stepAudio" maxlength="2000" rows="3">${escape(step.audioText)}</textarea></label><label>Ajuda opcional<textarea name="stepHelp" maxlength="2000" rows="2">${escape(step.help)}</textarea></label><div class="admin-image"><strong>Imagem da etapa</strong>${step.image ? `<img src="${escape(step.image)}" alt="${escape(step.imageAlt || 'Imagem adicionada para a etapa')}"><span>Imagem adicionada</span><button type="button" class="text-button" data-admin="remove-image" data-index="${index}">${icon('trash-2')} Remover imagem</button>` : '<span class="admin-warning">Esta etapa precisa de imagem.</span>'}<label>Adicionar imagem PNG, JPEG ou WebP (até 4 MB)<input type="file" accept="image/png,image/jpeg,image/webp" data-upload="${index}"></label><label>Descrição da imagem para acessibilidade<input name="stepImageAlt" maxlength="500" value="${escape(step.imageAlt)}"></label></div></div></section>`;
  }
  function editor() {
    const item = state.model;
    return `<div class="admin-toolbar"><div class="admin-heading"><span class="kicker">EDITOR DE TUTORIAL</span><h1>${item.id ? 'Editar tutorial' : 'Novo tutorial'}</h1><p>Salve como rascunho enquanto prepara o conteúdo.</p></div><button class="button secondary" data-admin="list">${icon('arrow-left')} Voltar à lista</button></div><form id="admin-editor"><div class="admin-fields admin-grid"><label>Título<input name="title" maxlength="160" value="${escape(item.title)}"></label><label>Categoria<input name="category" maxlength="80" value="${escape(item.category)}"></label><label class="admin-wide">Descrição<textarea name="description" maxlength="2000" rows="3">${escape(item.description)}</textarea></label><label class="admin-wide">Tarefa ensinada<input name="task" maxlength="160" value="${escape(item.task)}"></label><label>Palavras de busca, separadas por vírgula<input name="keywords" value="${escape(item.keywords.join(', '))}"></label><label>Dificuldade<input name="difficulty" maxlength="40" value="${escape(item.difficulty)}"></label><label>Marca<input name="brand" maxlength="100" value="${escape(item.brand)}" placeholder="Opcional"></label><label>Modelo<input name="model" maxlength="100" value="${escape(item.model)}" placeholder="Opcional"></label><label>Sistema operacional<select name="operatingSystem">${choice('', 'Selecione', item.operatingSystem)}${choice('Android', 'Android', item.operatingSystem)}${choice('iOS', 'iOS', item.operatingSystem)}</select></label><label>Versão do sistema<input name="version" maxlength="100" value="${escape(item.version)}" placeholder="Opcional"></label><label>Compatibilidade<select name="compatibility">${choice('generic', 'Genérica', item.compatibility)}${choice('partial', 'Parcial', item.compatibility)}${choice('specific', 'Específica', item.compatibility)}</select></label><label>Última revisão<input type="date" name="lastReviewed" value="${escape(item.lastReviewed)}"></label><label>Status<select name="status">${Object.entries(labels).map(([value, label]) => choice(value, label, item.status)).join('')}</select></label></div><div class="admin-section-heading"><h2>Etapas em ordem</h2><button class="button secondary" type="button" data-admin="add-step">${icon('plus')} Adicionar etapa</button></div><div class="admin-steps">${item.steps.map(stepEditor).join('')}</div><div class="admin-actions admin-bottom"><button class="button primary" type="submit">${icon('save')} Salvar tutorial</button><button class="button secondary" type="button" data-admin="preview">${icon('eye')} Visualizar prévia</button></div></form>`;
  }
  function preview() {
    const item = state.model;
    const step = item.steps[state.previewStep];
    return `<div class="admin-toolbar"><div class="admin-heading"><span class="kicker">PRÉVIA DO EDITOR</span><h1>${escape(item.title || 'Tutorial sem título')}</h1><p>${escape(item.description || 'Sem descrição.')}</p></div><button class="button secondary" data-admin="back-editor">${icon('arrow-left')} Voltar ao editor</button></div>${step ? `<div class="admin-preview"><div><span class="step-number">ETAPA ${state.previewStep + 1} DE ${item.steps.length}</span><h2>${escape(step.title || 'Etapa sem título')}</h2><p>${escape(step.text || 'Sem instrução.')}</p><button class="button secondary" data-admin="preview-audio" ${step.audioText ? '' : 'disabled'}>${icon('volume-2')} Ouvir áudio</button></div><div class="illustration">${step.image ? `<img src="${escape(step.image)}" alt="${escape(step.imageAlt)}">` : '<p>Esta etapa precisa de imagem.</p>'}</div></div><div class="step-navigation"><button class="button secondary" data-admin="preview-previous" ${state.previewStep === 0 ? 'disabled' : ''}>${icon('arrow-left')} Etapa anterior</button><button class="button secondary" data-admin="preview-next" ${state.previewStep >= item.steps.length - 1 ? 'disabled' : ''}>Próxima etapa ${icon('arrow-right')}</button></div>` : '<p>Adicione uma etapa para visualizar a prévia.</p>'}`;
  }
  function collect() {
    const form = document.getElementById('admin-editor');
    if (!form) return;
    const data = new FormData(form);
    for (const key of ['title', 'description', 'task', 'category', 'difficulty', 'brand', 'model', 'operatingSystem', 'version', 'compatibility', 'status', 'lastReviewed']) state.model[key] = data.get(key);
    state.model.keywords = String(data.get('keywords')).split(',').map((item) => item.trim()).filter(Boolean);
    state.model.steps = [...form.querySelectorAll('.admin-step')].map((element, index) => {
      const read = (name) => element.querySelector(`[name="${name}"]`).value;
      return { title: read('stepTitle'), text: read('stepText'), audioText: read('stepAudio'), help: read('stepHelp'), imageAlt: read('stepImageAlt'), image: state.model.steps[index].image };
    });
  }
  async function refresh() { state.tutorials = (await api('/tutorials')).tutorials; }
  async function run(button, callback) {
    button.disabled = true;
    try { await callback(); } catch (error) { state.message = error.message || 'Não foi possível concluir a operação.'; show(); }
    finally { if (button.isConnected) button.disabled = false; }
  }
  root.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector('button[type="submit"]');
    run(button, async () => {
      if (form.id === 'admin-login') {
        const data = new FormData(form);
        const result = await api('/login', 'POST', { username: data.get('username'), password: data.get('password') });
        state.admin = (await api('/me')).admin; await refresh(); state.page = 'list'; state.message = result.message;
      } else if (form.id === 'admin-editor') {
        collect();
        const result = await api(state.model.id ? `/tutorials/${encodeURIComponent(state.model.id)}` : '/tutorials', state.model.id ? 'PUT' : 'POST', state.model);
        state.model.id = result.id || state.model.id;
        await refresh(); state.message = result.message; state.page = 'list';
      }
      show();
    });
  });
  root.addEventListener('change', (event) => {
    if (!event.target.matches('[data-upload]') || !event.target.files.length) return;
    const input = event.target;
    const index = Number(input.dataset.upload);
    collect();
    const data = new FormData(); data.append('image', input.files[0]);
    run(input, async () => { const result = await api('/images', 'POST', data); state.model.steps[index].image = result.image; state.message = 'Imagem adicionada. Informe sua descrição.'; show(); });
  });
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-admin]');
    if (!button) return;
    const action = button.dataset.admin;
    if (['add-step', 'remove-step', 'up', 'down', 'remove-image', 'preview', 'list'].includes(action)) collect();
    if (action === 'new') { state.model = newModel(); state.page = 'edit'; }
    if (action === 'edit') { state.model = structuredClone(state.tutorials.find((item) => item.id === button.dataset.id)); state.page = 'edit'; }
    if (action === 'list') { state.page = 'list'; }
    if (action === 'add-step') { if (state.model.steps.length >= 30) { state.message = 'O limite é de 30 etapas.'; show(); return; } state.model.steps.push(newStep()); }
    if (action === 'remove-step') state.model.steps.splice(Number(button.dataset.index), 1);
    if (action === 'remove-image') state.model.steps[Number(button.dataset.index)].image = '';
    if (action === 'up' || action === 'down') { const index = Number(button.dataset.index); const target = index + (action === 'up' ? -1 : 1); [state.model.steps[index], state.model.steps[target]] = [state.model.steps[target], state.model.steps[index]]; }
    if (action === 'preview') { state.page = 'preview'; state.previewStep = 0; }
    if (action === 'back-editor') state.page = 'edit';
    if (action === 'preview-previous') state.previewStep--;
    if (action === 'preview-next') state.previewStep++;
    if (action === 'preview-audio') { if (!window.ConectaAccessibility.get().audioEnabled) { state.message = 'Ative o áudio nas opções de acessibilidade para ouvir.'; show(); } else if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) { window.speechSynthesis.cancel(); const speech = new SpeechSynthesisUtterance(state.model.steps[state.previewStep].audioText); speech.lang = 'pt-BR'; speech.rate = 0.85; window.speechSynthesis.speak(speech); } else { state.message = 'O áudio não está disponível neste navegador.'; show(); } return; }
    if (action === 'logout') { run(button, async () => { const result = await api('/logout', 'POST', {}); state.admin = null; state.model = null; state.page = 'login'; state.message = result.message; show(); }); return; }
    state.message = ''; show();
    const target = action === 'add-step' ? root.querySelector('.admin-step:last-child input') : action === 'up' || action === 'down' ? root.querySelector(`[data-admin="${action}"][data-index="${Number(button.dataset.index) + (action === 'up' ? -1 : 1)}"]:not(:disabled)`) : null;
    if (target) target.focus(); else { const heading = root.querySelector('h1'); if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); } window.scrollTo(0, 0); }
  });
  api('/me').then(async (result) => { state.admin = result.admin; if (state.admin) { await refresh(); state.page = 'list'; } show(); }).catch(() => { state.message = 'O serviço administrativo está indisponível.'; show(); });
})();