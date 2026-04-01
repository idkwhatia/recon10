try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            r = (new t.Error).stack;
        r && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[r] = "e4b56c42-f01f-44c2-8bf4-e736d64d4a59", t._sentryDebugIdIdentifier = "sentry-dbid-e4b56c42-f01f-44c2-8bf4-e736d64d4a59")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [97], {
        4750: (t, r, n) => {
            "use strict";
            n.r(r), n.d(r, {
                Notifications: () => i,
                default: () => c
            });
            var o = n(93405),
                a = n(73813),
                s = n(777),
                f = n(69500);

            function i() {
                const {
                    notifications: t,
                    onRemove: r
                } = (0, o.E)();
                return t.length ? (0, f.jsx)(a.$, {
                    items: t,
                    onRemove: r
                }) : (0, f.jsx)(s.u, {})
            }
            const c = i
        },
        11030: (t, r, n) => {
            "use strict";
            n.d(r, {
                N: () => s,
                A: () => c
            });
            var o = n(7552),
                a = n(53731);

            function s(t, r) {
                const [n, s] = (0, o.useState)(a.BS.IDLE);
                return (0, o.useEffect)((() => {
                    s(a.BS.PENDING), t().then((() => {
                        s(a.BS.FULFILLED)
                    })).catch((t => {
                        console.error(t), s(a.BS.REJECTED)
                    }))
                }), [t, r]), n
            }
            var f = n(70632),
                i = n.n(f);

            function c({
                request: t,
                requestParams: r,
                onCacheUpdate: n,
                interval: a,
                isNotificationPollingDisabled: s = !1
            }) {
                const [f, c] = (0, o.useState)(null);
                (0, o.useEffect)((() => {
                    const o = setInterval((async () => {
                        const o = await t(r);
                        f ? i()(f, o) || (c(o), n(o)) : c(o)
                    }), a);
                    return s && clearInterval(o), () => clearInterval(o)
                }), [t, r, n, a, f, s])
            }
        },
        56423: (t, r, n) => {
            var o = n(96369),
                a = n(66744),
                s = n(8455);

            function f(t) {
                var r = -1,
                    n = null == t ? 0 : t.length;
                for (this.__data__ = new o; ++r < n;) this.add(t[r])
            }
            f.prototype.add = f.prototype.push = a, f.prototype.has = s, t.exports = f
        },
        74940: t => {
            t.exports = function(t, r) {
                for (var n = -1, o = null == t ? 0 : t.length; ++n < o;)
                    if (r(t[n], n, t)) return !0;
                return !1
            }
        },
        73242: (t, r, n) => {
            var o = n(11616),
                a = n(97926);
            t.exports = function t(r, n, s, f, i) {
                return r === n || (null == r || null == n || !a(r) && !a(n) ? r != r && n != n : o(r, n, s, f, t, i))
            }
        },
        11616: (t, r, n) => {
            var o = n(72309),
                a = n(35355),
                s = n(92862),
                f = n(1861),
                i = n(16689),
                c = n(54509),
                u = n(35628),
                l = n(43371),
                d = "[object Arguments]",
                b = "[object Array]",
                v = "[object Object]",
                p = Object.prototype.hasOwnProperty;
            t.exports = function(t, r, n, h, y, g) {
                var _ = c(t),
                    w = c(r),
                    j = _ ? b : i(t),
                    E = w ? b : i(r),
                    x = (j = j == d ? v : j) == v,
                    m = (E = E == d ? v : E) == v,
                    D = j == E;
                if (D && u(t)) {
                    if (!u(r)) return !1;
                    _ = !0, x = !1
                }
                if (D && !x) return g || (g = new o), _ || l(t) ? a(t, r, n, h, y, g) : s(t, r, j, n, h, y, g);
                if (!(1 & n)) {
                    var I = x && p.call(t, "__wrapped__"),
                        S = m && p.call(r, "__wrapped__");
                    if (I || S) {
                        var k = I ? t.value() : t,
                            L = S ? r.value() : r;
                        return g || (g = new o), y(k, L, n, h, g)
                    }
                }
                return !!D && (g || (g = new o), f(t, r, n, h, y, g))
            }
        },
        7519: t => {
            t.exports = function(t, r) {
                return t.has(r)
            }
        },
        35355: (t, r, n) => {
            var o = n(56423),
                a = n(74940),
                s = n(7519);
            t.exports = function(t, r, n, f, i, c) {
                var u = 1 & n,
                    l = t.length,
                    d = r.length;
                if (l != d && !(u && d > l)) return !1;
                var b = c.get(t),
                    v = c.get(r);
                if (b && v) return b == r && v == t;
                var p = -1,
                    h = !0,
                    y = 2 & n ? new o : void 0;
                for (c.set(t, r), c.set(r, t); ++p < l;) {
                    var g = t[p],
                        _ = r[p];
                    if (f) var w = u ? f(_, g, p, r, t, c) : f(g, _, p, t, r, c);
                    if (void 0 !== w) {
                        if (w) continue;
                        h = !1;
                        break
                    }
                    if (y) {
                        if (!a(r, (function(t, r) {
                                if (!s(y, r) && (g === t || i(g, t, n, f, c))) return y.push(r)
                            }))) {
                            h = !1;
                            break
                        }
                    } else if (g !== _ && !i(g, _, n, f, c)) {
                        h = !1;
                        break
                    }
                }
                return c.delete(t), c.delete(r), h
            }
        },
        92862: (t, r, n) => {
            var o = n(91741),
                a = n(7264),
                s = n(47332),
                f = n(35355),
                i = n(18873),
                c = n(13147),
                u = o ? o.prototype : void 0,
                l = u ? u.valueOf : void 0;
            t.exports = function(t, r, n, o, u, d, b) {
                switch (n) {
                    case "[object DataView]":
                        if (t.byteLength != r.byteLength || t.byteOffset != r.byteOffset) return !1;
                        t = t.buffer, r = r.buffer;
                    case "[object ArrayBuffer]":
                        return !(t.byteLength != r.byteLength || !d(new a(t), new a(r)));
                    case "[object Boolean]":
                    case "[object Date]":
                    case "[object Number]":
                        return s(+t, +r);
                    case "[object Error]":
                        return t.name == r.name && t.message == r.message;
                    case "[object RegExp]":
                    case "[object String]":
                        return t == r + "";
                    case "[object Map]":
                        var v = i;
                    case "[object Set]":
                        var p = 1 & o;
                        if (v || (v = c), t.size != r.size && !p) return !1;
                        var h = b.get(t);
                        if (h) return h == r;
                        o |= 2, b.set(t, r);
                        var y = f(v(t), v(r), o, u, d, b);
                        return b.delete(t), y;
                    case "[object Symbol]":
                        if (l) return l.call(t) == l.call(r)
                }
                return !1
            }
        },
        1861: (t, r, n) => {
            var o = n(29158),
                a = Object.prototype.hasOwnProperty;
            t.exports = function(t, r, n, s, f, i) {
                var c = 1 & n,
                    u = o(t),
                    l = u.length;
                if (l != o(r).length && !c) return !1;
                for (var d = l; d--;) {
                    var b = u[d];
                    if (!(c ? b in r : a.call(r, b))) return !1
                }
                var v = i.get(t),
                    p = i.get(r);
                if (v && p) return v == r && p == t;
                var h = !0;
                i.set(t, r), i.set(r, t);
                for (var y = c; ++d < l;) {
                    var g = t[b = u[d]],
                        _ = r[b];
                    if (s) var w = c ? s(_, g, b, r, t, i) : s(g, _, b, t, r, i);
                    if (!(void 0 === w ? g === _ || f(g, _, n, s, i) : w)) {
                        h = !1;
                        break
                    }
                    y || (y = "constructor" == b)
                }
                if (h && !y) {
                    var j = t.constructor,
                        E = r.constructor;
                    j == E || !("constructor" in t) || !("constructor" in r) || "function" == typeof j && j instanceof j && "function" == typeof E && E instanceof E || (h = !1)
                }
                return i.delete(t), i.delete(r), h
            }
        },
        18873: t => {
            t.exports = function(t) {
                var r = -1,
                    n = Array(t.size);
                return t.forEach((function(t, o) {
                    n[++r] = [o, t]
                })), n
            }
        },
        66744: t => {
            t.exports = function(t) {
                return this.__data__.set(t, "__lodash_hash_undefined__"), this
            }
        },
        8455: t => {
            t.exports = function(t) {
                return this.__data__.has(t)
            }
        },
        13147: t => {
            t.exports = function(t) {
                var r = -1,
                    n = Array(t.size);
                return t.forEach((function(t) {
                    n[++r] = t
                })), n
            }
        },
        70632: (t, r, n) => {
            var o = n(73242);
            t.exports = function(t, r) {
                return o(t, r)
            }
        }
    }
]);
//# sourceMappingURL=page-notifications.5d1560e716dca086.js.map