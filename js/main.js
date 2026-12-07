(function () {
  'use strict';

  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  var navAlto = 64;
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Menú móvil ---- */
  function cerrarMenu() {
    menu.classList.remove('abierto');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú');
  }

  btn.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', String(abierto));
    btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrarMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 760) cerrarMenu();
  });

  /* ---- Desplazamiento suave con compensación de la barra fija ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      var id = enlace.getAttribute('href');
      if (id.length < 2) return;
      var destino = document.querySelector(id);
      if (!destino) return;
      e.preventDefault();
      cerrarMenu();
      var y = destino.getBoundingClientRect().top + window.pageYOffset - navAlto;
      window.scrollTo({ top: y, behavior: sinMovimiento ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  /* ---- Al reproducir un video, pausar los demás ---- */
  var videos = document.querySelectorAll('.video video');
  videos.forEach(function (v) {
    v.addEventListener('play', function () {
      videos.forEach(function (otro) {
        if (otro !== v && !otro.paused) otro.pause();
      });
    });
  });

  /* ---- Año del pie de página ---- */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
