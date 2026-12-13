// Checks for assets/js/charges-math.js. Run: node script/test-charges-math.js
// The independent count uses damped Newton on the original gradient from a grid of starts,
// without any of the symmetry reductions used by the widget.
var assert = require('assert');
var M = require('../assets/js/charges-math.js');

function near(a, b, tol, msg) { assert(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b); }

// 1. Coulomb thresholds.
var T = M.thresholds(0.5);
near(T.qh, 0.14311902359581236, 1e-14, 'q_h at alpha=0.5');
near(T.qstar, 0.25923025150680096, 1e-14, 'q* at alpha=0.5');
near(T.yh, T.sigma - T.d, 1e-15, 'y_h stable form');

// Independent equilibrium search: Newton with the analytic Hessian from a grid of starts.
function hess(p, alpha, q) {
  var d = alpha + 1, Q = [1, 1, q], a = 0, b = 0, c = 0;
  for (var i = 0; i < 3; i++) {
    var rx = p[0] - M.SRC[i][0], ry = p[1] - M.SRC[i][1], R = rx * rx + ry * ry, w = 2 * alpha * Q[i] * Math.pow(R, -d);
    a += w * (2 * d * rx * rx / R - 1); b += w * (2 * d * rx * ry / R); c += w * (2 * d * ry * ry / R - 1);
  }
  return [a, b, c];
}
function bruteCount(alpha, q) {
  var found = [];
  for (var i = 1; i < 40; i++) for (var j = 1; j < 40; j++) {
    var p = [-1 + 2 * i / 40, j / 40];
    if (!M.inTriangle(p)) continue;
    for (var k = 0; k < 200; k++) {
      var g = M.grad(p, alpha, q).g, H = hess(p, alpha, q), det = H[0] * H[2] - H[1] * H[1];
      if (!isFinite(det) || det === 0) break;
      var dx = (H[2] * g[0] - H[1] * g[1]) / det, dy = (H[0] * g[1] - H[1] * g[0]) / det, s = 1;
      while (s > 1e-6 && !M.inTriangle([p[0] - s * dx, p[1] - s * dy])) s /= 2;
      p = [p[0] - s * dx, p[1] - s * dy];
      if (Math.hypot(dx, dy) < 1e-14) break;
    }
    if (M.inTriangle(p) && M.grad(p, alpha, q).resid < 1e-10 &&
        !found.some(function (f) { return Math.hypot(f[0] - p[0], f[1] - p[1]) < 1e-7; })) found.push(p);
  }
  return found;
}

var ALPHAS = [0.1, 0.25, 0.5, 1, 2, 3];
ALPHAS.forEach(function (a) {
  var T = M.thresholds(a);
  assert(0 < T.qh && T.qh < T.qstar, 'q_h < q* at alpha=' + a);
  assert(0 < T.ystar && T.ystar < T.yh && T.yh < 1, 'y order at alpha=' + a);

  // 2. Five regimes in increasing q: counts 2, 2, 4, 3, 2 (exact presets for B and D).
  var cases = [
    [T.qh / 10, null, 'A'], [T.qh, 'h', 'B'], [Math.sqrt(T.qh * T.qstar), null, 'C'],
    [T.qstar, 'star', 'D'], [T.qstar * 10, null, 'E']
  ];
  var counts = cases.map(function (c) {
    var r = M.equilibria(a, c[0], c[1]);
    assert.strictEqual(r.regime, c[2], 'regime at alpha=' + a);
    assert(r.ok, 'validated at alpha=' + a + ' regime ' + c[2] + ' ' + JSON.stringify(r.pts));
    r.pts.forEach(function (p) {
      // 3. Original force equation and 5. inside the triangle.
      assert(M.grad([p.x, p.y], a, r.q).resid < 1e-9, 'residual');
      assert(M.inTriangle([p.x, p.y]), 'inside triangle');
    });
    // 4. Off-axis mirror symmetry.
    var off = r.pts.filter(function (p) { return p.x !== 0; });
    if (off.length) { assert.strictEqual(off.length, 2); near(off[0].x, -off[1].x, 0, 'mirror x'); near(off[0].y, off[1].y, 0, 'mirror y'); }
    // Degenerate points sit where the paper says.
    r.pts.filter(function (p) { return p.type === 'degenerate'; }).forEach(function (p) {
      near(p.y, c[2] === 'B' ? T.yh : T.ystar, 0, 'degenerate location');
    });
    return r.pts.length;
  });
  assert.deepStrictEqual(counts, [2, 2, 4, 3, 2], 'counts at alpha=' + a);

  // 6. Hessian types away from transitions, and independent brute-force counts.
  [[cases[0][0], 0, 2], [cases[2][0], 1, 3], [cases[4][0], 0, 2]].forEach(function (c) {
    var r = M.equilibria(a, c[0]);
    assert.strictEqual(r.pts.filter(function (p) { return p.type === 'min'; }).length, c[1], 'minima');
    assert.strictEqual(r.pts.filter(function (p) { return p.type === 'saddle'; }).length, c[2], 'saddles');
    var b = bruteCount(a, c[0]);
    assert.strictEqual(b.length, r.pts.length, 'brute-force count alpha=' + a + ' q=' + c[0]);
    b.forEach(function (p) {
      assert(r.pts.some(function (s) { return Math.hypot(s.x - p[0], s.y - p[1]) < 1e-6; }), 'brute-force point matched');
    });
  });

  // 7. Just below and above each threshold.
  [[T.qh * (1 - 1e-6), 'A', 2], [T.qh * (1 + 1e-6), 'C', 4], [T.qstar * (1 - 1e-6), 'C', 4], [T.qstar * (1 + 1e-6), 'E', 2]]
    .forEach(function (c) {
      var r = M.equilibria(a, c[0]);
      assert.strictEqual(r.regime, c[1]);
      assert(r.ok, 'near-threshold validated alpha=' + a + ' q=' + c[0] + ' ' + JSON.stringify(r.pts));
      assert.strictEqual(r.pts.length, c[2]);
    });

  // Off-axis branch: q rises monotonically from q_h as t goes from 0 to 1.
  var prev = -Infinity;
  for (var t = 1e-9; t < 1; t = t < 0.99 ? t + 0.01 : t + (1 - t) / 2) {
    if (1 - t < 1e-12) break;
    var lq = M.branch(t, T.d).logq;
    assert(lq > prev, 'branch monotone at alpha=' + a + ' t=' + t);
    prev = lq;
  }
  near(Math.exp(M.branch(1e-9, T.d).logq), T.qh, 1e-6 * T.qh, 'branch starts at q_h');
});

// 8. Full exposed q range at the alpha extremes: the slider spans q_h/10 to 10 q*.
[0.1, 3].forEach(function (a) {
  var T = M.thresholds(a);
  for (var u = 0; u <= 300; u++) {
    var q = u <= 100 ? T.qh * Math.pow(10, u / 100 - 1) : u <= 200 ? T.qh * Math.pow(T.qstar / T.qh, (u - 100) / 100) : T.qstar * Math.pow(10, (u - 200) / 100);
    var r = M.equilibria(a, q, u === 100 ? 'h' : u === 200 ? 'star' : null);
    assert(r.ok, 'slider position ' + u + ' alpha=' + a + ' ' + JSON.stringify(r.pts));
  }
});

console.log('charges-math: all checks passed');
