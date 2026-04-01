try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "4e32774e-e9f7-49fe-a5a5-3f85ec4209b6", n._sentryDebugIdIdentifier = "sentry-dbid-4e32774e-e9f7-49fe-a5a5-3f85ec4209b6")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [962], {
        74108: (n, t, s) => {
            s.r(t), s.d(t, {
                default: () => ie
            });
            var r = s(76338),
                i = s(7552),
                a = s(9524),
                o = s(45215);
            var l = s(48231),
                d = s(13475),
                c = s(83611),
                u = s(24387),
                m = s(94617),
                x = s(93099),
                g = s(16101),
                p = s(81481),
                h = s(57228),
                f = s(95637),
                y = s(99024),
                v = s(77875),
                b = s(72190);
            var j = s(69500);

            function C({
                parsedConfig: n
            }) {
                const t = (0, l.A)(),
                    {
                        t: s
                    } = (0, y.Bd)(),
                    a = (0, d.A)(t.breakpoints.down("md")),
                    {
                        announcementsDate: o,
                        announcementsViewType: C,
                        handleExpand: A,
                        isExpanded: _,
                        setAnnouncementsViewType: T
                    } = function(n) {
                        const [t, s] = (0, i.useState)(!1), r = (0, i.useCallback)((() => {
                            s(!t)
                        }), [t]), [a, o] = (0, i.useState)([]), [l, d] = (0, i.useState)([]), [c, u] = (0, i.useState)("all"), {
                            i18n: {
                                resolvedLanguage: m
                            }
                        } = (0, y.Bd)();
                        return (0, i.useEffect)((() => {
                            b.IQ.getHomeGeneralFeature({
                                locale: "en_US" === m ? "en" : m,
                                site: (null == n ? void 0 : n.site.enum) || ""
                            }, {
                                category: "press",
                                environment: (null == n ? void 0 : n.features.environment) || "",
                                language: m
                            }).then((n => {
                                o((null == n ? void 0 : n.sort(((n, t) => {
                                    var s, r;
                                    return Date.parse(null != (s = t.start_date) ? s : "01 Jan 1970 00:00:00 GMT") - Date.parse(null != (r = n.start_date) ? r : "01 Jan 1970 00:00:00 GMT")
                                }))) || [])
                            }))
                        }), [m, n]), (0, i.useEffect)((() => {
                            b.IQ.getHomeGeneralFeature({
                                locale: "en_US" === m ? "en" : m,
                                site: (null == n ? void 0 : n.site.enum) || ""
                            }, {
                                category: "announcements",
                                environment: (null == n ? void 0 : n.features.environment) || "",
                                language: m
                            }).then((n => {
                                d((null == n ? void 0 : n.sort(((n, t) => {
                                    var s, r;
                                    return Date.parse(null != (s = t.start_date) ? s : "01 Jan 1970 00:00:00 GMT") - Date.parse(null != (r = n.start_date) ? r : "01 Jan 1970 00:00:00 GMT")
                                }))) || [])
                            }))
                        }), [m, n]), {
                            announcementsDate: (0, i.useMemo)((() => {
                                switch (c) {
                                    case "all":
                                        return [...a, ...l];
                                    case "press":
                                        return [...a];
                                    case "announcements":
                                        return [...l];
                                    default:
                                        return []
                                }
                            }), [l, c, a]),
                            announcementsViewType: c,
                            handleExpand: r,
                            isExpanded: t,
                            setAnnouncementsViewType: u
                        }
                    }(n);
                return (0, j.jsxs)(c.A, {
                    "data-test-id": "home-announcements",
                    children: [(0, j.jsx)(u.A, {
                        sx: Object.assign({
                            width: 1,
                            mt: 5,
                            mb: 9
                        }, t.mixins.regularDivider)
                    }), (0, j.jsxs)(m.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            color: "common.pageText"
                        },
                        children: [(0, j.jsx)(h.A, {
                            sx: {
                                mb: 1,
                                fontSize: "2.5rem",
                                color: "common.accent"
                            }
                        }), (0, j.jsx)(x.A, {
                            "data-test-id": "home-announcements-label",
                            variant: a ? f.dL.CAPTION_28_LIGHT_UP : f.dL.CAPTION_35_LIGHT_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: v.NN.sanitizeHtml(s("heading.news.label"))
                            }
                        }), (null == n ? void 0 : n.features.announcements) && (null == n ? void 0 : n.features.newsStories) && (0, j.jsxs)(g.A, {
                            "data-test-id": "home-announcements-toggle-button-group",
                            color: "primary",
                            value: C,
                            exclusive: !0,
                            onChange: (n, t) => {
                                T(t)
                            },
                            sx: {
                                mt: 3,
                                "& .MuiToggleButton-root": {
                                    height: 40,
                                    borderRadius: 10,
                                    color: "common.pageText",
                                    backgroundColor: "rgba(0, 0, 0, 0.2)"
                                }
                            },
                            children: [(0, j.jsx)(p.A, {
                                value: "all",
                                children: (0, j.jsx)(x.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: v.NN.sanitizeHtml(s("report.allccy.label"))
                                    }
                                })
                            }), (0, j.jsx)(p.A, {
                                value: "press",
                                children: (0, j.jsx)(x.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: v.NN.sanitizeHtml(s("heading.about.press.label"))
                                    }
                                })
                            }), (0, j.jsx)(p.A, {
                                value: "announcements",
                                children: (0, j.jsx)(x.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: v.NN.sanitizeHtml(s("heading.about.announcements.label"))
                                    }
                                })
                            })]
                        }), (0, j.jsx)(r.fo, {
                            duration: 700,
                            indicators: !1,
                            arrowStyles: {
                                top: 140
                            },
                            children: o.map(((n, t) => (0, j.jsx)(r.Dr, {
                                handleExpand: A,
                                index: t,
                                isExpanded: _,
                                item: n
                            }, t)))
                        })]
                    })]
                })
            }

            function A({
                index: n,
                item: t
            }) {
                const s = (0, l.A)(),
                    r = (0, d.A)(s.breakpoints.down("sm"));
                return (0, j.jsxs)(c.A, {
                    sx: {
                        position: "relative"
                    },
                    children: [t.text && (0, j.jsx)(c.A, {
                        sx: {
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            display: "flex",
                            justifyContent: "center",
                            maxWidth: .8,
                            px: {
                                xs: 0,
                                sm: 4,
                                md: 18,
                                lg: 25
                            },
                            py: 5,
                            border: {
                                xs: "none",
                                md: "1px solid"
                            },
                            borderColor: "common.headerTitle",
                            color: "common.headerTitle",
                            transform: "translate(-50%, -50%)",
                            zIndex: 1
                        },
                        children: (0, j.jsx)(x.A, {
                            "data-test-id": `slide-banner-text-${n}`,
                            variant: r ? f.G0.H1_HEADER : f.dL.H40_BOLD,
                            sx: {
                                whiteSpace: {
                                    xs: "normal",
                                    sm: "nowrap"
                                },
                                textAlign: "center",
                                color: "common.white"
                            },
                            dangerouslySetInnerHTML: {
                                __html: v.NN.sanitizeHtml(t.text)
                            }
                        })
                    }), (0, j.jsx)(c.A, {
                        sx: {
                            height: {
                                xs: 460,
                                sm: 600
                            },
                            background: `url(${t.src}) no-repeat`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            zIndex: 0
                        },
                        "data-test-id": `slide-banner-${n}`
                    })]
                })
            }

            function _({
                parsedConfig: n
            }) {
                const t = (0, l.A)(),
                    s = (0, d.A)(t.breakpoints.down("sm")),
                    {
                        slideImages: a
                    } = function(n) {
                        const {
                            t
                        } = (0, y.Bd)();
                        return {
                            slideImages: (0, i.useMemo)((() => [{
                                src: (null == n ? void 0 : n.images["slide-1"]) || "",
                                text: t("home.default.slidetext1")
                            }, {
                                src: (null == n ? void 0 : n.images["slide-2"]) || "",
                                text: t("home.default.slidetext2")
                            }, {
                                src: (null == n ? void 0 : n.images["slide-3"]) || "",
                                text: t("home.default.slidetext3")
                            }]), [n, t])
                        }
                    }(n);
                return (0, j.jsx)(r.fo, {
                    "data-test-id": "home-banner",
                    autoPlay: !0,
                    indicators: !0,
                    height: s ? 460 : 600,
                    children: a.map(((n, t) => (0, j.jsx)(A, {
                        index: t,
                        item: n
                    }, t)))
                })
            }

            function T({
                parsedConfig: n
            }) {
                const t = (0, l.A)(),
                    {
                        t: s
                    } = (0, y.Bd)(),
                    r = (0, d.A)(t.breakpoints.down("md")),
                    {
                        contactUs: a
                    } = function(n) {
                        const [t, s] = (0, i.useState)(null), {
                            i18n: {
                                resolvedLanguage: r
                            }
                        } = (0, y.Bd)();
                        return (0, i.useEffect)((() => {
                            b.IQ.getHomeContactUs({
                                environment: (null == n ? void 0 : n.features.environment) || "",
                                language: r
                            }).then((n => {
                                s(n || null)
                            }))
                        }), [r, n]), {
                            contactUs: t
                        }
                    }(n);
                return (0, j.jsxs)(c.A, {
                    "data-test-id": "home-contact-us",
                    children: [(0, j.jsx)(u.A, {
                        sx: Object.assign({
                            width: 1,
                            mt: 5,
                            mb: 9
                        }, t.mixins.regularDivider)
                    }), (0, j.jsxs)(m.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            color: "common.pageText"
                        },
                        children: [(0, j.jsx)(x.A, {
                            variant: r ? f.dL.CAPTION_28_LIGHT_UP : f.dL.CAPTION_35_LIGHT_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: v.NN.sanitizeHtml(s("heading.contactus.label"))
                            }
                        }), (0, j.jsx)(c.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                width: .8,
                                py: 3,
                                mx: "auto"
                            },
                            children: (0, j.jsx)(x.A, {
                                component: "div",
                                variant: f.dL.H14,
                                "data-test-id": "home-contact-us-value",
                                dangerouslySetInnerHTML: {
                                    __html: v.NN.sanitizeHtml((null == a ? void 0 : a.value) || "")
                                },
                                sx: {
                                    "& h1, h2, h3, h4, h5": Object.assign({
                                        mt: 0,
                                        mb: 1
                                    }, t.typography[f.dL.H18_BOLD_UP], {
                                        textAlign: "center"
                                    }),
                                    "& p": {
                                        mt: 0,
                                        mb: 2.5,
                                        textAlign: "center",
                                        lineHeight: "1.25rem"
                                    },
                                    "& a": {
                                        color: "common.accent",
                                        textDecoration: "none",
                                        "&:active": {
                                            color: "common.accent"
                                        }
                                    }
                                }
                            })
                        })]
                    })]
                })
            }
            var w = s(71489);

            function k({
                parsedConfig: n
            }) {
                const t = (0, l.A)(),
                    {
                        t: s
                    } = (0, y.Bd)(),
                    a = (0, d.A)(t.breakpoints.down("md")),
                    {
                        handleExpand: o,
                        marketInsights: g,
                        isExpanded: p
                    } = function(n) {
                        const [t, s] = (0, i.useState)(!1), r = (0, i.useCallback)((() => {
                            s(!t)
                        }), [t]), [a, o] = (0, i.useState)([]), {
                            i18n: {
                                resolvedLanguage: l
                            }
                        } = (0, y.Bd)();
                        return (0, i.useEffect)((() => {
                            b.IQ.getHomeGeneralFeature({
                                locale: "en_US" === l ? "en" : l,
                                site: (null == n ? void 0 : n.site.enum) || ""
                            }, {
                                category: "marketinsights",
                                environment: (null == n ? void 0 : n.features.environment) || "",
                                language: l
                            }).then((n => {
                                o((null == n ? void 0 : n.sort(((n, t) => {
                                    var s, r;
                                    return Date.parse(null != (s = t.start_date) ? s : "01 Jan 1970 00:00:00 GMT") - Date.parse(null != (r = n.start_date) ? r : "01 Jan 1970 00:00:00 GMT")
                                }))) || [])
                            }))
                        }), [l, n]), {
                            handleExpand: r,
                            marketInsights: a,
                            isExpanded: t
                        }
                    }(n);
                return (0, j.jsxs)(c.A, {
                    "data-test-id": "home-market-insights",
                    children: [(0, j.jsx)(u.A, {
                        sx: Object.assign({
                            width: 1,
                            mt: 5,
                            mb: 9
                        }, t.mixins.regularDivider)
                    }), (0, j.jsxs)(m.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            color: "common.pageText"
                        },
                        children: [(0, j.jsx)(w.A, {
                            sx: {
                                mb: 1,
                                fontSize: "2.5rem",
                                color: "common.accent"
                            }
                        }), (0, j.jsx)(x.A, {
                            variant: a ? f.dL.CAPTION_28_LIGHT_UP : f.dL.CAPTION_35_LIGHT_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: v.NN.sanitizeHtml(s("heading.market.label"))
                            }
                        }), (0, j.jsx)(r.fo, {
                            duration: 700,
                            indicators: !1,
                            children: g.map(((n, t) => (0, j.jsx)(r.Dr, {
                                handleExpand: o,
                                index: t,
                                isExpanded: p,
                                item: n
                            }, t)))
                        })]
                    })]
                })
            }
            var S = s(53731),
                L = s(72281),
                I = s(15909),
                P = s(45281),
                D = s(89598);
            const H = {
                en_US: "en-US",
                zh_CN: "zh-Hans-CN",
                zh_HK: "zh-Hant"
            };

            function O() {
                const n = (0, l.A)(),
                    {
                        t,
                        i18n: {
                            resolvedLanguage: s
                        }
                    } = (0, y.Bd)();
                return (0, j.jsx)(c.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        mt: 4.5
                    },
                    children: (0, j.jsx)(x.A, {
                        variant: f.dL.BODY_12_BOLD,
                        sx: {
                            color: `${n.palette.grey[500]}`
                        },
                        children: `${t("table.home.lastUpdate")}: ${(new Date).toLocaleString(s&&H[s]?H[s]:H.en_US)}`
                    })
                })
            }
            var N = s(84478),
                $ = s(88440),
                E = s(18031),
                G = s(78261),
                U = s(64065),
                B = s(6304);

            function M({
                currencyList: n,
                extraWork: t,
                providedCcy: s,
                setProvidedCcy: a,
                sx: d
            }) {
                const u = (0, l.A)(),
                    m = (0, o.GV)(L.j$),
                    {
                        buttonRef: g,
                        onSelect: p,
                        open: h,
                        onOpen: f,
                        onClose: y
                    } = function({
                        extraWork: n,
                        providedCcy: t,
                        setProvidedCcy: s
                    }) {
                        const r = (0, i.useRef)(null),
                            [a, o] = (0, i.useState)(!1);
                        return {
                            buttonRef: r,
                            onSelect: (0, i.useCallback)((r => {
                                s(r), o(!1), n && r !== t && n()
                            }), [t, n, s]),
                            open: a,
                            onOpen: () => o(!0),
                            onClose: () => o(!1)
                        }
                    }({
                        extraWork: t,
                        providedCcy: s,
                        setProvidedCcy: a
                    });
                return (0, j.jsxs)(c.A, {
                    sx: Object.assign({
                        width: "100%",
                        display: "flex"
                    }, d),
                    children: [(0, j.jsxs)(N.A, {
                        ref: g,
                        onClick: f,
                        sx: {
                            backgroundColor: "white",
                            border: `2px solid ${u.palette.grey[500]}`,
                            borderRadius: u.spacing(.5),
                            color: "black",
                            display: "flex",
                            justifyContent: "space-between",
                            maxWidth: 480,
                            width: "100%",
                            "&:hover": {
                                backgroundColor: "white"
                            }
                        },
                        children: [(0, j.jsxs)(c.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0, j.jsx)($.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    marginRight: u.spacing(.625),
                                    display: "inline-block"
                                },
                                image: `/images/currencies/${(null==m?void 0:m.currencies[s].type)===D.ay.CRYPTO?"crypto":"fiat"}/${s}.svg`
                            }), (0, j.jsx)(x.A, {
                                component: "span",
                                children: s
                            })]
                        }), h ? (0, j.jsx)(B.A, {}) : (0, j.jsx)(U.A, {})]
                    }), (0, j.jsx)(E.A, {
                        BackdropComponent: r.aA,
                        anchorEl: g.current,
                        onClose: y,
                        open: h,
                        sx: {
                            height: 256
                        },
                        children: n.map((n => {
                            var t;
                            return (0, j.jsxs)(G.A, {
                                onClick: () => p(n),
                                selected: s === n,
                                value: n,
                                sx: {
                                    alignItems: "center",
                                    display: "flex",
                                    height: u.spacing(6),
                                    p: 2,
                                    width: null == g || null == (t = g.current) ? void 0 : t.offsetWidth,
                                    "&:hover": {
                                        backgroundColor: "background.selectedCurrency",
                                        color: "black"
                                    }
                                },
                                children: [(0, j.jsx)($.A, {
                                    component: "img",
                                    sx: {
                                        width: 20,
                                        marginRight: u.spacing(.625),
                                        display: "inline-block"
                                    },
                                    image: `/images/currencies/${(null==m?void 0:m.currencies[n].type)===D.ay.CRYPTO?"crypto":"fiat"}/${n}.svg`
                                }), (0, j.jsx)(x.A, {
                                    children: n
                                })]
                            }, n)
                        }))
                    })]
                })
            }
            var z = s(11347);

            function W() {
                const n = (0, l.A)();
                return (0, j.jsxs)(c.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center"
                    },
                    children: [(0, j.jsx)(z.A, {
                        variant: "rectangular",
                        width: 480,
                        height: 40,
                        sx: {
                            borderRadius: n.spacing(.5),
                            margin: n.spacing(0, 1)
                        }
                    }), (0, j.jsx)(z.A, {
                        variant: "rectangular",
                        width: 480,
                        height: 40,
                        sx: {
                            borderRadius: n.spacing(.5),
                            margin: n.spacing(0, 1)
                        }
                    })]
                })
            }

            function R({
                priceType: n,
                currencySymbol: t,
                amount: s,
                decimalPrecision: r
            }) {
                const i = (0, l.A)();
                return (0, j.jsxs)(x.A, {
                    sx: {
                        margin: i.spacing(0, 1),
                        color: i.palette.grey[700]
                    },
                    children: [(0, j.jsx)(x.A, {
                        component: "span",
                        variant: f.dL.BODY_14_BOLD,
                        children: `${n}:`
                    }), s ? ` ${t}${S.DW.convertToFormattedNumber(s,r)}` : " ----"]
                })
            }
            var V = s(99859),
                F = s(78538);
            var Y = s(69927),
                J = s(48792),
                Q = s(22122),
                q = s(97293),
                X = s(82210),
                K = s(74556),
                Z = s(4629);
            const ee = {
                    cmlTtl: "heading.cumulative.total.label",
                    cmlQty: "heading.cumulative.quantity.label",
                    total: "heading.totalonly.label",
                    qty: "heading.quantity.label",
                    price: "heading.price.label"
                },
                ne = ["", "", "", "-", "-"];

            function te({
                data: n,
                decimalPrecision: t,
                reverse: s,
                title: r
            }) {
                const {
                    t: a
                } = (0, y.Bd)(), o = (0, l.A)(), u = (0, d.A)(o.breakpoints.down("md")), m = (0, i.useMemo)((() => s ? ne.reverse() : ne), [s]);
                return (0, j.jsxs)(c.A, {
                    sx: Object.assign({
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                        maxWidth: 480
                    }, u ? {
                        width: "100%",
                        margin: "inherit",
                        overflowX: "scroll"
                    } : {
                        width: 480,
                        margin: o.spacing(0, 1),
                        overflowX: "inherit"
                    }),
                    children: [!u && (0, j.jsx)(x.A, {
                        sx: {
                            mb: 1.25
                        },
                        variant: f.dL.CAPTION_23_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: v.NN.sanitizeHtml(a(r))
                        }
                    }), (0, j.jsx)(Y.A, {
                        sx: {
                            backgroundColor: "transparent"
                        },
                        component: J.A,
                        children: (0, j.jsxs)(Q.A, {
                            size: "small",
                            children: [(0, j.jsx)(q.A, {
                                children: (0, j.jsx)(X.A, {
                                    sx: {
                                        backgroundColor: `${o.palette.grey[300]}`
                                    },
                                    children: (s ? Object.values(ee).reverse() : Object.values(ee)).map((n => (0, j.jsx)(K.A, {
                                        align: "left",
                                        sx: {
                                            color: `${o.palette.grey[700]}`,
                                            whiteSpace: "nowrap"
                                        },
                                        children: (0, j.jsx)(x.A, {
                                            variant: f.dL.H12_BOLD_UP,
                                            dangerouslySetInnerHTML: {
                                                __html: v.NN.sanitizeHtml(a(n))
                                            }
                                        })
                                    }, n)))
                                })
                            }), n && n.length ? (0, j.jsx)(Z.A, {
                                children: n.map(((r, i) => {
                                    let a = [S.DW.convertToFormattedNumber(n.slice(0, i + 1).reduce(((n, t) => n + t.total), 0), t), S.DW.convertToFormattedNumber(n.slice(0, i + 1).reduce(((n, t) => n + t.quantity), 0), t), S.DW.convertToFormattedNumber(n[i].total, t), S.DW.convertToFormattedNumber(n[i].quantity, t), S.DW.convertToFormattedNumber(n[i].price, t)];
                                    return s && (a = a.reverse()), (0, j.jsx)(X.A, {
                                        children: a.map(((t, s) => (0, j.jsx)(K.A, {
                                            sx: Object.assign({}, i + 1 === n.length ? {
                                                border: "none"
                                            } : {}, {
                                                color: "common.orderBookTableText"
                                            }),
                                            children: t
                                        }, `${i}${s}`)))
                                    }, i)
                                }))
                            }) : (0, j.jsx)(Z.A, {
                                children: (0, j.jsx)(X.A, {
                                    children: m.map(((n, t) => (0, j.jsx)(K.A, {
                                        sx: {
                                            border: "none"
                                        },
                                        children: n
                                    }, `emptyCell${t}`)))
                                })
                            })]
                        })
                    })]
                })
            }

            function se({
                tables: n
            }) {
                const {
                    t
                } = (0, y.Bd)(), {
                    selectedTab: s,
                    onTabChange: r
                } = function() {
                    const [n, t] = (0, i.useState)(0);
                    return {
                        onTabChange: (0, i.useCallback)(((n, s) => {
                            t(s)
                        }), []),
                        selectedTab: n
                    }
                }();
                return (0, j.jsxs)(c.A, {
                    sx: {
                        overflowX: "scroll"
                    },
                    children: [(0, j.jsx)(V.A, {
                        variant: "fullWidth",
                        value: s,
                        indicatorColor: "secondary",
                        textColor: "inherit",
                        onChange: r,
                        children: n.map((({
                            title: n
                        }) => (0, j.jsx)(F.A, {
                            label: t(n)
                        }, n)))
                    }), n.map((({
                        data: n,
                        decimalPrecision: t,
                        title: r,
                        reverse: i
                    }, a) => (0, j.jsx)(c.A, {
                        hidden: s !== a,
                        id: `full-width-tabpanel-${a}`,
                        dir: "rtl",
                        children: s === a && (0, j.jsx)(c.A, {
                            sx: {
                                p: 2
                            },
                            children: (0, j.jsx)(te, {
                                title: r,
                                data: n,
                                decimalPrecision: t,
                                reverse: i
                            })
                        })
                    }, r)))]
                })
            }

            function re({
                parsedConfig: n
            }) {
                var t, s, r, a, u;
                const m = (0, l.A)(),
                    g = (0, d.A)(m.breakpoints.down("md")),
                    p = (0, o.GV)(I.Uc),
                    h = (0, o.GV)(I.f2),
                    y = (0, o.GV)(L.j$),
                    {
                        decimalPrecision: v,
                        orderPairResponse: b,
                        orderPairVisibility: C,
                        setOrderPairVisibility: A,
                        setSettlementCcy: _,
                        setTradedCcy: T,
                        settlementCcy: w,
                        tables: k,
                        tradedCcy: H,
                        tradedCcyList: N
                    } = function({
                        currencyStatic: n,
                        defaultCoin: t = D.$X.BTC,
                        defaultFiat: s = D.$X.USD,
                        parsedConfig: r
                    }) {
                        const a = (0, o.jL)(),
                            l = (0, o.GV)(o.eI),
                            d = (0, o.GV)(o._G),
                            [c, u] = (0, i.useState)(t),
                            [m, x] = (0, i.useState)(s),
                            [g, p] = (0, i.useState)(!1);
                        (0, i.useEffect)((() => {
                            c && m && (a((0, o.SY)({
                                tradedCcy: c,
                                settlementCcy: m
                            })), a((0, o.lU)({
                                tradedCcy: c,
                                settlementCcy: m
                            })))
                        }), [a, c, m]), (0, i.useEffect)((() => {
                            c && m && r && a((0, o.aD)({
                                tradedCcy: c,
                                settlementCcy: m,
                                market: r.site.market
                            })).finally((() => {
                                p(!0)
                            }))
                        }), [c, m, r, a]);
                        const h = (0, i.useMemo)((() => {
                            if (!n) return null;
                            const t = Object.values(n.currencyPairs),
                                s = Object.keys(n.currencies),
                                r = t.filter((n => {
                                    var t;
                                    return null == (t = n.engineSettings) ? void 0 : t.displayEnabled
                                }));
                            return s.filter((n => r.reduce(((n, t) => n.includes(t.tradedCcy) ? n : [...n, t.tradedCcy]), []).includes(n))).reduce(((n, t) => Object.assign(n, {
                                [t]: s.filter((n => r.filter((n => n.tradedCcy === t)).reduce(((n, t) => n.includes(t.settlementCcy) ? n : [...n, t.settlementCcy]), []).includes(n)))
                            })), {})
                        }), [n]);
                        (0, i.useEffect)((() => {
                            h && h[c] && x(h[c][0])
                        }), [h, c]);
                        const f = (0, i.useMemo)((() => {
                                var t;
                                return (null == n || null == (t = n.currencyPairs[c + m]) ? void 0 : t.priceDecimals) || 5
                            }), [n, c, m]),
                            y = (0, i.useMemo)((() => {
                                var n, t;
                                return [{
                                    title: "table.snapshot.bid.header",
                                    decimalPrecision: f,
                                    reverse: !1,
                                    data: null != (n = null == l ? void 0 : l.bids) ? n : [],
                                    id: "1"
                                }, {
                                    title: "table.snapshot.ask.header",
                                    decimalPrecision: f,
                                    reverse: !0,
                                    data: null != (t = null == l ? void 0 : l.asks) ? t : [],
                                    id: "2"
                                }]
                            }), [f, l]);
                        return {
                            decimalPrecision: f,
                            orderPairResponse: d,
                            orderPairVisibility: g,
                            setOrderPairVisibility: p,
                            setSettlementCcy: x,
                            setTradedCcy: u,
                            settlementCcy: m,
                            tables: y,
                            tradedCcy: c,
                            tradedCcyList: h
                        }
                    }({
                        currencyStatic: y,
                        defaultCoin: p,
                        defaultFiat: h,
                        parsedConfig: n
                    }),
                    $ = (null == n ? void 0 : n.site.enum) === P.Ob._OSLAU_COM;
                return (0, j.jsxs)(c.A, {
                    "data-test-id": "order-book",
                    sx: Object.assign({
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        margin: $ ? 0 : m.spacing(5, 0, 4),
                        backgroundColor: "#fff"
                    }, $ ? {
                        padding: "40px 0"
                    } : {}),
                    children: [(0, j.jsx)(c.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: (0, j.jsxs)(x.A, {
                            component: "span",
                            typography: f.dL.BODY_23_LIGHT_UP,
                            sx: {
                                color: m.palette.grey[600]
                            },
                            children: [`1 ${H} = `, (0, j.jsxs)(x.A, {
                                component: "span",
                                typography: f.dL.H28_BOLD_UP,
                                sx: {
                                    color: "common.accent"
                                },
                                children: [w && (null == y || null == (t = y.currencies[w]) ? void 0 : t.symbol), b && C && (null == b || null == (s = b[`${H}${w}`]) ? void 0 : s.last) && S.DW.convertToFormattedNumber(null == b || null == (r = b[`${H}${w}`]) ? void 0 : r.last, v) || "----"]
                            }), ` ${w}`]
                        })
                    }), (0, j.jsxs)(c.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            marginBottom: m.spacing(2.5)
                        },
                        children: [b && (null == n ? void 0 : n.features.ticker.low) && (0, j.jsx)(R, {
                            amount: null == (a = b[`${H}${w}`]) ? void 0 : a.low,
                            currencySymbol: "$",
                            decimalPrecision: v,
                            priceType: "Low"
                        }), b && (null == n ? void 0 : n.features.ticker.high) && (0, j.jsx)(R, {
                            amount: null == (u = b[`${H}${w}`]) ? void 0 : u.high,
                            currencySymbol: "$",
                            decimalPrecision: v,
                            priceType: "High"
                        })]
                    }), (0, j.jsx)(c.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: C ? (0, j.jsxs)(c.A, {
                            sx: {
                                width: "100%",
                                display: "flex",
                                justifyContent: "center"
                            },
                            children: [(0, j.jsx)(c.A, {
                                sx: {
                                    flexGrow: 1,
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    m: m.spacing(0, 1, 0, 2),
                                    width: 480
                                },
                                children: N && H && (0, j.jsx)(M, {
                                    currencyList: Object.keys(N),
                                    providedCcy: H,
                                    setProvidedCcy: T,
                                    extraWork: () => A(!1),
                                    sx: {
                                        justifyContent: "flex-end"
                                    }
                                })
                            }), (0, j.jsx)(c.A, {
                                sx: {
                                    flexGrow: 1,
                                    m: m.spacing(0, 2, 0, 1),
                                    width: 480
                                },
                                children: N && H && w && N[H] && (0, j.jsx)(M, {
                                    currencyList: N[H],
                                    providedCcy: w,
                                    setProvidedCcy: _,
                                    extraWork: () => {
                                        A(!1)
                                    },
                                    sx: {
                                        justifyContent: "flex-start"
                                    }
                                })
                            })]
                        }) : (0, j.jsx)(W, {})
                    }), (0, j.jsx)(c.A, {
                        sx: {
                            color: `${m.palette.grey[700]}`,
                            display: "flex",
                            justifyContent: "center",
                            mt: 2.5
                        },
                        children: g ? (0, j.jsx)(se, {
                            tables: k
                        }) : k.map((({
                            data: n,
                            decimalPrecision: t,
                            title: s,
                            reverse: r,
                            id: i
                        }) => (0, j.jsx)(te, {
                            title: s,
                            data: n,
                            decimalPrecision: t,
                            reverse: r
                        }, i)))
                    }), (0, j.jsx)(O, {})]
                })
            }

            function ie() {
                return (0, j.jsx)(r.UK, {
                    children: (0, j.jsx)(ae, {})
                })
            }

            function ae() {
                const {
                    loadingStatus: n,
                    parsedConfig: t,
                    themeConfig: s
                } = function() {
                    const n = (0, o.jL)(),
                        {
                            parsedConfig: t
                        } = (0, a.Qp)(),
                        s = (0, i.useCallback)((t => {
                            const s = {
                                environment: null == t ? void 0 : t.features.environment
                            };
                            n((0, o.ej)(s))
                        }), [n]),
                        {
                            loadingStatus: r,
                            themeConfig: l
                        } = (0, a.bP)({
                            loadComponentConfig: s,
                            loadComponentInfo: () => Promise.resolve(),
                            parsedConfig: t
                        });
                    return {
                        loadingStatus: r,
                        parsedConfig: t,
                        themeConfig: l
                    }
                }();
                return (0, j.jsxs)(r.mf, {
                    loadingStatus: n,
                    theme: s,
                    sx: {
                        "&.MuiContainer-root": {
                            padding: 0
                        }
                    },
                    maxWidth: !1,
                    children: [(0, j.jsx)(_, {
                        parsedConfig: t
                    }), (null == t ? void 0 : t.features.trade.enabled) && (null == t ? void 0 : t.features.orderBook) && (0, j.jsx)(re, {
                        parsedConfig: t
                    }), (null == t ? void 0 : t.features.marketInsight) && (0, j.jsx)(k, {
                        parsedConfig: t
                    }), ((null == t ? void 0 : t.features.announcements) || (null == t ? void 0 : t.features.newsStories)) && (0, j.jsx)(C, {
                        parsedConfig: t
                    }), (null == t ? void 0 : t.pages.contact) && (0, j.jsx)(T, {
                        parsedConfig: t
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=home.a65b2b5b6decd629.js.map