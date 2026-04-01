try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            s = (new t.Error).stack;
        s && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[s] = "2ee4e06f-3ddc-4492-a352-655d16f47150", t._sentryDebugIdIdentifier = "sentry-dbid-2ee4e06f-3ddc-4492-a352-655d16f47150")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}();
try {
    importScripts("./workbox-sw.js");
    const t = "web-osl-cache",
        s = "web-osl-font-cache";
    self.addEventListener("install", (() => {
        self.skipWaiting()
    })), self.addEventListener("activate", (() => {
        self.clients.claim()
    })), self.addEventListener("unhandledrejection", (function(t) {
        self.clients.matchAll().then((function(s) {
            s?.length && s[0].postMessage({
                type: "async error",
                msg: t.reason ? t.reason.message : "",
                stack: t.reason ? t.reason.stack : ""
            })
        }))
    })), self.addEventListener("error", (function(t) {
        self.clients.matchAll().then((function(s) {
            s?.length && s[0].postMessage({
                type: "sync error",
                msg: t.message || "",
                stack: t.error ? t.error.stack : ""
            })
        }))
    })), self.workbox.routing.registerRoute(/.*\.(?:jpg|svg|jpeg|webp|gif|png|ico)/g, new self.workbox.strategies.StaleWhileRevalidate({
        cacheName: t,
        plugins: [new self.workbox.expiration.ExpirationPlugin({
            maxAgeSeconds: 604800,
            maxEntries: 400
        })]
    })), self.workbox.routing.registerRoute(/.*\.(?:eot|otf|ttc|ttf|woff|woff2|font.css)/g, new self.workbox.strategies.StaleWhileRevalidate({
        cacheName: s,
        plugins: [new self.workbox.expiration.ExpirationPlugin({
            maxEntries: 6,
            maxAgeSeconds: 604800
        }), new self.workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [200]
        })]
    })), self.workbox.routing.registerRoute(/.*\.(?:js)/g, new self.workbox.strategies.StaleWhileRevalidate({
        cacheName: "js-cache",
        plugins: [new self.workbox.expiration.ExpirationPlugin({
            maxEntries: 60,
            maxAgeSeconds: 86400
        }), new workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [200]
        })]
    })), self.workbox.routing.registerRoute(/.*\.(?:css)/g, new self.workbox.strategies.StaleWhileRevalidate({
        cacheName: "css-cache",
        plugins: [new self.workbox.expiration.ExpirationPlugin({
            maxEntries: 60,
            maxAgeSeconds: 86400
        }), new self.workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [200]
        })]
    }))
} catch {}! function() {
    "use strict";
    console.log("workbox-sw.js-workbox:sw:7.1.0");
    try {
        self["workbox:sw:7.1.0"] && _()
    } catch (t) {}
    const t = {
        backgroundSync: "background-sync",
        broadcastUpdate: "broadcast-update",
        cacheableResponse: "cacheable-response",
        core: "core",
        expiration: "expiration",
        googleAnalytics: "offline-ga",
        navigationPreload: "navigation-preload",
        precaching: "precaching",
        rangeRequests: "range-requests",
        routing: "routing",
        strategies: "strategies",
        streams: "streams",
        recipes: "recipes"
    };
    self.workbox = new class {
        constructor() {
            return this.v = {}, this.Pt = {
                debug: "localhost" === self.location.hostname,
                modulePathPrefix: null,
                modulePathCb: null
            }, this.$t = this.Pt.debug ? "dev" : "prod", this.jt = !1, new Proxy(this, {
                get(s, o) {
                    if (s[o]) return s[o];
                    const n = t[o];
                    return n && s.loadModule(`workbox-${n}`), s[o]
                }
            })
        }
        setConfig(t = {}) {
            if (this.jt) throw new Error("Config must be set before accessing workbox.* modules");
            Object.assign(this.Pt, t), this.$t = this.Pt.debug ? "dev" : "prod"
        }
        loadModule(t) {
            const s = this.St(t);
            try {
                importScripts(s), this.jt = !0
            } catch (o) {
                throw console.error(`Unable to import module '${t}' from '${s}'.`), o
            }
        }
        St(t) {
            if (this.Pt.modulePathCb) return this.Pt.modulePathCb(t, this.Pt.debug);
            let s = ["https://storage.googleapis.com/workbox-cdn/releases/7.1.0"];
            const o = `${t}.${this.$t}.js`,
                n = this.Pt.modulePathPrefix;
            return n && (s = n.split("/"), "" === s[s.length - 1] && s.splice(s.length - 1, 1)), s.push(o), s.join("/")
        }
    }
}();
//# sourceMappingURL=scripts.77d0115007e4cb8b3fd0.js.map