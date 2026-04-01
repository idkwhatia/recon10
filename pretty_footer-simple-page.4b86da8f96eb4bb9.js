try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            a = (new n.Error).stack;
        a && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[a] = "1498d1a9-d2ae-42b9-bc34-cf9b8979aa22", n._sentryDebugIdIdentifier = "sentry-dbid-1498d1a9-d2ae-42b9-bc34-cf9b8979aa22")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [895], {
        72277: (n, a, d) => {
            d.r(a), d.d(a, {
                default: () => g
            });
            var t = d(77875),
                i = d(95637),
                o = d(48231),
                s = d(93099),
                l = d(99024),
                f = d(67108),
                b = d(30915),
                u = d(69500);

            function g({
                pageType: n
            }) {
                const a = (0, o.A)(),
                    {
                        i18n: {
                            resolvedLanguage: d
                        }
                    } = (0, l.Bd)(),
                    {
                        pageContent: g,
                        pageTitle: r
                    } = (0, b.s)({
                        pageType: n,
                        language: d
                    });
                return (0, u.jsxs)(f.X, {
                    children: [r && (0, u.jsx)(s.A, {
                        component: "div",
                        dangerouslySetInnerHTML: {
                            __html: t.NN.sanitizeHtml(r)
                        },
                        sx: a.mixins.homeSubPageTitle,
                        variant: i.dL.CAPTION_39_LIGHT_CAP
                    }), g && (0, u.jsx)(s.A, {
                        component: "div",
                        dangerouslySetInnerHTML: {
                            __html: t.NN.sanitizeHtml(g)
                        },
                        sx: a.mixins.homeSubPageContent,
                        variant: i.dL.H14
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=footer-simple-page.4b86da8f96eb4bb9.js.map