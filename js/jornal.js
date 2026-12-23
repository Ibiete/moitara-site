(() => {
  const dialog = document.querySelector('[data-jornal]');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const form = dialog.querySelector('form');
  const status = dialog.querySelector('[role=status]');
  const button = form.querySelector('[type=submit]');
  const preview = !['moitara.social', 'www.moitara.social'].includes(location.hostname);
  const keys = { time: 'moitara-jornal-tempo-v1', dismissed: 'moitara-jornal-fechado-v1', subscribed: 'moitara-jornal-inscrito-v1' };
  const read = (storage, key) => { try { return storage.getItem(key); } catch { return null; } };
  const save = (storage, key, value) => { try { storage.setItem(key, String(value)); } catch { /* Navegação privada: não bloqueia a leitura. */ } };
  let elapsed = Math.max(0, Math.min(60000, Number(read(sessionStorage, keys.time)) || 0));
  let shown = false;
  let busy = false;
  let success = false;
  const recentDismissal = () => Date.now() - Number(read(localStorage, keys.dismissed) || 0) < 7 * 86400000;
  const open = (manual = false) => {
    if (dialog.open || busy) return;
    if (!manual && (shown || recentDismissal() || read(localStorage, keys.subscribed))) return;
    if (!manual && (document.hidden || document.querySelector('dialog[open]') || document.activeElement?.matches('input, textarea, select, [contenteditable=true]'))) return;
    shown = true;
    dialog.showModal();
    document.body.classList.add('jornal-aberto');
    dialog.querySelector('[data-jornal-fechar]').focus();
  };
  if (preview) dialog.querySelector('[data-jornal-previa]').hidden = false;
  dialog.querySelector('[data-jornal-fechar]').addEventListener('click', () => { if (!busy) dialog.close(); });
  dialog.addEventListener('cancel', (event) => { if (busy) event.preventDefault(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('jornal-aberto');
    if (!success) save(localStorage, keys.dismissed, Date.now());
  });
  document.querySelectorAll('[data-jornal-abrir]').forEach((el) => el.addEventListener('click', () => open(true)));
  // Conta apenas o tempo com a aba visível e preserva o total entre páginas.
  let last = Date.now();
  const timer = setInterval(() => {
    const now = Date.now();
    if (!document.hidden) elapsed += Math.min(now - last, 1500);
    last = now;
    save(sessionStorage, keys.time, Math.min(elapsed, 60000));
    if (elapsed >= 60000) {
      open();
      if (shown || recentDismissal() || read(localStorage, keys.subscribed)) clearInterval(timer);
    }
  }, 1000);
  document.addEventListener('visibilitychange', () => { last = Date.now(); });
  if (new URLSearchParams(location.search).get('jornal') === 'preview' && preview) open(true);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    status.textContent = '';
    if (form.elements.website.value) return;
    if (preview) {
      status.textContent = 'Prévia: inscrição simulada. Nenhum e-mail foi salvo ou enviado.';
      return;
    }
    busy = true;
    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Inscrevendo…';
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.elements.email.value.trim(),
          'Consentimento para novidades da Moitará': true,
          'Texto do consentimento': dialog.querySelector('[data-jornal-consentimento]').textContent.trim(),
          'Versão do consentimento': 'novidades-v1',
          'Data do consentimento': new Date().toISOString(),
          'Página': location.origin + location.pathname,
          'Origem': 'Janela Fique por dentro da Moitará'
        }), signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error('Inscrição não confirmada');
      const result = await response.json();
      if (!result.id || !['processed', 'pending'].includes(result.status)) throw new Error('Resposta inesperada');
      success = true;
      save(localStorage, keys.subscribed, '1');
      form.reset();
      status.textContent = 'Inscrição recebida! Seu e-mail foi cadastrado para acompanhar as novidades da Moitará.';
    } catch {
      status.textContent = 'Não conseguimos confirmar sua inscrição agora. Tente novamente em instantes.';
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = label;
    }
  });
})();
