try {
    importScripts("./workbox-sw.js");
    const e = "web-osl-cache",
        s = "web-osl-font-cache";
    self.addEventListener("install", (() => {
        self.skipWaiting()
    })), self.addEventListener("activate", (() => {
        self.clients.claim()
    })), self.addEventListener("unhandledrejection", (function(e) {
        self.clients.matchAll().then((function(s) {
            s?.length && s[0].postMessage({
                type: "async error",
                msg: e.reason ? e.reason.message : "",
                stack: e.reason ? e.reason.stack : ""
            })
        }))
    })), self.addEventListener("error", (function(e) {
        self.clients.matchAll().then((function(s) {
            s?.length && s[0].postMessage({
                type: "sync error",
                msg: e.message || "",
                stack: e.error ? e.error.stack : ""
            })
        }))
    })), self.workbox.routing.registerRoute(/.*\.(?:jpg|svg|jpeg|webp|gif|png|ico)/g, new self.workbox.strategies.StaleWhileRevalidate({
        cacheName: e,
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
} catch {}