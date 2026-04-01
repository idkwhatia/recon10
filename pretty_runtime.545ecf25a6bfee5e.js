try {
    ! function() {
        var r = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new r.Error).stack;
        t && (r._sentryDebugIds = r._sentryDebugIds || {}, r._sentryDebugIds[t] = "389ff197-a136-4b97-92ca-c5714a239e99", r._sentryDebugIdIdentifier = "sentry-dbid-389ff197-a136-4b97-92ca-c5714a239e99")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (() => {
    "use strict";
    var r, t, a, o, n, d, f = {},
        c = {};

    function i(r) {
        var t = c[r];
        if (void 0 !== t) return t.exports;
        var a = c[r] = {
            id: r,
            loaded: !1,
            exports: {}
        };
        return f[r].call(a.exports, a, a.exports, i), a.loaded = !0, a.exports
    }
    i.m = f, i.amdO = {}, r = [], i.O = (t, a, o, n) => {
        if (!a) {
            var d = 1 / 0;
            for (s = 0; s < r.length; s++) {
                for (var [a, o, n] = r[s], f = !0, c = 0; c < a.length; c++)(!1 & n || d >= n) && Object.keys(i.O).every((r => i.O[r](a[c]))) ? a.splice(c--, 1) : (f = !1, n < d && (d = n));
                if (f) {
                    r.splice(s--, 1);
                    var l = o();
                    void 0 !== l && (t = l)
                }
            }
            return t
        }
        n = n || 0;
        for (var s = r.length; s > 0 && r[s - 1][2] > n; s--) r[s] = r[s - 1];
        r[s] = [a, o, n]
    }, i.n = r => {
        var t = r && r.__esModule ? () => r.default : () => r;
        return i.d(t, {
            a: t
        }), t
    }, a = Object.getPrototypeOf ? r => Object.getPrototypeOf(r) : r => r.__proto__, i.t = function(r, o) {
        if (1 & o && (r = this(r)), 8 & o) return r;
        if ("object" == typeof r && r) {
            if (4 & o && r.__esModule) return r;
            if (16 & o && "function" == typeof r.then) return r
        }
        var n = Object.create(null);
        i.r(n);
        var d = {};
        t = t || [null, a({}), a([]), a(a)];
        for (var f = 2 & o && r;
            "object" == typeof f && !~t.indexOf(f); f = a(f)) Object.getOwnPropertyNames(f).forEach((t => d[t] = () => r[t]));
        return d.default = () => r, i.d(n, d), n
    }, i.d = (r, t) => {
        for (var a in t) i.o(t, a) && !i.o(r, a) && Object.defineProperty(r, a, {
            enumerable: !0,
            get: t[a]
        })
    }, i.f = {}, i.e = r => Promise.all(Object.keys(i.f).reduce(((t, a) => (i.f[a](r, t), t)), [])), i.u = r => (({
        44: "footer-fees-page",
        76: "common",
        77: "funds",
        97: "page-notifications",
        98: "account-fees",
        215: "preferences",
        234: "transfer",
        300: "wallet-verification",
        374: "stories",
        421: "referrals-page",
        440: "footer-terms-page",
        472: "settings",
        649: "addresses",
        773: "brokerage",
        788: "profile-menu-reports",
        895: "footer-simple-page",
        907: "trade",
        952: "activities",
        962: "home"
    } [r] || r) + "." + {
        17: "f805f98c07f307f2",
        20: "882f780a36c56149",
        44: "663edc16dc097988",
        76: "5899046ef3be8304",
        77: "ccb4d63d08b10056",
        95: "c88886d97da02aaa",
        97: "5d1560e716dca086",
        98: "557e7bfc16c4d2c4",
        104: "664c60dced844696",
        135: "f898c44042c56544",
        154: "e66b824ce2b186a0",
        189: "f2297acf660606eb",
        215: "5c6528a95fbffcc2",
        234: "9ceb1be3d160fe51",
        300: "d8c2b8edcc1db434",
        304: "c89f6e33a16f14d8",
        308: "59766b7977c62801",
        346: "2abd84da2873fb24",
        374: "5139af27346a00f3",
        417: "be519481e628f450",
        421: "f2c467a20bf37bef",
        440: "d9f9a77d75894e6b",
        472: "94e0e1fb938dbd30",
        483: "5c48d6bec1732c6a",
        586: "c6c3c2bd32f2c79f",
        609: "b7b8757d8b0802db",
        611: "6129fa99f56a6ba0",
        632: "b57d768d60af9e7c",
        649: "347321aa0815da43",
        660: "57fcbe3f303a0f4a",
        693: "9ce69651b2e2eeaf",
        737: "cb3e86eedbcbf0b8",
        773: "8a4ccc2d06f89908",
        788: "19af80c8853f1b7b",
        802: "7d7efbfbe7482cad",
        895: "4b86da8f96eb4bb9",
        907: "ca26e39c91884045",
        919: "d79cfce27ff7d9a8",
        952: "1744860052cf5aae",
        959: "8e0ef4eaedb57461",
        962: "a65b2b5b6decd629",
        981: "4407b67abd57f743"
    } [r] + ".js"), i.miniCssF = r => ({
        76: "common",
        907: "trade"
    } [r] + "." + {
        76: "c7ee5477c6accfc8",
        907: "ae6867fe3a8fc1f2"
    } [r] + ".css"), i.hmd = r => ((r = Object.create(r)).children || (r.children = []), Object.defineProperty(r, "exports", {
        enumerable: !0,
        set: () => {
            throw new Error("ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " + r.id)
        }
    }), r), i.o = (r, t) => Object.prototype.hasOwnProperty.call(r, t), o = {}, i.l = (r, t, a, n) => {
        if (o[r]) o[r].push(t);
        else {
            var d, f;
            if (void 0 !== a)
                for (var c = document.getElementsByTagName("script"), l = 0; l < c.length; l++) {
                    var s = c[l];
                    if (s.getAttribute("src") == r) {
                        d = s;
                        break
                    }
                }
            d || (f = !0, (d = document.createElement("script")).type = "module", d.charset = "utf-8", d.timeout = 120, i.nc && d.setAttribute("nonce", i.nc), d.src = r), o[r] = [t];
            var b = (t, a) => {
                    d.onerror = d.onload = null, clearTimeout(u);
                    var n = o[r];
                    if (delete o[r], d.parentNode && d.parentNode.removeChild(d), n && n.forEach((r => r(a))), t) return t(a)
                },
                u = setTimeout(b.bind(null, void 0, {
                    type: "timeout",
                    target: d
                }), 12e4);
            d.onerror = b.bind(null, d.onerror), d.onload = b.bind(null, d.onload), f && document.head.appendChild(d)
        }
    }, i.r = r => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(r, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(r, "__esModule", {
            value: !0
        })
    }, i.nmd = r => (r.paths = [], r.children || (r.children = []), r), (() => {
        var r;
        if ("string" == typeof import.meta.url && (r = import.meta.url), !r) throw new Error("Automatic publicPath is not supported in this browser");
        r = r.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/"), i.p = r
    })(), n = r => new Promise(((t, a) => {
        var o = i.miniCssF(r),
            n = i.p + o;
        if (((r, t) => {
                for (var a = document.getElementsByTagName("link"), o = 0; o < a.length; o++) {
                    var n = (f = a[o]).getAttribute("data-href") || f.getAttribute("href");
                    if ("stylesheet" === f.rel && (n === r || n === t)) return f
                }
                var d = document.getElementsByTagName("style");
                for (o = 0; o < d.length; o++) {
                    var f;
                    if ((n = (f = d[o]).getAttribute("data-href")) === r || n === t) return f
                }
            })(o, n)) return t();
        ((r, t, a, o) => {
            var n = document.createElement("link");
            n.rel = "stylesheet", n.type = "text/css", n.onerror = n.onload = d => {
                if (n.onerror = n.onload = null, "load" === d.type) a();
                else {
                    var f = d && ("load" === d.type ? "missing" : d.type),
                        c = d && d.target && d.target.href || t,
                        i = new Error("Loading CSS chunk " + r + " failed.\n(" + c + ")");
                    i.code = "CSS_CHUNK_LOAD_FAILED", i.type = f, i.request = c, n.parentNode.removeChild(n), o(i)
                }
            }, n.href = t, document.head.appendChild(n)
        })(r, n, t, a)
    })), d = {
        121: 0
    }, i.f.miniCss = (r, t) => {
        d[r] ? t.push(d[r]) : 0 !== d[r] && {
            76: 1,
            907: 1
        } [r] && t.push(d[r] = n(r).then((() => {
            d[r] = 0
        }), (t => {
            throw delete d[r], t
        })))
    }, (() => {
        var r = {
            121: 0
        };
        i.f.j = (t, a) => {
            var o = i.o(r, t) ? r[t] : void 0;
            if (0 !== o)
                if (o) a.push(o[2]);
                else if (121 != t) {
                var n = new Promise(((a, n) => o = r[t] = [a, n]));
                a.push(o[2] = n);
                var d = i.p + i.u(t),
                    f = new Error;
                i.l(d, (a => {
                    if (i.o(r, t) && (0 !== (o = r[t]) && (r[t] = void 0), o)) {
                        var n = a && ("load" === a.type ? "missing" : a.type),
                            d = a && a.target && a.target.src;
                        f.message = "Loading chunk " + t + " failed.\n(" + n + ": " + d + ")", f.name = "ChunkLoadError", f.type = n, f.request = d, o[1](f)
                    }
                }), "chunk-" + t, t)
            } else r[t] = 0
        }, i.O.j = t => 0 === r[t];
        var t = (t, a) => {
                var o, n, [d, f, c] = a,
                    l = 0;
                if (d.some((t => 0 !== r[t]))) {
                    for (o in f) i.o(f, o) && (i.m[o] = f[o]);
                    if (c) var s = c(i)
                }
                for (t && t(a); l < d.length; l++) n = d[l], i.o(r, n) && r[n] && r[n][0](), r[n] = 0;
                return i.O(s)
            },
            a = self.webpackChunk = self.webpackChunk || [];
        a.forEach(t.bind(null, 0)), a.push = t.bind(null, a.push.bind(a))
    })()
})();
//# sourceMappingURL=runtime.545ecf25a6bfee5e.js.map