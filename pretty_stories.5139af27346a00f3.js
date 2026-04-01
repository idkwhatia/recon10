try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "79188063-ea1c-4d22-9699-8cdcea3ccc4e", t._sentryDebugIdIdentifier = "sentry-dbid-79188063-ea1c-4d22-9699-8cdcea3ccc4e")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [374], {
        64964: (t, n, a) => {
            a.r(n), a.d(n, {
                default: () => w
            });
            var l = a(9524),
                i = a(76338),
                s = a(83611),
                r = a(7552);
            var o = a(99024),
                d = a(48231),
                u = a(13475),
                c = a(93099),
                m = a(95637),
                x = a(77875),
                h = a(69500);

            function g({
                title: t
            }) {
                const n = (0, d.A)(),
                    {
                        t: a
                    } = (0, o.Bd)(),
                    l = (0, u.A)(n.breakpoints.down("md"));
                return (0, h.jsx)(s.A, {
                    sx: {
                        mt: 2,
                        py: 2.5,
                        color: "text.primary"
                    },
                    children: (0, h.jsx)(c.A, {
                        "data-test-id": "story-header-label",
                        variant: l ? m.dL.CAPTION_28_LIGHT_UP : m.dL.CAPTION_39_LIGHT_UP,
                        sx: {
                            display: {
                                sm: "block",
                                xs: "none"
                            }
                        },
                        dangerouslySetInnerHTML: {
                            __html: x.NN.sanitizeHtml(a(null != t ? t : ""))
                        }
                    })
                })
            }
            var p = a(41845);

            function f({
                item: t
            }) {
                var n, a;
                const l = (0, d.A)();
                return (0, h.jsxs)(p.A, {
                    sx: Object.assign({
                        display: "flex",
                        flexDirection: "column",
                        width: {
                            lg: 710,
                            md: 605,
                            sm: 450,
                            xs: "100%"
                        },
                        p: 2,
                        color: "primary.main"
                    }, l.mixins.pdaxTextColor, {
                        boxSizing: "border-box"
                    }),
                    children: [(0, h.jsx)(c.A, {
                        variant: m.dL.H20_BOLD,
                        sx: {
                            my: 1,
                            textTransform: "none",
                            letterSpacing: .5
                        },
                        children: null == t ? void 0 : t.title
                    }), (0, h.jsx)(c.A, {
                        variant: m.dL.H14,
                        children: (null == t ? void 0 : t.start_date) && (null == t || null == (n = t.start_date) ? void 0 : n.slice(0, 10))
                    }), (0, h.jsx)(c.A, {
                        component: "div",
                        variant: m.dL.H14,
                        "data-test-id": "story-body-text",
                        dangerouslySetInnerHTML: {
                            __html: x.NN.sanitizeHtml(null != (a = null == t ? void 0 : t.value) ? a : "")
                        },
                        sx: {
                            "& p": {
                                lineHeight: "1.25rem"
                            },
                            "& a": {
                                color: "text.primary",
                                textDecoration: "none",
                                "&:active": {
                                    color: "text.primary"
                                }
                            }
                        }
                    })]
                })
            }
            var v = a(84478);

            function y({
                items: t,
                activeItem: n,
                handleItemSelect: a
            }) {
                const l = (0, d.A)();
                return (0, h.jsx)(p.A, {
                    "data-test-id": "story-menu",
                    sx: {
                        display: {
                            sm: "block",
                            xs: "none"
                        },
                        width: {
                            lg: 380,
                            md: 330,
                            sm: 245
                        },
                        p: 2,
                        color: "primary.main",
                        boxSizing: "border-box"
                    },
                    children: null == t ? void 0 : t.map((t => (0, h.jsxs)(v.A, {
                        "data-test-id": `story-menu-button-${null==t?void 0:t.id}`,
                        variant: "text",
                        onClick: () => a(t),
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            width: 1,
                            minHeight: 65,
                            py: 1.5,
                            borderBottom: ((null == n ? void 0 : n.id) === (null == t ? void 0 : t.id) ? 3 : 1) + "px solid",
                            borderColor: (null == n ? void 0 : n.id) === (null == t ? void 0 : t.id) ? "primary.main" : "text.primary"
                        }, l.mixins.pdaxTextColor, {
                            borderRadius: 0
                        }),
                        children: [(0, h.jsx)(c.A, {
                            sx: {
                                textTransform: "none",
                                letterSpacing: .5
                            },
                            children: null == t ? void 0 : t.title
                        }), (0, h.jsx)(c.A, {
                            variant: m.dL.BODY_12_MEDIUM,
                            sx: {
                                color: "common.accent"
                            },
                            children: (null == t ? void 0 : t.start_date) && new Date(t.start_date).toLocaleString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit"
                            })
                        })]
                    }, null == t ? void 0 : t.id)))
                })
            }

            function b({
                title: t,
                storiesItems: n
            }) {
                const {
                    activeItem: a,
                    handleItemSelect: l
                } = function(t) {
                    var n;
                    const [a, l] = (0, r.useState)(null != (n = null == t ? void 0 : t[0]) ? n : null), i = (0, r.useCallback)((t => {
                        l(t)
                    }), []);
                    return (0, r.useEffect)((() => {
                        var n;
                        l(null != (n = null == t ? void 0 : t[0]) ? n : null)
                    }), [t]), {
                        activeItem: a,
                        handleItemSelect: i
                    }
                }(n);
                return (0, h.jsxs)(s.A, {
                    sx: {
                        py: 1
                    },
                    children: [(0, h.jsx)(g, {
                        title: t
                    }), (0, h.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: {
                                md: "space-between",
                                sm: "space-around"
                            }
                        },
                        children: [(0, h.jsx)(f, {
                            item: a
                        }), (0, h.jsx)(y, {
                            items: n,
                            activeItem: a,
                            handleItemSelect: l
                        })]
                    })]
                })
            }
            var _ = a(39748),
                I = a(72190),
                S = a(53731);
            const j = "01 Jan 1970 00:00:00 GMT";

            function w({
                announcementsPath: t,
                pressPath: n,
                marketPath: a
            }) {
                const {
                    parsedConfig: s
                } = (0, l.Qp)(), {
                    loadingStatus: d,
                    storiesItems: u,
                    themeConfig: c,
                    title: m
                } = function({
                    announcementsPath: t,
                    parsedConfig: n,
                    pressPath: a,
                    marketPath: i
                }) {
                    const s = (0, _.zy)(),
                        [d, u] = (0, r.useState)(null),
                        [c, m] = (0, r.useState)(null),
                        {
                            i18n: {
                                resolvedLanguage: x
                            }
                        } = (0, o.Bd)();
                    (0, r.useEffect)((() => {
                        switch (s.pathname) {
                            case t:
                                I.IQ.getHomeGeneralFeature({
                                    locale: "en_US" === x ? "en" : x,
                                    site: (null == n ? void 0 : n.site.enum) || ""
                                }, {
                                    category: "announcements",
                                    environment: (null == n ? void 0 : n.features.environment) || "",
                                    language: x
                                }).then((t => {
                                    u((null == t ? void 0 : t.sort(((t, n) => {
                                        var a, l;
                                        return Date.parse(null != (a = n.start_date) ? a : j) - Date.parse(null != (l = t.start_date) ? l : j)
                                    }))) || null)
                                })), m("heading.news.label");
                                break;
                            case a:
                                I.IQ.getHomeGeneralFeature({
                                    locale: "en_US" === x ? "en" : x,
                                    site: (null == n ? void 0 : n.site.enum) || ""
                                }, {
                                    category: "press",
                                    environment: (null == n ? void 0 : n.features.environment) || "",
                                    language: x
                                }).then((t => {
                                    u((null == t ? void 0 : t.sort(((t, n) => {
                                        var a, l;
                                        return Date.parse(null != (a = n.start_date) ? a : j) - Date.parse(null != (l = t.start_date) ? l : j)
                                    }))) || null)
                                })), m("heading.press.label");
                                break;
                            case i:
                                I.IQ.getHomeGeneralFeature({
                                    locale: "en_US" === x ? "en" : x,
                                    site: (null == n ? void 0 : n.site.enum) || ""
                                }, {
                                    category: "marketinsights",
                                    environment: (null == n ? void 0 : n.features.environment) || "",
                                    language: x
                                }).then((t => {
                                    u((null == t ? void 0 : t.sort(((t, n) => {
                                        var a, l;
                                        return Date.parse(null != (a = n.start_date) ? a : j) - Date.parse(null != (l = t.start_date) ? l : j)
                                    }))) || null)
                                })), m("heading.market.label")
                        }
                    }), [t, x, s.pathname, i, n, a]);
                    const h = (0, r.useMemo)((() => n && d ? S.ON.SUCCESS : S.ON.IN_PROGRESS), [n, d]),
                        {
                            themeConfig: g
                        } = (0, l.ny)(n, h);
                    return {
                        loadingStatus: h,
                        storiesItems: d,
                        themeConfig: g,
                        title: c
                    }
                }({
                    parsedConfig: s,
                    announcementsPath: t,
                    pressPath: n,
                    marketPath: a
                });
                return (0, h.jsx)(i.mf, {
                    loadingStatus: d,
                    maxWidth: "xl",
                    sx: Object.assign({}, c.mixins.responsiveWidth, {
                        "&.MuiContainer-root": {
                            px: .5
                        }
                    }),
                    theme: c,
                    children: (0, h.jsx)(b, {
                        title: m,
                        storiesItems: u
                    })
                })
            }
        }
    }
]);
//# sourceMappingURL=stories.5139af27346a00f3.js.map