try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            a = (new n.Error).stack;
        a && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[a] = "039f862e-80f2-4014-9ca2-476872f988d7", n._sentryDebugIdIdentifier = "sentry-dbid-039f862e-80f2-4014-9ca2-476872f988d7")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [440], {
        54582: (n, a, t) => {
            t.r(a), t.d(a, {
                default: () => m
            });
            var l = t(48231),
                i = t(93099),
                o = t(83611),
                s = t(99859),
                d = t(78538),
                r = t(77875),
                g = t(95637),
                p = t(9524),
                u = t(76338),
                f = t(53731),
                b = t(99024),
                c = t(7552),
                h = t(63591),
                y = t(39748),
                I = t(53e3),
                T = t(30915);
            var C = t(67108),
                S = t(69500);

            function m({
                pageType: n
            }) {
                const {
                    parsedConfig: a
                } = (0, p.Qp)(), t = (0, l.A)(), {
                    i18n: {
                        resolvedLanguage: m
                    }
                } = (0, b.Bd)(), {
                    isLoading: _,
                    tabs: x,
                    tabIndex: v,
                    onChange: E,
                    pageContent: A
                } = function({
                    config: n,
                    language: a,
                    pageType: t
                }) {
                    const l = (0, y.Zp)(),
                        i = (0, c.useMemo)((() => {
                            var t, l, i, o, s, d;
                            return [{
                                pageType: h.hI.TERMS_OF_USE,
                                path: I.pS.PAGES_TERMS,
                                title: null != (t = null == n || null == (l = n.pages) || null == (l = l[h.hI.TERMS_OF_USE]) ? void 0 : l[a].name) ? t : "",
                                visible: !(null == n || !n.pages.terms_of_use)
                            }, {
                                pageType: h.hI.KYC,
                                path: I.pS.PAGES_KYC,
                                title: null != (i = null == n || null == (o = n.pages) || null == (o = o[h.hI.KYC]) ? void 0 : o[a].name) ? i : "",
                                visible: !(null == n || !n.pages.kyc)
                            }, {
                                pageType: h.hI.DISCLAIMER,
                                path: I.pS.PAGES_DISCLAIMER,
                                title: null != (s = null == n || null == (d = n.pages) || null == (d = d[h.hI.DISCLAIMER]) ? void 0 : d[a].name) ? s : "",
                                visible: !(null == n || !n.pages.disclaimer)
                            }].filter((n => n.visible))
                        }), [n, a]),
                        o = i.findIndex((n => n.pageType === t)),
                        {
                            isLoading: s,
                            pageContent: d
                        } = (0, T.s)({
                            pageType: i[o].pageType,
                            language: a
                        }),
                        r = (0, c.useCallback)(((n, a) => {
                            l(I.GJ[i[a].path].path)
                        }), [l, i]);
                    return {
                        isLoading: s,
                        tabs: i,
                        tabIndex: o,
                        onChange: r,
                        pageContent: d
                    }
                }({
                    config: a,
                    language: m,
                    pageType: n
                });
                return (0, S.jsxs)(C.X, {
                    children: [(0, S.jsx)(i.A, {
                        component: "div",
                        sx: t.mixins.homeSubPageTitle,
                        variant: g.dL.CAPTION_39_LIGHT_UP,
                        children: x[v].title
                    }), (0, S.jsx)(o.A, {
                        sx: {
                            borderBottom: 1,
                            borderColor: "divider",
                            marginBottom: 1
                        },
                        children: (0, S.jsx)(s.A, {
                            "aria-label": "footer-terms-page-tabs",
                            "data-test-id": "footer-terms-page-tabs",
                            onChange: E,
                            sx: {
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "red"
                                },
                                "& .MuiTab-root": {
                                    textTransform: "none"
                                }
                            },
                            textColor: "inherit",
                            value: v,
                            variant: "scrollable",
                            children: x.map(((n, a) => (0, S.jsx)(d.A, {
                                sx: {
                                    fontSize: 16,
                                    color: "text.primary"
                                },
                                label: n.title
                            }, `${n}_${a}`)))
                        })
                    }), _ && (0, S.jsx)(u.qH, {
                        loadingProgressType: u.cV.CIRCULAR,
                        loadingStatus: f.ON.IN_PROGRESS
                    }), A && !_ && (0, S.jsx)(i.A, {
                        component: "div",
                        dangerouslySetInnerHTML: {
                            __html: r.NN.sanitizeHtml(A)
                        },
                        sx: t.mixins.homeSubPageContent,
                        variant: g.dL.H14
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=footer-terms-page.d9f9a77d75894e6b.js.map