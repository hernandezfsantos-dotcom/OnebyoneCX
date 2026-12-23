(() => {
  const film = document.querySelector('#home .model-film video[data-editorial-video]');
  if (!film) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Use two scroll thresholds: small movements at the top won't restart the film.
  const top = 32;
  const away = 144;
  let readyForVisit = true;

  function checkVisit() {
    const scroll = window.scrollY;
    if (scroll >= away) readyForVisit = true;
    if (scroll > top || !readyForVisit || document.hidden || reducedMotion.matches) return;
    readyForVisit = false;

    film.muted = true;
    // Calling play on an ended video starts it at the beginning. Explicitly
    // seek also handles returning to the top before the first run finishes.
    if (film.currentTime > 0) film.currentTime = 0;
    film.play().catch(() => {
      // If the browser blocks autoplay, leave the original still frame in place.
    });
  }

  window.addEventListener('scroll', checkVisit, { passive: true });
  window.addEventListener('pageshow', checkVisit);
  document.addEventListener('visibilitychange', checkVisit);
  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) film.pause();
      else checkVisit();
    });
  }
  checkVisit();
})();
