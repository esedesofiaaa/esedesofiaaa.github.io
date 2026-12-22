// Menú móvil y filtro de proyectos. Sin dependencias.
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
})();
