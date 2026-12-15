document.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('[data-mural-foto]')];
  const dialog = document.getElementById('mural-ampliado');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = document.getElementById('mural-imagem');
  const caption = document.getElementById('mural-legenda');
  const count = document.getElementById('mural-contador');
  let current = 0;
  let opener = null;
  function render(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const thumb = link.querySelector('img');
    image.src = link.href;
    image.alt = thumb.alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent + ' — ' + thumb.alt;
    count.textContent = 'Foto ' + (current + 1) + ' de ' + links.length;
  }
  links.forEach((link,index) => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); opener = link; render(index); dialog.showModal();
  }));
  document.getElementById('mural-fechar').addEventListener('click', () => dialog.close());
  document.getElementById('mural-anterior').addEventListener('click', () => render(current - 1));
  document.getElementById('mural-proxima').addEventListener('click', () => render(current + 1));
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); render(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); render(current + 1); }
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
});
