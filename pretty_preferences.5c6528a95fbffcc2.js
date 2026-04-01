try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "61774238-ed82-4159-9598-64d4c0171aa3", t._sentryDebugIdIdentifier = "sentry-dbid-61774238-ed82-4159-9598-64d4c0171aa3")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [215], {
        96583: (t, n, i) => {
            i.r(n), i.d(n, {
                default: () => _i
            });
            var s = i(83611),
                a = i(76338),
                l = i(7552),
                o = i(83023),
                r = i(45215),
                d = i(45281),
                c = i(39748),
                u = i(77875),
                m = i(48231),
                h = i(93099),
                g = i(42728),
                x = i(81453),
                p = i(53e3),
                b = i(95637),
                f = i(99024),
                y = i(69500);

            function A({
                items: t,
                onClick: n,
                title: i
            }) {
                const s = (0, m.A)(),
                    a = (0, c.Zp)(),
                    o = (0, c.zy)(),
                    {
                        t: r
                    } = (0, f.Bd)(),
                    d = (0, l.useMemo)((() => {
                        const t = o.pathname.replace(p.GJ[p.pS.ADMIN].path, "");
                        return t.length ? t.replace("/", "") : ""
                    }), [o]);
                return (0, y.jsxs)(y.Fragment, {
                    children: [i && (0, y.jsx)(h.A, {
                        component: "p",
                        variant: b.k_.BODY_TEXT_BOLD,
                        sx: {
                            alignItems: "center",
                            cursor: "default",
                            display: "flex",
                            mb: 1,
                            mt: 3,
                            px: 3
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(r(i))
                        }
                    }), t.map((({
                        name: t,
                        path: i
                    }) => (0, y.jsx)(g.Ay, {
                        "data-test-id": `aside-menu-${t}`,
                        button: !0,
                        onClick: () => {
                            a(i), n()
                        },
                        selected: i === d,
                        sx: {
                            height: 40,
                            px: 3
                        },
                        children: (0, y.jsx)(x.A, {
                            primary: (0, y.jsx)(h.A, {
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r(t))
                                }
                            }),
                            sx: {
                                "& .MuiTypography-root": Object.assign({}, s.typography.BODY_TEXT_DEFAULT)
                            }
                        })
                    }, t)))]
                })
            }
            const j = 230,
                S = 64,
                k = 56,
                _ = 1048576,
                v = "dd LLL yyyy - HH:mm:ss",
                C = "yyyy-MM-dd";
            let I = function(t) {
                return t.ACCOUNT = "ACCOUNT", t.TRANSLATION = "TRANSLATION", t.THEMING = "THEMING", t.IMAGES = "IMAGES", t.PAGES = "PAGES", t.EXTERNAL_LINKS = "EXTERNAL_LINKS", t.POSTS = "POSTS", t.MEDIA = "MEDIA", t.FEATURES = "FEATURES", t.GENERAL = "GENERAL", t.SOCIAL_MEDIA = "SOCIAL_MEDIA", t
            }({});
            const T = {
                    [I.ACCOUNT]: {
                        path: "",
                        name: "account"
                    },
                    [I.TRANSLATION]: {
                        path: "i18n",
                        name: "translation"
                    },
                    [I.THEMING]: {
                        path: "theming",
                        name: "theming"
                    },
                    [I.IMAGES]: {
                        path: "image",
                        name: "images"
                    },
                    [I.PAGES]: {
                        path: "pages",
                        name: "pages"
                    },
                    [I.EXTERNAL_LINKS]: {
                        path: "external-link",
                        name: "external-link"
                    },
                    [I.POSTS]: {
                        path: "posts",
                        name: "posts"
                    },
                    [I.MEDIA]: {
                        path: "media",
                        name: "media"
                    },
                    [I.FEATURES]: {
                        path: "features",
                        name: "features"
                    },
                    [I.GENERAL]: {
                        path: "settings",
                        name: "settings"
                    },
                    [I.SOCIAL_MEDIA]: {
                        path: "social-media",
                        name: "social-media"
                    }
                },
                L = [{
                    items: [{
                        name: "nav.account",
                        path: T[I.ACCOUNT].path
                    }]
                }, {
                    items: [{
                        name: "nav.translation",
                        path: T[I.TRANSLATION].path
                    }]
                }, {
                    title: "nav.header.appearance",
                    items: [{
                        name: "nav.theming",
                        path: T[I.THEMING].path
                    }, {
                        name: "nav.images",
                        path: T[I.IMAGES].path
                    }]
                }, {
                    title: "nav.header.content-management",
                    items: [{
                        name: "nav.pages",
                        path: T[I.PAGES].path
                    }, {
                        name: "nav.external-links",
                        path: T[I.EXTERNAL_LINKS].path
                    }, {
                        name: "nav.posts",
                        path: T[I.POSTS].path
                    }, {
                        name: "nav.media",
                        path: T[I.MEDIA].path
                    }, {
                        name: "nav.features",
                        path: T[I.FEATURES].path
                    }]
                }, {
                    title: "nav.header.settings",
                    items: [{
                        name: "nav.settings.general",
                        path: T[I.GENERAL].path
                    }, {
                        name: "nav.settings.social-media",
                        path: T[I.SOCIAL_MEDIA].path
                    }]
                }];

            function N(t, n = 2) {
                if (0 === t) return "0 Bytes";
                const i = n < 0 ? 0 : n,
                    s = Math.floor(Math.log(t) / Math.log(1024));
                return parseFloat((t / Math.pow(1024, s)).toFixed(i)) + " " + ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"][s]
            }

            function w({
                isAsideTemporary: t,
                isAsideOpen: n,
                onCloseAside: i
            }) {
                const s = (0, r.GV)(r.z$),
                    a = (0, l.useMemo)((() => {
                        const t = s === d.Ob._PDAX_COM || s === d.Ob._OSLLC_COM;
                        return L.map((n => Object.assign({}, n, {
                            items: n.items.filter((({
                                path: n
                            }) => {
                                const i = T[I.EXTERNAL_LINKS].path;
                                return n !== i || n === i && t
                            }))
                        }))).filter((t => t.items.length > 0))
                    }), [s]);
                return (0, y.jsx)(o.Ay, {
                    "data-test-id": "console-menu",
                    onClose: i,
                    open: n,
                    variant: t ? "temporary" : "permanent",
                    anchor: "left",
                    PaperProps: {
                        style: {
                            position: "relative"
                        }
                    },
                    sx: {
                        width: j,
                        flexShrink: 0,
                        "& .MuiDrawer-paper": {
                            width: j,
                            boxSizing: "border-box"
                        }
                    },
                    children: a.map(((t, n) => (0, y.jsx)(A, {
                        items: t.items,
                        onClick: i,
                        title: t.title
                    }, `console-block-${n}`)))
                })
            }
            var E = i(13475),
                D = i(65505),
                M = i(75973),
                O = i(49237),
                H = i(84478),
                P = i(88440),
                B = i(18031),
                z = i(78261),
                F = i(62383),
                R = i(72900),
                U = i(91318),
                $ = i(15909),
                Y = i(9524);

            function K({
                isAsideTemporary: t,
                toggleAside: n
            }) {
                var i;
                const o = (0, r.GV)(r.Pu),
                    d = (0, r.GV)($.$u),
                    g = (0, m.A)(),
                    x = (0, E.A)(g.breakpoints.down("md")),
                    A = (0, l.useRef)(),
                    {
                        t: j
                    } = (0, f.Bd)(),
                    {
                        closeAccountMenu: k,
                        isAccountMenuOpen: _,
                        onLogoutClick: v,
                        onMyAccountClick: C,
                        openAccountMenu: L
                    } = function() {
                        const t = (0, c.Zp)(),
                            {
                                logout: n
                            } = (0, Y.uM)(),
                            [i, s] = (0, l.useState)(!1),
                            a = (0, l.useCallback)((() => {
                                s((t => !t))
                            }), []),
                            o = (0, l.useCallback)((() => {
                                s(!0)
                            }), []),
                            r = (0, l.useCallback)((() => {
                                a(), t(T[I.ACCOUNT].path)
                            }), [a, t]),
                            d = (0, l.useCallback)((() => {
                                a(), n()
                            }), [a, n]);
                        return {
                            closeAccountMenu: a,
                            isAccountMenuOpen: i,
                            onLogoutClick: d,
                            onMyAccountClick: r,
                            openAccountMenu: o
                        }
                    }();
                return (0, y.jsx)(D.A, {
                    sx: {
                        backgroundColor: "primary.main"
                    },
                    "data-test-id": "console-header",
                    children: (0, y.jsxs)(M.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            "&.MuiToolbar-root": {
                                height: S,
                                minHeight: S,
                                pl: 4,
                                pr: 0
                            }
                        },
                        children: [(x || t) && (0, y.jsx)(O.A, {
                            sx: {
                                color: "common.white"
                            },
                            onClick: n,
                            children: (0, y.jsx)(U.A, {})
                        }), (0, y.jsx)(H.A, {
                            component: F.k2,
                            to: "/admin",
                            children: (0, y.jsx)(P.A, {
                                sx: {
                                    width: 104
                                },
                                component: "img",
                                src: "images/console/logo-light.png"
                            })
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                "& button": {
                                    color: "common.white"
                                }
                            },
                            children: [(0, y.jsxs)(s.A, {
                                "data-test-id": "account-selector",
                                ref: A,
                                children: [x ? (0, y.jsx)(O.A, {
                                    onClick: L,
                                    children: (0, y.jsx)(R.A, {})
                                }) : (0, y.jsx)(H.A, {
                                    variant: "text",
                                    endIcon: (0, y.jsx)(R.A, {
                                        sx: {
                                            ml: .5
                                        }
                                    }),
                                    sx: {
                                        width: "fit-content",
                                        textTransform: "none",
                                        "& svg.MuiSvgIcon-root": {
                                            fontSize: b.Ev.L
                                        }
                                    },
                                    onClick: L,
                                    children: (0, y.jsx)(h.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(null != (i = null == d ? void 0 : d.username) ? i : "")
                                        }
                                    })
                                }), (0, y.jsxs)(B.A, {
                                    anchorEl: A.current,
                                    open: _,
                                    onClose: k,
                                    MenuListProps: {
                                        sx: {
                                            width: 256
                                        }
                                    },
                                    children: [(0, y.jsx)(z.A, {
                                        onClick: C,
                                        children: (0, y.jsx)(h.A, {
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(j("account"))
                                            }
                                        })
                                    }), (0, y.jsx)(z.A, {
                                        component: F.k2,
                                        to: p.GJ[p.pS.PORTFOLIO].path,
                                        children: (0, y.jsx)(h.A, {
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(j("nav.label.portfolio"))
                                            }
                                        })
                                    }), (0, y.jsx)(z.A, {
                                        onClick: v,
                                        children: (0, y.jsx)(h.A, {
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(j("logout"))
                                            }
                                        })
                                    })]
                                })]
                            }), (0, y.jsx)(s.A, {
                                children: (0, y.jsx)(a._h, {
                                    enabledLanguagesProps: o,
                                    showLangIcon: !0,
                                    showLangText: !1,
                                    menuStyles: {
                                        width: 64,
                                        height: 64
                                    },
                                    isLoggedIn: !0
                                })
                            })]
                        })]
                    })
                })
            }
            var V = i(48792);

            function X() {
                const t = (0, r.GV)($.$u);
                if (!t) return null;
                const n = `${null==t?void 0:t.firstName} ${null==t?void 0:t.lastName}`;
                return (0, y.jsxs)(s.A, {
                    sx: {
                        alignItems: "center",
                        backgroundColor: "#eee",
                        display: "flex",
                        height: 150
                    },
                    "data-test-id": "account-card",
                    children: [(0, y.jsx)(h.A, {
                        component: "div",
                        "data-test-id": "console-account-avatar",
                        sx: {
                            fontSize: "2rem",
                            fontWeight: 700,
                            lineHeight: 1.45,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRadius: "50%",
                            width: 100,
                            height: 100,
                            backgroundColor: "common.white",
                            color: "common.black",
                            ml: 4,
                            mr: 3
                        },
                        children: (0, a.It)(n)
                    }), (0, y.jsxs)(s.A, {
                        children: [(0, y.jsx)(h.A, {
                            sx: {
                                fontSize: "1.25rem",
                                fontWeight: 700,
                                lineHeight: 1.25
                            },
                            children: n.toUpperCase()
                        }), (0, y.jsx)(h.A, {
                            children: t.username
                        })]
                    })]
                })
            }
            var G = i(80824),
                W = i(30611);
            const Q = [{
                titleKey: "general.features",
                values: [{
                    labelKey: "heading.news.label",
                    featureName: "announcements"
                }, {
                    labelKey: "nav.label.apikeys",
                    featureName: "apiEnabled"
                }, {
                    labelKey: "heading.market.label",
                    featureName: "marketInsight"
                }, {
                    labelKey: "features.label.newsStories",
                    featureName: "newsStories"
                }]
            }, {
                titleKey: "features.premium.title",
                values: [{
                    labelKey: "nav.label.blockchainexplorer",
                    featureName: "blockChainExplorer"
                }, {
                    labelKey: "features.label.bootLogo",
                    featureName: "bootLogo"
                }, {
                    labelKey: "features.label.orderBook",
                    featureName: "orderBook"
                }, {
                    labelKey: "features.label.ticker.enabled",
                    featureName: "tickerEnabled"
                }, {
                    labelKey: "activity.filter.type.Trade",
                    featureName: "tradeEnabled"
                }]
            }];
            var Z = i(72190),
                q = i(10892);
            let J = function(t) {
                return t.SUCCESS = "SUCCESS", t.WARNING = "WARNING", t.ERROR = "ERROR", t
            }({});
            const ee = {
                [J.SUCCESS]: "success.dark",
                [J.WARNING]: "warning.dark",
                [J.ERROR]: "error.dark"
            };

            function te({
                isSnackbarOpened: t,
                message: n,
                onCloseSnackbar: i,
                type: s = J.SUCCESS
            }) {
                return (0, y.jsx)(q.A, {
                    ContentProps: {
                        sx: {
                            backgroundColor: ee[s],
                            color: "common.white"
                        }
                    },
                    open: t,
                    autoHideDuration: 6e3,
                    onClose: i,
                    message: n
                })
            }
            const ne = {
                announcements: !1,
                apiEnabled: !1,
                marketInsight: !1,
                newsStories: !1,
                blockChainExplorer: !1,
                bootLogo: !1,
                orderBook: !1,
                tickerEnabled: !1,
                tradeEnabled: !1
            };
            var ie = i(84313),
                se = i(89003);

            function ae({
                "data-test-id": t,
                icon: n,
                onClick: i,
                tooltip: s,
                wrapperStyles: a
            }) {
                return i ? (0, y.jsx)(se.A, {
                    "data-test-id": t,
                    title: null != s ? s : "",
                    children: (0, y.jsx)(O.A, {
                        sx: a,
                        onClick: i,
                        children: (0, y.jsx)(n, {
                            sx: {
                                color: "common.white"
                            }
                        })
                    })
                }) : null
            }

            function le({
                headerStyles: t,
                leftSideChildren: n,
                onClose: i,
                onPrimaryButtonClick: a,
                onSecondaryButtonClick: l,
                position: o = "static",
                primaryButtonText: r,
                rightSideChildren: d,
                secondaryButtonText: c,
                title: m,
                titleTypography: g = b.k_.BODY_TEXT_BOLD
            }) {
                return (0, y.jsx)(D.A, {
                    position: o,
                    sx: Object.assign({
                        width: 1,
                        height: S,
                        mb: 2,
                        backgroundColor: "grey.900"
                    }, t),
                    children: (0, y.jsxs)(M.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            "&.MuiToolbar-root": {
                                minHeight: 1,
                                px: 2
                            }
                        },
                        children: [(0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [m && (0, y.jsx)(h.A, {
                                variant: g,
                                sx: {
                                    mr: 1,
                                    color: "common.white"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(m)
                                }
                            }), n]
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [r && (0, y.jsx)(H.A, {
                                color: "primary",
                                variant: "contained",
                                onClick: a,
                                sx: {
                                    height: 36,
                                    minWidth: 88,
                                    mr: 1
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r)
                                    }
                                })
                            }), c && (0, y.jsx)(H.A, {
                                color: "secondary",
                                variant: "contained",
                                onClick: l,
                                sx: {
                                    height: 36,
                                    minWidth: 88,
                                    ml: 1
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(c)
                                    }
                                })
                            }), d, (0, y.jsx)(ae, {
                                icon: ie.A,
                                onClick: i,
                                wrapperStyles: {
                                    pr: 0
                                }
                            })]
                        })]
                    })
                })
            }
            var oe = i(45879);

            function re() {
                return (0, y.jsx)(s.A, {
                    sx: {
                        alignItems: "center",
                        display: "flex",
                        height: "100%",
                        justifyContent: "center"
                    },
                    children: (0, y.jsx)(oe.A, {
                        color: "inherit"
                    })
                })
            }

            function de() {
                const {
                    t
                } = (0, f.Bd)(), [n, i] = (0, l.useState)(!1), [s, a] = (0, l.useState)(""), [o, r] = (0, l.useState)(J.SUCCESS), d = (0, l.useCallback)(((n, s) => {
                    n && (i(!0), a(t(n)), r(s || J.SUCCESS))
                }), [t]);
                return {
                    isSnackbarOpened: n,
                    message: s,
                    onCloseSnackbar: () => {
                        i(!1)
                    },
                    onOpenSnackbar: d,
                    type: o
                }
            }

            function ce() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, m.A)(), {
                    onOpenSnackbar: i,
                    message: a,
                    isSnackbarOpened: o,
                    onCloseSnackbar: r,
                    type: d
                } = de(), {
                    featuresLoading: c,
                    formMethods: g,
                    initialLoading: x,
                    saveFeatures: p
                } = function({
                    onOpenSnackbar: t
                }) {
                    const [n, i] = (0, l.useState)(!1), [s, a] = (0, l.useState)(!1), o = (0, G.mN)({
                        defaultValues: ne
                    }), r = (0, l.useCallback)((() => Z.di.getFeatures().then((t => {
                        if (t) {
                            const {
                                announcements: n,
                                blockChainExplorer: i,
                                bootLogo: s,
                                marketInsight: a,
                                newsStories: l,
                                orderBook: r
                            } = t;
                            o.reset({
                                announcements: n,
                                apiEnabled: t["api.enabled"],
                                blockChainExplorer: i,
                                bootLogo: s,
                                marketInsight: a,
                                newsStories: l,
                                orderBook: r,
                                tickerEnabled: t["ticker.enabled"],
                                tradeEnabled: t["trade.enabled"]
                            })
                        }
                    }))), [o]), d = (0, l.useCallback)((({
                        apiEnabled: n,
                        tickerEnabled: i,
                        tradeEnabled: s,
                        announcements: l,
                        blockChainExplorer: o,
                        bootLogo: d,
                        marketInsight: c,
                        newsStories: u,
                        orderBook: m
                    }) => {
                        a(!0), Z.di.putFeatures({
                            "api.enabled": n,
                            "ticker.enabled": i,
                            "trade.enabled": s,
                            announcements: l,
                            blockChainExplorer: o,
                            bootLogo: d,
                            marketInsight: c,
                            newsStories: u,
                            orderBook: m
                        }).then((() => r())).then((() => {
                            t("save.success")
                        })).catch((n => {
                            460 === (null == n ? void 0 : n.status) && t("features.save.failed", J.ERROR)
                        })).finally((() => a(!1)))
                    }), [r, t]);
                    return (0, l.useEffect)((() => {
                        i(!0), r().finally((() => i(!1)))
                    }), [r]), {
                        featuresLoading: s,
                        formMethods: o,
                        initialLoading: n,
                        saveFeatures: d
                    }
                }({
                    onOpenSnackbar: i
                });
                if (x) return (0, y.jsx)(re, {});
                const {
                    formState: b
                } = g;
                return (0, y.jsxs)(G.Op, Object.assign({}, g, {
                    children: [(0, y.jsx)(W.lV, {
                        "data-test-id": "features-form",
                        header: (0, y.jsx)(le, {
                            headerStyles: {
                                height: k,
                                m: 0
                            },
                            rightSideChildren: (0, y.jsx)(W.LT, {
                                primaryButtonStyles: {
                                    width: 79,
                                    height: 32
                                },
                                primaryButtonDataTestId: "features-form-save-button",
                                primaryButtonTextKey: "save",
                                primaryButtonDisabled: !b.isDirty,
                                primaryButtonLoading: c
                            }),
                            title: t("nav.features")
                        }),
                        bodyWrapperStyles: {
                            display: "flex",
                            flexDirection: "column",
                            p: 0,
                            px: 4,
                            gap: 3
                        },
                        onSubmit: p,
                        children: Q.map((({
                            titleKey: i,
                            values: a
                        }, l) => (0, y.jsxs)(s.A, {
                            "data-test-id": `features-form-block-${l}`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                maxWidth: 375
                            },
                            children: [(0, y.jsx)(h.A, {
                                variant: "h3",
                                sx: {
                                    my: 3
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(t(i))
                                }
                            }), a.map((({
                                featureName: i,
                                labelKey: s
                            }) => (0, y.jsx)(W.$, {
                                "data-test-id": `features-form-switch-${i}`,
                                label: t(s),
                                labelPlacement: "start",
                                labelSx: {
                                    m: 0,
                                    justifyContent: "space-between",
                                    "& span:last-child": Object.assign({}, n.typography.BODY_TEXT_DEFAULT)
                                },
                                name: i
                            }, i)))]
                        }, `features-form-block-${l}`)))
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: o,
                        message: a,
                        onCloseSnackbar: r,
                        type: d
                    })]
                }))
            }
            const ue = [{
                    imageSrc: "/imageskey/Sitelogo",
                    title: "Sitelogo",
                    subtitle: "sitelogo"
                }, {
                    imageSrc: "/imageskey/Slide-1",
                    title: "Slide-1",
                    subtitle: "slide-1"
                }, {
                    imageSrc: "/imageskey/Slide-2",
                    title: "Slide-2",
                    subtitle: "slide-2"
                }, {
                    imageSrc: "/imageskey/Slide-3",
                    title: "Slide-3",
                    subtitle: "slide-3"
                }, {
                    imageSrc: "/imageskey/Registration-page-bg",
                    title: "Registration-page-bg",
                    subtitle: "registration-page-bg"
                }, {
                    imageSrc: "/imageskey/Email-logo",
                    title: "Email-logo",
                    subtitle: "email-logo"
                }, {
                    imageSrc: "/imageskey/Favicon",
                    title: "Favicon",
                    subtitle: "favicon"
                }],
                me = ["slide-1", "slide-2", "slide-3"],
                he = [{
                    caption: "sitelogo",
                    sizes: [150, 58]
                }, {
                    caption: "slide-1",
                    sizes: [1440, 600]
                }, {
                    caption: "slide-2",
                    sizes: [1440, 600]
                }, {
                    caption: "slide-3",
                    sizes: [1440, 600]
                }, {
                    caption: "email-logo",
                    sizes: [480, 176]
                }, {
                    caption: "favicon",
                    sizes: [64, 64]
                }, {
                    caption: "bootLogo",
                    sizes: [520, 246]
                }];
            var ge = i(55547);
            const xe = (0, l.createContext)(null);
            var pe = i(26739),
                be = i(80736);

            function fe({
                loading: t,
                onCancel: n,
                onSave: i
            }) {
                const a = (0, m.A)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex"
                    },
                    children: [(0, y.jsx)(O.A, {
                        sx: Object.assign({}, a.mixins.consoleActionButton, {
                            backgroundColor: "grey.900",
                            "&:hover": {
                                backgroundColor: "grey.700"
                            },
                            mr: 1
                        }),
                        disabled: t,
                        onClick: n,
                        children: (0, y.jsx)(ie.A, {})
                    }), (0, y.jsx)(be.A, {
                        sx: Object.assign({}, a.mixins.consoleActionButton, {
                            backgroundColor: "warning.dark",
                            "&:hover": {
                                backgroundColor: "warning.main"
                            }
                        }),
                        loading: t,
                        onClick: i,
                        children: (0, y.jsx)(pe.A, {})
                    })]
                })
            }

            function ye({
                imageKey: t,
                onImagesUpdate: n,
                selectedFile: i,
                setSelectedFile: a
            }) {
                const {
                    t: o
                } = (0, f.Bd)(), {
                    inputRef: r,
                    isDirty: d,
                    maxSizeExceeded: c,
                    onCancel: m,
                    onChange: g,
                    onSave: x,
                    onUploadClick: p,
                    saveInProgress: b
                } = function({
                    imageKey: t,
                    onImagesUpdate: n,
                    selectedFile: i,
                    setSelectedFile: s
                }) {
                    const {
                        t: a
                    } = (0, f.Bd)(), {
                        onOpenSnackbar: o
                    } = (0, Y.JS)(xe), r = (0, l.useRef)(null), [d, c] = (0, l.useState)(!1), [m, h] = (0, l.useState)(!1), [g, x] = (0, l.useState)(!1), p = (0, l.useCallback)((t => {
                        var n;
                        const i = null == (n = t.target.files) ? void 0 : n[0];
                        if (i)
                            if (i.size > _) c(!0);
                            else {
                                x(!0);
                                const t = u.NN.validateBlob(i);
                                t && s(Object.assign(i, {
                                    preview: t
                                }))
                            }
                    }), [s]), b = (0, l.useCallback)((() => {
                        h(!0), i && Z.di.uploadSingleImage({
                            imageKey: t,
                            file: i
                        }).then(n).then((() => {
                            o(a(`images.name.${t}`) + ` ${a("images.upload.success")}`), x(!1)
                        })).catch((t => {
                            console.error("Error on submitImageUpload: ", t)
                        })).finally((() => h(!1)))
                    }), [i, t, n, o, a]), y = (0, l.useCallback)((() => {
                        var t;
                        null == r || null == (t = r.current) || t.click()
                    }), []), A = (0, l.useCallback)((async () => {
                        s(null), x(!1)
                    }), [s]);
                    return {
                        inputRef: r,
                        isDirty: g,
                        maxSizeExceeded: d,
                        onCancel: A,
                        onChange: p,
                        onSave: b,
                        onUploadClick: y,
                        saveInProgress: m
                    }
                }({
                    imageKey: t,
                    onImagesUpdate: n,
                    selectedFile: i,
                    setSelectedFile: a
                });
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between"
                        },
                        children: [(0, y.jsx)(ge.A, {
                            disabled: !0,
                            error: c,
                            label: o("images.edit.keylabel"),
                            size: "small",
                            sx: {
                                width: 260
                            },
                            value: t,
                            variant: "standard",
                            helperText: c && o("assets.settings.file.error.maxSize")
                        }), d && (0, y.jsx)(fe, {
                            loading: b,
                            onCancel: m,
                            onSave: x
                        })]
                    }), (0, y.jsx)(H.A, {
                        "data-test-id": "upload-new-image",
                        onClick: p,
                        sx: {
                            width: 200,
                            minHeight: 32,
                            mt: 2
                        },
                        variant: "contained",
                        children: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(o("upload.new.image"))
                            }
                        })
                    }), (0, y.jsx)("input", {
                        type: "file",
                        accept: "image/*",
                        ref: r,
                        onChange: g,
                        style: {
                            display: "none"
                        }
                    })]
                })
            }
            var Ae = i(7631);

            function je({
                path: t
            }) {
                const {
                    t: n
                } = (0, f.Bd)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center"
                    },
                    children: [(0, y.jsx)(Ae.A, {
                        sx: {
                            fontSize: b.Ev.HUGE
                        }
                    }), (0, y.jsx)(h.A, {
                        sx: {
                            color: "warning.dark",
                            textAlign: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(n("images.absent") + `: ${t}`)
                        }
                    })]
                })
            }

            function Se({
                onImagesUpdate: t,
                selectedImage: n
            }) {
                var i;
                const {
                    t: a
                } = (0, f.Bd)(), {
                    selectedFile: o,
                    setSelectedFile: r,
                    imageWidth: d,
                    image: c
                } = function({
                    selectedImage: t
                }) {
                    const [n, i] = (0, l.useState)(null), [s, a] = (0, l.useState)(0), o = (0, l.useRef)(null);
                    return (0, l.useEffect)((() => {
                        var t, n;
                        a(null != (t = null == o || null == (n = o.current) ? void 0 : n.naturalWidth) ? t : 0)
                    }), [t]), {
                        image: o,
                        imageWidth: s,
                        selectedFile: n,
                        setSelectedFile: i
                    }
                }({
                    selectedImage: n
                }), {
                    width: m,
                    key: g,
                    value: x
                } = n, p = he.find((t => t.caption === g));
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        m: 2
                    },
                    children: [(0, y.jsx)(h.A, {
                        variant: "h3",
                        sx: {
                            mb: 3
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a("contacts.button.edit"))
                        }
                    }), (0, y.jsx)(ye, {
                        imageKey: g,
                        onImagesUpdate: t,
                        selectedFile: o,
                        setSelectedFile: r
                    }), p && (0, y.jsx)(h.A, {
                        sx: {
                            my: 2
                        },
                        variant: b.k_.SMALL_SUBTEXT,
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(`${a("images.editor.recommended.size.text")}: ${p.sizes[0]}px ${a("image.width")}, ${p.sizes[1]}px ${a("image.height")}`)
                        }
                    }), me.includes(g) && (0, y.jsx)(h.A, {
                        sx: {
                            color: "warning.dark"
                        },
                        variant: b.k_.SMALL_SUBTEXT,
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a("image.recommended.size.caption"))
                        }
                    }), (0, y.jsx)(h.A, {
                        sx: {
                            my: 2,
                            color: "grey.900"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a("console.images.preview"))
                        }
                    }), (0, y.jsx)(s.A, {
                        sx: {
                            backgroundColor: "grey.200",
                            display: "flex",
                            height: 1,
                            justifyContent: "center",
                            p: 2
                        },
                        "data-test-id": "preview",
                        children: (0, y.jsx)(P.A, {
                            ref: c,
                            component: "img",
                            sx: {
                                display: "block",
                                maxWidth: d || m,
                                width: 1,
                                height: 1,
                                objectFit: "contain"
                            },
                            onError: () => (0, y.jsx)(je, {
                                path: x
                            }),
                            src: null != (i = null == o ? void 0 : o.preview) ? i : n.value,
                            alt: g
                        })
                    })]
                })
            }
            var ke = i(37135),
                _e = i(23989),
                ve = i(66765),
                Ce = i(72671);

            function Ie({
                imagePath: t,
                sx: n
            }) {
                const [i, s] = (0, l.useState)(t);
                return (0, l.useEffect)((() => {
                    s(t)
                }), [t]), (0, y.jsx)(P.A, {
                    component: "img",
                    onError: () => s("/images/broken.svg"),
                    src: i,
                    sx: n
                })
            }
            var Te = i(40985),
                Le = i(8404),
                Ne = i(95697);

            function we({
                "data-test-id": t,
                actions: n,
                children: i,
                header: s,
                isOpen: a,
                onClose: l,
                popUpStyles: o,
                popUpWrapperStyles: r
            }) {
                const d = (0, m.A)();
                return (0, y.jsxs)(Te.A, {
                    open: a,
                    onClose: l,
                    sx: r,
                    children: [s, (0, y.jsx)(Le.A, {
                        "data-test-id": t,
                        sx: Object.assign({
                            boxSizing: "border-box",
                            p: d.spacing(0, 3, 3, 3)
                        }, o),
                        children: i
                    }), n && (0, y.jsx)(Ne.A, {
                        children: n
                    })]
                })
            }

            function Ee({
                title: t = "button.delete.label",
                bodyKey: n,
                onClose: i,
                onDelete: s
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), [o, r] = (0, l.useState)(!1), d = (0, l.useCallback)((() => {
                    r(!0), s().finally((() => {
                        r(!1), i()
                    }))
                }), [i, s]);
                return (0, y.jsx)(we, {
                    actions: (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(H.A, {
                            disabled: o,
                            onClick: i,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(a("button.cancel.label"))
                                }
                            })
                        }), (0, y.jsx)(be.A, {
                            loading: o,
                            onClick: d,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(a("button.ok.label"))
                                }
                            })
                        })]
                    }),
                    header: (0, y.jsx)(le, {
                        title: a(t),
                        onClose: i
                    }),
                    isOpen: !0,
                    onClose: i,
                    popUpStyles: {
                        p: 2,
                        width: 360
                    },
                    children: (0, y.jsx)(h.A, {
                        variant: b.k_.BODY_TEXT_DEFAULT,
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a(n))
                        }
                    })
                })
            }

            function De({
                itemKey: t,
                onDelete: n,
                onItemSelect: i,
                publicId: s,
                selected: a,
                value: o
            }) {
                const {
                    t: r
                } = (0, f.Bd)(), [d, c] = (0, l.useState)(!1), m = (0, l.useCallback)((() => c(!1)), []), p = (0, l.useCallback)((() => c(!0)), []);
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsxs)(g.Ay, {
                        button: !0,
                        onClick: i,
                        selected: a,
                        secondaryAction: s && (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r("delete"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                "data-test-id": "revert-button",
                                "aria-label": "delete-image",
                                onClick: t => {
                                    t.stopPropagation(), p()
                                },
                                size: "small",
                                children: (0, y.jsx)(Ce.A, {
                                    fontSize: "small"
                                })
                            })
                        }),
                        sx: {
                            height: 56
                        },
                        children: [(0, y.jsx)(ve.A, {
                            children: (0, y.jsx)(Ie, {
                                imagePath: o,
                                sx: {
                                    width: 36,
                                    height: 36,
                                    borderRadius: "4px",
                                    objectFit: "contain",
                                    backgroundColor: "common.white"
                                }
                            })
                        }), (0, y.jsx)(x.A, {
                            primary: (0, y.jsx)(h.A, {
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r(`images.name.${t}`))
                                }
                            })
                        })]
                    }), d && (0, y.jsx)(Ee, {
                        bodyKey: "image.delete.confirm",
                        onClose: m,
                        onDelete: n
                    })]
                })
            }

            function Me({
                images: t,
                onDelete: n,
                selectedImageId: i,
                setSelectedImageId: a,
                onOpenInfoModal: l
            }) {
                const {
                    t: o
                } = (0, f.Bd)(), r = (0, m.A)(), d = (0, E.A)(r.breakpoints.down("md"));
                return (0, y.jsxs)(s.A, {
                    sx: {
                        width: d ? 1 : 320,
                        minWidth: 320,
                        backgroundColor: "grey.50"
                    },
                    children: [(0, y.jsx)(le, {
                        "data-test-id": "site-option",
                        title: `${o("images.list.title")} ${o("for")}`,
                        titleTypography: b.k_.BODY_TEXT_DEFAULT,
                        rightSideChildren: (0, y.jsx)(ae, {
                            icon: _e.A,
                            onClick: l
                        }),
                        headerStyles: {
                            height: k,
                            mb: 0
                        }
                    }), (0, y.jsx)(ke.A, {
                        "data-test-id": "image-options",
                        children: null == t ? void 0 : t.map((({
                            key: t,
                            public_id: s,
                            value: l,
                            id: o
                        }) => (0, y.jsx)(De, {
                            itemKey: t,
                            onDelete: () => n(t),
                            onItemSelect: () => a(o),
                            publicId: s,
                            selected: i === o,
                            value: l
                        }, t + o)))
                    })]
                })
            }
            var Oe = i(4289);

            function He({
                isInfoModalOpened: t,
                onCloseInfoModal: n,
                infoItems: i,
                title: s,
                additionalTitle: a,
                colorInfoItems: l
            }) {
                const {
                    t: o
                } = (0, f.Bd)(), r = (0, m.A)(), d = (0, E.A)(r.breakpoints.down("sm"));
                return t ? (0, y.jsxs)(Te.A, {
                    fullScreen: d,
                    open: t,
                    onClose: n,
                    sx: {
                        "& .MuiDialog-container .MuiPaper-root": {
                            m: 0,
                            width: d ? 1 : 380
                        }
                    },
                    children: [(0, y.jsx)(le, {
                        title: o("info"),
                        onClose: n
                    }), (0, y.jsx)(Le.A, {
                        "data-test-id": "info-modal",
                        sx: {
                            boxSizing: "border-box",
                            p: 3
                        },
                        children: (0, y.jsxs)(ke.A, {
                            sx: {
                                p: 0
                            },
                            children: [s && (0, y.jsx)(h.A, {
                                component: "p",
                                sx: {
                                    mb: 2,
                                    wordBreak: "normal"
                                },
                                variant: b.k_.BODY_TEXT_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o(s))
                                }
                            }), i && i.map((({
                                title: t,
                                subtitle: n,
                                imageSrc: i,
                                icon: s
                            }) => (0, y.jsxs)(g.Ay, {
                                sx: {
                                    display: "flex",
                                    p: 0,
                                    mb: 2,
                                    gap: 3
                                },
                                children: [i && (0, y.jsx)(ve.A, {
                                    children: (0, y.jsx)(Ie, {
                                        imagePath: i,
                                        sx: {
                                            border: "1px solid",
                                            borderColor: "grey.100",
                                            borderRadius: 1,
                                            height: 36,
                                            objectFit: "scale-down",
                                            width: 36
                                        }
                                    })
                                }), s && (0, y.jsx)(s, {
                                    fontSize: "small"
                                }), (0, y.jsx)(x.A, {
                                    primary: (0, y.jsx)(h.A, {
                                        component: "p",
                                        variant: b.k_.BODY_TEXT_BOLD,
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(o(null != t ? t : ""))
                                        }
                                    }),
                                    secondary: (0, y.jsx)(h.A, {
                                        component: "p",
                                        variant: b.k_.BODY_TEXT_DEFAULT,
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(o(null != n ? n : ""))
                                        }
                                    })
                                })]
                            }, n))), a && (0, y.jsx)(h.A, {
                                component: "p",
                                sx: {
                                    m: r.spacing(3, 0, 2, 0)
                                },
                                variant: b.k_.BODY_TEXT_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o(a))
                                }
                            }), l && l.map((({
                                subtitle: t,
                                color: n
                            }) => (0, y.jsxs)(g.Ay, {
                                sx: {
                                    display: "flex",
                                    p: 0,
                                    mb: 2,
                                    gap: 3
                                },
                                children: [(0, y.jsx)(Oe.A, {
                                    sx: {
                                        color: n,
                                        stroke: "transparent" === n ? r.palette.grey[500] : "unset"
                                    },
                                    fontSize: "small"
                                }), (0, y.jsx)(x.A, {
                                    secondary: (0, y.jsx)(h.A, {
                                        variant: b.k_.BODY_TEXT_DEFAULT,
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(o(t))
                                        }
                                    })
                                })]
                            }, t)))]
                        })
                    })]
                }) : null
            }

            function Pe() {
                const [t, n] = (0, l.useState)(!1);
                return {
                    isInfoModalOpened: t,
                    onCloseInfoModal: () => n(!1),
                    onOpenInfoModal: () => n(!0)
                }
            }

            function Be() {
                const t = (0, m.A)(),
                    n = (0, E.A)(t.breakpoints.down("md")),
                    {
                        t: i
                    } = (0, f.Bd)(),
                    {
                        message: a,
                        onCloseSnackbar: o,
                        onOpenSnackbar: r,
                        isSnackbarOpened: d
                    } = de(),
                    {
                        images: c,
                        isLoading: g,
                        onDelete: x,
                        selectedImage: p,
                        selectedImageId: b,
                        setSelectedImageId: A,
                        updateImages: j
                    } = function({
                        onOpenSnackbar: t
                    }) {
                        const [n, i] = (0, l.useState)(null), [s, a] = (0, l.useState)(0), [o, r] = (0, l.useState)(!1), d = (0, l.useCallback)((() => Z.di.getImages().then((t => {
                            t && i(t)
                        })).catch((t => {
                            console.error("Error on CMSConsoleApi.getImages: ", t)
                        }))), []), c = (0, l.useCallback)((n => Z.di.rollbackImageToDefault(n).then(d).then((() => {
                            t("image-deleted")
                        })).catch((t => {
                            console.error("Error on CMSConsoleApi.rollbackImageToDefault: ", t)
                        }))), [t, d]);
                        (0, l.useEffect)((() => {
                            r(!0), d().finally((() => r(!1)))
                        }), [d]), (0, l.useEffect)((() => {
                            var t;
                            const i = null == n || null == (t = n[0]) ? void 0 : t.id;
                            !s && i && a(i)
                        }), [n, s]);
                        const u = (0, l.useMemo)((() => null == n ? void 0 : n.find((t => t.id === s))), [n, s]);
                        return {
                            images: n,
                            isLoading: o,
                            onDelete: c,
                            selectedImage: u,
                            selectedImageId: s,
                            setSelectedImageId: a,
                            updateImages: d
                        }
                    }({
                        onOpenSnackbar: r
                    }),
                    {
                        isInfoModalOpened: S,
                        onCloseInfoModal: k,
                        onOpenInfoModal: _
                    } = Pe();
                return g ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        height: 1
                    },
                    children: [(0, y.jsx)(xe.Provider, {
                        value: {
                            onOpenSnackbar: r
                        },
                        children: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: n ? "column" : "row",
                                flexGrow: 1,
                                overflowY: "auto"
                            },
                            children: [(0, y.jsx)(Me, {
                                images: c,
                                onDelete: x,
                                selectedImageId: b,
                                setSelectedImageId: A,
                                onOpenInfoModal: _
                            }), p ? (0, y.jsx)(Se, {
                                selectedImage: p,
                                onImagesUpdate: j
                            }) : (0, y.jsx)(h.A, {
                                sx: {
                                    alignItems: "center",
                                    display: "flex",
                                    height: 1,
                                    width: 1,
                                    justifyContent: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(i("nothing.selected.title"))
                                }
                            })]
                        })
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: S,
                        onCloseInfoModal: k,
                        infoItems: ue
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: d,
                        message: a,
                        onCloseSnackbar: o
                    })]
                })
            }
            var ze = i(74558);

            function Fe({
                defaultValues: t,
                linkKey: n,
                onBack: i,
                onPublish: a,
                onSave: o
            }) {
                const {
                    t: r
                } = (0, f.Bd)(), d = (0, m.A)(), c = (0, E.A)(d.breakpoints.down("sm")), {
                    isDirty: g,
                    methods: x,
                    onCancel: p,
                    onSubmit: b,
                    onSaveAsDraft: A
                } = function({
                    defaultValues: t,
                    onPublish: n,
                    onSave: i,
                    linkKey: s
                }) {
                    const a = (0, G.mN)({
                            defaultValues: t
                        }),
                        {
                            control: o,
                            getValues: r,
                            reset: d
                        } = a,
                        {
                            isDirty: c
                        } = (0, G.lN)({
                            control: o
                        });
                    return {
                        isDirty: c,
                        methods: a,
                        onCancel: (0, l.useCallback)((() => {
                            d(t)
                        }), [t, d]),
                        onSaveAsDraft: (0, l.useCallback)((() => i(s, r(), d)), [i, r, s, d]),
                        onSubmit: (0, l.useCallback)((t => {
                            n(s, t, d)
                        }), [n, s, d])
                    }
                }({
                    defaultValues: t,
                    onPublish: a,
                    onSave: o,
                    linkKey: n
                });
                return (0, y.jsx)(G.Op, Object.assign({}, x, {
                    children: (0, y.jsxs)(W.lV, {
                        header: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                justifyContent: c ? "space-between" : "flex-end",
                                m: d.spacing(2, 2, 0, 2)
                            },
                            children: [c && (0, y.jsx)(O.A, {
                                onClick: i,
                                children: (0, y.jsx)(ze.A, {
                                    sx: {
                                        color: "common.black"
                                    }
                                })
                            }), (0, y.jsx)(W.LT, {
                                wrapperStyles: {
                                    boxSizing: "border-box",
                                    justifyContent: "flex-end",
                                    p: 0,
                                    m: 0,
                                    gap: 1.5
                                },
                                primaryButtonStyles: {
                                    width: "fit-content"
                                },
                                secondaryButtonStyles: {
                                    width: "fit-content"
                                },
                                primaryButtonTextKey: "publish",
                                primaryButtonDataTestId: "sections-content-save",
                                secondaryButtonTextKey: "save-as-draft",
                                secondaryButtonDisabled: !g,
                                onSecondaryButtonClick: A,
                                secondaryButtonDataTestId: "sections-content-save-as-draft",
                                children: g && (0, y.jsx)(H.A, {
                                    "data-test-id": "sections-content-cancel",
                                    onClick: p,
                                    children: (0, y.jsx)(h.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(r("cancel"))
                                        }
                                    })
                                })
                            })]
                        }),
                        onSubmit: b,
                        bodyWrapperStyles: {
                            m: 2,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start"
                        },
                        children: [(0, y.jsx)(W.ZQ, {
                            "data-test-id": "external-page-title",
                            id: "external-page-title",
                            inputStyles: {
                                width: c ? 1 : 415,
                                pb: 2
                            },
                            labelStyle: {
                                m: 0
                            },
                            name: "title",
                            textFieldLabel: r("title"),
                            variant: "standard"
                        }), (0, y.jsx)(W.ZQ, {
                            "data-test-id": "external-page-url",
                            helperText: r("page.website.hint"),
                            id: "external-page-url",
                            inputStyles: {
                                width: c ? 1 : 415
                            },
                            labelStyle: {
                                m: 0
                            },
                            name: "url",
                            textFieldLabel: r("page.website.link"),
                            variant: "standard"
                        }), (0, y.jsx)(W.$, {
                            "data-test-id": "external-page-token-toggle",
                            label: r("page.need_auth_token"),
                            labelPlacement: "start",
                            labelSx: {
                                m: 0,
                                justifyContent: "space-between",
                                width: 415
                            },
                            name: "need_auth_token"
                        }), (0, y.jsx)(W.$, {
                            "data-test-id": "external-page-kyc-toggle",
                            label: r("page.is_kyc"),
                            labelPlacement: "start",
                            labelSx: {
                                m: 0,
                                justifyContent: "space-between",
                                width: 415
                            },
                            name: "is_kyc"
                        }), (0, y.jsx)(W.$, {
                            "data-test-id": "external-page-menu-toggle",
                            label: r("page.need_show_in_header_menu"),
                            labelPlacement: "start",
                            labelSx: {
                                m: 0,
                                justifyContent: "space-between",
                                width: 415
                            },
                            name: "need_show_in_header_menu"
                        }), "kyc_terms_conditions" in t && (0, y.jsx)(W.$, {
                            "data-test-id": "external-page-terms-toggle",
                            label: r("page.kyc_terms_conditions"),
                            labelPlacement: "start",
                            labelSx: {
                                m: 0,
                                justifyContent: "space-between",
                                width: 415
                            },
                            name: "kyc_terms_conditions"
                        })]
                    })
                }))
            }
            var Re = i(41743),
                Ue = i(18619),
                $e = i(32997);

            function Ye({
                "data-test-id": t,
                buttonStyles: n,
                defaultSelectedId: i,
                disabled: s,
                icon: a,
                label: o,
                onItemClick: r,
                options: d,
                tooltip: c = ""
            }) {
                const {
                    t: m
                } = (0, f.Bd)(), {
                    buttonRef: g,
                    isOpen: x,
                    onOpen: p,
                    onClose: A,
                    onClick: j,
                    selectedId: S
                } = function({
                    defaultSelectedId: t,
                    onItemClick: n
                }) {
                    const i = (0, l.useRef)(null),
                        [s, a] = (0, l.useState)(!1),
                        [o, r] = (0, l.useState)(t),
                        d = (0, l.useCallback)((() => a(!0)), []),
                        c = (0, l.useCallback)((() => a(!1)), []);
                    return {
                        buttonRef: i,
                        isOpen: s,
                        onClick: (0, l.useCallback)((t => {
                            r(t), n(t), c()
                        }), [c, n]),
                        onClose: c,
                        onOpen: d,
                        selectedId: o
                    }
                }({
                    defaultSelectedId: i,
                    onItemClick: r
                });
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(c)
                            }
                        }),
                        children: (0, y.jsx)("span", {
                            children: (0, y.jsxs)(H.A, {
                                "data-test-id": t,
                                disabled: s,
                                id: t,
                                onClick: p,
                                ref: g,
                                variant: "text",
                                sx: n,
                                children: [o && (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }), (0, y.jsx)(a, {
                                    sx: {
                                        ml: o ? 1 : 0
                                    }
                                })]
                            })
                        })
                    }), 0 !== d.length && (0, y.jsx)(B.A, {
                        anchorEl: g.current,
                        onClose: A,
                        open: x,
                        MenuListProps: {
                            "aria-labelledby": t
                        },
                        children: d.map((({
                            id: t,
                            nameKey: n
                        }) => (0, y.jsx)(z.A, {
                            selected: t === S,
                            onClick: () => j(t),
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(m(n))
                                }
                            })
                        }, t)))
                    })]
                })
            }
            var Ke = i(1937),
                Ve = i(33168),
                Xe = i(95173),
                Ge = i(1452);
            let We = function(t) {
                    return t.TITLE = "title", t.CREATED_AT = "created_at", t.UPDATED_AT = "updated_at", t
                }({}),
                Qe = function(t) {
                    return t.PUBLISHED = "published", t.UNPUBLISHED = "unpublished", t.OUTDATED = "outdated", t
                }({});
            const Ze = [{
                    id: We.TITLE,
                    nameKey: "title"
                }, {
                    id: We.CREATED_AT,
                    nameKey: "date.created"
                }, {
                    id: We.UPDATED_AT,
                    nameKey: "date.last.modified"
                }],
                qe = [{
                    id: Qe.PUBLISHED,
                    nameKey: "published"
                }, {
                    id: Qe.UNPUBLISHED,
                    nameKey: "unpublished"
                }, {
                    id: Qe.OUTDATED,
                    nameKey: "outdated"
                }],
                Je = [{
                    icon: Xe.A,
                    subtitle: "quick.publish.button"
                }, {
                    icon: Ge.A,
                    subtitle: "non.visible.in.production.site"
                }, {
                    icon: Ke.A,
                    subtitle: "edit.content"
                }, {
                    icon: Ve.A,
                    subtitle: "published"
                }],
                et = [{
                    subtitle: "published",
                    color: "success.main"
                }, {
                    subtitle: "unpublished",
                    color: "error.main"
                }, {
                    subtitle: "published.to.draft",
                    color: "warning.main"
                }];

            function tt({
                disabled: t,
                onSort: n,
                onFilter: i
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), l = (0, m.A)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        p: l.spacing(1, 2),
                        display: "flex",
                        justifyContent: "space-between"
                    },
                    children: [(0, y.jsx)(Ye, {
                        "data-test-id": "sort-button",
                        disabled: t,
                        icon: $e.A,
                        label: a("sort"),
                        tooltip: a("sort"),
                        onItemClick: n,
                        defaultSelectedId: Ze[0].id,
                        options: Ze
                    }), (0, y.jsx)(Ye, {
                        "data-test-id": "filter-button",
                        disabled: t,
                        icon: Ue.A,
                        label: a("filter"),
                        tooltip: a("filter"),
                        onItemClick: i,
                        options: qe
                    })]
                })
            }
            var nt = i(85397),
                it = i(31723),
                st = i(35053),
                at = i(70087),
                lt = i(49934);

            function ot({
                onClick: t,
                onPublish: n,
                onUnPublish: i,
                published: s,
                selected: a,
                title: o,
                updatedAt: r,
                uptodate: d
            }) {
                const {
                    t: c
                } = (0, f.Bd)(), m = (0, l.useMemo)((() => (0, nt.A)(new Date(r), v)), [r]);
                return (0, y.jsx)(g.Ay, {
                    sx: {
                        cursor: "pointer",
                        height: 52,
                        "& div:nth-of-type(2)": {
                            right: 4
                        }
                    },
                    disablePadding: !0,
                    secondaryAction: (0, y.jsxs)(it.A, {
                        direction: "row",
                        spacing: .5,
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c(s ? "unpublish" : "publish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: s ? i : n,
                                "aria-label": "publish",
                                size: "small",
                                children: (0, y.jsx)(st.A, {
                                    fontSize: "small",
                                    component: s ? Ge.A : Xe.A
                                })
                            })
                        }), s && !d && (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c("republish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: n,
                                "aria-label": "republish",
                                size: "small",
                                children: (0, y.jsx)(lt.A, {
                                    fontSize: "small"
                                })
                            })
                        }), (0, y.jsx)(O.A, {
                            disableRipple: !0,
                            disableFocusRipple: !0,
                            "aria-label": "info",
                            size: "small",
                            color: s ? d ? "success" : "warning" : "error",
                            children: (0, y.jsx)(Oe.A, {
                                fontSize: "small"
                            })
                        })]
                    }),
                    children: (0, y.jsxs)(at.A, {
                        sx: {
                            "&:hover": {
                                backgroundColor: "grey.300"
                            },
                            "&:focus": {
                                backgroundColor: "grey.100"
                            },
                            pl: 1
                        },
                        selected: a,
                        onClick: t,
                        children: [(0, y.jsx)(st.A, {
                            sx: {
                                visibility: s ? "initial" : "hidden"
                            },
                            component: a ? Ke.A : Ve.A,
                            color: "disabled"
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o)
                                }
                            }),
                            children: (0, y.jsx)(x.A, {
                                sx: {
                                    "& *": {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        width: 165,
                                        whiteSpace: "nowrap",
                                        m: 0,
                                        pl: 1
                                    }
                                },
                                primary: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                secondary: null != m ? m : null
                            })
                        })]
                    })
                })
            }

            function rt({
                filterType: t,
                isLoading: n = !1,
                items: i,
                language: a,
                languages: l,
                onFilter: o,
                onLanguageChange: r,
                onOpenInfoModal: d,
                onPublish: c,
                onSelectItem: g,
                onSort: x,
                onUnPublish: p,
                selectedLink: A
            }) {
                const j = (0, m.A)(),
                    S = (0, E.A)(j.breakpoints.down("sm")),
                    {
                        t: k
                    } = (0, f.Bd)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        backgroundColor: "grey.50",
                        display: "flex",
                        flexDirection: "column",
                        flexShrink: 0,
                        width: S ? 1 : 320,
                        height: 1
                    },
                    children: [(0, y.jsx)(le, {
                        headerStyles: {
                            mb: 0
                        },
                        rightSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(Ye, {
                                "data-test-id": "sections-languages-button",
                                defaultSelectedId: a,
                                buttonStyles: {
                                    color: "common.white",
                                    minWidth: 0,
                                    p: 1,
                                    width: "fit-content"
                                },
                                icon: Re.A,
                                tooltip: k("languages"),
                                onItemClick: r,
                                options: l
                            }), (0, y.jsx)(ae, {
                                icon: _e.A,
                                onClick: d
                            })]
                        }),
                        title: k("pages.list.title")
                    }), (0, y.jsx)(tt, {
                        disabled: n,
                        onSort: x,
                        onFilter: o
                    }), n ? (0, y.jsx)(re, {}) : (0, y.jsx)(ke.A, {
                        dense: !0,
                        sx: {
                            overflowY: "auto",
                            p: 0
                        },
                        children: null != i && i.length ? i.map((({
                            title: t,
                            key: n,
                            published: i,
                            updated_at: s,
                            uptodate: a
                        }) => (0, y.jsx)(ot, {
                            updatedAt: s,
                            onClick: () => g(n),
                            onPublish: () => c(n),
                            onUnPublish: () => p(n),
                            published: i,
                            selected: A === n,
                            title: t,
                            uptodate: a
                        }, n))) : (0, y.jsx)(h.A, {
                            component: "div",
                            variant: b.k_.SUBTEXT,
                            sx: {
                                textAlign: "center",
                                p: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(k(t ? "no-pages-in-filter" : "no-pages-yet"))
                            }
                        })
                    })]
                })
            }

            function dt({
                enabledLanguages: t,
                onOpenSnackbar: n,
                siteDefaultLanguage: i,
                siteEnum: s
            }) {
                const [a, o] = (0, l.useState)(null), [r, c] = (0, l.useState)(null != i ? i : "en_US"), [u, m] = (0, l.useState)(!1), [h, g] = (0, l.useState)(!1), [x, p] = (0, l.useState)(!1), [b, f] = (0, l.useState)(null), [y, A] = (0, l.useState)(null), j = (0, l.useCallback)((t => Z.di.getExternalLinks(t).then((t => {
                    const n = null != t ? t : [];
                    return o(n), n
                }))), []), S = (0, l.useCallback)((t => {
                    c(t)
                }), []), k = (0, l.useCallback)(((t, n) => Z.di.getExternalLinkContent(t, n).then((t => {
                    if (t) {
                        const {
                            is_kyc: n,
                            kyc_terms_conditions: i,
                            need_auth_token: a,
                            need_show_in_header_menu: l,
                            title: o,
                            url: r
                        } = t;
                        A(Object.assign({
                            need_show_in_header_menu: l,
                            need_auth_token: a,
                            title: o,
                            is_kyc: n,
                            url: r
                        }, s === d.Ob._OSLLC_COM && {
                            kyc_terms_conditions: i
                        }))
                    }
                }))), [s]), _ = (0, l.useCallback)(((t, i, s) => {
                    p(!0), Z.di.saveExternalLink(i, t, r).then((() => j(r))).then((() => {
                        A(i), s(i), n("success.saved.page.as.draft")
                    })).catch((t => n(t.message, J.ERROR))).finally((() => p(!1)))
                }), [r, n, j]), v = (0, l.useCallback)(((t, i, s) => {
                    p(!0), Z.di.saveExternalLink(i, t, r).then((() => Z.di.externalLinkPublish(t, r))).then((() => j(r))).then((() => {
                        A(i), s(i), n("page.published")
                    })).catch((t => n(t.message, J.ERROR))).finally((() => p(!1)))
                }), [r, n, j]), C = (0, l.useCallback)((t => {
                    p(!0), Z.di.externalLinkPublish(t, r).then((() => j(r))).then((() => {
                        n("page.published")
                    })).catch((t => {
                        n(t.message, J.ERROR)
                    })).finally((() => p(!1)))
                }), [r, j, n]), I = (0, l.useCallback)((t => {
                    p(!0), Z.di.externalLinkUnpublish(t, r).then((() => j(r))).then((() => n("page.unpublished"))).catch((t => n(t.message, J.ERROR))).finally((() => p(!1)))
                }), [r, n, j]);
                (0, l.useEffect)((() => {
                    a || (m(!0), j(r).finally((() => m(!1))))
                }), [a, j, r]), (0, l.useEffect)((() => {
                    g(!0), p(!0), j(r).finally((() => {
                        p(!1), g(!1)
                    }))
                }), [j, r]);
                const T = (0, l.useMemo)((() => {
                        var n;
                        return null != (n = null == t ? void 0 : t.map((t => ({
                            id: t,
                            nameKey: `lang.${t}`
                        })))) ? n : []
                    }), [t]),
                    {
                        onFilter: L,
                        onSort: N,
                        aggregatedLinks: w,
                        filterType: E
                    } = function({
                        links: t
                    }) {
                        const [n, i] = (0, l.useState)(We.TITLE), [s, a] = (0, l.useState)(null), o = (0, l.useCallback)((t => i(t)), []), r = (0, l.useCallback)((t => a(t)), []), d = (0, l.useMemo)((() => t ? t.sort(((t, i) => n === We.TITLE ? t[n].localeCompare(i[n]) : i[n].localeCompare(t[n]))).filter((t => {
                            switch (s) {
                                case Qe.PUBLISHED:
                                    return t.published && t.uptodate;
                                case Qe.OUTDATED:
                                    return t.published && !t.uptodate;
                                case Qe.UNPUBLISHED:
                                    return !t.published;
                                default:
                                    return !0
                            }
                        })) : null), [n, t, s]);
                        return {
                            filterType: s,
                            onSort: o,
                            onFilter: r,
                            aggregatedLinks: d
                        }
                    }({
                        links: a
                    });
                return (0, l.useEffect)((() => {
                    A(null), b && k(b, r)
                }), [b, k, r]), {
                    defaultValues: y,
                    filterType: E,
                    initialLoading: u,
                    isContentLoading: h,
                    isListLoading: x,
                    language: r,
                    languages: T,
                    links: w,
                    onFilter: L,
                    onLanguageChange: S,
                    onPublish: v,
                    onQuickPublish: C,
                    onSave: _,
                    onSelectItem: f,
                    onSort: N,
                    onUnPublish: I,
                    selectedLink: b
                }
            }

            function ct() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, m.A)(), i = (0, E.A)(n.breakpoints.down("sm")), a = (0, r.GV)(r.Pu), l = (0, r.GV)(r.z$), o = (0, r.GV)(r.jn), {
                    message: d,
                    onCloseSnackbar: c,
                    onOpenSnackbar: g,
                    isSnackbarOpened: x,
                    type: p
                } = de(), {
                    defaultValues: b,
                    filterType: A,
                    initialLoading: j,
                    isContentLoading: S,
                    isListLoading: k,
                    language: _,
                    languages: v,
                    links: C,
                    onFilter: I,
                    onLanguageChange: T,
                    onPublish: L,
                    onQuickPublish: N,
                    onSave: w,
                    onSelectItem: D,
                    onSort: M,
                    onUnPublish: O,
                    selectedLink: H
                } = dt({
                    enabledLanguages: a,
                    onOpenSnackbar: g,
                    siteDefaultLanguage: o,
                    siteEnum: l
                }), {
                    isInfoModalOpened: P,
                    onCloseInfoModal: B,
                    onOpenInfoModal: z
                } = Pe();
                return j ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        height: 1
                    },
                    children: [!(H && i) && (0, y.jsx)(rt, {
                        filterType: A,
                        isLoading: k,
                        items: C,
                        language: _,
                        languages: v,
                        onFilter: I,
                        onLanguageChange: T,
                        onOpenInfoModal: z,
                        onPublish: N,
                        onSelectItem: D,
                        onSort: M,
                        onUnPublish: O,
                        selectedLink: H
                    }), H ? (0, y.jsx)(s.A, {
                        sx: {
                            width: 1,
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: null === b || S ? (0, y.jsx)(re, {}) : (0, y.jsx)(Fe, {
                            defaultValues: b,
                            linkKey: H,
                            onBack: () => D(null),
                            onPublish: L,
                            onSave: w
                        })
                    }) : !i && (0, y.jsx)(h.A, {
                        sx: {
                            alignItems: "center",
                            display: "flex",
                            height: 1,
                            width: 1,
                            justifyContent: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(t("nothing.selected.title"))
                        }
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: P,
                        onCloseInfoModal: B,
                        infoItems: Je,
                        title: "icons",
                        additionalTitle: "color.status",
                        colorInfoItems: et
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: x,
                        message: d,
                        onCloseSnackbar: c,
                        type: p
                    })]
                })
            }
            var ut = i(82792);
            var mt = i(41421);

            function ht({
                accept: t,
                buttonLabel: n = "browse.for.image",
                isOpenFileButtonShown: i = !0,
                description: a,
                maxFiles: o = 1,
                maxSize: r = _,
                message: d,
                onDrop: c,
                validation: m
            }) {
                const {
                    t: g
                } = (0, f.Bd)(), {
                    acceptedFiles: x,
                    fileRejections: p,
                    getRootProps: A,
                    getInputProps: j,
                    open: S,
                    isDragActive: k
                } = (0, mt.VB)({
                    maxSize: r,
                    maxFiles: o,
                    noClick: !0,
                    noKeyboard: !0,
                    accept: t
                });
                (0, l.useEffect)((() => {
                    const t = x[0];
                    t && c(t)
                }), [x, c]);
                const v = (0, l.useMemo)((() => {
                    const t = m(p);
                    return t.filter(((n, i) => n && t.indexOf(n) === i)).map((t => (0, y.jsx)(h.A, {
                        variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                        sx: {
                            color: "error.main"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(null != t ? t : "")
                        }
                    }, t)))
                }), [p, m]);
                return (0, y.jsxs)(s.A, Object.assign({}, A(), {
                    sx: Object.assign({
                        flex: 1,
                        height: "100%",
                        justifyContent: "center",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        p: 2,
                        border: "4px dashed",
                        borderRadius: 2,
                        borderColor: "grey.500",
                        backgroundColor: "grey.50"
                    }, k && {
                        borderColor: "grey.700",
                        backgroundColor: "grey.100"
                    }, {
                        color: "grey.500",
                        outline: "none",
                        transition: "border .24s ease-in-out",
                        textAlign: "center"
                    }),
                    children: [(0, y.jsx)("input", Object.assign({}, j())), (0, y.jsx)(s.A, {
                        sx: {
                            mb: 1
                        },
                        children: v
                    }), (0, y.jsx)(h.A, {
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(d)
                        }
                    }), i && (0, y.jsx)(H.A, {
                        sx: {
                            width: "fit-content",
                            m: 2
                        },
                        variant: "contained",
                        onClick: S,
                        children: (0, y.jsx)(h.A, {
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(g(n))
                            }
                        })
                    }), a && (0, y.jsx)(h.A, {
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a)
                        }
                    })]
                }))
            }

            function gt({
                selectedItem: t,
                onSelect: n,
                updateImages: i
            }) {
                var a;
                const {
                    t: o
                } = (0, f.Bd)(), {
                    error: r,
                    inProgress: d,
                    onCancel: c,
                    onDrop: m,
                    onSave: g,
                    uploadedFile: x,
                    validation: p
                } = function({
                    selectedItem: t,
                    updateImages: n
                }) {
                    const {
                        t: i
                    } = (0, f.Bd)(), [s, a] = (0, l.useState)(null), [o, r] = (0, l.useState)(!1), [d, c] = (0, l.useState)(null), m = (0, l.useCallback)((t => {
                        a(null);
                        const n = u.NN.validateBlob(t);
                        n && c(Object.assign(t, {
                            preview: n
                        }))
                    }), []), h = (0, l.useCallback)((t => t.map((({
                        file: t,
                        errors: n
                    }) => n.map((n => n.code === ut.O4.FileInvalidType ? i("media.error.invalidFile") : n.code === ut.O4.FileTooLarge ? i("media.error.maxSize", {
                        max: 1,
                        size: N(t.size)
                    }) : n.code === ut.O4.TooManyFiles ? n.message : null)))).reduce(((t, n) => t.concat(n)), [])), [i]), g = (0, l.useCallback)((() => {
                        d && URL.revokeObjectURL(d.preview), a(null), c(null)
                    }), [d]), x = (0, l.useCallback)((() => {
                        d && (r(!0), Z.di.uploadMedia(d).then(n).then((() => {
                            g()
                        })).catch((t => {
                            554 === t.status ? a("media.file.exists") : 413 === t.status && a("validation.error.maxSize")
                        })).finally((() => r(!1))))
                    }), [g, n, d]);
                    return (0, l.useEffect)((() => {
                        t && d && g()
                    }), [d, t, g]), {
                        error: s,
                        inProgress: o,
                        onCancel: g,
                        onDrop: m,
                        onSave: x,
                        uploadedFile: d,
                        validation: h
                    }
                }({
                    selectedItem: t,
                    updateImages: i
                });
                return (0, y.jsx)(s.A, {
                    sx: {
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        height: 1,
                        p: 2,
                        pt: {
                            xs: 3,
                            sm: 2
                        },
                        width: 1
                    },
                    children: t || x ? (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsxs)(s.A, {
                            sx: {
                                alignItems: "center",
                                display: "flex",
                                justifyContent: "space-between",
                                mb: {
                                    xs: 3,
                                    sm: 2
                                }
                            },
                            children: [(0, y.jsx)(h.A, {
                                variant: "h3",
                                sx: {
                                    order: {
                                        xs: 1,
                                        sm: 0
                                    }
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(x ? o("upload-preview") : "")
                                }
                            }), x ? (0, y.jsxs)(s.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: [r && (0, y.jsx)(h.A, {
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    sx: {
                                        mr: 1,
                                        color: "error.main"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o(r))
                                    }
                                }), (0, y.jsx)(fe, {
                                    loading: d,
                                    onSave: g,
                                    onCancel: c
                                })]
                            }) : (0, y.jsx)(H.A, {
                                "data-test-id": "upload-new-image",
                                onClick: () => n(null),
                                sx: {
                                    width: "fit-content",
                                    order: {
                                        xs: 0,
                                        sm: 1
                                    }
                                },
                                variant: "contained",
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o("upload.new.image"))
                                    }
                                })
                            })]
                        }), (0, y.jsx)(s.A, {
                            sx: {
                                backgroundColor: "grey.200",
                                display: "flex",
                                height: 1,
                                justifyContent: "center",
                                p: 2
                            },
                            "data-test-id": "preview",
                            children: (0, y.jsx)(P.A, {
                                component: "img",
                                sx: {
                                    width: 1,
                                    objectFit: "contain"
                                },
                                src: null != (a = null == x ? void 0 : x.preview) ? a : `/media/${t}`
                            })
                        })]
                    }) : (0, y.jsx)(ht, {
                        accept: "image/*",
                        description: o("media.upload.limit"),
                        message: o("media.drop.area"),
                        onDrop: m,
                        validation: p
                    })
                })
            }
            var xt = i(78126);

            function pt({
                itemKey: t,
                onDelete: n,
                onItemSelect: i,
                selected: s
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), [o, r] = (0, l.useState)(!1), d = (0, l.useCallback)((() => r(!1)), []), c = (0, l.useCallback)((() => r(!0)), []);
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsxs)(g.Ay, {
                        button: !0,
                        onClick: i,
                        selected: s,
                        secondaryAction: (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(a("delete"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                "data-test-id": "delete-button",
                                "aria-label": "delete-image",
                                onClick: t => {
                                    t.stopPropagation(), c()
                                },
                                size: "small",
                                children: (0, y.jsx)(xt.A, {
                                    fontSize: "small"
                                })
                            })
                        }),
                        sx: {
                            height: 56
                        },
                        children: [(0, y.jsx)(ve.A, {
                            children: (0, y.jsx)(Ie, {
                                imagePath: `/media/${t}`,
                                sx: {
                                    width: 36,
                                    height: 36,
                                    borderRadius: "4px",
                                    objectFit: "contain",
                                    backgroundColor: "common.white"
                                }
                            })
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(a(t) || "")
                                }
                            }),
                            children: (0, y.jsx)(x.A, {
                                sx: {
                                    "& *": {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        width: 200,
                                        whiteSpace: "nowrap"
                                    }
                                },
                                primary: a(t)
                            })
                        })]
                    }), o && (0, y.jsx)(Ee, {
                        bodyKey: "media.delete.confirm",
                        onDelete: n,
                        onClose: d
                    })]
                })
            }

            function bt({
                isLoading: t,
                items: n,
                onDelete: i,
                onSelect: a,
                selectedItem: l
            }) {
                const {
                    t: o
                } = (0, f.Bd)(), r = (0, m.A)(), d = (0, E.A)(r.breakpoints.down("sm"));
                return (0, y.jsxs)(s.A, {
                    sx: {
                        backgroundColor: "grey.50",
                        display: "flex",
                        flexDirection: "column",
                        flexShrink: 0,
                        width: d ? 1 : 320,
                        height: d ? "fit-content" : 1
                    },
                    children: [(0, y.jsx)(le, {
                        headerStyles: {
                            height: k,
                            mb: 0
                        },
                        title: o("media.list.title")
                    }), t ? (0, y.jsx)(re, {}) : (0, y.jsx)(ke.A, {
                        dense: !0,
                        sx: {
                            overflowY: "auto",
                            p: 0
                        },
                        children: n && 0 !== n.length ? n.map((({
                            id: t,
                            key: n
                        }) => (0, y.jsx)(pt, {
                            itemKey: n,
                            onDelete: () => i(n),
                            onItemSelect: () => a(n),
                            selected: n === l
                        }, t))) : (0, y.jsx)(h.A, {
                            component: "div",
                            variant: b.k_.SUBTEXT,
                            sx: {
                                textAlign: "center",
                                p: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(o("no-images-uploaded-yet"))
                            }
                        })
                    })]
                })
            }

            function ft() {
                const t = (0, m.A)(),
                    n = (0, E.A)(t.breakpoints.down("sm")),
                    {
                        message: i,
                        onCloseSnackbar: a,
                        onOpenSnackbar: o,
                        isSnackbarOpened: r
                    } = de(),
                    {
                        images: d,
                        initialLoading: c,
                        onDelete: u,
                        onSelect: h,
                        selectedItem: g,
                        updateImages: x
                    } = function({
                        onOpenSnackbar: t
                    }) {
                        const [n, i] = (0, l.useState)(!0), [s, a] = (0, l.useState)(null), [o, r] = (0, l.useState)(null), d = (0, l.useCallback)((() => Z.di.getMedia().then((t => {
                            const n = (null != t ? t : []).map((t => ({
                                id: t.id,
                                key: t.key
                            })));
                            return a(n), n
                        }))), []), c = (0, l.useCallback)((n => Z.di.deleteMediaImage(n).then(d).then((() => {
                            t("media.deleted")
                        })).catch((t => {
                            console.error("Error on CMSConsoleApi.rollbackImageToDefault: ", t)
                        }))), [t, d]);
                        return (0, l.useEffect)((() => {
                            s || (i(!0), d().finally((() => i(!1))))
                        }), [s, d]), {
                            images: s,
                            initialLoading: n,
                            onDelete: c,
                            onSelect: r,
                            selectedItem: o,
                            updateImages: d
                        }
                    }({
                        onOpenSnackbar: o
                    });
                return c ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        height: 1,
                        display: "flex",
                        flexDirection: n ? "column" : "row",
                        overflowY: "auto"
                    },
                    children: [(0, y.jsx)(bt, {
                        isLoading: !1,
                        items: d,
                        onDelete: u,
                        onSelect: h,
                        selectedItem: g
                    }), (0, y.jsx)(gt, {
                        onSelect: h,
                        selectedItem: g,
                        updateImages: x
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: r,
                        message: i,
                        onCloseSnackbar: a
                    })]
                })
            }
            var yt = i(57610);
            var At = i(6698),
                jt = i(26769);

            function St({
                "data-test-id": t,
                handleChange: n,
                items: i,
                label: s,
                selectedItem: a
            }) {
                var l;
                const {
                    t: o
                } = (0, f.Bd)();
                return (0, y.jsx)(At.A, {
                    variant: "standard",
                    sx: {
                        m: 1
                    },
                    children: (0, y.jsx)(jt.A, {
                        "data-test-id": t,
                        value: null != (l = null == a ? void 0 : a.value) ? l : "",
                        onChange: n,
                        label: s,
                        sx: {
                            color: "white",
                            "& svg": {
                                color: "white"
                            },
                            "&:hover": {
                                border: "none"
                            },
                            "&::before": {
                                border: "none"
                            },
                            "&::after": {
                                border: "none"
                            }
                        },
                        MenuProps: {
                            sx: {
                                "& .MuiPopover-paper": {
                                    backgroundColor: "grey.900",
                                    color: "white"
                                }
                            }
                        },
                        children: null == i ? void 0 : i.map((({
                            id: n,
                            name: i,
                            value: s
                        }) => (0, y.jsx)(z.A, {
                            "data-test-id": `${t}-item-${n}`,
                            value: s,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o(i))
                                }
                            })
                        }, n)))
                    })
                })
            }

            function kt({
                selectedPostTypeItem: t,
                setSelectedPostTypeItem: n
            }) {
                const {
                    handleChange: i,
                    postTypeItems: s
                } = function(t) {
                    const [n, i] = (0, l.useState)(null);
                    return (0, l.useEffect)((() => {
                        Z.di.getPostCategories().then((n => {
                            if (n) {
                                var s;
                                const a = n.map((t => ({
                                    id: t.id,
                                    name: `post.category.${t.name}`,
                                    value: t.name
                                })));
                                i(null != a ? a : null), t(null != (s = a[0]) ? s : "")
                            }
                        })).catch((t => {
                            console.error(t)
                        }))
                    }), [t]), {
                        handleChange: (0, l.useCallback)((i => {
                            var s;
                            const a = null != (s = null == n ? void 0 : n.filter((t => t.value === i.target.value))[0]) ? s : null;
                            t(a)
                        }), [n, t]),
                        postTypeItems: n
                    }
                }(n);
                return s ? (0, y.jsx)(St, {
                    "data-test-id": "postTypes-select",
                    items: s,
                    label: "postTypes",
                    handleChange: i,
                    selectedItem: t
                }) : null
            }

            function _t({
                onClick: t,
                onPublish: n,
                onUnPublish: i,
                published: s,
                selected: a,
                title: o,
                updatedAt: r,
                uptodate: d
            }) {
                const {
                    t: c
                } = (0, f.Bd)(), p = (0, m.A)(), b = (0, l.useMemo)((() => (0, nt.A)(new Date(r), v)), [r]);
                return (0, y.jsx)(g.Ay, {
                    sx: {
                        cursor: "pointer",
                        height: 52,
                        "& div:nth-of-type(2)": {
                            right: 4
                        }
                    },
                    disablePadding: !0,
                    secondaryAction: (0, y.jsxs)(it.A, {
                        direction: "row",
                        spacing: .5,
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c(s ? "unpublish" : "publish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: s ? i : n,
                                "aria-label": "publish",
                                size: "small",
                                children: (0, y.jsx)(st.A, {
                                    fontSize: "small",
                                    component: s ? Ge.A : Xe.A
                                })
                            })
                        }), s && !d && (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c("republish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: n,
                                "aria-label": "republish",
                                size: "small",
                                children: (0, y.jsx)(lt.A, {
                                    fontSize: "small"
                                })
                            })
                        }), (0, y.jsx)(O.A, {
                            disableRipple: !0,
                            disableFocusRipple: !0,
                            "aria-label": "info",
                            size: "small",
                            sx: {
                                color: s ? d ? "success.light" : "grey.500" : "transparent",
                                stroke: s && d ? "unset" : p.palette.grey[500]
                            },
                            children: (0, y.jsx)(Oe.A, {
                                fontSize: "small"
                            })
                        })]
                    }),
                    children: (0, y.jsxs)(at.A, {
                        sx: {
                            "&:hover": {
                                backgroundColor: "grey.300"
                            },
                            "&:focus": {
                                backgroundColor: "grey.100"
                            },
                            pl: 1
                        },
                        selected: a,
                        onClick: t,
                        children: [(0, y.jsx)(st.A, {
                            sx: {
                                visibility: s ? "visible" : "hidden"
                            },
                            component: a ? Ke.A : Re.A,
                            color: "disabled"
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o)
                                }
                            }),
                            children: (0, y.jsx)(x.A, {
                                sx: {
                                    "& *": {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        width: 230,
                                        whiteSpace: "nowrap",
                                        m: 0,
                                        pl: 1
                                    }
                                },
                                primary: o,
                                secondary: null != b ? b : null
                            })
                        })]
                    })
                })
            }
            let vt = function(t) {
                    return t.TITLE = "title", t.CREATED_AT = "created_at", t.UPDATED_AT = "updated_at", t
                }({}),
                Ct = function(t) {
                    return t.PUBLISHED = "published", t.UNPUBLISHED = "unpublished", t.OUTDATED = "outdated", t
                }({});
            const It = [{
                    id: vt.TITLE,
                    nameKey: "title"
                }, {
                    id: vt.CREATED_AT,
                    nameKey: "date.created"
                }, {
                    id: vt.UPDATED_AT,
                    nameKey: "date.last.modified"
                }],
                Tt = [{
                    id: Ct.PUBLISHED,
                    nameKey: "published"
                }, {
                    id: Ct.UNPUBLISHED,
                    nameKey: "unpublished"
                }, {
                    id: Ct.OUTDATED,
                    nameKey: "outdated"
                }],
                Lt = [{
                    icon: Xe.A,
                    subtitle: "quick.publish.button"
                }, {
                    icon: Ge.A,
                    subtitle: "non.visible.in.production.site"
                }, {
                    icon: Ke.A,
                    subtitle: "edit.content"
                }, {
                    icon: Ve.A,
                    subtitle: "published"
                }],
                Nt = [{
                    subtitle: "published",
                    color: "success.main"
                }, {
                    subtitle: "unpublished",
                    color: "error.main"
                }, {
                    subtitle: "published.to.draft",
                    color: "warning.main"
                }];

            function wt({
                disabled: t,
                onSort: n,
                onFilter: i
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), l = (0, m.A)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        p: l.spacing(1, 2),
                        display: "flex",
                        justifyContent: "space-between"
                    },
                    children: [(0, y.jsx)(Ye, {
                        "data-test-id": "sort-button",
                        disabled: t,
                        icon: $e.A,
                        label: a("sort"),
                        onItemClick: n,
                        defaultSelectedId: It[0].id,
                        options: It
                    }), (0, y.jsx)(Ye, {
                        "data-test-id": "filter-button",
                        disabled: t,
                        icon: Ue.A,
                        label: a("filter"),
                        onItemClick: i,
                        options: Tt
                    })]
                })
            }
            const Et = [{
                    icon: yt.A,
                    subtitle: "create.a.new.post"
                }, {
                    icon: Xe.A,
                    subtitle: "quick.publish.button"
                }, {
                    icon: Ge.A,
                    subtitle: "non.visible.in.production.site"
                }, {
                    icon: Ke.A,
                    subtitle: "edit.content"
                }, {
                    icon: Re.A,
                    subtitle: "published"
                }],
                Dt = [{
                    subtitle: "published",
                    color: "success.light"
                }, {
                    subtitle: "draft.unpublished",
                    color: "transparent"
                }, {
                    subtitle: "published.to.draft",
                    color: "grey.500"
                }],
                Mt = 64,
                Ot = 60;

            function Ht({
                filterType: t,
                isCreatingNewPost: n,
                isLanguageDropdownDisabled: i,
                isLoading: a,
                items: l,
                languages: o,
                onCreateNewPost: r,
                onFilter: d,
                onLanguageChange: c,
                onOpenInfoModal: g,
                onPublish: x,
                onSelectItem: p,
                onSort: A,
                onUnPublish: j,
                selectedPost: S,
                selectedPostsLanguage: _,
                selectedPostTypeItem: v,
                setSelectedPostTypeItem: C
            }) {
                const I = (0, m.A)(),
                    T = (0, E.A)(I.breakpoints.down("sm")),
                    {
                        t: L
                    } = (0, f.Bd)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        backgroundColor: "grey.50",
                        display: "flex",
                        flexDirection: "column",
                        flexShrink: 0,
                        width: T ? 1 : 370,
                        height: 1
                    },
                    children: [(0, y.jsx)(le, {
                        headerStyles: {
                            height: k,
                            mb: 0
                        },
                        leftSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(h.A, {
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                sx: {
                                    color: "common.white"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(L("in"))
                                }
                            }), (0, y.jsx)(kt, {
                                selectedPostTypeItem: v,
                                setSelectedPostTypeItem: C
                            })]
                        }),
                        rightSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [null !== i && !n && (0, y.jsx)(Ye, {
                                "data-test-id": "sections-languages-button",
                                disabled: i,
                                defaultSelectedId: _,
                                buttonStyles: {
                                    color: "common.white",
                                    minWidth: 0,
                                    p: 1,
                                    width: "fit-content"
                                },
                                icon: Re.A,
                                tooltip: L("languages"),
                                onItemClick: c,
                                options: o
                            }), (0, y.jsx)(ae, {
                                icon: _e.A,
                                onClick: g
                            }), !n && (0, y.jsx)(ae, {
                                icon: yt.A,
                                onClick: r
                            })]
                        }),
                        title: L("posts.list.title")
                    }), (0, y.jsx)(wt, {
                        disabled: a,
                        onSort: A,
                        onFilter: d
                    }), a ? (0, y.jsx)(re, {}) : (0, y.jsx)(ke.A, {
                        dense: !0,
                        sx: {
                            height: `calc(100% - ${Mt+Ot}px)`,
                            overflowY: "auto",
                            p: 0
                        },
                        children: l && 0 !== l.length ? l.map((({
                            title: t,
                            key: i,
                            published: s,
                            updated_at: a,
                            uptodate: l
                        }) => (0, y.jsx)(_t, {
                            onClick: () => p(i, n),
                            onPublish: () => x(i),
                            onUnPublish: () => j(i),
                            published: s,
                            selected: S === i,
                            title: t,
                            updatedAt: a,
                            uptodate: l
                        }, i))) : (0, y.jsx)(h.A, {
                            component: "div",
                            variant: b.k_.SUBTEXT,
                            sx: {
                                textAlign: "center",
                                p: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(L(t ? "no-posts-in-filter" : "no-posts-yet"))
                            }
                        })
                    })]
                })
            }

            function Pt({
                enabledLanguages: t,
                onOpenSnackbar: n,
                siteDefaultLanguage: i,
                siteEnum: s
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), [o, r] = (0, l.useState)(null != i ? i : "en_US"), [d, c] = (0, l.useState)({
                    id: 2,
                    name: "post.category.announcements",
                    value: "announcements"
                }), [u, m] = (0, l.useState)(null), [h, g] = (0, l.useState)(!0), [x, p] = (0, l.useState)(!1), [b, y] = (0, l.useState)(!1), [A, j] = (0, l.useState)(null), [S, k] = (0, l.useState)(null), {
                    onFilter: _,
                    onSort: I,
                    aggregatedPosts: T,
                    filterType: L
                } = function({
                    posts: t
                }) {
                    const [n, i] = (0, l.useState)(vt.TITLE), [s, a] = (0, l.useState)(null), o = (0, l.useCallback)((t => i(t)), []), r = (0, l.useCallback)((t => a(t)), []), d = (0, l.useMemo)((() => t ? t.sort(((t, i) => n === vt.TITLE ? t[n].localeCompare(i[n]) : i[n].localeCompare(t[n]))).filter((t => {
                        switch (s) {
                            case Ct.PUBLISHED:
                                return t.published && t.uptodate;
                            case Ct.OUTDATED:
                                return t.published && !t.uptodate;
                            case Ct.UNPUBLISHED:
                                return !t.published;
                            default:
                                return !0
                        }
                    })) : null), [t, n, s]);
                    return {
                        filterType: s,
                        onSort: o,
                        onFilter: r,
                        aggregatedPosts: d
                    }
                }({
                    posts: u
                }), N = (0, l.useCallback)((t => {
                    var n;
                    Z.di.getPostContent(null != (n = null == d ? void 0 : d.value) ? n : "", t, o).then((t => {
                        if (t) {
                            const {
                                title: n,
                                created_at: i,
                                updated_at: s,
                                start_date: a,
                                end_date: l,
                                value: o
                            } = t;
                            k({
                                title: n,
                                createdAt: (0, nt.A)(new Date(null != i ? i : ""), v),
                                updatedAt: (0, nt.A)(new Date(null != s ? s : ""), v),
                                postStart: a ? (0, nt.A)(new Date(a), C) : null,
                                postEnd: l ? (0, nt.A)(new Date(l), C) : null,
                                value: null != o ? o : ""
                            })
                        }
                    }))
                }), [d, o]), w = (0, l.useCallback)((() => {
                    var t;
                    k({
                        title: a("posts.title.new") + a(`post.category.${null!=(t=null==d?void 0:d.value)?t:""}`),
                        createdAt: (0, nt.A)(new Date, v),
                        updatedAt: (0, nt.A)(new Date, v),
                        postStart: null,
                        postEnd: null,
                        value: ""
                    })
                }), [d, a]), E = (0, l.useCallback)((() => {
                    var t;
                    return Z.di.getPosts(o, null != (t = null == d ? void 0 : d.value) ? t : "").then((t => {
                        m(null != t ? t : [])
                    }))
                }), [d, o]), D = (0, l.useCallback)((async t => {
                    var n;
                    const i = Object.assign({}, t, {
                        category: null != (n = null == d ? void 0 : d.value) ? n : ""
                    });
                    await Z.di.createPost(i, o)
                }), [d, o]), M = (0, l.useCallback)((async (t, i, s, a) => {
                    var l;
                    p(!0);
                    const r = {
                        title: i.title,
                        key: t,
                        start_date: i.postStart,
                        end_date: i.postEnd,
                        value: i.value
                    };
                    b && await D(r), Z.di.savePostContent(r, null != (l = null == d ? void 0 : d.value) ? l : "", o).then((() => E())).then((() => {
                        y(!1), k(i), s(i), a && n("success.saved.as.draft")
                    })).finally((() => p(!1)))
                }), [D, b, n, d, o, E]), O = (0, l.useCallback)((t => {
                    d && (p(!0), Z.di.postPublish(d.value, t, o).then((() => E())).then((() => {
                        n("post.published"), p(!1)
                    })).catch((() => p(!1))))
                }), [d, o, E, n]), H = (0, l.useCallback)((t => {
                    d && (p(!0), Z.di.postUnpublish(d.value, t, o).then((() => E())).then((() => {
                        n("post.unpublished"), p(!1)
                    })).catch((() => p(!1))))
                }), [d, o, E, n]);
                (0, l.useEffect)((() => {
                    u || (g(!0), E().then((() => g(!1))).catch((() => g(!1))))
                }), [u, E]), (0, l.useEffect)((() => {
                    E()
                }), [d, E]);
                const {
                    onSelectItem: P,
                    selectedPost: B,
                    setSelectedPost: z
                } = function({
                    createEmptyPostContent: t,
                    isCreatingNewPost: n,
                    loadPostContent: i,
                    resetContent: s,
                    setIsCreatingNewPost: a,
                    setIsLanguageDropdownDisabled: o
                }) {
                    const [r, d] = (0, l.useState)(null), c = (0, l.useCallback)(((t, n) => {
                        r !== t && (d(t), s(null), o(!1), n && a(!1))
                    }), [s, r, a, o]);
                    return (0, l.useEffect)((() => {
                        r && !n ? i(r) : t()
                    }), [r, i, n, t]), {
                        selectedPost: r,
                        setSelectedPost: d,
                        onSelectItem: c
                    }
                }({
                    createEmptyPostContent: w,
                    isCreatingNewPost: b,
                    loadPostContent: N,
                    resetContent: k,
                    setIsCreatingNewPost: y,
                    setIsLanguageDropdownDisabled: j
                }), F = (0, l.useCallback)((() => {
                    s && (P(`${s.split("_")[1].toLowerCase()}-${null==d?void 0:d.value}-${Date.now()}`), y(!0))
                }), [P, d, s]), R = (0, l.useCallback)((() => {
                    y(!1), P(null), j(null)
                }), [P]), U = (0, l.useCallback)((t => {
                    d && (p(!0), Z.di.deletePost(d.value, t).then((() => E())).then((() => {
                        n("post.deleted"), p(!1)
                    })).then((() => {
                        P(null), j(null)
                    })).catch((() => p(!1))))
                }), [n, P, d, E]), $ = (0, l.useCallback)((t => {
                    r(t)
                }), []), Y = (0, l.useMemo)((() => {
                    var n;
                    return null != (n = null == t ? void 0 : t.map((t => ({
                        id: t,
                        nameKey: `lang.${t}`
                    })))) ? n : []
                }), [t]);
                return (0, l.useEffect)((() => {
                    z(null), y(!1), j(null), r(null != i ? i : "en_US")
                }), [d, z, i]), {
                    defaultValues: S,
                    filterType: L,
                    initialLoading: h,
                    isCreatingNewPost: b,
                    isLanguageDropdownDisabled: A,
                    isListLoading: x,
                    languages: Y,
                    onCancelCreateNewPost: R,
                    onCreateNewPost: F,
                    onFilter: _,
                    onLanguageChange: $,
                    onPostDelete: U,
                    onPublish: O,
                    onSave: M,
                    onSelectItem: P,
                    onSort: I,
                    onUnPublish: H,
                    posts: T,
                    selectedPost: B,
                    selectedPostsLanguage: o,
                    selectedPostTypeItem: d,
                    setIsCreatingNewPost: y,
                    setIsLanguageDropdownDisabled: j,
                    setSelectedPostsLanguage: r,
                    setSelectedPostTypeItem: c
                }
            }

            function Bt({
                isPopupOpen: t,
                onSubmit: n,
                onClose: i
            }) {
                const {
                    t: a
                } = (0, f.Bd)();
                return (0, y.jsx)(we, {
                    header: (0, y.jsx)(le, {
                        title: "Confirmation",
                        onClose: i
                    }),
                    isOpen: t,
                    onClose: i,
                    children: (0, y.jsxs)(V.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        elevation: 0,
                        children: [(0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            sx: {
                                mt: 2
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a("posts.delete-confirm"))
                            }
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-end",
                                width: 1,
                                mt: 4
                            },
                            children: [(0, y.jsx)(H.A, {
                                color: "secondary",
                                variant: "contained",
                                onClick: i,
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(a("cancel"))
                                    }
                                })
                            }), (0, y.jsx)(H.A, {
                                color: "primary",
                                variant: "contained",
                                onClick: n,
                                sx: {
                                    ml: 1
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(a("OK"))
                                    }
                                })
                            })]
                        })]
                    })
                })
            }
            var zt = i(75080),
                Ft = i.n(zt);

            function Rt({
                content: t,
                onBlur: n,
                onChange: i,
                placeholder: s
            }) {
                const {
                    config: a
                } = function({
                    placeholder: t
                }) {
                    return {
                        config: (0, l.useMemo)((() => {
                            let n;
                            return {
                                readonly: !1,
                                style: {
                                    wordBreak: "break-word"
                                },
                                events: {
                                    afterInit: t => {
                                        n = t
                                    }
                                },
                                hidePoweredByJodit: !0,
                                height: 400,
                                placeholder: null != t ? t : "Start typings...",
                                removeButtons: ["image"],
                                extraButtons: [{
                                    name: "insertImage",
                                    tooltip: "insert image",
                                    icon: "image",
                                    list: {
                                        image: "image",
                                        upload: {
                                            name: "uploadImage",
                                            tooltip: "upload image",
                                            icon: "upload"
                                        }
                                    },
                                    exec: function() {
                                        const t = document.createElement("input");
                                        t.setAttribute("type", "file"), t.setAttribute("accept", "image/*"), t.click(), t.onchange = () => {
                                            var i;
                                            const s = null != (i = null == t ? void 0 : t.files) ? i : [];
                                            s.length && Z.di.uploadMedia(s[0]).then((t => {
                                                var i;
                                                t && (null == (i = n) || i.s.insertImage(t.path))
                                            })).catch((t => {
                                                "filename" === t.data.message && Z.di.getMedia().then((t => {
                                                    null == t || t.forEach((t => {
                                                        var i;
                                                        t.key === s[0].name && (null == (i = n) || i.s.insertImage(t.path))
                                                    }))
                                                }))
                                            }))
                                        }
                                    }
                                }]
                            }
                        }), [t])
                    }
                }({
                    placeholder: s
                });
                return (0, y.jsx)(Ft(), {
                    value: t,
                    config: a,
                    onBlur: n,
                    onChange: i
                })
            }

            function Ut({
                defaultValues: t,
                isCreatingNewPost: n,
                onBack: i,
                onCancelCreateNewPost: a,
                onPostDelete: o,
                onPublish: r,
                onSave: d,
                postKey: c,
                setIsLanguageDropdownDisabled: g,
                siteDefaultLanguage: x
            }) {
                const {
                    t: p
                } = (0, f.Bd)(), A = (0, m.A)(), j = (0, E.A)(A.breakpoints.down(1100)), {
                    editorData: S,
                    isDeletePopupOpen: k,
                    isDirty: _,
                    methods: v,
                    onBlur: C,
                    onCancel: I,
                    onChange: T,
                    onPostContentDelete: L,
                    onPostDeletePopupClose: N,
                    onPostDeletePopupOpen: w,
                    onSaveAsDraft: D,
                    onSubmit: M
                } = function({
                    defaultValues: t,
                    isCreatingNewPost: n,
                    onCancelCreateNewPost: i,
                    onPostDelete: s,
                    onPublish: a,
                    onSave: o,
                    postKey: r,
                    setIsLanguageDropdownDisabled: d
                }) {
                    const c = (0, G.mN)({
                            defaultValues: t
                        }),
                        {
                            control: m,
                            setValue: h,
                            getValues: g,
                            reset: x
                        } = c,
                        {
                            isDirty: p
                        } = (0, G.lN)({
                            control: m
                        }),
                        b = (0, l.useMemo)((() => u.NN.sanitizeHtml(t.value)), [t.value]),
                        [f, y] = (0, l.useState)(b),
                        [A, j] = (0, l.useState)(!1),
                        S = (0, l.useCallback)((t => {
                            h("value", t, {
                                shouldDirty: !0
                            })
                        }), [h]),
                        k = (0, l.useCallback)((() => {
                            y(g("value"))
                        }), [g]),
                        _ = (0, l.useCallback)((() => {
                            x(t), y(b), n && i()
                        }), [t, n, i, x, b]),
                        v = (0, l.useCallback)((async (t = !0) => o(r, g(), x, t)), [g, o, r, x]),
                        C = (0, l.useCallback)((async t => {
                            await v(!1), a(r, t, x)
                        }), [a, v, r, x]),
                        I = (0, l.useCallback)((() => {
                            j(!0)
                        }), []),
                        T = (0, l.useCallback)((() => {
                            j(!1)
                        }), []),
                        L = (0, l.useCallback)((() => {
                            s(r), T()
                        }), [s, T, r]);
                    return (0, l.useEffect)((() => {
                        d(!!p)
                    }), [p, d]), {
                        editorData: f,
                        isDeletePopupOpen: A,
                        isDirty: p,
                        methods: c,
                        onBlur: k,
                        onCancel: _,
                        onChange: S,
                        onPostContentDelete: L,
                        onPostDeletePopupClose: T,
                        onPostDeletePopupOpen: I,
                        onSaveAsDraft: v,
                        onSubmit: C
                    }
                }({
                    defaultValues: t,
                    isCreatingNewPost: n,
                    onCancelCreateNewPost: a,
                    onPostDelete: o,
                    onPublish: r,
                    onSave: d,
                    postKey: c,
                    setIsLanguageDropdownDisabled: g
                });
                return (0, y.jsx)(G.Op, Object.assign({}, v, {
                    children: (0, y.jsxs)(W.lV, {
                        header: (0, y.jsxs)(W.LT, {
                            wrapperStyles: {
                                boxSizing: "border-box",
                                justifyContent: "flex-end",
                                p: 0,
                                m: A.spacing(2, 1.5, 0, 1.5),
                                gap: 1
                            },
                            primaryButtonStyles: {
                                width: "fit-content"
                            },
                            secondaryButtonStyles: {
                                width: "fit-content"
                            },
                            primaryButtonTextKey: "publish",
                            primaryButtonDataTestId: "posts-content-save",
                            secondaryButtonTextKey: "save-as-draft",
                            secondaryButtonDisabled: !_,
                            onSecondaryButtonClick: D,
                            secondaryButtonDataTestId: "posts-content-save-as-draft",
                            children: [j && (0, y.jsx)(O.A, {
                                onClick: i,
                                sx: {
                                    mr: "auto"
                                },
                                children: (0, y.jsx)(ze.A, {
                                    sx: {
                                        color: "common.black"
                                    }
                                })
                            }), n && x && (0, y.jsx)(h.A, {
                                component: "div",
                                sx: {
                                    width: 110
                                },
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(p("recommend.create.default.content.text", {
                                        name: p(`lang.${x}`)
                                    }))
                                }
                            }), (_ || n) && (0, y.jsx)(H.A, {
                                "data-test-id": "posts-content-cancel",
                                onClick: I,
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(p("cancel"))
                                    }
                                })
                            }), !n && (0, y.jsx)(H.A, {
                                "data-test-id": "posts-content-delete",
                                sx: {
                                    width: 77
                                },
                                onClick: w,
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(p("button.delete.label"))
                                    }
                                })
                            })]
                        }),
                        onSubmit: M,
                        bodyWrapperStyles: {
                            m: 2
                        },
                        children: [(0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start"
                            },
                            children: [(0, y.jsx)(W.ZQ, {
                                "data-test-id": "post-title",
                                id: "post-title",
                                labelStyle: {
                                    m: 0
                                },
                                textFieldLabel: p("title"),
                                name: "title",
                                variant: "standard",
                                inputStyles: Object.assign({}, A.mixins.consoleInput, {
                                    width: 211
                                })
                            }, "title"), !n && (0, y.jsxs)(s.A, {
                                sx: {
                                    display: "flex"
                                },
                                children: [(0, y.jsx)(W.ZQ, {
                                    "data-test-id": "post-created-at",
                                    id: "post-created-at",
                                    labelStyle: {
                                        m: 0
                                    },
                                    textFieldLabel: p("options.creation"),
                                    name: "createdAt",
                                    variant: "standard",
                                    inputStyles: Object.assign({}, A.mixins.consoleInput, {
                                        width: 211,
                                        mr: 2
                                    })
                                }, "createdAt"), (0, y.jsx)(W.ZQ, {
                                    "data-test-id": "post-updated-at",
                                    id: "post-updated-at",
                                    labelStyle: {
                                        m: 0
                                    },
                                    textFieldLabel: p("options.update"),
                                    name: "updatedAt",
                                    variant: "standard",
                                    inputStyles: Object.assign({}, A.mixins.consoleInput, {
                                        width: 211
                                    })
                                }, "updatedAt")]
                            }), (0, y.jsxs)(s.A, {
                                sx: {
                                    display: "flex",
                                    mt: 2
                                },
                                children: [(0, y.jsx)(s.A, {
                                    sx: {
                                        width: 211,
                                        mr: 2
                                    },
                                    children: (0, y.jsx)(W.eb, {
                                        inputStyle: Object.assign({}, A.mixins.consoleInput, {
                                            mt: 0,
                                            mr: 2
                                        }),
                                        label: p("posts.options.post.start"),
                                        labelStyle: Object.assign({
                                            m: 0,
                                            width: "unset"
                                        }, A.typography.SMALL_BODY_TEXT_DEFAULT),
                                        name: "postStart",
                                        variant: "standard"
                                    })
                                }), (0, y.jsx)(s.A, {
                                    sx: {
                                        width: 211
                                    },
                                    children: (0, y.jsx)(W.eb, {
                                        disableFuture: !1,
                                        inputStyle: Object.assign({}, A.mixins.consoleInput, {
                                            m: 0
                                        }),
                                        label: p("posts.options.post.end"),
                                        labelStyle: Object.assign({
                                            m: 0,
                                            width: "unset"
                                        }, A.typography.SMALL_BODY_TEXT_DEFAULT),
                                        name: "postEnd",
                                        variant: "standard"
                                    })
                                })]
                            })]
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                mt: 3,
                                mb: 2
                            },
                            children: [(0, y.jsx)(h.A, {
                                component: "span",
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(p("colors.are.based"))
                                }
                            }), (0, y.jsx)(h.A, {
                                component: "span",
                                sx: {
                                    ml: 1
                                },
                                variant: b.k_.BODY_TEXT_LINK,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(p("chosen.theme.colors"))
                                }
                            })]
                        }), (0, y.jsx)(Rt, {
                            content: S,
                            onBlur: C,
                            onChange: T
                        }), (0, y.jsx)(Bt, {
                            isPopupOpen: k,
                            onSubmit: L,
                            onClose: N
                        })]
                    })
                }))
            }

            function $t() {
                const t = (0, m.A)(),
                    n = (0, E.A)(t.breakpoints.down("sm")),
                    i = (0, E.A)(t.breakpoints.down(1100)),
                    {
                        t: a
                    } = (0, f.Bd)(),
                    l = (0, r.GV)(r.Pu),
                    o = (0, r.GV)(r.z$),
                    d = (0, r.GV)(r.jn),
                    {
                        message: c,
                        onCloseSnackbar: g,
                        onOpenSnackbar: x,
                        isSnackbarOpened: p
                    } = de(),
                    {
                        defaultValues: b,
                        filterType: A,
                        initialLoading: j,
                        isCreatingNewPost: S,
                        isLanguageDropdownDisabled: k,
                        isListLoading: _,
                        languages: v,
                        onCancelCreateNewPost: C,
                        onCreateNewPost: I,
                        onFilter: T,
                        onLanguageChange: L,
                        onPostDelete: N,
                        onPublish: w,
                        onSave: D,
                        onSelectItem: M,
                        onSort: O,
                        onUnPublish: H,
                        posts: P,
                        selectedPost: B,
                        selectedPostsLanguage: z,
                        selectedPostTypeItem: F,
                        setIsLanguageDropdownDisabled: R,
                        setSelectedPostTypeItem: U
                    } = Pt({
                        enabledLanguages: l,
                        onOpenSnackbar: x,
                        siteDefaultLanguage: d,
                        siteEnum: o
                    }),
                    {
                        isInfoModalOpened: $,
                        onCloseInfoModal: Y,
                        onOpenInfoModal: K
                    } = Pe();
                return j ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        height: 1
                    },
                    children: [!(B && i) && (0, y.jsx)(Ht, {
                        filterType: A,
                        isCreatingNewPost: S,
                        isLanguageDropdownDisabled: k,
                        isLoading: _,
                        items: P,
                        languages: v,
                        onCreateNewPost: I,
                        onFilter: T,
                        onLanguageChange: L,
                        onOpenInfoModal: K,
                        onPublish: w,
                        onSelectItem: M,
                        onSort: O,
                        onUnPublish: H,
                        selectedPost: B,
                        selectedPostsLanguage: z,
                        selectedPostTypeItem: F,
                        setSelectedPostTypeItem: U
                    }), B ? (0, y.jsx)(s.A, {
                        sx: {
                            width: 1,
                            display: "flex",
                            flexDirection: "column",
                            backgroundColor: "background.default"
                        },
                        children: null === b ? (0, y.jsx)(re, {}) : (0, y.jsx)(Ut, {
                            defaultValues: b,
                            isCreatingNewPost: S,
                            onBack: () => M(null),
                            onCancelCreateNewPost: C,
                            onPostDelete: N,
                            onPublish: w,
                            onSave: D,
                            postKey: B,
                            setIsLanguageDropdownDisabled: R,
                            siteDefaultLanguage: d
                        })
                    }) : !n && (0, y.jsx)(h.A, {
                        sx: {
                            alignItems: "center",
                            display: "flex",
                            height: 1,
                            width: 1,
                            justifyContent: "center",
                            backgroundColor: "background.default"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a("nothing.selected.title"))
                        }
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: $,
                        onCloseInfoModal: Y,
                        infoItems: Et,
                        title: "icons",
                        additionalTitle: "color.status",
                        colorInfoItems: Dt
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: p,
                        message: c,
                        onCloseSnackbar: g
                    })]
                })
            }

            function Yt({
                defaultValues: t,
                onBack: n,
                onPublish: i,
                onSave: a,
                pageKey: o
            }) {
                const {
                    t: r
                } = (0, f.Bd)(), d = (0, m.A)(), c = (0, E.A)(d.breakpoints.down("sm")), {
                    editDefault: g,
                    editorData: x,
                    isDirty: p,
                    isLink: A,
                    methods: j,
                    onBlur: S,
                    onCancel: k,
                    onChange: _,
                    onSubmit: v,
                    onSaveAsDraft: C
                } = function({
                    defaultValues: t,
                    onPublish: n,
                    onSave: i,
                    pageKey: s
                }) {
                    const a = (0, G.mN)({
                            defaultValues: t
                        }),
                        {
                            control: o,
                            watch: r,
                            setValue: d,
                            getValues: c,
                            reset: m
                        } = a,
                        {
                            isDirty: h
                        } = (0, G.lN)({
                            control: o
                        }),
                        g = (0, l.useMemo)((() => u.NN.sanitizeHtml(t.value)), [t.value]),
                        [x, p] = (0, l.useState)(g),
                        [b, f] = (0, l.useState)(!1),
                        {
                            is_in_footer: y
                        } = r(),
                        A = (0, l.useCallback)((t => {
                            d("value", t, {
                                shouldDirty: !0
                            })
                        }), [d]),
                        j = (0, l.useCallback)((() => {
                            p(c("value"))
                        }), [c]),
                        S = (0, l.useCallback)((() => {
                            m(t), p(g)
                        }), [t, m, g]),
                        k = (0, l.useCallback)((() => i(s, c(), m)), [i, c, s, m]);
                    return {
                        editDefault: b,
                        editorData: x,
                        isDirty: h,
                        isLink: y,
                        methods: a,
                        onBlur: j,
                        onCancel: S,
                        onChange: A,
                        onSubmit: (0, l.useCallback)((t => {
                            n(s, t, m)
                        }), [n, s, m]),
                        onSaveAsDraft: k,
                        setEditDefault: f
                    }
                }({
                    defaultValues: t,
                    onPublish: i,
                    onSave: a,
                    pageKey: o
                });
                return (0, y.jsx)(G.Op, Object.assign({}, j, {
                    children: (0, y.jsxs)(W.lV, {
                        header: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                justifyContent: c ? "space-between" : "flex-end",
                                m: d.spacing(2, 1.5, 0, 1.5)
                            },
                            children: [c && (0, y.jsx)(O.A, {
                                onClick: n,
                                children: (0, y.jsx)(ze.A, {
                                    sx: {
                                        color: "common.black"
                                    }
                                })
                            }), (0, y.jsx)(W.LT, {
                                wrapperStyles: {
                                    boxSizing: "border-box",
                                    justifyContent: "flex-end",
                                    p: 0,
                                    m: 0,
                                    gap: 1.5
                                },
                                primaryButtonStyles: {
                                    width: "fit-content"
                                },
                                secondaryButtonStyles: {
                                    width: "fit-content"
                                },
                                primaryButtonTextKey: "publish",
                                isPrimaryButtonVisible: !g,
                                primaryButtonDataTestId: "sections-content-save",
                                secondaryButtonTextKey: g ? "save" : "save-as-draft",
                                secondaryButtonDisabled: !p,
                                onSecondaryButtonClick: C,
                                secondaryButtonDataTestId: "sections-content-save-as-draft",
                                children: p && (0, y.jsx)(H.A, {
                                    "data-test-id": "sections-content-cancel",
                                    onClick: k,
                                    children: (0, y.jsx)(h.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(r("cancel"))
                                        }
                                    })
                                })
                            })]
                        }),
                        onSubmit: v,
                        bodyWrapperStyles: {
                            m: 2
                        },
                        children: [(0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start"
                            },
                            children: [(0, y.jsx)(W.ZQ, {
                                "data-test-id": "sections-page-title",
                                id: "sections-page-title",
                                inputStyles: {
                                    width: c ? 1 : "initial"
                                },
                                labelStyle: {
                                    m: 0
                                },
                                name: "title",
                                textFieldLabel: r("title"),
                                variant: "standard"
                            }, "title"), (0, y.jsxs)(s.A, {
                                sx: Object.assign({
                                    display: "flex",
                                    height: 100,
                                    width: 1
                                }, c && {
                                    flexDirection: "column",
                                    height: 1,
                                    mt: 2
                                }),
                                children: [(0, y.jsx)(W.$, {
                                    "data-test-id": "sections-page-url",
                                    label: r("page.use.external.link"),
                                    labelPlacement: "start",
                                    labelSx: {
                                        m: 0,
                                        justifyContent: "space-between"
                                    },
                                    name: "is_in_footer"
                                }, "is_in_footer"), A && (0, y.jsx)(W.ZQ, {
                                    "data-test-id": "sections-page-url",
                                    helperText: r("page.website.hint"),
                                    id: "sections-page-url",
                                    inputStyles: Object.assign({
                                        ml: 4
                                    }, c && {
                                        width: 1,
                                        ml: 0
                                    }),
                                    name: "url",
                                    textFieldLabel: r("page.website.link"),
                                    variant: "standard"
                                }, "url")]
                            })]
                        }), !A && (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsxs)(s.A, {
                                sx: {
                                    mb: 4
                                },
                                children: [(0, y.jsx)(h.A, {
                                    component: "span",
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r("colors.are.based"))
                                    }
                                }), (0, y.jsx)(h.A, {
                                    component: "span",
                                    sx: {
                                        ml: 1
                                    },
                                    variant: b.k_.BODY_TEXT_LINK,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r("chosen.theme.colors"))
                                    }
                                })]
                            }), (0, y.jsx)(Rt, {
                                content: x,
                                onBlur: S,
                                onChange: _
                            })]
                        })]
                    })
                }))
            }

            function Kt({
                disabled: t,
                onSort: n,
                onFilter: i
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), l = (0, m.A)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        p: l.spacing(1, 2),
                        display: "flex",
                        justifyContent: "space-between"
                    },
                    children: [(0, y.jsx)(Ye, {
                        "data-test-id": "sort-button",
                        disabled: t,
                        icon: $e.A,
                        label: a("sort"),
                        tooltip: a("sort"),
                        onItemClick: n,
                        defaultSelectedId: It[0].id,
                        options: It
                    }), (0, y.jsx)(Ye, {
                        "data-test-id": "filter-button",
                        disabled: t,
                        icon: Ue.A,
                        label: a("filter"),
                        tooltip: a("filter"),
                        onItemClick: i,
                        options: Tt
                    })]
                })
            }

            function Vt({
                onClick: t,
                onPublish: n,
                onUnPublish: i,
                published: s,
                selected: a,
                title: o,
                updatedAt: r,
                uptodate: d
            }) {
                const {
                    t: c
                } = (0, f.Bd)(), m = (0, l.useMemo)((() => (0, nt.A)(new Date(r), v)), [r]);
                return (0, y.jsx)(g.Ay, {
                    sx: {
                        cursor: "pointer",
                        height: 52,
                        "& div:nth-of-type(2)": {
                            right: 4
                        }
                    },
                    disablePadding: !0,
                    secondaryAction: (0, y.jsxs)(it.A, {
                        direction: "row",
                        spacing: .5,
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c(s ? "unpublish" : "publish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: s ? i : n,
                                "aria-label": "publish",
                                size: "small",
                                children: (0, y.jsx)(st.A, {
                                    fontSize: "small",
                                    component: s ? Ge.A : Xe.A
                                })
                            })
                        }), s && !d && (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c("republish"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                onClick: n,
                                "aria-label": "republish",
                                size: "small",
                                children: (0, y.jsx)(lt.A, {
                                    fontSize: "small"
                                })
                            })
                        }), (0, y.jsx)(O.A, {
                            disableRipple: !0,
                            disableFocusRipple: !0,
                            "aria-label": "info",
                            size: "small",
                            color: s ? d ? "success" : "warning" : "error",
                            children: (0, y.jsx)(Oe.A, {
                                fontSize: "small"
                            })
                        })]
                    }),
                    children: (0, y.jsxs)(at.A, {
                        sx: {
                            "&:hover": {
                                backgroundColor: "grey.300"
                            },
                            "&:focus": {
                                backgroundColor: "grey.100"
                            },
                            pl: 1
                        },
                        selected: a,
                        onClick: t,
                        children: [(0, y.jsx)(st.A, {
                            sx: {
                                visibility: s ? "initial" : "hidden"
                            },
                            component: a ? Ke.A : Ve.A,
                            color: "disabled"
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(o)
                                }
                            }),
                            children: (0, y.jsx)(x.A, {
                                sx: {
                                    "& *": {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        width: 165,
                                        whiteSpace: "nowrap",
                                        m: 0,
                                        pl: 1
                                    }
                                },
                                primary: o,
                                secondary: null != m ? m : null
                            })
                        })]
                    })
                })
            }

            function Xt({
                filterType: t,
                isLoading: n,
                items: i,
                language: a,
                languages: l,
                onFilter: o,
                onLanguageChange: r,
                onOpenInfoModal: d,
                onPublish: c,
                onSelectItem: g,
                onSort: x,
                onUnPublish: p,
                selectedPage: A
            }) {
                const j = (0, m.A)(),
                    S = (0, E.A)(j.breakpoints.down("sm")),
                    {
                        t: _
                    } = (0, f.Bd)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        backgroundColor: "grey.50",
                        display: "flex",
                        flexDirection: "column",
                        flexShrink: 0,
                        width: S ? 1 : 320,
                        height: 1
                    },
                    children: [(0, y.jsx)(le, {
                        headerStyles: {
                            height: k,
                            mb: 0
                        },
                        rightSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(Ye, {
                                "data-test-id": "sections-languages-button",
                                defaultSelectedId: a,
                                buttonStyles: {
                                    color: "common.white",
                                    minWidth: 0,
                                    p: 1,
                                    width: "fit-content"
                                },
                                icon: Re.A,
                                tooltip: _("languages"),
                                onItemClick: r,
                                options: l
                            }), (0, y.jsx)(ae, {
                                icon: _e.A,
                                onClick: d
                            })]
                        }),
                        title: _("pages.list.title")
                    }), (0, y.jsx)(Kt, {
                        disabled: n,
                        onSort: x,
                        onFilter: o
                    }), n ? (0, y.jsx)(re, {}) : (0, y.jsx)(ke.A, {
                        dense: !0,
                        sx: {
                            overflowY: "auto",
                            p: 0
                        },
                        children: i && 0 !== i.length ? i.map((({
                            title: t,
                            key: n,
                            published: i,
                            updated_at: s,
                            uptodate: a
                        }) => (0, y.jsx)(Vt, {
                            onClick: () => g(n),
                            onPublish: () => c(n),
                            onUnPublish: () => p(n),
                            published: i,
                            selected: A === n,
                            title: t,
                            updatedAt: s,
                            uptodate: a
                        }, n))) : (0, y.jsx)(h.A, {
                            component: "div",
                            variant: b.k_.SUBTEXT,
                            sx: {
                                textAlign: "center",
                                p: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(_(t ? "no-pages-in-filter" : "no-pages-yet"))
                            }
                        })
                    })]
                })
            }

            function Gt({
                enabledLanguages: t,
                onOpenSnackbar: n,
                siteDefaultLanguage: i
            }) {
                const [s, a] = (0, l.useState)(null), [o, r] = (0, l.useState)(!1), [d, c] = (0, l.useState)(!1), [u, m] = (0, l.useState)(!1), [h, g] = (0, l.useState)(null != i ? i : "en_US"), [x, p] = (0, l.useState)(null), {
                    onFilter: b,
                    onSort: f,
                    aggregatedPages: y,
                    filterType: A
                } = function({
                    pages: t
                }) {
                    const [n, i] = (0, l.useState)(vt.TITLE), [s, a] = (0, l.useState)(null), o = (0, l.useCallback)((t => i(t)), []), r = (0, l.useCallback)((t => a(t)), []), d = (0, l.useMemo)((() => t ? t.sort(((t, i) => n === vt.TITLE ? t[n].localeCompare(i[n]) : i[n].localeCompare(t[n]))).filter((t => {
                        switch (s) {
                            case Ct.PUBLISHED:
                                return t.published && t.uptodate;
                            case Ct.OUTDATED:
                                return t.published && !t.uptodate;
                            case Ct.UNPUBLISHED:
                                return !t.published;
                            default:
                                return !0
                        }
                    })) : null), [n, t, s]);
                    return {
                        filterType: s,
                        onSort: o,
                        onFilter: r,
                        aggregatedPages: d
                    }
                }({
                    pages: s
                }), j = (0, l.useCallback)((t => Object.assign({}, t, {
                    is_in_footer: t.is_in_footer ? 1 : 0,
                    value: window.btoa(encodeURIComponent(t.value).replace(/%([0-9A-F]{2})/g, ((t, n) => String.fromCharCode(parseInt("0x" + n)))))
                })), []), S = (0, l.useCallback)(((t, n) => Z.di.getPageContent(t, n).then((t => {
                    if (t) {
                        const {
                            value: n,
                            title: i,
                            is_in_footer: s,
                            url: a
                        } = t;
                        p({
                            value: decodeURIComponent(window.atob(null != n ? n : "").split("").map((t => "%" + ("00" + t.charCodeAt(0).toString(16)).slice(-2))).join("")),
                            title: i,
                            is_in_footer: !!s,
                            url: null != a ? a : ""
                        })
                    }
                }))), []), k = (0, l.useCallback)((t => Z.di.getPages(t).then((t => {
                    const n = null != t ? t : [];
                    return a(n), n
                }))), []), _ = (0, l.useCallback)((t => {
                    c(!0), Z.di.pagePublish(t, h).then((() => k(h))).then((() => {
                        n("page.published"), c(!1)
                    })).catch((() => c(!1)))
                }), [n, h, k]), v = (0, l.useCallback)(((t, i, s) => {
                    c(!0), Z.di.savePageContent(j(i), t, h).then((() => Z.di.pagePublish(t, h))).then((() => k(h))).then((() => {
                        p(i), s(i), n("page.published")
                    })).finally((() => c(!1)))
                }), [k, n, h, j]), C = (0, l.useCallback)(((t, i, s) => {
                    c(!0), Z.di.savePageContent(j(i), t, h).then((() => k(h))).then((() => {
                        p(i), s(i), n("success.saved.page.as.draft")
                    })).finally((() => c(!1)))
                }), [n, h, j, k]), I = (0, l.useCallback)((t => {
                    c(!0), Z.di.pageUnpublish(t, h).then((() => k(h))).then((() => {
                        n("page.unpublished"), c(!1)
                    })).catch((() => c(!1)))
                }), [n, h, k]), T = (0, l.useCallback)((t => {
                    g(t)
                }), []), {
                    onSelectItem: L,
                    selectedPage: N
                } = function({
                    language: t,
                    loadPageContent: n,
                    resetContent: i
                }) {
                    const [s, a] = (0, l.useState)(null);
                    return (0, l.useEffect)((() => {
                        i(null), s && n(s, t)
                    }), [i, s, n, t]), {
                        selectedPage: s,
                        onSelectItem: a
                    }
                }({
                    language: h,
                    loadPageContent: S,
                    resetContent: p
                });
                (0, l.useEffect)((() => {
                    s || (r(!0), k(h).finally((() => r(!1))))
                }), [s, k, h]), (0, l.useEffect)((() => {
                    m(!0), c(!0), k(h).finally((() => {
                        c(!1), m(!1)
                    }))
                }), [k, h]), (0, l.useEffect)((() => {
                    !N || null != s && s.find((t => t.key === N)) || L(null)
                }), [s, N, L]);
                const w = (0, l.useMemo)((() => {
                    var n;
                    return null != (n = null == t ? void 0 : t.map((t => ({
                        id: t,
                        nameKey: `lang.${t}`
                    })))) ? n : []
                }), [t]);
                return {
                    defaultValues: x,
                    filterType: A,
                    initialLoading: o,
                    isContentLoading: u,
                    isListLoading: d,
                    language: h,
                    languages: w,
                    onFilter: b,
                    onLanguageChange: T,
                    onPublish: v,
                    onQuickPublish: _,
                    onSave: C,
                    onSelectItem: L,
                    onSort: f,
                    onUnPublish: I,
                    pages: y,
                    selectedPage: N
                }
            }

            function Wt() {
                const t = (0, r.GV)(r.jn),
                    n = (0, m.A)(),
                    i = (0, E.A)(n.breakpoints.down("sm")),
                    {
                        t: a
                    } = (0, f.Bd)(),
                    l = (0, r.GV)(r.Pu),
                    {
                        message: o,
                        onCloseSnackbar: d,
                        onOpenSnackbar: c,
                        isSnackbarOpened: g
                    } = de(),
                    {
                        defaultValues: x,
                        filterType: p,
                        initialLoading: b,
                        isContentLoading: A,
                        isListLoading: j,
                        language: S,
                        languages: k,
                        onFilter: _,
                        onLanguageChange: v,
                        onPublish: C,
                        onQuickPublish: I,
                        onSave: T,
                        onSelectItem: L,
                        onSort: N,
                        onUnPublish: w,
                        pages: D,
                        selectedPage: M
                    } = Gt({
                        onOpenSnackbar: c,
                        enabledLanguages: l,
                        siteDefaultLanguage: t
                    }),
                    {
                        isInfoModalOpened: O,
                        onCloseInfoModal: H,
                        onOpenInfoModal: P
                    } = Pe();
                return b ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        height: 1
                    },
                    children: [M && i ? null : (0, y.jsx)(Xt, {
                        filterType: p,
                        isLoading: j,
                        items: D,
                        language: S,
                        languages: k,
                        onFilter: _,
                        onLanguageChange: v,
                        onOpenInfoModal: P,
                        onPublish: I,
                        onSelectItem: L,
                        onSort: N,
                        onUnPublish: w,
                        selectedPage: M
                    }), M ? (0, y.jsx)(s.A, {
                        sx: {
                            width: 1,
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: null === x || A ? (0, y.jsx)(re, {}) : (0, y.jsx)(Yt, {
                            defaultValues: x,
                            onBack: () => L(null),
                            onPublish: C,
                            onSave: T,
                            pageKey: M
                        })
                    }) : !i && (0, y.jsx)(h.A, {
                        sx: {
                            alignItems: "center",
                            display: "flex",
                            height: 1,
                            width: 1,
                            justifyContent: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a("nothing.selected.title"))
                        }
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: O,
                        onCloseInfoModal: H,
                        infoItems: Lt,
                        title: "icons",
                        additionalTitle: "color.status",
                        colorInfoItems: Nt
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: g,
                        onCloseSnackbar: d,
                        message: o
                    })]
                })
            }
            const Qt = {
                title: "",
                description: "",
                keywords: "",
                brand: "",
                language: ""
            };
            var Zt = i(32289);

            function qt({
                name: t,
                length: n,
                label: i,
                textFieldLabel: s,
                errorMessage: a,
                validation: l
            }) {
                const o = (0, m.A)();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(W.ZQ, {
                        "data-test-id": `${t}-input`,
                        id: `${t}-input`,
                        labelStyle: Object.assign({}, o.typography.h3, {
                            m: o.spacing(2, 0, 5, 0),
                            width: 1
                        }),
                        textFieldLabel: s,
                        name: t,
                        variant: "standard",
                        "aria-describedby": "error-text",
                        inputBaseProps: {
                            maxLength: 255
                        },
                        inputProps: {
                            error: !!a,
                            multiline: !0,
                            maxRows: 4
                        },
                        inputStyles: {
                            width: 1,
                            "& > *": {
                                height: "fit-content"
                            }
                        },
                        label: i,
                        validate: l
                    }), (0, y.jsxs)(Zt.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 2
                        },
                        "data-test-id": `${t}-input-helper-text`,
                        component: "div",
                        id: "error-text",
                        children: [(0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                            sx: {
                                color: "error.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(null != a ? a : "")
                            }
                        }), (0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                            children: `${n}/255`
                        })]
                    })]
                })
            }
            const Jt = [{
                title: "title",
                subtitle: "site.title.info"
            }, {
                title: "description",
                subtitle: "site.description.info"
            }, {
                title: "keywords",
                subtitle: "site.keyword.info"
            }, {
                title: "default.language",
                subtitle: "default.language.info"
            }];

            function en() {
                var t;
                const {
                    t: n
                } = (0, f.Bd)(), i = (0, m.A)(), {
                    onOpenSnackbar: a,
                    message: o,
                    isSnackbarOpened: r,
                    onCloseSnackbar: d
                } = de(), {
                    saveInProgress: c,
                    formMethods: g,
                    initialLoading: x,
                    saveSettings: p,
                    enabledLanguages: A,
                    titleValidation: j
                } = function({
                    onOpenSnackbar: t
                }) {
                    const {
                        t: n
                    } = (0, f.Bd)(), [i, s] = (0, l.useState)(!1), [a, o] = (0, l.useState)(!1), [r, d] = (0, l.useState)([]), c = (0, G.mN)({
                        defaultValues: Qt
                    }), u = (0, l.useCallback)((async () => {
                        await Z.di.getSettings().then((t => {
                            if (t) {
                                var n, i, s, a, l;
                                c.reset({
                                    title: null != (n = t["html.title"]) ? n : Qt.title,
                                    description: null != (i = t["html.description"]) ? i : Qt.description,
                                    keywords: null != (s = t["html.keywords"]) ? s : Qt.keywords,
                                    brand: null != (a = t["site.brand"]) ? a : Qt.brand,
                                    language: null != (l = t["site.defaultLanguage"]) ? l : Qt.language
                                });
                                const o = JSON.parse(t["site.enabledLanguages"]).map((t => ({
                                    textKey: "lang." + t,
                                    value: t,
                                    disabled: !1
                                })));
                                d(o)
                            }
                        }))
                    }), [c]), m = (0, l.useCallback)((({
                        title: n,
                        description: i,
                        keywords: s,
                        brand: a,
                        language: l
                    }) => {
                        o(!0), Z.di.putSettings({
                            "html.title": n,
                            "html.description": i,
                            "html.keywords": s,
                            "site.brand": a,
                            "site.defaultLanguage": l
                        }).then((() => u())).then((() => {
                            t("save.success")
                        })).finally((() => o(!1)))
                    }), [u, t]);
                    (0, l.useEffect)((() => {
                        s(!0), u().finally((() => s(!1)))
                    }), [u]);
                    const h = (0, l.useMemo)((() => ({
                        required: n("validation.error.fieldRequired")
                    })), [n]);
                    return {
                        saveInProgress: a,
                        formMethods: c,
                        initialLoading: i,
                        saveSettings: m,
                        enabledLanguages: r,
                        titleValidation: h
                    }
                }({
                    onOpenSnackbar: a
                }), {
                    isInfoModalOpened: S,
                    onCloseInfoModal: _,
                    onOpenInfoModal: v
                } = Pe();
                if (x) return (0, y.jsx)(re, {});
                const {
                    formState: C,
                    watch: I
                } = g, {
                    title: T,
                    description: L,
                    brand: N,
                    keywords: w
                } = I();
                return (0, y.jsxs)(G.Op, Object.assign({}, g, {
                    children: [(0, y.jsxs)(W.lV, {
                        "data-test-id": "settings-form",
                        header: (0, y.jsx)(le, {
                            title: n("nav.general"),
                            headerStyles: {
                                height: k
                            },
                            rightSideChildren: (0, y.jsxs)(y.Fragment, {
                                children: [(0, y.jsx)(ae, {
                                    icon: _e.A,
                                    onClick: v,
                                    wrapperStyles: {
                                        mr: 1
                                    }
                                }), (0, y.jsx)(W.LT, {
                                    primaryButtonStyles: {
                                        width: 79,
                                        height: 32
                                    },
                                    primaryButtonDataTestId: "settings-form-save-button",
                                    primaryButtonTextKey: "save",
                                    primaryButtonDisabled: !C.isDirty,
                                    primaryButtonLoading: c
                                })]
                            })
                        }),
                        bodyWrapperStyles: {
                            px: 3
                        },
                        onSubmit: p,
                        children: [(0, y.jsx)(h.A, {
                            variant: "h3",
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(n("nav.settings.general"))
                            }
                        }), (0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            sx: {
                                display: "inline-block",
                                maxWidth: 700,
                                my: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(n("settings.general.description"))
                            }
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                width: 1,
                                maxWidth: 335
                            },
                            children: [(0, y.jsx)(qt, {
                                name: "title",
                                length: T.length,
                                textFieldLabel: `${n("title")} *`,
                                errorMessage: null == (t = C.errors) || null == (t = t.title) ? void 0 : t.message,
                                validation: j
                            }), (0, y.jsx)(qt, {
                                name: "description",
                                length: L.length,
                                textFieldLabel: n("description")
                            }), (0, y.jsx)(qt, {
                                name: "keywords",
                                length: w.length,
                                textFieldLabel: n("keywords")
                            }), (0, y.jsx)(qt, {
                                name: "brand",
                                length: N.length,
                                label: n("settings.brand")
                            }), (0, y.jsx)(W.FX, {
                                label: n("default.language"),
                                "data-test-id": "language-select",
                                id: "language-select",
                                items: A,
                                name: "language",
                                variant: "standard",
                                formControlStyles: {
                                    width: 1
                                },
                                labelStyles: Object.assign({}, i.typography.h3, {
                                    m: i.spacing(2, 0, 5, 0),
                                    width: 1
                                })
                            }), (0, y.jsx)(h.A, {
                                variant: "h3",
                                sx: {
                                    my: 3
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(n("settings.version.label"))
                                }
                            }), (0, y.jsx)(h.A, {
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml("2.361.0 2026.4.1.2.35 e8b92336")
                                }
                            })]
                        })]
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: r,
                        message: o,
                        onCloseSnackbar: d
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: S,
                        onCloseInfoModal: _,
                        infoItems: Jt
                    })]
                }))
            }

            function tn({
                selectedLink: t,
                link: n,
                onLinkClick: i,
                onDelete: s
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), o = (0, m.A)(), r = (0, E.A)(o.breakpoints.down("md")), [d, c] = (0, l.useState)(!1), {
                    icon: p,
                    uuid: A,
                    textKey: j,
                    url: S,
                    image: k
                } = n;
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(g.Ay, {
                        "data-test-id": `link-item-${A}`,
                        disablePadding: !0,
                        onClick: () => i(n),
                        sx: {
                            width: r ? "16.67%" : 1
                        },
                        secondaryAction: !!p && !r && (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(a("delete"))
                                }
                            }),
                            children: (0, y.jsx)(O.A, {
                                "data-test-id": `link-item-delete-button-${A}`,
                                "aria-label": "delete-image",
                                onClick: t => {
                                    t.stopPropagation(), c(!0)
                                },
                                size: "medium",
                                children: (0, y.jsx)(xt.A, {
                                    fontSize: "medium"
                                })
                            })
                        }),
                        children: (0, y.jsxs)(at.A, {
                            sx: {
                                "&:hover": {
                                    backgroundColor: "grey.300"
                                },
                                "&:focus": {
                                    backgroundColor: "grey.100"
                                },
                                justifyContent: "center"
                            },
                            selected: (null == t ? void 0 : t.uuid) === A,
                            children: [(0, y.jsx)(ve.A, {
                                "data-test-id": `link-item-icon-${A}`,
                                sx: {
                                    minWidth: r ? "" : 40
                                },
                                children: p ? (0, y.jsx)(Ie, {
                                    sx: {
                                        width: b.Ev.L,
                                        height: b.Ev.L
                                    },
                                    imagePath: `/images/console/social-icons/${p}.png`
                                }) : (0, y.jsx)(yt.A, {
                                    fontSize: "medium"
                                })
                            }), !r && (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(k || S || j || "")
                                    }
                                }),
                                children: (0, y.jsx)(x.A, {
                                    "data-test-id": `link-item-text-${A}`,
                                    sx: {
                                        "& *": {
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            width: 200,
                                            whiteSpace: "nowrap"
                                        }
                                    },
                                    primary: k || S || j || a("social-media.add.new")
                                })
                            })]
                        })
                    }), d && (0, y.jsx)(Ee, {
                        bodyKey: "image.delete.confirm",
                        onClose: () => c(!1),
                        onDelete: s
                    })]
                })
            }

            function nn({
                isStateChanged: t,
                links: n,
                selectedLink: i,
                onLinkClick: a,
                deleteLink: o,
                onPublish: r
            }) {
                const {
                    t: d
                } = (0, f.Bd)(), c = (0, m.A)(), g = (0, E.A)(c.breakpoints.down("md")), [x, p] = (0, l.useState)(!1);
                return (0, y.jsxs)(s.A, {
                    "data-test-id": "social-aside",
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        width: g ? 1 : 320,
                        minWidth: g ? 1 : 320,
                        backgroundColor: g ? "initial" : "grey.50"
                    },
                    children: [(0, y.jsx)(le, {
                        headerStyles: {
                            mb: 0
                        },
                        title: d("social-media.title"),
                        rightSideChildren: g && (0, y.jsx)(H.A, {
                            "data-test-id": "header-publish-button",
                            onClick: r,
                            variant: "contained",
                            size: "small",
                            disabled: !t,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(d("publish"))
                                }
                            })
                        })
                    }), (0, y.jsx)(ke.A, {
                        "data-test-id": "links-list",
                        sx: {
                            display: g ? "flex" : "block",
                            overflowY: "auto",
                            p: 0,
                            backgroundColor: "grey.50"
                        },
                        children: n.map((t => (0, y.jsx)(tn, {
                            selectedLink: i,
                            link: t,
                            onLinkClick: a,
                            onDelete: () => o(t)
                        }, t.uuid)))
                    }), g && (0, y.jsx)(H.A, {
                        "data-test-id": "delete-icon-button",
                        sx: {
                            m: c.spacing(2, 0, 0, 2)
                        },
                        onClick: () => p(!0),
                        variant: "outlined",
                        size: "small",
                        disabled: !(null != i && i.icon),
                        children: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(d("delete"))
                            }
                        })
                    }), x && i && (0, y.jsx)(Ee, {
                        bodyKey: "social-media.confirm.delete",
                        onClose: () => p(!1),
                        onDelete: () => o(i)
                    })]
                })
            }
            let sn = function(t) {
                return t.HYPERLINK = "hyperlink", t.QR_CODE = "qr_code", t
            }({});
            const an = [{
                iconName: "facebook",
                inputType: sn.HYPERLINK
            }, {
                iconName: "twitter",
                inputType: sn.HYPERLINK
            }, {
                iconName: "googleplus",
                inputType: sn.HYPERLINK
            }, {
                iconName: "linkedin",
                inputType: sn.HYPERLINK
            }, {
                iconName: "instagram",
                inputType: sn.HYPERLINK
            }, {
                iconName: "blogger",
                inputType: sn.HYPERLINK
            }, {
                iconName: "weibo",
                inputType: sn.HYPERLINK
            }, {
                iconName: "wechat",
                inputType: sn.QR_CODE
            }, {
                iconName: "youtube",
                inputType: sn.HYPERLINK
            }, {
                iconName: "yahoo",
                inputType: sn.HYPERLINK
            }, {
                iconName: "wikipedia",
                inputType: sn.HYPERLINK
            }, {
                iconName: "line",
                inputType: sn.QR_CODE
            }, {
                iconName: "mail",
                inputType: sn.HYPERLINK
            }, {
                iconName: "telegram",
                inputType: sn.HYPERLINK
            }, {
                iconName: "qq",
                inputType: sn.QR_CODE
            }];
            var ln = i(65823);
            const on = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                rn = /^[a-zA-Z0-9@:\-_]+(\.[a-zA-Z0-9@:\-_]+)+(:\d*)*([/?]\S*)*$/,
                dn = /^(http|https):\/\//;
            const cn = {
                url: "",
                icon: "",
                image: "",
                uuid: "",
                textKey: "",
                index: 0,
                inputType: null
            };

            function un({
                onOpenSnackbar: t
            }) {
                const {
                    t: n
                } = (0, f.Bd)(), [i, s] = (0, l.useState)(!0), [a, o] = (0, l.useState)(null), [r, d] = (0, l.useState)([]), [c, u] = (0, l.useState)(null), [m, h] = (0, l.useState)(null), [g, x] = (0, l.useState)(""), [p, b] = (0, l.useState)([]), y = (0, l.useCallback)(((t, n = (null == c ? void 0 : c.uuid)) => {
                    c && (u((n => n ? Object.assign({}, n, t) : null)), d((i => i.map((i => i.uuid === n ? Object.assign({}, i, t) : i)))))
                }), [c]), A = (0, l.useCallback)((t => {
                    h(t), y({
                        icon: t.iconName,
                        inputType: t.inputType,
                        textKey: t.inputType === sn.HYPERLINK ? n("social-media.add.url") : n("social-media.add.qr"),
                        url: "",
                        image: ""
                    })
                }), [n, y]), j = (0, l.useCallback)((t => {
                    x(t), y({
                        url: t
                    })
                }), [y]), S = (0, l.useCallback)((async () => {
                    const [t, n] = await Promise.all([Z.di.getSettings(), Z.di.getMedia()]);
                    if (t && n) {
                        const i = function(t, n) {
                            const i = [...new Array(6)].map((() => Object.assign({}, cn))),
                                s = n.map((t => t.key));
                            return Object.entries(t).forEach((([t, n]) => {
                                if (t.includes("socialMedia")) {
                                    var s;
                                    const a = Number(t.charAt(17)),
                                        l = null == (s = t.match(/url|icon|image/)) ? void 0 : s[0];
                                    "url" !== l && "icon" !== l && "image" !== l || (i[a][l] = n, i[a].index = a, i[a].uuid = (0, ln.A)())
                                }
                            })), i.map((t => !t.icon || t.image || t.url ? t.image && !s.includes(t.image) ? Object.assign({}, t, {
                                image: "",
                                icon: ""
                            }) : t : Object.assign({}, t, {
                                icon: ""
                            }))).sort(((t, n) => t.icon < n.icon ? 1 : -1))
                        }(t, n);
                        d(i), o(i), u(i[0])
                    }
                }), []);
                (0, l.useEffect)((() => {
                    S().then((() => s(!1)))
                }), [S]);
                const k = (0, l.useCallback)(((t, n) => {
                        const i = {
                            [`site.socialMedia.${n.index}.image`]: t,
                            [`site.socialMedia.${n.index}.icon`]: n.icon,
                            [`site.socialMedia.${n.index}.url`]: ""
                        };
                        Z.di.putSettings(i)
                    }), []),
                    _ = (0, l.useCallback)((n => Z.di.deleteMedia(n.image).then((() => {
                        k("", n), t("media.deleted")
                    }))), [t, k]),
                    v = (0, l.useCallback)((async t => (t.image && await _(t), y({
                        url: "",
                        icon: "",
                        image: "",
                        textKey: "",
                        inputType: null
                    }, t.uuid), Promise.resolve(u(null)))), [_, y]);
                (0, l.useEffect)((() => {
                    var t, n;
                    c ? (x(c.url), h(null != (t = an.find((t => t.iconName === c.icon))) ? t : null)) : (u(null != (n = r.find((t => t.icon))) ? n : r[0]), x(""), h(null))
                }), [r, c]);
                const C = (0, l.useCallback)((n => {
                        s(!0);
                        const i = {};
                        n.forEach((({
                            url: t,
                            icon: n,
                            image: s
                        }, a) => {
                            i[`site.socialMedia.${a}.url`] = t.replace(dn, ""), i[`site.socialMedia.${a}.icon`] = n, i[`site.socialMedia.${a}.image`] = s
                        })), Z.di.putSettings(i).then((() => S())).then((() => {
                            t("social-media.saved")
                        })).catch((t => {
                            if (460 === t.status) {
                                var i;
                                const s = Object.entries(JSON.parse(null == (i = t.data) ? void 0 : i.params)).map((([t]) => ({
                                    errorMessage: "Please input a valid hyperlink or email address.",
                                    link: n[Number(t.charAt(17))]
                                })));
                                b(s), u(s[0].link)
                            }
                        })).finally((() => s(!1)))
                    }), [S, t]),
                    I = (0, l.useCallback)((t => {
                        const n = function(t) {
                            const n = [];
                            return t.forEach((t => {
                                if (t.icon && t.inputType) {
                                    let i = "";
                                    if (t.inputType === sn.HYPERLINK)
                                        if (t.url.trim().length) {
                                            const n = t.url.replace(dn, "");
                                            on.test(n) || rn.test(n) || (i = "Please input a valid hyperlink or email address.")
                                        } else i = "social-media.error.empty-url";
                                    else t.image.trim().length || (i = "social-media.error.empty-image");
                                    i && n.push({
                                        errorMessage: i,
                                        link: t
                                    })
                                }
                            })), n
                        }(t);
                        return b(n), n.length && u(n[0].link), !n.length
                    }), []),
                    T = (0, l.useCallback)((() => {
                        I(r) && C(r)
                    }), [I, r, C]),
                    L = (0, l.useCallback)((t => _(t).then((() => y({
                        image: ""
                    })))), [_, y]),
                    N = (0, l.useMemo)((() => JSON.stringify(a) !== JSON.stringify(r)), [a, r]);
                return {
                    links: r,
                    isPageLoading: i,
                    selectedLink: c,
                    selectedIcon: m,
                    onLinkClick: t => u(t),
                    onIconClick: A,
                    hyperlinkValue: g,
                    onHyperlinkChange: j,
                    deleteLink: v,
                    onPublish: T,
                    errors: p,
                    isStateChanged: N,
                    updateLinks: y,
                    onDelete: L,
                    updateImageField: k
                }
            }

            function mn({
                selectedIcon: t,
                onIconClick: n
            }) {
                const {
                    t: i
                } = (0, f.Bd)(), a = (0, m.A)(), l = (0, E.A)(a.breakpoints.down("md"));
                return (0, y.jsx)(s.A, {
                    "data-test-id": "social-media-icons",
                    sx: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "start",
                        flexWrap: "wrap",
                        width: 1,
                        maxWidth: 700,
                        gap: 1
                    },
                    children: an.map((o => (0, y.jsxs)(s.A, {
                        "data-test-id": `social-media-icon-${o.iconName}`,
                        onClick: () => n(o),
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            gap: 1.5,
                            borderRadius: 2,
                            p: l ? a.spacing(1, 2) : a.spacing(2, 3),
                            boxShadow: "none",
                            backgroundColor: t === o ? "grey.100" : "",
                            "&:hover": {
                                backgroundColor: t === o ? "grey.100" : "grey.300"
                            }
                        },
                        children: [(0, y.jsx)(P.A, {
                            component: "img",
                            src: `images/console/social-icons/${o.iconName}.png`,
                            sx: {
                                width: b.Ev.L,
                                height: b.Ev.L
                            }
                        }), (0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(i(`social-media.icon.${o.iconName}`))
                            }
                        })]
                    }, o.iconName)))
                })
            }

            function hn({
                selectedIcon: t,
                selectedLink: n,
                hyperlinkValue: i,
                onHyperlinkChange: a,
                updateLinks: o,
                onDelete: r,
                updateImageField: d
            }) {
                const {
                    t: c
                } = (0, f.Bd)(), g = (0, m.A)(), x = (0, E.A)(g.breakpoints.down("md")), {
                    isModalOpen: p,
                    uploadError: A,
                    openModal: j,
                    closeModal: S,
                    onDrop: k,
                    validation: _,
                    isImageLoading: v
                } = function({
                    selectedLink: t,
                    selectedIcon: n,
                    updateLinks: i,
                    updateImageField: s
                }) {
                    const {
                        t: a
                    } = (0, f.Bd)(), [o, r] = (0, l.useState)(""), [d, c] = (0, l.useState)(!1), [u, m] = (0, l.useState)(!1), h = (0, l.useCallback)((t => t.map((({
                        file: t,
                        errors: n
                    }) => n.map((n => n.code === ut.O4.FileInvalidType ? a("media.error.invalidFile") : n.code === ut.O4.FileTooLarge ? a("media.error.maxSize", {
                        max: 1,
                        size: N(t.size)
                    }) : n.code === ut.O4.TooManyFiles ? n.message : null)))).reduce(((t, n) => t.concat(n)), [])), [a]), g = (0, l.useCallback)((n => {
                        r(""), n && (m(!0), Z.di.uploadMedia(n).then((() => {
                            i({
                                image: n.name
                            })
                        })).then((() => s(n.name, t))).catch((t => {
                            554 === (null == t ? void 0 : t.status) && r(a("media.file.exists"))
                        })).finally((() => m(!1))))
                    }), [t, a, s, i]);
                    return (0, l.useEffect)((() => {
                        (n || t) && r("")
                    }), [n, t]), {
                        isModalOpen: d,
                        uploadError: o,
                        closeModal: () => c(!1),
                        openModal: () => c(!0),
                        onDrop: g,
                        validation: h,
                        isImageLoading: u
                    }
                }({
                    selectedIcon: t,
                    selectedLink: n,
                    updateLinks: o,
                    updateImageField: d
                });
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        width: 1,
                        maxWidth: x ? 1 : 700
                    },
                    children: [t.inputType === sn.HYPERLINK ? (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(h.A, {
                            variant: "h3",
                            sx: {
                                my: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(c("social-media.hyperlink"))
                            }
                        }), (0, y.jsx)(ge.A, {
                            value: i,
                            id: "hyperlink-input",
                            label: c("social-media.hyperlink"),
                            placeholder: "https://...",
                            variant: "standard",
                            sx: Object.assign({}, g.mixins.consoleInput, {
                                width: 1,
                                maxWidth: 350,
                                mt: 0
                            }),
                            onChange: t => a(t.target.value),
                            InputLabelProps: {
                                shrink: !0
                            }
                        })]
                    }) : (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(h.A, {
                            variant: "h3",
                            sx: {
                                my: 3
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(c("social-media.qr"))
                            }
                        }), n.image ? (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [(0, y.jsx)(Ie, {
                                sx: {
                                    width: 170,
                                    height: 170
                                },
                                imagePath: `/media/${n.image}`
                            }), (0, y.jsx)(H.A, {
                                onClick: j,
                                variant: "outlined",
                                size: "small",
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(c("media-uploader.remove"))
                                    }
                                })
                            })]
                        }) : (0, y.jsx)(s.A, {
                            sx: {
                                width: 1,
                                height: 170
                            },
                            children: v ? (0, y.jsx)(re, {}) : (0, y.jsx)(ht, {
                                accept: "image/*",
                                description: c("media.upload.limit"),
                                message: c("media.drop.area"),
                                onDrop: k,
                                validation: _
                            })
                        })]
                    }), A && (0, y.jsx)(h.A, {
                        "data-test-id": "upload-error-text",
                        variant: b.k_.BODY_TEXT_DEFAULT,
                        sx: {
                            color: "error.main",
                            alignSelf: "center",
                            mt: 1
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(A)
                        }
                    }), p && (0, y.jsx)(Ee, {
                        title: "delete",
                        bodyKey: "media.delete.confirm",
                        onClose: S,
                        onDelete: () => r(n)
                    })]
                })
            }

            function gn({
                selectedLink: t,
                selectedIcon: n,
                isStateChanged: i,
                hyperlinkValue: a,
                errors: l,
                updateLinks: o,
                onPublish: r,
                onIconClick: d,
                onHyperlinkChange: c,
                onDelete: g,
                updateImageField: x
            }) {
                const p = (0, m.A)(),
                    {
                        t: A
                    } = (0, f.Bd)(),
                    j = (0, E.A)(p.breakpoints.down("md"));
                return (0, y.jsxs)(s.A, {
                    sx: {
                        flex: "1 1 auto",
                        m: p.spacing(2, 0),
                        overflowY: "auto",
                        p: p.spacing(1, 3)
                    },
                    children: [(0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 3
                        },
                        children: [(0, y.jsx)(h.A, {
                            sx: {
                                maxWidth: 700
                            },
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(A("social-media.instructions"))
                            }
                        }), !j && (0, y.jsx)(H.A, {
                            "data-test-id": "content-publish-button",
                            onClick: r,
                            variant: "contained",
                            size: "small",
                            disabled: !i,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(A("publish"))
                                }
                            })
                        })]
                    }), !!l.length && (0, y.jsx)(s.A, {
                        "data-test-id": "errors-block",
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                            mt: 2
                        },
                        children: l.map((({
                            errorMessage: t
                        }, n) => (0, y.jsx)(h.A, {
                            "data-test-id": `error-${n}-${t}`,
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            sx: {
                                color: "error.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(A(t))
                            }
                        }, n)))
                    }), (0, y.jsx)(h.A, {
                        variant: "h3",
                        sx: {
                            my: 3
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(A("social-media.choose.icon"))
                        }
                    }), (0, y.jsx)(mn, {
                        selectedIcon: n,
                        onIconClick: d
                    }), n && t && (0, y.jsx)(hn, {
                        selectedIcon: n,
                        selectedLink: t,
                        hyperlinkValue: a,
                        onHyperlinkChange: c,
                        updateLinks: o,
                        onDelete: g,
                        updateImageField: x
                    })]
                })
            }

            function xn() {
                const t = (0, m.A)(),
                    n = (0, E.A)(t.breakpoints.down("md")),
                    {
                        onOpenSnackbar: i,
                        isSnackbarOpened: l,
                        onCloseSnackbar: o,
                        message: r
                    } = de(),
                    {
                        links: d,
                        isPageLoading: c,
                        selectedLink: u,
                        selectedIcon: h,
                        onLinkClick: g,
                        onIconClick: x,
                        onHyperlinkChange: p,
                        hyperlinkValue: b,
                        deleteLink: f,
                        onPublish: A,
                        errors: j,
                        isStateChanged: S,
                        updateLinks: k,
                        onDelete: _,
                        updateImageField: v
                    } = un({
                        onOpenSnackbar: i
                    });
                return c ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        height: 1,
                        flexDirection: n ? "column" : "row"
                    },
                    children: [(0, y.jsx)(nn, {
                        deleteLink: f,
                        isStateChanged: S,
                        links: d,
                        onLinkClick: g,
                        onPublish: A,
                        selectedLink: u
                    }), (0, y.jsx)(gn, {
                        errors: j,
                        hyperlinkValue: b,
                        isStateChanged: S,
                        onDelete: _,
                        onHyperlinkChange: p,
                        onIconClick: x,
                        onPublish: A,
                        selectedIcon: h,
                        selectedLink: u,
                        updateImageField: v,
                        updateLinks: k
                    }), (0, y.jsx)(a.bN, {
                        dialogContentText: "error.lose.unsaved.changes",
                        isBlocking: S
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: l,
                        onCloseSnackbar: o,
                        message: r
                    })]
                })
            }
            var pn = i(84166),
                bn = i(38525);

            function fn({
                color: t,
                onChange: n
            }) {
                const {
                    value: i,
                    onOpen: s,
                    onClose: a,
                    isOpen: o,
                    onChangeHandler: r,
                    buttonRef: d
                } = function({
                    color: t,
                    onChange: n
                }) {
                    const i = (0, l.useRef)(null),
                        [s, a] = (0, l.useState)(t),
                        [o, r] = (0, l.useState)(!1),
                        d = (0, l.useCallback)((() => r(!0)), []),
                        c = (0, l.useCallback)((() => {
                            s && n(s), r(!1)
                        }), [n, s]),
                        u = (0, l.useCallback)((t => {
                            a(t.hex)
                        }), []);
                    return {
                        buttonRef: i,
                        isOpen: o,
                        onChangeHandler: u,
                        onClose: c,
                        onOpen: d,
                        value: s
                    }
                }({
                    color: t,
                    onChange: n
                });
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(O.A, {
                        ref: d,
                        size: "small",
                        onClick: s,
                        sx: {
                            p: 0
                        },
                        children: (0, y.jsx)(bn.A, {
                            sx: {
                                border: "1px solid",
                                borderColor: "grey.100",
                                borderRadius: "50%",
                                fill: t
                            }
                        })
                    }), o && (0, y.jsx)(B.A, {
                        MenuListProps: {
                            sx: {
                                padding: 0
                            }
                        },
                        anchorEl: d.current,
                        onClose: a,
                        open: !0,
                        children: (0, y.jsx)(pn.Xq, {
                            color: i,
                            onChange: r
                        })
                    })]
                })
            }

            function yn({
                name: t
            }) {
                const {
                    t: n
                } = (0, f.Bd)(), {
                    setValue: i,
                    watch: a
                } = (0, G.xW)(), l = a(t);
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        alignItems: "flex-end"
                    },
                    children: [(0, y.jsx)(fn, {
                        color: l,
                        onChange: n => i(t, n, {
                            shouldDirty: !0
                        })
                    }), (0, y.jsx)(W.ZQ, {
                        id: t,
                        inputStyles: {
                            ml: 1,
                            width: 1
                        },
                        name: t,
                        variant: "standard",
                        textFieldLabel: n(`theming.colors.${t}`)
                    })]
                })
            }
            let An = function(t) {
                return t.HOME = "home", t.ACTIVITY = "activity", t.EMAIL = "email", t.SAMPLES = "samples", t
            }({});
            const jn = [{
                    label: "Home",
                    value: An.HOME
                }, {
                    label: "Activity",
                    value: An.ACTIVITY
                }, {
                    label: "Email",
                    value: An.EMAIL
                }, {
                    label: "Samples",
                    value: An.SAMPLES
                }],
                Sn = {
                    "theming.section.ui": ["color-default", "color-primary", "color-accent", "color-warn"],
                    "theming.section.header": ["header-bg", "header-link-color", "header-text-color", "header-title-color"],
                    "theming.section.mobile-sidebar": ["sidebar-bg", "sidebar-text-color"],
                    "theming.section.ticker": ["ticker-bg", "ticker-text-color"],
                    "theming.section.page": ["page-bg", "home-viewport-bg", "viewport-bg", "portfolio-balance-box-bg", "page-link-color", "page-text-color", "page-alt-color"],
                    "theming.section.box": ["box-bg", "box-text-color"],
                    "theming.section.footer": ["footer-bg", "footer-link-color", "footer-text-color"],
                    "theming.section.email": ["email.header.bg-color", "email.footer.bg-color", "email.footer.text-color", "email.footer.email-color", "email.footer.link-color", "email.button.bg-color", "email.button.text-color", "email.body.link-color", "email.body.text-color"]
                };

            function kn({
                onSave: t,
                saveInProgress: n
            }) {
                const {
                    t: i
                } = (0, f.Bd)(), a = (0, m.A)(), o = (0, E.A)(a.breakpoints.down("md")), {
                    formState: r
                } = (0, G.xW)();
                return (0, y.jsx)(s.A, {
                    sx: {
                        width: o ? 1 : 320,
                        minWidth: 320,
                        backgroundColor: "grey.50",
                        height: o ? 400 : 1
                    },
                    children: (0, y.jsxs)(W.lV, {
                        "data-test-id": "theming-form",
                        header: (0, y.jsx)(le, {
                            headerStyles: {
                                height: k
                            },
                            title: i("theming.colours.title"),
                            rightSideChildren: (0, y.jsx)(W.LT, {
                                primaryButtonDataTestId: "theming-form-save-button",
                                primaryButtonDisabled: !r.isDirty,
                                primaryButtonLoading: n,
                                primaryButtonStyles: {
                                    width: 79,
                                    height: 32
                                },
                                primaryButtonTextKey: "save"
                            })
                        }),
                        bodyWrapperStyles: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 3,
                            p: 0,
                            mb: 1,
                            px: 2
                        },
                        onSubmit: t,
                        children: [(0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(i("css.editor.info.description"))
                            }
                        }), Object.entries(Sn).map((([t, n]) => (0, y.jsxs)(l.Fragment, {
                            children: [(0, y.jsx)(h.A, {
                                variant: b.k_.BODY_TEXT_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(i(t))
                                }
                            }), n.map((t => (0, y.jsx)(yn, {
                                name: t
                            }, t)))]
                        }, t)))]
                    })
                })
            }
            var _n = i(35478),
                vn = i(25402),
                Cn = i(41898),
                In = i(64065);

            function Tn() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, l.useMemo)((() => `${t("theming.section.header")} -\n    ${t("theming.colors.header-bg")}`), [t]), i = (0, l.useMemo)((() => `${t("theming.section.header")} -\n    ${t("theming.colors.header-link-color")}`), [t]), s = (0, l.useMemo)((() => `${t("theming.section.ticker")} -\n    ${t("theming.colors.ticker-bg")}, ${t("theming.colors.ticker-text-color")}`), [t]), a = (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.home-viewport-bg")}`), [t]);
                return {
                    header: n,
                    link: i,
                    ticker: s,
                    homeText: (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.page-text-color")}`), [t]),
                    homeAltText: (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.page-alt-color")}`), [t]),
                    homeLink: (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.page-link-color")}`), [t]),
                    home: a,
                    mainFooter: (0, l.useMemo)((() => `${t("theming.section.footer")} -\n    ${t("theming.colors.footer-bg")}`), [t]),
                    mainFooterText: (0, l.useMemo)((() => `${t("theming.section.footer")} -\n    ${t("theming.colors.footer-text-color")}`), [t]),
                    mainFooterLink: (0, l.useMemo)((() => `${t("theming.section.footer")} -\n    ${t("theming.colors.footer-link-color")}`), [t]),
                    emailHeader: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.header.bg-color")}`), [t]),
                    emailBodyText: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.body.text-color")}`), [t]),
                    emailBodyLink: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.body.link-color")}`), [t]),
                    emailButton: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.button.bg-color")}, ${t("theming.colors.email.button.text-color")}`), [t]),
                    emailFooter: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.footer.bg-color")}`), [t]),
                    emailFooterText: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.footer.text-color")}`), [t]),
                    emailFooterEmail: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.footer.email-color")}`), [t]),
                    emailFooterLink: (0, l.useMemo)((() => `${t("theming.section.email")} -\n    ${t("theming.colors.email.footer.link-color")}`), [t]),
                    page: (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.viewport-bg")}`), [t]),
                    pageLink: (0, l.useMemo)((() => `${t("theming.section.page")} -\n    ${t("theming.colors.page-link-color")}`), [t]),
                    box: (0, l.useMemo)((() => `${t("theming.section.box")} -\n    ${t("theming.colors.box-bg")}`), [t]),
                    boxText: (0, l.useMemo)((() => `${t("theming.section.box")} -\n    ${t("theming.colors.box-text-color")}`), [t]),
                    uiDefault: (0, l.useMemo)((() => `${t("theming.section.ui")} -\n    ${t("theming.colors.color-default")}`), [t]),
                    uiPrimary: (0, l.useMemo)((() => `${t("theming.section.ui")} -\n    ${t("theming.colors.color-primary")}`), [t]),
                    uiAccent: (0, l.useMemo)((() => `${t("theming.section.ui")} -\n    ${t("theming.colors.color-accent")}`), [t]),
                    uiWarn: (0, l.useMemo)((() => `${t("theming.section.ui")} -\n    ${t("theming.colors.color-warn")}`), [t]),
                    portfolio: (0, l.useMemo)((() => `${t("theming.colors.portfolio-balance-box-bg")}`), [t]),
                    portfolioTitle: (0, l.useMemo)((() => `${t("theming.colors.header-title-color")}`), [t]),
                    portfolioText: (0, l.useMemo)((() => `${t("theming.colors.header-text-color")}`), [t])
                }
            }
            const Ln = [{
                StartIcon: _n.A,
                textI18n: "theming.previews.home.header.portfolio"
            }, {
                StartIcon: vn.A,
                textI18n: "theming.previews.home.header.activity"
            }, {
                StartIcon: Cn.A,
                textI18n: "theming.previews.home.header.funds"
            }, {
                StartIcon: R.A,
                EndIcon: In.A
            }];

            function Nn() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, E.A)("(min-width: 900px) and (max-width: 1150px), (max-width: 650px)"), {
                    watch: i
                } = (0, G.xW)(), a = i(), {
                    header: l,
                    link: o
                } = Tn();
                return (0, y.jsx)(se.A, {
                    title: (0, y.jsx)(h.A, {
                        sx: {
                            font: "inherit"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(l)
                        }
                    }),
                    placement: "top-start",
                    children: (0, y.jsxs)(s.A, {
                        sx: {
                            backgroundColor: a["header-bg"],
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            height: 64,
                            width: 1,
                            px: 3,
                            boxSizing: "border-box"
                        },
                        children: [(0, y.jsx)(P.A, {
                            sx: {
                                width: 104
                            },
                            component: "img",
                            src: "images/console/logo-light.png"
                        }), (0, y.jsx)(s.A, {
                            sx: {
                                height: 1,
                                display: "flex",
                                alignItems: "center",
                                color: a["header-link-color"]
                            },
                            children: Ln.map((({
                                StartIcon: i,
                                textI18n: a,
                                EndIcon: l
                            }, r) => (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                placement: "top",
                                children: (0, y.jsxs)(s.A, {
                                    sx: {
                                        display: n && 0 !== r ? "none" : "flex",
                                        alignItems: "center",
                                        height: 1,
                                        px: 1,
                                        color: "inherit",
                                        "&:hover": {
                                            backgroundColor: "primary.dark"
                                        }
                                    },
                                    children: [(0, y.jsx)(i, {}), a && (0, y.jsx)(h.A, {
                                        sx: {
                                            color: "inherit"
                                        },
                                        variant: b.k_.BODY_TEXT_DEFAULT,
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(a && t(a))
                                        }
                                    }), !!l && (0, y.jsx)(l, {})]
                                })
                            }, r)))
                        })]
                    })
                })
            }

            function wn() {
                const t = (0, m.A)(),
                    n = (0, E.A)("(min-width: 900px) and (max-width: 1150px), (max-width: 650px)"),
                    {
                        watch: i
                    } = (0, G.xW)(),
                    s = i(),
                    {
                        ticker: a
                    } = Tn();
                return (0, y.jsx)(se.A, {
                    title: (0, y.jsx)(h.A, {
                        sx: {
                            font: "inherit"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a)
                        }
                    }),
                    placement: "bottom-start",
                    children: (0, y.jsxs)(h.A, {
                        variant: b.k_.BODY_TEXT_DEFAULT,
                        component: "div",
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            width: 1,
                            p: t.spacing(1, 3),
                            boxSizing: "border-box",
                            backgroundColor: s["ticker-bg"],
                            color: s["ticker-text-color"],
                            borderBottom: "1px solid",
                            borderColor: "grey.300"
                        },
                        children: [(0, y.jsx)(h.A, {
                            children: "ANX/BTC 0.0001413"
                        }), !n && (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(h.A, {
                                children: "LTC/BTC 0.00573"
                            }), (0, y.jsx)(h.A, {
                                children: "XRP/BTC 0.00001155"
                            })]
                        })]
                    })
                })
            }
            var En = i(24387);
            const Dn = ["theming.previews.activity.footer.fees", "theming.previews.activity.footer.security", "theming.previews.activity.footer.faq", "theming.previews.activity.footer.api", "theming.previews.activity.footer.copyright"];

            function Mn() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, E.A)("(min-width: 900px) and (max-width: 1050px), (max-width: 500px)");
                return (0, y.jsxs)(s.A, {
                    sx: {
                        mt: 2
                    },
                    children: [(0, y.jsx)(En.A, {}), (0, y.jsx)(s.A, {
                        sx: {
                            width: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            gap: 1,
                            p: 1,
                            backgroundColor: "transparent",
                            boxSizing: "border-box",
                            "& span:last-of-type": {
                                color: "grey.300",
                                border: "none"
                            },
                            "& span:nth-of-type(2n)": {
                                display: n ? "none" : "inline"
                            }
                        },
                        children: Dn.map((n => (0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                            sx: {
                                borderRight: "1px solid",
                                borderColor: "grey.300",
                                pr: 1
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(t(n))
                            }
                        }, n)))
                    })]
                })
            }
            var On = i(22122),
                Hn = i(97293),
                Pn = i(82210),
                Bn = i(74556),
                zn = i(4629);
            const Fn = ["theming.previews.activity.table.method", "theming.previews.activity.table.amount", "theming.previews.activity.table.fee", "theming.previews.activity.table.ccy", "theming.previews.activity.table.status", "theming.previews.activity.table.initiated"],
                Rn = [
                    ["theming.previews.activity.table.order-fill", "1.00000000", "0.00000000", "theming.previews.activity.table.btc", "theming.previews.activity.table.processed", "2015-12-27 20:57:49"],
                    ["theming.previews.activity.table.asset-transfer", "1.00000000", "0.00000000", "theming.previews.activity.table.btc", "theming.previews.activity.table.processed", "2015-12-18 15:32:20"],
                    ["theming.previews.activity.table.order-fill", "1.00000000", "0.00000000", "theming.previews.activity.table.btc", "theming.previews.activity.table.processed", "2015-12-12 17:37:29"],
                    ["theming.previews.activity.table.order-fill", "1.00000000", "0.00000000", "theming.previews.activity.table.btc", "theming.previews.activity.table.processed", "2015-12-07 18:07:19"]
                ];

            function Un() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, E.A)("(min-width: 900px) and (max-width: 1150px), (max-width: 650px)"), {
                    watch: i
                } = (0, G.xW)(), s = i();
                return (0, y.jsxs)(On.A, {
                    children: [(0, y.jsx)(Hn.A, {
                        children: (0, y.jsx)(Pn.A, {
                            sx: {
                                backgroundColor: "grey.300"
                            },
                            children: Fn.map((i => (0, y.jsx)(Bn.A, {
                                sx: {
                                    p: 1,
                                    wordBreak: "break-all",
                                    "&:nth-of-type(2n + 1)": {
                                        display: n ? "none" : ""
                                    }
                                },
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t(i))
                                    }
                                })
                            }, i)))
                        })
                    }), (0, y.jsx)(zn.A, {
                        children: Rn.map((i => (0, y.jsx)(Pn.A, {
                            sx: {
                                "&:last-child td, &:last-child th": {
                                    border: 0
                                },
                                "&:nth-of-type(2n)": {
                                    backgroundColor: "grey.100"
                                }
                            },
                            children: i.map((i => (0, y.jsx)(Bn.A, {
                                sx: {
                                    wordBreak: "break-all",
                                    color: s["box-text-color"],
                                    p: 1,
                                    "&:nth-of-type(2n + 1)": {
                                        display: n ? "none" : ""
                                    }
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t(i))
                                    }
                                })
                            }, i)))
                        }, i[5])))
                    })]
                })
            }

            function $n() {
                const {
                    t
                } = (0, f.Bd)(), {
                    watch: n
                } = (0, G.xW)(), i = n(), {
                    page: a,
                    box: l,
                    boxText: o
                } = Tn();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(Nn, {}), (0, y.jsx)(wn, {}), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a)
                            }
                        }),
                        placement: "top-end",
                        children: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                flexGrow: 1,
                                width: 1,
                                p: 1,
                                pb: 2,
                                boxSizing: "border-box",
                                backgroundColor: i["viewport-bg"]
                            },
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                placement: "top-start",
                                children: (0, y.jsxs)(s.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2,
                                        width: 1,
                                        p: 2,
                                        boxSizing: "border-box",
                                        backgroundColor: i["box-bg"]
                                    },
                                    children: [(0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(o)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: "h3",
                                            sx: {
                                                color: i["box-text-color"],
                                                my: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.activity.heading"))
                                            }
                                        })
                                    }), (0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(o)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: b.k_.BODY_TEXT_DEFAULT,
                                            sx: {
                                                color: i["box-text-color"]
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.previews.activity.content.para1"))
                                            }
                                        })
                                    }), (0, y.jsx)(Un, {})]
                                })
                            }), (0, y.jsx)(Mn, {})]
                        })
                    })]
                })
            }

            function Yn() {
                const {
                    t
                } = (0, f.Bd)(), {
                    watch: n
                } = (0, G.xW)(), i = n(), {
                    emailFooter: a,
                    emailFooterText: l,
                    emailFooterEmail: o,
                    emailFooterLink: r
                } = Tn();
                return (0, y.jsx)(se.A, {
                    title: (0, y.jsx)(h.A, {
                        sx: {
                            font: "inherit"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(a)
                        }
                    }),
                    children: (0, y.jsxs)(s.A, {
                        sx: {
                            backgroundColor: i.email.footer["bg-color"],
                            p: 2
                        },
                        children: [(0, y.jsxs)(s.A, {
                            sx: {
                                mb: 1
                            },
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["text-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.footer.chunk0"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["email-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_BOLD,
                                    children: "donotreply+oslsg@digitalmarkets.trade\xa0"
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["text-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.footer.chunk1"))
                                    }
                                })
                            })]
                        }), (0, y.jsxs)(s.A, {
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["text-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.footer.chunk2"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["link-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.footer.chunk3"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.footer["text-color"]
                                    },
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.footer.chunk4"))
                                    }
                                })
                            })]
                        })]
                    })
                })
            }

            function Kn() {
                const {
                    t
                } = (0, f.Bd)(), {
                    watch: n
                } = (0, G.xW)(), i = n(), {
                    emailHeader: a,
                    emailBodyText: l,
                    emailBodyLink: o,
                    emailButton: r
                } = Tn();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        maxWidth: 600
                    },
                    children: [(0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a)
                            }
                        }),
                        children: (0, y.jsx)(s.A, {
                            sx: {
                                width: 1,
                                height: 200,
                                backgroundColor: i.email.header["bg-color"],
                                p: 2,
                                boxSizing: "border-box"
                            },
                            children: (0, y.jsx)(P.A, {
                                component: "img",
                                sx: {
                                    width: 1,
                                    height: 1,
                                    objectFit: "contain"
                                },
                                src: "/imageskey/email-logo",
                                alt: "email-logo"
                            })
                        })
                    }), (0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                            p: 2,
                            color: i.email.body["text-color"]
                        },
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(l)
                                }
                            }),
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    color: "inherit"
                                },
                                variant: "h3",
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(t("theming.previews.email.body.chunk0"))
                                }
                            })
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(l)
                                }
                            }),
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    color: "inherit",
                                    wordBreak: "break-word"
                                },
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(t("theming.previews.email.body.chunk1"))
                                }
                            })
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(l)
                                }
                            }),
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    color: "inherit"
                                },
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(t("theming.previews.email.body.chunk2"))
                                }
                            })
                        }), (0, y.jsxs)(s.A, {
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: "inherit"
                                    },
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.body.chunk3"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: i.email.body["link-color"]
                                    },
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    children: "support@osl.com"
                                })
                            })]
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r)
                                }
                            }),
                            children: (0, y.jsx)(H.A, {
                                sx: {
                                    width: 250,
                                    alignSelf: "center",
                                    backgroundColor: i.email.button["bg-color"],
                                    color: i.email.button["text-color"],
                                    mt: 2,
                                    "&:hover": {
                                        backgroundColor: i.email.button["bg-color"]
                                    }
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.email.body.chunk4"))
                                    }
                                })
                            })
                        })]
                    }), (0, y.jsx)(Yn, {})]
                })
            }
            var Vn = i(32611);

            function Xn({
                text: t,
                link1: n,
                link2: i
            }) {
                const {
                    t: a
                } = (0, f.Bd)(), {
                    watch: l
                } = (0, G.xW)(), o = l(), {
                    mainFooterText: r,
                    mainFooterLink: d
                } = Tn();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        minWidth: "fit-content",
                        backgroundColor: o["footer-bg"]
                    },
                    children: [(0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(r)
                            }
                        }),
                        children: (0, y.jsx)(h.A, {
                            sx: {
                                color: o["footer-text-color"]
                            },
                            variant: b.k_.BODY_TEXT_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a(t))
                            }
                        })
                    }), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(d)
                            }
                        }),
                        children: (0, y.jsx)(h.A, {
                            sx: {
                                color: o["footer-link-color"]
                            },
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a(n))
                            }
                        })
                    }), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(d)
                            }
                        }),
                        children: (0, y.jsx)(h.A, {
                            sx: {
                                color: o["footer-link-color"]
                            },
                            variant: b.k_.BODY_TEXT_DEFAULT,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a(i))
                            }
                        })
                    })]
                })
            }

            function Gn() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, m.A)(), i = (0, E.A)("(min-width: 900px) and (max-width: 1150px), (max-width: 650px)"), {
                    watch: a
                } = (0, G.xW)(), l = a(), {
                    mainFooter: o,
                    mainFooterText: r
                } = Tn();
                return (0, y.jsx)(se.A, {
                    title: (0, y.jsx)(h.A, {
                        sx: {
                            font: "inherit"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(o)
                        }
                    }),
                    children: (0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 3,
                            p: n.spacing(2, 3),
                            backgroundColor: l["footer-bg"],
                            color: "common.white",
                            width: "100%",
                            boxSizing: "border-box"
                        },
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r)
                                }
                            }),
                            children: (0, y.jsx)(h.A, {
                                component: "div",
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                sx: {
                                    flexGrow: 1,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    display: "-webkit-box",
                                    WebkitLineClamp: 4,
                                    WebkitBoxOrient: "vertical",
                                    height: "5rem",
                                    color: l["footer-text-color"]
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(t("theming.previews.home.footer.disclaimer"))
                                }
                            })
                        }), !i && (0, y.jsx)(Xn, {
                            text: "theming.previews.home.footer.aboutus",
                            link1: "theming.previews.home.footer.aboutus",
                            link2: "theming.previews.home.footer.security"
                        }), (0, y.jsx)(Xn, {
                            text: "theming.previews.home.footer.help",
                            link1: "theming.previews.home.footer.tos",
                            link2: "theming.previews.home.footer.privacy"
                        })]
                    })
                })
            }

            function Wn() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, m.A)(), i = (0, E.A)(n.breakpoints.down("md")), {
                    watch: a
                } = (0, G.xW)(), l = a(), {
                    home: o,
                    homeText: r,
                    homeAltText: d,
                    homeLink: c
                } = Tn();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(Nn, {}), (0, y.jsx)(wn, {}), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(o)
                            }
                        }),
                        children: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                width: 1,
                                p: i ? 2 : 3,
                                flexGrow: 1,
                                textAlign: "center",
                                boxSizing: "border-box",
                                backgroundColor: l["home-viewport-bg"]
                            },
                            children: [(0, y.jsx)(Vn.A, {}), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r)
                                    }
                                }),
                                placement: "left",
                                children: (0, y.jsx)(h.A, {
                                    variant: "h3",
                                    sx: {
                                        mb: 2,
                                        color: l["page-text-color"]
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.home.heading"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(r)
                                    }
                                }),
                                placement: "bottom-start",
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    component: "div",
                                    sx: {
                                        width: 1,
                                        mb: 2,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: "vertical",
                                        height: "3.75rem",
                                        color: l["page-text-color"]
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.home.content.para1"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(d)
                                    }
                                }),
                                placement: "bottom-start",
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    sx: {
                                        width: 1,
                                        mb: 2,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 4,
                                        WebkitBoxOrient: "vertical",
                                        height: "5rem",
                                        color: l["page-alt-color"]
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.home.content.para2"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(c)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        color: l["page-link-color"]
                                    },
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.home.content.url"))
                                    }
                                })
                            })]
                        })
                    }), (0, y.jsx)(Gn, {})]
                })
            }

            function Qn({
                disabled: t,
                titleKey: n
            }) {
                const {
                    t: i
                } = (0, f.Bd)(), {
                    watch: a
                } = (0, G.xW)(), l = a(), {
                    uiDefault: o,
                    uiPrimary: r,
                    uiAccent: d,
                    uiWarn: c,
                    boxText: m
                } = Tn(), g = [{
                    tooltipTitle: o,
                    cssKey: "color-default",
                    textKey: "theming.previews.samples.buttons.default",
                    textColor: "grey.900"
                }, {
                    tooltipTitle: r,
                    cssKey: "color-primary",
                    textKey: "theming.previews.samples.buttons.primary",
                    textColor: "common.white"
                }, {
                    tooltipTitle: d,
                    cssKey: "color-accent",
                    textKey: "theming.previews.samples.buttons.accent",
                    textColor: "common.white"
                }, {
                    tooltipTitle: c,
                    cssKey: "color-warn",
                    textKey: "theming.previews.samples.buttons.warn",
                    textColor: "common.white"
                }];
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(m)
                            }
                        }),
                        children: (0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_BOLD,
                            sx: {
                                color: l["box-text-color"],
                                my: 1
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(i(n))
                            }
                        })
                    }), (0, y.jsx)(s.A, {
                        sx: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 1,
                            width: 1,
                            pl: 1
                        },
                        children: g.map((({
                            tooltipTitle: n,
                            cssKey: s,
                            textKey: a,
                            textColor: o
                        }) => t ? (0, y.jsx)(H.A, {
                            disabled: !0,
                            sx: {
                                width: "fit-content",
                                color: "common.default",
                                backgroundColor: l[s],
                                "&:hover": {
                                    backgroundColor: l[s]
                                }
                            },
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(i(a))
                                }
                            })
                        }, n) : (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(n)
                                }
                            }),
                            children: (0, y.jsx)(H.A, {
                                sx: {
                                    width: "fit-content",
                                    color: o,
                                    backgroundColor: l[s],
                                    "&:hover": {
                                        backgroundColor: l[s]
                                    }
                                },
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(i(a))
                                    }
                                })
                            })
                        }, n)))
                    })]
                })
            }

            function Zn() {
                const {
                    t
                } = (0, f.Bd)(), {
                    watch: n
                } = (0, G.xW)(), i = n(), {
                    portfolio: a,
                    portfolioText: l,
                    portfolioTitle: o,
                    boxText: r
                } = Tn();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(r)
                            }
                        }),
                        children: (0, y.jsx)(h.A, {
                            variant: b.k_.BODY_TEXT_BOLD,
                            sx: {
                                color: i["box-text-color"]
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(t("theming.previews.samples.portfolio"))
                            }
                        })
                    }), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a)
                            }
                        }),
                        children: (0, y.jsxs)(s.A, {
                            sx: {
                                backgroundColor: i["portfolio-balance-box-bg"],
                                display: "flex",
                                flexDirection: "column",
                                gap: 2,
                                width: 200,
                                p: 2,
                                borderRadius: 1
                            },
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_BOLD,
                                    sx: {
                                        color: i["header-title-color"]
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.samples.portfolio.title"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    sx: {
                                        color: i["header-text-color"]
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t("theming.previews.samples.portfolio.balance"))
                                    }
                                })
                            }), (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(l)
                                    }
                                }),
                                children: (0, y.jsxs)(h.A, {
                                    variant: b.k_.BODY_TEXT_DEFAULT,
                                    sx: {
                                        color: i["header-text-color"],
                                        width: 1,
                                        display: "flex",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, y.jsx)("span", {
                                        children: "\u0e3f0.00000123"
                                    }), (0, y.jsx)("span", {
                                        children: "BTC"
                                    })]
                                })
                            })]
                        })
                    })]
                })
            }

            function qn() {
                const {
                    t
                } = (0, f.Bd)(), {
                    watch: n
                } = (0, G.xW)(), i = n(), {
                    page: a,
                    pageLink: l,
                    box: o,
                    boxText: r
                } = Tn();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(Nn, {}), (0, y.jsx)(wn, {}), (0, y.jsx)(se.A, {
                        title: (0, y.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(a)
                            }
                        }),
                        placement: "top-end",
                        children: (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                flexGrow: 1,
                                width: 1,
                                p: 1,
                                pb: 2,
                                boxSizing: "border-box",
                                backgroundColor: i["viewport-bg"]
                            },
                            children: [(0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(o)
                                    }
                                }),
                                placement: "top-start",
                                children: (0, y.jsxs)(s.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2,
                                        width: 1,
                                        p: 2,
                                        boxSizing: "border-box",
                                        backgroundColor: i["box-bg"]
                                    },
                                    children: [(0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(r)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: "h3",
                                            sx: {
                                                color: i["box-text-color"],
                                                my: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.preview.samples"))
                                            }
                                        })
                                    }), (0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(r)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: b.k_.BODY_TEXT_DEFAULT,
                                            sx: {
                                                color: i["box-text-color"]
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.previews.samples.random-text"))
                                            }
                                        })
                                    }), (0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(r)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: b.k_.BODY_TEXT_DEFAULT,
                                            component: "div",
                                            sx: {
                                                width: 1,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                display: "-webkit-box",
                                                WebkitLineClamp: 3,
                                                WebkitBoxOrient: "vertical",
                                                height: "3.75rem",
                                                color: i["box-text-color"]
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.previews.home.content.para1"))
                                            }
                                        })
                                    }), (0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(r)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: b.k_.BODY_TEXT_DEFAULT,
                                            sx: {
                                                width: 1,
                                                mb: 2,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                display: "-webkit-box",
                                                WebkitLineClamp: 4,
                                                WebkitBoxOrient: "vertical",
                                                height: "5rem",
                                                color: i["box-text-color"]
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.previews.home.content.para2"))
                                            }
                                        })
                                    }), (0, y.jsx)(se.A, {
                                        title: (0, y.jsx)(h.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(l)
                                            }
                                        }),
                                        children: (0, y.jsx)(h.A, {
                                            variant: b.k_.BODY_TEXT_DEFAULT,
                                            sx: {
                                                color: i["page-link-color"]
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: u.NN.sanitizeHtml(t("theming.previews.home.content.url"))
                                            }
                                        })
                                    }), (0, y.jsx)(Qn, {
                                        disabled: !1,
                                        titleKey: "theming.previews.samples.buttons.enabled"
                                    }), (0, y.jsx)(Qn, {
                                        disabled: !0,
                                        titleKey: "theming.previews.samples.buttons.disabled"
                                    }), (0, y.jsx)(Zn, {})]
                                })
                            }), (0, y.jsx)(Mn, {})]
                        })
                    })]
                })
            }

            function Jn({
                selectedSample: t
            }) {
                return (0, y.jsx)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        flexGrow: 1,
                        minHeight: 1
                    },
                    children: (() => {
                        switch (t) {
                            case An.ACTIVITY:
                                return (0, y.jsx)($n, {});
                            case An.EMAIL:
                                return (0, y.jsx)(Kn, {});
                            case An.SAMPLES:
                                return (0, y.jsx)(qn, {});
                            default:
                                return (0, y.jsx)(Wn, {})
                        }
                    })()
                })
            }

            function ei() {
                const {
                    t
                } = (0, f.Bd)(), n = (0, m.A)(), i = (0, E.A)(n.breakpoints.down("md")), {
                    selectedSample: a,
                    onSampleSelectChange: o
                } = function() {
                    const [t, n] = (0, l.useState)(jn[0].value);
                    return {
                        selectedSample: t,
                        onSampleSelectChange: t => {
                            n(t)
                        },
                        setSelectedSample: n
                    }
                }();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        gap: 4,
                        p: i ? n.spacing(3, 2) : 3,
                        boxSizing: "border-box",
                        height: "fit-content",
                        minHeight: 1
                    },
                    children: [(0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            width: 1
                        },
                        children: [(0, y.jsx)(h.A, {
                            variant: "h3",
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(t("previews"))
                            }
                        }), (0, y.jsx)(jt.A, {
                            value: a,
                            onChange: t => o(t.target.value),
                            id: "sample-select",
                            variant: "standard",
                            sx: {
                                width: 150
                            },
                            children: jn.map((({
                                label: t,
                                value: n
                            }) => (0, y.jsx)(z.A, {
                                value: n,
                                children: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t)
                                    }
                                })
                            }, n)))
                        })]
                    }), (0, y.jsx)(Jn, {
                        selectedSample: a
                    })]
                })
            }
            var ti = i(83330),
                ni = i.n(ti);
            const ii = (t, n = "") => Object.entries(t).reduce(((t, [i, s]) => {
                const a = `${n}${n?".":""}${i}`;
                return Object.assign(t, s instanceof Object ? ii(s, a) : {
                    [a]: s
                })
            }), {});

            function si() {
                const t = (0, m.A)(),
                    n = (0, E.A)(t.breakpoints.down("md")),
                    {
                        onOpenSnackbar: i,
                        message: a,
                        isSnackbarOpened: o,
                        onCloseSnackbar: r,
                        type: d
                    } = de(),
                    {
                        isLoading: c,
                        css: u,
                        saveInProgress: h,
                        saveCss: g
                    } = function({
                        onOpenSnackbar: t
                    }) {
                        const [n, i] = (0, l.useState)(!1), [s, a] = (0, l.useState)(null), [o, r] = (0, l.useState)(!1), d = (0, l.useCallback)((n => {
                            i(!0);
                            const s = ni()(ii(n), (t => t));
                            Z.di.saveCss(s).then((() => {
                                a(s), t("css-editor.save")
                            })).catch((n => {
                                460 === n.status ? t("save.failed", J.ERROR) : n.data.message ? t(n.data.message, J.ERROR) : t(n.data, J.ERROR)
                            })).finally((() => i(!1)))
                        }), [t]);
                        return (0, l.useEffect)((() => {
                            r(!0), Z.di.getCurrentCss().then((t => {
                                t && a(t)
                            })).finally((() => r(!1)))
                        }), []), {
                            css: s,
                            isLoading: o,
                            saveCss: d,
                            saveInProgress: n
                        }
                    }({
                        onOpenSnackbar: i
                    }),
                    x = (0, G.mN)({
                        defaultValues: null != u ? u : {}
                    });
                return (0, l.useEffect)((() => {
                    x.reset(null != u ? u : {})
                }), [u, x]), c ? (0, y.jsx)(re, {}) : (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        flexDirection: n ? "column" : "row",
                        flexGrow: 1,
                        height: 1,
                        overflowY: "auto"
                    },
                    children: [(0, y.jsx)(xe.Provider, {
                        value: {
                            onOpenSnackbar: i
                        },
                        children: (0, y.jsxs)(G.Op, Object.assign({}, x, {
                            children: [(0, y.jsx)(kn, {
                                onSave: g,
                                saveInProgress: h
                            }), (0, y.jsx)(ei, {})]
                        }))
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: o,
                        message: a,
                        onCloseSnackbar: r,
                        type: d
                    })]
                })
            }
            const ai = [{
                icon: Ke.A,
                subtitle: "edit.content"
            }, {
                icon: Xe.A,
                subtitle: "publish"
            }, {
                icon: Re.A,
                subtitle: "choose.different.languages"
            }, {
                title: "in.staging",
                subtitle: "only.can.view.in.staging.mode"
            }, {
                title: "in.production",
                subtitle: "content.is.currently.show.in.live.pages"
            }];

            function li({
                disabledLanguages: t,
                enabledLanguages: n,
                isManageLanguageOpen: i,
                onClose: a,
                onLanguageDisable: l,
                onLanguageEnable: o
            }) {
                const r = (0, m.A)(),
                    {
                        t: d
                    } = (0, f.Bd)();
                return (0, y.jsxs)(we, {
                    "data-test-id": "language-popUp-content",
                    header: (0, y.jsx)(le, {
                        title: d("manage-languages.title"),
                        onClose: a,
                        headerStyles: {
                            position: "sticky",
                            height: 56
                        }
                    }),
                    isOpen: i,
                    onClose: a,
                    popUpStyles: {
                        position: "relative",
                        width: 380,
                        maxHeight: "75vh"
                    },
                    children: [(0, y.jsx)(h.A, {
                        sx: {
                            boxSizing: "border-box",
                            display: "flex",
                            alignItems: "center",
                            width: 1,
                            height: 50,
                            pl: 2,
                            backgroundColor: "grey.100"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(d("manage-languages.enabled.title"))
                        }
                    }), n.map((t => (0, y.jsxs)(s.A, {
                        "data-test-id": `container-${t}`,
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 50
                        },
                        children: [(0, y.jsx)(h.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(d(`lang.${t}`))
                            }
                        }), "en_US" !== t && (0, y.jsx)(O.A, {
                            "data-lang": t,
                            onClick: l,
                            children: (0, y.jsx)(ie.A, {
                                sx: {
                                    color: "secondary.main"
                                }
                            })
                        })]
                    }, t))), (0, y.jsx)(En.A, {
                        sx: Object.assign({
                            width: 1
                        }, r.mixins.regularDivider)
                    }), (0, y.jsx)(h.A, {
                        sx: {
                            boxSizing: "border-box",
                            display: "flex",
                            alignItems: "center",
                            width: 1,
                            height: 50,
                            pl: 2,
                            backgroundColor: "grey.100"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(d("manage-languages.disabled.title"))
                        }
                    }), t.map((t => (0, y.jsxs)(s.A, {
                        "data-test-id": `container-${t}`,
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 50
                        },
                        children: [(0, y.jsx)(h.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(d(`lang.${t}`))
                            }
                        }), (0, y.jsx)(O.A, {
                            "data-lang": t,
                            onClick: o,
                            children: (0, y.jsx)(yt.A, {})
                        })]
                    }, t)))]
                })
            }

            function oi({
                isManageLanguageOpen: t,
                onManageLanguageToggle: n
            }) {
                const {
                    disabledLanguages: i,
                    enabledLanguages: s,
                    handleLanguageDisable: a,
                    handleLanguageEnable: o
                } = function() {
                    const t = (0, r.jL)(),
                        [n, i] = (0, l.useState)([]),
                        [s, a] = (0, l.useState)([]),
                        [o, d] = (0, l.useState)([]);
                    (0, l.useEffect)((() => {
                        Z.di.getAllLanguages().then((t => {
                            var n;
                            i(null != (n = null == t ? void 0 : t.map((t => t.iso))) ? n : [])
                        }))
                    }), []);
                    const c = (0, l.useCallback)((() => {
                            Z.di.getEnabledLanguages().then((n => {
                                if (n) {
                                    const i = JSON.parse(n);
                                    return a(i), t((0, r._C)(i)), i
                                }
                                return []
                            })).then((t => n.filter((n => -1 === t.indexOf(n))))).then((t => {
                                d(t)
                            }))
                        }), [n, t]),
                        u = (0, l.useCallback)((async t => {
                            const n = t.currentTarget.getAttribute("data-lang");
                            n && (await Z.di.toggleLanguage(n, "disable"), c())
                        }), [c]),
                        m = (0, l.useCallback)((async t => {
                            const n = t.currentTarget.getAttribute("data-lang");
                            n && (await Z.di.toggleLanguage(n, "enable"), c())
                        }), [c]);
                    return (0, l.useEffect)((() => {
                        c()
                    }), [c]), {
                        disabledLanguages: o,
                        enabledLanguages: s,
                        handleLanguageDisable: u,
                        handleLanguageEnable: m
                    }
                }();
                return (0, y.jsx)(li, {
                    disabledLanguages: i,
                    enabledLanguages: s,
                    isManageLanguageOpen: t,
                    onClose: n,
                    onLanguageDisable: a,
                    onLanguageEnable: o
                })
            }

            function ri({
                isPromoteOpen: t,
                promoteText: n,
                onSubmit: i,
                onClose: a
            }) {
                const {
                    t: l
                } = (0, f.Bd)();
                return (0, y.jsxs)(we, {
                    header: (0, y.jsx)(le, {
                        title: l("promote"),
                        headerStyles: {
                            height: k
                        }
                    }),
                    isOpen: t,
                    onClose: a,
                    popUpStyles: {
                        width: 430
                    },
                    children: [(0, y.jsx)(h.A, {
                        component: "p",
                        variant: b.k_.BODY_TEXT_DEFAULT,
                        sx: {
                            mt: 2
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(l(n))
                        }
                    }), (0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            width: 1,
                            mt: 4
                        },
                        children: [(0, y.jsx)(H.A, {
                            color: "secondary",
                            variant: "contained",
                            onClick: a,
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(l("Cancel"))
                                }
                            })
                        }), (0, y.jsx)(H.A, {
                            color: "primary",
                            variant: "contained",
                            onClick: i,
                            sx: {
                                ml: 1
                            },
                            children: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(l("OK"))
                                }
                            })
                        })]
                    })]
                })
            }

            function di({
                isPromoteOpen: t,
                promoteText: n,
                onPromoteToggle: i,
                promotedKey: s
            }) {
                const {
                    onSubmit: a
                } = function({
                    onPromoteToggle: t,
                    promotedKey: n
                }) {
                    return {
                        onSubmit: (0, l.useCallback)((() => {
                            n && Z.di.promoteKey(n), t()
                        }), [t, n])
                    }
                }({
                    onPromoteToggle: i,
                    promotedKey: s
                });
                return (0, y.jsx)(ri, {
                    isPromoteOpen: t,
                    promoteText: n,
                    onClose: i,
                    onSubmit: a
                })
            }

            function ci({
                selectedEnvironmentItem: t,
                setSelectedEnvironmentItem: n
            }) {
                const {
                    handleChange: i,
                    environmentsItems: s
                } = function(t) {
                    const [n, i] = (0, l.useState)(null);
                    return (0, l.useEffect)((() => {
                        Z.di.getEnvironments().then((n => {
                            if (n) {
                                var s;
                                const a = n.map((t => ({
                                    id: t.id,
                                    name: t.name,
                                    value: t.name
                                })));
                                i(null != a ? a : null), t(null != (s = a[0]) ? s : null)
                            }
                        }))
                    }), [t]), {
                        handleChange: (0, l.useCallback)((i => {
                            var s;
                            const a = null != (s = null == n ? void 0 : n.filter((t => t.value === i.target.value))[0]) ? s : null;
                            t(a)
                        }), [n, t]),
                        environmentsItems: n
                    }
                }(n);
                return (0, y.jsx)(St, {
                    "data-test-id": "environments-select",
                    items: s,
                    label: "environments",
                    handleChange: i,
                    selectedItem: t
                })
            }

            function ui({
                isManageLanguageOpen: t,
                isPromoteAllOpen: n,
                onManageLanguageToggle: i,
                onPromoteAllToggle: s,
                selectedEnvironmentItem: a,
                setSelectedEnvironmentItem: l,
                onOpenInfoModal: o
            }) {
                const {
                    t: r
                } = (0, f.Bd)();
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(le, {
                        leftSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(h.A, {
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                sx: {
                                    color: "common.white"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(r("in"))
                                }
                            }), (0, y.jsx)(ci, {
                                selectedEnvironmentItem: a,
                                setSelectedEnvironmentItem: l
                            })]
                        }),
                        rightSideChildren: (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(ae, {
                                "data-test-id": "language-button",
                                icon: Re.A,
                                onClick: i
                            }), (0, y.jsx)(ae, {
                                "data-test-id": "visibility-button",
                                icon: Xe.A,
                                onClick: s
                            }), (0, y.jsx)(ae, {
                                "data-test-id": "info-button",
                                icon: _e.A,
                                onClick: o
                            })]
                        }),
                        headerStyles: {
                            height: k,
                            mb: 1.5
                        }
                    }), (0, y.jsx)(oi, {
                        isManageLanguageOpen: t,
                        onManageLanguageToggle: i
                    }), (0, y.jsx)(di, {
                        promoteText: "i18n-promote-all-success",
                        isPromoteOpen: n,
                        onPromoteToggle: s
                    })]
                })
            }

            function mi({
                selectedEnvironmentItem: t,
                setSelectedEnvironmentItem: n,
                onOpenInfoModal: i
            }) {
                const {
                    isManageLanguageOpen: s,
                    isPromoteAllOpen: a,
                    onManageLanguageToggle: o,
                    onPromoteAllToggle: r
                } = function() {
                    const [t, n] = (0, l.useState)(!1), i = (0, l.useCallback)((() => {
                        n((t => !t))
                    }), []), [s, a] = (0, l.useState)(!1), o = (0, l.useCallback)((() => {
                        a((t => !t))
                    }), []), [r, d] = (0, l.useState)(!1);
                    return {
                        isCreateTranslationOpen: t,
                        isManageLanguageOpen: s,
                        isPromoteAllOpen: r,
                        onCreateTranslationToggle: i,
                        onManageLanguageToggle: o,
                        onPromoteAllToggle: (0, l.useCallback)((() => {
                            d((t => !t))
                        }), [])
                    }
                }();
                return (0, y.jsx)(ui, {
                    isManageLanguageOpen: s,
                    isPromoteAllOpen: a,
                    onManageLanguageToggle: o,
                    onPromoteAllToggle: r,
                    selectedEnvironmentItem: t,
                    setSelectedEnvironmentItem: n,
                    onOpenInfoModal: i
                })
            }

            function hi() {
                var t;
                const {
                    t: n
                } = (0, f.Bd)(), i = (0, r.GV)(r.Pu);
                return (0, y.jsxs)(s.A, {
                    sx: {
                        position: "sticky",
                        top: 0,
                        width: "fit-content",
                        minWidth: `calc(100vw - ${j}px)`,
                        height: 43,
                        display: "grid",
                        gridTemplateColumns: `repeat(${(null!=(t=null==i?void 0:i.length)?t:0)+2}, 280px)`,
                        gap: "0 0",
                        backgroundColor: "grey.50",
                        zIndex: 2,
                        borderBottom: "1px solid",
                        borderColor: "grey.300"
                    },
                    children: [(0, y.jsx)(s.A, {
                        "data-test-id": "console-translation-table-header-key",
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            p: 1
                        },
                        children: (0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(n("translation.key"))
                            }
                        })
                    }), (0, y.jsx)(s.A, {
                        "data-test-id": "console-translation-table-header-default",
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            p: 1
                        },
                        children: (0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(n("default"))
                            }
                        })
                    }), null == i ? void 0 : i.map((t => (0, y.jsx)(s.A, {
                        "data-test-id": `console-translation-table-header-${t}`,
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            p: 1
                        },
                        children: (0, y.jsx)(h.A, {
                            variant: b.k_.SMALL_BODY_TEXT_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: u.NN.sanitizeHtml(n(`lang.${t}`))
                            }
                        })
                    }, t)))]
                })
            }

            function gi({
                isRowEditDisplayed: t,
                isSubmitEnable: n,
                formMethods: i,
                onCancel: a,
                onSubmit: l,
                keyDescriptionInputFields: o,
                isLoading: d
            }) {
                const {
                    t: c
                } = (0, f.Bd)(), g = (0, m.A)(), x = (0, r.GV)(r.Pu);
                return (0, y.jsx)(we, {
                    header: (0, y.jsx)(le, {
                        title: c("edit-translation.title"),
                        onClose: a,
                        headerStyles: {
                            height: k
                        }
                    }),
                    isOpen: t,
                    onClose: a,
                    popUpStyles: Object.assign({
                        display: "flex",
                        flexDirection: "column",
                        width: 650,
                        maxHeight: "75vh",
                        overflowY: "auto"
                    }, g.mixins.thinScrollbar),
                    popUpWrapperStyles: {
                        "& .MuiPaper-root": {
                            maxWidth: "unset"
                        }
                    },
                    children: (0, y.jsx)(G.Op, Object.assign({}, i, {
                        children: (0, y.jsxs)(W.lV, {
                            formStyles: {
                                width: "100%",
                                overflow: "unset"
                            },
                            "data-test-id": "create-translation-form",
                            onSubmit: l,
                            controls: (0, y.jsx)(W.LT, {
                                wrapperStyles: {
                                    flexGrow: 1,
                                    justifyContent: "flex-end",
                                    alignItems: "flex-end",
                                    mb: 0
                                },
                                primaryButtonTextKey: c("save"),
                                primaryButtonDisabled: !n,
                                primaryButtonLoading: d,
                                primaryButtonStyles: {
                                    boxSizing: "border-box",
                                    minWidth: 95,
                                    width: 0
                                }
                            }),
                            children: [o.map((({
                                name: t,
                                charCounter: n
                            }) => (0, y.jsxs)(s.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column"
                                },
                                children: [(0, y.jsx)(W.ZQ, {
                                    "data-test-id": `edit-translation-${t}`,
                                    id: `edit-translation-${t}`,
                                    disabled: !0,
                                    inputStyles: g.mixins.consoleInput,
                                    name: t,
                                    textFieldLabel: c(t),
                                    type: "text",
                                    variant: "standard",
                                    inputBaseProps: {
                                        maxLength: "255"
                                    }
                                }), (0, y.jsx)(h.A, {
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    sx: {
                                        alignSelf: "flex-end",
                                        mt: 2
                                    },
                                    children: `${n} / 255`
                                })]
                            }, t))), (0, y.jsx)(W.ZQ, {
                                "data-test-id": "edit-translation-defaultValue",
                                id: "edit-translation-defaultValue",
                                disabled: !0,
                                inputStyles: g.mixins.consoleInput,
                                name: "default",
                                textFieldLabel: c("default.value"),
                                type: "text",
                                variant: "standard"
                            }), (0, y.jsx)(h.A, {
                                variant: b.k_.BODY_TEXT_DEFAULT,
                                component: "p",
                                sx: {
                                    mt: 2,
                                    color: "secondary.main"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(c("translations"))
                                }
                            }), null == x ? void 0 : x.map((t => (0, y.jsx)(W.ZQ, {
                                "data-test-id": `edit-translation-${t}`,
                                id: `edit-translation-${t}`,
                                inputStyles: g.mixins.consoleInput,
                                name: t,
                                textFieldLabel: c(`lang.${t}`),
                                type: "text",
                                variant: "standard"
                            }, t)))]
                        })
                    }))
                })
            }

            function xi({
                rowData: t,
                onClose: n,
                isRowEditDisplayed: i,
                updateItems: s
            }) {
                const {
                    formMethods: a,
                    isSubmitEnable: o,
                    onSubmit: r,
                    onCancel: d,
                    keyDescriptionInputFields: c,
                    isLoading: u
                } = function({
                    rowData: t,
                    onClose: n,
                    updateItems: i
                }) {
                    const {
                        t: s
                    } = (0, f.Bd)(), {
                        onOpenSnackbar: a
                    } = (0, Y.JS)(xe), [o, r] = (0, l.useState)(!1), d = (0, l.useMemo)((() => {
                        var n, i;
                        return Object.assign({
                            key: t.key,
                            category: null != (n = t.category) ? n : "",
                            description: null != (i = t.description) ? i : "none"
                        }, t.values)
                    }), [t]), c = (0, G.mN)({
                        defaultValues: d
                    }), {
                        watch: u,
                        reset: m,
                        getValues: h,
                        formState: g
                    } = c, {
                        key: x,
                        category: p,
                        description: b
                    } = u(), y = (0, l.useMemo)((() => [{
                        name: "key",
                        charCounter: null == x ? void 0 : x.length
                    }, {
                        name: "category",
                        charCounter: null == p ? void 0 : p.length
                    }, {
                        name: "description",
                        charCounter: null == b ? void 0 : b.length
                    }]), [x, p, b]), A = (0, l.useCallback)((() => {
                        o || (m(), n())
                    }), [o, m, n]);
                    (0, l.useEffect)((() => {
                        var n, i;
                        t && m(Object.assign({
                            key: t.key,
                            category: null != (n = t.category) ? n : "",
                            description: null != (i = t.description) ? i : "none"
                        }, t.values))
                    }), [m, t]);
                    const j = (0, l.useCallback)((() => {
                        r(!0);
                        const n = h(),
                            l = Object.fromEntries(Object.entries(n).filter((t => "category" !== t[0] && "description" !== t[0] && "key" !== t[0]))),
                            o = {
                                category: t.category,
                                description: t.description,
                                values: l
                            };
                        Z.di.editTranslation(o, t.key).then((t => {
                            t && (i(null == t ? void 0 : t.params.key, o.values), a(s("resource-updated", {
                                type: null == t ? void 0 : t.params.type,
                                key: null == t ? void 0 : t.params.key
                            })))
                        })).catch((t => {
                            switch (t.status) {
                                case 460:
                                    a("Save failed please verify the values are correct", J.ERROR);
                                    break;
                                case 401:
                                default:
                                    a("Unauthorized, session expired", J.ERROR);
                                    break;
                                case 403:
                                    a("Forbidden, session expired", J.ERROR);
                                    break;
                                case 408:
                                    a("Request Timeout, please try again", J.ERROR);
                                    break;
                                case 500:
                                    a("Try Again Later, Internal Server Error", J.ERROR)
                            }
                        })).finally((() => {
                            A(), r(!1)
                        }))
                    }), [h, A, a, t.category, t.description, t.key, s, i]);
                    return {
                        formMethods: c,
                        isSubmitEnable: g.isDirty,
                        keyDescriptionInputFields: y,
                        onSubmit: j,
                        onCancel: A,
                        isLoading: o
                    }
                }({
                    rowData: t,
                    onClose: n,
                    updateItems: s
                });
                return (0, y.jsx)(gi, {
                    isRowEditDisplayed: i,
                    isSubmitEnable: o,
                    formMethods: a,
                    onCancel: d,
                    onSubmit: r,
                    keyDescriptionInputFields: c,
                    isLoading: u
                })
            }

            function pi({
                rowData: t,
                scrollPosition: n,
                updateItems: i,
                isTableScrolling: a,
                setIsTableScrolling: o
            }) {
                var d, c, g, x, p, A, S;
                const {
                    t: k
                } = (0, f.Bd)(), _ = (0, m.A)(), v = (0, r.GV)(r.Pu), {
                    handleRowEdit: C,
                    handleRowPromote: I,
                    isRowActionsMenuDisplayed: T,
                    isRowEditDisplayed: L,
                    isRowPromoteDisplayed: N,
                    onRowEnter: w,
                    onRowLeave: E
                } = function(t) {
                    const [n, i] = (0, l.useState)(!1), [s, a] = (0, l.useState)(!1), [o, r] = (0, l.useState)(!1), d = (0, l.useCallback)((() => {
                        i(!0), t(!1)
                    }), [t]), c = (0, l.useCallback)((() => {
                        i(!1)
                    }), []);
                    return {
                        handleRowEdit: (0, l.useCallback)((() => {
                            a((t => !t))
                        }), []),
                        handleRowPromote: (0, l.useCallback)((() => {
                            r((t => !t))
                        }), []),
                        isRowActionsMenuDisplayed: n,
                        isRowEditDisplayed: s,
                        isRowPromoteDisplayed: o,
                        onRowEnter: d,
                        onRowLeave: c
                    }
                }(o);
                return (0, y.jsxs)(s.A, {
                    "data-test-id": `translation-table-row-${t.id}`,
                    sx: {
                        position: "relative",
                        display: "flex",
                        height: 36
                    },
                    onMouseEnter: w,
                    onMouseLeave: E,
                    children: [(0, y.jsxs)(s.A, {
                        sx: {
                            position: "absolute",
                            display: T && !a ? "flex" : "none",
                            justifyContent: "flex-end",
                            width: {
                                xs: 1,
                                md: `calc(100vw - ${j}px)`
                            },
                            height: 1,
                            left: n.current,
                            backgroundColor: "grey.300"
                        },
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(null != (d = k("edit-translation")) ? d : "")
                                }
                            }),
                            children: (0, y.jsx)(H.A, {
                                sx: _.mixins.translationRowButton,
                                disableRipple: !0,
                                onClick: C,
                                children: (0, y.jsx)(Ke.A, {
                                    sx: {
                                        fontSize: b.Ev.XS
                                    }
                                })
                            })
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(null != (c = k("promote-translation")) ? c : "")
                                }
                            }),
                            children: (0, y.jsx)(H.A, {
                                sx: _.mixins.translationRowButton,
                                disableRipple: !0,
                                onClick: I,
                                children: (0, y.jsx)(Xe.A, {
                                    sx: {
                                        fontSize: b.Ev.XS
                                    }
                                })
                            })
                        })]
                    }), (0, y.jsxs)(s.A, {
                        sx: {
                            display: "grid",
                            gridTemplateColumns: `repeat(${(null!=(g=null==v?void 0:v.length)?g:0)+2}, 280px)`,
                            gridAutoRows: "36px",
                            gap: "0 0",
                            zIndex: 1
                        },
                        children: [(0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(null != (x = t.key) ? x : "")
                                }
                            }),
                            followCursor: !0,
                            children: (0, y.jsx)(s.A, {
                                "data-test-id": `console-translation-table-row-${t.key}`,
                                sx: {
                                    boxSizing: "border-box",
                                    display: "flex",
                                    alignItems: "center",
                                    p: 1,
                                    overflow: "hidden",
                                    whiteSpace: "nowrap"
                                },
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    sx: {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t.key)
                                    }
                                })
                            })
                        }), (0, y.jsx)(se.A, {
                            title: (0, y.jsx)(h.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u.NN.sanitizeHtml(null != (p = t.values.default) ? p : "")
                                }
                            }),
                            followCursor: !0,
                            children: (0, y.jsx)(s.A, {
                                "data-test-id": `console-translation-table-row-${t.values.default}`,
                                sx: {
                                    boxSizing: "border-box",
                                    display: "flex",
                                    alignItems: "center",
                                    p: 1,
                                    overflow: "hidden",
                                    whiteSpace: "nowrap"
                                },
                                children: (0, y.jsx)(h.A, {
                                    variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                    sx: {
                                        overflow: "hidden",
                                        textOverflow: "ellipsis"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(t.values.default)
                                    }
                                })
                            })
                        }), null == v ? void 0 : v.map((n => {
                            var i;
                            return (0, y.jsx)(se.A, {
                                title: (0, y.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: u.NN.sanitizeHtml(null != (i = t.values[n]) ? i : "")
                                    }
                                }),
                                followCursor: !0,
                                children: (0, y.jsx)(s.A, {
                                    "data-test-id": `console-translation-table-row-${t.key}-${n}`,
                                    sx: {
                                        boxSizing: "border-box",
                                        display: "flex",
                                        alignItems: "center",
                                        p: 1,
                                        overflow: "hidden",
                                        whiteSpace: "nowrap"
                                    },
                                    children: (0, y.jsx)(h.A, {
                                        variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                                        sx: {
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: u.NN.sanitizeHtml(t.values[n])
                                        }
                                    })
                                })
                            }, n)
                        }))]
                    }), (0, y.jsx)(xi, {
                        rowData: t,
                        onClose: C,
                        isRowEditDisplayed: L,
                        updateItems: i
                    }), (0, y.jsx)(di, {
                        promoteText: k("translation-promote-confirm", {
                            key: null != (A = t.key) ? A : ""
                        }),
                        isPromoteOpen: N,
                        onPromoteToggle: I,
                        promotedKey: null != (S = t.key) ? S : ""
                    })]
                })
            }
            var bi = i(47125),
                fi = i(66181);

            function yi({
                categories: t,
                onCategoryChange: n,
                onSearch: i,
                selectedCategory: a
            }) {
                const l = (0, m.A)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        justifyContent: {
                            xs: "space-between",
                            sm: "start"
                        },
                        m: l.spacing(0, 2, 1),
                        gap: 2
                    },
                    children: [(0, y.jsx)(ge.A, {
                        id: "translation-table-search",
                        label: "Search",
                        variant: "standard",
                        InputProps: {
                            startAdornment: (0, y.jsx)(bi.A, {
                                position: "start",
                                children: (0, y.jsx)(fi.A, {
                                    sx: {
                                        color: "action.active",
                                        fontSize: b.Ev.L
                                    }
                                })
                            })
                        },
                        sx: Object.assign({}, l.mixins.consoleInput, {
                            width: "50%",
                            maxWidth: 335
                        }),
                        onChange: t => i(t.target.value)
                    }), (0, y.jsx)(jt.A, {
                        id: "translation-table-category",
                        label: "Category",
                        sx: Object.assign({}, l.mixins.consoleInput, {
                            width: "50%",
                            maxWidth: 335
                        }),
                        value: null != a ? a : "",
                        onChange: t => n(t.target.value),
                        variant: "standard",
                        children: t.map((t => (0, y.jsx)(z.A, {
                            value: t,
                            sx: l.typography.BODY_TEXT_DEFAULT,
                            children: t
                        }, t)))
                    })]
                })
            }

            function Ai({
                categories: t,
                isLoading: n,
                onCategoryChange: i,
                onSearch: a,
                selectedCategory: o,
                tableData: r,
                updateItems: d
            }) {
                const c = (0, m.A)(),
                    {
                        isTableScrolling: u,
                        onScroll: h,
                        scrollPosition: g,
                        setIsTableScrolling: x,
                        translationTable: p
                    } = function() {
                        const t = (0, l.useRef)(null),
                            n = (0, l.useRef)(0),
                            [i, s] = (0, l.useState)(!1),
                            a = (0, l.useCallback)((() => {
                                var a, l;
                                i || s(!0), n.current = null != (a = null == t || null == (l = t.current) ? void 0 : l.scrollLeft) ? a : 0
                            }), [i]);
                        return {
                            isTableScrolling: i,
                            onScroll: a,
                            scrollPosition: n,
                            setIsTableScrolling: s,
                            translationTable: t
                        }
                    }();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        width: 1,
                        height: 1,
                        display: "flex",
                        flexDirection: "column"
                    },
                    children: [(0, y.jsx)(yi, {
                        categories: t,
                        onCategoryChange: i,
                        onSearch: a,
                        selectedCategory: o
                    }), n ? (0, y.jsx)(re, {}) : r && (0, y.jsxs)(s.A, {
                        "data-test-id": "translation-table",
                        ref: p,
                        onScroll: h,
                        "data-my": "overflowX",
                        sx: Object.assign({
                            width: {
                                xs: 1,
                                md: `calc(100vw - ${j}px)`
                            },
                            height: `calc(100vh - ${S+24+80+56}px)`,
                            overflowX: "auto",
                            overflowY: "auto"
                        }, c.mixins.thinScrollbar),
                        children: [(0, y.jsx)(hi, {}), (0, y.jsx)(s.A, {
                            "data-my": "overflowY",
                            sx: Object.assign({
                                width: "fit-content",
                                minWidth: `calc(100vw - ${j}px)`,
                                height: "fit-content"
                            }, c.mixins.thinScrollbar),
                            children: r.map((t => (0, y.jsx)(pi, {
                                rowData: t,
                                scrollPosition: g,
                                updateItems: d,
                                isTableScrolling: u,
                                setIsTableScrolling: x
                            }, t.key)))
                        })]
                    })]
                })
            }

            function ji({
                selectedEnvironmentItem: t,
                setSelectedEnvironmentItem: n
            }) {
                const {
                    onOpenSnackbar: i,
                    isSnackbarOpened: a,
                    onCloseSnackbar: o,
                    message: r,
                    type: d
                } = de(), {
                    categories: c,
                    selectedCategory: u,
                    isDataLoading: m,
                    tableData: h,
                    onCategoryChange: g,
                    onSearch: x,
                    updateItems: p
                } = function(t, n) {
                    const [i, s] = (0, l.useState)([]), [a, o] = (0, l.useState)(!1), [r, d] = (0, l.useState)([]), [c, u] = (0, l.useState)(null), [m, h] = (0, l.useState)(null), g = (0, l.useMemo)((() => r.length ? r.filter((t => !c || c.length < 2 || c.length > 1 && t.key.includes(c))) : null), [r, c]), x = (0, l.useCallback)((t => {
                        u(t)
                    }), []), p = (0, l.useCallback)((t => {
                        h(t)
                    }), []);
                    (0, l.useEffect)((() => {
                        Z.di.getCategories().then((t => {
                            t && (s(t), h(t[0]))
                        }))
                    }), []), (0, l.useEffect)((() => {
                        m && n && (o(!0), Z.di.getI18nKeys(m, n.id).then((t => {
                            d(null != t ? t : []), o(!1)
                        })).catch((() => {
                            o(!1)
                        })))
                    }), [m, n]), (0, l.useEffect)((() => () => {
                        t(null)
                    }), [t]);
                    const b = (0, l.useCallback)(((t, n) => {
                        d((i => null == i ? void 0 : i.map((i => i.key === t ? Object.assign({}, i, {
                            values: n
                        }) : i))))
                    }), []);
                    return {
                        categories: i,
                        selectedCategory: m,
                        isDataLoading: a,
                        tableData: g,
                        onCategoryChange: p,
                        onSearch: x,
                        updateItems: b
                    }
                }(n, t), {
                    isInfoModalOpened: b,
                    onCloseInfoModal: f,
                    onOpenInfoModal: A
                } = Pe();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        backgroundColor: "grey.50",
                        display: "flex",
                        flexDirection: "column",
                        height: 1
                    },
                    children: [(0, y.jsxs)(xe.Provider, {
                        value: {
                            onOpenSnackbar: i
                        },
                        children: [(0, y.jsx)(mi, {
                            selectedEnvironmentItem: t,
                            setSelectedEnvironmentItem: n,
                            onOpenInfoModal: A
                        }), (0, y.jsx)(Ai, {
                            categories: c,
                            isLoading: m,
                            onCategoryChange: g,
                            onSearch: x,
                            selectedCategory: u,
                            tableData: h,
                            updateItems: p
                        })]
                    }), (0, y.jsx)(He, {
                        isInfoModalOpened: b,
                        onCloseInfoModal: f,
                        infoItems: ai,
                        title: "icons"
                    }), (0, y.jsx)(te, {
                        isSnackbarOpened: a,
                        onCloseSnackbar: o,
                        message: r,
                        type: d
                    })]
                })
            }

            function Si() {
                const {
                    t
                } = (0, f.Bd)();
                return (0, y.jsxs)(s.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 1,
                        height: 25,
                        backgroundColor: "grey.900",
                        color: "common.white"
                    },
                    children: ["\xa9", (0, y.jsx)(h.A, {
                        component: "p",
                        variant: b.k_.SMALL_BODY_TEXT_DEFAULT,
                        sx: {
                            color: "common.white"
                        },
                        dangerouslySetInnerHTML: {
                            __html: u.NN.sanitizeHtml(t("app.footer"))
                        }
                    })]
                })
            }

            function ki({
                selectedEnvironmentItem: t,
                setSelectedEnvironmentItem: n
            }) {
                return (0, y.jsxs)(V.A, {
                    elevation: 0,
                    component: "main",
                    sx: {
                        borderRadius: 0,
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        overflow: "hidden"
                    },
                    children: [(0, y.jsx)(s.A, {
                        sx: {
                            height: 1,
                            overflow: "hidden"
                        },
                        children: (0, y.jsxs)(c.BV, {
                            children: [(0, y.jsx)(c.qh, {
                                path: "*",
                                element: (0, y.jsx)(c.C5, {
                                    to: T[I.ACCOUNT].path
                                })
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.ACCOUNT].path,
                                element: (0, y.jsx)(X, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.TRANSLATION].path,
                                element: (0, y.jsx)(ji, {
                                    selectedEnvironmentItem: t,
                                    setSelectedEnvironmentItem: n
                                })
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.THEMING].path,
                                element: (0, y.jsx)(si, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.PAGES].path,
                                element: (0, y.jsx)(Wt, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.EXTERNAL_LINKS].path,
                                element: (0, y.jsx)(ct, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.POSTS].path,
                                element: (0, y.jsx)($t, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.MEDIA].path,
                                element: (0, y.jsx)(ft, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.IMAGES].path,
                                element: (0, y.jsx)(Be, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.FEATURES].path,
                                element: (0, y.jsx)(ce, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.GENERAL].path,
                                element: (0, y.jsx)(en, {})
                            }), (0, y.jsx)(c.qh, {
                                path: T[I.SOCIAL_MEDIA].path,
                                element: (0, y.jsx)(xn, {})
                            })]
                        })
                    }), (0, y.jsx)(Si, {})]
                })
            }

            function _i() {
                const {
                    closeAside: t,
                    consoleTheme: n,
                    isAsideOpen: i,
                    isAsideTemporary: o,
                    loadingStatus: d,
                    selectedEnvironmentItem: m,
                    setSelectedEnvironmentItem: h,
                    toggleAside: g
                } = function() {
                    const t = (0, c.zy)(),
                        n = (0, r.jL)(),
                        {
                            parsedConfig: i,
                            loadConfig: s
                        } = (0, Y.Qp)(),
                        [a, o] = (0, l.useState)(!1),
                        [d, m] = (0, l.useState)(null);
                    (0, l.useEffect)((() => {
                        u.Qq.setAuthorizationInCookies()
                    }), []);
                    const h = (0, l.useCallback)((() => {
                            o((t => !t))
                        }), []),
                        g = (0, l.useCallback)((() => {
                            o(!1)
                        }), []),
                        x = (0, l.useMemo)((() => "light"), []),
                        p = (0, l.useMemo)((() => (0, b.mu)(x)), [x]),
                        f = (0, E.A)(p.breakpoints.down(1100)),
                        y = (0, E.A)(p.breakpoints.down("md")),
                        A = (0, l.useMemo)((() => y || f && t.pathname.includes(T[I.POSTS].path)), [f, y, t.pathname]),
                        j = (0, l.useCallback)((async () => {
                            await s()
                        }), [s]),
                        S = (0, l.useCallback)((t => {
                            var i, s;
                            n((0, r.BH)(null != (i = t.site.defaultLanguage) ? i : null)), n((0, r.cQ)(null != (s = t.site.enum) ? s : null)), Z.di.getEnabledLanguages().then((t => {
                                if (t) {
                                    const i = JSON.parse(t);
                                    n((0, r._C)(i))
                                }
                            }))
                        }), [n]),
                        k = (0, l.useCallback)((async () => {
                            await n((0, $.Ir)())
                        }), [n]),
                        {
                            loadingStatus: _
                        } = (0, Y.bP)({
                            loadComponentConfig: S,
                            loadComponentInfo: j,
                            loadComponentAuthInfo: k,
                            parsedConfig: i
                        });
                    return {
                        closeAside: g,
                        consoleTheme: p,
                        isAsideOpen: a,
                        isAsideTemporary: A,
                        loadingStatus: _,
                        selectedEnvironmentItem: d,
                        setSelectedEnvironmentItem: m,
                        toggleAside: h
                    }
                }();
                return (0, y.jsx)(a.mf, {
                    loadingStatus: d,
                    sx: {
                        "&.MuiContainer-root": {
                            maxWidth: 1,
                            mb: 0,
                            p: 0
                        }
                    },
                    theme: n,
                    children: (0, y.jsxs)(s.A, {
                        sx: {
                            display: "flex"
                        },
                        children: [(0, y.jsx)(K, {
                            isAsideTemporary: o,
                            toggleAside: g
                        }), (0, y.jsxs)(s.A, {
                            sx: {
                                display: "flex",
                                flexGrow: 1,
                                height: `calc(100vh - ${S}px)`,
                                mt: `${S}px`,
                                overflow: "hidden"
                            },
                            children: [(0, y.jsx)(w, {
                                isAsideTemporary: o,
                                isAsideOpen: i,
                                onCloseAside: t
                            }), (0, y.jsx)(ki, {
                                selectedEnvironmentItem: m,
                                setSelectedEnvironmentItem: h
                            })]
                        })]
                    })
                })
            }
        },
        22815: (t, n, i) => {
            i.r(n), i.d(n, {
                default: () => $
            });
            var s = i(48231),
                a = i(13475),
                l = i(83611),
                o = i(27336),
                r = i(94617),
                d = i(79862),
                c = i(88440),
                u = i(93099),
                m = i(99024),
                h = i(39748),
                g = i(45215),
                x = i(7552),
                p = i(53e3),
                b = i(53731),
                f = i(95637),
                y = i(77875),
                A = i(72281),
                j = i(83308),
                S = i(15909),
                k = i(47779),
                _ = i(99859),
                v = i(78538),
                C = i(63591);
            var I = i(69500);

            function T() {
                const {
                    tabs: t,
                    tabIndex: n,
                    onChange: i
                } = function() {
                    var t;
                    const n = (0, h.Zp)(),
                        {
                            t: i
                        } = (0, m.Bd)(),
                        s = (0, g.GV)(g.yY),
                        a = (0, x.useMemo)((() => {
                            var t, n, a;
                            return [{
                                pageType: C.Qu.MY_ACCOUNT,
                                path: C.Z$[C.Qu.MY_ACCOUNT],
                                title: i("preferences.myaccount.tab.title"),
                                visible: null != (t = null == s ? void 0 : s[p.pS.MY_ACCOUNT]) && t
                            }, {
                                pageType: C.Qu.ADDITIONAL_DOCUMENTS,
                                path: C.Z$[C.Qu.ADDITIONAL_DOCUMENTS],
                                title: i("preferences.additionaldocuments.tab.title"),
                                visible: null != (n = null == s ? void 0 : s[p.pS.ADDITIONAL_DOCUMENTS]) && n
                            }, {
                                pageType: C.Qu.SUITABILITY,
                                path: C.Z$[C.Qu.SUITABILITY],
                                title: i("preferences.suitability.tab.title"),
                                visible: null != (a = null == s ? void 0 : s[p.pS.SUITABILITY]) && a
                            }].filter((t => t.visible))
                        }), [i, s]),
                        l = null != (t = (0, h.zy)().pathname.split("/")[2]) ? t : C.Z$[C.Qu.MY_ACCOUNT],
                        o = a.findIndex((t => t.path === l)),
                        [r, d] = (0, x.useState)(o),
                        c = (0, x.useCallback)(((t, i) => {
                            n(a[i].path), d(i)
                        }), [n, a]);
                    return {
                        tabs: a,
                        tabIndex: r,
                        onChange: c
                    }
                }(), {
                    t: s
                } = (0, m.Bd)();
                return (0, I.jsxs)(k.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, b.ju)(16)
                    },
                    children: [(0, I.jsx)(u.A, {
                        variant: f.UM.HEADING_5_BOLD,
                        sx: {
                            color: "darks.40"
                        },
                        dangerouslySetInnerHTML: {
                            __html: y.NN.sanitizeHtml(s("preferences.page.title"))
                        }
                    }), (0, I.jsx)(_.A, {
                        value: n,
                        onChange: i,
                        orientation: "vertical",
                        variant: "scrollable",
                        scrollButtons: "auto",
                        textColor: "inherit",
                        sx: {
                            minHeight: "unset",
                            "& .MuiTab-root": {
                                textTransform: "none",
                                padding: `${(0,b.ju)(12)} ${(0,b.ju)(16)}`,
                                borderRadius: (0, b.ju)(4),
                                minHeight: "unset"
                            },
                            "& .MuiTabs-indicator": {
                                display: "none"
                            },
                            "& .Mui-selected.MuiTab-root": {
                                backgroundColor: "lights.10"
                            }
                        },
                        children: t.map(((t, i) => (0, I.jsx)(v.A, {
                            label: (0, I.jsx)(u.A, {
                                variant: n === i ? f.UM.LABEL_2_BOLD : f.UM.LABEL_2,
                                sx: {
                                    color: "darks.40"
                                },
                                children: t.title
                            }),
                            sx: {
                                alignItems: "start"
                            }
                        }, i)))
                    })]
                })
            }
            var L = i(76338),
                N = i(10435),
                w = i(24387),
                E = i(12295);

            function D({
                userInfo: t
            }) {
                const n = (0, s.A)(),
                    {
                        t: i
                    } = (0, m.Bd)(),
                    o = (0, g.jL)(),
                    r = (0, h.Zp)(),
                    A = (0, g.GV)(N.er),
                    j = (0, a.A)(n.breakpoints.down("md")),
                    k = p.GJ[p.pS.PREFERENCES].path + "/" + C.Z$[C.Qu.ONBOARDING],
                    _ = null == t ? void 0 : t.verificationState,
                    v = (null == t ? void 0 : t.verifyAccountType) === b.DS.COMPANY,
                    [T, L] = (0, x.useState)(v);
                let D;
                switch (_) {
                    case b.YC.UNVERIFIED:
                    case b.YC.INCOMPLETE_VERIFICATION:
                    case b.YC.REGISTERED:
                    case b.YC.QUALIFIED:
                    case b.YC.EXPIRED:
                    case b.YC.PENDING_DOCS_RESUBMISSION:
                        D = "PENDING_VERIFICATION";
                        break;
                    case b.YC.PENDING_DEPOSIT:
                        D = "PENDING_DEPOSIT";
                        break;
                    case b.YC.PENDING_VERIFICATION:
                    case b.YC.PRE_VERIFIED:
                    case b.YC.NAME_SCREENING:
                    case b.YC.COMPLIANCE_REVIEW:
                    case b.YC.RISK_REVIEW:
                    case b.YC.UNDER_REVIEW:
                        D = "VERIFICATION_PENDING_REVIEW";
                        break;
                    case b.YC.VERIFIED:
                    case b.YC.CRYPTO_VERIFIED:
                    case b.YC.KYC_VERIFIED:
                        D = "VERIFIED";
                        break;
                    case b.YC.REJECTED:
                    case b.YC.DORMANT:
                    case b.YC.OFF_BOARDED:
                        D = "PENDING_REVIEW";
                        break;
                    default:
                        D = "PENDING_VERIFICATION"
                }
                let [M, O] = ["v3warning.50", "v3warning.10"], H = !1, P = !1;
                const B = /^trade-hk/.test(window.location.hostname);
                if (B) H = !0;
                else switch (D) {
                    case "PENDING_VERIFICATION":
                    case "PENDING_DEPOSIT":
                        [M, O] = ["v3warning.50", "v3warning.10"], H = !0;
                        break;
                    case "VERIFICATION_PENDING_REVIEW":
                        [M, O] = ["v3warning.50", "v3warning.10"], H = !0, P = !0;
                        break;
                    case "VERIFIED":
                        [M, O] = ["positives.50", "positives.10"];
                        break;
                    case "PENDING_REVIEW":
                        [M, O] = ["negatives.50", "negatives.10"], P = !0
                }
                const z = () => {
                    E.K.verifyProcessType(T ? b.b.COMPANY : b.b.PERSONAL).then((() => {
                        o((0, S.Lj)(T ? b.DS.COMPANY : b.DS.PERSONAL)), r(k, {
                            replace: !0
                        })
                    }))
                };
                return (0, x.useEffect)((() => {
                    null != t && t.username && B && z()
                }), [null == t ? void 0 : t.username]), (0, I.jsxs)(d.Ay, {
                    "data-component-id": "grid-container",
                    container: !0,
                    spacing: 2,
                    direction: j ? "column" : "row",
                    sx: {
                        justifyContent: "",
                        backgroundColor: "lights.5"
                    },
                    children: [(0, I.jsx)(d.Ay, {
                        item: !0,
                        xs: 12,
                        children: (0, I.jsx)(u.A, {
                            variant: f.UM.HEADING_6,
                            dangerouslySetInnerHTML: {
                                __html: y.NN.sanitizeHtml(i("preferences.accountStatus.heading.title"))
                            }
                        })
                    }), !T && H && (0, I.jsx)(d.Ay, {
                        item: !0,
                        xs: 12,
                        md: 6,
                        children: (0, I.jsx)(u.A, {
                            sx: {
                                color: "darks.20",
                                pt: "8px"
                            },
                            variant: f.UM.BODY_3,
                            dangerouslySetInnerHTML: {
                                __html: y.NN.sanitizeHtml(i("preferences.accountStatus.heading.description"))
                            }
                        })
                    }), (0, I.jsx)(d.Ay, {
                        item: !0,
                        xs: 12,
                        children: (0, I.jsx)(w.A, {
                            sx: {
                                pt: "8px"
                            }
                        })
                    }), H && !T && (0, I.jsx)(d.Ay, {
                        item: !0,
                        xs: 12,
                        children: (0, I.jsx)(d.Ay, {
                            container: !0,
                            children: (0, I.jsx)(d.Ay, {
                                item: !0,
                                xs: 12,
                                md: 6,
                                children: (0, I.jsx)(u.A, {
                                    sx: {
                                        color: "darks.20",
                                        pt: "8px",
                                        overflowWrap: "break-word",
                                        wordBreak: "normal"
                                    },
                                    variant: f.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: y.NN.sanitizeHtml(i("preferences.accountStatus.status.individual.description"))
                                    }
                                })
                            })
                        })
                    }), (0, I.jsx)(d.Ay, {
                        item: !0,
                        xs: 12,
                        md: 6,
                        children: (0, I.jsxs)(d.Ay, {
                            container: !0,
                            children: [(0, I.jsx)(d.Ay, {
                                item: !0,
                                xs: 6,
                                children: (0, I.jsx)(u.A, {
                                    variant: f.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: y.NN.sanitizeHtml(i(T ? "preferences.accountStatus.status.company.title" : "preferences.accountStatus.status.individual.title"))
                                    }
                                })
                            }), (0, I.jsxs)(d.Ay, {
                                item: !0,
                                xs: 6,
                                children: [(0, I.jsx)(l.A, {
                                    sx: {
                                        color: M,
                                        display: "flex",
                                        backgroundColor: O,
                                        padding: "12px",
                                        borderRadius: "4px"
                                    },
                                    children: (0, I.jsx)(u.A, {
                                        variant: f.UM.LABEL_2_BOLD,
                                        dangerouslySetInnerHTML: {
                                            __html: y.NN.sanitizeHtml(i("preferences.accountStatus.status." + D + ".label"))
                                        }
                                    })
                                }), H && (!T || T && A.isCompanyEnabled) ? (0, I.jsxs)(l.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "flex-start",
                                        gap: (0, b.ju)(4),
                                        cursor: "pointer",
                                        pt: "16px"
                                    },
                                    onClick: z,
                                    children: [(0, I.jsx)(u.A, {
                                        variant: f.UM.BODY_3,
                                        sx: {
                                            color: "informational.30"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: y.NN.sanitizeHtml(i("PENDING_VERIFICATION" === D ? "preferences.accountStatus.status.individual.verifyNow.label" : "preferences.accountStatus.status.individual.submitNow.label"))
                                        }
                                    }), (0, I.jsx)(c.A, {
                                        component: "img",
                                        sx: {
                                            width: (0, b.ju)(13.75),
                                            height: (0, b.ju)(12.25)
                                        },
                                        image: "images/arrow-right.svg"
                                    })]
                                }) : T && (0, I.jsx)(u.A, {
                                    sx: {
                                        color: "darks.20",
                                        pt: "8px"
                                    },
                                    variant: f.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: y.NN.sanitizeHtml(i("preferences.accountStatus.status.company.assist.description"))
                                    }
                                })]
                            })]
                        })
                    }), H && (0, I.jsxs)(I.Fragment, {
                        children: [(0, I.jsx)(d.Ay, {
                            item: !0,
                            xs: 12,
                            children: (0, I.jsx)(w.A, {
                                sx: {
                                    pt: "8px"
                                }
                            })
                        }), (0, I.jsx)(d.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, I.jsxs)(l.A, {
                                sx: {
                                    pt: "8px"
                                },
                                children: [(0, I.jsx)(u.A, {
                                    display: "inline",
                                    sx: {
                                        color: "darks.20"
                                    },
                                    variant: f.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: y.NN.sanitizeHtml(i(T ? "preferences.accountStatus.footer.company.label" : "preferences.accountStatus.footer.individual.label"))
                                    }
                                }), (0, I.jsx)(l.A, {
                                    sx: {
                                        color: "informational.30",
                                        cursor: "pointer",
                                        display: "inline"
                                    },
                                    onClick: () => L((t => !t)),
                                    children: (0, I.jsx)(u.A, {
                                        display: "inline",
                                        variant: f.UM.BODY_3,
                                        dangerouslySetInnerHTML: {
                                            __html: y.NN.sanitizeHtml(i(T ? "preferences.accountStatus.footer.company.clickable.label" : "preferences.accountStatus.footer.individual.clickable.label"))
                                        }
                                    })
                                })]
                            })
                        })]
                    }), P && (0, I.jsxs)(I.Fragment, {
                        children: [(0, I.jsx)(d.Ay, {
                            item: !0,
                            xs: 12,
                            children: (0, I.jsx)(w.A, {
                                sx: {
                                    pt: "8px"
                                }
                            })
                        }), (0, I.jsx)(d.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, I.jsx)(l.A, {
                                sx: {
                                    pt: "8px"
                                },
                                children: (0, I.jsx)(u.A, {
                                    sx: {
                                        color: "darks.20"
                                    },
                                    variant: f.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: y.NN.sanitizeHtml(i("preferences.accountStatus.footer.assistance.label"))
                                    }
                                })
                            })
                        })]
                    })]
                })
            }

            function M() {
                const t = (0, g.GV)(S.$u);
                return null != t && t.verifyAccountType ? (0, I.jsx)(l.A, {
                    children: (0, I.jsx)(j.SettingsVerifyTabOnBoardingService, {
                        attributes: [{
                            key: "application",
                            value: t.verifyAccountType
                        }, {
                            key: "custom-flow",
                            value: "additionalUpload"
                        }]
                    })
                }) : null
            }

            function O() {
                const t = (0, g.GV)(S.$u);
                return null != t && t.verifyAccountType ? (0, I.jsx)(l.A, {
                    children: (0, I.jsx)(j.SettingsVerifyTabOnBoardingService, {
                        attributes: [{
                            key: "application",
                            value: t.verifyAccountType
                        }, {
                            key: "custom-flow",
                            value: "suitability"
                        }]
                    })
                }) : null
            }
            const H = {
                    EDDA_TWOFACTOR: "eddaTwoFactor",
                    EDDA_SUCCESS: "eddaSuccess",
                    EDDA_INPROGRESS: "eddaInProgress",
                    EDDA_FAILED: "eddaFailed"
                },
                P = Object.assign({
                    NAVIGATION: "navigation"
                }, H),
                B = () => {
                    const t = "onboardingServiceEvent",
                        [n, i] = (0, x.useState)();
                    return (0, x.useEffect)((() => {
                        const n = t => {
                            t.detail && (Object.values(C.Qu).includes(t.detail.type) ? (i({
                                type: P.NAVIGATION,
                                data: {
                                    pageType: t.detail.type
                                }
                            }), setTimeout((() => i(void 0)), 0)) : i(t.detail))
                        };
                        return window.addEventListener(t, n), () => window.removeEventListener(t, n)
                    }), []), {
                        onboardingServiceMsg: n
                    }
                };

            function z() {
                const t = (0, g.GV)(S.$u),
                    n = (0, g.GV)(g.yY),
                    i = (0, g.GV)(N.er),
                    s = (null == t ? void 0 : t.verifyAccountType) === b.DS.COMPANY,
                    {
                        onboardingServiceMsg: a
                    } = B(),
                    l = (0, h.Zp)();
                return (0, x.useEffect)((() => {
                    if ((null == a ? void 0 : a.type) === P.NAVIGATION) {
                        const t = a.data.pageType,
                            n = p.GJ[p.pS.PREFERENCES].path + "/" + C.Z$[t];
                        l(n, {
                            replace: !0
                        })
                    }
                }), [a, l]), (0, I.jsx)(x.Suspense, {
                    fallback: (0, I.jsx)(L.y$, {}),
                    children: (0, I.jsxs)(h.BV, {
                        children: [(null == n ? void 0 : n[p.pS.MY_ACCOUNT]) && (0, I.jsx)(h.qh, {
                            path: C.Z$[C.Qu.MY_ACCOUNT],
                            element: (0, I.jsx)(D, {
                                userInfo: t
                            })
                        }), (null == n ? void 0 : n[p.pS.ADDITIONAL_DOCUMENTS]) && (0, I.jsx)(h.qh, {
                            path: C.Z$[C.Qu.ADDITIONAL_DOCUMENTS],
                            element: (0, I.jsx)(M, {})
                        }), (null == n ? void 0 : n[p.pS.SUITABILITY]) && (0, I.jsx)(h.qh, {
                            path: C.Z$[C.Qu.SUITABILITY],
                            element: (0, I.jsx)(O, {})
                        }), (null == n ? void 0 : n[p.pS.MY_ACCOUNT]) && (0, I.jsx)(h.qh, {
                            path: C.Z$[C.Qu.ONBOARDING],
                            element: (0, I.jsx)(j.SettingsVerifyTabOnBoardingService, {
                                attributes: [{
                                    key: "application",
                                    value: s && i.isCompanyEnabled ? b.b.COMPANY : b.b.PERSONAL
                                }]
                            })
                        }), (0, I.jsx)(h.qh, {
                            path: "*",
                            element: (0, I.jsx)(D, {
                                userInfo: t
                            })
                        })]
                    })
                })
            }
            var F = i(2520);

            function R() {
                const {
                    onboardingServiceMsg: t
                } = B(), n = (0, x.useMemo)((() => ({
                    [H.EDDA_TWOFACTOR]: {
                        open: !1
                    },
                    [H.EDDA_SUCCESS]: {
                        open: !1
                    },
                    [H.EDDA_FAILED]: {
                        open: !1
                    },
                    [H.EDDA_INPROGRESS]: {
                        open: !1
                    }
                })), []), [i, s] = (0, x.useReducer)(((t, n) => Object.assign({}, t, {
                    [n.type]: Object.assign({}, n.payload)
                })), n);
                return (0, x.useEffect)((() => {
                    t && Object.values(H).includes(null == t ? void 0 : t.type) && s({
                        type: t.type,
                        payload: t.data
                    })
                }), [t]), (0, I.jsxs)(I.Fragment, {
                    children: [(0, I.jsx)(F.d2, Object.assign({
                        initEmail: !0,
                        onClose: () => {
                            return t = !1, void s({
                                type: H.EDDA_TWOFACTOR,
                                payload: {
                                    open: t
                                }
                            });
                            var t
                        }
                    }, i[H.EDDA_TWOFACTOR])), (0, I.jsx)(F.td, Object.assign({}, i[H.EDDA_SUCCESS])), (0, I.jsx)(F.B9, Object.assign({}, i[H.EDDA_FAILED])), (0, I.jsx)(F.Qb, Object.assign({}, i[H.EDDA_INPROGRESS]))]
                })
            }
            const U = /^(trade-hk)/.test(window.location.hostname);

            function $() {
                const t = (0, s.A)(),
                    {
                        t: n
                    } = (0, m.Bd)(),
                    i = (0, h.Zp)(),
                    k = (0, a.A)(t.breakpoints.down("md")),
                    _ = (0, g.GV)(A.MF),
                    v = (0, g.jL)();
                (0, j.useAnxStaticSettings)({
                    fiatList: _
                });
                const C = (0, x.useCallback)((() => {
                    v((0, S.Ir)()), i(p.GJ[p.pS.PORTFOLIO].path)
                }), [i, v]);
                return (0, I.jsx)(l.A, {
                    sx: {
                        width: 1,
                        marginBottom: (0, b.ju)(10)
                    },
                    children: (0, I.jsxs)(o.A, {
                        theme: t,
                        children: [(0, I.jsx)(r.A, {
                            sx: Object.assign({}, t.mixins.pageContainerWidthStyles, {
                                backgroundColor: "lights.5",
                                height: "100%",
                                [t.breakpoints.down("md")]: {
                                    paddingLeft: (0, b.ju)(24),
                                    paddingRight: (0, b.ju)(24)
                                }
                            }),
                            maxWidth: U ? "lg" : "xl",
                            children: (0, I.jsxs)(d.Ay, {
                                "data-component-id": "grid-container",
                                container: !0,
                                spacing: 0,
                                direction: k ? "column" : "row",
                                sx: {
                                    justifyContent: "",
                                    backgroundColor: "lights.5",
                                    gap: U ? "unset" : (0, b.ju)(k ? 24 : 0)
                                },
                                children: [U ? null : (0, I.jsx)(d.Ay, {
                                    item: !0,
                                    md: 2,
                                    children: !k && !U && (0, I.jsx)(T, {})
                                }), (0, I.jsxs)(d.Ay, {
                                    item: !0,
                                    md: 12,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: U ? "unset" : (0, b.ju)(24)
                                    },
                                    children: [!U && (0, I.jsxs)(l.A, {
                                        sx: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "flex-start",
                                            gap: U ? "unset" : (0, b.ju)(4),
                                            cursor: "pointer"
                                        },
                                        onClick: C,
                                        children: [(0, I.jsx)(c.A, {
                                            component: "img",
                                            sx: {
                                                width: (0, b.ju)(13.75),
                                                height: (0, b.ju)(12.25)
                                            },
                                            image: "images/arrow-left.svg"
                                        }), (0, I.jsx)(u.A, {
                                            variant: f.UM.LABEL_1,
                                            sx: {
                                                color: "informational.30"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: y.NN.sanitizeHtml(n("v3.pages.backToPortfolio.label"))
                                            }
                                        })]
                                    }), (0, I.jsx)(z, {})]
                                })]
                            })
                        }), (0, I.jsx)(R, {})]
                    })
                })
            }
        }
    }
]);
//# sourceMappingURL=preferences.5c6528a95fbffcc2.js.map