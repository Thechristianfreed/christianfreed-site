// christianfreed.com, shared behaviour. Kept small: the site works without it.
(function () {
  // Illustration slots: if a Gemini image isn't in img/gemini/ yet, show the labelled placeholder.
  function markMissing(img) {
    var art = img.closest('.art');
    if (art) { art.classList.add('missing'); img.remove(); }
  }
  document.querySelectorAll('.art > img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
    else img.addEventListener('error', function () { markMissing(img); });
  });

  // Nav gets a hairline once the page scrolls.
  var nav = document.querySelector('.site-nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Copy-email buttons.
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = label; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done(text); });
      else done(text);
    });
  });

  // Small-multiple trend charts: hover a month to see its value.
  document.querySelectorAll('.plot').forEach(function (plot) {
    var svg = plot.querySelector('svg');
    var dot = svg && svg.querySelector('.hover-dot');
    var rule = svg && svg.querySelector('.hover-rule');
    if (!svg || !dot || !rule) return;
    var vbw = svg.viewBox.baseVal.width;
    var tip = document.createElement('div');
    tip.className = 'chart-tip';
    tip.hidden = true;
    plot.appendChild(tip);
    var hide = function () { tip.hidden = true; dot.style.opacity = 0; rule.style.opacity = 0; };
    svg.querySelectorAll('.hit').forEach(function (hit) {
      hit.addEventListener('mouseenter', function () {
        var x = +hit.getAttribute('data-x'), y = +hit.getAttribute('data-y');
        dot.setAttribute('cx', x); dot.setAttribute('cy', y);
        rule.setAttribute('x1', x); rule.setAttribute('x2', x);
        dot.style.opacity = 1; rule.style.opacity = 1;
        tip.innerHTML = '<b>' + hit.getAttribute('data-v') + ' cars</b> · ' + hit.getAttribute('data-m');
        tip.hidden = false;
        var s = svg.getBoundingClientRect().width / vbw, half = tip.offsetWidth / 2;
        var left = Math.min(Math.max(x * s, half), plot.clientWidth - half);
        tip.style.left = left + 'px';
        tip.style.top = (y * s) + 'px';
      });
    });
    svg.addEventListener('mouseleave', hide);
  });

  // scenes: start

  // Animated scrapbook scenes: the intro plays once when the scene scrolls into view, then small
  // idle loops. The button pauses it, and pressing it again starts it over from the top. Off screen
  // it pauses; with reduced motion it stays on the still final frame.
  (function () {
    if (!window.IntersectionObserver || !window.matchMedia) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var INTRO = 5200;
    document.querySelectorAll('.scene').forEach(function (fig) {
      var host = fig.closest('.scene-host') || fig.parentNode;
      var btn = host.querySelector('.scene-toggle');
      var label = btn && btn.querySelector('.sr');
      var timer = 0, started = false, visible = false, cut = false;
      // lazy images inside a clip may never be fetched, so once the scene is in view, ask for all of them
      var ready = null;
      var load = function () {
        return ready || (ready = Promise.all(Array.prototype.map.call(fig.querySelectorAll('img'), function (img) {
          img.loading = 'eager';
          return img.decode ? img.decode().catch(function () {}) : null;
        })));
      };
      var play = function () {
        started = true; cut = false;
        fig.classList.remove('play', 'idle');
        fig.classList.add('armed');
        void fig.offsetWidth;
        fig.classList.remove('armed');
        fig.classList.add('play');
        clearTimeout(timer);
        timer = setTimeout(function () { fig.classList.remove('play'); fig.classList.add('idle'); }, INTRO);
      };
      fig.replay = play;
      fig.classList.add('armed');
      if (btn) {
        btn.hidden = false;
        btn.addEventListener('click', function () {
          var paused = fig.classList.toggle('paused');
          btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
          if (label) label.textContent = paused ? 'Play animation from the start' : 'Pause animation';
          if (!paused) play();
        });
      }
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        fig.classList.toggle('offscreen', !visible);
        if (!visible && fig.classList.contains('play')) { clearTimeout(timer); cut = true; }
        if (visible && !fig.classList.contains('paused') && (!started || cut)) {
          started = true;
          load().then(function () { if (visible) play(); });
        }
      }, { threshold: 0.45 }).observe(fig);
    });
  })();
  // scenes: end

  // Footer year.
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
