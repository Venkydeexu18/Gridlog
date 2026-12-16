"use strict";
function a(e) {
  if (!e) return 0;
  let [t, n, r] = e.split(`:`).map(Number);
  return t * 3600 + n * 60 + r;
}
function o(e) {
  return [Math.floor(e / 3600), Math.floor(e / 60) % 60, e % 60]
    .map((e) => String(e).padStart(2, `0`))
    .join(`:`);
}
var L = class {
  constructor() {
    ((this.map = new Map()), (this.position = 0));
  }
  add(e) {
    let t = this.position++,
      n = JSON.stringify([e.feeder, e.event, e.load]),
      r = this.map.get(n);
    (r ||
      ((r = {
        feeder: e.feeder,
        event: e.event,
        load: e.load,
        count: 0,
        total: 0,
        high: e,
        low: e,
        highOrder: t,
        lowOrder: t,
      }),
      this.map.set(n, r)),
      r.count++,
      (r.total += a(e.duration)),
      e.max !== null &&
        (r.high.max === null || e.max > r.high.max) &&
        ((r.high = e), (r.highOrder = t)),
      e.min !== null &&
        (r.low.min === null || e.min < r.low.min) &&
        ((r.low = e), (r.lowOrder = t)));
  }
  values() {
    return Array.from(this.map.values());
  }
};
function R(e, t = ``, n = ``, r = ``) {
  let i = new Map(),
    a = new Map();
  for (let o of e) {
    if ((t && o.feeder !== t) || (n && o.event !== n) || (r && o.load !== r))
      continue;
    let e = JSON.stringify([o.feeder, o.event]),
      s = i.get(e) ?? { feeder: o.feeder, event: o.event, count: 0, total: 0 };
    if (
      (o.event && ((s.count += o.count), (s.total += o.total), i.set(e, s)),
      !o.load || (o.high.max === null && o.low.min === null))
    )
      continue;
    let c = a.get(o.load);
    if (!c) {
      a.set(o.load, {
        load: o.load,
        high: o.high,
        low: o.low,
        highOrder: o.highOrder,
        lowOrder: o.lowOrder,
      });
      continue;
    }
    (o.high.max !== null &&
      (c.high.max === null ||
        o.high.max > c.high.max ||
        (o.high.max === c.high.max && o.highOrder < c.highOrder)) &&
      ((c.high = o.high), (c.highOrder = o.highOrder)),
      o.low.min !== null &&
        (c.low.min === null ||
          o.low.min < c.low.min ||
          (o.low.min === c.low.min && o.lowOrder < c.lowOrder)) &&
        ((c.low = o.low), (c.lowOrder = o.lowOrder)));
  }
  return {
    groups: Array.from(i.values())
      .sort(
        (e, t) =>
          e.feeder.localeCompare(t.feeder) || e.event.localeCompare(t.event),
      )
      .map((e) => ({ ...e, duration: o(e.total) })),
    extremes: Array.from(a.values()).sort((e, t) =>
      e.load.localeCompare(t.load),
    ),
  };
}
var V = Uint8Array,
  H = Uint16Array,
  te = Uint32Array,
  ne = new V([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  re = new V([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  ie = new V([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  ae = function (e, t) {
    for (var n = new H(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
    for (var i = new te(n[30]), r = 1; r < 30; ++r)
      for (var a = n[r]; a < n[r + 1]; ++a) i[a] = ((a - n[r]) << 5) | r;
    return [n, i];
  },
  U = ae(ne, 2),
  oe = U[0],
  se = U[1];
((oe[28] = 258), (se[258] = 28));
var ce = ae(re, 0);
ce[0];
for (var le = ce[1], W = new H(32768), G = 0; G < 32768; ++G) {
  var K = ((G & 43690) >>> 1) | ((G & 21845) << 1);
  ((K = ((K & 52428) >>> 2) | ((K & 13107) << 2)),
    (K = ((K & 61680) >>> 4) | ((K & 3855) << 4)),
    (W[G] = (((K & 65280) >>> 8) | ((K & 255) << 8)) >>> 1));
}
for (
  var q = function (e, t, n) {
      for (var r = e.length, i = 0, a = new H(t); i < r; ++i)
        e[i] && ++a[e[i] - 1];
      var o = new H(t);
      for (i = 0; i < t; ++i) o[i] = (o[i - 1] + a[i - 1]) << 1;
      var s;
      if (n) {
        s = new H(1 << t);
        var c = 15 - t;
        for (i = 0; i < r; ++i)
          if (e[i])
            for (
              var l = (i << 4) | e[i],
                u = t - e[i],
                d = o[e[i] - 1]++ << u,
                f = d | ((1 << u) - 1);
              d <= f;
              ++d
            )
              s[W[d] >>> c] = l;
      } else
        for (s = new H(r), i = 0; i < r; ++i)
          e[i] && (s[i] = W[o[e[i] - 1]++] >>> (15 - e[i]));
      return s;
    },
    J = new V(288),
    G = 0;
  G < 144;
  ++G
)
  J[G] = 8;
for (var G = 144; G < 256; ++G) J[G] = 9;
for (var G = 256; G < 280; ++G) J[G] = 7;
for (var G = 280; G < 288; ++G) J[G] = 8;
for (var ue = new V(32), G = 0; G < 32; ++G) ue[G] = 5;
var de = q(J, 9, 0),
  fe = q(ue, 5, 0),
  pe = function (e) {
    return ((e + 7) / 8) | 0;
  },
  me = function (e, t, n) {
    ((t == null || t < 0) && (t = 0),
      (n == null || n > e.length) && (n = e.length));
    var r = new (
      e.BYTES_PER_ELEMENT == 2 ? H : e.BYTES_PER_ELEMENT == 4 ? te : V
    )(n - t);
    return (r.set(e.subarray(t, n)), r);
  },
  he = [
    `unexpected EOF`,
    `invalid block type`,
    `invalid length/literal`,
    `invalid distance`,
    `stream finished`,
    `no stream handler`,
    ,
    `no callback`,
    `invalid UTF-8 data`,
    `extra field too long`,
    `date not in range 1980-2099`,
    `filename too long`,
    `stream finishing`,
    `invalid zip data`,
  ],
  Y = function (e, t, n) {
    var r = Error(t || he[e]);
    if (
      ((r.code = e),
      Error.captureStackTrace && Error.captureStackTrace(r, Y),
      !n)
    )
      throw r;
    return r;
  },
  X = function (e, t, n) {
    n <<= t & 7;
    var r = (t / 8) | 0;
    ((e[r] |= n), (e[r + 1] |= n >>> 8));
  },
  ge = function (e, t, n) {
    n <<= t & 7;
    var r = (t / 8) | 0;
    ((e[r] |= n), (e[r + 1] |= n >>> 8), (e[r + 2] |= n >>> 16));
  },
  _e = function (e, t) {
    for (var n = [], r = 0; r < e.length; ++r)
      e[r] && n.push({ s: r, f: e[r] });
    var i = n.length,
      a = n.slice();
    if (!i) return [we, 0];
    if (i == 1) {
      var o = new V(n[0].s + 1);
      return ((o[n[0].s] = 1), [o, 1]);
    }
    (n.sort(function (e, t) {
      return e.f - t.f;
    }),
      n.push({ s: -1, f: 25001 }));
    var s = n[0],
      c = n[1],
      l = 0,
      u = 1,
      d = 2;
    for (n[0] = { s: -1, f: s.f + c.f, l: s, r: c }; u != i - 1;)
      ((s = n[n[l].f < n[d].f ? l++ : d++]),
        (c = n[l != u && n[l].f < n[d].f ? l++ : d++]),
        (n[u++] = { s: -1, f: s.f + c.f, l: s, r: c }));
    for (var f = a[0].s, r = 1; r < i; ++r) a[r].s > f && (f = a[r].s);
    var p = new H(f + 1),
      m = ve(n[u - 1], p, 0);
    if (m > t) {
      var r = 0,
        h = 0,
        g = m - t,
        _ = 1 << g;
      for (
        a.sort(function (e, t) {
          return p[t.s] - p[e.s] || e.f - t.f;
        });
        r < i;
        ++r
      ) {
        var v = a[r].s;
        if (p[v] > t) ((h += _ - (1 << (m - p[v]))), (p[v] = t));
        else break;
      }
      for (h >>>= g; h > 0;) {
        var y = a[r].s;
        p[y] < t ? (h -= 1 << (t - p[y]++ - 1)) : ++r;
      }
      for (; r >= 0 && h; --r) {
        var b = a[r].s;
        p[b] == t && (--p[b], ++h);
      }
      m = t;
    }
    return [new V(p), m];
  },
  ve = function (e, t, n) {
    return e.s == -1
      ? Math.max(ve(e.l, t, n + 1), ve(e.r, t, n + 1))
      : (t[e.s] = n);
  },
  ye = function (e) {
    for (var t = e.length; t && !e[--t];);
    for (
      var n = new H(++t),
        r = 0,
        i = e[0],
        a = 1,
        o = function (e) {
          n[r++] = e;
        },
        s = 1;
      s <= t;
      ++s
    )
      if (e[s] == i && s != t) ++a;
      else {
        if (!i && a > 2) {
          for (; a > 138; a -= 138) o(32754);
          a > 2 &&
            (o(a > 10 ? ((a - 11) << 5) | 28690 : ((a - 3) << 5) | 12305),
            (a = 0));
        } else if (a > 3) {
          for (o(i), --a; a > 6; a -= 6) o(8304);
          a > 2 && (o(((a - 3) << 5) | 8208), (a = 0));
        }
        for (; a--;) o(i);
        ((a = 1), (i = e[s]));
      }
    return [n.subarray(0, r), t];
  },
  be = function (e, t) {
    for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
    return n;
  },
  xe = function (e, t, n) {
    var r = n.length,
      i = pe(t + 2);
    ((e[i] = r & 255),
      (e[i + 1] = r >>> 8),
      (e[i + 2] = e[i] ^ 255),
      (e[i + 3] = e[i + 1] ^ 255));
    for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
    return (i + 4 + r) * 8;
  },
  Se = function (e, t, n, r, i, a, o, s, c, l, u) {
    (X(t, u++, n), ++i[256]);
    for (
      var d = _e(i, 15),
        f = d[0],
        p = d[1],
        m = _e(a, 15),
        h = m[0],
        g = m[1],
        _ = ye(f),
        v = _[0],
        y = _[1],
        b = ye(h),
        x = b[0],
        S = b[1],
        C = new H(19),
        w = 0;
      w < v.length;
      ++w
    )
      C[v[w] & 31]++;
    for (var w = 0; w < x.length; ++w) C[x[w] & 31]++;
    for (
      var T = _e(C, 7), E = T[0], D = T[1], O = 19;
      O > 4 && !E[ie[O - 1]];
      --O
    );
    var k = (l + 5) << 3,
      A = be(i, J) + be(a, ue) + o,
      j =
        be(i, f) +
        be(a, h) +
        o +
        14 +
        3 * O +
        be(C, E) +
        (2 * C[16] + 3 * C[17] + 7 * C[18]);
    if (k <= A && k <= j) return xe(t, u, e.subarray(c, c + l));
    var M, N, P, F;
    if ((X(t, u, 1 + (j < A)), (u += 2), j < A)) {
      ((M = q(f, p, 0)), (N = f), (P = q(h, g, 0)), (F = h));
      var ee = q(E, D, 0);
      (X(t, u, y - 257), X(t, u + 5, S - 1), X(t, u + 10, O - 4), (u += 14));
      for (var w = 0; w < O; ++w) X(t, u + 3 * w, E[ie[w]]);
      u += 3 * O;
      for (var I = [v, x], L = 0; L < 2; ++L)
        for (var R = I[L], w = 0; w < R.length; ++w) {
          var z = R[w] & 31;
          (X(t, u, ee[z]),
            (u += E[z]),
            z > 15 && (X(t, u, (R[w] >>> 5) & 127), (u += R[w] >>> 12)));
        }
    } else ((M = de), (N = J), (P = fe), (F = ue));
    for (var w = 0; w < s; ++w)
      if (r[w] > 255) {
        var z = (r[w] >>> 18) & 31;
        (ge(t, u, M[z + 257]),
          (u += N[z + 257]),
          z > 7 && (X(t, u, (r[w] >>> 23) & 31), (u += ne[z])));
        var B = r[w] & 31;
        (ge(t, u, P[B]),
          (u += F[B]),
          B > 3 && (ge(t, u, (r[w] >>> 5) & 8191), (u += re[B])));
      } else (ge(t, u, M[r[w]]), (u += N[r[w]]));
    return (ge(t, u, M[256]), u + N[256]);
  },
  Ce = new te([
    65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632,
  ]),
  we = new V(0),
  Te = function (e, t, n, r, i, a) {
    var o = e.length,
      s = new V(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i),
      c = s.subarray(r, s.length - i),
      l = 0;
    if (!t || o < 8)
      for (var u = 0; u <= o; u += 65535) {
        var d = u + 65535;
        (d >= o && (c[l >> 3] = a), (l = xe(c, l + 1, e.subarray(u, d))));
      }
    else {
      for (
        var f = Ce[t - 1],
          p = f >>> 13,
          m = f & 8191,
          h = (1 << n) - 1,
          g = new H(32768),
          _ = new H(h + 1),
          v = Math.ceil(n / 3),
          y = 2 * v,
          b = function (t) {
            return (e[t] ^ (e[t + 1] << v) ^ (e[t + 2] << y)) & h;
          },
          x = new te(25e3),
          S = new H(288),
          C = new H(32),
          w = 0,
          T = 0,
          u = 0,
          E = 0,
          D = 0,
          O = 0;
        u < o;
        ++u
      ) {
        var k = b(u),
          A = u & 32767,
          j = _[k];
        if (((g[A] = j), (_[k] = A), D <= u)) {
          var M = o - u;
          if ((w > 7e3 || E > 24576) && M > 423) {
            ((l = Se(e, c, 0, x, S, C, T, E, O, u - O, l)),
              (E = w = T = 0),
              (O = u));
            for (var N = 0; N < 286; ++N) S[N] = 0;
            for (var N = 0; N < 30; ++N) C[N] = 0;
          }
          var P = 2,
            F = 0,
            ee = m,
            I = (A - j) & 32767;
          if (M > 2 && k == b(u - I))
            for (
              var L = Math.min(p, M) - 1,
                R = Math.min(32767, u),
                z = Math.min(258, M);
              I <= R && --ee && A != j;
            ) {
              if (e[u + P] == e[u + P - I]) {
                for (var B = 0; B < z && e[u + B] == e[u + B - I]; ++B);
                if (B > P) {
                  if (((P = B), (F = I), B > L)) break;
                  for (
                    var ie = Math.min(I, B - 2), ae = 0, N = 0;
                    N < ie;
                    ++N
                  ) {
                    var U = (u - I + N + 32768) & 32767,
                      oe = (U - g[U] + 32768) & 32767;
                    oe > ae && ((ae = oe), (j = U));
                  }
                }
              }
              ((A = j), (j = g[A]), (I += (A - j + 32768) & 32767));
            }
          if (F) {
            x[E++] = 268435456 | (se[P] << 18) | le[F];
            var ce = se[P] & 31,
              W = le[F] & 31;
            ((T += ne[ce] + re[W]), ++S[257 + ce], ++C[W], (D = u + P), ++w);
          } else ((x[E++] = e[u]), ++S[e[u]]);
        }
      }
      ((l = Se(e, c, a, x, S, C, T, E, O, u - O, l)),
        !a && l & 7 && (l = xe(c, l + 1, we)));
    }
    return me(s, 0, r + pe(l) + i);
  },
  Ee = (function () {
    for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
      for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ (n >>> 1);
      e[t] = n;
    }
    return e;
  })(),
  De = function () {
    var e = -1;
    return {
      p: function (t) {
        for (var n = e, r = 0; r < t.length; ++r)
          n = Ee[(n & 255) ^ t[r]] ^ (n >>> 8);
        e = n;
      },
      d: function () {
        return ~e;
      },
    };
  },
  Oe = function (e, t, n, r, i) {
    return Te(
      e,
      t.level == null ? 6 : t.level,
      t.mem == null
        ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5)
        : 12 + t.mem,
      n,
      r,
      !i,
    );
  },
  ke = function (e, t) {
    var n = {};
    for (var r in e) n[r] = e[r];
    for (var r in t) n[r] = t[r];
    return n;
  },
  Z = function (e, t, n) {
    for (; n; ++t) ((e[t] = n), (n >>>= 8));
  },
  Ae = (function () {
    function e(e, t) {
      (!t && typeof e == `function` && ((t = e), (e = {})),
        (this.ondata = t),
        (this.o = e || {}));
    }
    return (
      (e.prototype.p = function (e, t) {
        this.ondata(Oe(e, this.o, 0, 0, !t), t);
      }),
      (e.prototype.push = function (e, t) {
        (this.ondata || Y(5), this.d && Y(4), (this.d = t), this.p(e, t || !1));
      }),
      e
    );
  })(),
  je = typeof TextEncoder < `u` && new TextEncoder(),
  Me = typeof TextDecoder < `u` && new TextDecoder();
try {
  Me.decode(we, { stream: !0 });
} catch {}
function Q(e, t) {
  if (t) {
    for (var n = new V(e.length), r = 0; r < e.length; ++r)
      n[r] = e.charCodeAt(r);
    return n;
  }
  if (je) return je.encode(e);
  for (
    var i = e.length,
      a = new V(e.length + (e.length >> 1)),
      o = 0,
      s = function (e) {
        a[o++] = e;
      },
      r = 0;
    r < i;
    ++r
  ) {
    if (o + 5 > a.length) {
      var c = new V(o + 8 + ((i - r) << 1));
      (c.set(a), (a = c));
    }
    var l = e.charCodeAt(r);
    l < 128 || t
      ? s(l)
      : l < 2048
        ? (s(192 | (l >> 6)), s(128 | (l & 63)))
        : l > 55295 && l < 57344
          ? ((l = (65536 + (l & 1047552)) | (e.charCodeAt(++r) & 1023)),
            s(240 | (l >> 18)),
            s(128 | ((l >> 12) & 63)),
            s(128 | ((l >> 6) & 63)),
            s(128 | (l & 63)))
          : (s(224 | (l >> 12)), s(128 | ((l >> 6) & 63)), s(128 | (l & 63)));
  }
  return me(a, 0, o);
}
var Ne = function (e) {
    return e == 1 ? 3 : e < 6 ? 2 : +(e == 9);
  },
  Pe = function (e) {
    var t = 0;
    if (e)
      for (var n in e) {
        var r = e[n].length;
        (r > 65535 && Y(9), (t += r + 4));
      }
    return t;
  },
  Fe = function (e, t, n, r, i, a, o, s) {
    var c = r.length,
      l = n.extra,
      u = s && s.length,
      d = Pe(l);
    (Z(e, t, o == null ? 67324752 : 33639248),
      (t += 4),
      o != null && ((e[t++] = 20), (e[t++] = n.os)),
      (e[t] = 20),
      (t += 2),
      (e[t++] = (n.flag << 1) | (a < 0 && 8)),
      (e[t++] = i && 8),
      (e[t++] = n.compression & 255),
      (e[t++] = n.compression >> 8));
    var f = new Date(n.mtime == null ? Date.now() : n.mtime),
      p = f.getFullYear() - 1980;
    if (
      ((p < 0 || p > 119) && Y(10),
      Z(
        e,
        t,
        (p << 25) |
          ((f.getMonth() + 1) << 21) |
          (f.getDate() << 16) |
          (f.getHours() << 11) |
          (f.getMinutes() << 5) |
          (f.getSeconds() >>> 1),
      ),
      (t += 4),
      a != -1 &&
        (Z(e, t, n.crc), Z(e, t + 4, a < 0 ? -a - 2 : a), Z(e, t + 8, n.size)),
      Z(e, t + 12, c),
      Z(e, t + 14, d),
      (t += 16),
      o != null &&
        (Z(e, t, u), Z(e, t + 6, n.attrs), Z(e, t + 10, o), (t += 14)),
      e.set(r, t),
      (t += c),
      d)
    )
      for (var m in l) {
        var h = l[m],
          g = h.length;
        (Z(e, t, +m), Z(e, t + 2, g), e.set(h, t + 4), (t += 4 + g));
      }
    return (u && (e.set(s, t), (t += u)), t);
  },
  Ie = function (e, t, n, r, i) {
    (Z(e, t, 101010256),
      Z(e, t + 8, n),
      Z(e, t + 10, n),
      Z(e, t + 12, r),
      Z(e, t + 16, i));
  },
  Le = (function () {
    function e(e) {
      ((this.filename = e),
        (this.c = De()),
        (this.size = 0),
        (this.compression = 0));
    }
    return (
      (e.prototype.process = function (e, t) {
        this.ondata(null, e, t);
      }),
      (e.prototype.push = function (e, t) {
        (this.ondata || Y(5),
          this.c.p(e),
          (this.size += e.length),
          t && (this.crc = this.c.d()),
          this.process(e, t || !1));
      }),
      e
    );
  })(),
  Re = (function () {
    function e(e, t) {
      var n = this;
      ((t ||= {}),
        Le.call(this, e),
        (this.d = new Ae(t, function (e, t) {
          n.ondata(null, e, t);
        })),
        (this.compression = 8),
        (this.flag = Ne(t.level)));
    }
    return (
      (e.prototype.process = function (e, t) {
        try {
          this.d.push(e, t);
        } catch (e) {
          this.ondata(e, null, t);
        }
      }),
      (e.prototype.push = function (e, t) {
        Le.prototype.push.call(this, e, t);
      }),
      e
    );
  })(),
  ze = (function () {
    function e(e) {
      ((this.ondata = e), (this.u = []), (this.d = 1));
    }
    return (
      (e.prototype.add = function (e) {
        var t = this;
        if ((this.ondata || Y(5), this.d & 2))
          this.ondata(Y(4 + (this.d & 1) * 8, 0, 1), null, !1);
        else {
          var n = Q(e.filename),
            r = n.length,
            i = e.comment,
            a = i && Q(i),
            o = r != e.filename.length || (a && i.length != a.length),
            s = r + Pe(e.extra) + 30;
          r > 65535 && this.ondata(Y(11, 0, 1), null, !1);
          var c = new V(s);
          Fe(c, 0, e, n, o, -1);
          var l = [c],
            u = function () {
              for (var e = 0, n = l; e < n.length; e++) {
                var r = n[e];
                t.ondata(null, r, !1);
              }
              l = [];
            },
            d = this.d;
          this.d = 0;
          var f = this.u.length,
            p = ke(e, {
              f: n,
              u: o,
              o: a,
              t: function () {
                e.terminate && e.terminate();
              },
              r: function () {
                if ((u(), d)) {
                  var e = t.u[f + 1];
                  e ? e.r() : (t.d = 1);
                }
                d = 1;
              },
            }),
            m = 0;
          ((e.ondata = function (n, r, i) {
            if (n) (t.ondata(n, r, i), t.terminate());
            else if (((m += r.length), l.push(r), i)) {
              var a = new V(16);
              (Z(a, 0, 134695760),
                Z(a, 4, e.crc),
                Z(a, 8, m),
                Z(a, 12, e.size),
                l.push(a),
                (p.c = m),
                (p.b = s + m + 16),
                (p.crc = e.crc),
                (p.size = e.size),
                d && p.r(),
                (d = 1));
            } else d && u();
          }),
            this.u.push(p));
        }
      }),
      (e.prototype.end = function () {
        var e = this;
        if (this.d & 2) {
          this.ondata(Y(4 + (this.d & 1) * 8, 0, 1), null, !0);
          return;
        }
        (this.d
          ? this.e()
          : this.u.push({
              r: function () {
                e.d & 1 && (e.u.splice(-1, 1), e.e());
              },
              t: function () {},
            }),
          (this.d = 3));
      }),
      (e.prototype.e = function () {
        for (var e = 0, t = 0, n = 0, r = 0, i = this.u; r < i.length; r++) {
          var a = i[r];
          n += 46 + a.f.length + Pe(a.extra) + (a.o ? a.o.length : 0);
        }
        for (var o = new V(n + 22), s = 0, c = this.u; s < c.length; s++) {
          var a = c[s];
          (Fe(o, e, a, a.f, a.u, -a.c - 2, t, a.o),
            (e += 46 + a.f.length + Pe(a.extra) + (a.o ? a.o.length : 0)),
            (t += a.b));
        }
        (Ie(o, e, this.u.length, n, t), this.ondata(null, o, !0), (this.d = 2));
      }),
      (e.prototype.terminate = function () {
        for (var e = 0, t = this.u; e < t.length; e++) t[e].t();
        this.d = 2;
      }),
      e
    );
  })(),
  $ = (e) => (e ? { time: e } : ``),
  Be = (e) =>
    e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`),
  Ve = [`Daily register`, `Interruption analysis`, `Load analysis`],
  He = [
    `Entry`,
    `Day`,
    `Date`,
    `Substation`,
    `Feeder`,
    `Interruption`,
    `Duration`,
    `Load`,
    `Maximum`,
    `Max duration`,
    `Minimum`,
    `Min duration`,
  ];
function Ue() {
  let e = {},
    t = (t, n) => (e[t] = Q(`<?xml version="1.0" encoding="UTF-8"?>` + n)),
    n = `http://schemas.openxmlformats.org/spreadsheetml/2006/main`,
    r = (e) =>
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      e.join(``) +
      `</Relationships>`,
    i = (e, t, n) =>
      `<Relationship Id="rId` +
      e +
      `" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/` +
      t +
      `" Target="` +
      n +
      `"/>`;
  return (
    t(`_rels/.rels`, r([i(1, `officeDocument`, `xl/workbook.xml`)])),
    t(
      `[Content_Types].xml`,
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` +
        [
          `workbook`,
          `styles`,
          ...Ve.map((e, t) => `worksheets/sheet` + (t + 1)),
        ]
          .map(
            (e, t) =>
              `<Override PartName="/xl/` +
              e +
              `.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.` +
              ([`sheet.main`, `styles`][t] || `worksheet`) +
              `+xml"/>`,
          )
          .join(``) +
        `</Types>`,
    ),
    t(
      `xl/workbook.xml`,
      `<workbook xmlns="` +
        n +
        `" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>` +
        Ve.map(
          (e, t) =>
            `<sheet name="` +
            e +
            `" sheetId="` +
            (t + 1) +
            `" r:id="rId` +
            (t + 1) +
            `"/>`,
        ).join(``) +
        `</sheets></workbook>`,
    ),
    t(
      `xl/_rels/workbook.xml.rels`,
      r([
        ...Ve.map((e, t) =>
          i(t + 1, `worksheet`, `worksheets/sheet` + (t + 1) + `.xml`),
        ),
        i(4, `styles`, `styles.xml`),
      ]),
    ),
    t(
      `xl/styles.xml`,
      `<styleSheet xmlns="` +
        n +
        `"><numFmts count="1"><numFmt numFmtId="164" formatCode="[hh]:mm:ss"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF173954"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFill="1" applyFont="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    ),
    e
  );
}
function We(e) {
  return (
    `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="` +
    e +
    `" width="21" customWidth="1"/></cols><sheetData>`
  );
}
function Ge(e, t) {
  return (
    `</sheetData><autoFilter ref="A1:` +
    String.fromCharCode(64 + e) +
    t +
    `"/></worksheet>`
  );
}
function Ke(e, t) {
  let n = e
    .map((e, n) => {
      let r = String.fromCharCode(65 + n) + t;
      return typeof e == `string`
        ? `<c r="` +
            r +
            `" s="` +
            +(t === 1) +
            `" t="inlineStr"><is><t>` +
            Be(e) +
            `</t></is></c>`
        : `<c r="` +
            r +
            `" s="` +
            (typeof e == `number` ? 0 : 2) +
            `"><v>` +
            (typeof e == `number` ? e : a(e.time) / 86400) +
            `</v></c>`;
    })
    .join(``);
  return `<row r="` + t + `">` + n + `</row>`;
}
function qe(e, t) {
  let n,
    r,
    i = 1,
    a = 0,
    o = ``,
    s = 0,
    c = new L();
  function l(e) {
    let t = new Re(e, { level: 1 });
    return (n.add(t), t);
  }
  return new ReadableStream({
    start(e) {
      n = new ze((t, n, r) => {
        if (t) {
          e.error(t);
          return;
        }
        (n.length && (s++, e.enqueue(n)), r && e.close());
      });
      for (let [e, t] of Object.entries(Ue())) l(e).push(t, !0);
      ((r = l(`xl/worksheets/sheet1.xml`)), r.push(Q(We(12) + Ke(He, 1))));
    },
    async pull() {
      let u = s;
      for (; s === u;) {
        let n = await e.next();
        if (n.done) break;
        let l = ``;
        for (let e of n.value)
          (e.date !== o && (a++, (o = e.date)),
            c.add(e),
            (l += Ke(
              [
                i,
                a,
                e.date,
                t,
                e.feeder,
                e.event,
                $(e.duration),
                e.load,
                e.max ?? ``,
                $(e.maxTime),
                e.min ?? ``,
                $(e.minTime),
              ],
              ++i,
            )));
        if ((r.push(Q(l)), s !== u)) return;
      }
      r.push(Q(Ge(12, i)), !0);
      let { groups: d, extremes: f } = R(c.values());
      ([
        [
          [`Feeder`, `Interruption`, `Count`, `Total duration`],
          ...d.map((e) => [e.feeder, e.event, e.count, $(e.duration)]),
        ],
        [
          [
            `Load`,
            `Maximum`,
            `Date of max`,
            `Feeder at max`,
            `Max duration`,
            `Minimum`,
            `Date of min`,
            `Feeder at min`,
            `Min duration`,
          ],
          ...f.map(({ load: e, high: t, low: n }) => [
            e,
            t.max ?? ``,
            t.max === null ? `` : t.date,
            t.max === null ? `` : t.feeder,
            t.max === null ? `` : $(t.maxTime),
            n.min ?? ``,
            n.min === null ? `` : n.date,
            n.min === null ? `` : n.feeder,
            n.min === null ? `` : $(n.minTime),
          ]),
        ],
      ].forEach((e, t) => {
        let n = e[0].length;
        l(`xl/worksheets/sheet` + (t + 2) + `.xml`).push(
          Q(We(n) + e.map((e, t) => Ke(e, t + 1)).join(``) + Ge(n, e.length)),
          !0,
        );
      }),
        n.end());
    },
    async cancel() {
      await e.return(void 0);
    },
  });
}
async function readPart(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(url, {
        cache: "no-store",
        signal: controller.signal,
      });
      if (response.status === 401)
        throw Error("Unlock Gridlog again before exporting.");
      if (response.status === 409)
        throw Error("The register changed during export. Please retry.");
      if (response.ok) return await response.json();
      if (response.status < 500)
        throw Error("Export unavailable. Refresh Gridlog and try again.");
    } catch (error) {
      if (error.name === "Error") throw error;
    } finally {
      clearTimeout(timer);
    }
    await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
  }
  throw Error(
    "Could not read the full register. Check your connection and retry.",
  );
}
self.onmessage = async ({ data: station }) => {
  try {
    const url = new URL("/api/workbook", self.location.origin);
    url.searchParams.set("station", station);
    url.searchParams.set("part", "register-v1");
    const first = await readPart(url);
    let count = 0;
    async function* pages() {
      let part = first;
      for (;;) {
        if (
          part.station !== station ||
          part.revision !== first.revision ||
          !Array.isArray(part.rows) ||
          part.rows.length > 500
        )
          throw Error("Incomplete register response. Retry the export.");
        const rows = part.rows.map((row) => JSON.parse(row));
        count += rows.length;
        if (count > 1048575)
          throw Error(
            "The register exceeds one Excel sheet. Download monthly reports.",
          );
        self.postMessage({ count });
        if (rows.length) yield rows;
        if (part.next === null) return;
        if (!Array.isArray(part.next) || part.rows.length !== 500)
          throw Error("Incomplete page. Retry the export.");
        url.searchParams.set("revision", first.revision);
        url.searchParams.set("after", JSON.stringify(part.next));
        part = await readPart(url);
      }
    }
    const file = await new Response(qe(pages(), first.name), {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    }).blob();
    const end = new Uint8Array(await file.slice(-22).arrayBuffer());
    if (end[0] !== 80 || end[1] !== 75 || end[2] !== 5 || end[3] !== 6)
      throw Error("Workbook incomplete. Retry the export.");
    self.postMessage({ file, count, revision: first.revision });
  } catch (err) {
    self.postMessage({ error: err.message || "Export failed. Please retry." });
  }
};
