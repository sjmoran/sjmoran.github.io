// Equilibria of three positive Riesz charges: sources (-1,0), (1,0), (0,1) with charges 1, 1, q and
// potential V = sum q_i R_i^(-alpha), R_i = |p - a_i|^2. Closed-form thresholds and regimes follow
// the family proposition in Moran & Cordella (2026). Positions come from bracketed 1-D solves using
// the mirror symmetry, then are checked against the original gradient and Hessian.
// Used by charges.js in the browser and by test/charges-math.test.js under Node.
(function (root) {
  var SRC = [[-1, 0], [1, 0], [0, 1]];
  var RESID_TOL = 1e-9;

  function thresholds(alpha) {
    var d = alpha + 1, s = Math.sqrt(d * d + 2 * d - 1);
    var ys = 1 / (d + s), yh = (2 * d - 1) / (s + d);
    return { d: d, sigma: s, ystar: ys, yh: yh, qstar: Math.exp(logb(ys, d)), qh: Math.exp(logb(yh, d)) };
  }

  // log b(y), b(y) = 2y(1-y)^(2d-1) / (1+y^2)^d: the charge q that puts an axis equilibrium at (0,y).
  function logb(y, d) { return Math.LN2 + Math.log(y) + (2 * d - 1) * Math.log1p(-y) - d * Math.log1p(y * y); }

  // Bisection for f(x) = 0 on [lo, hi], f(lo) and f(hi) of opposite sign.
  function bisect(f, lo, hi) {
    var flo = f(lo);
    for (var i = 0; i < 200 && hi - lo > 1e-16 * Math.max(1, Math.abs(lo)); i++) {
      var mid = 0.5 * (lo + hi), fm = f(mid);
      if (fm === 0) return mid;
      if ((fm < 0) === (flo < 0)) { lo = mid; flo = fm; } else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function atanh(t) { return 0.5 * Math.log1p(2 * t / (1 - t)); }

  // Off-axis branch parametrised by t in (0,1): returns the point (x,y), x > 0, and log q there.
  function branch(t, d) {
    var u = atanh(t) / d;
    var A = 1 + t / Math.tanh(u);
    var h = 2 / (A + Math.sqrt(Math.max(0, A * A - 2 * (1 + t * t))));
    var x = t * h, y = 1 - h;
    var R1 = (x + 1) * (x + 1) + y * y, R2 = (x - 1) * (x - 1) + y * y, R3 = x * x + h * h;
    var a = d * Math.log(R3 / R1), b = d * Math.log(R3 / R2), m = Math.max(a, b);
    return { x: x, y: y, logq: Math.log(y / h) + m + Math.log(Math.exp(a - m) + Math.exp(b - m)) };
  }

  function grad(p, alpha, q) {
    var d = alpha + 1, Q = [1, 1, q], gx = 0, gy = 0, nx = 0;
    for (var i = 0; i < 3; i++) {
      var rx = p[0] - SRC[i][0], ry = p[1] - SRC[i][1], R = rx * rx + ry * ry, w = Q[i] * Math.pow(R, -d);
      gx += w * rx; gy += w * ry; nx += w * Math.sqrt(R);
    }
    // gradient(V) = -2 alpha * sum w_i r_i; resid is the scale-free |sum w_i r_i| / sum w_i |r_i|.
    return { g: [-2 * alpha * gx, -2 * alpha * gy], resid: Math.hypot(gx, gy) / nx };
  }

  function hessEig(p, alpha, q) {
    var d = alpha + 1, Q = [1, 1, q], a = 0, b = 0, c = 0;
    for (var i = 0; i < 3; i++) {
      var rx = p[0] - SRC[i][0], ry = p[1] - SRC[i][1], R = rx * rx + ry * ry, w = 2 * alpha * Q[i] * Math.pow(R, -d);
      a += w * (2 * d * rx * rx / R - 1); b += w * (2 * d * rx * ry / R); c += w * (2 * d * ry * ry / R - 1);
    }
    var m = 0.5 * (a + c), r = Math.hypot(0.5 * (a - c), b);
    return [m - r, m + r];
  }

  // Analytic regime from the closed-form thresholds. exact: 'h' or 'star' marks a preset sitting
  // exactly on a threshold; otherwise q is compared with the thresholds.
  function regime(alpha, q, exact) {
    var T = thresholds(alpha);
    if (exact === 'h' || q === T.qh) return 'B';
    if (exact === 'star' || q === T.qstar) return 'D';
    return q < T.qh ? 'A' : q < T.qstar ? 'C' : 'E';
  }
  var EXPECT = { A: 2, B: 2, C: 4, D: 3, E: 2 };

  function inTriangle(p) { return p[1] > 0 && p[1] < 1 - Math.abs(p[0]); }

  // All equilibria for (alpha, q). Each point: { x, y, type: 'min'|'saddle'|'degenerate', resid }.
  // ok is false when any point fails the gradient check, leaves the triangle, or disagrees with
  // the analytic classification; the caller must then show an unresolved state.
  function equilibria(alpha, q, exact) {
    var T = thresholds(alpha), d = T.d, reg = regime(alpha, q, exact), pts = [], lq;
    if (reg === 'B') q = T.qh;
    if (reg === 'D') q = T.qstar;
    lq = Math.log(q);

    // Axis: b(y) = q, b increasing on (0, y*) and decreasing on (y*, 1).
    if (reg === 'D') {
      pts.push({ x: 0, y: T.ystar, type: 'degenerate' });
    } else if (q < T.qstar) {
      var yl = bisect(function (y) { return logb(y, d) - lq; }, 1e-300, T.ystar);
      pts.push({ x: 0, y: yl, type: 'saddle' });
      if (reg === 'B') pts.push({ x: 0, y: T.yh, type: 'degenerate' });
      else {
        var yu = bisect(function (y) { return lq - logb(y, d); }, T.ystar, 1 - 1e-16);
        // Above y_h the upper axis point is a saddle (q < q_h); below it, the minimum (q_h < q < q*).
        pts.push({ x: 0, y: yu, type: reg === 'C' ? 'min' : 'saddle' });
      }
    }

    // Off-axis mirrored saddles exist exactly when q > q_h. q_branch rises from q_h (t -> 0) to
    // infinity (t -> 1); bracket the root, widening the upper end towards 1 as needed.
    if (reg === 'C' || reg === 'D' || reg === 'E') {
      var f = function (t) { return branch(t, d).logq - lq; }, lo = 1e-12, hi = 0.5;
      if (f(lo) > 0) return { ok: false, pts: pts, regime: reg, T: T, why: 'bracket' };
      var k = 1;
      while (f(hi) < 0 && k < 15) hi = 1 - Math.pow(10, -++k);
      if (f(hi) < 0) return { ok: false, pts: pts, regime: reg, T: T, why: 'bracket' };
      var P = branch(bisect(f, lo, hi), d);
      pts.push({ x: P.x, y: P.y, type: 'saddle' }, { x: -P.x, y: P.y, type: 'saddle' });
    }

    var ok = pts.length === EXPECT[reg];
    pts.forEach(function (p) {
      p.resid = grad([p.x, p.y], alpha, q).resid;
      if (!(p.resid < RESID_TOL) || !inTriangle([p.x, p.y])) ok = false;
      if (p.type !== 'degenerate') {
        var e = hessEig([p.x, p.y], alpha, q), hType = e[0] > 0 ? 'min' : e[0] < 0 && e[1] > 0 ? 'saddle' : '?';
        if (hType !== p.type) ok = false;
      }
    });
    return { ok: ok, pts: pts, regime: reg, T: T, q: q };
  }

  function potential(x, y, alpha, q) {
    return Math.pow((x + 1) * (x + 1) + y * y, -alpha) + Math.pow((x - 1) * (x - 1) + y * y, -alpha) +
      q * Math.pow(x * x + (y - 1) * (y - 1), -alpha);
  }

  var api = { SRC: SRC, thresholds: thresholds, logb: logb, branch: branch, grad: grad, hessEig: hessEig,
    regime: regime, EXPECT: EXPECT, equilibria: equilibria, potential: potential, inTriangle: inTriangle };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ChargesMath = api;
})(this);
