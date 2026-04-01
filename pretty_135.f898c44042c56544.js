try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "12476ee8-c9b3-4f32-bed9-89f3ea4aa9e0", n._sentryDebugIdIdentifier = "sentry-dbid-12476ee8-c9b3-4f32-bed9-89f3ea4aa9e0")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [135], {
        21135: (n, t, i) => {
            i.r(t), i.d(t, {
                default: () => xi
            });
            var s = i(45215),
                l = i(15909),
                o = i(96612),
                a = i(76338),
                r = i(27336),
                d = i(83611),
                c = i(65505),
                u = i(94617),
                p = i(7552),
                h = i(39748),
                x = i(9524),
                g = i(64660),
                m = i(95637),
                S = i(40685),
                I = i(53731),
                j = i(45281),
                A = i(2520),
                f = i(99024),
                y = i(79433),
                v = i(45673),
                b = i(3478),
                _ = i(77875),
                T = i(53e3),
                E = i(10435),
                C = i(63591),
                O = i(65472),
                R = i(48231),
                L = i(93099),
                k = i(11347),
                G = i(60858);
            var D = i(69500);

            function w() {
                var n;
                const t = (0, R.A)(),
                    {
                        t: i
                    } = (0, f.Bd)(),
                    {
                        confirmResponse: s
                    } = function() {
                        const n = (0, h.g)(),
                            [t, i] = (0, p.useState)(null),
                            s = (0, p.useMemo)((() => n.token), [n.token]);
                        return (0, p.useEffect)((() => {
                            s && G.p.confirmWithdraw({
                                token: s,
                                action: "confirmWithdraw"
                            }).then((n => n && i(n))).catch((n => {
                                const t = Object.assign({}, n.data, {
                                    isError: n.status >= 400
                                });
                                i(t)
                            }))
                        }), [s]), {
                            confirmResponse: t
                        }
                    }();
                return (0, D.jsx)(d.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        width: 1
                    },
                    children: (0, D.jsxs)(d.A, {
                        sx: Object.assign({}, t.mixins.responsiveWidth, {
                            display: "flex",
                            flexDirection: "column",
                            color: "common.pageText"
                        }),
                        children: [(0, D.jsx)(L.A, {
                            variant: m.dL.CAPTION_23_LIGHT_UP,
                            sx: {
                                margin: t.spacing(1, 0)
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(i("withdrawal.confirmation.title"))
                            }
                        }), s ? (0, D.jsx)(L.A, {
                            variant: m.dL.BODY_14_MEDIUM,
                            sx: {
                                color: s.isError ? "common.red" : "common.pageText"
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(i(null != (n = s.i18nMessage) ? n : ""))
                            }
                        }) : (0, D.jsx)(k.A, {
                            height: 30,
                            width: 300
                        })]
                    })
                })
            }
            var N = i(89201),
                M = i(41845);

            function P() {
                const n = (0, R.A)();
                return (0, D.jsx)(d.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        width: 1
                    },
                    children: (0, D.jsx)(d.A, {
                        sx: Object.assign({}, n.mixins.responsiveWidth, {
                            padding: n.spacing(4, 2),
                            display: "flex",
                            alignItems: "center",
                            flexDirection: "column",
                            color: "common.pageText"
                        }),
                        children: (0, D.jsx)(M.A, {
                            sx: {
                                height: "100%"
                            }
                        })
                    })
                })
            }
            var U = i(13475),
                B = i(30915);
            const V = ({
                    pageType: n
                }) => {
                    const t = (0, R.A)(),
                        i = (0, U.A)(t.breakpoints.down("md")),
                        {
                            i18n: {
                                resolvedLanguage: s
                            }
                        } = (0, f.Bd)(),
                        {
                            pageContent: l,
                            pageTitle: o
                        } = (0, B.s)({
                            pageType: n,
                            language: s
                        });
                    return (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignSelf: "center",
                            width: "100%",
                            maxWidth: {
                                xl: 1600,
                                lg: 1300,
                                md: 990,
                                xs: 1
                            }
                        },
                        children: [o && (0, D.jsx)(L.A, {
                            variant: i ? m.UM.HEADING_5 : m.UM.HEADING_1,
                            sx: {
                                marginX: (0, I.ju)(8),
                                [t.breakpoints.down("md")]: {
                                    marginX: (0, I.ju)(24)
                                }
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(o)
                            }
                        }), l && (0, D.jsx)(L.A, {
                            variant: m.UM.BODY_3,
                            sx: {
                                marginX: (0, I.ju)(8),
                                [t.breakpoints.down("md")]: {
                                    marginX: (0, I.ju)(24)
                                },
                                h1: Object.assign({}, t.typography[m.UM.HEADING_1], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.HEADING_5])
                                }),
                                h2: Object.assign({}, t.typography[m.UM.HEADING_2], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.HEADING_6])
                                }),
                                h3: Object.assign({}, t.typography[m.UM.HEADING_3], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.BODY_1])
                                }),
                                h4: Object.assign({}, t.typography[m.UM.HEADING_4], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.BODY_2])
                                }),
                                h5: Object.assign({}, t.typography[m.UM.HEADING_5], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.BODY_2])
                                }),
                                h6: Object.assign({}, t.typography[m.UM.HEADING_6], {
                                    [t.breakpoints.down("md")]: Object.assign({}, t.typography[m.UM.BODY_2])
                                })
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(l)
                            }
                        })]
                    })
                },
                H = p.lazy((() => N.rp)),
                J = p.lazy((() => N.ti)),
                z = p.lazy((() => N.rp)),
                F = p.lazy((() => N.sv)),
                Y = p.lazy((() => N.my)),
                W = p.lazy((() => N.rp)),
                $ = p.lazy((() => N.rp)),
                q = p.lazy((() => N.e_)),
                K = p.lazy((() => N.Mr)),
                X = p.lazy((() => N.v8)),
                Z = p.lazy((() => N.uq)),
                Q = p.lazy((() => N._s)),
                ee = p.lazy((() => N.rp)),
                ne = p.lazy((() => N.$J)),
                te = p.lazy((() => N.vg)),
                ie = p.lazy((() => N.o$)),
                se = p.lazy((() => N.fl)),
                le = p.lazy((() => N.rp)),
                oe = p.lazy((() => N.hI)),
                ae = p.lazy((() => N.RD)),
                re = p.lazy((() => N.Cn)),
                de = p.lazy((() => N.EU)),
                ce = p.lazy((() => N.td)),
                ue = p.lazy((() => N.rp)),
                pe = p.lazy((() => N.WS)),
                he = p.lazy((() => N.J9)),
                xe = p.lazy((() => N.an)),
                ge = p.lazy((() => N.l3)),
                me = ({
                    isLoggedIn: n,
                    userInitialUrl: t,
                    signInPath: i,
                    loginFlow: s
                }) => {
                    if (p.useEffect((() => {
                            if (n && "/asset/overview" === t) {
                                const n = localStorage.getItem("redirectURL"),
                                    t = (0, I.z6)(n);
                                if (t) return t.startsWith("http") ? (localStorage.removeItem("redirectURL"), void(window.location.href = t)) : void 0;
                                const i = window.location.hostname.endsWith("osltest.com") ? "https://trade-hk-qa.osltest.com/asset/overview" : "https://trade-hk.osl.com/asset/overview",
                                    s = window.location.search,
                                    l = s ? `${i}${s}` : i,
                                    o = (0, I.z6)(l);
                                o && (window.location.href = o)
                            }
                        }), [n, t, s]), !n || "/asset/overview" !== t) return (0, D.jsx)(h.C5, {
                        to: n ? t : i
                    })
                };

            function Se({
                shouldUseV3PreloginFlowDesign: n,
                shouldUseV3PortfolioPageDesign: t,
                shouldUseV3ActivitiesPageDesign: i,
                useRetailDesign: a,
                isOSL: d
            }) {
                var c, u, x, g;
                const S = T.GJ[T.pS.HOME].path,
                    f = T.GJ[T.pS.PORTFOLIO].path,
                    y = T.GJ[T.pS.SIGN_IN].path,
                    v = d ? y : S,
                    b = (0, s.GV)(o.dc),
                    _ = (0, s.GV)(o.X4),
                    R = null == (c = null == (u = (0, s.GV)(s.AP)) ? void 0 : u.registrationEnabled) || c,
                    L = null == (x = null == (g = (0, s.GV)(s.AP)) ? void 0 : g.siteEnabled) || x,
                    k = (0, s.GV)(s.yY),
                    G = (0, s.GV)(s.DL),
                    N = (0, s.GV)(E.sO),
                    M = (0, s.GV)(E.mj),
                    U = M === j.Ob._OSLLC_COM,
                    B = M === j.Ob._OSLLC_COM,
                    Se = M === j.Ob._OSLAU_COM,
                    Ie = B || Se ? m.Kq : m.zA,
                    je = (0, h.zy)(),
                    Ae = (0, s.GV)(l.T0),
                    fe = null == Ae ? void 0 : Ae.tradeRestricted,
                    ye = null == Ae ? void 0 : Ae.rfqRestricted,
                    ve = (0, O.u)();
                return p.useEffect((() => window.scrollTo(0, 0)), [je.key]), (0, D.jsxs)(h.BV, {
                    children: [(0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.ADMIN].path}/*`,
                        element: (0, D.jsx)(P, {})
                    }), (0, D.jsx)(h.qh, {
                        path: S,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(X, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_ABOUT].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(H, {
                                pageType: C.hI.ABOUT_US
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_SECURITY].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(le, {
                                pageType: C.hI.SECURITY
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_API].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(z, {
                                pageType: C.hI.API_REFERENCE
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_FAQ].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)($, {
                                pageType: C.hI.FAQ
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_TERMS].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(re, {
                                pageType: C.hI.TERMS_OF_USE
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_KYC].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: !(null == G || !G.isTermsOfUsePageDisplayed),
                            fallbackPath: b ? N : v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(re, {
                                    pageType: C.hI.KYC
                                })
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_DISCLAIMER].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(re, {
                                pageType: C.hI.DISCLAIMER
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_FEES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(q, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PAGES_RETAIL_FEES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_RETAIL_FEES
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PAGES_PI_FEES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_PI_FEES
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_RETAIL_INVESTORS].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_RETAIL_INVESTORS
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PAGES_API].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_API_REFERENCE
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_LEGALS].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_LEGALS
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_RISK_DISCLOSURE].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_RISK_DISCLOSURE
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PRIVACY_POLICY].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_PRIVACY_POLICY
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_TRADING_RULES].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_TRADING_RULES
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_TERMS_CONDITIONS].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(pe, {
                                pageType: C.hI.V3_TERMS_CONDITIONS
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_PRIVACY].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(ee, {
                                pageType: C.hI.PRIVACY
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_CONTACT].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(W, {
                                pageType: C.hI.CONTACT
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.V3_PAGES_CONTACT].path,
                        element: (0, D.jsx)(V, {
                            pageType: C.hI.CONTACT
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PAGES_PRODUCT_DISCLOSURE].path,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(ue, {
                                pageType: C.hI.PRODUCT_DISCLOSURE
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.SIGN_IN].path,
                        element: n ? (0, D.jsx)(r.A, {
                            theme: B || Se ? m.f_ : ve,
                            children: (0, D.jsx)(A.oB, {
                                "data-component-id": "v3-login-page",
                                forgotPasswordPath: T.GJ[T.pS.FORGOT_PASSWORD].path,
                                registerPath: T.GJ[T.pS.REGISTER].path,
                                colorSet: Ie
                            })
                        }) : (0, D.jsx)(A.O5, {
                            forgotPasswordPath: T.GJ[T.pS.FORGOT_PASSWORD].path,
                            registerPath: T.GJ[T.pS.REGISTER].path
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.REGISTER].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: !b && R && L,
                            fallbackPath: N,
                            children: n ? (0, D.jsx)(A.c7, {
                                "data-component-id": "v3-register-page"
                            }) : (0, D.jsx)(A.UZ, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.FORGOT_PASSWORD].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: !b,
                            fallbackPath: N,
                            children: n ? (0, D.jsx)(r.A, {
                                theme: B || Se ? m.f_ : ve,
                                children: (0, D.jsx)(A.Lc, {
                                    isHKSite: B,
                                    isAUSite: Se
                                })
                            }) : (0, D.jsx)(A.Gv, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.REGISTER_VERIFY_REGISTRATION].path}/:verificationToken`,
                        element: (0, D.jsx)(T.OV, {
                            condition: !b,
                            fallbackPath: N,
                            children: (0, D.jsx)(p.Suspense, {
                                children: n ? (0, D.jsx)(r.A, {
                                    theme: B ? m.f_ : ve,
                                    children: (0, D.jsx)(ie, {
                                        "data-component-id": "v3-verify-registration",
                                        isNewAccount: !0,
                                        loginPath: T.GJ[T.pS.SIGN_IN].path,
                                        isHKSite: B
                                    })
                                }) : (0, D.jsx)(te, {
                                    isNewAccount: !0,
                                    loginPath: T.GJ[T.pS.SIGN_IN].path
                                })
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.REGISTER_RESET_PASSWORD].path}/:verificationToken`,
                        element: (0, D.jsx)(T.OV, {
                            condition: !b,
                            fallbackPath: N,
                            children: (0, D.jsx)(p.Suspense, {
                                children: n ? (0, D.jsx)(ie, {
                                    "data-component-id": "v3-reset-password",
                                    loginPath: T.GJ[T.pS.SIGN_IN].path,
                                    showImg: !1,
                                    isHKSite: B
                                }) : (0, D.jsx)(te, {
                                    loginPath: T.GJ[T.pS.SIGN_IN].path
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.PORTFOLIO]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.PORTFOLIO].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(Q, {
                                    enableV3Design: t && a
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.ACTIVITIES]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.ACTIVITIES].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(J, {
                                    enableV3Design: i && a
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.BUY_SELL]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.BUY_SELL].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b && !ye,
                            fallbackPath: ye ? f : v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(Y, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.FUNDS]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.FUNDS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(K, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.ASSET_ADDRESS]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.ASSET_ADDRESS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(F, {})
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.NOTIFICATIONS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(Z, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.SETTINGS]) && (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.SETTINGS].path}/*`,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(oe, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.REPORTS]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.REPORTS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ne, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.STORIES_ANNOUNCEMENTS]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ae, {
                                    announcementsPath: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path,
                                    pressPath: T.GJ[T.pS.STORIES_PRESS].path,
                                    marketPath: T.GJ[T.pS.STORIES_MARKET].path
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.STORIES_PRESS]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.STORIES_PRESS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ae, {
                                    announcementsPath: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path,
                                    pressPath: T.GJ[T.pS.STORIES_PRESS].path,
                                    marketPath: T.GJ[T.pS.STORIES_MARKET].path
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.STORIES_MARKET]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.STORIES_MARKET].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ae, {
                                    announcementsPath: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path,
                                    pressPath: T.GJ[T.pS.STORIES_PRESS].path,
                                    marketPath: T.GJ[T.pS.STORIES_MARKET].path
                                })
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.TRADE]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.TRADE].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b && !fe,
                            fallbackPath: fe ? f : v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(de, {})
                            })
                        })
                    }), (null == k ? void 0 : k[T.pS.WALLET_VERIFICATION]) && (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.WALLET_VERIFICATION].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ce, {})
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.CONFIRM_WITHDRAW].path,
                        element: (0, D.jsx)(w, {})
                    }), (0, D.jsx)(h.qh, {
                        path: "*",
                        element: (0, D.jsx)(me, {
                            isLoggedIn: b,
                            userInitialUrl: N,
                            signInPath: T.GJ[T.pS.SIGN_IN].path,
                            loginFlow: _
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.OAUTH].path}/:authType/*`,
                        element: (0, D.jsx)(p.Suspense, {
                            children: (0, D.jsx)(se, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.OAUTH_INFO].path}/*`,
                        element: (0, D.jsx)(A.c7, {
                            registrationFlow: I.mG.OAUTH_INFO
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.REGISTER_EMAIL_VERIFICATION].path}`,
                        element: (0, D.jsx)(r.A, {
                            theme: B || Se ? m.f_ : ve,
                            children: (0, D.jsx)(A.JM, {
                                colorSet: Ie
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.REGISTER_CALLBACK].path}`,
                        element: (0, D.jsx)(r.A, {
                            theme: B || Se ? m.f_ : ve,
                            children: (0, D.jsx)(A.v6, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.BIND_ACCOUNT].path}/*`,
                        element: (0, D.jsx)(A.c7, {
                            registrationFlow: I.mG.ACCOUNT_BIND,
                            forgotPasswordPath: T.GJ[T.pS.FORGOT_PASSWORD].path,
                            registerPath: T.GJ[T.pS.REGISTER].path
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: T.GJ[T.pS.REFERRALS].path,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(he, {})
                            })
                        })
                    }), U && (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.PREFERENCES].path}/*`,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(xe, {})
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.TRANSFER].path}`,
                        element: (0, D.jsx)(T.OV, {
                            condition: b,
                            fallbackPath: v,
                            children: (0, D.jsx)(p.Suspense, {
                                children: (0, D.jsx)(ge, {})
                            })
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.INVITATION_REGISTER_ACTIVITIES].path}`,
                        element: (0, D.jsx)(r.A, {
                            theme: m.f_,
                            children: (0, D.jsx)(A.u0, {})
                        })
                    }), (0, D.jsx)(h.qh, {
                        path: `${T.GJ[T.pS.INVITATION_REGISTER_SUCCESS].path}`,
                        element: (0, D.jsx)(r.A, {
                            theme: m.f_,
                            children: (0, D.jsx)(A.SA, {})
                        })
                    })]
                })
            }
            var Ie = i(72281),
                je = i(57973),
                Ae = i(31065),
                fe = i(75593);
            let ye = function(n) {
                    return n.ORDER_BOOK = "orderBook", n.USER_ACCOUNT = "account", n.MARKET_TICK = "marketTick", n
                }({}),
                ve = function(n) {
                    return n.AUTHORIZED = "authorized", n.UNAUTHORIZED = "unauthorized", n
                }({});
            var be = i(59697);
            var _e = i(21626);

            function Te() {
                var n;
                const {
                    parsedConfig: t
                } = (0, _e.Q)(), i = null == (n = (0, s.GV)(l.T0)) ? void 0 : n.uuid, o = (0, s.GV)(s.hX), {
                    orderBookHandler: a,
                    accountBalanceHandler: r,
                    marketTick: d
                } = function({
                    orderBookCcyPair: n
                }) {
                    const t = (0, s.jL)();
                    return {
                        accountBalanceHandler: (0, p.useCallback)((n => {
                            n.event === ye.USER_ACCOUNT && n.data.forEach((n => {
                                Object.values(n).forEach((n => t((0, l.Ee)(n))))
                            }))
                        }), [t]),
                        orderBookHandler: (0, p.useCallback)((n => {
                            n.event === ye.ORDER_BOOK && t((0, s.tN)({
                                asks: (0, I.PG)(null == n ? void 0 : n.data[0], "asks"),
                                bids: (0, I.PG)(null == n ? void 0 : n.data[0], "bids")
                            }))
                        }), [t]),
                        marketTick: (0, p.useCallback)((i => {
                            if (i.event === ye.MARKET_TICK) {
                                n && i.data[0][n.tradedCcy + n.settlementCcy] && t((0, s.Wn)(i.data[0]));
                                const l = Object.keys(i.data[0])[0],
                                    o = Object.assign({}, i.data[0][l], {
                                        lastPrice: i.data[0][l].last
                                    });
                                delete o.last, t((0, be.h)({
                                    [l]: o
                                }))
                            }
                        }), [t, n])
                    }
                }({
                    orderBookCcyPair: o
                }), c = (0, p.useMemo)((() => {
                    var n;
                    return null == t || null == (n = t.site) ? void 0 : n.market
                }), [t]), u = (0, p.useMemo)((() => c ? {
                    channel: "public/orderBook/" + c + "/" + (null == o ? void 0 : o.tradedCcy) + (null == o ? void 0 : o.settlementCcy),
                    isAuthorized: ve.UNAUTHORIZED,
                    handler: a,
                    eventType: ye.ORDER_BOOK,
                    needToCheckPrevSubscription: !0
                } : null), [c, o, a]), h = (0, p.useMemo)((() => c ? {
                    channel: "public/tick/" + c + "/" + (null == o ? void 0 : o.tradedCcy) + (null == o ? void 0 : o.settlementCcy),
                    isAuthorized: ve.UNAUTHORIZED,
                    handler: d,
                    eventType: ye.MARKET_TICK,
                    needToCheckPrevSubscription: !1
                } : null), [c, d, o]), x = (0, p.useMemo)((() => ({
                    channel: "user_" + i,
                    isAuthorized: ve.AUTHORIZED,
                    handler: r,
                    eventType: ye.USER_ACCOUNT,
                    needToCheckPrevSubscription: !0
                })), [r, i]);
                return {
                    orderBookCcyPair: o,
                    subscriptionOrderBook: u,
                    subscriptionMarketTick: h,
                    subscriptionUserAccount: x,
                    userUuid: i
                }
            }
            const Ee = i(14766),
                Ce = (i(10305), {
                    transports: ["websocket"],
                    forceNew: !0,
                    reconnection: !0,
                    reconnectionAttempts: 1 / 0,
                    reconnectionDelay: 1e3,
                    autoConnect: !0
                });
            const Oe = function({
                isLoggedIn: n
            }) {
                const t = (0, p.useRef)(null),
                    [i, s] = (0, p.useState)(!1),
                    [l, o] = (0, p.useState)(null),
                    [a, r] = (0, p.useState)(null),
                    [d, c] = (0, p.useState)(null),
                    {
                        orderBookCcyPair: u,
                        subscriptionOrderBook: h,
                        subscriptionMarketTick: x,
                        subscriptionUserAccount: g,
                        userUuid: m
                    } = Te();
                (0, p.useEffect)((() => {
                    null != d && d.length && (d.forEach((n => {
                        var i;
                        const s = null != (i = null == a ? void 0 : a.findIndex((t => t.channel === n.channel))) ? i : -1;
                        var l;
                        s >= 0 && (null == (l = t.current) || l.emit("unsubscribe", n.channel), r((n => {
                            if (n) {
                                const t = [...n];
                                return t.splice(s, 1), t
                            }
                            return null
                        })))
                    })), c(null))
                }), [a, d]);
                const S = (0, p.useCallback)((n => {
                    var t;
                    return null != a && a.length && null != (t = null == a ? void 0 : a.findIndex((t => t.eventType === (null == n ? void 0 : n.eventType)))) ? t : -1
                }), [a]);
                (0, p.useEffect)((() => {
                    null != l && l.length && i && (l.forEach((i => {
                        if (i.needToCheckPrevSubscription) {
                            const n = S(i);
                            n >= 0 && null != a && a.length && c((t => t ? [...t, a[n]] : [a[n]]))
                        }
                        var s, l;
                        if ((null == i ? void 0 : i.isAuthorized) === ve.AUTHORIZED && n) null == (s = t.current) || s.on(i.channel, i.handler), null == (l = t.current) || l.emit("subscribe", i.channel);
                        else if ((null == i ? void 0 : i.isAuthorized) === ve.UNAUTHORIZED) {
                            var o, d;
                            null == (o = t.current) || o.on(i.channel, i.handler), null == (d = t.current) || d.emit("subscribe", i.channel)
                        }
                        r((n => {
                            const t = Object.assign({}, i);
                            return n ? [...n, t] : [t]
                        }))
                    })), o(null))
                }), [S, i, n, a, l]);
                const I = (0, p.useCallback)((() => {
                        const n = [];
                        null == a || a.forEach((t => {
                            n.push(t)
                        })), r(null), o(n)
                    }), [a]),
                    j = (0, p.useCallback)((() => {
                        m && g && o((n => n ? [...n, g] : [g]))
                    }), [g, m]),
                    A = (0, p.useCallback)((() => {
                        u && h && o((n => {
                            if (n) {
                                return [...n, h]
                            }
                            return [h]
                        })), u && x && o((n => {
                            if (n) {
                                return [...n, x]
                            }
                            return [x]
                        }))
                    }), [u, x, h]);
                (0, p.useEffect)((() => {
                    var n, i;
                    return t.current = Ee(window.location.origin, Ce), t.current.on("connect", (() => s(!0))), null == (n = t.current) || n.on("connect_error", (n => console.warn(n.message))), null == (i = t.current) || i.on("disconnect", (() => {
                        var n, i;
                        s(!1), null == (n = t.current) || n.off("connect"), null == (i = t.current) || i.off("connect_error")
                    })), () => {
                        var n;
                        null == (n = t.current) || n.disconnect()
                    }
                }), []), (0, p.useEffect)((() => {
                    var n;
                    null != (n = t.current) && n.connected && A()
                }), [A, i]), (0, p.useEffect)((() => {
                    var i;
                    n && null != (i = t.current) && i.connected && j()
                }), [n, j, i]), (0, p.useEffect)((() => {
                    var n, i, l;
                    null != (n = t.current) && n.connected && (null == (i = t.current) || i.off("reconnect"), null == (l = t.current) || l.on("reconnect", (() => {
                        s(!0), I()
                    })))
                }), [i, I]), (0, p.useEffect)((() => {
                    !n && null != a && a.length && a.forEach((n => {
                        n.isAuthorized === ve.AUTHORIZED && c((t => t ? [...t, n] : [n]))
                    }))
                }), [n, a])
            };
            var Re = i(89003),
                Le = i(62383);
            const ke = /^[a-zA-Z0-9@:\-_]+(\.[a-zA-Z0-9@:\-_]+)+(\\:\d*)*([\\/?]\S*)*$/,
                Ge = /^(http[s]?:\/\/)(.*)$/,
                De = /^(([^<>()\\[\].,;:\s@"]+(\.[^<>()\\[\].,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                we = /^(mailto:)(.*)$/,
                Ne = n => {
                    if (!n) return "";
                    let t = n;
                    return Ge.test(n) || we.test(n) || (De.test(n) ? t = "mailto:" + n : ke.test(n) && (t = "https://" + n)), t
                };

            function Me() {
                const n = (0, R.A)(),
                    t = (0, U.A)(n.breakpoints.down("md")),
                    i = (0, U.A)(n.breakpoints.down("xl")),
                    {
                        t: l
                    } = (0, f.Bd)(),
                    o = function({
                        footerConfig: n,
                        pagesSettings: t
                    }) {
                        const {
                            t: i,
                            i18n: {
                                resolvedLanguage: s
                            }
                        } = (0, f.Bd)(), {
                            useV3FooterRouting: l,
                            isOSLSG: o
                        } = (0, x.h4)();
                        return (0, p.useMemo)((() => {
                            var a, r, d, c, u, p, h, x, g, m, S, I, j, A, f, y, v, b, _, E, O, R, L, k, G, D, w, N, M, P, U, B, V, H, J;
                            let z = "",
                                F = !1,
                                Y = "",
                                W = !1,
                                $ = "",
                                q = !1,
                                K = "",
                                X = !1;
                            var Z, Q, ee, ne;
                            return null != t && t[C.hI.TERMS_OF_USE] && (F = null == (Z = t[C.hI.TERMS_OF_USE][s]) ? void 0 : Z.external, z = F ? Ne(null == t ? void 0 : t[C.hI.TERMS_OF_USE][s].url) : l ? T.GJ[T.pS.V3_TERMS_CONDITIONS].path : T.GJ[T.pS.PAGES_TERMS].path), null != t && t[C.hI.KYC] && (W = null == (Q = t[C.hI.KYC][s]) ? void 0 : Q.external, Y = W ? Ne(null == t ? void 0 : t[C.hI.KYC][s].url) : l ? T.GJ[T.pS.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES].path : T.GJ[T.pS.PAGES_KYC].path), null != t && t[C.hI.DISCLAIMER] && (q = null == (ee = t[C.hI.DISCLAIMER][s]) ? void 0 : ee.external, $ = q ? Ne(null == t ? void 0 : t[C.hI.DISCLAIMER][s].url) : l ? T.GJ[T.pS.V3_RISK_DISCLOSURE].path : T.GJ[T.pS.PAGES_DISCLAIMER].path), null != t && t[C.hI.PRODUCT_DISCLOSURE] && (X = null == (ne = t[C.hI.PRODUCT_DISCLOSURE][s]) ? void 0 : ne.external, K = X ? Ne(null == t ? void 0 : t[C.hI.PRODUCT_DISCLOSURE][s].url) : T.GJ[T.pS.PAGES_PRODUCT_DISCLOSURE].path), [{
                                navigateTo: null != t && null != (a = t[C.hI.ABOUT_US]) && null != (a = a[s]) && a.external ? Ne(null == t || null == (r = t[C.hI.ABOUT_US]) || null == (r = r[s]) ? void 0 : r.url) : T.GJ[T.pS.PAGES_ABOUT].path,
                                title: null != (d = null == t || null == (c = t[C.hI.ABOUT_US]) || null == (c = c[s]) ? void 0 : c.name) ? d : i("v3.footer.about.label"),
                                key: "about_us",
                                isExternal: null == t || null == (u = t[C.hI.ABOUT_US]) || null == (u = u[s]) ? void 0 : u.external,
                                isVisible: null == n ? void 0 : n.isAboutUsPageDisplayed,
                                isLegal: !1
                            }, {
                                navigateTo: null != t && null != (p = t[C.hI.API_REFERENCE]) && null != (p = p[s]) && p.external ? Ne(null == t || null == (h = t[C.hI.API_REFERENCE]) || null == (h = h[s]) ? void 0 : h.url) : T.GJ[T.pS.PAGES_API].path,
                                title: null != (x = null == t || null == (g = t[C.hI.API_REFERENCE]) || null == (g = g[s]) ? void 0 : g.name) ? x : i("v3.footer.api.label"),
                                key: "api",
                                isExternal: null == t || null == (m = t[C.hI.API_REFERENCE]) || null == (m = m[s]) ? void 0 : m.external,
                                isVisible: null == n ? void 0 : n.isApiRefEnabled,
                                isLegal: !1
                            }, {
                                navigateTo: null != t && null != (S = t[C.hI.CONTACT]) && null != (S = S[s]) && S.external ? Ne(null == t || null == (I = t[C.hI.CONTACT]) || null == (I = I[s]) ? void 0 : I.url) : T.GJ[T.pS.V3_PAGES_CONTACT].path,
                                title: null != (j = null == t || null == (A = t[C.hI.CONTACT]) || null == (A = A[s]) ? void 0 : A.name) ? j : i("v3.footer.contact.label"),
                                key: "contact",
                                isExternal: null == t || null == (f = t[C.hI.CONTACT]) || null == (f = f[s]) ? void 0 : f.external,
                                isVisible: null == n ? void 0 : n.isContactUsPageDisplayed,
                                isLegal: !1
                            }, {
                                navigateTo: "https://help.osl.com/en/",
                                title: null != (y = null == t || null == (v = t[C.hI.FAQ]) || null == (v = v[s]) ? void 0 : v.name) ? y : i("v3.footer.faq.label"),
                                key: "faq",
                                isExternal: !0,
                                isVisible: null == n ? void 0 : n.isFAQPageDisplayed,
                                isLegal: !1
                            }, {
                                navigateTo: l ? T.GJ[T.pS.V3_PAGES_RETAIL_FEES].path : o ? T.GJ[T.pS.V3_PAGES_PI_FEES].path : T.GJ[T.pS.PAGES_FEES].path,
                                title: i("v3.footer.fees.label"),
                                key: "fees",
                                isExternal: !1,
                                isVisible: null == n ? void 0 : n.isFeesPageDisplayed,
                                isLegal: !1
                            }, {
                                navigateTo: T.GJ[T.pS.V3_RETAIL_INVESTORS].path,
                                title: i("heading.tradingPairs.label"),
                                key: "trading_pairs",
                                isExternal: !1,
                                isVisible: l,
                                isLegal: !1
                            }, {
                                navigateTo: K,
                                title: null != (b = null == t || null == (_ = t[C.hI.PRODUCT_DISCLOSURE]) || null == (_ = _[s]) ? void 0 : _.name) ? b : i("v3.footer.productDisclosure.label"),
                                key: "product_disclosure",
                                isExternal: X,
                                isVisible: null == n ? void 0 : n.isProductDisclosurePageDisplayed,
                                isLegal: !1
                            }, {
                                navigateTo: z,
                                title: null != (E = null == t || null == (O = t[C.hI.TERMS_OF_USE]) || null == (O = O[s]) ? void 0 : O.name) ? E : i("v3.footer.legal.terms.label"),
                                key: "terms_use",
                                isExternal: F,
                                isVisible: null == n ? void 0 : n.isTermsOfUsePageDisplayed,
                                isLegal: !0
                            }, {
                                navigateTo: $,
                                title: null != (R = null == t || null == (L = t[C.hI.DISCLAIMER]) || null == (L = L[s]) ? void 0 : L.name) ? R : i("v3.footer.legal.disclaimer.label"),
                                key: "disclaimer",
                                isExternal: q,
                                isVisible: null == n ? void 0 : n.isDisclaimerPageDisplayed,
                                isLegal: !0
                            }, {
                                navigateTo: null != t && null != (k = t[C.hI.SECURITY]) && null != (k = k[s]) && k.external ? Ne(null == t || null == (G = t[C.hI.SECURITY]) || null == (G = G[s]) ? void 0 : G.url) : l ? T.GJ[T.pS.V3_TRADING_RULES].path : T.GJ[T.pS.PAGES_SECURITY].path,
                                title: null != (D = null == t || null == (w = t[C.hI.SECURITY]) || null == (w = w[s]) ? void 0 : w.name) ? D : i("v3.footer.legal.security.label"),
                                key: "security",
                                isExternal: null == t || null == (N = t[C.hI.SECURITY]) || null == (N = N[s]) ? void 0 : N.external,
                                isVisible: null == n ? void 0 : n.isSecurityPageDisplayed,
                                isLegal: !0
                            }, {
                                navigateTo: Y,
                                title: null != (M = null == t || null == (P = t[C.hI.KYC]) || null == (P = P[s]) ? void 0 : P.name) ? M : i("v3.footer.legal.kyc.label"),
                                key: "kyc",
                                isExternal: W,
                                isVisible: null == n ? void 0 : n.isKycPageDisplayed,
                                isLegal: !0
                            }, {
                                navigateTo: null != t && null != (U = t[C.hI.PRIVACY]) && null != (U = U[s]) && U.external ? Ne(null == t || null == (B = t[C.hI.PRIVACY]) || null == (B = B[s]) ? void 0 : B.url) : l ? T.GJ[T.pS.V3_PRIVACY_POLICY].path : T.GJ[T.pS.PAGES_PRIVACY].path,
                                title: null != (V = null == t || null == (H = t[C.hI.PRIVACY]) || null == (H = H[s]) ? void 0 : H.name) ? V : i("v3.footer.legal.privacy.label"),
                                key: "privacy",
                                isExternal: null == t || null == (J = t[C.hI.PRIVACY]) || null == (J = J[s]) ? void 0 : J.external,
                                isVisible: null == n ? void 0 : n.isPrivacyPageDisplayed,
                                isLegal: !0
                            }]
                        }), [t, s, i, n, l, o])
                    }({
                        footerConfig: (0, s.GV)(s.DL),
                        pagesSettings: (0, s.GV)(s.eh)
                    }),
                    a = (0, p.useMemo)((() => o.filter((n => n.isLegal && n.isVisible))), [o]);
                if (t) return null;
                const r = () => (0, D.jsx)(L.A, {
                    variant: m.UM.BODY_3,
                    sx: {
                        color: "lights.50"
                    },
                    dangerouslySetInnerHTML: {
                        __html: _.NN.sanitizeHtml(l("footer.label.copyright"))
                    }
                });
                return (0, D.jsx)(d.A, {
                    "data-component-id": "v3-footer",
                    sx: {
                        alignSelf: "center",
                        maxWidth: {
                            xl: 1600,
                            lg: 1300,
                            md: 990,
                            xs: 1
                        },
                        display: "flex",
                        justifyContent: "space-around",
                        alignItems: "center",
                        width: "100%",
                        paddingY: (0, I.ju)(12),
                        color: "v3primary.30",
                        backgroundColor: "lights.5"
                    },
                    children: (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            [n.breakpoints.down("xl")]: {
                                flexDirection: "column"
                            },
                            width: 1,
                            gap: (0, I.ju)(8)
                        },
                        children: [(0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-around",
                                alignItems: "center"
                            },
                            children: [!i && (0, D.jsx)(r, {}), (0, D.jsx)(d.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    [n.breakpoints.down("xl")]: {
                                        flexDirection: "row",
                                        alignItems: "flex-start",
                                        marginLeft: 0
                                    },
                                    marginLeft: (0, I.ju)(24),
                                    flexDirection: "row"
                                },
                                "data-component-id": "v3-footer-regural-section",
                                children: o.filter((n => !n.isLegal && n.isVisible)).map((n => {
                                    var t, i;
                                    return (0, D.jsx)(d.A, {
                                        sx: {
                                            marginX: (0, I.ju)(12)
                                        },
                                        children: (0, D.jsx)(Re.A, {
                                            title: null != (t = n.tooltip) ? t : "",
                                            children: (0, D.jsx)(L.A, {
                                                component: n.isExternal ? "a" : Le.k2,
                                                href: n.isExternal ? n.navigateTo : void 0,
                                                to: n.isExternal ? void 0 : n.navigateTo,
                                                variant: m.UM.BODY_3_BOLD,
                                                target: n.isExternal ? "_blank" : void 0,
                                                sx: {
                                                    maxHeight: "1.25em",
                                                    color: "lights.50",
                                                    textDecoration: "none"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: _.NN.sanitizeHtml(null != (i = n.title) ? i : "")
                                                }
                                            })
                                        })
                                    }, n.key)
                                }))
                            })]
                        }), a.length > 0 && (0, D.jsx)(d.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, I.ju)(24),
                                [n.breakpoints.down("lg")]: {
                                    flexDirection: "column",
                                    alignItems: "flex-start"
                                },
                                flexDirection: "row"
                            },
                            "data-component-id": "v3-footer-legal-section",
                            children: (0, D.jsxs)(d.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    padding: `${(0,I.ju)(6)} ${(0,I.ju)(12)}`,
                                    gap: (0, I.ju)(12),
                                    backgroundColor: "lights.10",
                                    border: "1px solid",
                                    borderColor: "lights.20",
                                    borderRadius: (0, I.ju)(4)
                                },
                                children: [(0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    sx: {
                                        color: "lights.50"
                                    },
                                    children: l("v3.footer.legal.label") + ":"
                                }), a.map((n => {
                                    var t, i;
                                    return (0, D.jsx)(Re.A, {
                                        title: null != (t = n.tooltip) ? t : "",
                                        children: (0, D.jsx)(L.A, {
                                            component: n.isExternal ? "a" : Le.k2,
                                            href: n.isExternal ? n.navigateTo : void 0,
                                            to: n.isExternal ? void 0 : n.navigateTo,
                                            variant: m.UM.BODY_3_BOLD,
                                            sx: {
                                                padding: `${(0,I.ju)(4)} ${(0,I.ju)(8)}`,
                                                color: "lights.50",
                                                backgroundColor: "lights.5",
                                                whiteSpace: "nowrap",
                                                border: "1px solid",
                                                borderColor: "lights.20",
                                                boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
                                                borderRadius: (0, I.ju)(4),
                                                textDecoration: "none"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(null != (i = n.title) ? i : "")
                                            }
                                        })
                                    }, n.key)
                                }))]
                            })
                        }), i && (0, D.jsx)(r, {})]
                    })
                })
            }
            var Pe = i(79862),
                Ue = i(42728),
                Be = i(76784);
            const Ve = /^[a-zA-Z0-9@:\-_]+(\.[a-zA-Z0-9@:\-_]+)+(\\:\d*)*([\\/?]\S*)*$/,
                He = /^(http[s]?:\/\/)(.*)$/,
                Je = /^(([^<>()\\[\].,;:\s@"]+(\.[^<>()\\[\].,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                ze = /^(mailto:)(.*)$/,
                Fe = n => {
                    if (!n) return "";
                    let t = n;
                    return He.test(n) || ze.test(n) || (Je.test(n) ? t = "mailto:" + n : Ve.test(n) && (t = "https://" + n)), t
                };

            function Ye({
                footerConfig: n,
                pagesSettings: t,
                socialMedia: i
            }) {
                const {
                    t: s,
                    i18n: {
                        resolvedLanguage: l
                    }
                } = (0, f.Bd)(), {
                    useV3FooterRouting: o,
                    isOSLSG: a
                } = (0, x.h4)();
                return {
                    footerColumns: (0, p.useMemo)((() => {
                        var i, r, d, c, u, p, h, x, g, m, S, I, j, A, f, y, v, b, _, E, O, R, L, k, G, D, w, N, M, P, U, B, V, H, J;
                        let z = "",
                            F = !1,
                            Y = "",
                            W = !1,
                            $ = "",
                            q = !1,
                            K = "",
                            X = !1;
                        var Z, Q, ee, ne;
                        null != t && t[C.hI.TERMS_OF_USE] && (F = null == (Z = t[C.hI.TERMS_OF_USE][l]) ? void 0 : Z.external, z = F ? Fe(null == t ? void 0 : t[C.hI.TERMS_OF_USE][l].url) : o ? T.GJ[T.pS.V3_TERMS_CONDITIONS].path : T.GJ[T.pS.PAGES_TERMS].path);
                        null != t && t[C.hI.KYC] && (W = null == (Q = t[C.hI.KYC][l]) ? void 0 : Q.external, Y = W ? Fe(null == t ? void 0 : t[C.hI.KYC][l].url) : o ? T.GJ[T.pS.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES].path : T.GJ[T.pS.PAGES_KYC].path);
                        null != t && t[C.hI.DISCLAIMER] && (q = null == (ee = t[C.hI.DISCLAIMER][l]) ? void 0 : ee.external, $ = q ? Fe(null == t ? void 0 : t[C.hI.DISCLAIMER][l].url) : o ? T.GJ[T.pS.V3_RISK_DISCLOSURE].path : T.GJ[T.pS.PAGES_DISCLAIMER].path);
                        null != t && t[C.hI.PRODUCT_DISCLOSURE] && (X = null == (ne = t[C.hI.PRODUCT_DISCLOSURE][l]) ? void 0 : ne.external, K = X ? Fe(null == t ? void 0 : t[C.hI.PRODUCT_DISCLOSURE][l].url) : T.GJ[T.pS.PAGES_PRODUCT_DISCLOSURE].path);
                        return [{
                            columnTitle: s("footer.label.about_us"),
                            columnItems: [{
                                navigateTo: null != t && null != (i = t[C.hI.ABOUT_US]) && null != (i = i[l]) && i.external ? Fe(null == t || null == (r = t[C.hI.ABOUT_US]) ? void 0 : r[l].url) : T.GJ[T.pS.PAGES_ABOUT].path,
                                title: null != (d = null == t || null == (c = t[C.hI.ABOUT_US]) || null == (c = c[l]) ? void 0 : c.name) ? d : s("footer.label.about_us"),
                                key: "about_us",
                                isExternal: null == t || null == (u = t[C.hI.ABOUT_US]) || null == (u = u[l]) ? void 0 : u.external,
                                isVisible: null == n ? void 0 : n.isAboutUsPageDisplayed
                            }, {
                                navigateTo: null != t && null != (p = t[C.hI.API_REFERENCE]) && null != (p = p[l]) && p.external ? Fe(null == t || null == (h = t[C.hI.API_REFERENCE]) ? void 0 : h[l].url) : T.GJ[T.pS.PAGES_API].path,
                                title: null != (x = null == t || null == (g = t[C.hI.API_REFERENCE]) || null == (g = g[l]) ? void 0 : g.name) ? x : s("home.label.api"),
                                key: "api",
                                isExternal: null == t || null == (m = t[C.hI.API_REFERENCE]) || null == (m = m[l]) ? void 0 : m.external,
                                isVisible: null == n ? void 0 : n.isApiRefEnabled
                            }, {
                                navigateTo: "https://help.osl.com/en/",
                                title: null != (S = null == t || null == (I = t[C.hI.FAQ]) || null == (I = I[l]) ? void 0 : I.name) ? S : s("home.label.faq"),
                                key: "faq",
                                isExternal: !0,
                                isVisible: null == n ? void 0 : n.isFAQPageDisplayed
                            }, {
                                navigateTo: o ? T.GJ[T.pS.V3_PAGES_RETAIL_FEES].path : a ? T.GJ[T.pS.V3_PAGES_PI_FEES].path : T.GJ[T.pS.PAGES_FEES].path,
                                title: s("heading.fees.label"),
                                key: "fees",
                                isExternal: !1,
                                isVisible: null == n ? void 0 : n.isFeesPageDisplayed
                            }, {
                                navigateTo: T.GJ[T.pS.V3_RETAIL_INVESTORS].path,
                                title: s("heading.tradingPairs.label"),
                                key: "trading_pairs",
                                isExternal: !1,
                                isVisible: o
                            }, {
                                navigateTo: K,
                                title: null != (j = null == t || null == (A = t[C.hI.PRODUCT_DISCLOSURE]) || null == (A = A[l]) ? void 0 : A.name) ? j : s("footer.label.product_disclosure"),
                                key: "product_disclosure",
                                isExternal: X,
                                isVisible: null == n ? void 0 : n.isProductDisclosurePageDisplayed
                            }, {
                                navigateTo: z,
                                title: null != (f = null == t || null == (y = t[C.hI.TERMS_OF_USE]) || null == (y = y[l]) ? void 0 : y.name) ? f : s("footer.label.terms_use"),
                                key: "terms_use",
                                isExternal: F,
                                isVisible: null == n ? void 0 : n.isTermsOfUsePageDisplayed
                            }, {
                                navigateTo: $,
                                title: null != (v = null == t || null == (b = t[C.hI.DISCLAIMER]) || null == (b = b[l]) ? void 0 : b.name) ? v : s("footer.label.disclaimer"),
                                key: "disclaimer",
                                isExternal: q,
                                isVisible: null == n ? void 0 : n.isDisclaimerPageDisplayed
                            }, {
                                navigateTo: null != t && null != (_ = t[C.hI.SECURITY]) && null != (_ = _[l]) && _.external ? Fe(null == t || null == (E = t[C.hI.SECURITY]) ? void 0 : E[l].url) : o ? T.GJ[T.pS.V3_TRADING_RULES].path : T.GJ[T.pS.PAGES_SECURITY].path,
                                title: null != (O = null == t || null == (R = t[C.hI.SECURITY]) || null == (R = R[l]) ? void 0 : R.name) ? O : s("heading.security.label"),
                                key: "security",
                                isExternal: null == t || null == (L = t[C.hI.SECURITY]) || null == (L = L[l]) ? void 0 : L.external,
                                isVisible: null == n ? void 0 : n.isSecurityPageDisplayed
                            }]
                        }, {
                            columnTitle: s("heading.help.label"),
                            columnItems: [{
                                navigateTo: Y,
                                title: null != (k = null == t || null == (G = t[C.hI.KYC]) || null == (G = G[l]) ? void 0 : G.name) ? k : s("footer.label.kyc"),
                                key: "kyc",
                                isExternal: W,
                                isVisible: null == n ? void 0 : n.isKycPageDisplayed
                            }, {
                                navigateTo: null != t && null != (D = t[C.hI.PRIVACY]) && null != (D = D[l]) && D.external ? Fe(null == t || null == (w = t[C.hI.PRIVACY]) ? void 0 : w[l].url) : o ? T.GJ[T.pS.V3_PRIVACY_POLICY].path : T.GJ[T.pS.PAGES_PRIVACY].path,
                                title: null != (N = null == t || null == (M = t[C.hI.PRIVACY]) || null == (M = M[l]) ? void 0 : M.name) ? N : s("footer.label.privacy_policy"),
                                key: "privacy",
                                isExternal: null == t || null == (P = t[C.hI.PRIVACY]) || null == (P = P[l]) ? void 0 : P.external,
                                isVisible: null == n ? void 0 : n.isPrivacyPageDisplayed
                            }]
                        }, {
                            columnTitle: s("footer.label.contact_us"),
                            columnItems: [{
                                navigateTo: null != t && null != (U = t[C.hI.CONTACT]) && null != (U = U[l]) && U.external ? Fe(null == t || null == (B = t[C.hI.CONTACT]) ? void 0 : B[l].url) : T.GJ[T.pS.PAGES_CONTACT].path,
                                title: null != (V = null == t || null == (H = t[C.hI.CONTACT]) || null == (H = H[l]) ? void 0 : H.name) ? V : s("footer.label.contacts"),
                                key: "contact",
                                isExternal: null == t || null == (J = t[C.hI.CONTACT]) || null == (J = J[l]) ? void 0 : J.external,
                                isVisible: null == n ? void 0 : n.isContactUsPageDisplayed
                            }]
                        }]
                    }), [t, l, s, n, o, a]),
                    socialLinks: (0, p.useMemo)((() => Object.entries(null != i ? i : {}).filter((([, {
                        icon: n,
                        url: t
                    }]) => n && t)).map((([, {
                        url: n,
                        icon: t
                    }]) => ({
                        url: Fe(n),
                        icon: t
                    })))), [i])
                }
            }

            function We() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, U.A)(n.breakpoints.down("md")),
                    l = (0, s.GV)(s.DL),
                    o = (0, s.GV)(s.eh),
                    a = (0, s.GV)(s.C9),
                    {
                        footerColumns: r,
                        socialLinks: c
                    } = Ye({
                        footerConfig: l,
                        pagesSettings: o,
                        socialMedia: a
                    });
                return (0, D.jsx)(d.A, {
                    "data-test-id": "home-footer",
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: "background.footer",
                        color: "common.footerText",
                        "& a": {
                            color: "common.footerLink"
                        }
                    },
                    children: (0, D.jsxs)(d.A, {
                        sx: {
                            width: {
                                lg: 1300,
                                md: 990,
                                xs: 1
                            }
                        },
                        children: [(0, D.jsxs)(Pe.Ay, {
                            container: !0,
                            direction: i ? "column" : "row",
                            wrap: "nowrap",
                            justifyContent: "space-between",
                            sx: {
                                padding: {
                                    xs: n.spacing(3, 2),
                                    md: n.spacing(5, 4)
                                }
                            },
                            children: [(0, D.jsx)(Pe.Ay, {
                                item: !0,
                                xs: 6,
                                padding: 0,
                                sx: {
                                    paddingRight: 3,
                                    textAlign: "justify"
                                },
                                children: (0, D.jsx)(L.A, {
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(t("footer.label.disclaimer"))
                                    },
                                    variant: m.dL.H14
                                })
                            }), (0, D.jsx)(Pe.Ay, {
                                item: !0,
                                xs: 4,
                                padding: 0,
                                sx: {
                                    paddingTop: i ? 3 : 0
                                },
                                children: (0, D.jsx)(Pe.Ay, {
                                    container: !0,
                                    direction: "row",
                                    wrap: "nowrap",
                                    children: r.map((({
                                        columnItems: t,
                                        columnTitle: i
                                    }) => {
                                        const s = t.filter((n => n.isVisible));
                                        return s.length <= 0 ? null : (0, D.jsxs)(Pe.Ay, {
                                            item: !0,
                                            xs: 6,
                                            children: [(0, D.jsx)(L.A, {
                                                sx: {
                                                    color: "grey.400",
                                                    letterSpacing: ".3em",
                                                    paddingBottom: .5
                                                },
                                                variant: m.dL.H14_BOLD_UP,
                                                dangerouslySetInnerHTML: {
                                                    __html: _.NN.sanitizeHtml(i)
                                                }
                                            }), s.map((t => {
                                                var i, s;
                                                return t.isExternal ? (0, D.jsx)(Ue.Ay, {
                                                    component: "a",
                                                    sx: {
                                                        padding: 0,
                                                        margin: n.spacing(.5, 0)
                                                    },
                                                    href: t.navigateTo,
                                                    target: "_new",
                                                    children: (0, D.jsx)(L.A, {
                                                        variant: m.dL.BODY_14_MEDIUM,
                                                        dangerouslySetInnerHTML: {
                                                            __html: _.NN.sanitizeHtml(null != (i = t.title) ? i : "")
                                                        }
                                                    })
                                                }, t.key) : (0, D.jsx)(Ue.Ay, {
                                                    component: Le.k2,
                                                    sx: {
                                                        padding: 0,
                                                        margin: n.spacing(.5, 0)
                                                    },
                                                    to: t.navigateTo,
                                                    children: (0, D.jsx)(L.A, {
                                                        variant: m.dL.BODY_14_MEDIUM,
                                                        dangerouslySetInnerHTML: {
                                                            __html: _.NN.sanitizeHtml(null != (s = t.title) ? s : "")
                                                        }
                                                    })
                                                }, t.key)
                                            }))]
                                        }, i)
                                    }))
                                })
                            })]
                        }), (0, D.jsx)(Pe.Ay, {
                            container: !0,
                            direction: "row",
                            wrap: "nowrap",
                            justifyContent: i ? "start" : "space-between",
                            sx: {
                                padding: {
                                    xs: n.spacing(0, 2, 3, 2),
                                    md: n.spacing(0, 4, 5, 4)
                                }
                            },
                            children: (0, D.jsxs)(Pe.Ay, {
                                container: !0,
                                item: !0,
                                xs: 10,
                                padding: 0,
                                direction: "row",
                                wrap: "nowrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                children: [(0, D.jsx)(L.A, {
                                    variant: m.dL.H14,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(`${t("footer.label.copyright")} ${t("footer.label.reserved")}`)
                                    }
                                }), (0, D.jsx)(d.A, {
                                    sx: {
                                        display: "flex"
                                    },
                                    children: c.map((({
                                        url: n,
                                        icon: t
                                    }, i) => (0, D.jsx)(Be.A, {
                                        href: n,
                                        target: "_blank",
                                        rel: "noopener",
                                        sx: {
                                            p: 1.5,
                                            width: m.Ev.L,
                                            height: m.Ev.L,
                                            maskImage: `url(images/console/social-icons/${t}.png)`,
                                            maskRepeat: "no-repeat",
                                            maskPosition: "center",
                                            backgroundColor: "atomicBase.primary.contrastText"
                                        }
                                    }, i)))
                                })]
                            })
                        })]
                    })
                })
            }

            function $e() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, U.A)(n.breakpoints.down("md")),
                    l = (0, s.GV)(s.DL),
                    o = (0, s.GV)(s.eh),
                    a = (0, s.GV)(s.C9),
                    {
                        footerColumns: c,
                        socialLinks: u
                    } = Ye({
                        footerConfig: l,
                        pagesSettings: o,
                        socialMedia: a
                    });
                return (0, D.jsx)(r.A, {
                    theme: m.f_,
                    children: (0, D.jsxs)(d.A, {
                        "data-test-id": "home-footer",
                        sx: {
                            backgroundColor: "newDarkColorSet.background",
                            color: "common.footerText",
                            "& a": {
                                color: "common.footerLink"
                            }
                        },
                        children: [(0, D.jsx)(d.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center"
                            },
                            children: (0, D.jsx)(d.A, {
                                sx: {
                                    width: {
                                        lg: 1300,
                                        md: "100%",
                                        xs: "100%"
                                    },
                                    padding: {
                                        xs: n.spacing(3, 2),
                                        md: "60px 0 0 120px",
                                        boxSizing: "border-box"
                                    }
                                },
                                children: (0, D.jsx)("img", {
                                    src: "images/oslNoBg.svg",
                                    alt: "osl"
                                })
                            })
                        }), (0, D.jsx)(d.A, {
                            "data-test-id": "home-footer",
                            sx: {
                                display: "flex",
                                justifyContent: "center"
                            },
                            children: (0, D.jsxs)(d.A, {
                                sx: {
                                    width: {
                                        lg: 1300,
                                        md: "100%",
                                        xs: 1
                                    }
                                },
                                children: [(0, D.jsxs)(Pe.Ay, {
                                    container: !0,
                                    direction: i ? "column" : "row",
                                    wrap: "nowrap",
                                    justifyContent: "space-between",
                                    sx: {
                                        padding: {
                                            xs: n.spacing(3, 2),
                                            md: "50px 120px"
                                        }
                                    },
                                    children: [(0, D.jsx)(Pe.Ay, {
                                        item: !0,
                                        xs: 6,
                                        padding: 0,
                                        sx: {
                                            paddingRight: 3,
                                            m: 0
                                        },
                                        children: (0, D.jsx)(L.A, {
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(t("footer.label.disclaimer"))
                                            },
                                            sx: {
                                                color: "newColorSet.darkSubTitle",
                                                "& p": {
                                                    marginBlockStart: 0,
                                                    marginBlockEnd: 0,
                                                    lineHeight: 1.4,
                                                    fontFamily: "Inter, PingFang SC !important"
                                                }
                                            },
                                            variant: m.dL.H14
                                        })
                                    }), (0, D.jsx)(Pe.Ay, {
                                        item: !0,
                                        xs: 4,
                                        padding: 0,
                                        sx: {
                                            paddingTop: i ? 3 : 0
                                        },
                                        children: (0, D.jsx)(Pe.Ay, {
                                            container: !0,
                                            direction: "row",
                                            wrap: "nowrap",
                                            children: c.map((({
                                                columnItems: t,
                                                columnTitle: i
                                            }) => {
                                                const s = t.filter((n => n.isVisible));
                                                return s.length <= 0 ? null : (0, D.jsxs)(Pe.Ay, {
                                                    item: !0,
                                                    xs: 6,
                                                    sx: {
                                                        fontFamily: "Inter, PingFang SC !important"
                                                    },
                                                    children: [(0, D.jsx)(L.A, {
                                                        sx: {
                                                            color: "#fff",
                                                            paddingBottom: .5
                                                        },
                                                        variant: m.dL.H14_BOLD_UP,
                                                        dangerouslySetInnerHTML: {
                                                            __html: _.NN.sanitizeHtml(i)
                                                        }
                                                    }), s.map((t => {
                                                        var i, s;
                                                        return t.isExternal ? (0, D.jsx)(Ue.Ay, {
                                                            component: "a",
                                                            sx: {
                                                                padding: 0,
                                                                margin: n.spacing(.5, 0)
                                                            },
                                                            href: t.navigateTo,
                                                            target: "_new",
                                                            children: (0, D.jsx)(L.A, {
                                                                variant: m.dL.BODY_14_MEDIUM,
                                                                dangerouslySetInnerHTML: {
                                                                    __html: _.NN.sanitizeHtml(null != (i = t.title) ? i : "")
                                                                }
                                                            })
                                                        }, t.key) : (0, D.jsx)(Ue.Ay, {
                                                            component: Le.k2,
                                                            sx: {
                                                                padding: 0,
                                                                margin: n.spacing(.5, 0)
                                                            },
                                                            to: t.navigateTo,
                                                            children: (0, D.jsx)(L.A, {
                                                                variant: m.dL.BODY_14_MEDIUM,
                                                                dangerouslySetInnerHTML: {
                                                                    __html: _.NN.sanitizeHtml(null != (s = t.title) ? s : "")
                                                                }
                                                            })
                                                        }, t.key)
                                                    }))]
                                                }, i)
                                            }))
                                        })
                                    })]
                                }), (0, D.jsx)(Pe.Ay, {
                                    container: !0,
                                    direction: "row",
                                    wrap: "nowrap",
                                    justifyContent: i ? "start" : "space-between",
                                    sx: {
                                        padding: {}
                                    },
                                    children: (0, D.jsx)(Pe.Ay, {
                                        container: !0,
                                        item: !0,
                                        xs: 10,
                                        padding: 0,
                                        direction: "row",
                                        wrap: "nowrap",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        children: (0, D.jsx)(d.A, {
                                            sx: {
                                                display: "flex"
                                            },
                                            children: u.map((({
                                                url: n,
                                                icon: t
                                            }, i) => (0, D.jsx)(Be.A, {
                                                href: n,
                                                target: "_blank",
                                                rel: "noopener",
                                                sx: {
                                                    p: 1.5,
                                                    width: m.Ev.L,
                                                    height: m.Ev.L,
                                                    maskImage: `url(images/console/social-icons/${t}.png)`,
                                                    maskRepeat: "no-repeat",
                                                    maskPosition: "center",
                                                    backgroundColor: "atomicBase.primary.contrastText"
                                                }
                                            }, i)))
                                        })
                                    })
                                })]
                            })
                        }), (0, D.jsx)(d.A, {
                            sx: {
                                color: "newColorSet.tertiaryText",
                                width: "100%",
                                textAlign: "center",
                                py: "22px"
                            },
                            children: (0, D.jsx)(L.A, {
                                variant: m.dL.H14,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(`${t("footer.label.copyright")} ${t("footer.label.reserved")}`)
                                }
                            })
                        })]
                    })
                })
            }
            var qe = i(60826),
                Ke = i(60602),
                Xe = i(54240),
                Ze = i(6377);
            const Qe = {
                    [Ze.Yj.en_US]: "en",
                    [Ze.Yj.zh_CN]: "zh-Hans",
                    [Ze.Yj.zh_HK]: "zh-Hant"
                },
                en = Object.fromEntries(Object.entries(Qe).map((([n, t]) => [t, n])));

            function nn() {
                const {
                    i18n: n
                } = (0, f.Bd)();
                return Qe[n.language] || "en"
            }
            const tn = () => /osltest.com/.test(window.location.hostname) ? "test" : /localhost|sandbox|test/.test(window.location.hostname) ? "dev" : /oslgroup.net/.test(window.location.hostname) ? "stage" : "prod",
                sn = () => navigator.userAgent.includes("oslapp");
            var ln = i(93405),
                on = i(73813),
                an = i(777);
            const rn = ["/signin", "/register", "/invite/activities", "/invite/success"];
            const dn = function() {
                const n = window.location.search.includes("hideHeader") || sn(),
                    t = tn(),
                    {
                        i18n: i
                    } = (0, f.Bd)(),
                    r = nn(),
                    d = (0, h.Zp)(),
                    {
                        pathname: c
                    } = (0, h.zy)(),
                    u = (0, s.jL)(),
                    g = (0, s.GV)(o.dc),
                    [m, S] = (0, p.useState)(!1),
                    j = (0, p.useRef)(null),
                    {
                        useRetailDesign: A
                    } = (0, x.h4)(),
                    {
                        notifications: C,
                        onRemove: O
                    } = (0, ln.E)(!g),
                    R = C,
                    L = Boolean(R.length),
                    k = !A,
                    {
                        loaded: G,
                        props: w
                    } = (0, Ke.bf)({
                        locale: r,
                        env: t
                    }),
                    {
                        menuList: N
                    } = (0, Ke.uN)({
                        locale: r,
                        env: t
                    }),
                    {
                        loginInfo: M
                    } = (0, Ke.XJ)({
                        env: t,
                        token: g && localStorage.getItem(I.$x) || "",
                        locale: r
                    });
                N.length && (w.menuInfo.menuList = [...w.menuInfo.menuList, ...N]);
                const {
                    downloadInfo: P
                } = w, {
                    downloadUrl: U
                } = P, B = (0, s.GV)(l.p6), V = (0, s.GV)(E.so);
                (0, p.useEffect)((() => {
                    const n = {
                        keys: ["channel"],
                        defaultValue: b.A.get(_.oX) || "website_qrcode"
                    };
                    if (!window.AF_SMART_SCRIPT) return;
                    const t = window.AF_SMART_SCRIPT.generateOneLinkURL({
                        oneLinkURL: "https://osl.onelink.me/jeIL",
                        webReferrer: "web_source",
                        afParameters: {
                            mediaSource: {
                                keys: ["utm_source"],
                                defaultValue: "website_qrcode"
                            },
                            campaign: n,
                            googleClickIdKey: "af_sub1",
                            afSub2: {
                                keys: ["fbclid"]
                            },
                            ad: {
                                keys: ["utm_ad"],
                                defaultValue: "qrcode"
                            },
                            adSet: {
                                keys: ["utm_content"],
                                defaultValue: "qrcode"
                            },
                            afCustom: [{
                                paramKey: "af_ss_ui",
                                defaultValue: "true"
                            }]
                        }
                    });
                    u((0, E.TR)(t.clickURL))
                }), []);
                const H = [T.GJ[T.pS.SIGN_IN].path, T.GJ[T.pS.REGISTER].path],
                    J = Object.assign({}, w, {
                        theme: "dark",
                        sticky: !0,
                        menuInfo: Object.assign({}, w.menuInfo, {
                            onClickMenu(n, t) {
                                console.log(">>>>>>>\u6211\u88ab\u70b9\u51fb\u4e86 onClickMenu"), null == t || t.preventDefault(), n.collect && (0, y.bW)(n.collect.event, n.collect.data), "platformui" === n.project && n.path ? d(n.path) : null == w.menuInfo.onClickMenu || w.menuInfo.onClickMenu(n)
                            },
                            menuList: rn.includes(c) ? [] : w.menuInfo.menuList
                        }),
                        loginInfo: Object.assign({}, M, {
                            userInfo: Object.assign({}, M.userInfo, {
                                showSwitch: B
                            }),
                            onClickLogin: () => {
                                const n = T.GJ[T.pS.SIGN_IN].path;
                                console.log(">>>>>>>\u6211\u88ab\u70b9\u51fb\u4e86 login", n), H.includes(window.location.pathname) ? window.location.pathname === n ? window.location.reload() : window.location.href = (0, I.z6)(n) : d(n)
                            },
                            onClickSignUp: () => {
                                const n = T.GJ[T.pS.REGISTER].path;
                                console.log(">>>>>>>\u6211\u88ab\u70b9\u51fb\u4e86 signup", n), H.includes(window.location.pathname) ? window.location.pathname === n ? window.location.reload() : window.location.href = (0, I.z6)(n) : d(n)
                            },
                            onClickMenu(n) {
                                console.log(">>>>>>>\u6211\u88ab\u70b9\u51fb\u4e86 abc"), "platformui" === n.project && n.path ? d(n.path) : null == M.onClickMenu || M.onClickMenu(n)
                            },
                            onClickSwitchUserIcon() {
                                S(!0)
                            },
                            piInfo: Object.assign({}, M.piInfo, {
                                onClickDeposite: () => {
                                    d(T.GJ[T.pS.FUNDS].path, {
                                        state: {
                                            fundaction: Xe.v2.DEPOSIT
                                        }
                                    })
                                },
                                onClickWithdraw() {
                                    d(T.GJ[T.pS.FUNDS].path, {
                                        state: {
                                            fundaction: Xe.v2.WITHDRAWAL
                                        }
                                    })
                                }
                            })
                        }),
                        languageInfo: Object.assign({}, w.languageInfo, {
                            onChangeLocale: ({
                                key: n
                            }) => {
                                const t = en[n],
                                    s = new URL(window.location.href);
                                s.searchParams.get("locale") && (s.searchParams.set("locale", t), d(s.pathname + "?" + s.searchParams.toString(), {
                                    replace: !0
                                })), (0, qe.P)({
                                    i18n: i,
                                    language: t,
                                    withPostAction: !1
                                })
                            }
                        }),
                        notificationInfo: Object.assign({}, w.notificationInfo, {
                            showIcon: k,
                            showBadge: L,
                            children: (0, D.jsx)("div", {
                                className: "no-tw",
                                style: {
                                    minWidth: "375px"
                                },
                                children: L ? (0, D.jsx)(on.$, {
                                    items: R,
                                    onRemove: O,
                                    isHeader: !0
                                }) : (0, D.jsx)(an.u, {})
                            })
                        }),
                        drawerRef: j,
                        downloadInfo: Object.assign({}, P, {
                            downloadUrl: V || U
                        })
                    });
                return (0, D.jsxs)(v.jd, {
                    condition: G && !n,
                    children: [(0, D.jsx)(Ke.Ay, Object.assign({}, J)), (0, D.jsx)(a.Do, {
                        isOpen: m,
                        onClose: () => S(!1)
                    })]
                })
            };
            var cn = i(14260),
                un = i(29773);
            const pn = [T.pS.REGISTER, T.pS.SIGN_IN, T.pS.OAUTH].map((n => T.GJ[n].path));
            const hn = function() {
                const n = "dark",
                    t = tn(),
                    i = nn(),
                    l = (0, h.Zp)(),
                    a = (0, h.zy)(),
                    r = (0, s.GV)(o.dc),
                    d = (0, s.GV)(E.so),
                    c = pn.some((n => a.pathname.startsWith(n))),
                    {
                        handleSubscribe: u,
                        MessageProvider: p
                    } = (0, cn.Go)({
                        locale: i,
                        env: t
                    }),
                    {
                        loaded: x,
                        props: g
                    } = (0, cn.bf)({
                        locale: i,
                        env: t
                    }),
                    {
                        menuList: m
                    } = (0, cn.Wl)({
                        menuList: g.menuInfo.menuList,
                        env: t,
                        token: r && localStorage.getItem(I.$x) || ""
                    }),
                    {
                        downloadInfo: S
                    } = g,
                    {
                        downloadUrl: j
                    } = S,
                    A = Object.assign({}, g, {
                        theme: n,
                        menuInfo: Object.assign({}, g.menuInfo, {
                            onClickMenu(n, t) {
                                null == t || t.preventDefault(), n.collect && (0, y.bW)(n.collect.event, n.collect.data), "platformui" === n.project && n.path ? l(n.path) : null == g.menuInfo.onClickMenu || g.menuInfo.onClickMenu(n)
                            },
                            menuList: m
                        }),
                        emailInfo: Object.assign({}, g.emailInfo, {
                            onClickSubscribe: u
                        }),
                        downloadInfo: Object.assign({}, S, {
                            downloadUrl: d || j
                        })
                    }),
                    f = window.location.search.includes("hideFooterAll") || sn(),
                    b = window.location.search.includes("hideFooterMenu");
                return (0, D.jsxs)(v.jd, {
                    condition: x && !f,
                    children: [(0, D.jsx)(p, {}), (0, D.jsx)(v.jd, {
                        condition: !c && !b,
                        children: (0, D.jsx)(cn.Ay, Object.assign({}, A))
                    }), (0, D.jsx)(un.A, {
                        locale: i,
                        theme: n
                    })]
                })
            };
            var xn = i(76014);

            function gn({
                onClose: n,
                itemMixin: t,
                isAUSite: i = !1
            }) {
                const l = (0, R.A)(),
                    {
                        t: o
                    } = (0, f.Bd)(),
                    a = (0, U.A)(l.breakpoints.up("md")),
                    r = (0, s.GV)(s.DL),
                    d = (0, s.GV)(s.eh),
                    c = (0, s.GV)(s.C9),
                    {
                        footerColumns: u
                    } = Ye({
                        footerConfig: r,
                        pagesSettings: d,
                        socialMedia: c
                    }),
                    h = (0, p.useMemo)((() => [...u[0].columnItems, ...u[1].columnItems, ...u[2].columnItems].filter((n => n.isVisible))), [u]);
                return (0, D.jsxs)(xn.A, {
                    maxItems: 10,
                    itemsAfterCollapse: 10,
                    separator: "|",
                    "data-test-id": "quick-links",
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        height: 38,
                        mb: 3,
                        borderTop: "1px solid",
                        borderColor: "grey.400",
                        "& .MuiBreadcrumbs-li > a": {
                            px: 0,
                            mx: .5,
                            textDecoration: "none",
                            color: "common.footerText",
                            ":visited": {
                                color: "common.footerLink"
                            },
                            backgroundColor: "transparent"
                        },
                        "& .MuiBreadcrumbs-separator:nth-last-of-type(2)": {
                            display: "none"
                        },
                        "& .MuiBreadcrumbs-separator": {
                            color: "grey.400"
                        },
                        [l.breakpoints.down("md")]: {
                            justifyContent: "flex-start",
                            height: "0",
                            m: 0,
                            border: "none",
                            "& .MuiBreadcrumbs-separator": {
                                display: "none"
                            },
                            "& .MuiBreadcrumbs-ol": {
                                width: 1,
                                flexDirection: "column",
                                alignItems: "flex-start"
                            },
                            "& .MuiBreadcrumbs-li": {
                                width: 1,
                                "&:hover": {
                                    backgroundColor: "action.hover"
                                }
                            },
                            "& .MuiBreadcrumbs-li > a": {
                                mx: 0,
                                pl: 6.75,
                                textDecoration: "none",
                                color: "text.primary",
                                ":visited": {
                                    color: "text.primary"
                                }
                            },
                            "& .MuiTypography-root": Object.assign({}, l.typography.H14Bold)
                        }
                    },
                    children: [h.map((s => {
                        var l, o;
                        return s.isExternal ? (0, D.jsx)(Ue.Ay, {
                            component: "a",
                            href: s.navigateTo,
                            target: "_new",
                            onClick: n,
                            children: (0, D.jsx)(L.A, {
                                variant: m.G0.BODY_REGULAR,
                                sx: Object.assign({}, null != t ? t : {}),
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(null != (l = s.title) ? l : "")
                                }
                            })
                        }, s.key) : (0, D.jsx)(Ue.Ay, {
                            button: !0,
                            component: Le.k2,
                            disableRipple: a,
                            to: s.navigateTo,
                            onClick: n,
                            children: (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                sx: Object.assign({}, null != t ? t : {}, i ? {
                                    color: "#fff !important"
                                } : {}),
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(null != (o = s.title) ? o : "")
                                }
                            })
                        }, s.key)
                    })), (0, D.jsx)(Ue.Ay, {
                        component: "div",
                        sx: {
                            display: {
                                xs: "none",
                                md: "flex"
                            },
                            px: 0
                        },
                        children: (0, D.jsx)(L.A, {
                            variant: m.G0.BODY_REGULAR,
                            sx: Object.assign({
                                alignItems: "flex-end",
                                ml: 1,
                                mr: 2.5,
                                color: "grey.400"
                            }, null != t ? t : {}),
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(o("footer.label.copyright"))
                            }
                        })
                    }, "9")]
                })
            }
            var mn = i(49237),
                Sn = i(84313),
                In = i(59288),
                jn = i(58222);
            const An = n => n.toLocaleTimeString("en-US", {
                    hour12: !1,
                    timeZone: "UTC"
                }),
                fn = (n, t) => {
                    const i = n.toISOString();
                    return i.slice(0, i.indexOf("T") + 1) + t
                };

            function yn({
                isAUSite: n = !1
            }) {
                const {
                    t
                } = (0, f.Bd)(), i = (0, R.A)(), {
                    parsedConfig: s
                } = (0, x.Qp)(), {
                    notification: l,
                    isOpened: o,
                    onClose: a
                } = function({
                    config: n
                }) {
                    const [t, i] = (0, p.useState)(!0);
                    return {
                        isOpened: t,
                        notification: (0, p.useMemo)((() => {
                            let t = "",
                                i = {};
                            if (!n) return {
                                message: t,
                                options: i
                            };
                            const {
                                features: {
                                    site: {
                                        enabled: s,
                                        maintenanceBanner: l
                                    },
                                    trade: {
                                        enabled: o
                                    }
                                },
                                site: {
                                    maintenanceStartTime: a,
                                    maintenanceEndTime: r
                                }
                            } = n, d = new Date, c = "Asia/Hong_Kong", u = An(d), p = An((0, jn.zonedTimeToUtc)((0, In.A)(new Date(fn(d, a)), -2), c)), h = An((0, jn.zonedTimeToUtc)(fn(d, r), c));
                            return a && r && o && u >= p && h > u ? (t = "heading.warning.message", i = {
                                startTime: a,
                                endTime: r
                            }) : s ? l.enabled && (t = "header.exchangeUnderMaintenance.message") : t = "header.siteUnderMaintenance.message", {
                                message: t,
                                options: i
                            }
                        }), [n]),
                        onClose: (0, p.useCallback)((() => i(!1)), [])
                    }
                }({
                    config: s
                });
                if (!o || !l.message || 0 === l.message.length) return null;
                const r = "_OSLLC_COM" === (null == s ? void 0 : s.site.enum) || "_OSLSG_COM" === (null == s ? void 0 : s.site.enum);
                return (0, D.jsx)(d.A, {
                    sx: {
                        textAlign: "center",
                        width: "100%",
                        background: n ? "#141A24" : "hsl(206, 70%, 96%)",
                        padding: i.spacing(.5, 0)
                    },
                    children: (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: i.spacing(0, 2),
                            color: n ? "#fff" : "common.bannerColor",
                            borderColor: "common.bannerColor"
                        },
                        children: [(0, D.jsx)(d.A, {}), (0, D.jsx)(L.A, {
                            variant: r ? m.UM.BODY_3 : m.dL.H14_BOLD,
                            sx: {
                                margin: 0,
                                padding: i.spacing(0, 1),
                                display: "inline"
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(t(l.message, l.options))
                            }
                        }), (0, D.jsx)(mn.A, {
                            onClick: a,
                            children: (0, D.jsx)(Sn.A, {
                                sx: {
                                    fontSize: m.Ev.L,
                                    color: n ? "#BABFC2" : "grey.900"
                                }
                            })
                        })]
                    })
                })
            }
            var vn = i(84478),
                bn = i(83736),
                _n = i(81731),
                Tn = i(63975);

            function En() {
                const n = (0, p.useRef)(null),
                    [t, i] = (0, p.useState)(!1);
                return {
                    isOpened: t,
                    onToggle: (0, p.useCallback)((() => i((n => !n))), []),
                    popupAnchor: n
                }
            }
            var Cn = i(64827);

            function On({
                anchor: n,
                notifications: t,
                onClose: i,
                onRemove: s
            }) {
                const l = (0, R.A)();
                return (0, D.jsx)(Cn.Ay, {
                    anchorEl: n,
                    anchorOrigin: {
                        horizontal: "right",
                        vertical: "bottom"
                    },
                    "data-test-id": "notifications-popup",
                    id: "notifications-popup",
                    onClose: i,
                    open: !0,
                    sx: {
                        "& .MuiPaper-root": {
                            borderRadius: "0",
                            maxHeight: 500,
                            minWidth: 375
                        },
                        fontFamily: l.typography.fontFamily
                    },
                    transformOrigin: {
                        horizontal: "right",
                        vertical: "top"
                    },
                    children: (null == t ? void 0 : t.length) > 0 ? (0, D.jsx)(on.$, {
                        items: t,
                        onRemove: s
                    }) : (0, D.jsx)(an.u, {})
                })
            }

            function Rn() {
                const n = (0, R.A)(),
                    {
                        isOpened: t,
                        onToggle: i,
                        popupAnchor: s
                    } = En(),
                    {
                        notifications: l,
                        onRemove: o
                    } = (0, ln.E)();
                return (0, D.jsxs)(d.A, {
                    children: [(0, D.jsx)(vn.A, {
                        "aria-describedby": "notifications-popup",
                        "data-test-id": "notifications-menu-item",
                        disableElevation: !0,
                        onClick: i,
                        ref: s,
                        sx: Object.assign({}, n.mixins.routingLinkStyles, {
                            minWidth: 44,
                            backgroundColor: n.palette.headerBackground.main
                        }),
                        variant: "contained",
                        children: 0 === l.length ? (0, D.jsx)(_n.A, {}) : (0, D.jsx)(Tn.A, {})
                    }), t && (0, D.jsx)(On, {
                        anchor: s.current,
                        notifications: l,
                        onClose: i,
                        onRemove: o
                    })]
                })
            }
            var Ln = i(18031),
                kn = i(78261),
                Gn = i(24387),
                Dn = i(64065),
                wn = i(72900),
                Nn = i(1650),
                Mn = i(38130),
                Pn = i(467),
                Un = i(56838),
                Bn = i(5271),
                Vn = i(64548),
                Hn = i(42106);
            const Jn = "environment",
                zn = "production",
                Fn = "staging";

            function Yn() {
                const {
                    parsedConfig: n
                } = (0, x.Qp)(), [t, i] = (0, p.useState)(!1), s = t ? "dropdown-menu" : void 0, [l, o] = (0, p.useState)(sessionStorage.getItem(Jn) || (null == n ? void 0 : n.features.environment) || zn), a = (0, p.useCallback)((() => {
                    l === zn ? (o(Fn), sessionStorage.setItem(Jn, Fn)) : (o(zn), sessionStorage.setItem(Jn, zn))
                }), [l]), r = (0, p.useCallback)((() => i(!0)), []), d = (0, p.useCallback)((() => i(!1)), []);
                return {
                    changeEnvironment: a,
                    environment: l,
                    idDropdown: s,
                    isOpened: t,
                    onCloseMenu: d,
                    onOpenMenu: r
                }
            }
            var Wn = i(29589),
                $n = i(88669),
                qn = i(42299),
                Kn = i(11493),
                Xn = i(37931),
                Zn = i(93070);

            function Qn({
                navbarConfig: n,
                isLoggedIn: t
            }) {
                const [i, s] = (0, p.useState)(null), [l, o] = (0, p.useState)(!1);
                (0, p.useEffect)((() => {
                    var i;
                    t && null != n && null != (i = n.externalLinks) && i.length && Wn.iR.getUuidToken().then((n => {
                        n && s(n.token)
                    }))
                }), [n, t]);
                const a = (0, p.useCallback)(((n, t) => [(0, D.jsx)($n.A, {
                        sx: t
                    }), (0, D.jsx)(Kn.A, {
                        sx: t
                    }), (0, D.jsx)(qn.A, {
                        sx: t
                    }), (0, D.jsx)(Xn.A, {
                        sx: t
                    }), (0, D.jsx)(Zn.A, {
                        sx: t
                    })][n]), []),
                    r = (0, p.useCallback)((() => o(!l)), [l]);
                return {
                    externalLinkIcons: a,
                    isUserGroupModalOpen: l,
                    isBlockChainExplorerDisplayed: null == n ? void 0 : n.isBlockChainExplorerDisplayed,
                    userToken: i,
                    onToggleUserGroupModal: r
                }
            }
            var et = i(63302),
                nt = i(11650),
                tt = i(70050);

            function it({
                isRouteAvailable: n,
                isRouteAccessibleByCurrentSubaccount: t
            }) {
                return {
                    newsItems: (0, p.useMemo)((() => [{
                        isDisplayed: (null == n ? void 0 : n[T.pS.STORIES_ANNOUNCEMENTS]) && t(T.pS.STORIES_ANNOUNCEMENTS),
                        startIcon: nt.A,
                        textI18n: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].name,
                        navigateTo: T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.STORIES_PRESS]) && t(T.pS.STORIES_PRESS),
                        startIcon: tt.A,
                        textI18n: T.GJ[T.pS.STORIES_PRESS].name,
                        navigateTo: T.GJ[T.pS.STORIES_PRESS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.STORIES_MARKET]) && t(T.pS.STORIES_MARKET),
                        startIcon: et.A,
                        textI18n: T.GJ[T.pS.STORIES_MARKET].name,
                        navigateTo: T.GJ[T.pS.STORIES_MARKET].path
                    }].filter((n => n.isDisplayed))), [t, n])
                }
            }
            var st = i(27820),
                lt = i(24050);

            function ot({
                isRouteAvailable: n,
                isRouteAccessibleByCurrentSubaccount: t
            }) {
                const i = (0, s.GV)(E.mj) === j.Ob._OSLLC_COM;
                return {
                    settingsItems: (0, p.useMemo)((() => [{
                        isDisplayed: (null == n ? void 0 : n[T.pS.REPORTS]) && t(T.pS.REPORTS),
                        startIcon: Vn.A,
                        textI18n: T.GJ[T.pS.REPORTS].name,
                        navigateTo: T.GJ[T.pS.REPORTS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.SETTINGS]) && t(T.pS.SETTINGS),
                        startIcon: st.A,
                        textI18n: T.GJ[T.pS.SETTINGS].name,
                        navigateTo: T.GJ[T.pS.SETTINGS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.SETTINGS]) && t(T.pS.SETTINGS) && i,
                        startIcon: lt.A,
                        textI18n: T.GJ[T.pS.PREFERENCES].name,
                        navigateTo: T.GJ[T.pS.PREFERENCES].path
                    }].filter((n => n.isDisplayed))), [t, n, i])
                }
            }
            var at = i(83308);

            function rt({
                onClose: n
            }) {
                const t = (0, R.A)(),
                    {
                        t: i
                    } = (0, f.Bd)(),
                    s = (0, x.oN)();
                return s.currentTier !== x.Ju.INSTANT ? null : (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsx)(Gn.A, {
                        sx: {
                            margin: t.spacing(1, 3),
                            backgroundColor: t.palette.headerBackground.light
                        }
                    }), (0, D.jsxs)(d.A, {
                        sx: {
                            padding: t.spacing(1, 3),
                            gap: "2px",
                            display: "flex",
                            justifyContent: "space-between"
                        },
                        children: [(0, D.jsxs)(L.A, {
                            variant: m.G0.BODY_WHITE,
                            children: [i("domain.tierLimits.current"), ": ", s.name]
                        }), (0, D.jsx)(Le.k2, {
                            to: `${T.GJ[T.pS.SETTINGS].path}/${at.settingsRoutes[j.br.VERIFY]}`,
                            onClick: n,
                            style: {
                                textDecoration: "none "
                            },
                            children: (0, D.jsx)(L.A, {
                                variant: m.G0.BODY_WHITE,
                                children: i("domain.tierLimits.update")
                            })
                        })]
                    }), (0, D.jsx)(Gn.A, {
                        sx: {
                            margin: t.spacing(1, 3),
                            backgroundColor: t.palette.headerBackground.light
                        }
                    })]
                })
            }

            function dt({
                isLoggedIn: n
            }) {
                var t;
                const i = (0, R.A)(),
                    {
                        t: o
                    } = (0, f.Bd)(),
                    {
                        logout: r
                    } = (0, x.uM)(),
                    c = (0, p.useRef)(null),
                    {
                        isRouteAccessibleByCurrentSubaccount: u,
                        selectDefaultSubaccount: h
                    } = (0, x.aN)(),
                    g = (0, s.GV)(l.$u),
                    S = (0, s.GV)(l.nX),
                    I = (0, s.GV)(s.AP),
                    j = (0, s.GV)(s.yY),
                    A = (0, s.GV)(l.T0),
                    v = (0, s.GV)(l.p6),
                    {
                        changeEnvironment: b,
                        environment: E,
                        idDropdown: C,
                        isOpened: O,
                        onCloseMenu: k,
                        onOpenMenu: G
                    } = Yn(),
                    {
                        externalLinkIcons: w,
                        isBlockChainExplorerDisplayed: N,
                        userToken: M,
                        isUserGroupModalOpen: P,
                        onToggleUserGroupModal: U
                    } = Qn({
                        navbarConfig: I,
                        isLoggedIn: n
                    }),
                    {
                        newsItems: B
                    } = it({
                        isRouteAvailable: j,
                        isRouteAccessibleByCurrentSubaccount: u
                    }),
                    {
                        settingsItems: V
                    } = ot({
                        isRouteAvailable: j,
                        isRouteAccessibleByCurrentSubaccount: u
                    }),
                    H = T.GJ[T.pS.ADMIN].path,
                    J = (null == j ? void 0 : j[T.pS.ASSET_ADDRESS]) && u(T.pS.ASSET_ADDRESS),
                    z = A && y.HR.isSubaccountDefault(A);
                return (0, D.jsxs)(d.A, {
                    children: [(0, D.jsxs)(vn.A, {
                        "data-test-id": "button-profile",
                        sx: Object.assign({}, i.mixins.routingLinkStyles, {
                            minWidth: 10,
                            width: 55,
                            backgroundColor: O ? "headerBackground.dark" : i.palette.headerBackground.main
                        }),
                        "aria-describedby": C,
                        disableElevation: !0,
                        onClick: G,
                        ref: c,
                        variant: "contained",
                        children: [(0, D.jsx)(Nn.A, {
                            color: O ? "secondary" : "inherit"
                        }), (0, D.jsx)(Dn.A, {
                            color: O ? "secondary" : "inherit"
                        })]
                    }), (0, D.jsxs)(Ln.A, {
                        "data-test-id": "profile",
                        anchorEl: c.current,
                        id: C,
                        open: O,
                        onClose: k,
                        elevation: 0,
                        anchorOrigin: {
                            vertical: "bottom",
                            horizontal: "right"
                        },
                        transformOrigin: {
                            vertical: "top",
                            horizontal: "right"
                        },
                        sx: {
                            "& .MuiMenu-list": {
                                borderRadius: "0",
                                backgroundColor: "headerBackground.dark",
                                color: "common.headerLink",
                                minWidth: 360
                            },
                            "& .MuiMenu-paper": {
                                borderRadius: "0"
                            }
                        },
                        children: [!(null != A && A.owned) && (null == g ? void 0 : g.username) && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, i.mixins.routerMenuItemStyles, {
                                cursor: "default",
                                "&:hover": {
                                    backgroundColor: "inherit",
                                    color: "inherit"
                                }
                            }),
                            disableRipple: !0,
                            children: (0, D.jsxs)(d.A, {
                                sx: Object.assign({}, i.mixins.routerMenuButtonStyles, {
                                    alignItems: "center",
                                    textTransform: "none"
                                }),
                                children: [(0, D.jsx)(wn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.SUBTEXT_WHITE,
                                    sx: {
                                        minWidth: 160,
                                        maxWidth: 300,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(g.username)
                                    }
                                })]
                            })
                        }), A && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, i.mixins.routerMenuItemStyles, {
                                cursor: "default",
                                "&:hover": {
                                    backgroundColor: "inherit",
                                    color: "inherit"
                                }
                            }),
                            disableRipple: !0,
                            children: (0, D.jsxs)(d.A, {
                                sx: Object.assign({}, i.mixins.routerMenuButtonStyles, {
                                    alignItems: "center",
                                    textTransform: "none"
                                }),
                                children: [(0, D.jsx)(wn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsxs)(d.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column"
                                    },
                                    children: [(0, D.jsx)(L.A, {
                                        variant: m.G0.SUBTEXT_WHITE,
                                        sx: {
                                            minWidth: 160,
                                            maxWidth: 300,
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: _.NN.sanitizeHtml(A.ownerName)
                                        }
                                    }), (0, D.jsx)(L.A, {
                                        variant: m.G0.SUBTEXT_REGULAR,
                                        sx: {
                                            color: "common.headerText"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: _.NN.sanitizeHtml(o(A.name))
                                        }
                                    })]
                                }), v && (0, D.jsx)(d.A, {
                                    sx: {
                                        marginLeft: z ? 3 : 1
                                    },
                                    children: (0, D.jsx)(vn.A, {
                                        variant: "outlined",
                                        color: "secondary",
                                        onClick: () => {
                                            U(), k()
                                        },
                                        children: (0, D.jsx)(L.A, {
                                            variant: m.G0.BODY_WHITE,
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(o("subaccount.switch.account"))
                                            }
                                        })
                                    })
                                }), !z && (0, D.jsx)(mn.A, {
                                    sx: {
                                        ml: 1
                                    },
                                    onClick: () => {
                                        h(), k()
                                    },
                                    children: (0, D.jsx)(Mn.A, {
                                        sx: Object.assign({}, i.mixins.routerMenuIconStyles, {
                                            mr: 0
                                        })
                                    })
                                })]
                            })
                        }), (0, D.jsx)(rt, {
                            onClose: k
                        }), N && (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            disableRipple: !0,
                            children: (0, D.jsx)(Be.A, {
                                sx: {
                                    width: 1,
                                    height: 1,
                                    textDecoration: "none"
                                },
                                rel: "noopener noreferrer",
                                href: "http://anxexplorer.com",
                                target: "_blank",
                                children: (0, D.jsxs)(vn.A, {
                                    sx: i.mixins.routerMenuButtonStyles,
                                    children: [(0, D.jsx)(Un.A, {
                                        sx: i.mixins.routerMenuIconStyles
                                    }), (0, D.jsx)(L.A, {
                                        variant: m.G0.BODY_WHITE,
                                        dangerouslySetInnerHTML: {
                                            __html: _.NN.sanitizeHtml(o("nav.label.blockchainexplorer"))
                                        }
                                    })]
                                })
                            })
                        }), J && (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                component: Le.k2,
                                to: T.GJ[T.pS.ASSET_ADDRESS].path,
                                children: [(0, D.jsx)(Hn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.ASSET_ADDRESS].name))
                                    }
                                })]
                            })
                        }), S && (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                component: Le.k2,
                                to: H,
                                children: [(0, D.jsx)(Vn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.ADMIN].name))
                                    }
                                })]
                            })
                        }), S && (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                onClick: b,
                                children: [(0, D.jsx)(Bn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o("staging" === E ? "nav.label.production" : "nav.label.staging"))
                                    }
                                })]
                            })
                        }), null == I || null == (t = I.externalLinks) ? void 0 : t.map(((n, t) => n.need_show_in_header_menu && (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                component: "a",
                                href: "https://" + n.url + (n.need_auth_token ? "?token=" + M : ""),
                                target: "_new",
                                children: [w(t, i.mixins.routerMenuIconStyles), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(n.name)
                                    }
                                })]
                            })
                        }, n.name))), (0, D.jsx)(Gn.A, {
                            sx: {
                                mx: .5,
                                marginRight: 3,
                                marginLeft: 3,
                                backgroundColor: i.palette.headerBackground.light,
                                "&.MuiDivider-fullWidth": {
                                    my: .3
                                }
                            }
                        }), B.map((({
                            textI18n: n,
                            navigateTo: t,
                            startIcon: s
                        }) => (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                component: Le.k2,
                                to: t,
                                children: [(0, D.jsx)(s, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(n))
                                    }
                                })]
                            })
                        }, n))), (0, D.jsx)(Gn.A, {
                            sx: {
                                mx: .5,
                                marginRight: 3,
                                marginLeft: 3,
                                backgroundColor: i.palette.headerBackground.light,
                                "&.MuiDivider-fullWidth": {
                                    my: .3
                                }
                            }
                        }), V.map((n => (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                component: Le.k2,
                                to: n.navigateTo,
                                children: [(0, D.jsx)(n.startIcon, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(n.textI18n))
                                    }
                                })]
                            })
                        }, n.textI18n))), (0, D.jsx)(a._h, {
                            showLangIcon: !0,
                            showLangText: !0,
                            anchorOrigin: {
                                vertical: "bottom",
                                horizontal: "center"
                            },
                            transformOrigin: {
                                vertical: "top",
                                horizontal: "center"
                            },
                            withPostAction: !0,
                            isLoggedIn: n
                        }), (0, D.jsx)(kn.A, {
                            sx: i.mixins.routerMenuItemStyles,
                            onClick: k,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: i.mixins.routerMenuButtonStyles,
                                onClick: r,
                                children: [(0, D.jsx)(Pn.A, {
                                    sx: i.mixins.routerMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_WHITE,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o("summary.link.logout"))
                                    }
                                })]
                            })
                        })]
                    }), "staging" === E && (0, D.jsx)(d.A, {
                        sx: {
                            position: "absolute",
                            top: window.innerHeight - 52,
                            right: 0,
                            backgroundColor: "common.red",
                            color: "grey.100",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "0px 10px",
                            width: "120px",
                            height: "50px"
                        },
                        children: (0, D.jsx)(L.A, {
                            sx: {
                                fontWeight: "bold"
                            },
                            variant: m.dL.BODY_18_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(o("nav.label.staging"))
                            }
                        })
                    }), (0, D.jsx)(a.Do, {
                        isOpen: P,
                        onClose: U
                    })]
                })
            }

            function ct({
                route: n,
                title: t
            }) {
                const i = (0, R.A)();
                return (0, D.jsx)(d.A, {
                    sx: {
                        height: "100%",
                        mr: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        "&:hover": {
                            backgroundColor: i.palette.headerBackground.dark
                        },
                        "&:last-child": {
                            mr: 0
                        }
                    },
                    children: (0, D.jsx)(vn.A, {
                        component: Le.k2,
                        to: T.GJ[n].path,
                        sx: Object.assign({}, i.mixins.routingLinkStyles, {
                            border: "1px solid",
                            borderColor: "grey.200",
                            borderRadius: "3px",
                            height: "29px",
                            whiteSpace: "nowrap",
                            "&:hover": {
                                color: "grey.400"
                            },
                            "&.active": {
                                backgroundColor: "inherit"
                            }
                        }),
                        onClick: () => window.scrollTo(0, 0),
                        children: (0, D.jsx)(L.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(t)
                            }
                        })
                    })
                })
            }

            function ut({
                showLoginItem: n = !0,
                showRegisterItem: t = !0
            }) {
                const {
                    t: i
                } = (0, f.Bd)();
                return (0, D.jsxs)(d.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center"
                    },
                    children: [n && (0, D.jsx)(ct, {
                        route: T.pS.SIGN_IN,
                        title: i("button.login.label")
                    }), t && (0, D.jsx)(ct, {
                        route: T.pS.REGISTER,
                        title: i("button.register.label")
                    })]
                })
            }

            function pt() {
                const n = (0, s.GV)(s.AP);
                return (0, D.jsx)(vn.A, {
                    sx: {
                        width: 150,
                        height: 58,
                        p: 0,
                        background: `center / contain no-repeat url(${null==n?void 0:n.logoSrc})`,
                        "&:hover": {
                            backgroundColor: "headerBackground.main"
                        }
                    },
                    component: Le.k2,
                    to: T.GJ[T.pS.HOME].path
                })
            }
            var ht = i(35478),
                xt = i(25402),
                gt = i(41898),
                mt = i(3303),
                St = i(36098);

            function It({
                isRouteAvailable: n,
                isRouteAccessibleByCurrentSubaccount: t,
                isMobileNavbar: i
            }) {
                return {
                    pagesLinksConfig: (0, p.useMemo)((() => [{
                        isDisplayed: (null == n ? void 0 : n[T.pS.PORTFOLIO]) && t(T.pS.PORTFOLIO),
                        startIcon: ht.A,
                        textI18n: T.GJ[T.pS.V3_PORTFOLIO].name,
                        navigateTo: T.GJ[T.pS.PORTFOLIO].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.ACTIVITIES]) && t(T.pS.ACTIVITIES),
                        startIcon: xt.A,
                        textI18n: T.GJ[T.pS.V3_ACTIVITIES].name,
                        navigateTo: T.GJ[T.pS.ACTIVITIES].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.FUNDS]) && t(T.pS.FUNDS),
                        startIcon: gt.A,
                        textI18n: T.GJ[T.pS.FUNDS].name,
                        navigateTo: T.GJ[T.pS.FUNDS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.TRADE]) && t(T.pS.TRADE),
                        startIcon: mt.A,
                        textI18n: T.GJ[T.pS.TRADE].name,
                        navigateTo: T.GJ[T.pS.TRADE].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.BUY_SELL]) && t(T.pS.BUY_SELL),
                        startIcon: mt.A,
                        textI18n: T.GJ[T.pS.BUY_SELL].name,
                        navigateTo: T.GJ[T.pS.BUY_SELL].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.ASSET_ADDRESS]) && t(T.pS.ASSET_ADDRESS) && i,
                        startIcon: Hn.A,
                        textI18n: T.GJ[T.pS.ASSET_ADDRESS].name,
                        navigateTo: T.GJ[T.pS.ASSET_ADDRESS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.WALLET_VERIFICATION]) && t(T.pS.WALLET_VERIFICATION),
                        startIcon: St.A,
                        textI18n: T.GJ[T.pS.WALLET_VERIFICATION].name,
                        navigateTo: T.GJ[T.pS.WALLET_VERIFICATION].path
                    }].filter((n => n.isDisplayed))), [i, t, n])
                }
            }

            function jt() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, U.A)(n.breakpoints.up("lg")),
                    l = (0, s.GV)(o.dc),
                    r = (0, s.GV)(s.yY),
                    {
                        isRouteAccessibleByCurrentSubaccount: c
                    } = (0, x.aN)(),
                    {
                        isLoginPage: u,
                        isRegisterPage: g
                    } = function() {
                        const n = (0, h.zy)();
                        return {
                            isLoginPage: (0, p.useMemo)((() => T.GJ[T.pS.SIGN_IN].path === n.pathname), [n]),
                            isRegisterPage: (0, p.useMemo)((() => T.GJ[T.pS.REGISTER].path === n.pathname), [n])
                        }
                    }(),
                    S = (0, s.GV)(s.AP),
                    {
                        pagesLinksConfig: I
                    } = It({
                        isRouteAvailable: r,
                        isRouteAccessibleByCurrentSubaccount: c
                    });
                return (0, D.jsxs)(d.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        width: 1,
                        maxWidth: {
                            lg: 1300,
                            md: 990,
                            xs: 1
                        },
                        height: 58,
                        mx: "auto"
                    },
                    children: [(0, D.jsx)(pt, {}), l ? (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            height: 58
                        },
                        children: [I.map((({
                            textI18n: s,
                            navigateTo: l,
                            startIcon: o
                        }) => (0, D.jsx)(vn.A, {
                            component: Le.k2,
                            to: l,
                            sx: n.mixins.routingLinkStyles,
                            startIcon: (0, D.jsx)(o, {}),
                            children: (0, D.jsx)(L.A, {
                                variant: i ? m.dL.BODY_14_MEDIUM : m.dL.BODY_12_MEDIUM,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t(s))
                                }
                            })
                        }, s))), (0, D.jsx)(Rn, {}), (0, D.jsx)(dt, {
                            isLoggedIn: l
                        })]
                    }) : (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center"
                        },
                        children: [(null == S ? void 0 : S.isBlockChainExplorerDisplayed) && (0, D.jsxs)(vn.A, {
                            component: Be.A,
                            sx: Object.assign({}, n.mixins.routingLinkStyles, {
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "5px",
                                p: 1,
                                textDecoration: "none",
                                minWidth: "215px"
                            }),
                            rel: "noopener noreferrer",
                            href: "http://anxexplorer.com",
                            target: "_blank",
                            children: [(0, D.jsx)(bn.A, {}), (0, D.jsx)(L.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t("nav.label.blockchainexplorer"))
                                }
                            })]
                        }), (0, D.jsx)(ut, {
                            showRegisterItem: !g && (null == S ? void 0 : S.registrationEnabled) && (null == S ? void 0 : S.siteEnabled),
                            showLoginItem: !u && (null == S ? void 0 : S.siteEnabled)
                        }), (0, D.jsx)(a._h, {
                            showLangText: !0,
                            isLoggedIn: l
                        })]
                    })]
                })
            }
            var At = i(75973),
                ft = i(91318);

            function yt({
                isLoggedIn: n
            }) {
                const t = (0, h.zy)(),
                    [i, s] = (0, p.useState)(""),
                    [l, o] = (0, p.useState)(!1),
                    a = (0, R.A)(),
                    r = (0, U.A)(a.breakpoints.down("md")),
                    d = (0, p.useCallback)((() => {
                        o((n => !n))
                    }), []),
                    c = (0, p.useMemo)((() => T.GJ[T.pS.HOME].path === t.pathname), [t]),
                    u = (0, p.useMemo)((() => !n && ![T.GJ[T.pS.SIGN_IN].path].includes(t.pathname)), [n, t]),
                    x = (0, p.useMemo)((() => !(r && t.pathname.includes(T.GJ[T.pS.REGISTER_VERIFY_REGISTRATION].path) || t.pathname.includes(T.GJ[T.pS.REGISTER_RESET_PASSWORD].path)) && !n || n && c), [r, t, n, c]);
                return (0, p.useEffect)((() => {
                    const n = Object.values(T.pS).find((n => {
                        var i;
                        return ![T.GJ[T.pS.HOME].path, T.GJ[T.pS.SIGN_IN].path, T.GJ[T.pS.PAGES_ABOUT].path, T.GJ[T.pS.PAGES_SECURITY].path, T.GJ[T.pS.PAGES_TERMS].path, T.GJ[T.pS.PAGES_PRIVACY].path, T.GJ[T.pS.PAGES_CONTACT].path].includes(t.pathname) && (null == (i = T.GJ[n]) ? void 0 : i.path) === t.pathname
                    }));
                    s(n ? T.GJ[n].name : "")
                }), [t]), {
                    currentPage: i,
                    hasAuthLinks: u,
                    hasLogo: x,
                    isHomePage: c,
                    showAsideMenu: l,
                    toggleAsideMenu: d
                }
            }
            var vt = i(83023),
                bt = i(44809),
                _t = i(37135),
                Tt = i(66765),
                Et = i(81453),
                Ct = i(88440),
                Ot = i(72450);

            function Rt({
                onClose: n
            }) {
                const t = (0, R.A)(),
                    {
                        t: i
                    } = (0, f.Bd)(),
                    s = (0, x.oN)();
                return s.currentTier !== x.Ju.INSTANT ? null : (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsx)(Gn.A, {
                        sx: {
                            margin: t.spacing(1, 3),
                            backgroundColor: t.palette.headerBackground.light
                        }
                    }), (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            gap: "2px",
                            padding: "8px 16px"
                        },
                        children: [(0, D.jsx)(Ct.A, {
                            component: "img",
                            sx: {
                                width: 24,
                                maxHeight: 24,
                                mr: 1.5
                            },
                            image: "/images/setting/api.svg"
                        }), (0, D.jsxs)(d.A, {
                            children: [(0, D.jsxs)(L.A, {
                                variant: m.G0.BODY_BOLD,
                                children: [i("domain.tierLimits.current"), ": ", s.name]
                            }), (0, D.jsx)(Le.k2, {
                                to: `${T.GJ[T.pS.SETTINGS].path}/${at.settingsRoutes[j.br.VERIFY]}`,
                                onClick: n,
                                style: {
                                    textDecoration: "none "
                                },
                                children: (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_BOLD,
                                    sx: {
                                        color: "primary.main"
                                    },
                                    component: "div",
                                    children: i("domain.tierLimits.update")
                                })
                            })]
                        })]
                    }), (0, D.jsx)(Gn.A, {
                        sx: {
                            margin: t.spacing(1, 3),
                            backgroundColor: t.palette.headerBackground.light
                        }
                    })]
                })
            }
            var Lt = i(6212),
                kt = i(93971);

            function Gt({
                isPreopened: n = !1,
                onClose: t,
                isAUSite: i = !1
            }) {
                const s = (0, R.A)(),
                    {
                        t: l
                    } = (0, f.Bd)(),
                    {
                        isOpened: o,
                        onToggle: a
                    } = function(n) {
                        const [t, i] = (0, p.useState)(n);
                        return {
                            isOpened: t,
                            onToggle: (0, p.useCallback)((() => {
                                i((n => !n))
                            }), [i])
                        }
                    }(n);
                return (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsxs)(Ue.Ay, {
                        disablePadding: !0,
                        sx: s.mixins.routingListItemTStyles,
                        button: !0,
                        onClick: a,
                        children: [(0, D.jsx)(Tt.A, {
                            sx: s.mixins.routingListItemTIconStyles,
                            children: (0, D.jsx)(kt.A, {
                                sx: i ? {
                                    color: "#fff"
                                } : {}
                            })
                        }), (0, D.jsxs)(d.A, {
                            sx: Object.assign({}, s.mixins.routingListItemTextStyles, {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                width: 1
                            }),
                            children: [(0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(l("nav.label.about"))
                                },
                                sx: i ? {
                                    color: "#fff"
                                } : {}
                            }), (0, D.jsx)(Lt.A, {
                                sx: Object.assign({
                                    transform: o ? "none" : "rotate(90deg)"
                                }, i ? {
                                    color: "#fff"
                                } : {})
                            })]
                        })]
                    }), o && (0, D.jsx)(gn, {
                        onClose: t,
                        itemMixin: {
                            color: "atomicBase.primary.main"
                        },
                        isAUSite: i
                    })]
                })
            }

            function Dt({
                isPreopened: n = !1,
                onClose: t
            }) {
                const i = (0, R.A)(),
                    {
                        t: l
                    } = (0, f.Bd)(),
                    o = (0, s.GV)(s.yY),
                    {
                        isOpened: a,
                        onToggle: r
                    } = function(n) {
                        const [t, i] = (0, p.useState)(n);
                        return {
                            isOpened: t,
                            onToggle: (0, p.useCallback)((() => {
                                i((n => !n))
                            }), [i])
                        }
                    }(n);
                return (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsxs)(Ue.Ay, {
                        disablePadding: !0,
                        sx: i.mixins.routingListItemTStyles,
                        button: !0,
                        onClick: r,
                        children: [(0, D.jsx)(Tt.A, {
                            sx: i.mixins.routingListItemTIconStyles,
                            children: (0, D.jsx)(lt.A, {})
                        }), (0, D.jsxs)(d.A, {
                            sx: Object.assign({}, i.mixins.routingListItemTextStyles, {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                width: 1
                            }),
                            children: [(0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(l(T.GJ[T.pS.PREFERENCES].name))
                                }
                            }), (0, D.jsx)(Lt.A, {
                                sx: {
                                    transform: a ? "none" : "rotate(90deg)"
                                }
                            })]
                        })]
                    }), a && (null == o ? void 0 : o[T.pS.MY_ACCOUNT]) && (0, D.jsxs)(Ue.Ay, {
                        disablePadding: !0,
                        button: !0,
                        sx: i.mixins.routingSubListItemTStyles,
                        component: Le.k2,
                        to: T.GJ[T.pS.MY_ACCOUNT].path,
                        onClick: t,
                        children: [(0, D.jsx)(Tt.A, {
                            sx: i.mixins.routingListItemTIconStyles
                        }), (0, D.jsx)(Et.A, {
                            primary: (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(l(T.GJ[T.pS.MY_ACCOUNT].name))
                                }
                            }),
                            sx: i.mixins.routingListItemTextStyles
                        })]
                    }), a && (null == o ? void 0 : o[T.pS.ADDITIONAL_DOCUMENTS]) && (0, D.jsxs)(Ue.Ay, {
                        disablePadding: !0,
                        sx: i.mixins.routingSubListItemTStyles,
                        component: Le.k2,
                        to: T.GJ[T.pS.ADDITIONAL_DOCUMENTS].path,
                        onClick: t,
                        children: [(0, D.jsx)(Tt.A, {
                            sx: i.mixins.routingListItemTIconStyles
                        }), (0, D.jsx)(Et.A, {
                            primary: (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(l(T.GJ[T.pS.ADDITIONAL_DOCUMENTS].name))
                                }
                            }),
                            sx: i.mixins.routingListItemTextStyles
                        })]
                    }), a && (null == o ? void 0 : o[T.pS.SUITABILITY]) && (0, D.jsxs)(Ue.Ay, {
                        disablePadding: !0,
                        sx: i.mixins.routingSubListItemTStyles,
                        component: Le.k2,
                        to: T.GJ[T.pS.SUITABILITY].path,
                        onClick: t,
                        children: [(0, D.jsx)(Tt.A, {
                            sx: i.mixins.routingListItemTIconStyles
                        }), (0, D.jsx)(Et.A, {
                            primary: (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(l(T.GJ[T.pS.SUITABILITY].name))
                                }
                            }),
                            sx: i.mixins.routingListItemTextStyles
                        })]
                    })]
                })
            }

            function wt({
                isLoggedIn: n,
                onClose: t
            }) {
                const i = (0, R.A)(),
                    {
                        t: o
                    } = (0, f.Bd)(),
                    {
                        logout: r
                    } = (0, x.uM)(),
                    c = (0, s.GV)(l.nX),
                    u = (0, s.GV)(s.AP),
                    h = (0, s.GV)(s.yY),
                    g = (0, s.GV)(l.T0),
                    S = (0, s.GV)(l.p6),
                    A = (0, s.GV)(E.mj),
                    v = A === j.Ob._OSLLC_COM,
                    b = A === j.Ob._OSLAU_COM,
                    C = b ? {
                        color: "#fff",
                        backgroundColor: "newDarkColorSet.background",
                        "&.hover": {
                            color: "#fff",
                            backgroundColor: "newDarkColorSet.background"
                        }
                    } : {},
                    {
                        isRouteAccessibleByCurrentSubaccount: O,
                        selectDefaultSubaccount: k
                    } = (0, x.aN)(),
                    {
                        pagesLinksConfig: G
                    } = It({
                        isRouteAvailable: h,
                        isRouteAccessibleByCurrentSubaccount: O,
                        isMobileNavbar: !0
                    }),
                    w = (0, Ot.z)(),
                    {
                        isBlockChainExplorerDisplayed: N,
                        isUserGroupModalOpen: M,
                        onToggleUserGroupModal: P
                    } = Qn({
                        navbarConfig: u,
                        isLoggedIn: n
                    }),
                    U = (0, p.useCallback)((() => {
                        r(), t()
                    }), [r, t]),
                    B = T.GJ[T.pS.ADMIN].path,
                    V = g && y.HR.isSubaccountDefault(g);
                return (0, D.jsxs)(d.A, {
                    sx: {
                        width: 250,
                        height: "100vh"
                    },
                    role: "presentation",
                    children: [n && (0, D.jsxs)(d.A, {
                        sx: {
                            marginTop: 1,
                            textAlign: "center"
                        },
                        children: [S && (0, D.jsx)(vn.A, {
                            variant: "outlined",
                            color: "secondary",
                            onClick: P,
                            sx: {
                                mt: 1,
                                mb: 1
                            },
                            children: (0, D.jsx)(L.A, {
                                variant: m.G0.BODY_REGULAR,
                                sx: {
                                    textTransform: "none"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(o("subaccount.switch.account"))
                                }
                            })
                        }), !V && (0, D.jsx)(mn.A, {
                            onClick: () => {
                                k(), t()
                            },
                            sx: {
                                marginLeft: .5
                            },
                            children: (0, D.jsx)(Mn.A, {
                                sx: {
                                    fontSize: m.Ev.L,
                                    color: "grey.900"
                                }
                            })
                        })]
                    }), (0, D.jsxs)(_t.A, {
                        sx: {
                            pt: 0
                        },
                        children: [c && (0, D.jsxs)(Ue.Ay, {
                            sx: i.mixins.routingListItemTStyles,
                            disablePadding: !0,
                            button: !0,
                            component: Le.k2,
                            to: B,
                            onClick: t,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: i.mixins.routingListItemTIconStyles,
                                children: (0, D.jsx)(Vn.A, {})
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.ADMIN].name))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        }), (0, D.jsx)(Rt, {
                            onClose: t
                        }), N && (0, D.jsxs)(Ue.Ay, {
                            sx: i.mixins.routingListItemTStyles,
                            disablePadding: !0,
                            button: !0,
                            component: Be.A,
                            rel: "noopener noreferrer",
                            href: "http://anxexplorer.com",
                            target: "_blank",
                            onClick: t,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: i.mixins.routingListItemTIconStyles,
                                children: (0, D.jsx)(Un.A, {})
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o("nav.label.blockchainexplorer"))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        }), n && G.map((({
                            textI18n: n,
                            navigateTo: s,
                            startIcon: l
                        }) => (0, D.jsxs)(Ue.Ay, {
                            disablePadding: !0,
                            sx: i.mixins.routingListItemTStyles,
                            button: !0,
                            component: Le.k2,
                            to: s,
                            onClick: t,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: Object.assign({}, i.mixins.routingListItemTIconStyles, C),
                                children: (0, D.jsx)(l, {})
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(n))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        }, n))), n && (0, D.jsxs)(Ue.Ay, {
                            disablePadding: !0,
                            sx: i.mixins.routingListItemTStyles,
                            component: Le.k2,
                            to: T.GJ[T.pS.REPORTS].path,
                            onClick: t,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: Object.assign({}, i.mixins.routingListItemTIconStyles, C),
                                children: (0, D.jsx)(Vn.A, {})
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.REPORTS].name))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        }), n && !w && (0, D.jsxs)(Ue.Ay, {
                            disablePadding: !0,
                            sx: i.mixins.routingListItemTStyles,
                            component: Le.k2,
                            to: T.GJ[T.pS.REFERRALS].path,
                            onClick: t,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: Object.assign({}, i.mixins.routingListItemTIconStyles, C),
                                children: (0, D.jsx)(Ct.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, I.ju)(24)
                                    },
                                    image: "images/referral.svg"
                                })
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.REFERRALS].name))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        }), (0, D.jsx)(Gt, {
                            isAUSite: b,
                            isPreopened: !n,
                            onClose: t
                        }), n && (0, D.jsxs)(D.Fragment, {
                            children: [(0, D.jsxs)(Ue.Ay, {
                                disablePadding: !0,
                                sx: i.mixins.routingListItemTStyles,
                                button: !0,
                                component: Le.k2,
                                to: T.GJ[T.pS.SETTINGS].path,
                                onClick: t,
                                children: [(0, D.jsx)(Tt.A, {
                                    sx: Object.assign({}, i.mixins.routingListItemTIconStyles, C),
                                    children: (0, D.jsx)(st.A, {})
                                }), (0, D.jsx)(Et.A, {
                                    primary: (0, D.jsx)(L.A, {
                                        variant: m.UM.BODY_3_BOLD,
                                        dangerouslySetInnerHTML: {
                                            __html: _.NN.sanitizeHtml(o(T.GJ[T.pS.SETTINGS].name))
                                        }
                                    }),
                                    sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                                })]
                            }), v && (0, D.jsx)(Dt, {
                                isPreopened: !1,
                                onClose: t
                            })]
                        }), (0, D.jsx)(a._i, {
                            isAUSite: b,
                            withPostAction: n
                        }), n && (0, D.jsxs)(Ue.Ay, {
                            onClick: U,
                            disablePadding: !0,
                            sx: i.mixins.routingListItemTStyles,
                            button: !0,
                            children: [(0, D.jsx)(Tt.A, {
                                sx: Object.assign({}, i.mixins.routingListItemTIconStyles, C),
                                children: (0, D.jsx)(Pn.A, {})
                            }), (0, D.jsx)(Et.A, {
                                primary: (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(o("summary.link.logout"))
                                    }
                                }),
                                sx: Object.assign({}, i.mixins.routingListItemTextStyles, C)
                            })]
                        })]
                    }), (0, D.jsx)(a.Do, {
                        isOpen: M,
                        onClose: () => {
                            P(), t()
                        }
                    })]
                })
            }

            function Nt({
                isLoggedIn: n,
                isOpen: t,
                onClose: i
            }) {
                const {
                    t: o
                } = (0, f.Bd)(), {
                    notifications: r
                } = (0, ln.E)(!n), c = (0, s.GV)(l.$u), u = (0, s.GV)(l.T0);
                return (0, D.jsxs)(vt.Ay, {
                    anchor: "left",
                    open: t,
                    onClose: i,
                    children: [n && (0, D.jsxs)(d.A, {
                        sx: {
                            position: "relative"
                        },
                        children: [(0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mt: 6
                            },
                            children: [(0, D.jsx)(vn.A, {
                                sx: {
                                    minWidth: "0",
                                    p: 0,
                                    textTransform: "none",
                                    "&:hover": {
                                        backgroundColor: "transparent"
                                    }
                                },
                                component: Le.k2,
                                disableRipple: !0,
                                to: T.GJ[T.pS.SETTINGS].path,
                                children: u && (y.HR.isSubaccountDefault(u) ? (0, D.jsx)(bt.A, {
                                    sx: {
                                        width: 64,
                                        height: 64
                                    }
                                }) : (0, D.jsx)(a.zR, {
                                    hash: u.uuid,
                                    customStyles: {
                                        width: 64,
                                        height: 64
                                    }
                                }))
                            }), (0, D.jsx)(vn.A, {
                                sx: {
                                    position: "absolute",
                                    top: 0,
                                    right: 0,
                                    marginTop: 1,
                                    marginRight: 1,
                                    "&:hover": {
                                        backgroundColor: "transparent"
                                    }
                                },
                                onClick: i,
                                component: Le.k2,
                                disableRipple: !0,
                                to: T.GJ[T.pS.NOTIFICATIONS].path,
                                children: r.length ? (0, D.jsx)(Tn.A, {
                                    sx: {
                                        fontSize: m.Ev.L,
                                        color: "grey.700"
                                    }
                                }) : (0, D.jsx)(_n.A, {
                                    sx: {
                                        fontSize: m.Ev.L,
                                        color: "grey.700"
                                    }
                                })
                            }), (0, D.jsx)(mn.A, {
                                onClick: i,
                                sx: {
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    marginTop: 1,
                                    marginLeft: 1
                                },
                                children: (0, D.jsx)(Sn.A, {
                                    sx: {
                                        fontSize: m.Ev.L,
                                        color: "grey.900"
                                    }
                                })
                            })]
                        }), !(null != u && u.owned) && (null == c ? void 0 : c.username) && (0, D.jsxs)(D.Fragment, {
                            children: [(0, D.jsx)(d.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center"
                                },
                                children: (0, D.jsx)(L.A, {
                                    variant: m.G0.BODY_BOLD,
                                    sx: {
                                        textAlign: "center",
                                        marginBottom: .5
                                    },
                                    children: c.username
                                })
                            }), (0, D.jsx)(Gn.A, {
                                sx: {
                                    my: 1
                                }
                            })]
                        }), u && (0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center"
                            },
                            children: [(0, D.jsx)(L.A, {
                                variant: m.G0.BODY_BOLD,
                                sx: {
                                    textAlign: "center",
                                    marginBottom: .5
                                },
                                children: u.ownerName
                            }), (0, D.jsx)(L.A, {
                                variant: m.G0.SUBTEXT_SECONDARY,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(o(u.name))
                                }
                            })]
                        })]
                    }), (0, D.jsx)(wt, {
                        isLoggedIn: n,
                        onClose: i
                    })]
                })
            }
            var Mt = i(19666);

            function Pt() {
                const n = (0, s.GV)(s.iV),
                    t = (0, s.jL)(),
                    i = (0, p.useCallback)((() => {
                        t((0, s.XM)(n.action))
                    }), [t, n.action]);
                return (0, D.jsx)(vn.A, {
                    "data-test-id": "header-mobile-left-control",
                    color: "inherit",
                    sx: {
                        color: "common.headerText",
                        "&:hover": {
                            backgroundColor: "headerBackground.dark"
                        }
                    },
                    onClick: i,
                    children: (0, D.jsx)(Mt.A, {})
                })
            }
            var Ut = i(57610);

            function Bt() {
                const {
                    t: n
                } = (0, f.Bd)(), t = (0, s.GV)(s.FK), i = (0, s.jL)(), l = (0, p.useCallback)((() => {
                    i((0, s.Kz)(t.action))
                }), [i, t.action]), o = (0, p.useMemo)((() => t.action === s.Q.SAVE ? n("contacts.button.save") : t.action === s.Q.ON_EDIT_MODE ? n("contacts.button.edit") : (0, D.jsx)(Ut.A, {})), [t.action, n]);
                return (0, D.jsx)(vn.A, {
                    "data-test-id": "header-mobile-right-control",
                    color: "inherit",
                    sx: {
                        color: "common.headerText",
                        "&:hover": {
                            backgroundColor: "headerBackground.dark"
                        }
                    },
                    onClick: l,
                    children: "string" == typeof o ? (0, D.jsx)(L.A, {
                        sx: {
                            font: "inherit"
                        },
                        dangerouslySetInnerHTML: {
                            __html: _.NN.sanitizeHtml(o)
                        }
                    }) : o
                })
            }

            function Vt() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, s.GV)(s.iV),
                    l = (0, s.GV)(s.FK),
                    a = (0, s.GV)(o.dc),
                    r = (0, s.GV)(s.AP),
                    {
                        currentPage: c,
                        hasAuthLinks: u,
                        hasLogo: p,
                        isHomePage: h,
                        showAsideMenu: x,
                        toggleAsideMenu: g
                    } = yt({
                        isLoggedIn: a
                    });
                return (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsxs)(At.A, {
                        sx: {
                            justifyContent: "space-between",
                            height: "100%"
                        },
                        variant: "dense",
                        children: [(0, D.jsxs)(d.A, {
                            sx: {
                                alignItems: "center",
                                display: "flex",
                                height: "100%",
                                position: "relative"
                            },
                            children: [i.processedAction ? (0, D.jsx)(Pt, {}) : (0, D.jsx)(mn.A, {
                                "aria-label": "menu",
                                color: "inherit",
                                edge: "start",
                                onClick: g,
                                size: "large",
                                sx: {
                                    color: "white",
                                    height: 58,
                                    position: p || l.processedAction ? "inherit" : "fixed",
                                    top: 0,
                                    borderRadius: 0
                                },
                                children: (0, D.jsx)(ft.A, {})
                            }), p && (0, D.jsx)(pt, {})]
                        }), c && (0, D.jsx)(L.A, {
                            component: "div",
                            variant: m.dL.BODY_18_MEDIUM_UP,
                            sx: Object.assign({
                                width: 1,
                                textAlign: "center"
                            }, n.mixins.mobileHeaderBarTitle),
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(t(c))
                            }
                        }), l.processedAction && (0, D.jsx)(Bt, {}), u && (0, D.jsx)(ut, {
                            showRegisterItem: h && (null == r ? void 0 : r.registrationEnabled) && (null == r ? void 0 : r.siteEnabled),
                            showLoginItem: h && (null == r ? void 0 : r.siteEnabled)
                        })]
                    }), (0, D.jsx)(Nt, {
                        isLoggedIn: a,
                        isOpen: x,
                        onClose: g
                    })]
                })
            }

            function Ht({
                keyProp: n,
                value: t
            }) {
                const i = (0, R.A)();
                return (0, D.jsxs)(d.A, {
                    "data-test-id": "price-ticker-item",
                    component: "span",
                    style: {
                        margin: i.spacing(0, 2),
                        display: "inline-block"
                    },
                    children: [(0, D.jsx)(L.A, {
                        variant: m.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "common.tickerText"
                        },
                        children: n
                    }), ":", (0, D.jsx)(L.A, {
                        variant: m.dL.BODY_14_BOLD,
                        sx: {
                            color: "common.tickerText",
                            ml: 1
                        },
                        children: t
                    })]
                })
            }

            function Jt() {
                const n = (0, R.A)(),
                    t = (0, s.GV)(Ie.j$),
                    i = (0, s.GV)(be.YQ),
                    {
                        tickerCurrencyPairValues: l
                    } = function({
                        currencyStatic: n,
                        tickerData: t
                    }) {
                        const i = (0, s.jL)();
                        return (0, p.useEffect)((() => {
                            n && !t && i((0, be.Xe)(Object.entries(n.currencyPairs).filter((([, {
                                engineSettings: n
                            }]) => n.tradingEnabled && n.displayEnabled)).reduce(((n, [t, {
                                settlementCcy: i,
                                tradedCcy: s
                            }]) => (n[t] = {
                                settlementCcy: i,
                                tradedCcy: s
                            }, n)), {})))
                        }), [n, t, i]), {
                            tickerCurrencyPairValues: (0, p.useMemo)((() => t && n ? Object.values(t).filter((({
                                lastPrice: n
                            }) => n)).map((({
                                ccyPair: t,
                                lastPrice: i
                            }) => {
                                if (i) {
                                    const {
                                        tradedCcy: s,
                                        settlementCcy: l,
                                        priceDecimals: o
                                    } = n.currencyPairs[t];
                                    return {
                                        key: `${s}/${l}`,
                                        value: `${i.toFixed(o)}`
                                    }
                                }
                                return {
                                    key: "",
                                    value: ""
                                }
                            })) : []), [t, n])
                        }
                    }({
                        currencyStatic: t,
                        tickerData: i
                    });
                return (0, D.jsx)(d.A, {
                    sx: {
                        width: "100%",
                        height: 50,
                        justifyContent: "center",
                        backgroundColor: "background.ticker",
                        display: {
                            xs: "none",
                            md: "flex"
                        },
                        borderBottom: `1px solid ${n.palette.atomicBase.grey[300]}`
                    },
                    children: (0, D.jsx)(d.A, {
                        sx: {
                            width: {
                                lg: 1300,
                                md: 990
                            },
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: "20px",
                            color: "primary.main"
                        },
                        children: (0, D.jsx)(d.A, {
                            "data-test-id": "price-ticker",
                            sx: {
                                width: "100%"
                            },
                            children: (0, D.jsx)(a.ri, {
                                pauseOnHover: !0,
                                reverse: !0,
                                duration: 2e4,
                                children: (0, D.jsx)(d.A, {
                                    component: "span",
                                    style: {
                                        display: "inline-block"
                                    },
                                    children: l.map((n => (0, D.jsx)(Ht, {
                                        value: n.value,
                                        keyProp: n.key
                                    }, n.key)))
                                })
                            })
                        })
                    })
                })
            }
            var zt = i(40985),
                Ft = i(43163),
                Yt = i(8404),
                Wt = i(76543);

            function $t() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, s.GV)(o.dc),
                    l = (0, s.GV)(o.k0),
                    a = (0, s.GV)(o.DX),
                    r = (0, s.GV)(o.w7),
                    d = (0, U.A)(n.breakpoints.down("md")),
                    c = (0, s.GV)(o.L0),
                    {
                        isOpen: u,
                        onClose: x,
                        onConfirm: g
                    } = function(n, t, i, l) {
                        const a = (0, s.GV)(o.LB),
                            [r, d] = (0, p.useState)(!1),
                            {
                                pathname: c
                            } = (0, h.zy)(),
                            u = (0, h.Zp)(),
                            x = (0, p.useMemo)((() => `${T.GJ[T.pS.SETTINGS].path}/${at.settingsRoutes[j.br.TWO_FACTOR]}`), []),
                            g = (0, p.useMemo)((() => ({
                                [x]: !0
                            })), [x]);
                        (0, p.useEffect)((() => {
                            !n || a || l !== I.BS.FULFILLED || i || !t || g[c] || d(!0)
                        }), [n, a, i, t, c, g, l]), (0, p.useEffect)((() => {
                            r && !n && d(!1)
                        }), [n, r]);
                        const m = (0, p.useCallback)((() => {
                                d(!1)
                            }), []),
                            S = (0, p.useCallback)((() => {
                                d(!1), u(x, {
                                    replace: !0
                                })
                            }), [u, x]);
                        return {
                            isOpen: r,
                            onClose: m,
                            onConfirm: S
                        }
                    }(i, a, l, r);
                return (0, D.jsxs)(zt.A, {
                    "aria-labelledby": "two-factor-reminder-dialog",
                    "data-test-id": "two-factor-reminder-dialog",
                    open: u,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: d ? null : 400,
                            maxWidth: d ? 400 : null,
                            padding: 1,
                            backgroundColor: "background.paper",
                            color: "secondary.contrastText",
                            textAlign: "center"
                        }
                    },
                    children: [!c && (0, D.jsx)(mn.A, {
                        "data-test-id": "dialogue-close",
                        onClick: x,
                        sx: {
                            position: "absolute",
                            top: 5,
                            right: 5
                        },
                        children: (0, D.jsx)(Sn.A, {})
                    }), (0, D.jsx)(Ft.A, {
                        sx: {
                            marginBottom: 2
                        },
                        children: (0, D.jsx)(L.A, {
                            variant: m.UM.HEADING_5_BOLD,
                            "data-test-id": "reminder-heading",
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(t("twofactor.enableReminder.heading"))
                            }
                        })
                    }), (0, D.jsxs)(Yt.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            margin: "auto",
                            alignItems: "center"
                        },
                        children: [(0, D.jsx)(Wt.A, {
                            sx: {
                                maxWidth: 500,
                                textAlign: "center",
                                margin: "auto"
                            },
                            children: (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_2,
                                "data-test-id": "reminder-content",
                                component: "span",
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t("twofactor.enableReminder.content"))
                                }
                            })
                        }), (0, D.jsx)(vn.A, {
                            variant: "outlined",
                            "data-test-id": "reminder-button-yes",
                            sx: {
                                marginTop: n.spacing(4),
                                width: d ? null : 320,
                                maxWidth: d ? 320 : null,
                                paddingRight: 3,
                                paddingLeft: 3,
                                backgroundColor: "#305766",
                                color: "#FFFFFF",
                                "&:hover": {
                                    backgroundColor: "#213C46"
                                }
                            },
                            onClick: g,
                            children: (0, D.jsx)(L.A, {
                                variant: m.UM.LABEL_1_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t("twofactor.enableReminder.buttonYes"))
                                }
                            })
                        })]
                    })]
                })
            }
            var qt = i(54148);

            function Kt() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, s.GV)(o.dc),
                    {
                        parsedConfig: l
                    } = ((0, s.GV)(o.Hu), (0, x.Qp)()),
                    {
                        isOpen: a,
                        onClose: r,
                        onConfirm: c
                    } = function(n, t, i) {
                        const l = (0, s.GV)(o.LB),
                            [a, r] = (0, p.useState)(!1),
                            d = (0, h.Zp)(),
                            c = (0, qt.wA)(),
                            u = (0, p.useMemo)((() => `${T.GJ[T.pS.SETTINGS].path}/${at.settingsRoutes[j.br.PASSWORD]}`), []);
                        (0, p.useEffect)((() => {
                            var t;
                            n && !l && "true" === localStorage.getItem(I.D1) && null != i && null != (t = i.features) && null != (t = t.security) && null != (t = t.changePasswordReminder) && t.enabled && r(!0)
                        }), [n, l, i]), (0, p.useEffect)((() => {
                            a && !n && r(!1)
                        }), [n, a]);
                        const x = (0, p.useCallback)((() => {
                                r(!1), c((0, o.bU)(I.vo.REGISTER_KYC)), localStorage.setItem(I.D1, "false")
                            }), [c]),
                            g = (0, p.useCallback)((() => {
                                r(!1), d(u, {
                                    replace: !0
                                })
                            }), [d, u]);
                        return {
                            isOpen: a,
                            onClose: x,
                            onConfirm: g
                        }
                    }(i, 0, l);
                return (0, D.jsxs)(zt.A, {
                    "aria-labelledby": "password-reset-reminder-dialog",
                    "data-test-id": "password-reset-reminder-dialog",
                    open: a,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 600,
                            padding: 3,
                            backgroundColor: "background.paper",
                            fontFamily: n.typography.fontFamily,
                            textAlign: "center"
                        }
                    },
                    children: [(0, D.jsx)(L.A, {
                        sx: {
                            mb: 1.5
                        },
                        variant: m.dL.CAPTION_28_LIGHT_UP,
                        "data-test-id": "password-reset-reminder-header",
                        dangerouslySetInnerHTML: {
                            __html: _.NN.sanitizeHtml(t("security.password_reset_reminder.header"))
                        }
                    }), (0, D.jsx)(L.A, {
                        variant: m.dL.H16,
                        "data-test-id": "password-reset-reminder-content",
                        dangerouslySetInnerHTML: {
                            __html: _.NN.sanitizeHtml(t("security.password_reset_reminder.content"))
                        }
                    }), (0, D.jsxs)(d.A, {
                        sx: {
                            mt: 3,
                            height: 45,
                            display: "flex",
                            justifyContent: "flex-end"
                        },
                        children: [(0, D.jsx)(vn.A, {
                            "data-test-id": "password-reset-reminder-button-change_now",
                            variant: "contained",
                            onClick: c,
                            children: (0, D.jsx)(L.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t("security.password_reset_reminder.button.change_now"))
                                }
                            })
                        }), (0, D.jsx)(vn.A, {
                            "data-test-id": "password-reset-reminder-button-acknowleged",
                            variant: "text",
                            sx: {
                                ml: 2
                            },
                            onClick: r,
                            children: (0, D.jsx)(L.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t("security.password_reset_reminder.button.acknowledged"))
                                }
                            })
                        })]
                    })]
                })
            }
            var Xt = i(90024),
                Zt = i(30611);
            const Qt = ["route", "title", "variant", "onClick", "wrapperStyles", "buttonStyles", "typographyStyles"];

            function ei(n) {
                let {
                    route: t,
                    title: i,
                    variant: s,
                    onClick: l,
                    wrapperStyles: o,
                    buttonStyles: a,
                    typographyStyles: r
                } = n, c = (0, Xt.A)(n, Qt);
                return (0, D.jsx)(d.A, {
                    "data-component-id": c["data-component-id"],
                    "data-test-id": c["data-test-id"],
                    sx: Object.assign({
                        height: "100%",
                        mr: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        "&:last-child": {
                            mr: 0
                        }
                    }, o),
                    children: (0, D.jsx)(Zt.pr, {
                        buttonVariant: s,
                        component: Le.k2,
                        to: T.GJ[t].path,
                        onClick: l,
                        sx: Object.assign({
                            padding: `${(0,I.ju)(8)} ${(0,I.ju)(16)}`,
                            backgroundColor: "v3primary.30",
                            boxShadow: "none",
                            textTransform: "none"
                        }, a),
                        children: (0, D.jsx)(L.A, {
                            variant: m.UM.BODY_3_BOLD,
                            sx: Object.assign({
                                color: "lights.10"
                            }, r, {
                                fontFamily: "Inter"
                            }),
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(i)
                            }
                        })
                    })
                })
            }

            function ni({
                isRegisterPage: n = !1,
                showLoginItem: t = !0,
                showRegisterItem: i = !0
            }) {
                const l = (0, R.A)(),
                    {
                        t: o
                    } = (0, f.Bd)(),
                    a = (0, U.A)(l.breakpoints.down("sm")),
                    c = (0, s.GV)(E.mj),
                    u = c === j.Ob._OSLLC_COM || c === j.Ob._OSLAU_COM;
                return (0, D.jsx)(r.A, {
                    theme: u ? m.f_ : l,
                    children: (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            fontFamily: "Inter"
                        },
                        children: [(a ? t && (!i || n) : t) && (0, D.jsx)(ei, {
                            "data-component-id": "v3-navbar-login-item",
                            "data-test-id": "v3-navbar-login-button",
                            route: T.pS.SIGN_IN,
                            title: o(u ? "v3.navbar.login.buttonHK" : "v3.navbar.login.button"),
                            variant: "RoundedOutlined",
                            buttonStyles: u ? {
                                backgroundColor: "transparent",
                                border: "none",
                                "&:hover": {
                                    border: "none"
                                }
                            } : {
                                backgroundColor: "lights.5",
                                border: "1px solid",
                                borderColor: "lights.20"
                            },
                            typographyStyles: {
                                color: "#fff",
                                whiteSpace: "nowrap"
                            }
                        }), (a ? i && !n : i) && (0, D.jsx)(ei, {
                            "data-component-id": "v3-navbar-register-item",
                            "data-test-id": "v3-navbar-register-button",
                            route: T.pS.REGISTER,
                            title: o(u ? "v3.navbar.register.buttonHK" : "v3.navbar.register.button"),
                            variant: "RoundedFilled",
                            buttonStyles: u ? {
                                backgroundColor: "newColorSet.B00New",
                                color: "newColorSet.titleNew",
                                "&:hover": {
                                    backgroundColor: "newColorSet.B00New"
                                }
                            } : {},
                            typographyStyles: u ? {
                                whiteSpace: "nowrap",
                                color: "newColorSet.titleNew"
                            } : {
                                whiteSpace: "nowrap"
                            }
                        })]
                    })
                })
            }

            function ti({
                isLoggedIn: n,
                sx: t
            }) {
                const i = /^(trade-hk)/.test(window.location.hostname),
                    l = window.location.hostname.endsWith("osltest.com") ? "https://www.osltest.com" : "https://www.osl.com",
                    o = (0, s.GV)(E.mj) === j.Ob._OSLAU_COM;
                return n && !i ? (0, D.jsx)(Zt.pr, {
                    component: Le.k2,
                    to: T.GJ[T.pS.PORTFOLIO].path,
                    children: (0, D.jsx)(Ct.A, {
                        component: "img",
                        sx: t,
                        image: o ? "images/oslNoBg.svg" : "images/logo.svg"
                    })
                }) : (0, D.jsxs)(vn.A, {
                    onClick: () => {
                        const n = b.A.get("locale"),
                            t = i ? l + `/${n?{en_US:"hk-en",zh_CN:"hk-Hans",zh_HK:"hk"}[n]:"hk"}` : T.GJ[T.pS.HOME].path,
                            s = (0, I.z6)(t);
                        s && (window.location.href = s)
                    },
                    sx: Object.assign({}, o ? {
                        padding: 0,
                        mr: "16px"
                    } : {}),
                    children: [!o && (0, D.jsx)(Ct.A, {
                        component: "img",
                        sx: t,
                        image: "images/blacklogo.svg"
                    }), o && (0, D.jsx)("img", {
                        src: "images/oslNoBg.svg",
                        width: 43,
                        height: 27,
                        alt: "osl"
                    })]
                })
            }

            function ii({
                isRegisterPage: n = !1,
                showLoginItem: t = !1,
                isLoggedIn: i,
                isOpen: o,
                onClose: c
            }) {
                const {
                    t: u
                } = (0, f.Bd)(), {
                    notifications: p
                } = (0, ln.E)(!i), h = (0, O.u)(), g = (0, s.GV)(l.$u), S = (0, s.GV)(l.T0), {
                    parsedConfig: A
                } = (0, x.Qp)(), {
                    useRetailDesign: v
                } = (0, x.h4)(), b = (null == A ? void 0 : A.site.enum) === j.Ob._OSLAU_COM, E = b ? {
                    color: "#fff",
                    backgroundColor: "newDarkColorSet.background"
                } : {};
                return (0, D.jsxs)(r.A, {
                    theme: b ? m.f_ : h,
                    children: [" ", (0, D.jsxs)(vt.Ay, {
                        anchor: "left",
                        open: o,
                        onClose: c,
                        sx: b ? {
                            ".MuiDrawer-paper": {
                                backgroundColor: "#06111B"
                            }
                        } : {},
                        children: [i && (0, D.jsxs)(d.A, {
                            sx: {
                                position: "relative"
                            },
                            children: [(0, D.jsxs)(d.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    mt: 6
                                },
                                children: [(0, D.jsx)(vn.A, {
                                    sx: {
                                        minWidth: "0",
                                        p: 0,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "transparent"
                                        }
                                    },
                                    component: Le.k2,
                                    disableRipple: !0,
                                    to: T.GJ[T.pS.SETTINGS].path,
                                    children: S && (y.HR.isSubaccountDefault(S) ? (0, D.jsx)(bt.A, {
                                        sx: {
                                            width: 64,
                                            height: 64
                                        }
                                    }) : (0, D.jsx)(a.zR, {
                                        hash: S.uuid,
                                        customStyles: {
                                            width: 64,
                                            height: 64
                                        }
                                    }))
                                }), !(v && (null == A ? void 0 : A.site.enum) === j.Ob._OSLLC_COM) && (0, D.jsx)(vn.A, {
                                    sx: {
                                        position: "absolute",
                                        top: 0,
                                        right: 0,
                                        marginTop: 1,
                                        marginRight: 1,
                                        "&:hover": {
                                            backgroundColor: "transparent"
                                        }
                                    },
                                    onClick: c,
                                    component: Le.k2,
                                    disableRipple: !0,
                                    to: T.GJ[T.pS.NOTIFICATIONS].path,
                                    children: p.length ? (0, D.jsx)(Tn.A, {
                                        sx: {
                                            fontSize: m.Ev.L,
                                            color: "grey.700"
                                        }
                                    }) : (0, D.jsx)(_n.A, {
                                        sx: {
                                            fontSize: m.Ev.L,
                                            color: "grey.700"
                                        }
                                    })
                                }), (0, D.jsx)(mn.A, {
                                    onClick: c,
                                    sx: {
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        marginTop: 1,
                                        marginLeft: 1
                                    },
                                    children: (0, D.jsx)(Sn.A, {
                                        sx: {
                                            fontSize: m.Ev.L,
                                            color: "grey.900"
                                        }
                                    })
                                })]
                            }), !(null != S && S.owned) && (null == g ? void 0 : g.username) && (0, D.jsxs)(D.Fragment, {
                                children: [(0, D.jsx)(d.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center"
                                    },
                                    children: (0, D.jsx)(L.A, {
                                        variant: m.UM.BODY_3_BOLD,
                                        sx: {
                                            textAlign: "center",
                                            marginBottom: .5
                                        },
                                        children: g.username
                                    })
                                }), (0, D.jsx)(Gn.A, {
                                    sx: {
                                        my: 1
                                    }
                                })]
                            }), S && (0, D.jsxs)(d.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center"
                                },
                                children: [(0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    sx: Object.assign({
                                        textAlign: "center",
                                        marginBottom: .5
                                    }, E),
                                    children: S.ownerName
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3_BOLD,
                                    sx: Object.assign({
                                        textAlign: "center"
                                    }, E),
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(u(S.name))
                                    }
                                })]
                            })]
                        }), (0, D.jsx)(wt, {
                            isLoggedIn: i,
                            onClose: c
                        }), !i && !n && t && (0, D.jsx)(ei, {
                            "data-component-id": "v3-navbar-side-menu-login-item",
                            "data-test-id": "v3-navbar-login-button",
                            route: T.pS.SIGN_IN,
                            title: u("v3.navbar.login.button"),
                            variant: "RoundedFilled",
                            onClick: c,
                            wrapperStyles: {
                                alignItems: "baseline"
                            },
                            buttonStyles: Object.assign({
                                paddingX: (0, I.ju)(24)
                            }, b ? {
                                backgroundColor: "newColorSet.B00New",
                                "&:hover": {
                                    backgroundColor: "newColorSet.B00New"
                                }
                            } : {}),
                            typographyStyles: {
                                whiteSpace: "nowrap",
                                color: "newColorSet.titleNew",
                                "&:hover": {
                                    backgroundColor: "newColorSet.B00New"
                                }
                            }
                        })]
                    })]
                })
            }

            function si() {
                const n = (0, s.GV)(s.Fd),
                    t = (0, s.GV)(s.AP);
                return {
                    showLoginButton: (0, p.useMemo)((() => (null == n ? void 0 : n.showLoginButton) && (null == t ? void 0 : t.siteEnabled)), [t, n]),
                    showRegisterButton: (0, p.useMemo)((() => (null == n ? void 0 : n.showRegisterButton) && (null == t ? void 0 : t.registrationEnabled) && (null == t ? void 0 : t.siteEnabled)), [n, t])
                }
            }

            function li() {
                const n = (0, h.zy)().pathname === T.GJ[T.pS.REGISTER].path,
                    t = (0, s.GV)(o.dc),
                    {
                        showLoginButton: i,
                        showRegisterButton: l
                    } = si(),
                    {
                        showAsideMenu: a,
                        toggleAsideMenu: r
                    } = yt({
                        isLoggedIn: t
                    });
                return (0, D.jsxs)(d.A, {
                    "data-component-id": "v3-navbar",
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: 1,
                        maxWidth: {
                            xl: 1600,
                            lg: 1300,
                            md: 990,
                            xs: 1
                        },
                        height: (0, I.ju)(83.79),
                        mx: "auto"
                    },
                    children: [(0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            gap: (0, I.ju)(35),
                            zIndex: 1
                        },
                        children: [(0, D.jsx)(mn.A, {
                            "aria-label": "menu",
                            color: "inherit",
                            edge: "start",
                            onClick: r,
                            size: "large",
                            sx: {
                                color: "black",
                                height: 58,
                                top: 0,
                                borderRadius: 0,
                                ml: (0, I.ju)(10)
                            },
                            children: (0, D.jsx)(ft.A, {})
                        }), (0, D.jsx)(ii, {
                            isRegisterPage: n,
                            showLoginItem: i,
                            isLoggedIn: t,
                            isOpen: a,
                            onClose: r
                        })]
                    }), (0, D.jsx)(d.A, {
                        sx: {
                            position: "absolute",
                            width: "100vw",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: (0, D.jsx)(ti, {
                            isLoggedIn: t,
                            sx: {
                                left: "-5px",
                                width: (0, I.ju)(35.79)
                            }
                        })
                    }), t ? (0, D.jsx)(d.A, {
                        sx: {
                            display: "flex",
                            marginX: (0, I.ju)(20),
                            zIndex: 1
                        }
                    }) : (0, D.jsx)(d.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            marginX: (0, I.ju)(20),
                            zIndex: 1
                        },
                        children: (0, D.jsx)(ni, {
                            isRegisterPage: n,
                            showLoginItem: i,
                            showRegisterItem: l
                        })
                    })]
                })
            }

            function oi() {
                const n = (0, R.A)(),
                    {
                        isOpened: t,
                        onToggle: i,
                        popupAnchor: s
                    } = En(),
                    {
                        notifications: l,
                        onRemove: o
                    } = (0, ln.E)();
                return (0, D.jsxs)(d.A, {
                    children: [(0, D.jsx)(vn.A, {
                        "aria-describedby": "notifications-popup",
                        "data-test-id": "notifications-menu-item",
                        disableElevation: !0,
                        onClick: i,
                        ref: s,
                        sx: n.mixins.v3RoutingLinkStyles,
                        children: (0, D.jsx)(Ct.A, {
                            component: "img",
                            sx: {
                                width: (0, I.ju)(17.8),
                                height: (0, I.ju)(20.25)
                            },
                            image: 0 === l.length ? "images/notification.svg" : "images/notification1.svg"
                        })
                    }), t && (0, D.jsx)(On, {
                        anchor: s.current,
                        notifications: l,
                        onClose: i,
                        onRemove: o
                    })]
                })
            }

            function ai({
                isLoggedIn: n,
                isAUSite: t = !1
            }) {
                var i, o;
                const r = (0, R.A)(),
                    {
                        t: c
                    } = (0, f.Bd)(),
                    {
                        logout: u
                    } = (0, x.uM)(),
                    h = (0, p.useRef)(null),
                    [g, S] = (0, p.useState)(!1),
                    [j, A] = (0, p.useState)(""),
                    [v, b] = (0, p.useState)(""),
                    {
                        isRouteAccessibleByCurrentSubaccount: E,
                        selectDefaultSubaccount: C
                    } = (0, x.aN)(),
                    O = (0, s.GV)(l.$u),
                    k = (0, s.GV)(l.nX),
                    G = (0, s.GV)(s.AP),
                    w = (0, s.GV)(s.yY),
                    N = (0, s.GV)(l.T0),
                    M = (0, s.GV)(l.p6),
                    {
                        changeEnvironment: P,
                        environment: U,
                        idDropdown: B,
                        isOpened: V,
                        onCloseMenu: H,
                        onOpenMenu: J
                    } = Yn(),
                    {
                        externalLinkIcons: z,
                        isBlockChainExplorerDisplayed: F,
                        userToken: Y,
                        isUserGroupModalOpen: W,
                        onToggleUserGroupModal: $
                    } = Qn({
                        navbarConfig: G,
                        isLoggedIn: n
                    }),
                    {
                        newsItems: q
                    } = it({
                        isRouteAvailable: w,
                        isRouteAccessibleByCurrentSubaccount: E
                    }),
                    {
                        settingsItems: K
                    } = ot({
                        isRouteAvailable: w,
                        isRouteAccessibleByCurrentSubaccount: E
                    }),
                    X = T.GJ[T.pS.ADMIN].path,
                    Z = (null == w ? void 0 : w[T.pS.ASSET_ADDRESS]) && E(T.pS.ASSET_ADDRESS),
                    Q = N && y.HR.isSubaccountDefault(N),
                    ee = (0, Ot.z)();
                (0, p.useEffect)((() => {
                    var t;
                    const i = null == O ? void 0 : O.verificationState;
                    !n || i !== I.YC.KYC_VERIFIED && i !== I.YC.CRYPTO_VERIFIED && i !== I.YC.VERIFIED || Wn.iR.getPiStatus().then((n => {
                        var t, i;
                        n && 200 === n.code && (S("reject" === (null == n || null == (t = n.data) ? void 0 : t.piStatus)), "reject" === n.data.piStatus && A((null == n || null == (i = n.data) ? void 0 : i.lastUpdated) || ""))
                    })), null == (t = window) || t.addEventListener("upgradePiRejectTip", (n => {
                        1 === (null == n ? void 0 : n.detail.data.hasReview) && b(localStorage.getItem(I.MA) || "")
                    })), b(localStorage.getItem(I.MA) || "")
                }), [n]);
                const ne = t ? {
                    color: "#fff",
                    backgroundColor: "newDarkColorSet.background",
                    fontFamily: "Inter",
                    "&:hover": {
                        color: "#fff",
                        backgroundColor: "newDarkColorSet.background"
                    }
                } : {};
                return (0, D.jsxs)(d.A, {
                    children: [(0, D.jsxs)(vn.A, {
                        "data-test-id": "button-profile",
                        sx: Object.assign({}, r.mixins.v3RoutingLinkStyles, {
                            display: "flex",
                            alignItems: "center",
                            padding: `${(0,I.ju)(8)} ${(0,I.ju)(16)}`,
                            gap: (0, I.ju)(8),
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: (0, I.ju)(100),
                            position: "relative"
                        }),
                        "aria-describedby": B,
                        disableElevation: !0,
                        onClick: () => {
                            J()
                        },
                        ref: h,
                        children: [(0, D.jsx)(L.A, {
                            variant: m.UM.BODY_3,
                            sx: {
                                color: t ? "#fff" : "darks.40",
                                fontSize: 14
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(null != (i = null == O ? void 0 : O.username) ? i : "")
                            }
                        }), (0, D.jsx)(Ct.A, {
                            component: "img",
                            sx: {
                                width: (0, I.ju)(7.5),
                                height: (0, I.ju)(3.5)
                            },
                            image: "images/arrow-down-white.svg"
                        }), g && (!v || v && v !== j) && (0, D.jsx)(d.A, {
                            sx: {
                                width: (0, I.ju)(8),
                                height: (0, I.ju)(8),
                                backgroundColor: "#E34F4F",
                                borderRadius: (0, I.ju)(50),
                                position: "absolute",
                                top: "6px",
                                right: "25px"
                            }
                        })]
                    }), (0, D.jsxs)(Ln.A, {
                        "data-test-id": "profile",
                        anchorEl: h.current,
                        id: B,
                        open: V,
                        onClose: H,
                        elevation: 0,
                        anchorOrigin: {
                            vertical: "bottom",
                            horizontal: "right"
                        },
                        transformOrigin: {
                            vertical: "top",
                            horizontal: "right"
                        },
                        sx: {
                            "& .MuiMenu-list": Object.assign({
                                minWidth: 360,
                                color: "v3primary.30",
                                backgroundColor: "lights.5"
                            }, ne, {
                                borderRadius: 0
                            }),
                            "& .MuiMenu-paper": {
                                borderRadius: "0"
                            }
                        },
                        children: [!(null != N && N.owned) && (null == O ? void 0 : O.username) && (0, D.jsxs)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne, {
                                cursor: "default"
                            }),
                            disableRipple: !0,
                            children: [(0, D.jsx)(wn.A, {
                                sx: r.mixins.v3RouterMenuIconStyles
                            }), (0, D.jsx)(L.A, {
                                variant: m.UM.BODY_3,
                                sx: {
                                    minWidth: 160,
                                    maxWidth: 300,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(O.username)
                                }
                            })]
                        }), N && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne, {
                                cursor: "default",
                                padding: "1rem"
                            }),
                            disableRipple: !0,
                            children: (0, D.jsxs)(d.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    width: "100%",
                                    textTransform: "none",
                                    "&:hover": Object.assign({
                                        backgroundColor: "transparent"
                                    }, ne)
                                },
                                children: [(0, D.jsxs)(d.A, {
                                    sx: {
                                        display: "flex",
                                        gap: (0, I.ju)(8),
                                        alignItems: "center"
                                    },
                                    children: [(0, D.jsx)(wn.A, {
                                        sx: Object.assign({}, r.mixins.v3RouterMenuIconStyles, ne)
                                    }), (0, D.jsxs)(d.A, {
                                        sx: {
                                            display: "flex",
                                            flexDirection: "column"
                                        },
                                        children: [(0, D.jsx)(L.A, {
                                            variant: m.UM.BODY_3,
                                            sx: {
                                                minWidth: 160,
                                                maxWidth: 300,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(N.ownerName)
                                            }
                                        }), (0, D.jsx)(L.A, {
                                            variant: m.UM.BODY_3,
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(c(N.name))
                                            }
                                        })]
                                    })]
                                }), M && (0, D.jsx)(d.A, {
                                    sx: {
                                        marginLeft: 1
                                    },
                                    children: (0, D.jsx)(vn.A, {
                                        variant: "outlined",
                                        sx: Object.assign({
                                            color: "v3primary.30",
                                            borderColor: "lights.20"
                                        }, ne),
                                        onClick: () => {
                                            $(), H()
                                        },
                                        children: (0, D.jsx)(L.A, {
                                            variant: m.UM.BODY_3,
                                            dangerouslySetInnerHTML: {
                                                __html: _.NN.sanitizeHtml(c("v3.navbar.dropDownMenu.subaccount.switchAccount.button"))
                                            }
                                        })
                                    })
                                }), !Q && (0, D.jsx)(mn.A, {
                                    sx: {
                                        ml: 1
                                    },
                                    onClick: () => {
                                        C(), H()
                                    },
                                    children: (0, D.jsx)(Mn.A, {
                                        sx: Object.assign({}, r.mixins.v3RouterMenuIconStyles, {
                                            mr: 0
                                        })
                                    })
                                })]
                            })
                        }), (0, D.jsx)(rt, {
                            onClose: H
                        }), F && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            disableRipple: !0,
                            children: (0, D.jsx)(Be.A, {
                                sx: {
                                    width: 1,
                                    height: 1,
                                    padding: 0,
                                    gap: (0, I.ju)(8),
                                    textDecoration: "none",
                                    textTransform: "none",
                                    "&:hover": {
                                        backgroundColor: "transparent"
                                    }
                                },
                                rel: "noopener noreferrer",
                                href: "http://anxexplorer.com",
                                target: "_blank",
                                children: (0, D.jsxs)(vn.A, {
                                    sx: r.mixins.v3RouterMenuButtonStyles,
                                    children: [(0, D.jsx)(Un.A, {
                                        sx: r.mixins.v3RouterMenuIconStyles
                                    }), (0, D.jsx)(L.A, {
                                        variant: m.UM.BODY_3,
                                        dangerouslySetInnerHTML: {
                                            __html: _.NN.sanitizeHtml(c("v3.navbar.dropDownMenu.blockchainExplorer.label"))
                                        }
                                    })]
                                })
                            })
                        }), Z && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: Le.k2,
                                to: T.GJ[T.pS.ASSET_ADDRESS].path,
                                sx: Object.assign({}, r.mixins.v3RouterMenuButtonStyles, ne),
                                children: [(0, D.jsx)(Hn.A, {
                                    sx: Object.assign({}, r.mixins.v3RouterMenuIconStyles, ne)
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c(T.GJ[T.pS.ASSET_ADDRESS].name))
                                    }
                                })]
                            })
                        }), !ee && (0, D.jsx)(kn.A, {
                            sx: r.mixins.v3RouterMenuItemStyles,
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: Le.k2,
                                to: T.GJ[T.pS.REFERRALS].path,
                                sx: r.mixins.v3RouterMenuButtonStyles,
                                children: [(0, D.jsx)(Ct.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, I.ju)(16),
                                        marginRight: "1rem"
                                    },
                                    image: "images/referral.svg"
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c(T.GJ[T.pS.REFERRALS].name))
                                    }
                                })]
                            })
                        }), k && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: Le.k2,
                                to: X,
                                sx: r.mixins.v3RouterMenuButtonStyles,
                                children: [(0, D.jsx)(Vn.A, {
                                    sx: r.mixins.v3RouterMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c(T.GJ[T.pS.ADMIN].name))
                                    }
                                })]
                            })
                        }), k && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                onClick: P,
                                sx: r.mixins.v3RouterMenuButtonStyles,
                                children: [(0, D.jsx)(Bn.A, {
                                    sx: r.mixins.v3RouterMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c("v3.navbar.dropDownMenu.staging.label"))
                                    }
                                })]
                            })
                        }), null == G || null == (o = G.externalLinks) ? void 0 : o.map(((n, t) => n.need_show_in_header_menu && (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: "a",
                                href: "https://" + n.url + (n.need_auth_token ? "?token=" + Y : ""),
                                target: "_new",
                                sx: r.mixins.v3RouterMenuButtonStyles,
                                children: [z(t, r.mixins.v3RouterMenuIconStyles), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(n.name)
                                    }
                                })]
                            })
                        }, n.name))), (0, D.jsx)(Gn.A, {
                            sx: {
                                mx: .5,
                                marginRight: 3,
                                marginLeft: 3,
                                backgroundColor: t ? "#fff" : r.palette.headerBackground.light,
                                "&.MuiDivider-fullWidth": {
                                    my: .3
                                }
                            }
                        }), q.map((({
                            textI18n: n,
                            navigateTo: t,
                            startIcon: i
                        }) => (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: Le.k2,
                                to: t,
                                sx: r.mixins.v3RouterMenuButtonStyles,
                                children: [(0, D.jsx)(i, {
                                    sx: r.mixins.v3RouterMenuIconStyles
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c(n))
                                    }
                                })]
                            })
                        }, n))), (0, D.jsx)(Gn.A, {
                            sx: {
                                mx: .5,
                                marginRight: 3,
                                marginLeft: 3,
                                backgroundColor: t ? "#fff" : r.palette.headerBackground.light,
                                "&.MuiDivider-fullWidth": {
                                    my: .3
                                }
                            }
                        }), K.map((n => (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: () => {
                                H()
                            },
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                component: Le.k2,
                                to: n.navigateTo,
                                sx: Object.assign({}, r.mixins.v3RouterMenuButtonStyles, ne, {
                                    position: "relative"
                                }),
                                children: [(0, D.jsx)(n.startIcon, {
                                    sx: Object.assign({}, r.mixins.v3RouterMenuIconStyles, ne)
                                }), "/preferences" === n.navigateTo && g && (!v || v && v !== j) && (0, D.jsx)(d.A, {
                                    sx: Object.assign({
                                        width: (0, I.ju)(8),
                                        height: (0, I.ju)(8),
                                        backgroundColor: "#E34F4F",
                                        borderRadius: (0, I.ju)(50),
                                        position: "absolute",
                                        top: "10px",
                                        left: "34px"
                                    }, ne)
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c(n.textI18n))
                                    }
                                })]
                            })
                        }, n.textI18n))), (0, D.jsx)(a.tU, {
                            menuStyles: Object.assign({
                                justifyContent: "flex-start",
                                paddingY: (0, I.ju)(12),
                                paddingX: (0, I.ju)(16),
                                textTransform: "none"
                            }, r.typography[m.UM.BODY_3], ne),
                            typographyVariant: m.UM.BODY_3,
                            showLangIcon: !0,
                            showLangText: !0,
                            isUserDropDown: !0,
                            withPostAction: !0
                        }), (0, D.jsx)(kn.A, {
                            sx: Object.assign({}, r.mixins.v3RouterMenuItemStyles, ne),
                            onClick: H,
                            disableRipple: !0,
                            children: (0, D.jsxs)(vn.A, {
                                sx: Object.assign({}, r.mixins.v3RouterMenuButtonStyles, ne),
                                onClick: u,
                                children: [(0, D.jsx)(Pn.A, {
                                    sx: Object.assign({}, r.mixins.v3RouterMenuIconStyles, ne)
                                }), (0, D.jsx)(L.A, {
                                    variant: m.UM.BODY_3,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(c("v3.navbar.dropDownMenu.logout.label"))
                                    }
                                })]
                            })
                        })]
                    }), (0, D.jsx)(a.Do, {
                        isOpen: W,
                        onClose: $
                    })]
                })
            }

            function ri() {
                const n = (0, R.A)(),
                    {
                        t
                    } = (0, f.Bd)();
                return (0, D.jsx)(d.A, {
                    children: (0, D.jsx)(vn.A, {
                        "data-test-id": "button-refer",
                        component: Le.k2,
                        to: T.GJ[T.pS.REFERRALS].path,
                        sx: Object.assign({}, n.mixins.v3RoutingLinkStyles, {
                            display: "flex",
                            alignItems: "center",
                            padding: `${(0,I.ju)(8)} ${(0,I.ju)(16)}`,
                            gap: (0, I.ju)(8),
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: (0, I.ju)(100),
                            backgroundColor: "positives.10",
                            marginRight: (0, I.ju)(36)
                        }),
                        disableElevation: !0,
                        children: (0, D.jsx)(L.A, {
                            variant: m.UM.BODY_3_BOLD,
                            sx: {
                                color: "darks.40",
                                fontSize: 14
                            },
                            dangerouslySetInnerHTML: {
                                __html: _.NN.sanitizeHtml(t("referral.program.referNow.text"))
                            }
                        })
                    })
                })
            }

            function di({
                isRouteAvailable: n,
                isRouteAccessibleByCurrentSubaccount: t,
                isMobileNavbar: i
            }) {
                const l = (0, s.GV)(E.mj) === j.Ob._OSLLC_COM;
                return {
                    pagesLinksConfig: (0, p.useMemo)((() => [{
                        isDisplayed: (null == n ? void 0 : n[T.pS.PORTFOLIO]) && t(T.pS.PORTFOLIO),
                        textI18n: T.GJ[T.pS.V3_PORTFOLIO].name,
                        navigateTo: l ? "/asset/overview" : T.GJ[T.pS.PORTFOLIO].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.ACTIVITIES]) && t(T.pS.ACTIVITIES),
                        textI18n: T.GJ[T.pS.V3_ACTIVITIES].name,
                        navigateTo: T.GJ[T.pS.ACTIVITIES].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.FUNDS]) && t(T.pS.FUNDS),
                        textI18n: T.GJ[T.pS.FUNDS].name,
                        navigateTo: T.GJ[T.pS.FUNDS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.TRADE]) && t(T.pS.TRADE),
                        textI18n: T.GJ[T.pS.TRADE].name,
                        navigateTo: T.GJ[T.pS.TRADE].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.BUY_SELL]) && t(T.pS.BUY_SELL),
                        textI18n: T.GJ[T.pS.BUY_SELL].name,
                        navigateTo: T.GJ[T.pS.BUY_SELL].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.ASSET_ADDRESS]) && t(T.pS.ASSET_ADDRESS) && i,
                        textI18n: T.GJ[T.pS.ASSET_ADDRESS].name,
                        navigateTo: T.GJ[T.pS.ASSET_ADDRESS].path
                    }, {
                        isDisplayed: (null == n ? void 0 : n[T.pS.WALLET_VERIFICATION]) && t(T.pS.WALLET_VERIFICATION),
                        textI18n: T.GJ[T.pS.WALLET_VERIFICATION].name,
                        navigateTo: T.GJ[T.pS.WALLET_VERIFICATION].path
                    }].filter((n => n.isDisplayed))), [i, t, n])
                }
            }

            function ci() {
                const n = m.BF,
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, s.GV)(o.dc),
                    l = (0, s.GV)(s.yY),
                    {
                        isRouteAccessibleByCurrentSubaccount: r
                    } = (0, x.aN)(),
                    {
                        showLoginButton: c,
                        showRegisterButton: u
                    } = si(),
                    p = (0, U.A)(n.breakpoints.down("md")),
                    {
                        parsedConfig: h
                    } = (0, x.Qp)(),
                    {
                        useRetailDesign: g
                    } = (0, x.h4)(),
                    S = (0, Ot.z)(),
                    {
                        pagesLinksConfig: A
                    } = di({
                        isRouteAvailable: l,
                        isRouteAccessibleByCurrentSubaccount: r
                    });
                return (0, D.jsxs)(d.A, {
                    "data-component-id": "v3-navbar",
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: 1,
                        maxWidth: {
                            xl: 1600,
                            lg: 1300,
                            md: 990,
                            xs: 1
                        },
                        height: (0, I.ju)(83.79),
                        mx: "auto"
                    },
                    children: [(0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            gap: (0, I.ju)(35)
                        },
                        children: [(0, D.jsx)(ti, {
                            isLoggedIn: i,
                            sx: {
                                width: (0, I.ju)(35.79),
                                marginX: p ? (0, I.ju)(20) : 0
                            }
                        }), i && (0, D.jsx)(d.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, I.ju)(35)
                            },
                            children: A.map((({
                                textI18n: i,
                                navigateTo: s
                            }) => s.startsWith("/asset") ? (0, D.jsx)(L.A, {
                                component: "a",
                                href: s,
                                sx: n.mixins.v3RoutingLinkStyles,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t(i))
                                }
                            }, i) : (0, D.jsx)(L.A, {
                                component: Le.k2,
                                to: s,
                                sx: n.mixins.v3RoutingLinkStyles,
                                dangerouslySetInnerHTML: {
                                    __html: _.NN.sanitizeHtml(t(i))
                                }
                            }, i)))
                        })]
                    }), i ? (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            marginX: p ? (0, I.ju)(20) : 0
                        },
                        children: [!S && (0, D.jsx)(ri, {}), !(g && (null == h ? void 0 : h.site.enum) === j.Ob._OSLLC_COM) && (0, D.jsx)(oi, {}), (0, D.jsx)(ai, {
                            isLoggedIn: i
                        })]
                    }) : (0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: (0, I.ju)(30),
                            marginX: p ? (0, I.ju)(20) : 0
                        },
                        children: [!p && (0, D.jsx)(a.tU, {
                            menuStyles: {
                                padding: 0,
                                backgroundColor: "lights.5",
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "lights.5"
                                },
                                "&:active": {
                                    backgroundColor: "lights.5"
                                }
                            },
                            typographyVariant: m.UM.DISPLAY_3,
                            typographyStyles: {
                                color: "v3primary.30",
                                fontSize: (0, I.ju)(14)
                            },
                            showLangText: !0
                        }), (0, D.jsx)(ni, {
                            showLoginItem: c,
                            showRegisterItem: u
                        })]
                    })]
                })
            }

            function ui() {
                const n = (0, h.zy)().pathname === T.GJ[T.pS.REGISTER].path,
                    t = (0, s.GV)(o.dc),
                    {
                        showLoginButton: i,
                        showRegisterButton: l
                    } = si(),
                    {
                        showAsideMenu: a,
                        toggleAsideMenu: r
                    } = yt({
                        isLoggedIn: t
                    });
                return (0, D.jsxs)(d.A, {
                    "data-component-id": "v3-navbar",
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: 1,
                        maxWidth: {
                            xl: 1600,
                            lg: 1300,
                            md: 990,
                            xs: 1
                        },
                        height: "64px",
                        mx: "auto"
                    },
                    children: [(0, D.jsxs)(d.A, {
                        sx: {
                            display: "flex",
                            gap: (0, I.ju)(35),
                            zIndex: 1
                        },
                        children: [(0, D.jsx)(mn.A, {
                            "aria-label": "menu",
                            color: "inherit",
                            edge: "start",
                            onClick: r,
                            size: "large",
                            sx: {
                                color: "#fff",
                                height: 58,
                                top: 0,
                                borderRadius: 0,
                                ml: (0, I.ju)(10)
                            },
                            children: (0, D.jsx)(ft.A, {})
                        }), (0, D.jsx)(ii, {
                            isRegisterPage: n,
                            showLoginItem: i,
                            isLoggedIn: t,
                            isOpen: a,
                            onClose: r
                        })]
                    }), (0, D.jsx)(d.A, {
                        sx: {
                            position: "absolute",
                            width: "100vw",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: (0, D.jsx)(ti, {
                            isLoggedIn: t,
                            sx: {
                                left: "-5px",
                                width: (0, I.ju)(35.79)
                            }
                        })
                    }), t ? (0, D.jsx)(d.A, {
                        sx: {
                            display: "flex",
                            marginX: (0, I.ju)(20),
                            zIndex: 1
                        }
                    }) : (0, D.jsx)(d.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            marginX: (0, I.ju)(20),
                            zIndex: 1
                        },
                        children: (0, D.jsx)(ni, {
                            isRegisterPage: n,
                            showLoginItem: i,
                            showRegisterItem: l
                        })
                    })]
                })
            }

            function pi() {
                const n = m.BF,
                    {
                        t
                    } = (0, f.Bd)(),
                    i = (0, s.GV)(o.dc),
                    l = (0, s.GV)(s.yY),
                    {
                        isRouteAccessibleByCurrentSubaccount: c
                    } = (0, x.aN)(),
                    {
                        showLoginButton: u,
                        showRegisterButton: p
                    } = si(),
                    h = (0, U.A)(n.breakpoints.down("md")),
                    {
                        parsedConfig: g
                    } = (0, x.Qp)(),
                    {
                        useRetailDesign: S
                    } = (0, x.h4)(),
                    A = (0, Ot.z)(),
                    {
                        pagesLinksConfig: y
                    } = di({
                        isRouteAvailable: l,
                        isRouteAccessibleByCurrentSubaccount: c
                    });
                return (0, D.jsx)(r.A, {
                    theme: m.f_,
                    children: (0, D.jsxs)(d.A, {
                        "data-component-id": "v3-navbar",
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            backgroundColor: "newDarkColorSet.background",
                            padding: "15px 36px",
                            boxSizing: "border-box"
                        },
                        children: [(0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                gap: (0, I.ju)(35)
                            },
                            children: [(0, D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: [(0, D.jsx)(ti, {
                                    isLoggedIn: i,
                                    sx: {
                                        width: (0, I.ju)(35.79),
                                        marginX: h ? (0, I.ju)(20) : 0
                                    }
                                }), (0, D.jsx)("img", {
                                    src: "images/au/auFlag.svg",
                                    width: 22,
                                    height: 16,
                                    alt: ""
                                })]
                            }), i && (0, D.jsx)(d.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, I.ju)(35)
                                },
                                children: y.map((({
                                    textI18n: i,
                                    navigateTo: s
                                }) => s.startsWith("/asset") ? (0, D.jsx)(L.A, {
                                    component: "a",
                                    href: s,
                                    sx: n.mixins.v3RoutingLinkStyles,
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(t(i))
                                    }
                                }, i) : (0, D.jsx)(L.A, {
                                    component: Le.k2,
                                    to: s,
                                    sx: Object.assign({
                                        textDecoration: "none",
                                        textTransform: "none"
                                    }, m.f_.typography[m.UM.BODY_1], {
                                        color: "#fff",
                                        fontFamily: "Inter"
                                    }),
                                    dangerouslySetInnerHTML: {
                                        __html: _.NN.sanitizeHtml(t(i))
                                    }
                                }, i)))
                            })]
                        }), i ? (0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                marginX: h ? (0, I.ju)(20) : 0
                            },
                            children: [!A && (0, D.jsx)(ri, {}), !(S && (null == g ? void 0 : g.site.enum) === j.Ob._OSLLC_COM) && (0, D.jsx)(oi, {}), (0, D.jsx)(ai, {
                                isAUSite: !0,
                                isLoggedIn: i
                            })]
                        }) : (0, D.jsxs)(d.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-end",
                                alignItems: "center",
                                gap: (0, I.ju)(18),
                                marginX: h ? (0, I.ju)(20) : 0
                            },
                            children: [(0, D.jsx)(ni, {
                                showLoginItem: u,
                                showRegisterItem: p
                            }), (0, D.jsx)("div", {
                                style: {
                                    background: "#fff",
                                    width: "1px",
                                    height: "20px"
                                }
                            }), !h && (0, D.jsx)(a.tU, {
                                menuStyles: {
                                    padding: 0,
                                    backgroundColor: "newDarkColorSet.background",
                                    textTransform: "none"
                                },
                                typographyVariant: m.UM.DISPLAY_3,
                                typographyStyles: {
                                    color: "v3primary.30",
                                    fontSize: (0, I.ju)(14)
                                },
                                showLangText: !0
                            })]
                        })]
                    })
                })
            }
            const hi = ["/register/verifyRegistration", "/register/resetPassword", "/portfolio", "/activity"];

            function xi({
                isLoggedIn: n
            }) {
                var t, i, C;
                const {
                    i18n: O
                } = (0, f.Bd)(), R = (0, s.GV)(s.DL), L = (0, s.GV)(l.T0), k = (0, h.Zp)(), G = (0, h.zy)(), {
                    setEnableV3Design: w,
                    shouldUseV3PreloginFlowDesign: N,
                    shouldUseV3PortfolioPageDesign: M,
                    shouldUseV3ActivitiesPageDesign: P,
                    useRetailDesign: B,
                    configLoadedV3: V
                } = (0, x.h4)(), {
                    pathname: H
                } = G, J = !!hi.find((n => G.pathname.startsWith(n))), z = "/" === G.pathname, F = (0, s.GV)(o.k0), Y = (0, s.GV)(l.$u), W = null == Y ? void 0 : Y.verificationState, {
                    enabledLanguages: $,
                    headerHeight: q,
                    isHeaderHidden: K,
                    isMobileView: X,
                    loadingStatus: Z,
                    parsedConfig: Q,
                    showFooter: ee,
                    showQuickLinks: ne,
                    themeConfig: te,
                    configLoaded: ie,
                    isMicroHidden: se
                } = function({
                    currentSubaccount: n,
                    isLoggedIn: t
                }) {
                    var i, a;
                    const r = (0, s.jL)(),
                        d = (0, h.zy)(),
                        c = (0, h.Zp)(),
                        {
                            loadConfig: u,
                            parsedConfig: g
                        } = (0, x.Qp)(),
                        {
                            i18n: m,
                            t: S
                        } = (0, f.Bd)(),
                        {
                            resolvedLanguage: A
                        } = m,
                        {
                            selectSubaccount: v
                        } = (0, x.aN)(),
                        _ = (0, s.GV)(l.U$),
                        C = (0, s.GV)(l.$u),
                        {
                            useRetailDesign: O,
                            isRetailEnabled: R
                        } = (0, x.h4)(),
                        [L, k] = (0, p.useState)(!1),
                        G = (0, s.GV)(E.mj) === j.Ob._OSLLC_COM;
                    (0, fe.C)({
                        config: g
                    }), (0, x.st)();
                    const D = (0, p.useMemo)((() => (0, I.rc)({
                        parsedConfig: g,
                        t: S
                    })), [g, S]);
                    (0, p.useEffect)((() => {
                        const n = b.A.get("locale");
                        n ? n !== m.resolvedLanguage && D.find((t => t.value === n)) && m.changeLanguage(n).then((() => {
                            localStorage.setItem("language_key", n)
                        })) : (0, y.ZQ)(m.resolvedLanguage)
                    }), [m, D]), (0, p.useEffect)((() => {
                        r((0, Ie.Uw)()), t && r((0, l.u1)())
                    }), [t, r]), Oe({
                        isLoggedIn: t
                    });
                    const w = (0, p.useCallback)((async () => {
                            g || await u()
                        }), [g, u]),
                        N = (0, p.useCallback)((async () => {
                            await r((0, l.Ir)())
                        }), [r]),
                        M = (0, p.useCallback)((async () => {
                            var n, t;
                            await Promise.all([r((0, l.ox)()), r((0, l.tP)()), r((0, l.KH)())]), null != g && null != (n = g.features) && null != (n = n.enforcement) && n.twofa && await r((0, o.PO)()), null != g && null != (t = g.features.settings) && null != (t = t.site) && t.trp && await r((0, l.Ld)())
                        }), [r, null == g || null == (i = g.features) || null == (i = i.enforcement) ? void 0 : i.twofa, null == g || null == (a = g.features.settings) || null == (a = a.site) ? void 0 : a.trp]),
                        P = (0, p.useCallback)((i => {
                            var l, a, d, c, u, p, h, x, g, m, S, f, y, v, b, _, L, D, w, N, M, P, U;
                            const B = {
                                    isFooterDisplayed: !(null == i || !i.features.footer),
                                    isAboutUsPageDisplayed: (null == i ? void 0 : i.features.footer.aboutUs) && !(null == i || !i.pages.about_us),
                                    isSecurityPageDisplayed: (null == i ? void 0 : i.features.footer.security) && !(null == i || !i.pages.security),
                                    isFeesPageDisplayed: null != i && i.features.footer.feesHideForUnregistered ? (null == i ? void 0 : i.features.footer.fees) && t : null == i ? void 0 : i.features.footer.fees,
                                    isFAQPageDisplayed: (null == i ? void 0 : i.features.footer.faq) && !(null == i || !i.pages.faq),
                                    isApiRefEnabled: (null == i ? void 0 : i.features.api.enabled) && (null == i ? void 0 : i.features.api.reference.enabled),
                                    isTermsOfUsePageDisplayed: (null == i ? void 0 : i.features.footer.termsOfUse) && !(null == i || !i.pages.terms_of_use),
                                    isKycPageDisplayed: (null == i ? void 0 : i.features.footer.termsOfUse) && !(null == i || !i.pages.kyc),
                                    isDisclaimerPageDisplayed: (null == i ? void 0 : i.features.footer.termsOfUse) && !(null == i || !i.pages.disclaimer),
                                    isPrivacyPageDisplayed: (null == i ? void 0 : i.features.footer.privacyPolicy) && !!i.pages.privacy,
                                    isContactUsPageDisplayed: (null == i ? void 0 : i.features.footer.contacts) && !!i.pages.contact,
                                    isFeesTableHideUnverified: !(null == i || null == (l = i.features.fees.table) || !l.hideUnverified),
                                    siteType: i.site.enum,
                                    isProductDisclosurePageDisplayed: (null == i ? void 0 : i.features.footer.productDisclosure) && !(null == i || !i.pages.product_disclosure)
                                },
                                V = {
                                    externalLinks: null != (a = null == i || null == (d = i.external_link) || null == (d = d[A]) ? void 0 : d.slice(0, 4)) ? a : null,
                                    isBlockChainExplorerDisplayed: null == i ? void 0 : i.features.blockChainExplorer,
                                    logoSrc: null == i || null == (c = i.images) ? void 0 : c.sitelogo,
                                    registrationEnabled: null == (u = null == i ? void 0 : i.features.registration.enabled) || u,
                                    siteEnabled: null == i ? void 0 : i.features.site.enabled,
                                    travelRule: null != (p = null == i || null == (h = i.features.settings) || null == (h = h.site) ? void 0 : h.trp) && p
                                },
                                H = !(null == C || !C.withdrawalCryptoRestricted) || !(null == n || !n.withdrawalCryptoRestricted) || !(null == n || null == (x = n.ownerProfile) || !x.withdrawalCryptoRestricted),
                                J = "VERIFIED" === (null == C ? void 0 : C.verificationState) || "VERIFIED" === (null == n || null == (g = n.ownerProfile) ? void 0 : g.verificationState),
                                z = (null == i || null == (m = i.features) || null == (m = m.verify) ? void 0 : m.enabled) && (null == i || null == (S = i.features) || null == (S = S.settings) || null == (S = S.verify) ? void 0 : S.enabled),
                                F = {
                                    [T.pS.PORTFOLIO]: null == i ? void 0 : i.features.portfolio.enabled,
                                    [T.pS.ACTIVITIES]: null == i ? void 0 : i.features.activity.enabled,
                                    [T.pS.FUNDS]: !(O && R) && (null == i ? void 0 : i.features.funds.enabled),
                                    [T.pS.TRADE]: (null == i ? void 0 : i.features.trade.enabled) && !(null != C && C.isCustodyOnly),
                                    [T.pS.BUY_SELL]: (null == i ? void 0 : i.features.simpleTrade.enabled) && !(null != C && C.isCustodyOnly),
                                    [T.pS.ASSET_ADDRESS]: null == i ? void 0 : i.features.contacts,
                                    [T.pS.ANNOUNCEMENTS]: null == i ? void 0 : i.features.announcements,
                                    [T.pS.STORIES_ANNOUNCEMENTS]: null == i ? void 0 : i.features.announcements,
                                    [T.pS.STORIES_MARKET]: null == i ? void 0 : i.features.marketInsight,
                                    [T.pS.STORIES_PRESS]: null == i ? void 0 : i.features.newsStories,
                                    [T.pS.REPORTS]: null == i || null == (f = i.features.reports) ? void 0 : f.enabled,
                                    [T.pS.SETTINGS]: null == i || null == (y = i.features.settings) ? void 0 : y.enabled,
                                    [T.pS.WALLET_VERIFICATION]: ((null == C ? void 0 : C.betaFeatures) && (null == C ? void 0 : C.betaFeatureList.includes("TRP_UI")) || (null == i || null == (v = i.features.settings) || null == (v = v.site) ? void 0 : v.trp)) && !(null != C && C.isCustodyOnly) && !H && J,
                                    [T.pS.MY_ACCOUNT]: z,
                                    [T.pS.ADDITIONAL_DOCUMENTS]: z && (null == C ? void 0 : C.verifyAccountType) && !(null != C && C.verifyRequestState),
                                    [T.pS.SUITABILITY]: z && (null == C ? void 0 : C.verificationState) === I.YC.VERIFIED && !["INTERNAL", "INSTITUTIONAL_PI", "QUALIFIED_CORPORATE_PI"].includes(null == C ? void 0 : C.suitabilityClassification)
                                };
                            var Y, W;
                            r((0, s.bU)(F)), r((0, E.N)(null != (b = null == (_ = i.site) || null == (_ = _.user) ? void 0 : _.initialUrl) ? b : G ? "/asset/overview" : T.GJ[T.pS.PORTFOLIO].path)), r((0, E.jh)(T.GJ[T.pS.HOME].path)), r((0, E.$N)(null != (L = null == i ? void 0 : i.site.brand) ? L : j.sV.OSL)), r((0, E.tQ)(null == i ? void 0 : i.site.enum)), r((0, E.YU)(null != (D = null == i || null == (w = i.features.settings) || null == (w = w.site) ? void 0 : w.trp) && D)), r((0, E.a9)(null != (N = null == i || null == (M = i.i18n[A]) ? void 0 : M["email.supportEmail"]) ? N : "")), r((0, s.yh)(B)), r((0, s.x3)(V)), null != i && null != (P = i.site) && P.socialMedia && r((0, s.Fu)(null == i || null == (Y = i.site) ? void 0 : Y.socialMedia)), null != i && i.pages && r((0, s.rz)(i.pages)), null != i && null != (U = i.site.captcha) && U.key && r((0, o.Ye)(null == i || null == (W = i.site.captcha) ? void 0 : W.key)), r((0, o.JX)(null == i ? void 0 : i.features.enforcement.twofa.enabled)), r((0, o.AG)(!(null != i && i.features.enforcement.twofa.showDisableButton))), r((0, E.LY)(null == i ? void 0 : i.images["registration-page-bg"])), r((0, Ae.mN)(null == i ? void 0 : i.features.portfolio.enabled)), r((0, je.vG)(null == i ? void 0 : i.features.activity.enabled)), k(!0)
                        }), [r, t, A, C, n, O, k, R]),
                        {
                            loadingStatus: B,
                            themeConfig: V
                        } = (0, x.bP)({
                            loadComponentConfig: P,
                            loadComponentInfo: w,
                            loadComponentAuthInfo: N,
                            loadComponentCacheAuthInfo: M,
                            parsedConfig: g
                        }),
                        H = (0, U.A)(V.breakpoints.down("md")),
                        J = (0, p.useMemo)((() => H && !t && [T.GJ[T.pS.SIGN_IN].path, T.GJ[T.pS.REGISTER].path, T.GJ[T.pS.FORGOT_PASSWORD].path].includes(d.pathname)), [H, t, d]),
                        z = (0, p.useMemo)((() => {
                            const n = b.A.get("invitationCode");
                            return !(T.GJ[T.pS.REGISTER].path !== d.pathname || !n) || [T.GJ[T.pS.INVITATION_REGISTER_ACTIVITIES].path, T.GJ[T.pS.INVITATION_REGISTER_SUCCESS].path].includes(d.pathname)
                        }), [d]),
                        F = (0, p.useMemo)((() => {
                            var n;
                            return J ? 0 : !H && null != g && null != (n = g.features) && null != (n = n.ticker) && n.enabled ? 108 : 58
                        }), [J, H, g]),
                        Y = (0, p.useMemo)((() => !([T.GJ[T.pS.HOME].path, T.GJ[T.pS.SIGN_IN].path, T.GJ[T.pS.REGISTER].path, T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path, T.GJ[T.pS.STORIES_PRESS].path, T.GJ[T.pS.STORIES_MARKET].path].includes(d.pathname) || d.pathname.includes(T.GJ[T.pS.REGISTER_VERIFY_REGISTRATION].path) || d.pathname.includes(T.GJ[T.pS.REGISTER_RESET_PASSWORD].path) || d.pathname.includes(T.GJ[T.pS.FORGOT_PASSWORD].path))), [d]),
                        W = (0, p.useMemo)((() => !H || d.pathname === T.GJ[T.pS.HOME].path || !H && (d.pathname === T.GJ[T.pS.STORIES_ANNOUNCEMENTS].path || d.pathname === T.GJ[T.pS.STORIES_PRESS].path || d.pathname === T.GJ[T.pS.STORIES_MARKET].path)), [H, d]);
                    return (0, p.useEffect)((() => {
                        const t = (0, T.Hp)(d.pathname);
                        n && t && !y.HR.isRouteAccessibleBySubaccount(n, t) && c(T.GJ[T.pS.PORTFOLIO].path)
                    }), [n, d.pathname, c]), (0, p.useEffect)((() => {
                        if (t && _ && !n) {
                            const n = localStorage.getItem(I.jp),
                                t = n && JSON.parse(n);
                            let i;
                            if (t && (i = _.find((n => n.uuid === t.uuid))), i) v(i);
                            else {
                                const n = y.HR.resolveDefaultSubaccount(_);
                                v(n)
                            }
                        }
                    }), [_, n, r, t, v]), {
                        enabledLanguages: D,
                        headerHeight: F,
                        isHeaderHidden: J,
                        isMobileView: H,
                        loadingStatus: B,
                        parsedConfig: g,
                        showFooter: W,
                        showQuickLinks: Y,
                        themeConfig: V,
                        configLoaded: L,
                        isMicroHidden: z
                    }
                }({
                    isLoggedIn: n,
                    currentSubaccount: L
                }), le = null != (t = (null == Q ? void 0 : Q.site.enum) && [j.Ob._OSLLC_COM, j.Ob._OSLSG_COM, j.Ob._OSLAU_COM].includes(Q.site.enum)) && t, oe = (null == Q ? void 0 : Q.site.enum) === j.Ob._OSLLC_COM, ae = (null == Q ? void 0 : Q.site.enum) === j.Ob._OSLAU_COM, re = null == Q || null == (i = Q.features) || null == (i = i.site) || null == (i = i.cta) ? void 0 : i.kyc;
                (0, p.useEffect)((() => {
                    const n = new URLSearchParams(G.search),
                        t = n.get("enableV3Design"),
                        i = n.get("enableBetaDesign");
                    if (t || i) {
                        w("true" === t || "true" === i)
                    }
                    const s = n.get("locale");
                    s && s !== O.resolvedLanguage && $.find((n => n.value === s)) && O.changeLanguage(s).then((() => {
                        localStorage.setItem("language_key", s), (0, y.ZQ)(s)
                    }))
                }), [w, J, N, k, G, O, $]);
                const de = le ? m.BF : te,
                    ce = (0, p.useMemo)((() => {
                        const t = window.location.hostname.endsWith("osltest.com"),
                            i = window.location.hostname.endsWith("osl.com"),
                            s = window.location.hostname.endsWith("oslgroup.net"),
                            l = new URLSearchParams(G.search).get("locale"),
                            o = l ? {
                                en_US: "hk-en",
                                zh_CN: "hk-Hans",
                                zh_HK: "hk"
                            } [l] : "hk";
                        let a = "https://www.osl.com";
                        t && (a = "https://www.osltest.com"), s && (a = "https://www.oslgroup.net"), i && (a = "https://www.osl.com"), "pre-trade-hk.osl.com" === window.location.hostname && (a = "https://pre.osl.com");
                        const r = `${a}/${o}/landPg`;
                        return n ? `${r}?authToken=${localStorage.getItem("authToken")}` : r
                    }), [n]),
                    {
                        isH5Fixed: ue
                    } = (0, x.Z3)(),
                    pe = b.A.get("invitationCode");
                return (0, p.useEffect)((() => {
                    const n = b.A.get(_.oX);
                    if (n) {
                        const t = new URLSearchParams(window.location.search);
                        if (t.get(_.oX)) return;
                        t.set(_.oX, n), window.history.replaceState({}, "", `${H}?${t.toString()}`)
                    }
                }), [H]), (0, D.jsx)(a.qH, {
                    loadingStatus: ie && V ? Z : I.ON.IN_PROGRESS,
                    children: (0, D.jsxs)(r.A, {
                        theme: de,
                        children: [(0, D.jsxs)(d.A, {
                            sx: {
                                backgroundColor: N || B ? "lights.5" : "background.default",
                                display: "flex",
                                flexDirection: "column",
                                fontFamily: te.typography.fontFamily,
                                justifyContent: "space-between",
                                minHeight: "100vh"
                            },
                            children: [(0, D.jsx)(v.jd, {
                                condition: !le && !K,
                                children: (0, D.jsx)(c.A, {
                                    sx: {
                                        backgroundColor: te.palette.headerBackground.main,
                                        display: "flex",
                                        justifyContent: "center",
                                        minHeight: q,
                                        width: 1,
                                        boxShadow: "none"
                                    },
                                    position: "relative",
                                    "data-test-id": "application-header",
                                    children: (0, D.jsxs)(v.If, {
                                        condition: X,
                                        children: [(0, D.jsxs)(v.al, {
                                            children: [(0, D.jsx)(Vt, {}), (0, D.jsx)(yn, {})]
                                        }), (0, D.jsxs)(v._I, {
                                            children: [(0, D.jsx)(jt, {}), (0, D.jsx)(yn, {}), (null == Q || null == (C = Q.features) || null == (C = C.ticker) ? void 0 : C.enabled) && (0, D.jsx)(Jt, {})]
                                        })]
                                    })
                                })
                            }), (0, D.jsx)(v.jd, {
                                condition: le,
                                children: (0, D.jsxs)(v.If, {
                                    condition: oe,
                                    children: [(0, D.jsx)(v.al, {
                                        children: (0, D.jsx)(dn, {})
                                    }), (0, D.jsx)(v._I, {
                                        children: (0, D.jsx)(c.A, {
                                            sx: {
                                                backgroundColor: ae ? "#06111B" : "lights.5",
                                                display: "flex",
                                                justifyContent: "center",
                                                minHeight: 0,
                                                width: 1,
                                                boxShadow: "none"
                                            },
                                            position: "relative",
                                            "data-test-id": "application-header",
                                            children: (0, D.jsxs)(v.If, {
                                                condition: X,
                                                children: [(0, D.jsxs)(v.al, {
                                                    children: [ae ? (0, D.jsx)(ui, {}) : (0, D.jsx)(li, {}), (0, D.jsx)(yn, {
                                                        isAUSite: ae
                                                    })]
                                                }), (0, D.jsxs)(v._I, {
                                                    children: [ae ? (0, D.jsx)(pi, {}) : (0, D.jsx)(ci, {}), (0, D.jsx)(yn, {
                                                        isAUSite: ae
                                                    })]
                                                })]
                                            })
                                        })
                                    })]
                                })
                            }), (0, D.jsx)(d.A, {
                                className: "main-container-web-ui",
                                sx: Object.assign({
                                    flexGrow: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    minHeight: ae ? 0 : "calc(100vh - 260px)"
                                }, ae && z ? {
                                    backgroundColor: "#06111B"
                                } : {}),
                                children: (0, D.jsx)(Se, {
                                    shouldUseV3PreloginFlowDesign: N,
                                    shouldUseV3PortfolioPageDesign: M,
                                    shouldUseV3ActivitiesPageDesign: P,
                                    useRetailDesign: B,
                                    isOSL: le
                                })
                            }), (0, D.jsx)(v.jd, {
                                condition: (z || !le) && (null == R ? void 0 : R.isFooterDisplayed),
                                children: (0, D.jsxs)(v.If, {
                                    condition: ne,
                                    children: [(0, D.jsx)(v.al, {
                                        children: (0, D.jsx)(u.A, {
                                            maxWidth: "xl",
                                            sx: Object.assign({
                                                [te.breakpoints.down("md")]: {
                                                    display: "none"
                                                }
                                            }, te.mixins.responsiveWidth, {
                                                "&.MuiContainer-root": {
                                                    px: .5
                                                }
                                            }),
                                            children: (0, D.jsx)(gn, {})
                                        })
                                    }), (0, D.jsx)(v._I, {
                                        children: (0, D.jsx)(v.jd, {
                                            condition: ee,
                                            children: (0, D.jsxs)(v.If, {
                                                condition: oe,
                                                children: [(0, D.jsx)(v.al, {
                                                    children: !se && (0, D.jsx)(hn, {})
                                                }), (0, D.jsx)(v._I, {
                                                    children: ae ? (0, D.jsx)($e, {}) : (0, D.jsx)(We, {})
                                                })]
                                            })
                                        })
                                    })]
                                })
                            }), (0, D.jsx)(v.jd, {
                                condition: !z && le,
                                children: (0, D.jsxs)(v.If, {
                                    condition: oe,
                                    children: [(0, D.jsxs)(v.al, {
                                        children: [!se && (0, D.jsx)(hn, {}), " "]
                                    }), (0, D.jsx)(v._I, {
                                        children: (0, D.jsx)(r.A, {
                                            theme: m.BF,
                                            children: (0, D.jsx)(d.A, {
                                                sx: {
                                                    width: "100%",
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    backgroundColor: "lights.5"
                                                },
                                                children: (0, D.jsx)(Me, {})
                                            })
                                        })
                                    })]
                                })
                            })]
                        }), (0, D.jsx)(r.A, {
                            theme: te,
                            children: (0, D.jsx)(A.h3, {})
                        }), (0, D.jsx)(A.O0, {}), "UNVERIFIED" === W && re && (!oe || (null == Y ? void 0 : Y.verifyAccountType) === I.DS.COMPANY) && (0, D.jsx)(g.PortfolioVerifyModal, {}), "VERIFIED" === W && !F && (0, D.jsx)($t, {}), (0, D.jsx)(Kt, {}), (0, D.jsx)(A.AA, {}), (0, D.jsx)(r.A, {
                            theme: m.f_,
                            children: oe && (!ue || !pe) && (0, D.jsx)(A.Q8, {})
                        }), (0, D.jsx)(S.l$, {}), (0, D.jsx)("iframe", {
                            style: {
                                display: "none"
                            },
                            src: ce,
                            id: "osl-iframe",
                            title: "osl-hom"
                        })]
                    })
                })
            }
        }
    }
]);
//# sourceMappingURL=135.f898c44042c56544.js.map