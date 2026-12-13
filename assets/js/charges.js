// Three-charge equilibria: sources (-1,0), (1,0), (0,1) with charges 1, 1, q and Riesz exponent
// alpha. Shows log V as a shaded contour map and every equilibrium from ChargesMath, which checks
// each point against the original gradient. The q slider is threshold-relative: 0-100 spans
// q_h/10..q_h, 100-200 spans q_h..q*, 200-300 spans q*..10q*, all logarithmic. Positions 100 and
// 200 are the exact thresholds, computed from the closed formulas.
(function () {
  var canvas = document.getElementById('charges');
  var M = window.ChargesMath;
  if (!canvas || !canvas.getContext || !M || canvas.closest('[hidden]')) return;
  var ctx = canvas.getContext('2d');
  var $ = function (id) { return document.getElementById(id); };
  var aIn = $('charges-alpha'), qIn = $('charges-q'), aOut = $('charges-alpha-val'), qOut = $('charges-q-val');
  var status = $('charges-status'), list = $('charges-list'), presets = $('charges-presets');

  var X0 = -1.25, X1 = 1.25, Y0 = -0.2, Y1 = 1.2, MASK = 0.045;
  var STOPS = [[250, 248, 243], [210, 232, 224], [150, 205, 182], [240, 214, 140], [242, 168, 92], [226, 112, 56]];
  var COL = { min: '#1f6f6a', saddle: '#c2501d', degenerate: '#5d4a7a' };
  var NAME = { min: 'minimum', saddle: 'saddle', degenerate: 'degenerate equilibrium' };
  var DESC = {
    A: 'Weak apex charge: two saddles, both on the symmetry axis. No minimum.',
    B: 'At q = q<sub>h</sub> the two off-axis saddles have just merged with the minimum into one degenerate equilibrium on the axis, leaving an ordinary saddle below it.',
    C: 'Four equilibria, the most three positive charges can have: one minimum within the plane and three saddles.',
    D: 'At q = q<sub>*</sub> the minimum and the lower saddle on the axis meet in one degenerate equilibrium. The two off-axis saddles remain.',
    E: 'Strong apex charge: two saddles, mirrored off the axis. No minimum.'
  };
  var DEF_A = 0.5, DEF_U = 150;

  var W, H, dpr, k, ox, oy, field = null, res = null, focusIdx = -1, pending = 0, exact = null;

  function px(x) { return ox + (x - X0) * k; }
  function py(y) { return oy + (Y1 - y) * k; }

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    k = Math.min(W / (X1 - X0), H / (Y1 - Y0));
    ox = (W - (X1 - X0) * k) / 2; oy = (H - (Y1 - Y0) * k) / 2;
    field = null;
  }

  function params() {
    var a = +aIn.value, u = +qIn.value, T = M.thresholds(a), q;
    exact = u === 100 ? 'h' : u === 200 ? 'star' : null;
    q = u <= 100 ? T.qh * Math.pow(10, u / 100 - 1)
      : u <= 200 ? T.qh * Math.pow(T.qstar / T.qh, (u - 100) / 100)
      : T.qstar * Math.pow(10, (u - 200) / 100);
    if (exact === 'h') q = T.qh;
    if (exact === 'star') q = T.qstar;
    return { a: a, q: q, T: T };
  }

  function fmt(v) { return v >= 0.01 ? v.toPrecision(4) : v.toExponential(3); }
  function coord(v) { var s = Math.abs(v) < 0.001 && v !== 0 ? v.toExponential(2) : v.toFixed(3); return s.replace('-', '−'); }

  // Shaded log V with contour lines, at CSS-pixel resolution. Source neighbourhoods are masked
  // for display only; the potential used for equilibria is untouched.
  function rasterise(p) {
    var rw = Math.max(2, Math.round(W)), rh = Math.max(2, Math.round(H)), f = new Float32Array(rw * rh), vals = [];
    for (var j = 0; j < rh; j++) for (var i = 0; i < rw; i++) {
      var x = X0 + (i + 0.5 - ox) / k, y = Y1 - (j + 0.5 - oy) / k, n = j * rw + i, near = false;
      for (var s = 0; s < 3; s++) if (Math.hypot(x - M.SRC[s][0], y - M.SRC[s][1]) < MASK) near = true;
      f[n] = near ? NaN : Math.log(M.potential(x, y, p.a, p.q));
      if (!near && (n % 7) === 0) vals.push(f[n]);
    }
    vals.sort(function (a, b) { return a - b; });
    var lo = vals[Math.floor(vals.length * 0.01)], hi = vals[Math.floor(vals.length * 0.97)], span = hi - lo || 1;
    var levels = 16, saddleL = (res && res.ok ? res.pts : []).filter(function (e) { return e.type !== 'min'; })
      .map(function (e) { return Math.log(M.potential(e.x, e.y, p.a, res.q)); });
    var c = document.createElement('canvas'); c.width = rw; c.height = rh;
    var g = c.getContext('2d'), img = g.createImageData(rw, rh), d = img.data;
    for (j = 0; j < rh; j++) for (i = 0; i < rw; i++) {
      n = j * rw + i;
      var v = f[n], o = n * 4;
      if (v !== v) { d[o + 3] = 0; continue; }
      var t = Math.max(0, Math.min(1, (v - lo) / span)), z = t * (STOPS.length - 1), b = Math.min(STOPS.length - 2, Math.floor(z)), w = z - b;
      var rC = STOPS[b][0] + w * (STOPS[b + 1][0] - STOPS[b][0]), gC = STOPS[b][1] + w * (STOPS[b + 1][1] - STOPS[b][1]), bC = STOPS[b][2] + w * (STOPS[b + 1][2] - STOPS[b][2]);
      var bandHere = Math.floor((v - lo) / span * levels), line = 0;
      if (i + 1 < rw && j + 1 < rh) {
        var vr = f[n + 1], vd = f[n + rw];
        if ((vr === vr && Math.floor((vr - lo) / span * levels) !== bandHere) || (vd === vd && Math.floor((vd - lo) / span * levels) !== bandHere)) line = 0.22;
        saddleL.forEach(function (L) { if ((vr === vr && (v - L) * (vr - L) <= 0) || (vd === vd && (v - L) * (vd - L) <= 0)) line = 0.55; });
      }
      d[o] = rC * (1 - line) + 40 * line; d[o + 1] = gC * (1 - line) + 50 * line; d[o + 2] = bC * (1 - line) + 55 * line; d[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  function marker(e, i, hl) {
    var x = px(e.x), y = py(e.y), r = 6;
    ctx.lineWidth = 2;
    if (hl) { ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.strokeStyle = '#f2b134'; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 2; }
    ctx.strokeStyle = '#fff'; ctx.fillStyle = COL[e.type];
    if (e.type === 'min') {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    } else if (e.type === 'saddle') {
      ctx.lineCap = 'round';
      [5, 2.6].forEach(function (lw, pass) {
        ctx.lineWidth = lw; ctx.strokeStyle = pass ? COL.saddle : '#fff';
        ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke();
      });
    } else {
      ctx.beginPath(); ctx.moveTo(x, y - r - 2); ctx.lineTo(x + r + 2, y); ctx.lineTo(x, y + r + 2); ctx.lineTo(x - r - 2, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  function draw() {
    pending = 0;
    var p = params();
    if (!field) field = rasterise(p);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(field, 0, 0, W, H);

    ctx.strokeStyle = 'rgba(34,34,34,0.55)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); M.SRC.forEach(function (s, i) { ctx[i ? 'lineTo' : 'moveTo'](px(s[0]), py(s[1])); }); ctx.closePath(); ctx.stroke();
    ctx.setLineDash([]);

    var labels = ['q₁ = 1', 'q₂ = 1', 'q₃ = ' + fmt(p.q)], off = [[-6, 22, 'right'], [6, 22, 'left'], [0, -14, 'center']];
    M.SRC.forEach(function (s, i) {
      ctx.beginPath(); ctx.arc(px(s[0]), py(s[1]), 7, 0, 7); ctx.fillStyle = '#222'; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px "Noto Sans", "Helvetica Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('+', px(s[0]), py(s[1]) + 4);
      ctx.font = 'italic 14px "Source Serif 4", Georgia, serif'; ctx.textAlign = off[i][2];
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.strokeText(labels[i], px(s[0]) + off[i][0], py(s[1]) + off[i][1]);
      ctx.fillStyle = '#1d3f3c'; ctx.fillText(labels[i], px(s[0]) + off[i][0], py(s[1]) + off[i][1]);
    });

    if (res && res.ok) {
      var placed = [];
      res.pts.forEach(function (e, i) { marker(e, i, i === focusIdx); });
      // Number labels, nudged apart when equilibria sit close together.
      ctx.font = 'bold 12px "Noto Sans", "Helvetica Neue", sans-serif'; ctx.textAlign = 'center';
      res.pts.forEach(function (e, i) {
        var tries = [[12, -10], [-12, -10], [12, 14], [-12, 14], [24, -10], [-24, -10], [24, 14], [-24, 14]], lx, ly;
        for (var t = 0; t < tries.length; t++) {
          lx = px(e.x) + tries[t][0]; ly = py(e.y) + tries[t][1];
          if (!placed.some(function (q) { return Math.abs(q[0] - lx) < 13 && Math.abs(q[1] - ly) < 13; })) break;
        }
        placed.push([lx, ly]);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.strokeText(i + 1, lx, ly + 4);
        ctx.fillStyle = COL[e.type]; ctx.fillText(i + 1, lx, ly + 4);
      });
    }
  }

  function update() {
    var p = params();
    aOut.textContent = p.a.toFixed(2);
    qOut.textContent = fmt(p.q);
    res = M.equilibria(p.a, p.q, exact);
    focusIdx = -1;
    list.innerHTML = '';
    if (!res.ok) {
      status.innerHTML = '<strong>Unresolved.</strong> The equilibria for these values could not be located to the required accuracy, so none are shown. Try a nearby value.';
    } else {
      var n = { min: 0, saddle: 0, degenerate: 0 };
      res.pts.forEach(function (e, i) {
        n[e.type]++;
        var li = document.createElement('li');
        li.tabIndex = 0;
        li.innerHTML = '<span class="charges-key charges-key-' + e.type + '" aria-hidden="true"></span>' + NAME[e.type] + ' at (' + coord(e.x) + ', ' + coord(e.y) + ')';
        li.addEventListener('focus', function () { focusIdx = i; draw(); });
        li.addEventListener('mouseenter', function () { focusIdx = i; draw(); });
        li.addEventListener('blur', function () { focusIdx = -1; draw(); });
        li.addEventListener('mouseleave', function () { focusIdx = -1; draw(); });
        list.appendChild(li);
      });
      var parts = [];
      if (n.min) parts.push(n.min + ' minimum');
      if (n.saddle) parts.push(n.saddle + (n.saddle > 1 ? ' saddles' : ' saddle'));
      if (n.degenerate) parts.push(n.degenerate + ' degenerate');
      status.innerHTML = '<strong>' + res.pts.length + ' equilibria</strong> (' + parts.join(', ') + '). ' + DESC[res.regime];
    }
    Array.prototype.forEach.call(presets.querySelectorAll('button'), function (b) {
      if (b.dataset.u) b.setAttribute('aria-pressed', String(b.dataset.u === qIn.value));
    });
    qIn.setAttribute('aria-valuetext', 'q = ' + fmt(p.q) + (exact === 'h' ? ', exactly q_h' : exact === 'star' ? ', exactly q star' : ''));
    field = null;
    if (!pending) pending = requestAnimationFrame(draw);
  }

  aIn.addEventListener('input', update);
  qIn.addEventListener('input', update);
  presets.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.u) qIn.value = b.dataset.u;
    if ('reset' in b.dataset) { aIn.value = DEF_A; qIn.value = DEF_U; }
    update();
  });
  var rt = 0;
  window.addEventListener('resize', function () { if (canvas.closest('[hidden]')) return; clearTimeout(rt); rt = setTimeout(function () { size(); draw(); }, 120); });

  size();
  update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { draw(); });
})();
