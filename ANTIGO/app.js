(() => {
  const app = document.getElementById('app');
  const staticHosting = document.documentElement.hasAttribute('data-static-hosting');
  const state = { screen: 'home', sidebarOpen: false, brand: '', os: '', model: '', version: '', tutorial: null, selectedTask: 'Aumentar o tamanho das letras do celular', query: '', category: '', safetyId: '', safetyAnswer: null, passwordStep: 0, passwordAnswer: null, guideId: '', guideStep: 0, guidePlatform: '', newsStep: 0, activityStep: 0, activityAnswer: null, step: 0, help: false, audioEnabled: window.ConectaAccessibility.get().audioEnabled, speaking: false, paused: false, audioError: false };
  const speechAvailable = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const safetyTopics = [
    {
      id: 'criar-senhas', icon: 'key-round', color: 'green',
      title: 'Criar e proteger minhas senhas',
      description: 'Aprenda a criar senhas difíceis de adivinhar e proteger suas contas.',
      tips: [
        'Use uma senha longa e diferente para cada conta importante. Quando o serviço permitir, prefira uma frase-senha longa e única.',
        'Evite datas de nascimento, nomes de familiares e sequências simples, que podem ser descobertos ou adivinhados.',
        'Ative a autenticação em duas etapas quando disponível. Nunca compartilhe senhas ou códigos de confirmação, inclusive por mensagens ou ligações suspeitas.'
      ]
    },
    {
      id: 'guardar-senhas', icon: 'lock-keyhole', color: 'blue',
      title: 'Aprender a guardar minhas senhas com segurança',
      description: 'Conheça maneiras de guardar suas senhas sem compartilhá-las.',
      tips: [
        'Um gerenciador de senhas confiável pode guardar suas senhas em um cofre protegido por uma senha principal.',
        'Escolha uma senha principal longa e única, e siga as orientações de recuperação do serviço.',
        'Se preferir anotar, guarde o papel em um local seguro. Não envie senhas por mensagens nem as deixe à vista.'
      ]
    },
    {
      id: 'noticias', icon: 'newspaper', color: 'orange',
      title: 'Descobrir se uma notícia pode ser falsa',
      description: 'Veja como conferir uma informação antes de compartilhá-la.',
      tips: [
        'Pare antes de compartilhar, principalmente se a mensagem causar medo ou pedir urgência.',
        'Confira a data, quem publicou e se outros veículos confiáveis ou fontes oficiais também apresentam a informação.',
        'Procure verificações em serviços de checagem. Se ainda houver dúvida, não compartilhe.'
      ]
    }
  ];
  const passwordChoices = [
    { text: 'Uma frase-senha longa e única para cada conta', feedback: 'Isso ajuda: uma frase longa, difícil de adivinhar e diferente em cada conta oferece mais proteção quando o serviço a aceita.' },
    { text: 'A mesma senha em todos os serviços', feedback: 'Se essa senha for descoberta em um serviço, outras contas também podem ficar expostas. Use uma diferente para cada conta.' },
    { text: 'Uma data de nascimento ou nome de familiar', feedback: 'Essas informações podem ser descobertas por outras pessoas e tornam a senha mais previsível.' },
    { text: 'Uma sequência simples de números', feedback: 'Sequências simples são fáceis de adivinhar. Prefira uma senha longa e única.' }
  ];
  const guidePlatforms = [
    { id: 'android', label: 'Android com Chrome' },
    { id: 'iphone', label: 'iPhone com Chrome' },
    { id: 'computador', label: 'Computador com Chrome' },
    { id: 'outro', label: 'Outro ou não sei' }
  ];
  const accountGuides = {
    google: {
      title: 'Como usar o Gerenciador de senhas do Google',
      steps: [
        { title: 'O que é um gerenciador de senhas?', text: 'É uma ferramenta que ajuda a guardar e preencher senhas para sites e aplicativos. O Gerenciador de senhas do Google é uma ferramenta do Google, separada do Conecta 60+. Não copie suas senhas para cá.' },
        { title: 'Encontre o gerenciador', text: 'Os nomes e caminhos podem mudar conforme o aparelho, navegador e versão. Se não encontrar a opção indicada, procure por “Gerenciador de senhas do Google” nas configurações do Chrome ou consulte a ajuda oficial. Não podemos confirmar a compatibilidade do seu aparelho.', platform: {
          android: 'No Chrome para Android, abra o menu de três pontos e procure Configurações e Gerenciador de senhas do Google. Também pode haver uma opção Google nas configurações do aparelho.',
          iphone: 'No Chrome para iPhone, abra o menu de três pontos e procure Configurações e Gerenciador de senhas. Os nomes podem variar.',
          computador: 'No Chrome para computador, abra o menu de três pontos e procure Senhas e preenchimento automático e Gerenciador de senhas do Google.',
          outro: 'Procure “Gerenciador de senhas do Google” nas configurações do navegador ou do aparelho. Outros navegadores podem usar um gerenciador diferente.'
        } },
        { title: 'Confira a disponibilidade e a conta', text: 'No próprio Google ou Chrome, confira se está usando a conta Google desejada e procure as configurações do gerenciador, incluindo a opção de oferecer para salvar senhas. A disponibilidade e onde as senhas são salvas dependem do dispositivo, da conta e das configurações. O Conecta 60+ não verifica sua conta.', platform: {
          android: 'No Android, procure também nas configurações do aparelho a opção de preenchimento automático e veja se o Google está disponível como provedor.',
          iphone: 'No iPhone, procure nos Ajustes a opção de preenchimento automático de senhas e veja se o Chrome está disponível como provedor. O caminho depende da versão do iOS.',
          computador: 'No Chrome do computador, confira as configurações do Gerenciador de senhas e a conta selecionada no navegador.',
          outro: 'Procure as opções de senhas e preenchimento automático do navegador ou dispositivo. Se não encontrar, consulte a ajuda oficial para seu aparelho.'
        } },
        { title: 'Salve quando o Google oferecer', text: 'No site ou aplicativo oficial, entre normalmente. Se o Google ou o Chrome oferecer salvar a senha, confira a conta e o serviço apresentados e escolha Salvar se desejar. A oferta pode não aparecer em todos os serviços; procure as configurações de salvamento ou a ajuda oficial. Nunca escreva sua senha no Conecta 60+.' },
        { title: 'Use o preenchimento automático', text: 'Ao entrar novamente no site ou aplicativo oficial, toque no campo de acesso e escolha a conta sugerida pelo Google, se ela aparecer. Pode ser necessário desbloquear o aparelho. Se não houver sugestão, confira o provedor de preenchimento e as configurações; o recurso pode não estar disponível em todos os aplicativos ou navegadores.' },
        { title: 'Consulte ou atualize uma senha salva', text: 'Abra o Gerenciador de senhas do Google no dispositivo ou Chrome, escolha o serviço e siga as opções disponíveis para consultar ou editar. O aparelho pode pedir desbloqueio. Depois de alterar a senha no site ou aplicativo oficial, aceite a atualização oferecida pelo Google ou atualize a entrada no gerenciador. Editar apenas o gerenciador não altera a senha no serviço.' },
        { title: 'Proteja sua conta Google', text: 'Use uma senha longa, forte e exclusiva para a conta Google. Nas configurações oficiais de segurança da conta, ative a verificação em duas etapas quando disponível e confira os recursos e métodos de recuperação oferecidos. Mantenha o bloqueio do aparelho ativado.' },
        { title: 'Desconfie de pedidos inesperados', text: 'Não compartilhe sua senha nem códigos de verificação em mensagens ou ligações inesperadas. Desconfie de urgência, links suspeitos e pessoas que dizem precisar do código. Encerre o contato e procure o serviço por um canal oficial que você encontrou por conta própria.' }
      ]
    },
    recovery: {
      title: 'Esqueci minha senha. O que faço?',
      steps: [
        { title: 'Identifique o serviço', text: 'Pense em qual conta precisa recuperar, como e-mail, banco ou rede social. Não informe esses dados ao Conecta 60+; este guia apenas explica o procedimento.' },
        { title: 'Abra o canal oficial', text: 'Abra o aplicativo oficial que você já conhece ou digite por conta própria o endereço oficial do serviço no navegador. Não use links recebidos em mensagens inesperadas.' },
        { title: 'Confira o endereço', text: 'Antes de continuar, confira com cuidado o nome e o endereço do site. Procure erros, letras trocadas ou palavras extras. O cadeado ou HTTPS sozinho não garante que o site seja legítimo. Se tiver dúvida, pare e consulte o canal oficial por conta própria.' },
        { title: 'Procure a recuperação de senha', text: 'Na tela de entrada do serviço oficial, procure “Esqueci minha senha” ou uma opção semelhante. Os nomes e passos variam entre serviços e dispositivos. Se não encontrar, consulte a ajuda oficial do serviço.' },
        { title: 'Siga as instruções oficiais', text: 'Faça a recuperação somente no aplicativo ou site oficial. Nunca forneça códigos de recuperação a pessoas que entrem em contato inesperadamente e nunca pague alguém que prometa recuperar a conta. Não informe códigos ao Conecta 60+.' },
        { title: 'Crie uma nova senha', text: 'Quando o serviço permitir, crie uma senha longa, forte e exclusiva, diferente das usadas em outras contas. Digite-a apenas no serviço oficial, nunca neste aplicativo.' },
        { title: 'Atualize o gerenciador', text: 'Se usa um gerenciador de senhas, aceite a atualização oferecida ou atualize a entrada no próprio gerenciador. Caso não haja essa opção, procure a ajuda oficial do gerenciador. Confira também as opções de segurança e recuperação da conta.' }
      ]
    }
  };
  const educationKey = 'conecta60-education-progress';
  const educationTitles = {
    password: 'Criar senhas fortes',
    google: 'Gerenciador de senhas do Google',
    recovery: 'Recuperar uma conta',
    news: 'Antes de compartilhar, confira!',
    activity: 'Atividade de notícias fictícias'
  };

  function educationInfo(id) {
    const lengths = { password: 3, google: accountGuides.google.steps.length, recovery: accountGuides.recovery.steps.length, news: window.NEWS_EDUCATION.steps.length, activity: window.NEWS_EDUCATION.cases.length };
    if (Object.hasOwn(lengths, id)) return lengths[id];
    return window.SAFETY_LESSONS.some((lesson) => id === `safety-${lesson.id}`) ? 1 : 0;
  }

  function educationTitle(id) {
    if (Object.hasOwn(educationTitles, id)) return educationTitles[id];
    return window.SAFETY_LESSONS.find((lesson) => id === `safety-${lesson.id}`).title;
  }

  function currentEducation() {
    if (state.screen === 'password-tutorial') return { id: 'password', step: state.passwordStep };
    if (state.screen === 'account-guide') return { id: state.guideId, step: state.guideStep };
    if (state.screen === 'safety-news') return { id: 'news', step: state.newsStep };
    if (state.screen === 'news-activity') return { id: 'activity', step: state.activityStep };
    if (state.screen === 'safety-lesson') return { id: `safety-${state.safetyId}`, step: 0 };
    return null;
  }

  function readEducation() {
    const raw = localStorage.getItem(educationKey);
    if (raw === null) return {};
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Progresso inválido');
    const safe = {};
    for (const [id, value] of Object.entries(data)) {
      if (!educationInfo(id) || !value || typeof value !== 'object' || Array.isArray(value) || !Number.isInteger(value.step) || value.step < 0 || value.step >= educationInfo(id) || typeof value.completed !== 'boolean') throw new Error('Progresso inválido');
      safe[id] = { step: value.step, completed: value.completed };
    }
    return safe;
  }

  function savedEducation() {
    try {
      const entries = Object.entries(readEducation());
      if (!entries.length) return '';
      return `<section class="save-progress"><h2>Continuar aprendendo</h2><p>Progresso salvo apenas neste navegador. A etapa e a conclusão não são compartilhadas com familiares.</p><div class="safety-guide-actions">${entries.map(([id, value]) => `<button class="button secondary" data-action="education-resume" data-id="${escapeHtml(id)}">${escapeHtml(educationTitle(id))}: ${value.completed ? 'concluído' : `etapa ${value.step + 1}`} — abrir</button><button class="button secondary" data-action="education-delete" data-id="${escapeHtml(id)}" aria-label="Apagar progresso: ${escapeHtml(educationTitle(id))}">Apagar</button>`).join('')}</div><p class="save-status" role="status"></p></section>`;
    } catch (error) {
      return '<p class="validation-error" role="alert">Não foi possível ler o progresso de segurança neste navegador.</p>';
    }
  }

  function educationControls() {
    const current = currentEducation();
    if (!current) return '';
    const existingLesson = state.screen === 'safety-lesson';
    const isNews = current.id === 'news' || current.id === 'activity';
    const image = isNews ? 'images/situacao-ficticia.svg' : current.id === 'google' ? 'images/configuracoes.svg' : 'images/senhas.svg';
    const media = existingLesson ? '' : `<figure class="education-image"><img src="${image}" alt="Ilustração educativa"><figcaption>Ilustração genérica, não uma tela real.</figcaption></figure><div class="audio-buttons"><button class="button audio-main" data-action="education-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir instrução</button><button class="button audio-secondary" data-action="education-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir áudio</button><button class="button audio-secondary" id="pause-audio" data-action="pause" disabled>${icon('pause')} Pausar áudio</button></div><p id="audio-status" role="status" class="audio-status"></p>`;
    return `<section class="education-tools" aria-label="Ajuda e progresso">${media}<details class="safety-help"><summary>Preciso de ajuda</summary><div><p>Leia ou ouça a orientação e toque na opção desejada. Você pode voltar e seguir no seu ritmo. Nada é enviado ao escolher uma resposta.</p></div></details><div class="save-progress"><h2>Continuar depois</h2><p>Somente se você escolher salvar, guardaremos neste navegador o conteúdo, a etapa e se foi marcado como concluído. Não guardamos respostas, senhas ou mensagens. Não há compartilhamento com familiares.</p><div class="save-actions"><button class="button secondary" data-action="education-save">Salvar progresso</button><button class="button secondary" data-action="education-complete">Marcar como concluído</button></div><p class="save-status" role="status"></p></div></section>`;
  }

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
    return `<section class="welcome"><div class="welcome-title"><h1 class="app-title">Conecta 60+</h1><p class="app-subtitle">Tecnologia mais perto de você</p></div><div class="welcome-hero"><img src="images/idosos-selfie.jpg" alt="Grupo de idosos felizes tirando uma selfie juntos" class="welcome-hero-image"></div><div class="welcome-heading"><div><div class="eyebrow"><span class="eyebrow-dot"></span> OLÁ, QUE BOM TER VOCÊ AQUI</div><h2>Aprenda a usar seu celular <em>no seu ritmo</em></h2><p>Escolha por onde quer começar. Estamos aqui para ajudar.</p></div><div class="welcome-note">${icon('heart-handshake')} <span>Um passo de cada vez.<br><strong>Sem pressa.</strong></span></div></div><button class="home-search" data-action="search">${icon('search')} <span>Buscar um tutorial</span> ${icon('arrow-right')}</button><div class="home-section-heading"><h2>O que você quer fazer hoje?</h2><button class="home-help" data-action="home-help">${icon('circle-help')} Preciso de ajuda</button></div><div class="home-options">${options.filter((option) => !staticHosting || option.action !== 'family').map((option) => `<button class="home-option ${option.color}" data-action="${option.action}"><span class="option-icon">${icon(option.icon)}</span><span class="option-copy"><strong>${option.title}</strong><span>${option.detail}</span></span><span class="option-arrow">${icon('arrow-right')}</span></button>`).join('')}</div></section>`;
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
    if (state.screen === 'safety-topic') return safetyTopic();
    if (state.screen === 'safety-news') return newsGuide();
    if (state.screen === 'news-activity') return newsActivity();
    if (state.screen === 'password-tutorial') return passwordTutorial();
    if (state.screen === 'account-guide') return accountGuide();
    if (state.screen === 'no-progress') return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">CONTINUAR APRENDENDO</span><h1>Vamos começar juntos?</h1><p>Ainda não há um tutorial em andamento neste navegador.</p></div><button class="button primary" data-action="cellphone">${icon('smartphone')} Ver tutoriais de celular</button></section>`;
    return `<section class="flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">ESTAMOS AQUI PARA AJUDAR</span><h1>Como podemos ajudar?</h1><p>Escolha um assunto na tela inicial ou comece pelo tutorial de letras maiores.</p></div><div class="guidance"><h2>Precisa de ajuda durante um tutorial?</h2><p>Em cada etapa, toque em “Preciso de ajuda” para ver outra explicação${staticHosting ? '.' : ' ou conversar com a ajuda por IA, quando estiver configurada.'}</p><button class="button primary" data-action="cellphone">${icon('smartphone')} Ver tutoriais de celular</button></div></section>`;
  }

  function safetyHome() {
    return `<section class="flow safety-flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL</span><h1>Aprenda a se proteger na internet</h1><p>Escolha um assunto para aprender com calma.</p></div><div class="home-options">${safetyTopics.map((topic) => `<button class="home-option ${topic.color}" data-action="safety-topic" data-topic="${topic.id}"><span class="option-icon">${icon(topic.icon)}</span><span class="option-copy"><strong>${escapeHtml(topic.title)}</strong><span>${escapeHtml(topic.description)}</span></span><span class="option-arrow">${icon('arrow-right')}</span></button>`).join('')}</div>${savedEducation()}<details class="safety-help"><summary>Preciso de ajuda</summary><div><p>Uma senha é uma chave para entrar em uma conta. Guarde cada chave em segurança e não a compartilhe.</p><p>Um gerenciador de senhas é um cofre digital que ajuda a guardar essas chaves. Uma notícia falsa é uma informação enganosa; confira quem publicou e procure outras fontes antes de compartilhar.</p><p>Estas orientações ajudam você a se cuidar, mas não garantem que uma senha seja segura nem confirmam se uma notícia é verdadeira.</p></div></details><div class="compatibility">${icon('info')}<div><strong>Conteúdo educativo</strong><span>Uma mensagem pode ser suspeita mesmo quando parece legítima. Este módulo não detecta todos os golpes.</span></div></div><h2 class="safety-list-title">Escolha uma situação</h2><div class="safety-list">${window.SAFETY_LESSONS.map((lesson) => `<button class="safety-card" data-action="safety-open" data-id="${escapeHtml(lesson.id)}"><span class="safety-card-icon">${icon(lesson.icon)}</span><strong>${escapeHtml(lesson.title)}</strong>${icon('arrow-right')}</button>`).join('')}</div><div class="guidance safety-general"><h2>Antes de responder ou tocar</h2><ol><li>Desconfie de mensagens que pedem urgência, dinheiro ou dados pessoais.</li><li>Não compartilhe senhas ou códigos de confirmação, mesmo com quem diz ser conhecido.</li><li>Confirme o pedido por outro meio, usando um número que você já conhece. Se precisar, converse com alguém de confiança.</li></ol><p>Se você compartilhou dados bancários ou fez um pagamento suspeito, procure seu banco imediatamente pelos canais oficiais.</p></div></section>`;
  }

  function safetyTopic() {
    const topic = safetyTopics.find((item) => item.id === state.safetyTopic);
    if (!topic) return safetyHome();
    return `<section class="flow safety-flow"><button class="back-link" data-action="safety">${icon('arrow-left')} Voltar para segurança digital</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL</span><h1>${escapeHtml(topic.title)}</h1><p>${escapeHtml(topic.description)}</p></div><div class="guidance"><h2>Como se cuidar</h2><ol>${topic.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}</ol></div><div class="safety-guide-actions">${topic.id === 'criar-senhas' ? `<button class="button primary" data-action="password-start">Vamos aprender a criar uma senha forte? ${icon('arrow-right')}</button>` : ''}${topic.id === 'guardar-senhas' ? `<button class="button primary" data-action="guide-start" data-guide="google">Como usar o Gerenciador de senhas do Google ${icon('arrow-right')}</button>` : ''}${topic.id === 'noticias' ? `<button class="button primary" data-action="news-guide">Antes de compartilhar, confira! ${icon('arrow-right')}</button><button class="button secondary" data-action="activity-start">Praticar com notícias fictícias ${icon('arrow-right')}</button>` : ''}${topic.id === 'criar-senhas' || topic.id === 'guardar-senhas' ? `<button class="button secondary" data-action="guide-start" data-guide="recovery">Esqueci minha senha. O que faço? ${icon('arrow-right')}</button>` : ''}<button class="button secondary" data-action="safety">Voltar para segurança digital ${icon('arrow-right')}</button></div></section>`;
  }

  function newsGuide() {
    const steps = window.NEWS_EDUCATION.steps;
    const step = steps[state.newsStep];
    return `<section class="flow safety-flow"><button class="back-link" data-action="news-exit">${icon('arrow-left')} Voltar para notícias</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL · PASSO ${state.newsStep + 1} DE ${steps.length}</span><h1>Antes de compartilhar, confira!</h1><p>Antes de acreditar em uma notícia ou encaminhá-la, confira com calma.</p></div><div class="guidance"><h2>Passo ${state.newsStep + 1} — ${escapeHtml(step.title)}</h2><p>${escapeHtml(step.text)}</p><p>Se ainda tiver dúvida, espere para compartilhar. Este guia não determina se uma notícia é verdadeira ou falsa.</p></div><div class="step-navigation"><button class="button secondary" data-action="news-previous">Voltar</button>${state.newsStep < steps.length - 1 ? `<button class="button primary" data-action="news-next">Próxima etapa ${icon('arrow-right')}</button>` : `<button class="button primary" data-action="activity-start">Praticar com exemplos fictícios ${icon('arrow-right')}</button>`}</div></section>`;
  }

  function newsActivity() {
    const data = window.NEWS_EDUCATION;
    const item = data.cases[state.activityStep];
    const feedback = state.activityAnswer === null ? '' : `<div class="safety-feedback" id="news-feedback" tabindex="-1" role="region" aria-label="Explicação da resposta"><h3>Vamos conferir juntos</h3><p>${escapeHtml(data.choices[state.activityAnswer].feedback)}</p><p><strong>Evidências fictícias:</strong> ${escapeHtml(item.evidence)}</p><p><strong>Resultado deste exemplo fictício:</strong> ${escapeHtml(item.result)}</p><p>${escapeHtml(item.lesson)}</p></div>`;
    return `<section class="flow safety-flow"><button class="back-link" data-action="news-guide">${icon('arrow-left')} Voltar para o guia</button><div class="flow-heading"><span class="kicker">EXEMPLO FICTÍCIO ${state.activityStep + 1} DE ${data.cases.length}</span><h1>Notícia verdadeira, falsa ou não confirmada?</h1><p>As mensagens, fontes e evidências desta atividade foram inventadas para aprender; não são notícias reais.</p></div><div class="guidance"><h2>Mensagem fictícia</h2><p>${escapeHtml(item.message)}</p><h2>O que você faria antes de compartilhar?</h2><div class="safety-choices">${data.choices.map((choice, index) => `<button class="button secondary" data-action="activity-answer" data-answer="${index}" aria-pressed="${state.activityAnswer === index}">${escapeHtml(choice.text)}</button>`).join('')}</div>${feedback}</div><div class="step-navigation"><button class="button secondary" data-action="activity-previous">Voltar</button>${state.activityStep < data.cases.length - 1 ? `<button class="button primary" data-action="activity-next">Próxima etapa ${icon('arrow-right')}</button>` : `<button class="button primary" data-action="news-exit">Voltar para notícias</button>`}</div></section>`;
  }

  function accountGuide() {
    const guide = accountGuides[state.guideId];
    const step = guide.steps[state.guideStep];
    const platform = guidePlatforms.find((item) => item.id === state.guidePlatform);
    const platforms = state.guideId === 'google' ? `<div class="guide-platforms" role="group" aria-label="Escolha seu dispositivo e navegador"><p>Escolha seu dispositivo e navegador para ver orientações mais próximas do seu caso:</p><div>${guidePlatforms.map((item) => `<button class="button secondary" data-action="guide-platform" data-platform="${item.id}" aria-pressed="${state.guidePlatform === item.id}">${escapeHtml(item.label)}</button>`).join('')}</div><p>${platform ? `Selecionado: ${escapeHtml(platform.label)}.` : 'Nenhum dispositivo selecionado: mostramos orientações gerais.'} Os nomes e caminhos podem mudar entre versões.</p></div>` : '';
    const platformText = step.platform ? `<p>${escapeHtml(step.platform[state.guidePlatform] || step.platform.outro)}</p>` : '';
    const source = state.guideId === 'google' ? `<p><a href="https://support.google.com/chrome/answer/95606?hl=pt-BR">Consultar a ajuda oficial do Google sobre senhas</a></p>` : '';
    return `<section class="flow safety-flow"><button class="back-link" data-action="guide-exit">${icon('arrow-left')} Voltar para orientações</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL · ETAPA ${state.guideStep + 1} DE ${guide.steps.length}</span><h1>${escapeHtml(guide.title)}</h1><p>O Conecta 60+ não acessa contas nem pede senhas ou códigos. Faça os procedimentos somente no serviço oficial.</p></div>${platforms}<div class="guidance"><h2>${escapeHtml(step.title)}</h2><p>${escapeHtml(step.text)}</p>${platformText}${source}</div><div class="step-navigation"><button class="button secondary" data-action="guide-previous">${icon('arrow-left')} Voltar</button>${state.guideStep < guide.steps.length - 1 ? `<button class="button primary" data-action="guide-next">Próxima etapa ${icon('arrow-right')}</button>` : `<button class="button primary" data-action="guide-exit">Concluir tutorial ${icon('check')}</button>`}</div></section>`;
  }

  function passwordTutorial() {
    const steps = [
      `<h2>Reconheça exemplos previsíveis</h2><p>Estes exemplos são fictícios e fracos. Não os use como senha e não digite sua senha aqui.</p><ul><li><strong>123456</strong>: uma sequência simples é fácil de adivinhar.</li><li><strong>15061980</strong>: uma data que representa um aniversário pode ser descoberta.</li><li><strong>Maria123</strong>: o nome fictício de uma familiar com uma sequência simples é previsível.</li></ul>`,
      `<h2>Proteja suas contas</h2><p>Crie senhas longas e difíceis de adivinhar. Quando o serviço aceitar, prefira uma frase-senha longa e única. Não use informações pessoais nem copie exemplos publicados.</p><p>Use uma senha diferente para cada conta importante. Ative a autenticação em duas etapas quando disponível e nunca compartilhe senhas ou códigos de verificação, inclusive em mensagens ou ligações suspeitas.</p>`,
      `<h2>Vamos praticar?</h2><p>Qual característica ajuda a tornar uma senha mais segura? Escolha uma opção. Você pode tentar novamente.</p><div class="safety-choices">${passwordChoices.map((choice, index) => `<button class="button secondary" data-action="password-answer" data-answer="${index}" aria-pressed="${state.passwordAnswer === index}">${escapeHtml(choice.text)}</button>`).join('')}</div>${state.passwordAnswer !== null ? `<div class="safety-feedback" id="password-feedback" tabindex="-1" role="region" aria-label="Explicação da resposta"><h3>Vamos pensar juntos</h3><p>${escapeHtml(passwordChoices[state.passwordAnswer].feedback)}</p></div>` : ''}`
    ];
    return `<section class="flow safety-flow"><button class="back-link" data-action="password-exit">${icon('arrow-left')} Voltar para criar e proteger senhas</button><div class="flow-heading"><span class="kicker">SEGURANÇA DIGITAL · ETAPA ${state.passwordStep + 1} DE ${steps.length}</span><h1>Vamos aprender a criar uma senha forte?</h1><p>Este tutorial não pede, recebe nem guarda sua senha. Use apenas os exemplos fictícios apresentados.</p></div><div class="guidance password-tutorial">${steps[state.passwordStep]}</div><div class="step-navigation"><button class="button secondary" data-action="password-previous">${icon('arrow-left')} Voltar</button>${state.passwordStep < steps.length - 1 ? `<button class="button primary" data-action="password-next">Próxima etapa ${icon('arrow-right')}</button>` : `<button class="button primary" data-action="password-exit">Concluir tutorial ${icon('check')}</button>`}</div></section>`;
  }

  function safetyLesson() {
    const lesson = window.SAFETY_LESSONS.find((item) => item.id === state.safetyId);
    if (!lesson) return safetyHome();
    const answered = state.safetyAnswer !== null;
    return `<section class="flow safety-flow"><button class="back-link" data-action="safety">${icon('arrow-left')} Voltar para as situações</button><div class="flow-heading safety-heading"><span class="kicker">APRENDA A SE PROTEGER</span><h1>${escapeHtml(lesson.title)}</h1><p>Uma situação fictícia para aprender com calma.</p></div><div class="safety-layout"><div class="safety-content"><h2>Imagine esta situação</h2><p class="safety-situation">${escapeHtml(lesson.situation)}</p><div class="safety-warning">${icon('circle-alert')}<div><strong>Um sinal de alerta</strong><p>${escapeHtml(lesson.warning)}</p></div></div><div class="safety-audio"><div class="audio-heading"><span class="audio-icon">${icon('volume-2')}</span><div><strong>Ouvir a orientação</strong><span>Ouça quantas vezes quiser.</span></div><label class="toggle"><input id="audio-toggle" type="checkbox" ${state.audioEnabled ? 'checked' : ''} ${!speechAvailable ? 'disabled' : ''}><span></span><span class="sr-only">Ativar áudio</span></label></div><div class="audio-buttons"><button class="button audio-main" data-action="safety-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir instrução</button><button class="button audio-secondary" data-action="safety-listen" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir áudio</button><button class="button audio-secondary" id="pause-audio" data-action="pause" disabled>${icon('pause')} Pausar áudio</button></div><p id="audio-status" class="audio-status" role="status"></p></div><div class="safety-question"><h2>${escapeHtml(lesson.question)}</h2><div class="safety-choices">${lesson.choices.map((choice, index) => `<button class="button secondary" data-action="safety-answer" data-answer="${index}" aria-pressed="${state.safetyAnswer === index}">${escapeHtml(choice)}</button>`).join('')}</div></div>${answered ? `<div class="safety-feedback" id="safety-feedback" tabindex="-1" role="region" aria-label="Explicação"><h2>Vamos pensar juntos</h2><p>${escapeHtml(lesson.feedback[state.safetyAnswer])}</p><h3>Se você suspeitar de um golpe</h3><p>${escapeHtml(lesson.advice)}</p><div class="audio-buttons"><button class="button primary" data-action="safety-explain" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('volume-2')} Ouvir explicação</button><button class="button secondary" data-action="safety-explain" ${!speechAvailable || !state.audioEnabled ? 'disabled' : ''}>${icon('rotate-ccw')} Repetir explicação</button></div></div>` : ''}</div><figure class="safety-figure"><img src="images/situacao-ficticia.svg" alt="Ilustração de um celular com sinal de atenção"><figcaption><span class="safety-example-label">${icon(lesson.icon)} EXEMPLO FICTÍCIO</span><p>${escapeHtml(lesson.example)}</p><span>Esta imagem é uma ilustração, não uma mensagem real.</span></figcaption></figure></div><div class="step-navigation"><button class="button secondary" data-action="safety">${icon('arrow-left')} Outras situações</button><button class="button primary" data-action="safety-next">Próxima etapa ${icon('arrow-right')}</button></div></section>`;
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

  function sidebar() {
    const active = (actions) => actions.includes(state.screen) ? ' aria-current="page"' : '';
    const navItems = [
      { action: 'home', icon: 'house', label: 'Início', activeActions: ['home'] },
      { action: 'search', icon: 'search', label: 'Buscar tutorial', activeActions: ['search'] },
      { action: 'cellphone', icon: 'smartphone', label: 'Meu celular', activeActions: ['cellphone', 'device', 'tutorial', 'complete'] },
      { action: 'apps', icon: 'grid-2x2', label: 'Aplicativos', activeActions: ['apps'] },
      { action: 'safety', icon: 'shield-check', label: 'Segurança digital', activeActions: ['safety', 'safety-topic', 'safety-news', 'news-activity', 'password-tutorial', 'account-guide', 'safety-lesson'] },
      { action: 'continue', icon: 'book-open-check', label: 'Continuar aprendendo', activeActions: ['no-progress'] }
    ];
    if (!staticHosting) navItems.push({ action: 'family', icon: 'users-round', label: 'Família e apoio', activeActions: ['family'] });
    return `<aside class="sidebar${state.sidebarOpen ? ' sidebar-open' : ''}" aria-label="Menu principal"><div class="sidebar-heading"><span><strong>Conecta</strong> 60+</span><button class="sidebar-close" type="button" data-sidebar-action="sidebar-close" aria-label="Fechar menu">${icon('x')}</button></div><nav class="sidebar-nav">${navItems.map((item) => `<button type="button" data-sidebar-action="${item.action}"${active(item.activeActions)}>${icon(item.icon)}<span>${item.label}</span></button>`).join('')}</nav></aside><button class="sidebar-backdrop${state.sidebarOpen ? ' sidebar-visible' : ''}" type="button" data-sidebar-action="sidebar-close" aria-label="Fechar menu lateral"></button>`;
  }

  function render(focus = true) {
    const content = state.screen === 'home' ? home() : state.screen === 'search' ? searchPage() : state.screen === 'device' ? device() : state.screen === 'tutorial' ? tutorial() : state.screen === 'safety-lesson' ? safetyLesson() : state.screen === 'family' ? `<section class="flow family-flow"><button class="back-link" data-action="home">${icon('arrow-left')} Voltar para o início</button><div id="family-area"></div></section>` : state.screen === 'complete' ? complete() : category();
    app.innerHTML = `<div class="app-shell">${sidebar()}<button class="sidebar-toggle" type="button" data-sidebar-action="sidebar-open" aria-label="Abrir menu lateral" aria-expanded="${state.sidebarOpen}">${icon('menu')} <span>Menu</span></button><div class="app-content">${content}</div></div>`;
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
      const step = state.tutorial.steps[state.step];
      if (step.audioText && step.audioText !== step.text) app.querySelector('.instruction').insertAdjacentHTML('afterend', `<details class="audio-transcript"><summary>Texto do áudio</summary><p>${escapeHtml(step.audioText)}</p></details>`);
      app.querySelector('.instruction').insertAdjacentHTML('afterend', `<p class="practice-note">Você faz a tarefa no seu celular. Este guia não vê nem controla seu aparelho.</p><div class="practice-actions"><button class="button primary" data-action="next">${icon('check')} Consegui</button><button class="button secondary" data-action="try-again">${icon('rotate-ccw')} Quero tentar novamente</button></div><p class="practice-status" role="status"></p>`);
      app.querySelector('.step-navigation').insertAdjacentHTML('afterend', `<section class="save-progress" aria-labelledby="save-progress-title"><div><h2 id="save-progress-title">Continuar depois</h2><p>Se você escolher salvar, guardaremos neste navegador o tutorial, a etapa e os dados informados do celular. Para atualizar o ponto salvo, toque em salvar novamente. Um novo salvamento substitui o anterior.</p></div><div class="save-actions"><button class="button secondary" data-action="save-progress">${icon('bookmark')} Salvar progresso</button><button class="button secondary" data-action="delete-progress">${icon('trash-2')} Apagar progresso salvo</button></div><p class="save-status" role="status"></p></section>`);
    }
    if (state.screen === 'tutorial' && state.tutorial && state.help && !staticHosting) {
      window.mountAssistant(app.querySelector('.help-content'), {
        brand: state.brand, os: state.os, model: state.model, version: state.version,
        tutorial: state.tutorial.title, step: state.tutorial.steps[state.step].title,
        instruction: state.tutorial.steps[state.step].text
      }, (text) => speak(text), speechAvailable && state.audioEnabled);
    }
    if (currentEducation()) app.querySelector('.safety-flow').insertAdjacentHTML('beforeend', educationControls());
    if (window.lucide) window.lucide.createIcons();
    if ((state.screen === 'tutorial' && state.tutorial) || state.screen === 'safety-lesson' || currentEducation()) updateAudioControls();
    if (focus) { const heading = state.screen === 'tutorial' ? app.querySelector('.step-copy h2') : app.querySelector('h1'); if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); } else app.focus({ preventScroll: true }); window.scrollTo(0, 0); }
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
    if (event.target.id === 'audio-toggle') { window.ConectaAccessibility.setAudioEnabled(event.target.checked); document.getElementById('audio-toggle')?.focus(); }
  });
  app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action], [data-sidebar-action]');
    if (!button) return;
    const action = button.dataset.action || button.dataset.sidebarAction;
    if (action === 'sidebar-open') { state.sidebarOpen = true; app.querySelector('.sidebar')?.classList.add('sidebar-open'); app.querySelector('.sidebar-backdrop')?.classList.add('sidebar-visible'); button.setAttribute('aria-expanded', 'true'); app.querySelector('.sidebar-close')?.focus(); return; }
    if (action === 'sidebar-close') { state.sidebarOpen = false; app.querySelector('.sidebar')?.classList.remove('sidebar-open'); app.querySelector('.sidebar-backdrop')?.classList.remove('sidebar-visible'); app.querySelector('.sidebar-toggle')?.setAttribute('aria-expanded', 'false'); app.querySelector('.sidebar-toggle')?.focus(); return; }
    if (state.sidebarOpen) state.sidebarOpen = false;
    if (action === 'education-listen') {
      const content = app.querySelector('.guidance').cloneNode(true);
      content.querySelectorAll('button, a').forEach((item) => item.remove());
      speak([...content.children].map((item) => item.textContent.trim()).filter(Boolean).join(' ')); return;
    }
    if (action === 'education-save' || action === 'education-complete') {
      const current = currentEducation();
      const status = app.querySelector('.education-tools .save-status');
      try {
        const data = readEducation();
        data[current.id] = { step: current.step, completed: action === 'education-complete' || Boolean(data[current.id] && data[current.id].completed) };
        localStorage.setItem(educationKey, JSON.stringify(data));
        status.textContent = action === 'education-complete' ? 'Conteúdo marcado como concluído neste navegador.' : 'Progresso salvo neste navegador.';
      } catch (error) { status.textContent = 'Não foi possível salvar o progresso neste navegador. Confira o armazenamento e tente novamente.'; }
      return;
    }
    if (action === 'education-resume' || action === 'education-delete') {
      try {
        const data = readEducation();
        const id = button.dataset.id;
        if (!Object.hasOwn(data, id)) throw new Error('Progresso não encontrado');
        if (action === 'education-delete') { delete data[id]; localStorage.setItem(educationKey, JSON.stringify(data)); render(false); return; }
        if (id === 'password') { state.passwordStep = data[id].step; state.passwordAnswer = null; state.safetyTopic = 'criar-senhas'; state.screen = 'password-tutorial'; }
        if (id === 'google' || id === 'recovery') { state.guideId = id; state.guideStep = data[id].step; state.guidePlatform = ''; state.safetyTopic = 'guardar-senhas'; state.screen = 'account-guide'; }
        if (id === 'news') { state.newsStep = data[id].step; state.safetyTopic = 'noticias'; state.screen = 'safety-news'; }
        if (id === 'activity') { state.activityStep = data[id].step; state.activityAnswer = null; state.safetyTopic = 'noticias'; state.screen = 'news-activity'; }
        if (id.startsWith('safety-')) { state.safetyId = id.slice('safety-'.length); state.safetyAnswer = null; state.screen = 'safety-lesson'; }
        stopAudio(); render();
      } catch (error) { app.querySelector('.save-status').textContent = 'Não foi possível acessar o progresso neste navegador.'; }
      return;
    }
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
    if (action === 'password-answer') {
      const answer = Number(button.dataset.answer);
      if (!Number.isInteger(answer) || answer < 0 || answer >= passwordChoices.length) return;
      state.passwordAnswer = answer; render(false); app.querySelector('#password-feedback').focus(); return;
    }
    if (action === 'guide-platform') {
      if (!guidePlatforms.some((item) => item.id === button.dataset.platform)) return;
      state.guidePlatform = button.dataset.platform; render(false);
      app.querySelector(`[data-platform="${state.guidePlatform}"]`).focus(); return;
    }
    if (action === 'activity-answer') {
      const answer = Number(button.dataset.answer);
      if (!Number.isInteger(answer) || answer < 0 || answer >= window.NEWS_EDUCATION.choices.length) return;
      state.activityAnswer = answer; render(false); app.querySelector('#news-feedback').focus(); return;
    }
    stopAudio();
    if (action === 'news-guide') { state.newsStep = 0; state.screen = 'safety-news'; }
    if (action === 'news-exit') state.screen = 'safety-topic';
    if (action === 'news-next') state.newsStep = Math.min(state.newsStep + 1, window.NEWS_EDUCATION.steps.length - 1);
    if (action === 'news-previous') { if (state.newsStep > 0) state.newsStep--; else state.screen = 'safety-topic'; }
    if (action === 'activity-start') { state.activityStep = 0; state.activityAnswer = null; state.screen = 'news-activity'; }
    if (action === 'activity-next') { state.activityStep = Math.min(state.activityStep + 1, window.NEWS_EDUCATION.cases.length - 1); state.activityAnswer = null; }
    if (action === 'activity-previous') { if (state.activityStep > 0) state.activityStep--; else { state.newsStep = window.NEWS_EDUCATION.steps.length - 1; state.screen = 'safety-news'; } state.activityAnswer = null; }
    if (action === 'guide-start' && Object.hasOwn(accountGuides, button.dataset.guide)) { state.guideId = button.dataset.guide; state.guideStep = 0; state.guidePlatform = ''; state.screen = 'account-guide'; }
    if (action === 'guide-next') state.guideStep = Math.min(state.guideStep + 1, accountGuides[state.guideId].steps.length - 1);
    if (action === 'guide-previous') { if (state.guideStep > 0) state.guideStep--; else state.screen = 'safety-topic'; }
    if (action === 'guide-exit') { state.guideId = ''; state.guideStep = 0; state.guidePlatform = ''; state.screen = 'safety-topic'; }
    if (action === 'password-start') { state.passwordStep = 0; state.passwordAnswer = null; state.screen = 'password-tutorial'; }
    if (action === 'password-next') { state.passwordStep = Math.min(state.passwordStep + 1, 2); }
    if (action === 'password-previous') { if (state.passwordStep > 0) state.passwordStep--; else state.screen = 'safety-topic'; state.passwordAnswer = null; }
    if (action === 'password-exit') { state.passwordStep = 0; state.passwordAnswer = null; state.screen = 'safety-topic'; }
    if (action === 'safety-topic') { state.safetyTopic = button.dataset.topic; state.screen = 'safety-topic'; }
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
  window.addEventListener('conecta:accessibility-change', (event) => {
    if (state.audioEnabled === event.detail.audioEnabled) return;
    state.audioEnabled = event.detail.audioEnabled; stopAudio();
    if (state.screen === 'tutorial' || state.screen === 'safety-lesson' || currentEducation()) render(false);
  });
  render(false);
})();