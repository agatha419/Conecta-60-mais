(() => {
  const conversations = new Map();

  window.mountAssistant = (container, context, speak, canSpeak) => {
    const key = JSON.stringify(context);
    const conversation = conversations.get(key) || { question: '', answer: '' };
    conversations.set(key, conversation);

    const section = document.createElement('section');
    section.className = 'ai-help';
    section.setAttribute('aria-labelledby', 'ai-help-title');
    section.innerHTML = `<div class="ai-heading"><span class="ai-icon" aria-hidden="true"><i data-lucide="messages-square"></i></span><div><h3 id="ai-help-title">Converse com a ajuda por IA</h3><p>Conte o que você está vendo ou o que não encontrou.</p></div></div><p class="ai-privacy">Sua pergunta, a conversa anterior desta etapa e os dados do tutorial e do aparelho serão enviados à OpenAI. Não escreva senhas, códigos ou dados bancários. A IA pode cometer erros.</p><form class="ai-form"><label for="ai-question">Qual é a sua dúvida?</label><textarea id="ai-question" name="question" rows="3" maxlength="1000" required placeholder="Ex.: Não encontro a opção de tela"></textarea><button type="submit" class="button primary"><i data-lucide="send" aria-hidden="true"></i> Perguntar à IA</button></form><div class="ai-status" role="status" aria-live="polite"></div><div class="ai-answer" hidden><strong>Resposta da IA</strong><p></p><button type="button" class="text-button ai-listen"><i data-lucide="volume-2" aria-hidden="true"></i> Ouvir resposta</button></div>`;
    container.append(section);

    const form = section.querySelector('form');
    const input = section.querySelector('textarea');
    const submit = section.querySelector('button[type="submit"]');
    const status = section.querySelector('.ai-status');
    const answerBox = section.querySelector('.ai-answer');
    const answerText = answerBox.querySelector('p');
    const listen = section.querySelector('.ai-listen');
    listen.disabled = !canSpeak;

    function showAnswer() {
      answerBox.hidden = !conversation.answer;
      answerText.textContent = conversation.answer;
    }
    showAnswer();
    listen.addEventListener('click', () => speak(conversation.answer));

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const question = input.value.trim();
      if (!question) { input.focus(); return; }
      if (location.protocol === 'file:') {
        status.textContent = 'Para usar a ajuda por IA, abra o aplicativo pelo servidor local. A orientação acima continua disponível.';
        return;
      }
      submit.disabled = true;
      status.textContent = 'Pensando na sua pergunta. Aguarde um momento.';
      try {
        const response = await fetch('/api/ajuda', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...context, question, previousQuestion: conversation.question, previousAnswer: conversation.answer })
        });
        const result = await response.json();
        if (!response.ok || typeof result.answer !== 'string' || !result.answer.trim()) throw new Error(result.error || 'Não foi possível obter uma resposta agora.');
        conversation.question = question;
        conversation.answer = result.answer;
        input.value = '';
        showAnswer();
        status.textContent = 'Resposta pronta.';
      } catch (error) {
        status.textContent = error.message === 'Failed to fetch' ? 'Não foi possível conectar à ajuda por IA. Tente novamente ou use a orientação acima.' : error.message;
      } finally {
        submit.disabled = false;
      }
    });
  };
})();