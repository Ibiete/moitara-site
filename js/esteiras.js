document.querySelectorAll('[data-esteira]').forEach((band) => {
  const track = band.querySelector('.esteira__trilho');
  const group = band.querySelector('.esteira__grupo');
  if (!track || !group) return;
  // Short ribbons need enough marks to cover the viewport throughout the loop.
  const originals = [...group.children];
  while (group.children.length < 12) {
    originals.forEach(item => group.append(item.cloneNode(true)));
  }
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.setAttribute('inert', '');
  copy.querySelectorAll('img').forEach(image => { image.alt = ''; });
  track.append(copy);
  const duration = Math.max(35, group.children.length * 5);
  band.style.setProperty('--esteira-tempo', `${duration}s`);
  band.classList.add('esteira--ativa');
});
