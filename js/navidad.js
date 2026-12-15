/* ============================================
   ALERICK GLAM — Nieve navideña (solo decoración)
   Agrega unos pocos copos que caen despacio dentro del hero,
   del encabezado de las categorías y del banner de Navidad.
   No toca el carrito, los filtros ni el catálogo.
   Si la persona pidió "reducir movimiento", no hace nada.
   ============================================ */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var small = window.innerWidth < 600;
  var zones = document.querySelectorAll('.hero, .page-hero, .xmas-banner__card');

  function rand(min, max) { return min + Math.random() * (max - min); }

  zones.forEach(function (zone) {
    var isBanner = zone.classList.contains('xmas-banner__card');
    var count = isBanner ? (small ? 7 : 12) : (small ? 9 : 16);
    var layer = document.createElement('div');
    layer.className = 'xmas-snow';
    layer.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < count; i++) {
      var flake = document.createElement('i');
      var isFlake = i % 4 === 0;
      if (isFlake) flake.className = 'is-flake';
      var duration = rand(14, 24);
      flake.style.setProperty('--x', rand(1, 99).toFixed(1) + '%');
      flake.style.setProperty('--s', (isFlake ? rand(9, 13) : rand(3, 6)).toFixed(1) + 'px');
      flake.style.setProperty('--d', duration.toFixed(1) + 's');
      // Retraso negativo: los copos ya están repartidos al cargar la página.
      flake.style.setProperty('--delay', (-rand(0, duration)).toFixed(1) + 's');
      flake.style.setProperty('--sway', rand(4, 7).toFixed(1) + 's');
      flake.style.setProperty('--o', (isBanner ? rand(0.5, 0.85) : rand(0.45, 0.8)).toFixed(2));
      layer.appendChild(flake);
    }

    zone.insertBefore(layer, zone.firstChild);
  });
})();
