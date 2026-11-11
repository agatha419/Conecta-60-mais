(() => {
  const app = document.getElementById('app');
  const state = { screen: 'home', brand: '', os: '', model: '', version: '', tutorial: null, selectedTask: 'Aumentar o tamanho das letras do celular', query: '', category: '', safetyId: '', safetyAnswer: null, step: 0, help: false, audioEnabled: true, speaking: false, paused: false, audioError: false, fontSize: 100 };
  const speechAvailable = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

  function stopAudio() {
    state.utterance = null;
    if (speechAvailable) window.speechSynthesis.cancel();
    state.speaking = false;
    state.paused = false;
    state.audioError = false;
  }

  function updateAudioControls() {
    const pause = document.getElementById('pause-audio');
    const status = document.getElementById('audio-status');
    if (pause) {
      pause.disabled = !state.audioEnabled || !state.speaking;
      pause.innerHTML = `${icon(state.paused ? 'play' : 'pause')} ${state.paused ? 'Continuar áudio' : 'Pausar áudio'}`;
    }
    if (status) status.textContent = !speechAvailable || state.audioError ? 'Não foi possível reproduzir a voz. Você pode ler as instruções na tela.' : !state.audioEnabled ? 'Áudio desativado.' : state.paused ? 'Áudio pausado.' : state.speaking ? 'Lendo a instrução.' : 'Áudio pronto para ouvir.';
    if (window.lucide) window.lucide.createIcons();
  }

  function speak(text) {
    if (!speechAvailable || !state.audioEnabled || (!text && !state.tutorial)) return;
    stopAudio();
    state.audioError = false;
    const utterance = new SpeechSynthesisUtterance(text || state.tutorial.steps[state.step].audioText);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find((voice) => voice.lang.toLowerCase() === 'pt-br') || voices.find((voice) => voice.lang.toLowerCase().startsWith('pt')) || null;
    state.speaking = true;
    utterance.onend = () => {
      if (state.utterance !== utterance) return;
      state.speaking = false;
      state.paused = false;
      updateAudioControls();
    };
    utterance.onerror = () => {
      if (state.utterance !== utterance) return;
      state.speaking = false;
      state.paused = false;
      state.audioError = true;
      updateAudioControls();
    };
    state.utterance = utterance;
    window.speechSynthesis.speak(utterance);
    updateAudioControls();
  }

  function findTutorial() {
    const normalize = (value) => value.trim().toLocaleLowerCase('pt-BR');
    const matches = window.TUTORIALS.filter((tutorial) => tutorial.task === state.selectedTask && tutorial.operatingSystem === state.os && (!tutorial.brand || normalize(tutorial.brand) === normalize(state.brand)) && (!tutorial.model || normalize(tutorial.model) === normalize(state.model)) && (!tutorial.version || normalize(tutorial.version) === normalize(state.version)));
    return matches.sort((first, second) => {
      const score = (tutorial) => (tutorial.compatibility === 'specific' ? 100 : tutorial.compatibility === 'partial' ? 50 : 0) + (tutorial.brand ? 4 : 0) + (tutorial.model ? 2 : 0) + (tutorial.version ? 1 : 0);
      return score(second) - score(first);
    })[0] || null;
  }

  function home() {
    const options = [
      { action: 'cellphone', icon: 'smartphone', title: 'Quero aprender a usar meu celular', detail: 'Conheça seu aparelho com calma.', color: 'green' },
      { action: 'apps', icon: 'grid-2x2', title: 'Quero aprender a usar aplicativos', detail: 'Descubra como encontrar e abrir aplicativos.', color: 'blue' },
      { action: 'safety', icon: 'shield-check', title: 'Quero aprender a me proteger de golpes', detail: 'Aprenda a reconhecer situações suspeitas.', color: 'orange' },
      { action: 'practice', icon: 'hand', title: 'Quero aprender sozinho', detail: 'Pratique cada etapa no seu tempo.', color: 'blue' },
      { action: 'family', icon: 'users-round', title: 'Família e apoio', detail: 'Escolha como receber apoio e compartilhar.', color: 'green' },
      { action: 'continue', icon: 'book-open-check', title: 'Quero continuar aprendendo', detail: 'Retome de onde você parou.', color: 'rose' }
    ];
    return `<section class="welcome"><div class="welcome-heading"><div><div class="eyebrow"><span class="eyebrow-dot"></span> OLÁ, QUE BOM TER VOCÊ AQUI</div><h1>Aprenda a usar seu celular <em>no seu ritmo</em></h1><p>Escolha por onde quer começar. Estamos aqui para ajudar.</p></div><div class="welcome-note">${icon('heart-handshake')} <span>Um passo de cada vez.<br><strong>Sem pressa.</strong></span></div></div><button class="home-search" data-action="search">${icon('search')} <span>Buscar um tutorial</span> ${icon('arrow-right')}</button><div class="home-section-heading"><h2>O que você quer fazer hoje?</h2><button class="home-help" data-action="home-help">${icon('circle-help')} Preciso de ajuda</button></div><div class="home-options">${options.map((option) => `<button class="home-option ${option.color}" data-action="${option.action}"><span class="option-icon">${icon(option.icon)}</span><span class="option-copy"><strong>${option.title}</strong><span>${option.detail}</span></span><span class="option-arrow">${icon('arrow-right')}</span></button>`).join('')}</div></section>`;
  }

  function searchPage() {
    const results = window.TutorialCatalog.search(state.query, state.category);
    const tasks = window.TutorialCatalog.list();
    const suggestions = [...new Set(tasks.flatMap((task) => task.keywords))].slice(0, 3);
    const groups = [...new Set(results.map((result) => result.category))];
    return `<section class="flow search-flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">ENCONTRE UM TUTORIAL</span><h1>O que você quer aprender?</h1><p>Escreva com suas palavras o que deseja fazer.</p></div><form id="search-form" class="search-form"><label for="search-query">Buscar tutorial</label><div class="search-input-row"><input id="search-query" name="query" type="search" value="${escapeHtml(state.query)}" placeholder="Ex.: aumentar as letras"><button class="button primary" type="submit">${icon('search')} Buscar</button></div></form>${suggestions.length ? `<div class="search-suggestions"><strong>Você também pode procurar:</strong><div>${suggestions.map((suggestion) => `<button type="button" class="suggestion" data-action="suggestion" data-query="${escapeHtml(suggestion)}">${escapeHtml(suggestion)}</button>`).join('')}</div></div>` : ''}<div class="search-categories" aria-label="Categorias"><span>Categoria</span>${['Todas', 'Celular', 'Aplicativos', 'Segurança'].map((category) => `<button type="button" data-action="filter" data-category="${category === 'Todas' ? '' : category}" aria-pressed="${state.category === (category === 'Todas' ? '' : category)}">${category}</button>`).join('')}</div><div class="search-results" aria-live="polite">${results.length ? `<h2>${state.query ? 'Tutoriais encontrados' : 'Tutoriais disponíveis'}</h2>${groups.map((group) => `<section class="result-group"><h3>${escapeHtml(group)}</h3>${results.filter((result) => result.category === group).map((result) => `<button class="tutorial-card search-result" data-action="select-tutorial" data-task="${escapeHtml(result.task)}"><span class="card-icon">${icon('book-open')}</span><span class="card-copy"><strong>${escapeHtml(result.title)}</strong><span>${escapeHtml(result.description)}</span><span class="difficulty">${icon('signal')} Dificuldade: ${escapeHtml(result.difficulty)}</span></span><span class="card-arrow">${icon('arrow-right')}</span></button>`).join('')}</section>`).join('')}` : `<div class="no-results"><h2>Ainda não encontramos esse tutorial.</h2><p>Tente outras palavras ou conheça estas orientações relacionadas:</p><div class="related-actions">${window.TutorialCatalog.related(state.query, state.category).map((item) => `<button class="button secondary" data-action="${item.action}">${escapeHtml(item.name)} ${icon('arrow-right')}</button>`).join('')}</div></div>`}</div></section>`;
  }

  function category() {
    if (state.screen === 'cellphone') {
      const items = window.TutorialCatalog.list().filter((item) => item.category === 'Celular' && !item.task.startsWith('safety:'));
      return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">SEU CELULAR</span><h1>Vamos conhecer seu celular</h1><p>Escolha um assunto para começar.</p></div>${items.map((item) => `<button class="tutorial-card category-tutorial" data-action="select-tutorial" data-task="${escapeHtml(item.task)}"><span class="card-icon">${icon('type')}</span><span class="card-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.description)}</span><span class="card-meta">${icon('list-checks')} No seu ritmo</span></span><span class="card-arrow">${icon('arrow-right')}</span></button>`).join('') || '<p>Ainda não há tutoriais nesta categoria.</p>'}<button class="button secondary" data-action="search">${icon('search')} Buscar tutoriais</button></section>`;
    }
    if (state.screen === 'apps') return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">APLICATIVOS</span><h1>Encontrar um aplicativo</h1><p>Um aplicativo é um programa no seu celular, como o de mensagens ou fotos.</p></div><div class="guidance"><h2>Para encontrar e abrir</h2><ol><li>Na tela inicial, procure o desenho do aplicativo que deseja usar.</li><li>Se não encontrar, deslize para cima ou use a busca do celular e escreva o nome dele.</li><li>Quando encontrar, toque uma vez no desenho para abrir.</li></ol><p>Os nomes e a posição dos aplicativos podem ser diferentes no seu celular.</p></div></section>`;
    if (state.screen === 'safety') return safetyHome();
    if (state.screen === 'no-progress') return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">CONTINUAR APRENDENDO</span><h1>Vamos começar juntos?</h1><p>Ainda não há um tutorial em andamento neste navegador.</p></div><button class="button primary" data-action="cellphone">${icon('smartphone')} Ver tutoriais de celular</button></section>`;
    return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">ESTAMOS AQUI PARA AJUDAR</span><h1>Como podemos ajudar?</h1><p>Escolha um assunto na tela inicial ou comece pelo tutorial de letras maiores.</p></div><div class="guidance"><h2>Precisa de ajuda durante um tutorial?</h2><p>Em cada etapa, toque em “Preciso de ajuda” para ver outra explicação ou conversar com a ajuda por IA, quando estiver configurada.</p><button class="button primary" data-action="cellphone">${icon('smartphone')} Ver tutoriais de celular</button></div></section>`;
  }

  function safetyHome() {
    return `<section class="flow safety-flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL</span><h1>Aprenda a se proteger</h1><p>Conheça situações que pedem atenção e descubra como agir com calma.</p></div><div class="compatibility">${icon('info')}<div><strong>Conteúdo educativo</strong><span>Uma mensagem pode ser suspeita mesmo quando parece legítima. Este módulo não detecta todos os golpes.</span></div></div><h2 class="safety-list-title">Escolha uma situação</h2><div class="safety-list">${window.SAFETY_LESSONS.map((lesson) => `<button class="safety-card" data-action="safety-open" data-id="${escapeHtml(lesson.id)}"><span class="safety-card-icon">${icon(lesson.icon)}</span><strong>${escapeHtml(lesson.title)}</strong>${icon('arrow-right')}</button>`).join('')}</div><div class="guidance safety-general"><h2>Antes de responder ou tocar</h2><ol><li>Desconfie de mensagens que pedem urgência, dinheiro ou dados pessoais.</li><li>Não compartilhe senhas ou códigos de confirmação, mesmo com quem diz ser conhecido.</li><li>Confirme o pedido por outro meio, usando um número que você já conhece. Se precisar, converse com alguém de confiança.</li></ol><p>Se você compartilhou dados bancários ou fez um pagamento suspeito, procure seu banco imediatamente pelos canais oficiais.</p></div></section>`;
  }

  function safetyLesson() {
    const lesson = window.SAFETY_LESSONS.find((item) => item.id === state.safetyId);
    if (!lesson) return safetyHome();
    const answered = state.safetyAnswer !== null;
    return `<section class="flow safety-flow"><button class="back-link" data-action="safety">${icon('arrow-left')} Voltar para as situações</button><div class="flow-heading safety-heading"><span class="kicker">APRENDA A SE PROTEGER</span><h1>${escapeHtml(lesson.title)}</h1><p>Uma situação fictícia para aprender com calma.</p></div><div class="safety-layout"><div class="safety-content"><h2>Imagine esta situação</h2><p class="safety-situation">${escapeHtml(lesson.situation)}</p><div class="safety-warning">${icon('circle-alert')}<div><strong>Um sinal de alerta</strong><p>${escapeHtml(lesson.warning)}</p></div></div><div class="safety-audio"><div class="audio-heading"><span class="audio-icon">${icon('volume-2')}</span><div><strong>Ouvir a orientação</strong><span>Ouça quantas vezes quiser.</span></div><label class="toggle"><input id="audio-toggle" type="checkbox" ${state.audioEnabled ? 'checked' : ''} ${!speechAvailable ? 'disabled' : ''}><span></span><span class="sr-only">Ativar áudio</span></label></div><div class="audio-buttons"><button class="button audio-main" data-action="safety-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir situação</button><button class="button audio-secondary" data-action="safety-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir áudio</button><button class="button audio-secondary" id="pause-audio" data-action="pause" disabled>${icon('pause')} Pausar áudio</button></div><p id="audio-status" class="audio-status" role="status"></p></div><div class="safety-question"><h2>${escapeHtml(lesson.question)}</h2><div class="safety-choices">${lesson.choices.map((choice, index) => `<button class="button secondary" data-action="safety-answer" data-answer="${index}" aria-pressed="${state.safetyAnswer === index}">${escapeHtml(choice)}</button>`).join('')}</div></div>${answered ? `<div class="safety-feedback" id="safety-feedback" tabindex="-1" role="region" aria-label="Explicação"><h2>Vamos pensar juntos</h2><p>${escapeHtml(lesson.feedback[state.safetyAnswer])}</p><h3>Se você suspeitar de um golpe</h3><p>${escapeHtml(lesson.advice)}</p><div class="audio-buttons"><button class="button primary" data-action="safety-explain" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir explicação</button><button class="button secondary" data-action="safety-explain" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir explicação</button></div></div>` : ''}</div><figure class="safety-figure"><img src="images/situacao-ficticia.svg" alt="Ilustração de um celular com sinal de atenção"><figcaption><span class="safety-example-label">${icon(lesson.icon)} EXEMPLO FICTÍCIO</span><p>${escapeHtml(lesson.example)}</p><span>Esta imagem é uma ilustração, não uma mensagem real.</span></figcaption></figure></div><div class="step-navigation"><button class="button secondary" data-action="safety">${icon('arrow-left')} Outras situações</button><button class="button primary" data-action="safety-next">Próxima situação ${icon('arrow-right')}</button></div></section>`;
  }

  function saveProgress() {
    try { localStorage.setItem('conecta60-progress', JSON.stringify({ tutorialId: state.tutorial.id, brand: state.brand, os: state.os, model: state.model, version: state.version, step: state.step })); return true; } catch (error) { return false; }
  }

  function deleteProgress() {
    try { localStorage.removeItem('conecta60-progress'); return true; } catch (error) { return false; }
  }

  function resumeProgress() {
    try {
      const progress = JSON.parse(localStorage.getItem('conecta60-progress'));
      const tutorial = progress && window.TUTORIALS.find((item) => item.id === progress.tutorialId && item.operatingSystem === progress.os);
      if (!tutorial || !Number.isInteger(progress.step) || progress.step < 0 || progress.step >= tutorial.steps.length) return false;
      state.tutorial = tutorial; state.selectedTask = tutorial.task; state.brand = progress.brand; state.os = progress.os; state.model = progress.model || ''; state.version = progress.version || ''; state.step = progress.step; state.help = false; state.screen = 'tutorial';
      return true;
    } catch (error) { return false; }
  }

  function device() {
    const brands = ['Samsung', 'Motorola', 'Xiaomi', 'Apple', 'Outras marcas'];
    return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">ANTES DE COMEÇAR</span><h1>Conte para nós sobre seu celular</h1><p>Assim, encontramos a orientação mais adequada para você.</p></div><div class="device-layout"><form id="device-form" class="device-form"><fieldset><legend>Qual é a marca do seu celular?</legend><div class="choice-grid">${brands.map((brand) => `<label class="choice"><input type="radio" name="brand" value="${brand}" ${state.brand === brand ? 'checked' : ''} required><span>${brand}</span></label>`).join('')}</div></fieldset><fieldset><legend>Qual é o sistema do seu celular?</legend><div class="choice-grid os-grid">${['Android', 'iOS'].map((os) => `<label class="choice"><input type="radio" name="os" value="${os}" ${state.os === os ? 'checked' : ''} required><span>${os}${os === 'iOS' ? ' <small>iPhone</small>' : ''}</span></label>`).join('')}</div></fieldset><div class="optional-grid"><label>Modelo <span>opcional</span><input name="model" type="text" value="${escapeHtml(state.model)}" placeholder="Ex.: Galaxy A15" autocomplete="off"></label><label>Versão do sistema <span>opcional</span><input name="version" type="text" value="${escapeHtml(state.version)}" placeholder="Ex.: Android 14" autocomplete="off"></label></div><button class="button primary" type="submit">Ver meu tutorial ${icon('arrow-right')}</button></form><aside class="side-note"><div class="side-icon">${icon('smartphone')}</div><h2>Não sabe todos os detalhes?</h2><p>Não tem problema. Marca e sistema já nos ajudam a encontrar um caminho para você.</p><div class="note-line"></div><p>Você poderá mudar essas informações quando quiser.</p></aside></div></section>`;
  }

  function tutorial() {
    const tutorial = state.tutorial;
    if (!tutorial) return `<section class="flow"><button class="back-link" data-action="device">${icon('arrow-left')} Alterar meu celular</button><div class="empty-state"><h1>Ainda não encontramos um tutorial para este sistema.</h1><p>Confira os dados do seu celular e tente novamente.</p><button class="button primary" data-action="device">Alterar informações do celular</button></div></section>`;
    const step = tutorial.steps[state.step];
    const label = tutorial.compatibility === 'specific' ? 'Tutorial específico' : tutorial.compatibility === 'partial' ? 'Compatibilidade parcial' : 'Orientação genérica';
    const compatibilityText = tutorial.compatibility === 'specific' ? 'Este tutorial corresponde aos dados informados.' : tutorial.compatibility === 'partial' ? 'Este tutorial pode ajudar, mas algumas opções podem ser diferentes no seu celular.' : 'Não foi possível confirmar um tutorial específico para seu aparelho. Os nomes e lugares das opções podem variar.';
    return `<section class="flow tutorial-flow"><div class="tutorial-top"><button class="back-link" data-action="device">${icon('arrow-left')} Alterar meu celular</button><span class="device-tag">${icon('smartphone')} ${escapeHtml(state.brand)} <span>·</span> ${escapeHtml(state.os)}</span></div><div class="tutorial-header"><div><span class="kicker">VAMOS APRENDER JUNTOS</span><h1>${escapeHtml(tutorial.title)}</h1></div><div class="step-counter"><span>SEU PROGRESSO</span><strong>${state.step + 1} <small>de ${tutorial.steps.length}</small></strong></div></div><div class="progress-track" role="progressbar" aria-label="Progresso do tutorial" aria-valuemin="1" aria-valuemax="${tutorial.steps.length}" aria-valuenow="${state.step + 1}"><span style="width:${(state.step + 1) / tutorial.steps.length * 100}%"></span></div><div class="compatibility">${icon('info')}<div><strong>${label}</strong><span>${compatibilityText}</span></div></div><div class="step-layout"><div class="step-copy"><div class="step-number">ETAPA ${state.step + 1} DE ${tutorial.steps.length}</div><h2>${escapeHtml(step.title)}</h2><p class="instruction">${escapeHtml(step.text)}</p><div class="audio-panel"><div class="audio-heading"><span class="audio-icon">${icon('volume-2')}</span><div><strong>Prefere ouvir?</strong><span>Ouça a orientação quantas vezes quiser.</span></div><label class="toggle"><input id="audio-toggle" type="checkbox" ${state.audioEnabled ? 'checked' : ''} ${!speechAvailable ? 'disabled' : ''}><span></span><span class="sr-only">Ativar áudio</span></label></div><div class="audio-buttons"><button class="button audio-main" data-action="listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir instrução</button><button class="button audio-secondary" data-action="repeat" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir áudio</button><button class="button audio-secondary" id="pause-audio" data-action="pause" disabled>${icon('pause')} Pausar áudio</button></div><p id="audio-status" class="audio-status" role="status"></p></div><button class="help-link" data-action="help" aria-expanded="${state.help}">${icon('circle-help')} Preciso de ajuda <span>${icon(state.help ? 'chevron-up' : 'chevron-down')}</span></button>${state.help ? `<div class="help-content"><strong>Não encontrei essa opção</strong><p>${escapeHtml(step.help)}</p><button class="text-button" data-action="repeat" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Quero ouvir novamente</button></div>` : ''}</div><div class="illustration"><div class="illustration-head"><span>PARA AJUDAR A ENCONTRAR</span>${icon('eye')}</div><img src="${step.image}" alt="${escapeHtml(step.imageAlt)}"><div class="illustration-caption">${icon('info')} Ilustração genérica. A tela do seu celular pode ser diferente.</div></div></div><div class="step-navigation"><button class="button secondary" data-action="previous">${icon('arrow-left')} Voltar</button><span>Vá no seu tempo, estamos com você.</span><button class="button primary" data-action="next">${state.step === tutorial.steps.length - 1 ? 'Concluir tutorial' : 'Próxima etapa'} ${icon('arrow-right')}</button></div></section>`;
  }

  function complete() {
    return `<section class="complete"><div class="complete-icon">${icon('check')}</div><span class="kicker">VOCÊ CONSEGUIU</span><h1>Parabéns pela conquista!</h1><p>Você concluiu este tutorial. Se quiser, pode praticar novamente até se sentir seguro.</p><div class="complete-actions"><button class="button primary" data-action="restart">${icon('rotate-ccw')} Repetir tutorial</button><button class="button secondary" data-action="home">Voltar ao início ${icon('arrow-right')}</button></div></section>`;
  }

  function render(focus = true) {
    app.innerHTML = state.screen === 'home' ? home() : state.screen === 'search' ? searchPage() : state.screen === 'device' ? device() : state.screen === 'tutorial' ? tutorial() : state.screen === 'safety-lesson' ? safetyLesson() : state.screen === 'family' ? `<section class="flow family-flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div id="family-area"></div></section>` : state.screen === 'complete' ? complete() : category();
    if (state.screen === 'search') {
      const categories = app.querySelector('.search-categories');
      const known = new Set([...categories.querySelectorAll('button')].map((button) => button.dataset.category));
      window.TutorialCatalog.list().forEach((item) => {
        if (!item.category || known.has(item.category)) return;
        const button = document.createElement('button'); button.type = 'button'; button.dataset.action = 'filter'; button.dataset.category = item.category;
        button.setAttribute('aria-pressed', String(state.category === item.category)); button.textContent = item.category; categories.append(button); known.add(item.category);
      });
    }
    if (state.screen === 'family') window.mountFamily(app.querySelector('#family-area'));
    if (state.screen === 'tutorial' && state.tutorial) {
      if (!state.tutorial.steps[state.step].image) { const image = app.querySelector('.illustration img'); const message = document.createElement('p'); message.textContent = 'Imagem não disponível para esta etapa.'; image.replaceWith(message); }
      app.querySelector('.instruction').insertAdjacentHTML('afterend', `<p class="practice-note">Você faz a tarefa no seu celular. Este guia não vê nem controla seu aparelho.</p><div class="practice-actions"><button class="button primary" data-action="next">${icon('check')} Consegui</button><button class="button secondary" data-action="try-again">${icon('rotate-ccw')} Quero tentar novamente</button></div><p class="practice-status" role="status"></p>`);
      app.querySelector('.step-navigation').insertAdjacentHTML('afterend', `<section class="save-progress" aria-labelledby="save-progress-title"><div><h2 id="save-progress-title">Continuar depois</h2><p>Se você escolher salvar, guardaremos neste navegador o tutorial, a etapa e os dados informados do celular. Para atualizar o ponto salvo, toque em salvar novamente. Um novo salvamento substitui o anterior.</p></div><div class="save-actions"><button class="button secondary" data-action="save-progress">${icon('bookmark')} Salvar progresso</button><button class="button secondary" data-action="delete-progress">${icon('trash-2')} Apagar progresso salvo</button></div><p class="save-status" role="status"></p></section>`);
    }
    if (state.screen === 'tutorial' && state.tutorial && state.help) {
      window.mountAssistant(app.querySelector('.help-content'), {
        brand: state.brand, os: state.os, model: state.model, version: state.version,
        tutorial: state.tutorial.title, step: state.tutorial.steps[state.step].title,
        instruction: state.tutorial.steps[state.step].text
      }, (text) => speak(text), speechAvailable && state.audioEnabled);
    }
    if (window.lucide) window.lucide.createIcons();
    if ((state.screen === 'tutorial' && state.tutorial) || state.screen === 'safety-lesson') updateAudioControls();
    if (focus) { app.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }

  app.addEventListener('submit', (event) => {
    if (event.target.id === 'search-form') {
      event.preventDefault();
      state.query = new FormData(event.target).get('query').trim();
      state.category = '';
      render(false);
      document.getElementById('search-query').focus();
      return;
    }
    if (event.target.id !== 'device-form') return;
    event.preventDefault();
    const data = new FormData(event.target);
    state.brand = data.get('brand'); state.os = data.get('os'); state.model = data.get('model').trim(); state.version = data.get('version').trim();
    state.tutorial = findTutorial(); state.step = 0; state.help = false; state.screen = 'tutorial';
    render();
  });
  app.addEventListener('change', (event) => {
    if (event.target.id === 'audio-toggle') { state.audioEnabled = event.target.checked; stopAudio(); render(false); document.getElementById('audio-toggle').focus(); }
  });
  app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'listen' || action === 'repeat') { speak(); return; }
    if (action === 'safety-listen' || action === 'safety-explain') {
      const lesson = window.SAFETY_LESSONS.find((item) => item.id === state.safetyId);
      if (lesson) speak(action === 'safety-listen' ? `${lesson.situation} ${lesson.example} ${lesson.warning} ${lesson.question}` : `${lesson.feedback[state.safetyAnswer]} ${lesson.advice}`);
      return;
    }
    if (action === 'pause') { if (state.paused) window.speechSynthesis.resume(); else window.speechSynthesis.pause(); state.paused = !state.paused; updateAudioControls(); return; }
    if (action === 'help') { state.help = !state.help; render(false); app.querySelector('[data-action="help"]').focus(); return; }
    if (action === 'try-again') { stopAudio(); app.querySelector('.practice-status').textContent = 'Tudo bem. Você pode tentar novamente quantas vezes quiser.'; updateAudioControls(); return; }
    if (action === 'save-progress') { app.querySelector('.save-status').textContent = saveProgress() ? 'Progresso salvo neste navegador.' : 'Não foi possível salvar neste navegador. Você pode continuar praticando.'; return; }
    if (action === 'delete-progress') { app.querySelector('.save-status').textContent = deleteProgress() ? 'Progresso salvo apagado deste navegador.' : 'Não foi possível apagar o progresso neste navegador.'; return; }
    stopAudio();
    if (action === 'safety-open') { state.safetyId = button.dataset.id; state.safetyAnswer = null; state.screen = 'safety-lesson'; }
    if (action === 'safety-answer') { state.safetyAnswer = Number(button.dataset.answer); render(false); app.querySelector('#safety-feedback').focus(); return; }
    if (action === 'safety-next') { const index = window.SAFETY_LESSONS.findIndex((lesson) => lesson.id === state.safetyId); if (index < window.SAFETY_LESSONS.length - 1) { state.safetyId = window.SAFETY_LESSONS[index + 1].id; state.safetyAnswer = null; } else state.screen = 'safety'; }
    if (action === 'home') state.screen = 'home';
    if (action === 'family') state.screen = 'family';
    if (action === 'search') { state.screen = 'search'; state.query = ''; state.category = ''; }
    if (action === 'practice') { state.screen = 'search'; state.query = ''; state.category = ''; }
    if (action === 'suggestion') { state.query = button.dataset.query; state.category = ''; }
    if (action === 'filter') state.category = button.dataset.category;
    if (action === 'select-tutorial') {
      const safetyLesson = window.SAFETY_LESSONS.find((lesson) => `safety:${lesson.id}` === button.dataset.task);
      if (safetyLesson) { state.safetyId = safetyLesson.id; state.safetyAnswer = null; state.screen = 'safety-lesson'; }
      else { state.selectedTask = button.dataset.task; state.screen = 'device'; }
    }
    if (['cellphone', 'apps', 'safety', 'home-help'].includes(action)) state.screen = action;
    if (action === 'continue' && !resumeProgress()) state.screen = 'no-progress';
    if (action === 'device') { if (state.screen === 'cellphone') state.selectedTask = 'Aumentar o tamanho das letras do celular'; state.screen = 'device'; }
    if (action === 'restart') { state.step = 0; state.help = false; state.screen = 'tutorial'; }
    if (action === 'previous') { if (state.step > 0) state.step--; else state.screen = 'device'; state.help = false; }
    if (action === 'next') { if (state.step < state.tutorial.steps.length - 1) state.step++; else state.screen = 'complete'; state.help = false; }
    render();
  });
  document.querySelector('.brand').addEventListener('click', (event) => { event.preventDefault(); stopAudio(); state.screen = 'home'; render(); });
  app.addEventListener('conecta:open-tutorial', (event) => { if (window.TUTORIALS.some((tutorial) => tutorial.task === event.detail)) { state.selectedTask = event.detail; state.screen = 'device'; stopAudio(); render(); } });
  document.getElementById('font-smaller').addEventListener('click', () => { state.fontSize = Math.max(100, state.fontSize - 10); document.documentElement.style.fontSize = `${state.fontSize}%`; });
  document.getElementById('font-larger').addEventListener('click', () => { state.fontSize = Math.min(140, state.fontSize + 10); document.documentElement.style.fontSize = `${state.fontSize}%`; });
  render(false);
})();