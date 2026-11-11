(() => {
  const stopWords = new Set(['a', 'as', 'o', 'os', 'um', 'uma', 'de', 'da', 'do', 'das', 'dos', 'no', 'na', 'meu', 'minha', 'quero', 'como', 'fazer', 'para', 'pra', 'por', 'com', 'celular', 'telefone', 'aparelho', 'deixar', 'mudar']);
  const synonyms = { letra: 'letra', letras: 'letra', fonte: 'letra', fontes: 'letra', texto: 'letra', textos: 'letra', palavras: 'letra', palavra: 'letra', aumentar: 'maior', aumento: 'maior', aumente: 'maior', grande: 'maior', grandes: 'maior', maiores: 'maior', maior: 'maior', pequena: 'pequena', pequenas: 'pequena', pequeno: 'pequena', tamanho: 'tamanho' };
  const categories = [
    { name: 'Celular', action: 'cellphone', keywords: ['celular', 'telefone', 'internet', 'wifi', 'conectar', 'letra', 'fonte', 'tela'] },
    { name: 'Aplicativos', action: 'apps', keywords: ['aplicativo', 'aplicativos', 'app', 'apps', 'baixar', 'instalar', 'foto', 'imagem', 'video', 'chamada', 'mensagem', 'whatsapp'] },
    { name: 'Segurança', action: 'safety', keywords: ['golpe', 'golpes', 'seguranca', 'proteger', 'senha', 'fraude'] }
  ];
  const normalize = (value) => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const words = (value) => normalize(value).split(/\s+/).filter((word) => word && !stopWords.has(word)).map((word) => synonyms[word] || word);

  function list() {
    const tasks = new Map();
    window.TUTORIALS.forEach((tutorial) => {
      if (!tasks.has(tutorial.task)) tasks.set(tutorial.task, { task: tutorial.task, title: tutorial.title, description: tutorial.description, category: tutorial.category, difficulty: tutorial.difficulty, keywords: tutorial.keywords || [] });
    });
    window.SAFETY_LESSONS.forEach((lesson) => {
      const task = `safety:${lesson.id}`;
      tasks.set(task, { task, title: lesson.title, description: lesson.situation, category: 'Segurança', difficulty: 'Fácil', keywords: ['golpe', 'golpes', lesson.warning] });
    });
    return [...tasks.values()];
  }

  function search(query, category) {
    const terms = words(query);
    return list().filter((tutorial) => {
      if (category && tutorial.category !== category) return false;
      if (!normalize(query)) return true;
      if (!terms.length) return false;
      const searchable = new Set(words([tutorial.title, tutorial.description, tutorial.task, ...tutorial.keywords].join(' ')));
      return terms.every((term) => searchable.has(term));
    });
  }

  function related(query, category) {
    if (!normalize(query) && category) return categories.filter((item) => item.name === category);
    const tokens = normalize(query).split(/\s+/);
    const matches = categories.filter((category) => category.keywords.some((keyword) => tokens.includes(keyword)));
    return matches.length ? matches : categories;
  }

  window.TutorialCatalog = { list, search, related };
})();