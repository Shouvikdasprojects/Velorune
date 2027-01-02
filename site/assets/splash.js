// The opening's dive, ported from the web player's opening.ts and
// openingDraw.ts (themselves a port of the app's OpeningReveal.kt):
// after the settle and glint (assets/splash.css), the page dives into
// the mark. It becomes a window onto the site, outlined in white,
// and rushes forward until the site fills the screen.
(function () {
  var splash = document.getElementById('splash');
  if (!splash) return;
  // Left out with reduced motion in the system, as in the player.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof Path2D === 'undefined') { splash.remove(); return; }
  // Once per session: a return visit in the same session skips the opening.
  var seen = false;
  try {
    seen = !!window.sessionStorage.getItem('Velorune-splash');
    if (!seen) window.sessionStorage.setItem('Velorune-splash', '1');
  } catch (e) { /* storage unavailable: play the opening as before */ }
  if (seen) { splash.remove(); return; }
  // The page stays put until the opening is over.
  document.documentElement.classList.add('opening');
  function unlock() { document.documentElement.classList.remove('opening'); }
  var MARK_D = 'M27 28h15.5L54 63 65.5 28H81L61 80H47L27 28z';
  var SETTLE_MS = 620, HOLD_MS = 60, DIVE_MS = 900, MAX_STEP_MS = 34;
  var VIEWPORT = 108, START_PX = 240, RIM_PX = 2.5, ZOOM = 90;
  function smooth(from, to, x) { var t = Math.min(1, Math.max(0, (x - from) / (to - from))); return t * t * (3 - 2 * t); }
  function bezier(x1, y1, x2, y2) {
    function at(a, b, t) { return 3 * a * t * Math.pow(1 - t, 2) + 3 * b * t * t * (1 - t) + Math.pow(t, 3); }
    return function (t) {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      var lo = 0, hi = 1;
      for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (at(x1, x2, mid) < t) lo = mid; else hi = mid; }
      return at(y1, y2, (lo + hi) / 2);
    };
  }
  var DIVE_EASE = bezier(0.6, 0, 0.85, 0.35);
  function drawDive(ctx, mark, w, h, progress) {
    var dv = DIVE_EASE(progress);
    // The mark's size as the splash leaves it: min(240px, 42vmin) across, settled to 105%.
    var base = Math.min(START_PX, Math.min(w, h) * 0.42) / VIEWPORT;
    // A big screen needs a bigger dive for the mark's band to cover it.
    var zoom = ZOOM * Math.max(1, Math.max(w, h) / 900);
    var s = base * 1.05 * Math.exp(Math.log(zoom) * dv * dv);
    var window_ = smooth(0.04, 0.28, dv);
    var fade = 1 - smooth(0.8, 1, dv);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = fade;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2 - (VIEWPORT / 2) * s, h / 2 - (VIEWPORT / 2) * s);
    ctx.scale(s, s);
    ctx.globalAlpha = 1 - window_;
    ctx.fillStyle = '#fff';
    ctx.fill(mark);
    // Then the mark becomes a window onto the site.
    if (window_ > 0) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = window_;
      ctx.fillStyle = '#000';
      ctx.fill(mark);
      ctx.globalCompositeOperation = 'source-over';
    }
    // Its white edge outlines the window, the same width on screen however big the mark gets.
    if (fade > 0 && dv > 0) {
      ctx.globalAlpha = fade * Math.min(1, dv * 20);
      ctx.strokeStyle = '#fff';
      ctx.lineJoin = 'round';
      ctx.lineWidth = RIM_PX / s;
      ctx.stroke(mark);
    }
    ctx.restore();
  }
  function dive() {
    if (!splash.isConnected) return;
    // The entrance choreography starts mid-dive, while the
    // window is still opening onto the page.
    window.dispatchEvent(new CustomEvent('Velorune:dive'));
    var canvas = document.createElement('canvas');
    canvas.id = 'splashCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;';
    var ctx = canvas.getContext('2d');
    if (!ctx) { splash.remove(); unlock(); return; }
    // The visible screen, matching the splash's 100dvh box, so the mark
    // sits in the same centre in both halves of the opening.
    var vv = window.visualViewport;
    var width = vv ? vv.width : window.innerWidth, height = vv ? vv.height : window.innerHeight;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    var mark = new Path2D(MARK_D);
    var progress = 0, last = -1;
    function frame(now) {
      if (last >= 0) progress += Math.min(now - last, MAX_STEP_MS) / DIVE_MS;
      last = now;
      if (progress >= 1) { canvas.remove(); unlock(); return; }
      drawDive(ctx, mark, width, height, progress);
      requestAnimationFrame(frame);
    }
    // The canvas takes the splash's place in one frame: drawn as it was left, then the splash goes.
    drawDive(ctx, mark, width, height, 0);
    document.body.appendChild(canvas);
    splash.remove();
    requestAnimationFrame(frame);
  }
  // The splash's settle and glint have finished, and the page has drawn its first frames.
  var settled = new Promise(function (resolve) { setTimeout(resolve, Math.max(0, SETTLE_MS + HOLD_MS - performance.now())); });
  var drawn = new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  Promise.all([settled, drawn]).then(dive);
  // If anything goes wrong, the page is never left behind the splash.
  setTimeout(function () {
    if (splash.isConnected) splash.remove();
    var c = document.getElementById('splashCanvas'); if (c) c.remove();
    unlock();
  }, 4000);
})();
