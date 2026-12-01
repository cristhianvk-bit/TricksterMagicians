// Menú del celular
const boton = document.querySelector('.nav__btn');
const menu = document.getElementById('menu');
boton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  boton.setAttribute('aria-expanded', abierto);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', false); }
});

// Marca en el menú la sección que se está viendo
const enlaces = [...menu.querySelectorAll('a')];
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (!en.isIntersecting) return;
    enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observador.observe(s));

// El juego (Unity WebGL) no se carga hasta que se aprieta START. Va dentro de la página, en un iframe
// que deja usar el micrófono (los hechizos se lanzan con la voz) y la pantalla completa.
document.querySelectorAll('.juego[data-juego]').forEach(juego => {
  const start = juego.querySelector('.juego__start');
  const full = juego.querySelector('.juego__full');
  const estado = juego.querySelector('.juego__estado');
  const marco = juego.querySelector('.juego__marco');

  const empezar = () => {
    let iframe = marco.querySelector('iframe');
    if (iframe) { iframe.focus(); return; }
    iframe = document.createElement('iframe');
    iframe.src = juego.dataset.juego;
    iframe.title = juego.dataset.titulo;
    iframe.allow = 'fullscreen; autoplay; microphone; clipboard-write';
    iframe.allowFullscreen = true;
    marco.querySelector('.juego__espera')?.remove();
    marco.appendChild(iframe);
    start.textContent = '● En juego';
    start.classList.add('juego__start--activo');
    full.hidden = false;
    estado.textContent = 'Cargando… cuando termine la barra, haz clic dentro del juego.';
    iframe.addEventListener('load', () => {
      iframe.focus();
      estado.textContent = 'Juego iniciado. Si no responde al teclado, haz clic dentro del juego.';
    });
  };

  start.addEventListener('click', empezar);
  marco.querySelector('.juego__espera')?.addEventListener('click', empezar);
  full.addEventListener('click', () => marco.requestFullscreen && marco.requestFullscreen());
});
