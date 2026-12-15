document.addEventListener('DOMContentLoaded', () => {
  const music = document.getElementById('musica-pomar');
  const button = document.querySelector('[data-pomar-musica]');
  const status = document.getElementById('status-musica');
  if (!music || !button) return;
  music.volume = 0.22;
  const sync = () => {
    button.textContent = music.paused ? 'Tocar música ambiente' : 'Pausar música ambiente';
    button.setAttribute('aria-pressed', String(!music.paused));
  };
  button.addEventListener('click', async () => {
    if (!music.paused) { music.pause(); return; }
    if ([...document.querySelectorAll('video, audio')].some(m => m !== music && !m.paused)) {
      status.textContent = 'Pause o vídeo ou áudio que está tocando antes de iniciar a música ambiente.';
      return;
    }
    try { await music.play(); status.textContent = ''; }
    catch { status.textContent = 'Não foi possível tocar a música. Tente novamente quando o arquivo terminar de carregar.'; }
  });
  music.addEventListener('play', sync);
  music.addEventListener('pause', sync);
  document.addEventListener('play', e => {
    if ((e.target instanceof HTMLMediaElement) && e.target !== music) music.pause();
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) music.pause(); });
  sync();
});
