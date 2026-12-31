// Menú móvil, filtro de proyectos y visor de fotos. Sin dependencias.
(() => {
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu');
  if (boton && menu) {
    const cerrar = () => { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); };
    boton.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
    });
    menu.addEventListener('click', (ev) => { if (ev.target.closest('a')) cerrar(); });
  }

  const filtros = document.querySelectorAll('.filtro');
  const proyectos = document.querySelectorAll('.proyecto');
  filtros.forEach((f) => f.addEventListener('click', () => {
    filtros.forEach((x) => x.classList.toggle('activo', x === f));
    const id = f.dataset.filtro;
    proyectos.forEach((p) => {
      const cats = (p.dataset.categorias || '').split(' ');
      p.hidden = id !== 'todos' && !cats.includes(id);
    });
  }));
  // Visor de fotos: amplía las imágenes de la galería; flechas para navegar, Esc para cerrar.
  const visor = document.querySelector('.visor');
  const enlaces = [...document.querySelectorAll('.galeria a.ampliar')];
  if (visor && enlaces.length && typeof visor.showModal === 'function') {
    const img = visor.querySelector('img');
    const pie = visor.querySelector('.pie-visor');
    let actual = 0;
    const mostrar = (i) => {
      actual = (i + enlaces.length) % enlaces.length;
      const a = enlaces[actual];
      const fig = a.closest('figure');
      img.src = a.href;
      img.alt = a.querySelector('img').alt;
      pie.textContent = fig?.querySelector('figcaption')?.textContent || '';
    };
    enlaces.forEach((a, i) => a.addEventListener('click', (ev) => {
      ev.preventDefault(); mostrar(i); visor.showModal();
    }));
    visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
    visor.addEventListener('click', (ev) => { if (ev.target === visor) visor.close(); });
    visor.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') mostrar(actual + 1);
      if (ev.key === 'ArrowLeft') mostrar(actual - 1);
    });
  }
})();
