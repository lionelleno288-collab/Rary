
  document.querySelectorAll(".menu-item").forEach(a => {
    a.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey) return;      // ouverture dans un nouvel onglet : on ne bloque pas
      e.preventDefault();
      a.classList.add("is-clicked");
      setTimeout(() => { location.href = a.href; }, 450);
    });
  });

  
(() => {
  const collage = document.querySelector('.collage');
  if (!collage) return;

  const wraps = collage.querySelectorAll(
    '.tape-wrap, .tape-wrap2, .tape-wrap3, .tape-wrap4, .tape-wrap5, .tape-wrap6'
  );

  let active = null;                      

  wraps.forEach(wrap => {
    wrap.classList.add('draggable');
    const bar = wrap.firstElementChild;      

    let dx = 0, dy = 0;                   
    let pid = null;                       
    let startX, startY, startDx, startDy, u, minX, maxX, minY, maxY;

    wrap.addEventListener('pointerdown', e => {
      if (active) return;
      if (!bar.contains(e.target)) return;  // toucher à côté ne fait rien                                          // un autre bandeau est déjà en cours : on ignore
      if (e.pointerType === 'mouse' && e.button !== 0) return;     // clic gauche uniquement

      active = wrap;
      pid = e.pointerId;
      bar.setPointerCapture(pid);                                 // continue de suivre même si le pointeur sort du bandeau

      
      const c = collage.getBoundingClientRect();
      const r = wrap.firstElementChild.getBoundingClientRect();    // le bandeau visible (.mess...)
      u = c.width / 430;                                           // 1u en pixels écran

      
      minX = Math.min(c.left   - r.left,   0) / u;
      maxX = Math.max(c.right  - r.right,  0) / u;
      minY = Math.min(c.top    - r.top,    0) / u;
      maxY = Math.max(c.bottom - r.bottom, 0) / u;

      startX = e.clientX; startY = e.clientY;
      startDx = dx;       startDy = dy;

      wrap.classList.add('is-dragging');
    });

    wrap.addEventListener('pointermove', e => {
      if (active !== wrap || e.pointerId !== pid) return;

      const moveX = (e.clientX - startX) / u;                      // déplacement converti en unités u
      const moveY = (e.clientY - startY) / u;

      dx = startDx + Math.max(minX, Math.min(maxX, moveX));        // on bloque aux bords du collage
      dy = startDy + Math.max(minY, Math.min(maxY, moveY));

      wrap.style.setProperty('--dx', dx);
      wrap.style.setProperty('--dy', dy);
    });

    const stop = e => {
      if (active !== wrap || e.pointerId !== pid) return;
      if (bar.hasPointerCapture(pid)) bar.releasePointerCapture(pid);
      wrap.classList.remove('is-dragging');

     
      dx = 0; dy = 0;
      wrap.style.setProperty('--dx', 0);
      wrap.style.setProperty('--dy', 0);

      active = null;                                               // un autre bandeau peut être pris
      pid = null;
    };
    wrap.addEventListener('pointerup', stop);
    wrap.addEventListener('pointercancel', stop);
  });
})();

(() => {
  const collage = document.querySelector('.collage');
  if (!collage) return;

  collage.classList.add('reveal');                 // cache les bandeaux (uniquement si le JS fonctionne)

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      collage.classList.add('is-visible');         // lance l'animation
      obs.disconnect();                            // une seule fois
    }
  }, { threshold: 0.25 });                         // quand 25 % du collage est visible

  obs.observe(collage);
})();