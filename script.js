(() => {
  const video = document.getElementById('cetreria');
  const button = document.getElementById('video-control');
  const label = document.getElementById('control-label');
  const symbol = document.getElementById('control-symbol');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!video || !button) return;
  const update = () => {
    label.textContent = video.paused ? 'Reproducir video' : 'Pausar video';
    symbol.textContent = video.paused ? '▶' : 'Ⅱ';
  };
  const fallback = () => { video.hidden = true; button.hidden = true; };
  video.muted = true;
  video.defaultMuted = true;
  video.addEventListener('loadeddata', () => { video.hidden = false; button.hidden = false; update(); }, {once:true});
  video.addEventListener('error', fallback);
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  button.addEventListener('click', () => { if (video.paused) video.play().catch(update); else video.pause(); });
  preference.addEventListener?.('change', e => { if (e.matches) video.pause(); });
  // El archivo puede añadirse después: la foto permanece si todavía no existe.
  video.preload = 'metadata';
  video.src = video.dataset.src;
  video.addEventListener('loadedmetadata', () => { video.hidden = false; button.hidden = false; update(); }, {once:true});
  if (!preference.matches) {
    video.autoplay = true;
    video.play().catch(() => { update(); });
  }
})();
