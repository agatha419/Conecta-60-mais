(() => {
  const key = 'conecta60-accessibility';
  const defaults = { fontSize: 100, contrast: false, audioEnabled: true, remember: false };
  const read = (name) => {
    try { return JSON.parse(window[name].getItem(key)) || null; } catch (error) { return null; }
  };
  const saved = read('localStorage');
  const session = read('sessionStorage');
  const source = session || (saved && saved.remember ? saved : null) || defaults;
  const settings = { fontSize: Number.isInteger(source.fontSize) ? Math.min(180, Math.max(100, source.fontSize)) : 100, contrast: source.contrast === true, audioEnabled: source.audioEnabled !== false, remember: source.remember === true };
  const header = document.querySelector('.topbar-inner');
  const oldControls = header.querySelector('.text-size');
  if (oldControls) oldControls.remove();
  const controls = document.createElement('details');
  controls.className = 'accessibility-settings';
  controls.innerHTML = `<summary>Acessibilidade</summary><div class="accessibility-panel"><fieldset><legend>Tamanho do texto</legend><div class="accessibility-size"><button type="button" data-setting="smaller">A− <span>Diminuir</span></button><output aria-live="polite"></output><button type="button" data-setting="larger">A+ <span>Aumentar</span></button></div></fieldset><label><input type="checkbox" data-setting="contrast"> Alto contraste</label><label><input type="checkbox" data-setting="audioEnabled"> Ativar áudio</label><label><input type="checkbox" data-setting="remember"> Salvar preferências neste navegador</label><p class="accessibility-status" role="status" aria-live="polite"></p></div>`;
  header.append(controls);
  const status = controls.querySelector('.accessibility-status');

  function apply() {
    document.documentElement.style.fontSize = `${settings.fontSize}%`;
    document.documentElement.classList.toggle('high-contrast', settings.contrast);
    if (!settings.audioEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    controls.querySelector('output').textContent = `${settings.fontSize}%`;
    controls.querySelector('[data-setting="smaller"]').disabled = settings.fontSize <= 100;
    controls.querySelector('[data-setting="larger"]').disabled = settings.fontSize >= 180;
    for (const name of ['contrast', 'audioEnabled', 'remember']) controls.querySelector(`[data-setting="${name}"]`).checked = settings[name];
    let sessionSaved = true;
    try { sessionStorage.setItem(key, JSON.stringify(settings)); } catch (error) { sessionSaved = false; }
    try {
      if (settings.remember) localStorage.setItem(key, JSON.stringify(settings));
      else localStorage.removeItem(key);
      status.textContent = settings.remember ? 'Preferências salvas neste navegador.' : sessionSaved ? 'Preferências disponíveis nesta sessão.' : 'Suas preferências valem apenas nesta tela.';
    } catch (error) { status.textContent = sessionSaved ? 'Não foi possível salvar para próximas visitas. Suas preferências valem nesta sessão.' : 'Não foi possível salvar. Suas preferências valem apenas nesta tela.'; }
    window.dispatchEvent(new CustomEvent('conecta:accessibility-change', { detail: { ...settings } }));
  }
  controls.addEventListener('click', (event) => {
    const setting = event.target.closest('button')?.dataset.setting;
    if (setting === 'smaller' || setting === 'larger') { settings.fontSize = Math.min(180, Math.max(100, settings.fontSize + (setting === 'larger' ? 10 : -10))); apply(); }
  });
  controls.addEventListener('change', (event) => {
    const name = event.target.dataset.setting;
    if (['contrast', 'audioEnabled', 'remember'].includes(name)) { settings[name] = event.target.checked; apply(); }
  });
  window.ConectaAccessibility = { get: () => ({ ...settings }), setAudioEnabled: (enabled) => { settings.audioEnabled = Boolean(enabled); apply(); } };
  document.addEventListener('invalid', (event) => {
    const field = event.target;
    if (!field.matches('input, select, textarea')) return;
    const group = field.type === 'radio' ? field.closest('fieldset') : field.closest('label');
    if (!group) return;
    let message = group.querySelector('.validation-error');
    if (!message) { message = document.createElement('span'); message.className = 'validation-error'; message.id = `validation-${Math.random().toString(36).slice(2)}`; message.setAttribute('role', 'alert'); group.append(message); }
    message.textContent = field.validity.valueMissing ? 'Escolha ou preencha esta informação para continuar.' : field.validity.patternMismatch ? 'Confira o formato indicado e tente novamente.' : field.validity.tooShort ? `Digite pelo menos ${field.minLength} caracteres.` : field.validity.typeMismatch ? 'Confira o formato informado.' : 'Confira esta informação e tente novamente.';
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', [...new Set([...(field.getAttribute('aria-describedby') || '').split(' '), message.id].filter(Boolean))].join(' '));
  }, true);
  document.addEventListener('input', (event) => {
    const field = event.target;
    if (!field.matches('input, select, textarea') || !field.validity.valid) return;
    const group = field.type === 'radio' ? field.closest('fieldset') : field.closest('label');
    const message = group?.querySelector('.validation-error');
    if (message) {
      group.querySelectorAll('[aria-invalid]').forEach((item) => { item.removeAttribute('aria-invalid'); const remaining = (item.getAttribute('aria-describedby') || '').split(' ').filter((id) => id && id !== message.id); if (remaining.length) item.setAttribute('aria-describedby', remaining.join(' ')); else item.removeAttribute('aria-describedby'); });
      message.remove();
    }
  });
  apply();
})();