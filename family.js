(() => {
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const tutorialFor = (id) => window.TUTORIALS.find((item) => item.id === id);
  const titleFor = (id) => tutorialFor(id)?.title || 'Tutorial indisponível';
  const auditNames = { invite_created: 'Convite criado', invite_redeemed: 'Convite utilizado', link_approved: 'Vínculo confirmado', link_revoked: 'Vínculo encerrado', sharing_enabled: 'Compartilhamento autorizado', sharing_disabled: 'Compartilhamento desativado', tutorial_shared: 'Tutorial compartilhado', tutorial_unshared: 'Tutorial retirado do compartilhamento' };

  window.mountFamily = (container) => {
    const view = { user: null, data: null, catalog: [], page: 'login', message: '', invite: '', sharedByLink: {}, accepted: '' };
    const heading = `<div class="flow-heading family-heading"><span class="kicker">FAMÍLIA E APOIO</span><h1>Apoio com respeito e autonomia</h1><p>Você escolhe com quem se conecta e o que deseja compartilhar.</p></div>`;
    const note = `<div class="family-privacy">${icon('shield-check')} <span>Senhas, mensagens, dados bancários e informações de outros aplicativos não são compartilhados.</span></div>`;
    const options = () => view.catalog.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.title)}</option>`).join('');

    async function api(url, method = 'GET', body) {
      const response = await fetch(`/api/family${url}`, { method, headers: body === undefined ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
      let data;
      try { data = await response.json(); } catch (error) { throw new Error('O serviço de família não está disponível.'); }
      if (!response.ok) throw new Error(data.error || 'Não foi possível concluir. Tente novamente.');
      return data;
    }
    function show() {
      if (!container.isConnected) return;
      const restoreHeadingFocus = container.contains(document.activeElement) && document.activeElement.matches('h1');
      let content;
      if (view.page === 'unavailable') {
        content = `<div class="family-empty"><h2>Área de família indisponível</h2><p>O serviço de contas precisa estar configurado e conectado ao banco de dados. Seus tutoriais continuam disponíveis.</p></div>`;
      } else if (!view.user) {
        const register = view.page === 'register';
        content = `<div class="family-auth"><h2>${register ? 'Criar uma conta' : 'Entrar na sua conta'}</h2><p>${register ? 'Cada pessoa precisa de sua própria conta.' : 'Entre para cuidar dos seus vínculos e escolhas.'}</p><form id="family-auth-form" class="family-form">${register ? `<label>Seu nome<input name="name" autocomplete="name" minlength="2" maxlength="80" required></label><label>Tipo de conta<select name="role" required><option value="senior">Pessoa que aprende</option><option value="family">Familiar ou pessoa de apoio</option></select></label>` : ''}<label>Nome de usuário<input name="username" autocomplete="username" minlength="3" maxlength="64" pattern="[a-z0-9._-]+" required></label>${register ? '<p class="family-hint">Use letras minúsculas sem acento, números, ponto, traço ou sublinhado.</p>' : ''}<label>Senha<input name="password" type="password" autocomplete="${register ? 'new-password' : 'current-password'}" ${register ? 'minlength="10" maxlength="72"' : 'maxlength="128"'} required></label>${register ? '<p class="family-hint">Escolha uma senha com pelo menos 10 caracteres.</p>' : ''}<button class="button primary" type="submit">${register ? 'Criar conta' : 'Entrar'}</button></form><button class="text-button" data-family-action="${register ? 'login-page' : 'register-page'}">${register ? 'Já tenho uma conta' : 'Criar minha conta'}</button></div>`;
      } else {
        content = `<div class="family-account"><span>${icon('user-round')} ${escapeHtml(view.user.display_name)} <small>${view.user.role === 'senior' ? 'Pessoa que aprende' : 'Familiar ou apoio'}</small></span><button class="button secondary" data-family-action="logout">${icon('log-out')} Sair da conta</button></div>${view.user.role === 'senior' ? seniorDashboard() : familyDashboard()}`;
      }
      container.innerHTML = `${heading}${note}<div class="family-message" role="status" aria-live="polite" tabindex="-1">${escapeHtml(view.message)}</div>${content}`;
      if (window.lucide) window.lucide.createIcons();
      if (view.message && view.message !== 'Carregando...') container.querySelector('.family-message').focus({ preventScroll: true });
      else if (restoreHeadingFocus) { const title = container.querySelector('h1'); title.tabIndex = -1; title.focus({ preventScroll: true }); }
    }
    function seniorDashboard() {
      const links = view.data.links.map((link) => `<li class="family-row"><div><strong>${escapeHtml(link.display_name)}</strong><span>${link.status === 'pending' ? 'Aguardando sua confirmação' : link.sharing_enabled ? 'Compartilhamento autorizado' : 'Compartilhamento desativado'}</span></div><div class="family-row-actions">${link.status === 'pending' ? `<button class="button primary" data-family-action="approve" data-id="${link.id}">Confirmar vínculo</button>` : `<button class="button secondary" data-family-action="sharing" data-id="${link.id}" data-enabled="${!link.sharing_enabled}">${link.sharing_enabled ? 'Desativar compartilhamento' : 'Autorizar compartilhamento'}</button>`}<button class="button secondary" data-family-action="revoke" data-id="${link.id}">${link.status === 'pending' ? 'Recusar pedido' : 'Desvincular'}</button></div></li>`).join('');
      const shared = view.data.shared.map((item) => `<li class="family-row"><div><strong>${escapeHtml(titleFor(item.tutorial_id))}</strong><span>${item.step_index === null ? 'Apenas o tutorial' : `Etapa ${Number(item.step_index) + 1} de ${tutorialFor(item.tutorial_id)?.steps.length || '?'}`}</span></div><button class="button secondary" data-family-action="unshare" data-id="${escapeHtml(item.tutorial_id)}">Retirar do compartilhamento</button></li>`).join('');
      const recommendations = view.data.recommendations.map((item) => `<li class="family-row"><div><strong>${escapeHtml(titleFor(item.tutorial_id))}</strong><span>Recomendado por ${escapeHtml(item.display_name)}</span></div><div class="family-row-actions"><button class="button primary" data-family-action="accept" data-id="${item.id}" data-tutorial="${escapeHtml(item.tutorial_id)}">Aceitar</button><button class="button secondary" data-family-action="ignore" data-id="${item.id}">Ignorar</button></div></li>`).join('');
      const audit = view.data.audit.map((entry) => `<li>${escapeHtml(auditNames[entry.event_type] || 'Alteração de permissão')}${entry.subject_name ? `: ${escapeHtml(entry.subject_name)}` : ''}${entry.detail ? `: ${escapeHtml(titleFor(entry.detail))}` : ''} <span>Por ${escapeHtml(entry.actor_name)} · ${escapeHtml(new Date(entry.created_at).toLocaleString('pt-BR'))}</span></li>`).join('');
      return `<section class="family-section"><h2>Seus vínculos</h2><p>Crie um convite e entregue o código pessoalmente ou por um meio de confiança. Confira quem fez o pedido antes de confirmar. O convite vale por 24 horas e só pode ser usado uma vez.</p><button class="button secondary" data-family-action="invite">${icon('user-plus')} Criar convite</button>${view.invite ? `<div class="family-invite"><strong>Código do convite</strong><p>${escapeHtml(view.invite)}</p><span>Compartilhe apenas com a pessoa que você deseja convidar.</span></div>` : ''}<ul class="family-rows">${links || '<li class="family-muted">Nenhum vínculo ou pedido por enquanto.</li>'}</ul><p class="family-hint">Confirmar o vínculo não compartilha seus dados. Autorize separadamente cada familiar. Os tutoriais escolhidos abaixo serão visíveis a todos os familiares autorizados.</p></section><section class="family-section"><h2>O que você compartilha</h2><p>Escolha somente o tutorial e, se desejar, a etapa salva neste navegador. Não enviamos o modelo do celular nem outros dados do seu aparelho.</p><form class="family-form family-share-form" id="family-share-form"><label>Tutorial<select name="tutorialId" required>${options()}</select></label><label class="family-checkbox"><input type="checkbox" name="includeStep"> Incluir a etapa salva deste tutorial neste navegador</label><button class="button primary" type="submit">${icon('share-2')} Compartilhar minha escolha</button></form><ul class="family-rows">${shared || '<li class="family-muted">Você ainda não escolheu tutoriais para compartilhar.</li>'}</ul></section><section class="family-section"><h2>Recomendações para você</h2><p>Você decide se quer aceitar ou ignorar cada sugestão.</p><ul class="family-rows">${recommendations || '<li class="family-muted">Nenhuma recomendação por enquanto.</li>'}</ul>${view.accepted ? `<button class="button primary" data-family-action="open-tutorial" data-tutorial="${escapeHtml(view.accepted)}">${icon('book-open')} Abrir tutorial aceito</button>` : ''}</section><section class="family-section"><h2>Registro de permissões</h2><p>Veja as mudanças recentes de vínculo e compartilhamento.</p><ul class="family-audit">${audit || '<li>Nenhuma alteração registrada.</li>'}</ul></section>`;
    }
    function familyDashboard() {
      const links = view.data.links.map((link) => {
        const shared = link.status === 'active' && link.sharing_enabled ? view.sharedByLink[link.id] : null;
        const sharedContent = shared ? `<div class="family-shared-view"><strong>Tutoriais compartilhados</strong>${shared.length ? `<ul>${shared.map((item) => `<li>${escapeHtml(item.title)}${item.step === null ? '' : ` · etapa ${item.step} de ${item.total}`}</li>`).join('')}</ul>` : '<p>Nenhum tutorial foi escolhido para compartilhar.</p>'}</div>` : '';
        return `<li class="family-row family-linked"><div><strong>${escapeHtml(link.display_name)}</strong><span>${link.status === 'pending' ? 'Aguardando confirmação' : link.sharing_enabled ? 'Compartilhamento autorizado' : 'Compartilhamento não autorizado'}</span></div><div class="family-row-actions">${link.status === 'active' ? `<button class="button secondary" data-family-action="view-shared" data-id="${link.id}">${icon('eye')} Ver compartilhamento</button>` : ''}<button class="button secondary" data-family-action="revoke" data-id="${link.id}">${link.status === 'pending' ? 'Cancelar pedido' : 'Desvincular'}</button></div>${sharedContent}${link.status === 'active' ? `<form class="family-form family-recommend-form" data-link="${link.id}"><label>Recomendar um tutorial<select name="tutorialId" required>${options()}</select></label><button class="button primary" type="submit">${icon('send')} Enviar recomendação</button></form>` : ''}</li>`;
      }).join('');
      return `<section class="family-section"><h2>Conectar com um convite</h2><p>Peça à pessoa que aprende para criar e entregar um convite. Ela precisa confirmar o vínculo e decidir se deseja compartilhar.</p><form id="family-invite-form" class="family-form"><label>Código do convite<input name="code" autocomplete="off" required maxlength="43"></label><button class="button primary" type="submit">Enviar pedido de vínculo</button></form></section><section class="family-section"><h2>Seus vínculos</h2><ul class="family-rows">${links || '<li class="family-muted">Nenhum vínculo ou pedido por enquanto.</li>'}</ul></section><section class="family-section family-guidance"><h2>Para apoiar com respeito</h2><ol><li>Pergunte como a pessoa prefere aprender e respeite o tempo dela.</li><li>Explique uma etapa de cada vez e deixe que ela faça a ação no próprio aparelho.</li><li>Evite pedir senhas ou códigos. Pergunte antes de oferecer ajuda ou fazer alterações.</li></ol></section>`;
    }
    async function refresh() {
      const result = await api('/me');
      view.user = result.user;
      if (view.user) {
        const [data, catalog] = await Promise.all([api('/state'), api('/catalog')]);
        view.data = data; view.catalog = catalog.tutorials;
        if (view.user.role === 'family') Object.keys(view.sharedByLink).forEach((id) => { if (!data.links.some((link) => String(link.id) === id && link.status === 'active' && link.sharing_enabled)) delete view.sharedByLink[id]; });
      }
      if (view.message === 'Carregando...') view.message = '';
      show();
    }
    async function perform(button, callback) {
      button.disabled = true;
      try { await callback(); } catch (error) { view.message = error.message || 'Não foi possível concluir. Tente novamente.'; try { await refresh(); } catch (refreshError) { show(); } }
      finally { if (button.isConnected) button.disabled = false; }
    }
    container.addEventListener('click', (event) => {
      const button = event.target.closest('[data-family-action]');
      if (!button) return;
      const action = button.dataset.familyAction;
      if (action === 'login-page' || action === 'register-page') { view.page = action === 'login-page' ? 'login' : 'register'; view.message = ''; show(); return; }
      if (action === 'open-tutorial') { const tutorial = tutorialFor(button.dataset.tutorial); if (tutorial) container.dispatchEvent(new CustomEvent('conecta:open-tutorial', { bubbles: true, detail: tutorial.task })); return; }
      perform(button, async () => {
        let result;
        if (action === 'logout') { result = await api('/logout', 'POST', {}); view.user = null; view.data = null; view.invite = ''; view.sharedByLink = {}; view.accepted = ''; view.page = 'login'; }
        if (action === 'invite') { result = await api('/invites', 'POST', {}); view.invite = result.code; }
        if (action === 'approve') result = await api(`/links/${button.dataset.id}/approve`, 'POST', {});
        if (action === 'sharing') result = await api(`/links/${button.dataset.id}/sharing`, 'POST', { enabled: button.dataset.enabled === 'true' });
        if (action === 'revoke') { result = await api(`/links/${button.dataset.id}/revoke`, 'POST', {}); delete view.sharedByLink[button.dataset.id]; }
        if (action === 'unshare') result = await api('/shared/remove', 'POST', { tutorialId: button.dataset.id });
        if (action === 'view-shared') { result = await api(`/links/${button.dataset.id}/shared`); view.sharedByLink[button.dataset.id] = result.shared; }
        if (action === 'accept' || action === 'ignore') { result = await api(`/recommendations/${button.dataset.id}/decision`, 'POST', { decision: action === 'accept' ? 'accepted' : 'ignored' }); if (action === 'accept') view.accepted = button.dataset.tutorial; }
        view.message = result?.message || '';
        await refresh();
      });
    });
    container.addEventListener('submit', (event) => {
      const form = event.target;
      if (!['family-auth-form', 'family-invite-form', 'family-share-form'].includes(form.id) && !form.classList.contains('family-recommend-form')) return;
      event.preventDefault();
      const data = new FormData(form);
      const button = form.querySelector('button[type="submit"]');
      perform(button, async () => {
        let result;
        if (form.id === 'family-auth-form') {
          const registering = view.page === 'register';
          const body = { username: data.get('username'), password: data.get('password') };
          if (registering) { body.name = data.get('name'); body.role = data.get('role'); }
          result = await api(registering ? '/register' : '/login', 'POST', body);
          if (registering) view.page = 'login';
        }
        if (form.id === 'family-invite-form') result = await api('/invites/redeem', 'POST', { code: data.get('code').trim() });
        if (form.id === 'family-share-form') {
          let tutorialId = data.get('tutorialId');
          let stepIndex = null;
          if (data.has('includeStep')) {
            let progress;
            try { progress = JSON.parse(localStorage.getItem('conecta60-progress')); } catch (error) { progress = null; }
            const saved = progress && tutorialFor(progress.tutorialId);
            if (!saved || saved.task !== tutorialFor(tutorialId)?.task || !Number.isInteger(progress.step) || progress.step < 0 || progress.step >= saved.steps.length) throw new Error('Não há uma etapa salva deste tutorial neste navegador.');
            tutorialId = saved.id; stepIndex = progress.step;
          }
          result = await api('/shared', 'POST', { tutorialId, stepIndex });
        }
        if (form.classList.contains('family-recommend-form')) result = await api(`/links/${form.dataset.link}/recommendations`, 'POST', { tutorialId: data.get('tutorialId') });
        view.message = result.message || '';
        await refresh();
      });
    });
    view.message = 'Carregando...'; show();
    if (location.protocol === 'file:') { view.page = 'unavailable'; view.message = ''; show(); return; }
    refresh().catch(() => { view.page = 'unavailable'; view.message = ''; show(); });
  };
})();