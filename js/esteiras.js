document.querySelectorAll('[data-esteira]').forEach((band) => {
  const track = band.querySelector('.esteira__trilho');
  const group = band.querySelector('.esteira__grupo');
  const button = band.querySelector('.esteira__pausa');
  if (!track || !group || !button) return;
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.setAttribute('inert', '');
  copy.querySelectorAll('img').forEach(image => { image.alt = ''; });
  track.append(copy);
  const duration = Math.max(35, group.children.length * 5);
  band.style.setProperty('--esteira-tempo', `${duration}s`);
  band.classList.add('esteira--ativa');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paused = band.classList.toggle('esteira--pausada');
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
  });
});
