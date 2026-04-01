try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "998b20e5-b8f2-4700-9e5a-8fc9ed08ffc1", t._sentryDebugIdIdentifier = "sentry-dbid-998b20e5-b8f2-4700-9e5a-8fc9ed08ffc1")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [660], {
        64660: (t, n, i) => {
            i.r(n), i.d(n, {
                PortfolioVerifyModal: () => vn,
                default: () => mn,
                useVerifyModal: () => fn
            });
            var a = i(79862),
                l = i(76338),
                o = i(45215),
                s = i(31065),
                r = i(72281),
                d = i(15909),
                c = i(9524),
                u = i(99024),
                m = i(41845),
                x = i(6458),
                h = i(93099),
                p = i(83611),
                b = i(95637),
                g = i(77875),
                y = i(59697),
                f = i(7552),
                v = i(53731),
                A = i(89598),
                j = i(55245);

            function S(t, n, i, a, l) {
                var s, d, c, u, m, x, h;
                const p = (0, o.jL)(),
                    b = (0, o.GV)(r.ad),
                    [g, y] = (0, f.useState)({
                        fiatPercent: 0,
                        fiatCash: 0,
                        cryptoCash: 0,
                        cryptoPercent: 0
                    }),
                    S = null != l ? l : A.$X.HKD,
                    C = null == n || null == (s = n.currencies) ? void 0 : s[null != S ? S : -1],
                    T = null != (d = null == C ? void 0 : C.decimals) ? d : 1,
                    L = null != (c = null == C ? void 0 : C.symbol) ? c : "",
                    w = null != (u = null == g ? void 0 : g.fiatCash) ? u : 0,
                    I = null != (m = null == g ? void 0 : g.fiatPercent) ? m : 0,
                    _ = null != (x = null == g ? void 0 : g.cryptoCash) ? x : 0,
                    E = null != (h = null == g ? void 0 : g.cryptoPercent) ? h : 0;
                (0, f.useEffect)((() => {
                    if (t && a && i && n) {
                        let l = 0,
                            o = 0;
                        v.lv.asyncIterator(t, (t => {
                            const s = i.isCustodyOnly ? Object.fromEntries(Object.entries(t.accounts).filter((([, t]) => !b || b[t.ccy] !== A.ay.FIAT))) : t.accounts,
                                r = Object.keys(s).filter((t => {
                                    var i, a;
                                    return !["RWA", "FUND"].includes(null != (i = null == n || null == (a = n.currencies) || null == (a = a[t]) ? void 0 : a.digitalCcyType) ? i : "")
                                })).reduce(((t, n) => (t[n] = s[n], t)), {}),
                                d = j.e.calculateAccountsDistributionByAssets(r, a, S, n.currencies);
                            l += d.fiatCash, o += d.cryptoCash
                        }), 1, (() => {
                            const t = Number(v.DW.roundNumber(l, T)),
                                n = Number(v.DW.roundNumber(o, T)),
                                i = Number(v.DW.roundNumber(t > 0 ? t / (n + t) * 100 : 0, 1));
                            y({
                                fiatCash: t,
                                cryptoCash: n,
                                fiatPercent: i,
                                cryptoPercent: n > 0 ? 100 - i : 0
                            })
                        }))
                    }
                }), [t, S, n, b, T, p, a, i]);
                return {
                    cryptoCash: (0, f.useMemo)((() => a ? v.DW.currencySymbol(L, _, T) : "0"), [T, _, a, L]),
                    cryptoPercent: (0, f.useMemo)((() => v.DW.percent(E, 1)), [E]),
                    fiatCash: (0, f.useMemo)((() => a ? v.DW.currencySymbol(L, w, T) : "0"), [T, w, a, L]),
                    fiatPercent: (0, f.useMemo)((() => v.DW.percent(I, 1)), [I]),
                    totalCash: (0, f.useMemo)((() => a ? v.DW.currencySymbol(L, v.DW.ceilRoundFloor(w + _, T), T) : "0"), [T, _, w, a, L]),
                    totalPercent: (0, f.useMemo)((() => v.DW.percent(I + E, 1)), [E, I])
                }
            }
            var C = i(69500);

            function T() {
                const {
                    t
                } = (0, u.Bd)(), n = (0, o.GV)(s.mh), i = (0, o.GV)(y.LF), a = (0, o.GV)(d.$u), l = (0, o.GV)(r.j$), c = (0, o.GV)(d.PV), f = (0, o.GV)(d.qp), {
                    cryptoCash: v,
                    cryptoPercent: A,
                    fiatCash: j,
                    fiatPercent: T,
                    totalCash: L
                } = S(f, l, a, i, c);
                return (0, C.jsxs)(C.Fragment, {
                    children: [(null == n ? void 0 : n.showTotalBalance) && (0, C.jsx)(m.A, {
                        "data-test-id": "your-portfolio",
                        sx: {
                            backgroundColor: "background.portfolioBalance",
                            color: "common.headerText",
                            mb: .5
                        },
                        children: (0, C.jsxs)(x.A, {
                            children: [(0, C.jsx)(h.A, {
                                variant: b.dL.H20_BOLD_UP,
                                component: "h5",
                                sx: {
                                    mb: 1.25,
                                    color: "common.headerTitle"
                                },
                                "data-test-id": "portfolio-main-plate-header",
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t("dashboard.heading.portfolio"))
                                }
                            }), (0, C.jsx)(h.A, {
                                variant: b.dL.H12_BOLD_UP,
                                component: "h6",
                                sx: {
                                    mb: 1.25,
                                    color: "common.headerTitle"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t("dashboard.label.totalBalance").toUpperCase())
                                }
                            }), (0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, C.jsx)(h.A, {
                                    sx: {
                                        fontWeight: 700
                                    },
                                    "data-test-id": "your-portfolio-balance",
                                    variant: "h6",
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(L)
                                    }
                                }), (0, C.jsx)(h.A, {
                                    sx: {
                                        fontWeight: 700
                                    },
                                    "data-test-id": "portfolio-main-plate-currency",
                                    variant: "h6",
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(null != c ? c : "")
                                    }
                                })]
                            })]
                        })
                    }), (null == n ? void 0 : n.showBalanceByAssets) && (0, C.jsxs)(C.Fragment, {
                        children: [(0, C.jsx)(m.A, {
                            "data-test-id": "digital-assets",
                            sx: {
                                backgroundColor: "background.portfolioBalance",
                                color: "common.headerText",
                                mb: .5
                            },
                            children: (0, C.jsxs)(x.A, {
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        sx: {
                                            color: "common.headerTitle"
                                        },
                                        "data-test-id": "portfolio-digital-assets-plate-header",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t("dashboard.heading.digital"))
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        "data-test-id": "digital-assets-distribution",
                                        variant: "body2",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(A)
                                        }
                                    })]
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        "data-test-id": "digital-assets-balance",
                                        sx: {
                                            fontWeight: 700
                                        },
                                        variant: "body2",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(v)
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        sx: {
                                            fontWeight: 700
                                        },
                                        variant: "caption",
                                        "data-test-id": "portfolio-digital-asset-plate-currency",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(null != c ? c : "")
                                        }
                                    })]
                                })]
                            })
                        }), n.showFiatAssetsBalance && (0, C.jsx)(m.A, {
                            "data-test-id": "fiat-currencies",
                            sx: {
                                backgroundColor: "background.portfolioBalance",
                                color: "common.headerText",
                                mb: .5
                            },
                            children: (0, C.jsxs)(x.A, {
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        sx: {
                                            color: "common.headerTitle"
                                        },
                                        "data-test-id": "portfolio-fiat-assets-plate-header",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t("dashboard.heading.fiat"))
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        "data-test-id": "fiat-currencies-distribution",
                                        variant: "body2",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(T)
                                        }
                                    })]
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        "data-test-id": "fiat-currencies-balance",
                                        sx: {
                                            fontWeight: 700
                                        },
                                        variant: "body2",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(j)
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        sx: {
                                            fontWeight: 700
                                        },
                                        variant: "caption",
                                        "data-test-id": "portfolio-fiat-asset-plate-currency",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(null != c ? c : "")
                                        }
                                    })]
                                })]
                            })
                        })]
                    })]
                })
            }
            var L = i(81839),
                w = i(26201),
                I = i(7356),
                _ = i(6212);

            function E() {
                const {
                    t
                } = (0, u.Bd)(), n = (0, o.GV)(s.mh), i = (0, o.GV)(y.LF), a = (0, o.GV)(d.$u), l = (0, o.GV)(r.j$), c = (0, o.GV)(d.PV), m = (0, o.GV)(d.qp), {
                    cryptoCash: x,
                    cryptoPercent: f,
                    fiatCash: v,
                    fiatPercent: A,
                    totalCash: j
                } = S(m, l, a, i, c);
                return null != n && n.showTotalBalance && null != n && n.showPortfolioBalance ? (0, C.jsxs)(L.A, {
                    "data-test-id": "portfolio-balance-mobile",
                    sx: {
                        backgroundColor: "background.portfolioBalance",
                        color: "common.headerText",
                        "&:first-of-type": {
                            borderTopLeftRadius: {
                                xs: 0,
                                sm: 4
                            },
                            borderTopRightRadius: {
                                xs: 0,
                                sm: 4
                            }
                        }
                    },
                    children: [(0, C.jsx)(w.A, {
                        "data-test-id": "total-balance-info",
                        expandIcon: (null == n ? void 0 : n.showBalanceByAssets) && (0, C.jsx)(_.A, {
                            sx: {
                                color: "common.headerTitle"
                            }
                        }),
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                flex: 1,
                                paddingLeft: "24px"
                            },
                            children: [(0, C.jsx)(h.A, {
                                component: "div",
                                gutterBottom: !0,
                                sx: {
                                    width: "100%",
                                    textAlign: "center",
                                    color: "common.headerTitle"
                                },
                                variant: b.dL.H12_BOLD_UP,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t("dashboard.label.totalBalance"))
                                }
                            }), (0, C.jsxs)(p.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    justifyContent: "center",
                                    position: "relative"
                                },
                                children: [(0, C.jsx)(h.A, {
                                    component: "span",
                                    variant: b.dL.H24_BOLD_UP,
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(j)
                                    }
                                }), (0, C.jsx)(h.A, {
                                    sx: {
                                        position: "absolute",
                                        right: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        height: "100%"
                                    },
                                    variant: b.dL.H13_BOLD,
                                    component: "span",
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(null != c ? c : "")
                                    }
                                })]
                            })]
                        })
                    }), (null == n ? void 0 : n.showBalanceByAssets) && (0, C.jsx)(I.A, {
                        "data-test-id": "balance-distribution-by-assets",
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "row"
                            },
                            children: [(0, C.jsxs)(p.A, {
                                sx: {
                                    flex: 1,
                                    mr: 1
                                },
                                "data-test-id": "crypto-balance-info",
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        sx: {
                                            color: "common.headerTitle"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t("dashboard.heading.digital"))
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        variant: b.dL.BODY_14_MEDIUM,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(f)
                                        }
                                    })]
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H14_BOLD,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(x)
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(null != c ? c : "")
                                        }
                                    })]
                                })]
                            }), (null == n ? void 0 : n.showFiatAssetsBalance) && (0, C.jsxs)(p.A, {
                                sx: {
                                    flex: 1
                                },
                                "data-test-id": "fiat-balance-info",
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        sx: {
                                            color: "common.headerTitle"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t("dashboard.heading.fiat"))
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        variant: b.dL.BODY_14_MEDIUM,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(A)
                                        }
                                    })]
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.H14_BOLD,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(v)
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        variant: b.dL.H12_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(null != c ? c : "")
                                        }
                                    })]
                                })]
                            })]
                        })
                    })]
                }) : (0, C.jsx)(p.A, {})
            }
            var D = i(10435),
                B = i(83219),
                O = i(54240),
                M = i(72450),
                N = i(45281),
                k = i(53e3),
                V = i(83308);

            function R({
                isGetVerifiedCtaEnabled: t,
                nextSteps: n,
                showAccountBox: i,
                showUpgradeAction: a,
                tradedCurrency: l,
                userProfileStatus: s,
                verificationState: r
            }) {
                const {
                    t: d
                } = (0, u.Bd)(), c = (0, o.jL)(), m = (0, o.GV)(D.Wb), x = (0, M.z)(), h = (0, f.useCallback)((n => {
                    switch (n) {
                        case v.w2.CTA_GET_VERIFIED:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.CTA_GET_VERIFIED.button"
                            };
                        case v.w2.GET_VERIFIED:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.GET_VERIFIED.button", buttonColor: "success"
                            };
                        case v.w2.CASH_OUT:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.CASH_OUT.button", buttonIcon: "/images/dashboard/CASH_OUT.png"
                            };
                        case v.w2.DEPOSIT_CASH:
                            return {
                                buttonLabel: "dashboard.mobile.version.nextAction.DEPOSIT_CASH.button", buttonIcon: t ? "/images/dashboard/CTA_DEPOSIT_CASH.svg" : "/images/dashboard/DEPOSIT_CASH.png"
                            };
                        case v.w2.BUY_COIN:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.BUY_COIN.button", buttonIcon: "/images/dashboard/BUY_COIN.png"
                            };
                        case v.w2.ENABLE_TWO_FACTOR:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.ENABLE_TWO_FACTOR.button", buttonIcon: "/images/dashboard/ENABLE_TWO_FACTOR.png"
                            };
                        case v.w2.NEW_SITE_CONSOLE:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.NEW_SITE_CONSOLE.button", buttonIcon: "/images/dashboard/NEW_SITE_CONSOLE.png", buttonTarget: "_blank"
                            };
                        case v.w2.CUSTOMER_SUPPORT:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.CUSTOMER_SUPPORT.button", buttonIcon: "/images/dashboard/REGISTER_EXTERNAL_ADDRESSES.svg"
                            };
                        case v.w2.DEPOSIT_COIN:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.DEPOSIT_COIN.button", buttonIcon: t ? "/images/dashboard/CTA_DEPOSIT_COIN.svg" : "/images/dashboard/DEPOSIT_COIN.png", buttonOnClick: () => {
                                    c((0, B.M9)(O.v2.DEPOSIT))
                                }
                            };
                        case v.w2.REFER_NOW:
                            return {
                                buttonLabel: "dashboard.nextAction.REFER_NOW.button", buttonIcon: "/images/dashboard/CTA_DEPOSIT_CASH.svg"
                            };
                        default:
                            return {
                                buttonLabel: "dashboard.mobile-version.nextAction.DEPOSIT_COIN.button", buttonIcon: "/images/dashboard/DEPOSIT_COIN.png", buttonOnClick: () => {
                                    c((0, B.M9)(O.v2.DEPOSIT))
                                }
                            }
                    }
                }), [c, t]), p = (0, f.useCallback)((n => {
                    let a = n[0],
                        o = n[1];
                    x ? (t && a === v.w2.GET_VERIFIED && r && r === v.YC.UNVERIFIED ? a = v.w2.CTA_GET_VERIFIED : i && a === v.w2.GET_VERIFIED ? a = v.w2.ENABLE_TWO_FACTOR : t && a === v.w2.GET_VERIFIED && r && r !== v.YC.UNVERIFIED && (a = v.w2.DEPOSIT_CASH), a === v.w2.CTA_GET_VERIFIED && (o = null)) : (a = v.w2.REFER_NOW, o = null);
                    const s = function(t) {
                            switch (t) {
                                case v.w2.CTA_GET_VERIFIED:
                                    return {
                                        actionHeader: null, actionMessage: "dashboard.nextAction.ctaGetVerified.message", actionIcon: null
                                    };
                                case v.w2.GET_VERIFIED:
                                    return {
                                        actionHeader: "dashboard.nextAction.getVerified.header", actionMessage: "dashboard.nextAction.getVerified.message", actionIcon: "/images/dashboard/GET_VERIFIED.png"
                                    };
                                case v.w2.CASH_OUT:
                                    return {
                                        actionHeader: "dashboard.nextAction.cashOut.header", actionMessage: "dashboard.nextAction.cashOut.message", actionIcon: "/images/dashboard/CASH_OUT.png"
                                    };
                                case v.w2.DEPOSIT_CASH:
                                    return {
                                        actionHeader: "dashboard.nextAction.depositCash.header", actionMessage: "dashboard.nextAction.depositCash.message", actionIcon: "/images/dashboard/DEPOSIT_HEADER.png"
                                    };
                                case v.w2.BUY_COIN:
                                    return {
                                        actionHeader: "dashboard.nextAction.buyCoin.header", actionMessage: "dashboard.nextAction.buyCoin.message", actionIcon: "/images/dashboard/BUY_COIN.png"
                                    };
                                case v.w2.ENABLE_TWO_FACTOR:
                                    return {
                                        actionHeader: "dashboard.nextAction.twofactor.header", actionMessage: "dashboard.nextAction.twofactor.message", actionIcon: "/images/dashboard/ENABLE_TWO_FACTOR.png"
                                    };
                                case v.w2.NEW_SITE_CONSOLE:
                                    return {
                                        actionHeader: "dashboard.nextAction.newsiteconsole.header", actionMessage: "dashboard.nextAction.newsiteconsole.message", actionIcon: "/images/dashboard/NEW_SITE_CONSOLE.png"
                                    };
                                case v.w2.CUSTOMER_SUPPORT:
                                    return {
                                        actionHeader: "dashboard.nextAction.customerSupport.header", actionMessage: "dashboard.nextAction.customerSupport.message", actionIcon: "/images/dashboard/REGISTER_EXTERNAL_ADDRESSES.svg"
                                    };
                                case v.w2.DEPOSIT_COIN:
                                case v.w2.REFER_NOW:
                                    return {
                                        actionHeader: null, actionMessage: "dashboard.nextAction.referralProgram.message", actionIcon: null
                                    };
                                default:
                                    return {
                                        actionHeader: "dashboard.nextAction.depositCoin.header", actionMessage: "dashboard.nextAction.depositCoin.message", actionIcon: "/images/dashboard/DEPOSIT_HEADER.png"
                                    }
                            }
                        }(t && a !== v.w2.ENABLE_TWO_FACTOR && a !== v.w2.REFER_NOW ? v.w2.CTA_GET_VERIFIED : a),
                        c = h(a),
                        u = h(o),
                        p = d(`ccy.label.${l}`);
                    return {
                        title: s.actionHeader ? d(s.actionHeader, {
                            coin: p
                        }) : "",
                        text: g.NN.sanitizeHtml(d(s.actionMessage, {
                            coin: p,
                            site: m
                        })),
                        buttonOneText: d(c.buttonLabel, {
                            coin: p
                        }),
                        buttonOneImg: c.buttonIcon,
                        buttonOneColor: t ? "success" : c.buttonColor,
                        buttonOneLink: G(a, l),
                        buttonOneTarget: c.buttonTarget,
                        buttonOneOnClick: c.buttonOnClick,
                        buttonTwoText: d(u.buttonLabel, {
                            coin: p
                        }),
                        buttonTwoImg: u.buttonIcon,
                        buttonTwoLink: o ? G(o, l) : void 0,
                        buttonTwoColor: t ? "success" : u.buttonColor,
                        buttonTwoTarget: u.buttonTarget,
                        buttonTwoOnClick: u.buttonOnClick
                    }
                }), [h, t, x, i, m, d, l, r]), b = (0, f.useCallback)((() => null != s && s.isVerified ? null != s && s.isTrusted && null != s && s.isPartner ? {
                    title: d("dashboard.accountBox.premium.header"),
                    text: g.NN.sanitizeHtml(d("dashboard.accountBox.premium.message")),
                    buttonOneText: d("dashboard.accountBox.premium.label"),
                    buttonOneLink: d("dashboard.accountBox.premium.link")
                } : s.isPartner ? {
                    title: d("dashboard.accountBox.partner.header"),
                    text: g.NN.sanitizeHtml(d("dashboard.accountBox.partner.message")),
                    buttonOneText: d("dashboard.accountBox.partner.label"),
                    buttonOneLink: d("dashboard.accountBox.partner.link")
                } : {
                    title: d("dashboard.accountBox.getPremium.header"),
                    text: g.NN.sanitizeHtml(d("dashboard.accountBox.getPremium.message")),
                    buttonOneText: d("dashboard.accountBox.getPremium.label"),
                    buttonOneLink: d("dashboard.accountBox.getPremium.link")
                } : {
                    title: d("dashboard.accountBox.getStarted.header"),
                    text: g.NN.sanitizeHtml(d("dashboard.accountBox.getStarted.message")),
                    buttonOneText: d("dashboard.accountBox.getStarted.label"),
                    buttonOneLink: d("dashboard.accountBox.getStarted.link")
                }), [d, s]);
                return {
                    cards: (0, f.useMemo)((() => {
                        const t = [{
                            title: d("dashboard.upgrade.header"),
                            text: g.NN.sanitizeHtml(d("dashboard.upgrade.message")),
                            buttonOneText: d("dashboard.upgrade.label"),
                            buttonOneLink: d("dashboard.upgrade.link"),
                            isVisible: a
                        }, Object.assign({}, b(), {
                            isVisible: i
                        })];
                        return n && n.length > 0 && t.unshift(Object.assign({}, p(n), {
                            isVisible: !0
                        })), t.filter((t => t.isVisible))
                    }), [b, p, n, i, a, d])
                }
            }

            function G(t, n) {
                const i = `${k.GJ[k.pS.SETTINGS].path}/${V.settingsRoutes[N.br.VERIFY]}`;
                return {
                    [v.w2.GET_VERIFIED]: i,
                    [v.w2.CTA_GET_VERIFIED]: i,
                    [v.w2.CASH_OUT]: k.GJ[k.pS.CASH_OUT].path,
                    [v.w2.DEPOSIT_CASH]: k.GJ[k.pS.FUNDS].path,
                    [v.w2.BUY_COIN]: k.GJ[k.pS.TRADE].path,
                    [v.w2.DEPOSIT_COIN]: `${k.GJ[k.pS.FUNDS].path}?ccy=${null!=n?n:""}`,
                    [v.w2.ENABLE_TWO_FACTOR]: `${k.GJ[k.pS.SETTINGS].path}/${V.settingsRoutes[N.br.TWO_FACTOR]}`,
                    [v.w2.NEW_SITE_CONSOLE]: k.GJ[k.pS.ADMIN].path,
                    [v.w2.CUSTOMER_SUPPORT]: k.GJ[k.pS.PAGES_FAQ].path,
                    [v.w2.REFER_NOW]: k.GJ[k.pS.REFERRALS].path
                } [t]
            }
            var H = i(48231),
                U = i(84478),
                F = i(88440),
                P = i(62383);

            function $({
                buttonOneImg: t,
                buttonOneLink: n,
                buttonOneText: i,
                buttonOneColor: a,
                buttonOneOnClick: l,
                buttonOneTarget: o,
                buttonTwoImg: s,
                buttonTwoLink: r,
                buttonTwoText: d,
                buttonTwoColor: c,
                buttonTwoOnClick: u,
                buttonTwoTarget: g,
                text: y,
                textLink: f,
                title: v
            }) {
                const A = (0, H.A)(),
                    j = 0 === v.length ? "cta-enabled-card" : v.replace(/\s+/g, "-").toLowerCase();
                return (0, C.jsx)(m.A, {
                    "data-test-id": j,
                    sx: A.mixins.PortfolioFeatureCard,
                    children: (0, C.jsxs)(x.A, {
                        children: [(0, C.jsx)(h.A, {
                            component: "h4",
                            gutterBottom: !0,
                            sx: A.mixins.PortfolioFeatureCardTitle,
                            variant: b.dL.H16_BOLD_UP,
                            children: v
                        }), (0, C.jsx)(h.A, {
                            sx: A.mixins.textWithLinks,
                            variant: b.dL.BODY_12_MEDIUM,
                            gutterBottom: !0,
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: y
                            }
                        }), (0, C.jsx)(h.A, {
                            component: "div",
                            gutterBottom: !0,
                            sx: A.mixins.textWithLinks,
                            variant: b.dL.BODY_12_MEDIUM,
                            children: f
                        }), (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column"
                            },
                            children: [i && n && (0, C.jsx)(P.N_, {
                                to: n,
                                children: (0, C.jsx)(U.A, {
                                    "data-test-id": i.replace(/\s+/g, "-").toLowerCase(),
                                    component: "a",
                                    startIcon: t ? (0, C.jsx)(F.A, {
                                        component: "img",
                                        sx: {
                                            width: 25
                                        },
                                        image: t
                                    }) : null,
                                    sx: {
                                        mt: 1,
                                        bgcolor: `${a}.main`,
                                        color: `${a}.contrastText`,
                                        "&:hover": {
                                            backgroundColor: `${a}.dark`
                                        },
                                        width: "100%"
                                    },
                                    target: null != o ? o : "_self",
                                    variant: "outlined",
                                    onClick: l,
                                    children: i
                                })
                            }), d && r && (0, C.jsx)(P.N_, {
                                to: r,
                                children: (0, C.jsx)(U.A, {
                                    "data-test-id": d.replace(/\s+/g, "-").toLowerCase(),
                                    sx: {
                                        mt: 1,
                                        bgcolor: `${c}.main`,
                                        color: `${c}.contrastText`,
                                        "&:hover": {
                                            backgroundColor: `${c}.dark`
                                        },
                                        width: "100%"
                                    },
                                    variant: "outlined",
                                    component: "a",
                                    target: null != g ? g : "_self",
                                    startIcon: s ? (0, C.jsx)(F.A, {
                                        component: "img",
                                        sx: {
                                            width: 25
                                        },
                                        image: s
                                    }) : null,
                                    onClick: u,
                                    children: d
                                })
                            })]
                        })]
                    })
                })
            }
            var W = i(24387);

            function z({
                buttonOneImg: t,
                buttonOneLink: n,
                buttonOneText: i,
                buttonOneColor: a,
                buttonOneOnClick: l,
                buttonOneTarget: o,
                buttonTwoImg: s,
                buttonTwoLink: r,
                buttonTwoText: d,
                buttonTwoColor: c,
                buttonTwoOnClick: u,
                buttonTwoTarget: m,
                text: x,
                textLink: g,
                title: y
            }) {
                const f = (0, H.A)();
                return (0, C.jsxs)(L.A, {
                    defaultExpanded: !0,
                    disableGutters: !0,
                    children: [!!y && (0, C.jsx)(w.A, {
                        "aria-controls": "panel1a-content",
                        expandIcon: (0, C.jsx)(_.A, {}),
                        id: "panel1a-header",
                        sx: {
                            justifyContent: "center"
                        },
                        children: (0, C.jsx)(h.A, {
                            sx: f.mixins.PortfolioFeatureCardMobileTitle,
                            variant: b.dL.H16_BOLD_UP,
                            children: y
                        })
                    }), (0, C.jsxs)(I.A, {
                        children: [(0, C.jsx)(h.A, {
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: x
                            },
                            gutterBottom: !0,
                            sx: Object.assign({}, f.mixins.textWithLinks, {
                                width: "100%",
                                textAlign: "center"
                            }),
                            variant: b.dL.BODY_12_MEDIUM
                        }), (0, C.jsx)(h.A, {
                            component: "div",
                            gutterBottom: !0,
                            sx: Object.assign({}, f.mixins.textWithLinks, {
                                width: "100%",
                                textAlign: "center"
                            }),
                            variant: b.dL.BODY_12_MEDIUM,
                            children: g
                        }), (0, C.jsx)(W.A, {}), (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column"
                            },
                            children: [i && n && (0, C.jsx)(U.A, {
                                component: P.k2,
                                startIcon: t ? (0, C.jsx)(F.A, {
                                    component: "img",
                                    sx: {
                                        width: 25
                                    },
                                    image: t
                                }) : null,
                                sx: {
                                    mt: 1,
                                    flex: 1,
                                    bgcolor: `${a}.main`,
                                    color: `${a}.contrastText`,
                                    "&:hover": {
                                        backgroundColor: `${a}.dark`
                                    }
                                },
                                to: n,
                                target: null != o ? o : "_self",
                                variant: "outlined",
                                onClick: l,
                                children: i
                            }), d && r && (0, C.jsx)(U.A, {
                                component: P.k2,
                                startIcon: s ? (0, C.jsx)(F.A, {
                                    component: "img",
                                    sx: {
                                        width: 25
                                    },
                                    image: s
                                }) : null,
                                sx: {
                                    mt: 1,
                                    flex: 1,
                                    bgcolor: `${c}.main`,
                                    color: `${c}.contrastText`,
                                    "&:hover": {
                                        backgroundColor: `${c}.dark`
                                    }
                                },
                                to: r,
                                target: null != m ? m : "_self",
                                variant: "outlined",
                                onClick: u,
                                children: d
                            })]
                        })]
                    })]
                })
            }

            function K({
                mobileView: t
            }) {
                const n = (0, o.GV)(d.$u),
                    {
                        isGetVerifiedCtaEnabled: i,
                        nextSteps: a,
                        showAccountBox: l,
                        showUpgradeAction: r,
                        tradedCurrency: c,
                        userProfileStatus: u
                    } = (0, o.GV)(s.KH),
                    m = null == n ? void 0 : n.verificationState,
                    {
                        cards: x
                    } = R({
                        isGetVerifiedCtaEnabled: i,
                        nextSteps: a,
                        showAccountBox: l,
                        showUpgradeAction: r,
                        tradedCurrency: c,
                        userProfileStatus: u,
                        verificationState: m
                    }),
                    h = t ? z : $;
                return (0, C.jsx)(C.Fragment, {
                    children: x.map(((t, n) => (0, f.createElement)(h, Object.assign({}, t, {
                        key: "portfolio-feature-card-" + n
                    }))))
                })
            }
            var Y = i(96612);

            function X({
                isFiatSupported: t,
                userInfo: n,
                userCurrentSubaccount: i
            }) {
                const a = (0, o.jL)(),
                    {
                        getMarginTradeInfo: l
                    } = (0, c.KU)(),
                    {
                        parsedConfig: r
                    } = (0, c.Qp)(),
                    u = (0, o.GV)(Y.k0),
                    m = (0, o.GV)(Y.w7),
                    x = (0, o.GV)(d.PM),
                    h = (0, f.useMemo)((() => {
                        var t;
                        return n && i && m === v.BS.FULFILLED && ((null == n ? void 0 : n.verificationState) !== v.YC.VERIFIED || (null == i || null == (t = i.ownerProfile) ? void 0 : t.verificationState) !== v.YC.VERIFIED || !u)
                    }), [n, i, u, m]),
                    p = (0, f.useCallback)((async () => {
                        var t;
                        const o = localStorage.getItem(v.$x) || "";
                        await Promise.all([(null == n ? void 0 : n.verificationState) === v.YC.VERIFIED && a((0, s.LX)(o)), a((0, y.ux)()), a((0, B.ij)({
                            accountGroupUuid: null != (t = null == i ? void 0 : i.uuid) ? t : ""
                        })), l()])
                    }), [a, null == n ? void 0 : n.verificationState, null == i ? void 0 : i.uuid, l]),
                    b = (0, f.useCallback)((l => {
                        var o, r, d, c, u, m, h, p, b, y, f, A, j, S;
                        const {
                            features: C
                        } = l, T = null != (o = null == i ? void 0 : i.ownerProfile) ? o : n, L = g.N1.isUserVerified(T), w = v.el.isBrokerageEnabled(l, T), I = C.portfolio.showUpgradeAction && L && !(null != T && T.isVIP || null != T && T.isPartner || null != T && T.isTrusted), _ = {
                            isGetVerifiedCtaEnabled: !(null == C || null == (r = C.site) || null == (r = r.cta) || !r.kyc),
                            showAsset: C.portfolio.showAsset,
                            showTips: C.portfolio.tips,
                            showBaseCurrencyEquivalent: C.portfolio.showBaseCurrencyEquivalent,
                            showUpgradeAction: I,
                            showAccountBox: C.portfolio.showAccountBox,
                            showAccountTips: null == C || null == (d = C.trade) ? void 0 : d.enabled,
                            showAccountsCardRowAssetValue: C.portfolio.showAssetValue,
                            featureCards: {
                                isVerified: L,
                                isPartner: !(null == T || !T.isPartner),
                                isTrusted: !(null == T || !T.isTrusted)
                            },
                            tradingButtons: {
                                showDeposit: null == (c = C.funds) ? void 0 : c.enabled,
                                showWithdraw: null == (u = C.funds) ? void 0 : u.enabled,
                                showTransferFunds: ((null == (m = C.trade) ? void 0 : m.enabled) || w) && (null == (h = C.funds) ? void 0 : h.enabled),
                                showExchange: null == (p = C.trade) ? void 0 : p.enabled,
                                showLeverage: null == (b = C.leverage) || null == (b = b.trade) ? void 0 : b.enabled,
                                showBuy: null != (y = C.buyonly) && y,
                                showBuySell: w && !C.buyonly,
                                showCashOut: C.debitCards
                            },
                            accounts: {
                                showTradingAccount: null == (f = C.trade) ? void 0 : f.enabled,
                                showLeverage: null == (A = C.leverage) || null == (A = A.trade) ? void 0 : A.enabled,
                                showBrokerage: w,
                                showPts: !(null == n || null == (j = n.accountGroups) || !j.find((t => {
                                    var n;
                                    return null == (n = t.ownerProfile) ? void 0 : n.isPtsEnabled
                                }))),
                                showUnsettled: !(null == (S = l.features.site) || null == (S = S.displayUnsettled) || !S.enabled),
                                isCustodyOnly: !(null == n || !n.isCustodyOnly) || !(null == T || !T.isCustodyOnly)
                            },
                            balance: {
                                showPortfolioBalance: C.portfolio.showBalanceBox && C.portfolio.showAsset,
                                showTotalBalance: C.dashboardTotalBalance,
                                showBalanceByAssets: C.portfolio.showAssetsBox,
                                showFiatAssetsBalance: t
                            }
                        };
                        a((0, s.tL)(_)), a((0, s.xw)(!!x && x.includes(v.w2.GET_VERIFIED)))
                    }), [a, n, i, t, x]),
                    A = (0, f.useCallback)((async () => {
                        await a((0, d.AR)())
                    }), [a]),
                    {
                        loadingStatus: j,
                        themeConfig: S
                    } = (0, c.bP)({
                        loadComponentConfig: b,
                        loadComponentInfo: p,
                        loadComponentAuthInfo: A,
                        parsedConfig: r,
                        isReduxDataReady: (0, o.GV)(s.Yd)
                    }),
                    C = (0, f.useCallback)((() => {
                        a((0, s.xw)(!1))
                    }), [a]);
                return (0, f.useEffect)((() => () => {
                    a((0, s.q7)(void 0))
                }), [a]), {
                    loadingStatus: j,
                    themeConfig: S,
                    closeVerifyModal: C,
                    showAccountVerification: h
                }
            }
            var J = i(13475),
                q = i(10202),
                Z = i(16101),
                Q = i(81481),
                ee = i(39312),
                te = i(65580);
            let ne = function(t) {
                return t.CARDS = "CARDS", t.ROWS = "ROWS", t
            }({});

            function ie({
                viewFormat: t,
                setViewFormat: n
            }) {
                const i = (0, o.jL)(),
                    a = (0, H.A)(),
                    l = (0, J.A)(a.breakpoints.down("md")),
                    r = (0, J.A)("(max-width:760px)");
                return (0, f.useEffect)((() => {
                    n(l ? ne.CARDS : ne.ROWS)
                }), [l, n]), (0, f.useEffect)((() => {
                    i((0, s.q7)(void 0))
                }), [i, t]), (0, C.jsxs)(Z.A, {
                    "data-test-id": "view-format-switch",
                    sx: {
                        ".MuiToggleButton-root": {
                            border: "none",
                            width: r ? "50%" : 56,
                            height: 54,
                            color: "atomicBase.grey.500",
                            transition: "0.2s"
                        },
                        ".MuiToggleButton-root.Mui-selected": {
                            backgroundColor: "atomicBase.primary.main",
                            color: "atomicBase.primary.contrastText"
                        },
                        ".MuiToggleButton-root.Mui-selected:hover": {
                            backgroundColor: "atomicBase.primary.dark"
                        }
                    },
                    value: t,
                    exclusive: !0,
                    onChange: (t, i) => {
                        i && n(i)
                    },
                    children: [(0, C.jsx)(Q.A, {
                        sx: {
                            borderRadius: 0
                        },
                        "data-test-id": "toggle-cards-view-button",
                        value: ne.CARDS,
                        children: (0, C.jsx)(te.A, {})
                    }), (0, C.jsx)(Q.A, {
                        sx: Object.assign({}, r ? {
                            borderRadius: 0
                        } : {}),
                        "data-test-id": "toggle-rows-view-button",
                        value: ne.ROWS,
                        children: (0, C.jsx)(ee.A, {})
                    })]
                })
            }

            function ae(t) {
                const [n, i] = (0, f.useState)(!1), a = (0, c.lW)(), l = (0, f.useRef)(null), {
                    onMouseDown: o
                } = (0, c.TK)(l, n);
                return (0, f.useEffect)((() => {
                    var n, o;
                    null != l && l.current && a && t === ne.ROWS && i((null == l || null == (n = l.current) ? void 0 : n.offsetWidth) < (null == l || null == (o = l.current) ? void 0 : o.scrollWidth))
                }), [l, a, t]), {
                    tableContainerRef: l,
                    grabScrollProvider: o,
                    isTableOverflown: n
                }
            }
            var le = i(90874);
            const oe = "N/A";
            var se = i(82210),
                re = i(74556);

            function de({
                allowToSelectGroup: t,
                userSubaccount: n,
                ccyProps: i,
                displayInfo: a,
                userInfo: l
            }) {
                const {
                    t: r
                } = (0, u.Bd)(), d = (0, o.jL)(), c = (0, f.useCallback)((() => {
                    if (n && t) {
                        var i;
                        const t = null == l || null == (i = l.accountGroups) ? void 0 : i.find((t => t.uuid === n.uuid));
                        t && d((0, s.q7)({
                            itemUuid: a.uuid,
                            ccy: a.ccy,
                            userSubaccount: t
                        }))
                    }
                }), [t, d, a.ccy, a.uuid, null == l ? void 0 : l.accountGroups, n]), m = (0, f.useMemo)((() => v.zH.getCcyIconUrl(a.ccy, i[a.ccy])), [i, a.ccy]), x = (0, f.useMemo)((() => a.fields.map((({
                    data: t
                }) => t)).filter((({
                    isVisible: t
                }) => t))), [a]), h = (0, f.useMemo)((() => a.fields.reduce(((t, {
                    field: n,
                    data: i
                }) => Object.assign({}, t, {
                    [n]: i
                })), {})), [a]), p = (0, f.useMemo)((() => {
                    var t, n, i, l, o, s, d, c, u, m, x, p, b, g, y, f, v, A, j, S, C;
                    return [{
                        isVisible: null == (t = h.availableBalance) ? void 0 : t.isVisible,
                        dataTestId: `card-primary-${a.uuid}`,
                        label: r("transfer.funds.available.label"),
                        value: null == (n = h.availableBalance) ? void 0 : n.originalCcy,
                        subValue: null == (i = h.availableBalance) ? void 0 : i.userCcy
                    }, {
                        isVisible: null == (l = h.exchangeBalance) ? void 0 : l.isVisible,
                        dataTestId: `card-exchange-${a.uuid}`,
                        label: r("Exchange"),
                        value: null == (o = h.exchangeBalance) ? void 0 : o.originalCcy,
                        subValue: null == (s = h.exchangeBalance) ? void 0 : s.userCcy
                    }, {
                        isVisible: null == (d = h.brokerage) ? void 0 : d.isVisible,
                        dataTestId: `card-brokerage-${a.uuid}`,
                        label: r("transfer.funds.brokerage.label"),
                        value: null == (c = h.brokerage) ? void 0 : c.originalCcy,
                        subValue: null == (u = h.brokerage) ? void 0 : u.userCcy
                    }, {
                        isVisible: null == (m = h.leverageBalance) ? void 0 : m.isVisible,
                        dataTestId: `card-leverage-${a.uuid}`,
                        label: r("transfer.funds.leverage.label"),
                        value: null == (x = h.leverageBalance) ? void 0 : x.originalCcy,
                        subValue: null == (p = h.leverageBalance) ? void 0 : p.userCcy
                    }, {
                        isVisible: null == (b = h.unsettleSellBalance) ? void 0 : b.isVisible,
                        dataTestId: `card-unsettleSell-${a.uuid}`,
                        label: r("dashboard.label.unsettleSell"),
                        value: null == (g = h.unsettleSellBalance) ? void 0 : g.originalCcy,
                        subValue: null == (y = h.unsettleSellBalance) ? void 0 : y.userCcy
                    }, {
                        isVisible: null == (f = h.unsettleBuyBalance) ? void 0 : f.isVisible,
                        dataTestId: `card-unsettleBuy-${a.uuid}`,
                        label: r("dashboard.label.unsettleBuy"),
                        value: null == (v = h.unsettleBuyBalance) ? void 0 : v.originalCcy,
                        subValue: null == (A = h.unsettleBuyBalance) ? void 0 : A.userCcy
                    }, {
                        isVisible: null == (j = h.marginLong) ? void 0 : j.isVisible,
                        dataTestId: `card-marginLong-${a.uuid}`,
                        label: r("dashboard.label.margin"),
                        descriptionLabel: r("dashboard.label.margin.description"),
                        value: null == (S = h.marginLong) ? void 0 : S.originalCcy,
                        subValue: null == (C = h.marginLong) ? void 0 : C.userCcy
                    }].filter((t => t.isVisible))
                }), [h, a.uuid, r]);
                return {
                    selectGroupItem: c,
                    ccyIcon: m,
                    displayedCells: x,
                    displayedCellsByFields: h,
                    cardCells: p
                }
            }
            const ce = 80,
                ue = 4;

            function me({
                allowToSelectGroup: t,
                userSubaccount: n,
                currencyStatic: i,
                displayInfo: a,
                isContainerOverflown: l,
                columnWidth: r
            }) {
                var c;
                const u = (0, H.A)(),
                    m = (0, o.GV)(s.Gt),
                    x = (0, o.GV)(d.$u),
                    {
                        ccy: g,
                        uuid: y
                    } = a,
                    f = null != (c = null == i ? void 0 : i.currencies) ? c : {},
                    {
                        selectGroupItem: A,
                        ccyIcon: j,
                        displayedCells: S
                    } = de({
                        allowToSelectGroup: t,
                        userSubaccount: n,
                        ccyProps: f,
                        displayInfo: a,
                        userInfo: x
                    });
                return (0, C.jsxs)(se.A, {
                    "data-test-id": `table-row-${y}`,
                    sx: Object.assign({}, u.mixins.tableRowStyle, t ? {
                        cursor: "pointer"
                    } : {}),
                    hover: !0,
                    onClick: A,
                    selected: (null == m ? void 0 : m.itemUuid) === y,
                    children: [(0, C.jsx)(re.A, {
                        "data-test-id": `currency-${y}`,
                        sx: Object.assign({
                            borderLeft: `${ue}px solid ${v.TZ.getHexFromString(g)}!important`
                        }, l ? Object.assign({}, u.mixins.portfolioTableStickyCell, {
                            backgroundColor: "atomicBase.background.main",
                            boxShadow: `20px 0px 20px -5px ${u.palette.atomicBase.grey[300]}`
                        }) : {}, {
                            p: 1,
                            minWidth: ce,
                            width: ce
                        }),
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0, C.jsx)(F.A, {
                                component: "img",
                                sx: {
                                    maxWidth: b.Ev.L,
                                    maxHeight: b.Ev.L,
                                    mr: 1
                                },
                                image: j
                            }), (0, C.jsx)(h.A, {
                                variant: b.G0.BODY_BOLD,
                                children: g
                            })]
                        })
                    }), S.map((t => {
                        var n;
                        return (0, C.jsx)(re.A, {
                            "data-test-id": `${t.columnId}-${y}`,
                            sx: Object.assign({
                                p: u.spacing(1, .5),
                                minWidth: null != (n = null == r ? void 0 : r[t.columnId]) ? n : 110
                            }, t.sx),
                            align: "right",
                            children: (0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    whiteSpace: "nowrap"
                                },
                                children: [(0, C.jsx)(h.A, {
                                    "data-test-id": `originalCcy-${y}-${t.columnId}`,
                                    variant: b.G0.BODY_REGULAR,
                                    children: t.originalCcy
                                }), (0, C.jsx)(h.A, {
                                    "data-test-id": `userCcy-${y}-${t.columnId}`,
                                    variant: b.G0.SUBTEXT_SECONDARY,
                                    children: t.userCcy
                                })]
                            })
                        }, t.columnId)
                    }))]
                }, g)
            }
            let xe = function(t) {
                return t.BROKERAGE = "brokerage", t.CUSTODY = "custody", t.EXCHANGE = "exchange", t.LEVERAGE = "leverage", t.MARGIN_LONG = "margin-long", t.PRIMARY = "primary", t.TOTAL = "total", t.UNSETTLE_BUY = "unsettled-buy", t.UNSETTLE_SELL = "unsettled-sell", t
            }({});

            function he(t, n, i, a, l, s, d, c) {
                const u = (0, H.A)(),
                    m = (0, o.GV)(r.ad),
                    {
                        baseCcy: x,
                        ccyProps: h
                    } = (0, f.useMemo)((() => {
                        var t;
                        return {
                            baseCcy: null != s ? s : A.$X.HKD,
                            ccyProps: null != (t = null == a ? void 0 : a.currencies) ? t : {}
                        }
                    }), [null == a ? void 0 : a.currencies, s]),
                    [p, b] = (0, f.useState)([]),
                    [g, y] = (0, f.useState)({}),
                    j = (0, f.useCallback)((n => !m || null == t || !t.isCustodyOnly || m[n.ccy] !== A.ay.FIAT), [null == t ? void 0 : t.isCustodyOnly, m]),
                    S = (0, f.useCallback)((n => Object.values(n).filter((t => j(t))).map((n => {
                        var i, a, o, s, r, c, u;
                        const {
                            ccy: m
                        } = n, p = null != (i = null == n ? void 0 : n.marginLong) ? i : 0;
                        return {
                            uuid: n.uuid,
                            distribution: n.distribution,
                            ccy: m,
                            fields: [{
                                field: "availableBalance",
                                data: {
                                    isVisible: !0,
                                    originalCcy: v.DW.convertToFormattedNumber(n.availableBalance, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(n.availableBalance, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.PRIMARY,
                                    sx: {
                                        pl: 1
                                    }
                                }
                            }, {
                                field: "exchangeBalance",
                                data: {
                                    isVisible: !(null == t || !t.showTradingAccount || null != t && t.isCustodyOnly),
                                    originalCcy: v.DW.convertToFormattedNumber(null != (a = n.exchangeBalance) ? a : 0, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(null != (o = n.exchangeBalance) ? o : 0, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.EXCHANGE,
                                    sx: {}
                                }
                            }, {
                                field: "leverageBalance",
                                data: {
                                    isVisible: !(null == t || !t.showLeverage),
                                    originalCcy: v.DW.convertToFormattedNumber(null != (s = n.leverageBalance) ? s : 0, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(null != (r = n.leverageBalance) ? r : 0, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.LEVERAGE,
                                    sx: {}
                                }
                            }, {
                                field: "brokerage",
                                data: {
                                    isVisible: !(null == t || !t.showBrokerage || null != t && t.isCustodyOnly),
                                    originalCcy: v.DW.convertToFormattedNumber(n.brokerage, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(n.brokerage, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.BROKERAGE,
                                    sx: {}
                                }
                            }, {
                                field: "unsettleSellBalance",
                                data: {
                                    isVisible: !(null == t || !t.showUnsettled || null != t && t.isCustodyOnly),
                                    originalCcy: v.DW.convertToFormattedNumber(n.unsettleSellBalance, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(n.unsettleSellBalance, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.UNSETTLE_SELL,
                                    sx: {}
                                }
                            }, {
                                field: "unsettleBuyBalance",
                                data: {
                                    isVisible: !(null == t || !t.showUnsettled || null != t && t.isCustodyOnly),
                                    originalCcy: v.DW.convertToFormattedNumber(n.unsettleBuyBalance, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(n.unsettleBuyBalance, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.UNSETTLE_BUY,
                                    sx: {}
                                }
                            }, {
                                field: "marginLong",
                                data: {
                                    isVisible: d,
                                    originalCcy: v.DW.convertToFormattedNumber(p, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(p, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.MARGIN_LONG,
                                    sx: {}
                                }
                            }, {
                                field: "custody",
                                data: {
                                    isVisible: !(null == t || !t.isCustodyOnly),
                                    originalCcy: v.DW.convertToFormattedNumber(null != (c = null == n ? void 0 : n.custodyBalance) ? c : 0, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(null != (u = null == n ? void 0 : n.custodyBalance) ? u : 0, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.CUSTODY,
                                    sx: {}
                                }
                            }, {
                                field: "balance",
                                data: {
                                    isVisible: !0,
                                    originalCcy: v.DW.convertToFormattedNumber(n.balance, h[m].decimals),
                                    userCcy: le.S.isMarketRateValid(n.ccy, x, null != l ? l : {}) ? v.DW.currencyCode(x, le.S.convertCurrency(n.balance, n.ccy, x, null != l ? l : {}), h[x].decimals) : oe,
                                    columnId: xe.TOTAL,
                                    sx: {
                                        "& span": {
                                            fontWeight: 700
                                        },
                                        pr: 1
                                    }
                                }
                            }]
                        }
                    }))), [j, h, x, l, null == t ? void 0 : t.showTradingAccount, null == t ? void 0 : t.isCustodyOnly, null == t ? void 0 : t.showLeverage, null == t ? void 0 : t.showBrokerage, null == t ? void 0 : t.showUnsettled, d]),
                    C = (0, f.useCallback)(((t, n) => {
                        const i = [];
                        t.forEach((({
                            accounts: t,
                            accountGroup: a
                        }, l) => {
                            i.push({
                                userSubaccount: a,
                                groupMonetaryAccounts: Object.fromEntries(Object.entries(n[null != l ? l : 0].accounts).filter((([, t]) => j(t)))),
                                itemsDisplayInfo: S(t).sort(((t, n) => n.distribution - t.distribution))
                            })
                        }));
                        const a = function(t) {
                                return t.map((t => t.itemsDisplayInfo)).reduce(((t, n) => [...t, ...n]), []).map((t => (t.fields.filter((t => t.data.isVisible)), t.fields)), []).reduce(((t, n) => [...t, ...n]), []).reduce(((t, n) => {
                                    var i;
                                    return n.data.originalCcy.length >= ((null == (i = t[n.data.columnId]) ? void 0 : i.length) || 0) && (t[n.data.columnId] = n.data.originalCcy), t
                                }), {})
                            }(i),
                            l = function(t) {
                                return Object.keys(t).reduce(((n, i) => (n[i] = Math.ceil(t[i].length * pe), n)), {})
                            }(a);
                        y(l), b(i)
                    }), [j, S]);
                (0, f.useEffect)((() => {
                    n && i && n.length === i.length && C(n, i)
                }), [n, C, i]);
                return {
                    columnWidth: g,
                    fieldToGroupSummary: "balanceInAnchorCcy",
                    headerItems: (0, f.useMemo)((() => [{
                        isVisible: !0,
                        key: "ccy",
                        titleKey: "dashboard.label.currency",
                        alignLeft: !0,
                        isDisplayedInMobileView: !0,
                        sx: Object.assign({
                            width: ce + ue,
                            minWidth: ce + ue,
                            p: u.spacing(0, 0, 0, 2)
                        }, c ? u.mixins.portfolioTableStickyCell : {})
                    }, {
                        isVisible: !1,
                        key: "distribution",
                        titleKey: "dashboard.label.distribution",
                        alignLeft: !0,
                        sx: {}
                    }, {
                        isVisible: !0,
                        key: xe.PRIMARY,
                        titleKey: "transfer.funds.available.label",
                        isDisplayedInMobileView: !0,
                        sx: {}
                    }, {
                        isVisible: (null == t ? void 0 : t.showTradingAccount) && !(null != t && t.isCustodyOnly),
                        key: xe.EXCHANGE,
                        titleKey: "dashboard.assets-list.label.exchange",
                        isDisplayedInMobileView: !0,
                        sx: {}
                    }, {
                        isVisible: null == t ? void 0 : t.showLeverage,
                        key: xe.LEVERAGE,
                        titleKey: "dashboard.label.leverage",
                        isDisplayedInMobileView: !0,
                        additionalKey: " ",
                        sx: {}
                    }, {
                        isVisible: (null == t ? void 0 : t.showBrokerage) && !(null != t && t.isCustodyOnly),
                        key: xe.BROKERAGE,
                        titleKey: "dashboard.label.brokerage",
                        isDisplayedInMobileView: !0,
                        sx: {}
                    }, {
                        isVisible: !(null == t || !t.showUnsettled || null != t && t.isCustodyOnly),
                        key: xe.UNSETTLE_SELL,
                        titleKey: "dashboard.label.unsettleSell",
                        isDisplayedInMobileView: !0,
                        sx: {}
                    }, {
                        isVisible: !(null == t || !t.showUnsettled || null != t && t.isCustodyOnly),
                        key: xe.UNSETTLE_BUY,
                        titleKey: "dashboard.label.unsettleBuy",
                        isDisplayedInMobileView: !0,
                        sx: {}
                    }, {
                        isVisible: d,
                        key: xe.MARGIN_LONG,
                        titleKey: "dashboard.label.margin",
                        isDisplayedInMobileView: d,
                        titleDescriptionKey: "dashboard.label.margin.description",
                        sx: {}
                    }, {
                        isVisible: !(null == t || !t.isCustodyOnly),
                        key: xe.CUSTODY,
                        titleKey: "dashboard.label.custody",
                        isDisplayedInMobileView: !(null == t || !t.isCustodyOnly),
                        sx: {}
                    }, {
                        isVisible: !0,
                        key: xe.TOTAL,
                        titleKey: "total",
                        isDisplayedInMobileView: !0,
                        sx: {
                            pr: 1
                        }
                    }].filter((t => t.isVisible))), [u, c, null == t ? void 0 : t.showTradingAccount, null == t ? void 0 : t.isCustodyOnly, null == t ? void 0 : t.showLeverage, null == t ? void 0 : t.showBrokerage, null == t ? void 0 : t.showUnsettled, d]),
                    portfolioViewContainerDisplayData: p
                }
            }
            const pe = 7.5;
            var be = i(69927),
                ge = i(48792),
                ye = i(22122),
                fe = i(97293),
                ve = i(4629),
                Ae = i(16084),
                je = i(64065),
                Se = i(6304);

            function Ce({
                isOpen: t,
                userSubaccount: n,
                groupMonetaryAccounts: i,
                currentCcyFilter: a,
                fieldToGroupSummary: l,
                sx: s
            }) {
                var c, m;
                const {
                    t: x
                } = (0, u.Bd)(), S = (0, H.A)(), T = (0, J.A)(S.breakpoints.down("md")), L = (0, o.GV)(y.LF), w = (0, o.GV)(d.PV), I = (0, o.GV)(r.j$), {
                    groupSummaryBalance: _
                } = function({
                    marketRates: t,
                    userBaseCcy: n,
                    currencyStatic: i,
                    groupMonetaryAccounts: a,
                    fieldToGroupSummary: l
                }) {
                    const {
                        baseCcy: o,
                        ccyProps: s,
                        decimals: r,
                        symbol: d
                    } = (0, f.useMemo)((() => {
                        var t, a, l, o;
                        const s = null != n ? n : A.$X.HKD,
                            r = null != (t = null == i ? void 0 : i.currencies) ? t : {},
                            d = null == i || null == (a = i.currencies) ? void 0 : a[null != n ? n : -1];
                        return {
                            baseCcy: s,
                            ccyProps: r,
                            decimals: null != (l = null == d ? void 0 : d.decimals) ? l : 1,
                            symbol: null != (o = null == d ? void 0 : d.symbol) ? o : ""
                        }
                    }), [null == i ? void 0 : i.currencies, n]), c = (0, f.useCallback)((t => {
                        var n, i;
                        const a = Number(v.DW.roundNumber(null != (n = null == t ? void 0 : t.fiatCash) ? n : 0, r)),
                            l = Number(v.DW.roundNumber(null != (i = null == t ? void 0 : t.cryptoCash) ? i : 0, r));
                        return {
                            cryptoCash: v.DW.currencySymbol(d, l, r),
                            fiatCash: v.DW.currencySymbol(d, a, r),
                            totalCash: v.DW.currencySymbol(d, v.DW.ceilRoundFloor(a + l, r), r)
                        }
                    }), [r, d]);
                    return {
                        groupSummaryBalance: (0, f.useMemo)((() => {
                            const n = j.e.calculateAccountsDistributionByField(a, null != t ? t : {}, o, s, l);
                            return c(n)
                        }), [o, s, c, a, t, l])
                    }
                }({
                    marketRates: L,
                    userBaseCcy: w,
                    currencyStatic: I,
                    groupMonetaryAccounts: i,
                    fieldToGroupSummary: l
                });
                return (0, C.jsxs)(p.A, {
                    "data-test-id": `group-summary-${n.uuid}`,
                    sx: Object.assign({
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: T ? "column" : "row",
                        width: "100%",
                        height: "100%",
                        position: "relative",
                        gap: 2,
                        cursor: "pointer",
                        backgroundColor: "atomicBase.primary.main",
                        "&:hover": {
                            backgroundColor: "atomicBase.primary.dark"
                        },
                        transition: "0.2s",
                        p: 2
                    }, s),
                    children: [(0, C.jsxs)(p.A, {
                        "data-test-id": `group-summary-${n.uuid}-account-info`,
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            minHeight: 45
                        },
                        children: [(0, C.jsx)(h.A, {
                            variant: b.G0.SUBTEXT_SECONDARY,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(x(n.name))
                            }
                        }), (0, C.jsx)(h.A, {
                            sx: {
                                color: "atomicBase.primary.contrastText"
                            },
                            variant: b.G0.BODY_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(n.ownerName)
                            }
                        }), (0, C.jsx)(h.A, {
                            variant: b.G0.SUBTEXT_SECONDARY,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(n.uuid)
                            }
                        })]
                    }), n.custodyProfileName && (0, C.jsxs)(p.A, {
                        "data-test-id": `group-summary-${n.uuid}-custodian-info`,
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            minHeight: 45
                        },
                        children: [(0, C.jsx)(h.A, {
                            variant: b.G0.SUBTEXT_SECONDARY,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml("Custodian: " + n.custodyProfileName)
                            }
                        }), n.externalCustodianName && (0, C.jsx)(h.A, {
                            variant: b.G0.SUBTEXT_SECONDARY,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml("Custodian A/C Alias: " + x(n.externalCustodianName))
                            }
                        })]
                    }), (0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex"
                        },
                        children: [(0, C.jsxs)(p.A, {
                            "data-test-id": `group-summary-${n.uuid}-all-total`,
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                flexDirection: "column",
                                borderLeft: T ? "none" : "1px solid",
                                borderColor: "atomicBase.grey.500",
                                p: T ? S.spacing(0, 1, 0, 0) : S.spacing(0, 1)
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.G0.SUBTEXT_SECONDARY,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(x("dashboard.label.totalBalance"))
                                }
                            }), (0, C.jsx)(h.A, {
                                sx: {
                                    color: "atomicBase.primary.contrastText"
                                },
                                variant: b.G0.BODY_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(null != (c = null == _ ? void 0 : _.totalCash) ? c : "")
                                }
                            })]
                        }), a !== A.ay.CRYPTO && (0, C.jsxs)(p.A, {
                            "data-test-id": `group-summary-${n.uuid}-fiat-total`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                borderLeft: "1px solid",
                                borderColor: "atomicBase.grey.500",
                                p: S.spacing(0, 1)
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.G0.SUBTEXT_SECONDARY,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(x("fees.multiSelect.fiatLabel"))
                                }
                            }), (0, C.jsx)(h.A, {
                                sx: {
                                    color: "atomicBase.primary.contrastText"
                                },
                                variant: b.G0.BODY_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(null == _ ? void 0 : _.fiatCash)
                                }
                            })]
                        }), a !== A.ay.FIAT && (0, C.jsxs)(p.A, {
                            "data-test-id": `group-summary-${n.uuid}-crypto-total`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                borderLeft: "1px solid",
                                borderColor: "atomicBase.grey.500",
                                p: S.spacing(0, 1)
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.G0.SUBTEXT_SECONDARY,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(x("fees.multiSelect.cryptoLabel"))
                                }
                            }), (0, C.jsx)(h.A, {
                                sx: {
                                    color: "atomicBase.primary.contrastText"
                                },
                                variant: b.G0.BODY_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(null != (m = null == _ ? void 0 : _.cryptoCash) ? m : "")
                                }
                            })]
                        })]
                    }), (0, C.jsx)(p.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "atomicBase.primary.contrastText",
                            position: "absolute",
                            top: 16,
                            right: 16
                        },
                        children: t ? (0, C.jsx)(Se.A, {
                            color: "inherit"
                        }) : (0, C.jsx)(je.A, {
                            color: "inherit"
                        })
                    })]
                })
            }

            function Te({
                children: t,
                isOpenByDefault: n,
                userSubaccount: i,
                groupMonetaryAccounts: a,
                currentCcyFilter: l,
                groupSummaryInfoStyles: o,
                collapsableGroupColspan: s,
                fieldToGroupSummary: r
            }) {
                const [d, c] = (0, f.useState)(n), u = (0, H.A)(), m = (0, J.A)(u.breakpoints.down("md"));
                return (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsx)(se.A, {
                        "data-test-id": `collapsable-group-head-wrapper-${i.uuid}`,
                        sx: {
                            backgroundColor: "atomicBase.primary.main",
                            "&:hover": {
                                backgroundColor: "atomicBase.primary.dark"
                            },
                            borderBottom: "2px solid atomicBase.primary.contrastText",
                            height: m ? 124 : 78
                        },
                        onClick: () => c(!d),
                        children: (0, C.jsx)(re.A, {
                            colSpan: s,
                            sx: {
                                width: {
                                    lg: 832,
                                    md: "calc(100vw - 48px - 32.1%)",
                                    sm: "calc(100vw - 32px)",
                                    xs: "100vw"
                                },
                                p: 0,
                                position: "absolute"
                            },
                            children: (0, C.jsx)(Ce, {
                                sx: o,
                                isOpen: d,
                                userSubaccount: i,
                                groupMonetaryAccounts: a,
                                currentCcyFilter: l,
                                fieldToGroupSummary: r
                            })
                        })
                    }), (0, C.jsx)(se.A, {
                        children: (0, C.jsx)(re.A, {
                            sx: {
                                p: 0
                            },
                            colSpan: s,
                            children: (0, C.jsx)(Ae.A, {
                                "data-test-id": `group-collapsable-rows-${i.uuid}`,
                                in: d,
                                timeout: "auto",
                                children: t
                            })
                        })
                    })]
                })
            }

            function Le({
                allowToSelectGroup: t,
                currentCcyFilter: n,
                currentPage: i,
                currencyStatic: a,
                columnWidth: o,
                fieldToGroupSummary: s,
                grabScrollProvider: r,
                headerItems: d,
                isTableOverflown: c,
                isSearchFilterApplied: m,
                portfolioViewContainerDisplayData: x,
                sx: y,
                tableContainerRef: f
            }) {
                const {
                    t: v
                } = (0, u.Bd)(), A = (0, H.A)();
                return (0, C.jsx)(p.A, {
                    sx: y,
                    children: (0, C.jsx)(be.A, {
                        ref: f,
                        sx: A.mixins.thinScrollbar,
                        component: ge.A,
                        children: (0, C.jsxs)(ye.A, {
                            "data-test-id": "holding-list",
                            "aria-label": "portfolio-accounts-table",
                            sx: {
                                borderCollapse: "separate"
                            },
                            children: [(0, C.jsx)(fe.A, {
                                "data-test-id": "portfolio-table-head",
                                sx: {
                                    cursor: "default"
                                },
                                children: (0, C.jsx)(se.A, {
                                    children: d.map((({
                                        key: t,
                                        titleKey: n,
                                        titleDescriptionKey: i,
                                        alignLeft: a,
                                        isDisplayedInMobileView: s,
                                        sx: r
                                    }) => {
                                        var d;
                                        return (0, C.jsxs)(re.A, {
                                            sx: Object.assign({
                                                display: {
                                                    minWidth: null != (d = o[t]) ? d : 110,
                                                    xs: s ? "table-cell" : "none",
                                                    md: "table-cell"
                                                },
                                                backgroundColor: "atomicBase.grey.900B",
                                                p: A.spacing(1, .5),
                                                border: "none",
                                                borderRadius: "0px"
                                            }, r),
                                            align: a ? "left" : "right",
                                            children: [(0, C.jsx)(h.A, {
                                                "data-test-id": `table-header-${t}`,
                                                component: "span",
                                                sx: {
                                                    height: 20,
                                                    color: "atomicBase.primary.contrastText"
                                                },
                                                variant: b.G0.BODY_BOLD,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(v(n))
                                                }
                                            }), i && (0, C.jsx)(l.m_, {
                                                iconColor: "secondary",
                                                iconSx: {
                                                    pb: 0,
                                                    pt: 0
                                                },
                                                children: (0, C.jsx)(h.A, {
                                                    sx: {
                                                        font: "inherit"
                                                    },
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml(v(i))
                                                    }
                                                })
                                            })]
                                        }, t)
                                    }))
                                })
                            }), (0, C.jsx)(ve.A, {
                                children: null == x ? void 0 : x.map((({
                                    userSubaccount: l,
                                    itemsDisplayInfo: u,
                                    groupMonetaryAccounts: x
                                }, h) => (0, C.jsx)(Te, {
                                    isOpenByDefault: 0 === h && !m && 1 === i,
                                    userSubaccount: l,
                                    groupMonetaryAccounts: x,
                                    currentCcyFilter: n,
                                    collapsableGroupColspan: d.length,
                                    fieldToGroupSummary: s,
                                    children: (0, C.jsx)(ye.A, {
                                        onMouseDown: r,
                                        sx: {
                                            ".MuiTableRow-root:active:hover": {
                                                cursor: c ? "grabbing" : "pointer"
                                            },
                                            borderCollapse: "separate"
                                        },
                                        children: (0, C.jsx)(ve.A, {
                                            children: u.map((n => (0, C.jsx)(me, {
                                                allowToSelectGroup: t,
                                                currencyStatic: a,
                                                displayInfo: n,
                                                userSubaccount: l,
                                                isContainerOverflown: c,
                                                columnWidth: o
                                            }, n.uuid)))
                                        })
                                    })
                                }, l.uuid)))
                            })]
                        })
                    })
                })
            }

            function we({
                allowToSelectGroup: t,
                filteredViewInfo: n,
                paginatedViewInfo: i,
                currentCcyFilter: a,
                currentViewFormat: l,
                isSearchFilterApplied: c,
                currentPage: u,
                sx: m
            }) {
                const x = (0, o.GV)(s.wb),
                    h = (0, o.GV)(r.j$),
                    p = (0, o.GV)(y.LF),
                    b = (0, o.GV)(d.PV),
                    g = (0, o.GV)(d.Jt),
                    {
                        tableContainerRef: f,
                        grabScrollProvider: v,
                        isTableOverflown: A
                    } = ae(l),
                    {
                        columnWidth: j,
                        fieldToGroupSummary: S,
                        headerItems: T,
                        portfolioViewContainerDisplayData: L
                    } = he(x, n, i, h, p, b, g, A);
                return (0, C.jsx)(Le, {
                    allowToSelectGroup: t,
                    currentCcyFilter: a,
                    currentPage: u,
                    currencyStatic: h,
                    columnWidth: j,
                    grabScrollProvider: v,
                    headerItems: T,
                    isTableOverflown: A,
                    isSearchFilterApplied: c,
                    portfolioViewContainerDisplayData: L,
                    sx: m,
                    tableContainerRef: f,
                    fieldToGroupSummary: S
                })
            }

            function Ie(t, n, i, a, l, o) {
                const s = (0, H.A)(),
                    {
                        baseCcy: r,
                        ccyProps: d
                    } = (0, f.useMemo)((() => {
                        var t;
                        return {
                            baseCcy: null != a ? a : A.$X.HKD,
                            ccyProps: null != (t = null == n ? void 0 : n.currencies) ? t : {}
                        }
                    }), [null == n ? void 0 : n.currencies, a]),
                    [c, u] = (0, f.useState)([]),
                    [m, x] = (0, f.useState)({}),
                    h = (0, f.useCallback)((t => Object.values(t).map((t => {
                        var n;
                        const {
                            ccy: a
                        } = t, o = null != (n = null == t ? void 0 : t.marginLoan) ? n : 0;
                        return {
                            uuid: t.uuid,
                            ccy: a,
                            fields: [{
                                field: "balance",
                                data: {
                                    isVisible: l,
                                    originalCcy: v.DW.convertToFormattedNumber(o, d[a].decimals),
                                    userCcy: le.S.isMarketRateValid(t.ccy, r, null != i ? i : {}) ? v.DW.currencyCode(r, le.S.convertCurrency(o, t.ccy, r, null != i ? i : {}), d[r].decimals) : oe,
                                    columnId: "marginLoan",
                                    sx: {
                                        "& span": {
                                            fontWeight: 700
                                        },
                                        pr: 2
                                    }
                                }
                            }]
                        }
                    }))), [r, d, i, l]),
                    p = (0, f.useCallback)((t => {
                        const n = [];
                        t.forEach((({
                            accounts: i,
                            accountGroup: a
                        }, l) => {
                            n.push({
                                userSubaccount: a,
                                groupMonetaryAccounts: t[null != l ? l : 0].accounts,
                                itemsDisplayInfo: h(i)
                            })
                        }));
                        const i = n.map((t => t.itemsDisplayInfo)).reduce(((t, n) => [...t, ...n]), []).map((t => t.fields.filter((({
                            data: t
                        }) => t.isVisible)).map((({
                            data: t
                        }) => t.originalCcy))), []).reduce(((t, n) => [...t, ...n]), []);
                        let a = "";
                        i.forEach((t => {
                            t.length >= a.length && (a = t)
                        })), u(n), x({
                            marginLoan: Math.ceil(7.5 * a.length)
                        })
                    }), [h]);
                (0, f.useEffect)((() => {
                    t && p(t)
                }), [t, p]);
                return {
                    columnWidth: m,
                    fieldToGroupSummary: "marginLoan",
                    headerItems: (0, f.useMemo)((() => [{
                        isVisible: !0,
                        key: "ccy",
                        titleKey: "dashboard.label.outstanding_loan",
                        titleDescriptionKey: "dashboard.label.outstanding_loan.description",
                        alignLeft: !0,
                        isDisplayedInMobileView: !0,
                        sx: Object.assign({
                            width: Math.max(ce + ue, 200),
                            minWidth: Math.max(ce + ue, 200),
                            p: s.spacing(0, 0, 0, 2)
                        }, o ? s.mixins.portfolioTableStickyCell : {})
                    }, {
                        isVisible: l,
                        key: "marginLoan",
                        titleKey: "dashboard.label.loan",
                        titleDescriptionKey: "dashboard.label.loan.description",
                        isDisplayedInMobileView: l,
                        sx: {
                            pr: 2
                        }
                    }].filter((t => t.isVisible))), [o, s, l]),
                    portfolioViewContainerDisplayData: c
                }
            }

            function _e({
                allowToSelectGroup: t,
                filteredViewInfo: n,
                currentCcyFilter: i,
                currentViewFormat: a,
                isSearchFilterApplied: l,
                currentPage: s,
                sx: c
            }) {
                const u = (0, o.GV)(r.j$),
                    m = (0, o.GV)(y.LF),
                    x = (0, o.GV)(d.PV),
                    h = (0, o.GV)(d.Jt),
                    {
                        tableContainerRef: p,
                        grabScrollProvider: b,
                        isTableOverflown: g
                    } = ae(a),
                    {
                        columnWidth: f,
                        fieldToGroupSummary: v,
                        headerItems: A,
                        portfolioViewContainerDisplayData: j
                    } = Ie(n, u, m, x, h, g);
                return (0, C.jsx)(Le, {
                    allowToSelectGroup: t,
                    currentCcyFilter: i,
                    currentPage: s,
                    currencyStatic: u,
                    columnWidth: f,
                    grabScrollProvider: b,
                    headerItems: A,
                    isTableOverflown: g,
                    isSearchFilterApplied: l,
                    portfolioViewContainerDisplayData: j,
                    sx: c,
                    tableContainerRef: p,
                    fieldToGroupSummary: v
                })
            }

            function Ee({
                children: t,
                isOpenedByDefault: n,
                userSubaccount: i,
                groupMonetaryAccounts: a,
                currentCcyFilter: l,
                fieldToGroupSummary: o
            }) {
                const [s, r] = (0, f.useState)(n), d = (0, H.A)(), c = (0, J.A)(d.breakpoints.down("sm"));
                return (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsx)(p.A, {
                        "data-test-id": "card-group-header",
                        sx: {
                            backgroundColor: "atomicBase.primary.main",
                            "&:hover": {
                                backgroundColor: "atomicBase.primary.dark"
                            },
                            borderBottom: "2px solid atomicBase.primary.contrastText",
                            borderRadius: c ? 0 : 1,
                            mb: 2
                        },
                        onClick: () => r(!s),
                        children: (0, C.jsx)(Ce, {
                            sx: {
                                borderRadius: c ? 0 : 1
                            },
                            isOpen: s,
                            userSubaccount: i,
                            groupMonetaryAccounts: a,
                            currentCcyFilter: l,
                            fieldToGroupSummary: o
                        })
                    }), (0, C.jsx)(p.A, {
                        "data-test-id": "cards-group",
                        children: (0, C.jsx)(Ae.A, {
                            in: s,
                            timeout: "auto",
                            children: t
                        })
                    })]
                })
            }

            function De({
                allowToSelectGroup: t,
                userSubaccount: n,
                currencyStatic: i,
                displayInfo: a
            }) {
                var r;
                const {
                    ccy: c,
                    uuid: u
                } = a, g = null != (r = null == i ? void 0 : i.currencies) ? r : {}, y = (0, J.A)("(max-width: 1100px) and (min-width: 990px), (max-width: 750px)"), f = (0, o.GV)(s.Gt), A = (0, o.GV)(d.$u), {
                    selectGroupItem: j,
                    ccyIcon: S,
                    cardCells: T,
                    displayedCellsByFields: L
                } = de({
                    allowToSelectGroup: t,
                    userSubaccount: n,
                    ccyProps: g,
                    displayInfo: a,
                    userInfo: A
                });
                return (0, C.jsxs)(m.A, {
                    "data-test-id": `card-${u}`,
                    sx: Object.assign({
                        boxSizing: "border-box",
                        flexGrow: 1,
                        width: y ? "100%" : "48%",
                        display: "flex",
                        flexDirection: "column",
                        p: 2,
                        borderTop: "4px solid",
                        borderColor: `${v.TZ.getHexFromString(c)}`,
                        borderRadius: 1
                    }, t ? {
                        cursor: "pointer"
                    } : {}, {
                        boxShadow: (null == f ? void 0 : f.itemUuid) === u ? 6 : 1,
                        zIndex: 0,
                        "&:hover": {
                            zIndex: 500,
                            boxShadow: (null == f ? void 0 : f.itemUuid) === u ? 6 : 3
                        }
                    }),
                    onClick: j,
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            mb: T.length > 0 ? 2 : 0
                        },
                        children: [(0, C.jsx)(p.A, {
                            "data-test-id": `currency-${u}`,
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mr: 2,
                                width: b.Ev.XL,
                                height: b.Ev.XL,
                                backgroundColor: "atomicBase.grey.50",
                                borderRadius: 50
                            },
                            children: (0, C.jsx)(F.A, {
                                component: "img",
                                sx: {
                                    maxWidth: b.Ev.L,
                                    maxHeight: b.Ev.L
                                },
                                image: S
                            })
                        }), (0, C.jsxs)(p.A, {
                            "data-test-id": `${u}-total`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                flexGrow: 1,
                                justifyContent: "center"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.G0.BODY_BOLD,
                                children: `${L.balance.originalCcy} ${c}`
                            }), a.distribution && (0, C.jsx)(h.A, {
                                variant: b.G0.SUBTEXT_SECONDARY,
                                children: v.DW.percent(a.distribution, 2)
                            })]
                        })]
                    }), T.length > 0 && (0, C.jsx)(x.A, {
                        sx: {
                            display: "flex",
                            flexWrap: "wrap",
                            p: 0,
                            gap: 2
                        },
                        children: T.map((t => (0, C.jsxs)(p.A, {
                            "data-test-id": t.dataTestId,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                width: y ? "30%" : "45%",
                                minWidth: "fit-content"
                            },
                            children: [(0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "row",
                                    mb: 1
                                },
                                children: [(0, C.jsx)(h.A, {
                                    variant: b.G0.SUBTEXT_SECONDARY,
                                    sx: {
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: t.label
                                }), t.descriptionLabel && (0, C.jsx)(l.m_, {
                                    iconSize: b.Ev.XS,
                                    iconSx: {
                                        p: 0,
                                        pl: 1,
                                        pr: 1,
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: t.descriptionLabel
                                })]
                            }), (0, C.jsx)(h.A, {
                                variant: b.G0.BODY_REGULAR,
                                children: t.value
                            }), (0, C.jsx)(h.A, {
                                variant: b.G0.SUBTEXT_SECONDARY,
                                children: t.subValue
                            })]
                        }, t.dataTestId)))
                    })]
                })
            }

            function Be({
                allowToSelectGroup: t,
                currentCcyFilter: n,
                currentPage: i,
                currencyStatic: a,
                fieldToGroupSummary: l,
                isSearchFilterApplied: o,
                portfolioViewContainerDisplayData: s,
                sx: r
            }) {
                const d = (0, H.A)(),
                    c = (0, J.A)(d.breakpoints.down("sm"));
                return (0, C.jsx)(p.A, {
                    sx: Object.assign({}, r),
                    children: null == s ? void 0 : s.map((({
                        userSubaccount: s,
                        itemsDisplayInfo: r,
                        groupMonetaryAccounts: d
                    }, u) => (0, C.jsx)(Ee, {
                        isOpenedByDefault: 0 === u && !o && 1 === i,
                        userSubaccount: s,
                        groupMonetaryAccounts: d,
                        currentCcyFilter: n,
                        fieldToGroupSummary: l,
                        children: (0, C.jsx)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                gap: 1.5,
                                px: c ? 2 : 0,
                                mb: 2
                            },
                            children: r.map((n => (0, C.jsx)(De, {
                                allowToSelectGroup: t,
                                currencyStatic: a,
                                displayInfo: n,
                                userSubaccount: s,
                                isMobileView: c
                            }, n.uuid)))
                        })
                    }, s.uuid)))
                })
            }

            function Oe({
                allowToSelectGroup: t,
                filteredViewInfo: n,
                paginatedViewInfo: i,
                currentCcyFilter: a,
                isSearchFilterApplied: l,
                currentPage: c,
                sx: u
            }) {
                const m = (0, o.GV)(s.wb),
                    x = (0, o.GV)(r.j$),
                    h = (0, o.GV)(y.LF),
                    p = (0, o.GV)(d.PV),
                    b = (0, o.GV)(d.Jt),
                    {
                        fieldToGroupSummary: g,
                        portfolioViewContainerDisplayData: f
                    } = he(m, n, i, x, h, p, b);
                return (0, C.jsx)(Be, {
                    allowToSelectGroup: t,
                    currentCcyFilter: a,
                    currentPage: c,
                    currencyStatic: x,
                    isSearchFilterApplied: l,
                    portfolioViewContainerDisplayData: f,
                    sx: u,
                    fieldToGroupSummary: g
                })
            }

            function Me({
                allowToSelectGroup: t,
                filteredViewInfo: n,
                currentCcyFilter: i,
                isSearchFilterApplied: a,
                currentPage: l,
                sx: s
            }) {
                const c = (0, o.GV)(r.j$),
                    u = (0, o.GV)(y.LF),
                    m = (0, o.GV)(d.PV),
                    x = (0, o.GV)(d.Jt),
                    {
                        fieldToGroupSummary: h,
                        portfolioViewContainerDisplayData: p
                    } = Ie(n, c, u, m, x);
                return (0, C.jsx)(Be, {
                    allowToSelectGroup: t,
                    currentCcyFilter: i,
                    currentPage: l,
                    currencyStatic: c,
                    isSearchFilterApplied: a,
                    portfolioViewContainerDisplayData: p,
                    sx: s,
                    fieldToGroupSummary: h
                })
            }
            const Ne = 5;
            let ke = function(t) {
                return t.ASSETS = "ASSETS", t.LOANS = "LOANS", t
            }({});

            function Ve() {
                const {
                    t
                } = (0, u.Bd)(), {
                    ccyTypeFilter: n,
                    setCcyTypeFilter: i,
                    filterByCcy: a,
                    filterLoansByCcy: l
                } = function() {
                    const t = (0, o.GV)(r.ad),
                        [n, i] = (0, f.useState)(A.ay.ALL),
                        a = (0, f.useCallback)(((n, i) => i === A.ay.ALL ? n : n.map((({
                            accounts: n,
                            accountGroup: a
                        }) => ({
                            accounts: Object.fromEntries(Object.entries(n).filter((([, n]) => !!t && t[n.ccy] === i))),
                            accountGroup: a
                        })))), [t]),
                        l = (0, f.useCallback)(((t, n, i) => a(t, n).map((({
                            accounts: t,
                            accountGroup: n
                        }) => ({
                            accounts: Object.fromEntries(Object.entries(t).filter((([t, {
                                marginLoan: n
                            }]) => i && 0 !== n))),
                            accountGroup: n
                        })))), [a]);
                    return {
                        ccyTypeFilter: n,
                        setCcyTypeFilter: i,
                        filterByCcy: a,
                        filterLoansByCcy: l
                    }
                }(), {
                    portfolioViewType: s,
                    setPortfolioViewType: c
                } = function() {
                    const [t, n] = (0, f.useState)(ke.ASSETS);
                    return {
                        portfolioViewType: t,
                        setPortfolioViewType: n
                    }
                }(), [m, x] = (0, f.useState)([]), {
                    currentPage: h,
                    goToPage: p,
                    getCurrentPage: b,
                    calculateDistributionForPage: g,
                    totalNumberOfPages: v
                } = function({
                    searchAccounts: t
                }) {
                    const [n, i] = (0, f.useState)(1), [a, l] = (0, f.useState)(0), s = (0, o.GV)(d.qp), r = (0, o.GV)(y.LF);
                    (0, f.useEffect)((() => {
                        s && (l(Math.ceil(((null == t ? void 0 : t.length) || s.length) / Ne)), i(1))
                    }), [s, t]);
                    const c = (0, f.useCallback)(((t, n) => null == t ? void 0 : t.slice((n - 1) * Ne, n * Ne)), []);
                    return {
                        currentPage: n,
                        calculateDistributionForPage: (0, f.useCallback)((t => j.e.populateGroupedMonetaryAccountsWithIndividualDistribution(t, r)), [r]),
                        totalNumberOfPages: a,
                        goToPage: t => {
                            i(t)
                        },
                        getCurrentPage: c
                    }
                }({
                    searchAccounts: m
                }), S = (0, o.GV)(d.qp), C = (0, o.GV)(d.T0), T = (0, o.GV)(d.xq), L = (0, o.GV)(d.Jt), [w, I] = (0, f.useState)(null), [_, E] = (0, f.useState)(null), [D, B] = (0, f.useState)(null), [O, M] = (0, f.useState)([]);
                return (0, f.useEffect)((() => {
                    if (T) {
                        const t = b(m.length && m || S || T, h),
                            n = g(t);
                        I(n)
                    }
                }), [S, T, m, h, b, g]), (0, f.useEffect)((() => {
                    w && (E(a(w, n)), B(l(w, n, L)))
                }), [n, a, l, L, w]), {
                    filteredViewInfo: _,
                    filteredLoansViewInfo: D,
                    paginatedViewInfo: w,
                    currentPage: h,
                    goToPage: p,
                    totalNumberOfPages: v,
                    ccyTypeFilter: n,
                    setCcyTypeFilter: i,
                    searchAccounts: m,
                    setSearchAccounts: x,
                    portfolioViewType: s,
                    setPortfolioViewType: c,
                    setPortfolioData: M,
                    handleDownloadCSV: () => {
                        var n;
                        const i = null == (n = O.find((t => t.userSubaccount.uuid === (null == C ? void 0 : C.uuid)))) ? void 0 : n.itemsDisplayInfo,
                            a = [];
                        if (i && i.length > 0) {
                            const n = ["portfolio", ...i[0].fields.map((t => t.field))];
                            a.push(t("csv.title.currency"));
                            const l = n.map((n => t(`portfolio.header.${n}`)));
                            a.push(l.join(","));
                            for (const o of i) {
                                const i = [o.ccy.toString()];
                                n.slice(1).forEach((n => {
                                    const a = o.fields.find((t => t.field === n));
                                    i.push((null == a ? void 0 : a.data.value) + (null != a && a.data.ccy ? " " + t("ccy.label." + (null == a ? void 0 : a.data.ccy)) : ""))
                                }));
                                const l = i.map((t => "string" == typeof t ? `"${t}"` : t));
                                a.push(l.join(","))
                            }
                        }
                        const l = a.join("\n"),
                            o = new Blob([l], {
                                type: "text/csv;charset=utf-8;"
                            }),
                            s = URL.createObjectURL(o),
                            r = document.createElement("a");
                        r.href = s, r.setAttribute("download", t("csv.name.assetholdings") + ".csv"), r.style.display = "none", document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(s)
                    }
                }
            }
            var Re = i(26769),
                Ge = i(78261);

            function He({
                ccyTypeFilter: t,
                setCcyTypeFilter: n,
                sx: i
            }) {
                const {
                    t: a
                } = (0, u.Bd)(), l = (0, H.A)(), {
                    handleOnChange: o
                } = function(t) {
                    return {
                        handleOnChange: (0, f.useCallback)((n => {
                            const i = n.target.value;
                            i && t(i)
                        }), [t])
                    }
                }(n);
                return (0, C.jsxs)(Re.A, {
                    "data-test-id": "ccy-type-filter-switch",
                    value: t,
                    onChange: o,
                    sx: Object.assign({
                        "&.MuiOutlinedInput-root": Object.assign({}, l.typography.BODY_BOLD, {
                            minWidth: 170,
                            textTransform: "capitalize",
                            border: "none",
                            borderRadius: 0,
                            height: 54,
                            padding: {
                                xs: l.spacing(0, .25),
                                md: l.spacing(0, 1),
                                lg: l.spacing(0, 2)
                            },
                            whiteSpace: "nowrap"
                        }),
                        ".MuiOutlinedInput-notchedOutline": {
                            border: "none"
                        },
                        "& .MuiSelect-icon": {
                            mr: l.spacing(1)
                        }
                    }, i),
                    children: [(0, C.jsx)(Ge.A, {
                        "data-test-id": "all-currencies-switch",
                        value: A.ay.ALL,
                        children: (0, C.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a("portfolio.accountsViewControls.ccyTypeFilter.all"))
                            }
                        })
                    }), (0, C.jsx)(Ge.A, {
                        "data-test-id": "fiat-currencies-switch",
                        value: A.ay.FIAT,
                        children: (0, C.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a("portfolio.accountsViewControls.ccyTypeFilter.fiat"))
                            }
                        })
                    }), (0, C.jsx)(Ge.A, {
                        "data-test-id": "crypto-currencies-switch",
                        value: A.ay.CRYPTO,
                        children: (0, C.jsx)(h.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a("portfolio.accountsViewControls.ccyTypeFilter.crypto"))
                            }
                        })
                    })]
                })
            }

            function Ue({
                portfolioViewType: t,
                setPortfolioViewType: n,
                sx: i
            }) {
                const {
                    t: a
                } = (0, u.Bd)(), l = (0, H.A)(), o = (0, J.A)("(max-width:760px)"), {
                    handleOnChange: s
                } = function(t) {
                    return {
                        handleOnChange: (0, f.useCallback)(((n, i) => {
                            i && t(i)
                        }), [t])
                    }
                }(n);
                return (0, C.jsxs)(Z.A, {
                    "data-test-id": "type-filter-switch",
                    sx: Object.assign({
                        ".MuiToggleButton-root": Object.assign({}, l.typography.BODY_BOLD, {
                            width: o ? "calc(100% / 2)" : "unset",
                            textTransform: "capitalize",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "none",
                            height: 54,
                            padding: {
                                xs: l.spacing(0, 4),
                                md: l.spacing(0, 2),
                                lg: l.spacing(0, 4)
                            }
                        }),
                        ".MuiToggleButton-root.Mui-selected": {
                            backgroundColor: "atomicBase.grey.50",
                            borderBottom: "2px solid",
                            borderBottomColor: "atomicBase.success.dark"
                        },
                        ".MuiToggleButton-root:last-child": {
                            borderRadius: 0,
                            padding: l.spacing(0, o ? .5 : 2)
                        },
                        whiteSpace: "nowrap"
                    }, i),
                    value: t,
                    exclusive: !0,
                    onChange: s,
                    children: [(0, C.jsx)(Q.A, {
                        "data-test-id": "assets-type-switch",
                        value: ke.ASSETS,
                        children: a("portfolio.accountsViewControls.portfolioTypes.assets")
                    }), (0, C.jsx)(Q.A, {
                        "data-test-id": "loans-type-switch",
                        value: ke.LOANS,
                        children: a("portfolio.accountsViewControls.portfolioTypes.loans")
                    })]
                })
            }
            var Fe = i(52154),
                Pe = i(79792),
                $e = i(42728),
                We = i(15368),
                ze = i(81453),
                Ke = i(55547),
                Ye = i(94260),
                Xe = i(96300);

            function Je({
                searchAccounts: t,
                setSearchAccounts: n,
                sx: i
            }) {
                const {
                    t: a
                } = (0, u.Bd)(), s = (0, H.A)(), r = (0, J.A)("(max-width:760px)"), c = (0, o.GV)(d.qp), [m, x] = (0, f.useState)(!1), [y, v] = (0, f.useState)([]), A = (0, f.useRef)(null);
                return (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsx)(p.A, {
                        sx: {
                            m: r ? 0 : s.spacing(0, 2.5),
                            display: "flex",
                            width: 1,
                            ".MuiAutocomplete-root.Mui-focused": {
                                ".MuiAutocomplete-tag": Object.assign({}, r ? {} : {
                                    display: "none"
                                })
                            },
                            ".MuiAutocomplete-tag": {
                                maxWidth: "60%!important",
                                textOverflow: "ellipsis",
                                overflow: "hidden"
                            }
                        },
                        children: (0, C.jsx)(Fe.A, {
                            PopperComponent: t => (0, C.jsx)(Pe.A, Object.assign({}, t, {
                                sx: {
                                    "&.MuiAutocomplete-popper": {
                                        zIndex: 2
                                    }
                                }
                            })),
                            value: y,
                            readOnly: r,
                            sx: Object.assign({
                                width: 1,
                                ".MuiInput-root::before": {
                                    borderBottom: r ? `2px solid ${s.palette.atomicBase.grey[100]}` : "1px solid atomicBase.primary.main"
                                },
                                ".MuiInput-root": {
                                    maxHeight: r ? 56 : 46,
                                    height: r ? 56 : 46,
                                    width: 1,
                                    flexWrap: "nowrap",
                                    overflow: "hidden",
                                    p: r ? s.spacing(2.25, 2) : "unset"
                                },
                                ".MuiAutocomplete-endAdornment": {
                                    backgroundColor: "atomicBase.background.main",
                                    padding: r ? s.spacing(.5, 2) : .5,
                                    top: "unset"
                                }
                            }, i),
                            onClose: () => {
                                setTimeout((() => {
                                    var t;
                                    n(y), null == A || null == (t = A.current) || t.blur()
                                }), 100)
                            },
                            onChange: (t, i, a) => {
                                "selectOption" === a || "removeOption" === a ? i.length ? v(i) : v([]) : "clear" === a && setTimeout((() => {
                                    n([]), v([])
                                }), 100)
                            },
                            multiple: !0,
                            includeInputInList: !0,
                            limitTags: 1,
                            disableCloseOnSelect: !0,
                            options: null != c ? c : [],
                            getOptionLabel: t => t.accountGroup.ownerName,
                            renderTags: (t, n) => t.map(((t, i) => (0, C.jsx)(h.A, Object.assign({}, n({
                                index: i
                            }), {
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t.accountGroup.ownerName + ", ")
                                }
                            })))),
                            renderOption: (t, n, {
                                selected: i
                            }) => (0, f.createElement)($e.Ay, Object.assign({}, t, {
                                key: n.accountGroup.uuid
                            }), (0, C.jsx)(We.A, {
                                icon: (0, C.jsx)(Ye.A, {
                                    fontSize: "small"
                                }),
                                checkedIcon: (0, C.jsx)(Xe.A, {
                                    fontSize: "small"
                                }),
                                style: {
                                    marginRight: 8
                                },
                                checked: i
                            }), (0, C.jsx)(ze.A, {
                                disableTypography: !0,
                                primary: (0, C.jsx)(h.A, {
                                    variant: b.G0.BODY_REGULAR,
                                    sx: {
                                        mb: .25
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(n.accountGroup.ownerName)
                                    }
                                }),
                                secondary: (0, C.jsx)(h.A, {
                                    component: "p",
                                    variant: b.G0.SUBTEXT_SECONDARY,
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(a(n.accountGroup.name))
                                    }
                                })
                            })),
                            renderInput: t => (0, C.jsx)(Ke.A, Object.assign({}, t, {
                                inputRef: A,
                                sx: {
                                    "& .MuiFilledInput-root": {
                                        backgroundColor: "transparent",
                                        p: 0
                                    },
                                    "& .MuiInput-root": {
                                        pr: "0!important"
                                    },
                                    "& .MuiInput-input": Object.assign({
                                        pb: 1.75
                                    }, s.typography.BODY_REGULAR)
                                },
                                variant: "standard",
                                placeholder: a("subaccount.change.account"),
                                InputLabelProps: {
                                    shrink: !0
                                },
                                onClick: () => {
                                    r && x(!0)
                                }
                            }))
                        })
                    }), (0, C.jsx)(l.Do, {
                        isOpen: m,
                        onClose: () => {
                            x(!1)
                        },
                        preselectedAccounts: t,
                        multiselectAccounts: c,
                        onMultiselectClose: t => {
                            v(t), setTimeout((() => {
                                n(t)
                            }), 100)
                        }
                    })]
                })
            }

            function qe({
                ccyTypeFilter: t,
                setCcyTypeFilter: n,
                searchAccounts: i,
                setSearchAccounts: l,
                viewFormat: r,
                setViewFormat: c,
                portfolioViewType: u,
                setPortfolioViewType: x
            }) {
                const h = (0, H.A)(),
                    p = (0, J.A)("(max-width:760px)"),
                    b = (0, o.GV)(s.wb),
                    g = (0, o.GV)(d.Jt),
                    y = (0, o.GV)(d.p6);
                return (0, C.jsxs)(m.A, {
                    "data-test-id": "portfolio-view-controls",
                    sx: {
                        display: "flex",
                        width: "100%",
                        justifyContent: "space-between",
                        flexDirection: p ? "column" : "row",
                        m: h.spacing(3, 0)
                    },
                    children: [(0, C.jsxs)(a.Ay, {
                        sx: {
                            alignItems: "center",
                            display: "flex",
                            flexDirection: p ? "column" : "row",
                            justifyContent: "flex-start"
                        },
                        children: [g && (0, C.jsx)(Ue, {
                            portfolioViewType: u,
                            setPortfolioViewType: x,
                            sx: Object.assign({
                                ".MuiToggleButton-root:last-child": {
                                    borderRight: p ? "unset" : `2px solid ${h.palette.atomicBase.grey[100]}`
                                },
                                ".MuiToggleButtonGroup-grouped": {
                                    borderBottom: p ? `2px solid ${h.palette.atomicBase.grey[100]}` : "unset",
                                    borderRadius: 0
                                }
                            }, p ? {
                                width: "100%"
                            } : {})
                        }), !(null != b && b.isCustodyOnly) && (0, C.jsx)(He, {
                            ccyTypeFilter: t,
                            setCcyTypeFilter: n,
                            sx: Object.assign({
                                "&.MuiInputBase-root": {
                                    borderRight: p || !y ? "unset" : `2px solid ${h.palette.atomicBase.grey[100]}`
                                }
                            }, p ? {
                                width: 1
                            } : {})
                        })]
                    }), y && (0, C.jsx)(Je, {
                        searchAccounts: i,
                        setSearchAccounts: l
                    }), (0, C.jsx)(ie, {
                        viewFormat: r,
                        setViewFormat: c
                    })]
                })
            }
            var Ze = i(94144),
                Qe = i(39748),
                et = i(79433);

            function tt({
                sx: t
            }) {
                const {
                    t: n
                } = (0, u.Bd)(), i = (0, H.A)(), a = (0, J.A)(i.breakpoints.down("sm")), l = (0, o.GV)(s.Gt), b = (0, o.GV)(d.$u), y = (0, o.GV)(r.j$), A = (0, o.GV)(s.Wp), {
                    accountActionButtons: j,
                    onAccountActionButtonClick: S
                } = function({
                    selectedGroupItem: t,
                    tradingButtonsConfig: n,
                    userInfo: i,
                    currencyStatic: a
                }) {
                    const {
                        t: l
                    } = (0, u.Bd)(), r = (0, o.jL)(), {
                        selectSubaccount: d
                    } = (0, c.aN)(), m = (0, Qe.Zp)(), x = (0, f.useMemo)((() => {
                        const n = null == t ? void 0 : t.userSubaccount.ownerProfile;
                        return {
                            depositRestriction: (null == i ? void 0 : i.depositRestricted) || (null == n ? void 0 : n.depositRestricted) || (null == t ? void 0 : t.userSubaccount.depositRestricted),
                            withdrawalRestriction: (null == i ? void 0 : i.withdrawalRestricted) || (null == n ? void 0 : n.withdrawalRestricted) || (null == t ? void 0 : t.userSubaccount.withdrawalRestricted),
                            tradeRestriction: (null == i ? void 0 : i.tradeRestricted) || (null == n ? void 0 : n.tradeRestricted) || (null == t ? void 0 : t.userSubaccount.tradeRestricted),
                            leverageRestriction: (null == i ? void 0 : i.leverageRestricted) || (null == n ? void 0 : n.leverageRestricted) || (null == t ? void 0 : t.userSubaccount.leverageRestricted),
                            rfqRestriction: (null == i ? void 0 : i.rfqRestricted) || (null == n ? void 0 : n.rfqRestricted) || (null == t ? void 0 : t.userSubaccount.rfqRestricted)
                        }
                    }), [null == t ? void 0 : t.userSubaccount.ownerProfile, null == t ? void 0 : t.userSubaccount.depositRestricted, null == t ? void 0 : t.userSubaccount.withdrawalRestricted, null == t ? void 0 : t.userSubaccount.rfqRestricted, null == t ? void 0 : t.userSubaccount.leverageRestricted, null == t ? void 0 : t.userSubaccount.tradeRestricted, null == i ? void 0 : i.depositRestricted, null == i ? void 0 : i.leverageRestricted, null == i ? void 0 : i.tradeRestricted, null == i ? void 0 : i.withdrawalRestricted, null == i ? void 0 : i.rfqRestricted]), h = (0, f.useMemo)((() => {
                        var n;
                        return !(null == t || !t.ccy) && (null == a || null == (n = a.currencies) ? void 0 : n[null == t ? void 0 : t.ccy].engineSettings.depositsEnabled)
                    }), [a, t]), p = (0, f.useMemo)((() => {
                        var n;
                        return !(null == t || !t.ccy) && (null == a || null == (n = a.currencies) ? void 0 : n[null == t ? void 0 : t.ccy].engineSettings.withdrawalsEnabled)
                    }), [a, t]);
                    return {
                        accountActionButtons: (0, f.useMemo)((() => {
                            var a, o, s;
                            return [{
                                isVisible: (null == n ? void 0 : n.showDeposit) && (!t || et.HR.subaccountHasPermission(t.userSubaccount, v.zj.DEPOSIT)),
                                isDisabled: !(t && h) || (null == x ? void 0 : x.depositRestriction),
                                navigateTo: `${k.GJ[k.pS.FUNDS].path}?ccy=${null==t?void 0:t.ccy}`,
                                titleKey: l("dashboard.button.deposit").toUpperCase(),
                                fundsAction: O.v2.DEPOSIT
                            }, {
                                isVisible: (null == n ? void 0 : n.showWithdraw) && (!t || et.HR.subaccountHasPermission(t.userSubaccount, v.zj.INITIATE_WITHDRAWAL)),
                                isDisabled: !(t && p) || (null == x ? void 0 : x.withdrawalRestriction),
                                navigateTo: `${k.GJ[k.pS.FUNDS].path}?ccy=${null==t?void 0:t.ccy}`,
                                titleKey: l("dashboard.button.withdraw").toUpperCase(),
                                fundsAction: O.v2.WITHDRAWAL
                            }, {
                                isVisible: (null == n ? void 0 : n.showTransferFunds) && (!t || et.HR.subaccountHasAnyOfPermissions(t.userSubaccount, [v.zj.CROSS_ACCOUNT_TRANSFER, v.zj.INTERNAL_TRANSFER])),
                                isDisabled: !t,
                                navigateTo: `${k.GJ[k.pS.FUNDS].path}?ccy=${null==t?void 0:t.ccy}`,
                                titleKey: l("transfer.funds.label").toUpperCase(),
                                fundsAction: O.v2.TRANSFER
                            }, {
                                isVisible: (null == n ? void 0 : n.showExchange) && (!t || et.HR.subaccountHasAnyOfPermissions(t.userSubaccount, [v.zj.TRADE_CANCEL_ORDER, v.zj.TRADE_PLACE_ORDER])),
                                isDisabled: !t || (null == x ? void 0 : x.tradeRestriction) || (null == (a = t.userSubaccount.ownerProfile) ? void 0 : a.isCustodyOnly) || (null == i ? void 0 : i.isCustodyOnly) || (null == (o = t.userSubaccount.ownerProfile) ? void 0 : o.tradeRestricted),
                                navigateTo: k.GJ[k.pS.TRADE].path,
                                titleKey: l("dashboard.label.exchange").toUpperCase()
                            }, {
                                isVisible: null == n ? void 0 : n.showLeverage,
                                isDisabled: !t || (null == x ? void 0 : x.leverageRestriction),
                                navigateTo: k.GJ[k.pS.LEVERAGE].path,
                                titleKey: l("dashboard.label.leverage").toUpperCase()
                            }, {
                                isVisible: null == n ? void 0 : n.showBuy,
                                isDisabled: !t,
                                navigateTo: k.GJ[k.pS.TRADE].path,
                                titleKey: l("dashboard.button.buy").toUpperCase()
                            }, {
                                isVisible: (null == n ? void 0 : n.showBuySell) && (!t || et.HR.subaccountHasPermission(t.userSubaccount, v.zj.RFQ_DEAL)),
                                isDisabled: !t || (null == (s = t.userSubaccount.ownerProfile) ? void 0 : s.isCustodyOnly) || (null == i ? void 0 : i.isCustodyOnly) || (null == x ? void 0 : x.rfqRestriction),
                                navigateTo: k.GJ[k.pS.BUY_SELL].path,
                                titleKey: l("dashboard.button.buysell")
                            }, {
                                isVisible: null == n ? void 0 : n.showCashOut,
                                isDisabled: !t,
                                navigateTo: k.GJ[k.pS.CASH_OUT].path,
                                titleKey: l("dashboard.button.cashOut").toUpperCase()
                            }].filter((t => t.isVisible))
                        }), [n, t, h, x, l, p, null == i ? void 0 : i.isCustodyOnly]),
                        onAccountActionButtonClick: (0, f.useCallback)(((n, i) => {
                            t && (d(t.userSubaccount), r((0, Ze._R)(null == t ? void 0 : t.ccy)), r((0, s.q7)(void 0)), m(i), r((0, B.M9)(n)))
                        }), [r, m, d, t])
                    }
                }({
                    selectedGroupItem: l,
                    tradingButtonsConfig: A,
                    userInfo: b,
                    currencyStatic: y
                });
                return j.length ? (0, C.jsx)(m.A, {
                    sx: t,
                    children: (0, C.jsx)(x.A, {
                        sx: {
                            display: "flex",
                            flexDirection: a ? "column" : "row",
                            alignItems: "center"
                        },
                        children: (0, C.jsx)(p.A, {
                            "data-test-id": "trading-related-area",
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                width: "80%",
                                m: "auto"
                            },
                            children: j.map((({
                                isDisabled: t,
                                navigateTo: a,
                                titleKey: l,
                                fundsAction: o
                            }, s) => (0, C.jsx)(U.A, {
                                "data-test-id": n(l).replace(/\s+/g, "-").toLowerCase(),
                                disabled: t,
                                sx: Object.assign({}, i.mixins.portfolioActionsButton, {
                                    mb: 1,
                                    ".MuiButton-root:last-child": {
                                        mb: 0
                                    },
                                    textTransform: "none"
                                }),
                                onClick: () => S(null != o ? o : null, a),
                                variant: "contained",
                                children: (0, C.jsx)(h.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(l)
                                    }
                                })
                            }, s)))
                        })
                    })
                }) : null
            }

            function nt({
                sx: t
            }) {
                const {
                    t: n
                } = (0, u.Bd)(), i = (0, H.A)(), a = (0, c.wT)({
                    label: n("dashboard.quick.tip.label"),
                    tipOne: n("dashboard.quick.tip.one"),
                    tipTwo: n("dashboard.quick.tip.two")
                });
                return (0, C.jsx)(m.A, {
                    "data-test-id": "quick-tips",
                    sx: t,
                    children: (0, C.jsxs)(x.A, {
                        sx: i.mixins.textWithLinks,
                        children: [(0, C.jsx)(h.A, {
                            variant: b.dL.H14_BOLD,
                            gutterBottom: !0,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a.label)
                            }
                        }), (0, C.jsx)(h.A, {
                            variant: b.dL.BODY_12_MEDIUM,
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a.tipOne)
                            }
                        }), (0, C.jsx)(h.A, {
                            variant: b.dL.BODY_12_MEDIUM,
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(a.tipTwo)
                            }
                        })]
                    })
                })
            }

            function it() {
                const t = (0, H.A)(),
                    n = (0, o.GV)(s.uI),
                    i = (0, o.GV)(d.Jt),
                    r = (0, o.GV)(d.ab),
                    c = (0, o.GV)(d.xz),
                    u = (0, J.A)(t.breakpoints.down("md")),
                    [m, x] = (0, f.useState)(u ? ne.CARDS : ne.ROWS),
                    {
                        filteredViewInfo: h,
                        filteredLoansViewInfo: p,
                        paginatedViewInfo: b,
                        currentPage: g,
                        goToPage: y,
                        totalNumberOfPages: v,
                        ccyTypeFilter: A,
                        setCcyTypeFilter: j,
                        searchAccounts: S,
                        setSearchAccounts: T,
                        portfolioViewType: L,
                        setPortfolioViewType: w
                    } = Ve();
                return (0, C.jsxs)(a.Ay, {
                    item: !0,
                    md: 8,
                    xs: 12,
                    children: [(0, C.jsx)(tt, {
                        sx: t.mixins.PortfolioAccountActions
                    }), (null == n ? void 0 : n.showAccountTips) && (0, C.jsx)(nt, {}), (0, C.jsx)(qe, {
                        ccyTypeFilter: A,
                        setCcyTypeFilter: j,
                        viewFormat: m,
                        setViewFormat: x,
                        searchAccounts: S,
                        setSearchAccounts: T,
                        portfolioViewType: L,
                        setPortfolioViewType: w
                    }), (0, C.jsx)(we, {
                        currentCcyFilter: A,
                        filteredViewInfo: h,
                        paginatedViewInfo: b,
                        currentViewFormat: m,
                        isSearchFilterApplied: !(null == S || !S.length),
                        currentPage: g,
                        allowToSelectGroup: !0,
                        sx: Object.assign({
                            mb: 4
                        }, m === ne.CARDS || L === ke.LOANS ? {
                            display: "none"
                        } : {})
                    }), i && (0, C.jsx)(_e, {
                        currentCcyFilter: A,
                        filteredViewInfo: p,
                        paginatedViewInfo: [],
                        currentViewFormat: m,
                        isSearchFilterApplied: !(null == S || !S.length),
                        currentPage: 1,
                        sx: Object.assign({
                            mb: 4
                        }, m === ne.CARDS || L === ke.ASSETS ? {
                            display: "none"
                        } : {})
                    }), (0, C.jsx)(Oe, {
                        currentCcyFilter: A,
                        filteredViewInfo: h,
                        paginatedViewInfo: b,
                        isSearchFilterApplied: !(null == S || !S.length),
                        currentPage: g,
                        allowToSelectGroup: !0,
                        sx: Object.assign({
                            mb: 4
                        }, m === ne.ROWS || L === ke.LOANS ? {
                            display: "none"
                        } : {})
                    }), i && (0, C.jsx)(Me, {
                        currentCcyFilter: A,
                        filteredViewInfo: p,
                        paginatedViewInfo: [],
                        isSearchFilterApplied: !(null == S || !S.length),
                        currentPage: 1,
                        sx: Object.assign({
                            mb: 4
                        }, m === ne.ROWS || L === ke.ASSETS ? {
                            display: "none"
                        } : {})
                    }), !i && v > 1 && (0, C.jsx)(q.A, {
                        "data-test-id": "portfolio-accounts-view-pagination",
                        size: "large",
                        sx: {
                            width: 1,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            m: t.spacing(4, 0, 2, 0),
                            "& .MuiPaginationItem-root": {
                                mr: {
                                    xs: 0,
                                    sm: 3
                                },
                                minWidth: 35,
                                height: 35
                            }
                        },
                        count: v,
                        page: g,
                        onChange: (t, n) => {
                            setTimeout((() => {
                                y(n)
                            }), 100)
                        }
                    }), !r && (0, C.jsx)("div", {
                        className: "portfolio-accounts-pagination-loader",
                        "data-test-id": "portfolio-accounts-pagination-loader",
                        children: (0, C.jsx)(l.BN, {
                            value: c
                        })
                    })]
                })
            }
            var at = i(47779),
                lt = i(49237),
                ot = i(80824),
                st = i(30611),
                rt = i(12295);
            const dt = (t, n) => {
                var i;
                return [{
                    textKey: n,
                    value: n,
                    disabled: !0
                }, ...null != (i = null == t ? void 0 : t.map((t => ({
                    textKey: "ccy.label." + t,
                    value: t,
                    disabled: !1
                })))) ? i : []]
            };

            function ct() {
                const t = (0, H.A)(),
                    {
                        t: n
                    } = (0, u.Bd)(),
                    i = (0, J.A)(t.breakpoints.down("md")),
                    a = (0, o.GV)(s.mh),
                    [l, c] = (0, f.useState)(!1),
                    {
                        formMethods: m,
                        baseCurrencyItems: x,
                        onChangeBaseCcy: A,
                        cryptoCash: j,
                        cryptoPercent: T,
                        fiatCash: L,
                        fiatPercent: w,
                        totalCash: I,
                        totalPercent: _
                    } = function() {
                        const t = (0, o.jL)(),
                            n = (0, o.GV)(d.PV),
                            i = (0, ot.mN)({
                                defaultValues: {
                                    baseCcy: n
                                }
                            }),
                            {
                                reset: a
                            } = i,
                            [l, s] = (0, f.useState)(""),
                            c = (0, o.GV)(r.MF),
                            u = (0, o.GV)(y.LF),
                            m = (0, o.GV)(d.$u),
                            x = (0, o.GV)(r.j$),
                            h = (0, o.GV)(d.qp),
                            p = (0, f.useMemo)((() => dt(c, "ccy.label.fiatgroup")), [c]);
                        (0, f.useEffect)((() => {
                            rt.K.getGeneralSettings().then((t => {
                                if (null != t && t.data) {
                                    const {
                                        cashCcy: i,
                                        timeZone: l
                                    } = t.data;
                                    s(l), a({
                                        baseCcy: !c.includes(i) && n ? n : i
                                    })
                                }
                            }))
                        }), [c, a, n]);
                        const b = (0, f.useCallback)((n => {
                                const i = c.find((t => t === n.target.value));
                                i && rt.K.postGeneralSettings({
                                    cashCcy: i,
                                    timeZone: l
                                }).then((n => {
                                    if (null != n && n.data) {
                                        const {
                                            cashCcy: i,
                                            timeZone: a
                                        } = n.data;
                                        s(a), t((0, d.yt)(i))
                                    }
                                }))
                            }), [c, l, t]),
                            {
                                cryptoCash: g,
                                cryptoPercent: v,
                                fiatCash: A,
                                fiatPercent: j,
                                totalCash: C,
                                totalPercent: T
                            } = S(h, x, m, u, n);
                        return {
                            formMethods: i,
                            baseCurrencyItems: p,
                            onChangeBaseCcy: b,
                            cryptoCash: g,
                            cryptoPercent: v,
                            fiatCash: A,
                            fiatPercent: j,
                            totalCash: C,
                            totalPercent: T
                        }
                    }(),
                    E = (0, f.useMemo)((() => {
                        const t = {};
                        return null != a && a.showTotalBalance && (t["total-balance"] = {
                            i18nLabel: "v3.dashboard.summaryTable.cell.total.label",
                            amount: I,
                            percentage: _,
                            isLight: !1
                        }), null != a && a.showBalanceByAssets && (t["asset-balance"] = {
                            i18nLabel: "v3.dashboard.summaryTable.cell.digital.label",
                            amount: j,
                            percentage: T,
                            isLight: !0
                        }, null != a && a.showFiatAssetsBalance && (t["fiat-balance"] = {
                            i18nLabel: "v3.dashboard.summaryTable.cell.fiat.label",
                            amount: L,
                            percentage: w,
                            isLight: !0
                        })), t
                    }), [a, I, _, j, T, L, w]),
                    D = () => (0, C.jsx)(ot.Op, Object.assign({}, m, {
                        children: (0, C.jsx)(st.FX, {
                            id: "portfolio-summary-baseCcy-select",
                            items: x,
                            name: "baseCcy",
                            onChange: A,
                            formControlStyles: {
                                width: (0, v.ju)(53),
                                height: (0, v.ju)(21),
                                backgroundColor: "lights.5"
                            },
                            iconComponent: t => (0, C.jsx)(p.A, Object.assign({
                                sx: {
                                    transform: "translateY(-12%)"
                                }
                            }, t, {
                                children: (0, C.jsx)("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 12 12",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: (0, C.jsx)("path", {
                                        d: "M9.75 4.7876L6 8.5376L2.25 4.7876",
                                        stroke: "#B0BCC1",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                })
                            })),
                            selectStyle: Object.assign({
                                color: "darks.40",
                                background: "lights.5",
                                borderRadius: (0, v.ju)(4),
                                borderColor: "lights.20",
                                paddingX: (0, v.ju)(8)
                            }, t.typography[b.UM.LABEL_3_BOLD], {
                                "& .MuiOutlinedInput-input": {
                                    display: "flex",
                                    alignItems: "center",
                                    padding: 0
                                },
                                "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "lights.20"
                                },
                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "lights.20"
                                },
                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "lights.20"
                                }
                            }),
                            sxMenuStyles: Object.assign({}, t.mixins.registrationFormSelectMenu, {
                                "& .MuiPopover-paper": {
                                    backgroundColor: "lights.5",
                                    color: "darks.40"
                                },
                                color: "lights.30"
                            }),
                            visibleItemsStyles: Object.assign({
                                color: "darks.40",
                                backgroundColor: "lights.5"
                            }, t.typography[b.UM.LABEL_3_BOLD])
                        })
                    })),
                    B = () => (0, C.jsx)(be.A, {
                        component: ge.A,
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "none"
                        },
                        children: (0, C.jsxs)(ye.A, {
                            "data-test-id": "portfolio",
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, C.jsx)(fe.A, {
                                sx: {
                                    cursor: "default",
                                    backgroundColor: "lights.10",
                                    boxShadow: "inset 0px -1px 0px #E1E6E8"
                                },
                                children: (0, C.jsxs)(se.A, {
                                    children: [(0, C.jsx)(re.A, {
                                        children: (0, C.jsx)(h.A, {
                                            "data-test-id": "portfolio-column-portfolio",
                                            variant: b.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(n("v3.dashboard.summaryTable.header.portfolio.label"))
                                            }
                                        })
                                    }), (0, C.jsx)(re.A, {
                                        align: "right",
                                        children: (0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            "data-test-id": "portfolio-column-balance",
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(n("v3.dashboard.summaryTable.header.balance.label"))
                                            }
                                        })
                                    }), (0, C.jsx)(re.A, {
                                        align: "right",
                                        children: (0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            "data-test-id": "portfolio-column-percent",
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(n("v3.dashboard.summaryTable.header.percent.label"))
                                            }
                                        })
                                    })]
                                })
                            }), (0, C.jsx)(ve.A, {
                                sx: {
                                    backgroundColor: "lights.5"
                                },
                                children: Object.entries(E).map((([t, i]) => {
                                    const a = i.isLight ? b.UM.BODY_2 : b.UM.BODY_2_BOLD;
                                    return (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: a,
                                                sx: {
                                                    color: "v3primary.30"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(n(i.i18nLabel))
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsx)(h.A, {
                                                variant: a,
                                                sx: {
                                                    color: "v3primary.30"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(i.amount)
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsx)(h.A, {
                                                variant: a,
                                                sx: {
                                                    color: "v3primary.30"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(i.percentage)
                                                }
                                            })
                                        })]
                                    }, t)
                                }))
                            })]
                        })
                    }),
                    O = () => {
                        const t = [],
                            i = [],
                            a = [],
                            l = [],
                            o = Object.entries(E);
                        return o.forEach((([n, o]) => {
                            t.push(o.i18nLabel), i.push(o.amount), a.push(o.percentage), l.push(o.isLight)
                        })), (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex"
                            },
                            children: [(0, C.jsx)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    flexGrow: 1
                                },
                                children: t.map(((t, i) => {
                                    const a = l[i] ? b.UM.BODY_2 : b.UM.BODY_2_BOLD;
                                    return (0, C.jsx)(h.A, {
                                        variant: a,
                                        sx: {
                                            color: "v3primary.30",
                                            mb: (0, v.ju)(12)
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(n(t))
                                        }
                                    }, `${o[i][0]}-label`)
                                }))
                            }), (0, C.jsx)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    flexGrow: 1
                                },
                                children: i.map(((t, n) => {
                                    const i = l[n] ? b.UM.BODY_2 : b.UM.BODY_2_BOLD;
                                    return (0, C.jsx)(h.A, {
                                        variant: i,
                                        sx: {
                                            color: "v3primary.30",
                                            mb: (0, v.ju)(12)
                                        },
                                        align: "right",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t)
                                        }
                                    }, `${o[n][0]}-amount`)
                                }))
                            }), (0, C.jsx)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    flexGrow: 1
                                },
                                children: a.map(((t, n) => {
                                    const i = l[n] ? b.UM.BODY_2 : b.UM.BODY_2_BOLD;
                                    return (0, C.jsx)(h.A, {
                                        variant: i,
                                        sx: {
                                            color: "v3primary.30",
                                            mb: (0, v.ju)(12)
                                        },
                                        align: "right",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(t)
                                        }
                                    }, `${o[n][0]}-percentage`)
                                }))
                            })]
                        })
                    };
                return (0, C.jsxs)(p.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: "column",
                        [t.breakpoints.down("md")]: {
                            width: "100%",
                            alignItems: "flex-start"
                        }
                    },
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            width: "90vw",
                            maxWidth: "100%",
                            mb: (0, v.ju)(18),
                            [t.breakpoints.down("md")]: {
                                justifyContent: "space-between",
                                mb: (0, v.ju)(12)
                            }
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: i ? b.UM.BODY_2_BOLD : b.UM.HEADING_5_BOLD,
                                sx: {
                                    color: i ? "v3primary.50" : "darks.40",
                                    marginRight: (0, v.ju)(12)
                                },
                                children: n("v3.dashboard.summaryTable.title")
                            }), (0, C.jsx)(D, {})]
                        }), i ? (0, C.jsx)(lt.A, {
                            onClick: () => c((t => !t)),
                            children: (0, C.jsx)(F.A, {
                                component: "img",
                                image: l ? "images/v3/CaretDown.svg" : "images/v3/CaretUp.svg"
                            })
                        }) : null]
                    }), (0, C.jsx)(p.A, {
                        sx: {
                            width: "90vw",
                            maxWidth: "100%"
                        },
                        children: i ? (0, C.jsx)(Ae.A, {
                            in: !l,
                            children: (0, C.jsx)(O, {})
                        }) : (0, C.jsx)(B, {})
                    })]
                })
            }
            let ut = function(t) {
                return t.FUND = "fund", t.EXCHANGE = "exchange", t.PRIMARY = "primary", t.BROKERAGE = "brokerage", t.PRICE = "price", t.CHANGE24H = "change24h", t.TOTAL = "total", t
            }({});
            const mt = 140;

            function xt(t, n, i, a, l, u, m, x, h, p) {
                const b = (0, H.A)(),
                    g = (0, o.GV)(r.ad),
                    {
                        shouldUseV3PortfolioPageDesign: y,
                        useRetailDesign: j
                    } = (0, c.h4)(),
                    S = (0, o.jL)(),
                    C = (0, o.GV)(d.$u),
                    T = (0, o.GV)(d.T0),
                    {
                        baseCcy: L,
                        ccyProps: w
                    } = (0, f.useMemo)((() => {
                        var t;
                        return {
                            baseCcy: null != m ? m : A.$X.HKD,
                            ccyProps: null != (t = null == l ? void 0 : l.currencies) ? t : {}
                        }
                    }), [null == l ? void 0 : l.currencies, m]),
                    [I, _] = (0, f.useState)({}),
                    E = (0, f.useCallback)((t => !g || null == n || !n.isCustodyOnly || g[t.ccy] !== A.ay.FIAT), [null == n ? void 0 : n.isCustodyOnly, g]),
                    D = (0, f.useCallback)((t => Object.values(t).filter((t => E(t))).map((t => {
                        var n, i, a, l, o, s, r, d;
                        const {
                            ccy: c
                        } = t;
                        return {
                            uuid: t.uuid,
                            distribution: t.distribution,
                            isNotZeroBalance: t.balance > 0,
                            ccy: c,
                            icon: v.zH.getCcyIconUrl(c, w[c]),
                            balance: v.DW.convertToFormattedNumberAndTrimZeros(t.balance, null != (n = null == (i = w[c]) ? void 0 : i.decimals) ? n : 2),
                            fields: [{
                                field: "primary",
                                data: {
                                    isVisible: !0,
                                    value: v.DW.convertToFormattedNumberAndTrimZeros(t.availableBalance, null != (a = null == (l = w[c]) ? void 0 : l.decimals) ? a : 2),
                                    ccy: c,
                                    columnId: ut.PRIMARY
                                }
                            }, {
                                field: "brokerage",
                                data: {
                                    isVisible: !0,
                                    value: v.DW.convertToFormattedNumberAndTrimZeros(t.brokerage, null != (o = null == (s = w[c]) ? void 0 : s.decimals) ? o : 2),
                                    ccy: c,
                                    columnId: ut.BROKERAGE
                                }
                            }, {
                                field: "exchange",
                                data: {
                                    isVisible: !0,
                                    value: v.DW.convertToFormattedNumberAndTrimZeros(t.exchangeBalance, null != (r = null == (d = w[c]) ? void 0 : d.decimals) ? r : 2),
                                    ccy: c,
                                    columnId: ut.EXCHANGE
                                }
                            }, {
                                field: "total",
                                data: {
                                    isVisible: !0,
                                    value: le.S.isMarketRateValid(t.ccy, L, null != u ? u : {}) ? v.DW.currencySymbolAndTrimZeros(w[L].symbol, le.S.convertCurrency(t.balance, t.ccy, L, null != u ? u : {}), w[L].decimals) : oe,
                                    ccy: L,
                                    columnId: ut.TOTAL,
                                    bodySx: {
                                        justifyContent: "flex-end"
                                    },
                                    alignRight: !0
                                }
                            }]
                        }
                    }))), [E, w, L, u]),
                    B = (0, f.useMemo)((() => {
                        const t = [];
                        return i && a && i.length === a.length && i.forEach((({
                            accounts: n,
                            accountGroup: i
                        }, l) => {
                            t.push({
                                userSubaccount: i,
                                groupMonetaryAccounts: Object.fromEntries(Object.entries(a[null != l ? l : 0].accounts).filter((([, t]) => E(t)))),
                                itemsDisplayInfo: D(n).sort(((t, n) => n.distribution - t.distribution))
                            })
                        })), t
                    }), [i, a, E, D, y, j]);
                (0, f.useEffect)((() => {
                    if (0 === Object.keys(I).length || !h && 0 === Object.keys(I).length) {
                        const t = function(t) {
                            return Object.keys(t).reduce(((n, i) => (n[i] = Math.ceil(t[i].length * ht), "primary" === i && n[i] < mt && (n[i] = mt), n)), {})
                        }(B.map((t => t.itemsDisplayInfo)).reduce(((t, n) => [...t, ...n]), []).map((t => (t.fields.filter((t => t.data.isVisible)), t.fields)), []).reduce(((t, n) => [...t, ...n]), []).reduce(((t, n) => {
                            var i;
                            return n.data.value.length >= ((null == (i = t[n.data.columnId]) ? void 0 : i.length) || 0) && (t[n.data.columnId] = n.data.value), t
                        }), {}));
                        _(t)
                    }
                }), [h, I, B]), (0, f.useEffect)((() => t(B)), [t, B]);
                const O = (0, f.useMemo)((() => [{
                        isVisible: !0,
                        key: "asset",
                        titleKey: "v3.dashboard.balanceTable.header.asset.label",
                        isDisplayedInMobileView: !0,
                        sx: Object.assign({
                            width: ce,
                            minWidth: ce,
                            p: b.spacing(0, 2)
                        }, p ? b.mixins.portfolioTableStickyCell : {})
                    }, {
                        isVisible: !0,
                        key: ut.PRIMARY,
                        titleKey: "v3.dashboard.balanceTable.header.primary.label",
                        isDisplayedInMobileView: !0
                    }, {
                        isVisible: !0,
                        key: ut.BROKERAGE,
                        titleKey: "v3.dashboard.balanceTable.header.brokerage.label",
                        isDisplayedInMobileView: !0
                    }, {
                        isVisible: !1,
                        key: ut.PRICE,
                        titleKey: "v3.dashboard.balanceTable.header.price.label",
                        isDisplayedInMobileView: !0
                    }, {
                        isVisible: !0,
                        key: ut.EXCHANGE,
                        titleKey: "v3.dashboard.balanceTable.header.exchange.label",
                        isDisplayedInMobileView: !0
                    }, {
                        isVisible: !0,
                        key: ut.TOTAL,
                        titleKey: "v3.dashboard.balanceTable.header.total.label",
                        alignRight: !0,
                        isDisplayedInMobileView: !0,
                        sx: {
                            pr: (0, v.ju)(12)
                        }
                    }].filter((t => t.isVisible))), [b, p]),
                    M = (0, f.useCallback)(((t, n) => {
                        if (T && t) {
                            var i;
                            const t = null == C || null == (i = C.accountGroups) ? void 0 : i.find((t => t.uuid === T.uuid));
                            t && S((0, s.q7)({
                                itemUuid: n.key,
                                ccy: n.ccy,
                                userSubaccount: t
                            }))
                        }
                    }), [S, T, null == C ? void 0 : C.accountGroups]);
                return {
                    items: (0, f.useMemo)((() => {
                        var t, n;
                        return Object.entries(null != (t = null == B || null == (n = B.find((({
                            userSubaccount: t
                        }) => t.uuid === (null == T ? void 0 : T.uuid)))) ? void 0 : n.groupMonetaryAccounts) ? t : {}).map((([t, n]) => {
                            var i, a;
                            const l = t,
                                o = n.availableBalance;
                            return Object.assign({}, n, {
                                key: n.uuid,
                                isNotZeroBalance: o > 0,
                                icon: v.zH.getCcyIconUrl(l, w[t]),
                                ccy: t,
                                baseCcy: m,
                                balance: v.DW.convertToFormattedNumberAndTrimZeros(o, null != (i = null == (a = w[t]) ? void 0 : a.decimals) ? i : 2),
                                balanceInBaseCcy: le.S.isMarketRateValid(n.ccy, L, null != u ? u : {}) ? v.DW.currencySymbolAndTrimZeros(w[L].symbol, le.S.convertCurrency(o, n.ccy, L, null != u ? u : {}), w[L].decimals) : oe
                            })
                        }))
                    }), [B, w, m, L, u, T]),
                    selectGroupItem: M,
                    columnWidth: I,
                    fieldToGroupSummary: "balanceInAnchorCcy",
                    headerItems: O,
                    portfolioViewContainerDisplayData: B
                }
            }
            const ht = 8.5;
            const pt = 80;

            function bt({
                allowToSelectGroup: t,
                userSubaccount: n,
                currencyStatic: i,
                displayInfo: a,
                columnWidth: l
            }) {
                var r;
                const c = (0, H.A)(),
                    m = (0, o.GV)(s.Gt),
                    x = (0, o.GV)(d.$u),
                    {
                        ccy: g,
                        uuid: y
                    } = a,
                    A = null != (r = null == i ? void 0 : i.currencies) ? r : {},
                    {
                        t: j
                    } = (0, u.Bd)(),
                    {
                        selectGroupItem: S,
                        ccyIcon: T,
                        displayedCells: L
                    } = function({
                        allowToSelectGroup: t,
                        userSubaccount: n,
                        ccyProps: i,
                        displayInfo: a,
                        userInfo: l
                    }) {
                        const {
                            t: r
                        } = (0, u.Bd)(), d = (0, o.jL)(), c = (0, f.useCallback)((() => {
                            if (n && t) {
                                var i;
                                const t = null == l || null == (i = l.accountGroups) ? void 0 : i.find((t => t.uuid === n.uuid));
                                t && d((0, s.q7)({
                                    itemUuid: a.uuid,
                                    ccy: a.ccy,
                                    userSubaccount: t
                                }))
                            }
                        }), [t, d, a.ccy, a.uuid, null == l ? void 0 : l.accountGroups, n]), m = (0, f.useMemo)((() => v.zH.getCcyIconUrl(a.ccy, i[a.ccy])), [i, a.ccy]), x = (0, f.useMemo)((() => a.fields.map((({
                            data: t
                        }) => t)).filter((({
                            isVisible: t
                        }) => t))), [a]), h = (0, f.useMemo)((() => a.fields.reduce(((t, {
                            field: n,
                            data: i
                        }) => Object.assign({}, t, {
                            [n]: i
                        })), {})), [a]), p = (0, f.useMemo)((() => {
                            var t, n, i, l, o, s, d, c, u, m, x, p, b, g, y, f, v, A, j, S, C, T, L, w, I, _, E, D, B, O;
                            return [{
                                isVisible: null == (t = h.amount) ? void 0 : t.isVisible,
                                dataTestId: `card-primary-${a.uuid}`,
                                label: r("transfer.funds.available.label"),
                                value: null == (n = h.amount) ? void 0 : n.value,
                                ccy: null == (i = h.amount) ? void 0 : i.ccy
                            }, {
                                isVisible: null == (l = h.exchangeBalance) ? void 0 : l.isVisible,
                                dataTestId: `card-exchange-${a.uuid}`,
                                label: r("Exchange"),
                                value: null == (o = h.exchangeBalance) ? void 0 : o.value,
                                ccy: null == (s = h.exchangeBalance) ? void 0 : s.ccy
                            }, {
                                isVisible: null == (d = h.brokerage) ? void 0 : d.isVisible,
                                dataTestId: `card-brokerage-${a.uuid}`,
                                label: r("transfer.funds.brokerage.label"),
                                value: null == (c = h.brokerage) ? void 0 : c.value,
                                ccy: null == (u = h.brokerage) ? void 0 : u.ccy
                            }, {
                                isVisible: null == (m = h.leverageBalance) ? void 0 : m.isVisible,
                                dataTestId: `card-leverage-${a.uuid}`,
                                label: r("transfer.funds.leverage.label"),
                                value: null == (x = h.leverageBalance) ? void 0 : x.value,
                                ccy: null == (p = h.leverageBalance) ? void 0 : p.ccy
                            }, {
                                isVisible: null == (b = h.unsettleSellBalance) ? void 0 : b.isVisible,
                                dataTestId: `card-unsettleSell-${a.uuid}`,
                                label: r("dashboard.label.unsettleSell"),
                                value: null == (g = h.unsettleSellBalance) ? void 0 : g.value,
                                ccy: null == (y = h.unsettleSellBalance) ? void 0 : y.ccy
                            }, {
                                isVisible: null == (f = h.unsettleBuyBalance) ? void 0 : f.isVisible,
                                dataTestId: `card-unsettleBuy-${a.uuid}`,
                                label: r("dashboard.label.unsettleBuy"),
                                value: null == (v = h.unsettleBuyBalance) ? void 0 : v.value,
                                ccy: null == (A = h.unsettleBuyBalance) ? void 0 : A.ccy
                            }, {
                                isVisible: null == (j = h.marginLong) ? void 0 : j.isVisible,
                                dataTestId: `card-marginLong-${a.uuid}`,
                                label: r("dashboard.label.margin"),
                                descriptionLabel: r("dashboard.label.margin.description"),
                                value: null == (S = h.marginLong) ? void 0 : S.value,
                                ccy: null == (C = h.marginLong) ? void 0 : C.ccy
                            }, {
                                isVisible: null == (T = h.price) ? void 0 : T.isVisible,
                                dataTestId: `card-primary-${a.uuid}`,
                                label: r("v3.dashboard.balanceTable.header.price.label"),
                                value: null == (L = h.price) ? void 0 : L.value,
                                ccy: null == (w = h.price) ? void 0 : w.ccy
                            }, {
                                isVisible: null == (I = h.change24h) ? void 0 : I.isVisible,
                                dataTestId: `card-primary-${a.uuid}`,
                                label: r("v3.dashboard.balanceTable.header.change24h.label"),
                                value: null == (_ = h.change24h) ? void 0 : _.value,
                                ccy: null == (E = h.change24h) ? void 0 : E.ccy
                            }, {
                                isVisible: null == (D = h.total) ? void 0 : D.isVisible,
                                dataTestId: `card-primary-${a.uuid}`,
                                label: r("v3.dashboard.balanceTable.header.total.label"),
                                value: null == (B = h.total) ? void 0 : B.value,
                                ccy: null == (O = h.total) ? void 0 : O.ccy
                            }].filter((t => t.isVisible))
                        }), [h, a.uuid, r]);
                        return {
                            selectGroupItem: c,
                            ccyIcon: m,
                            displayedCells: x,
                            displayedCellsByFields: h,
                            cardCells: p
                        }
                    }({
                        allowToSelectGroup: t,
                        userSubaccount: n,
                        ccyProps: A,
                        displayInfo: a,
                        userInfo: x
                    });
                return (0, C.jsxs)(se.A, {
                    "data-test-id": `table-row-${y}`,
                    sx: Object.assign({}, c.mixins.tableRowStyle, t ? {
                        cursor: "pointer"
                    } : {}),
                    hover: !0,
                    onClick: S,
                    selected: (null == m ? void 0 : m.itemUuid) === y,
                    children: [(0, C.jsx)(re.A, {
                        "data-test-id": `currency-${y}`,
                        sx: {
                            minWidth: pt,
                            width: pt
                        },
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, v.ju)(16)
                            },
                            children: [(0, C.jsx)(F.A, {
                                component: "img",
                                sx: {
                                    maxWidth: (0, v.ju)(32),
                                    maxHeight: (0, v.ju)(32)
                                },
                                image: T
                            }), (0, C.jsxs)(p.A, {
                                children: [(0, C.jsx)(h.A, {
                                    variant: b.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "v3primary.50"
                                    },
                                    children: j("ccy.label." + g)
                                }), (0, C.jsx)(h.A, {
                                    variant: b.UM.BODY_2,
                                    sx: {
                                        color: "v3primary.10"
                                    },
                                    children: g
                                })]
                            })]
                        })
                    }), L.map(((t, n) => {
                        var i;
                        return (0, C.jsx)(re.A, {
                            "data-test-id": `${t.columnId}-${y}`,
                            sx: Object.assign({
                                p: c.spacing(1, n === L.length - 1 ? 2 : 4, 1, 4),
                                minWidth: null != (i = null == l ? void 0 : l[t.columnId]) ? i : 110
                            }, t.columnSx),
                            align: t.alignRight ? "right" : "left",
                            children: (0, C.jsxs)(p.A, {
                                sx: Object.assign({
                                    display: "flex",
                                    gap: (0, v.ju)(8),
                                    whiteSpace: "nowrap"
                                }, t.bodySx),
                                children: [(0, C.jsx)(h.A, {
                                    "data-test-id": `originalCcy-${y}-${t.columnId}`,
                                    variant: b.UM.BODY_2,
                                    sx: Object.assign({
                                        color: "#000000"
                                    }, t.typographySx),
                                    children: t.value
                                }), t.ccy && (0, C.jsx)(h.A, {
                                    "data-test-id": `userCcy-${y}-${t.columnId}`,
                                    variant: b.UM.BODY_2_BOLD,
                                    sx: Object.assign({
                                        color: "v3primary.10"
                                    }, t.typographySx),
                                    children: j("ccy.label." + t.ccy)
                                })]
                            })
                        }, t.columnId)
                    }))]
                }, g)
            }

            function gt({
                setPortfolioData: t,
                allowToSelectGroup: n,
                filteredViewInfo: i,
                paginatedViewInfo: a,
                currentViewFormat: c,
                hideZeroBalances: m,
                sx: x
            }) {
                const f = (0, o.GV)(s.wb),
                    v = (0, o.GV)(r.j$),
                    A = (0, o.GV)(y.LF),
                    j = (0, o.GV)(d.PV),
                    {
                        t: S
                    } = ((0, o.GV)(d.Jt), (0, u.Bd)()),
                    T = (0, H.A)(),
                    L = (0, o.GV)(d.T0),
                    {
                        tableContainerRef: w,
                        isTableOverflown: I
                    } = ae(c),
                    {
                        columnWidth: _,
                        headerItems: E,
                        portfolioViewContainerDisplayData: D
                    } = xt(t, f, i, a, v, A, j, 0, m, I);
                return (0, C.jsx)(p.A, {
                    sx: x,
                    children: (0, C.jsx)(be.A, {
                        ref: w,
                        sx: Object.assign({}, T.mixins.thinScrollbar, {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "0px -1px 0px 0px #E1E6E8 inset"
                        }),
                        component: ge.A,
                        children: (0, C.jsxs)(ye.A, {
                            "data-test-id": "holding-list",
                            "aria-label": "portfolio-accounts-table",
                            sx: {
                                borderCollapse: "separate"
                            },
                            children: [(0, C.jsx)(fe.A, {
                                "data-test-id": "portfolio-table-head",
                                sx: {
                                    cursor: "default",
                                    backgroundColor: "lights.10",
                                    boxShadow: "inset 0px -1px 0px #E1E6E8"
                                },
                                children: (0, C.jsx)(se.A, {
                                    children: E.map((({
                                        key: t,
                                        titleKey: n,
                                        titleDescriptionKey: i,
                                        alignRight: a,
                                        sx: o
                                    }, s) => {
                                        var r, d;
                                        return (0, C.jsxs)(re.A, {
                                            sx: Object.assign({
                                                width: "primary" === t ? null != (r = _[t]) ? r : 110 : "auto",
                                                minWidth: null != (d = _[t]) ? d : 110,
                                                textAlign: a ? "right" : "left",
                                                border: "none",
                                                borderRadius: "0px",
                                                p: T.spacing(2, s === E.length - 1 ? 2 : 4, 2, 0 === s ? 2 : 4)
                                            }, o),
                                            align: a ? "right" : "left",
                                            children: [(0, C.jsx)(h.A, {
                                                "data-test-id": `table-header-${t}`,
                                                sx: {
                                                    color: "lights.50"
                                                },
                                                variant: b.UM.LABEL_1_BOLD,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(S(n))
                                                }
                                            }), i && (0, C.jsx)(l.m_, {
                                                iconColor: "secondary",
                                                iconSx: {
                                                    pb: 0,
                                                    pt: 0
                                                },
                                                children: (0, C.jsx)(h.A, {
                                                    sx: {
                                                        font: "inherit"
                                                    },
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml(S(i))
                                                    }
                                                })
                                            })]
                                        }, t)
                                    }))
                                })
                            }), (0, C.jsx)(ve.A, {
                                children: null == D ? void 0 : D.filter((({
                                    userSubaccount: t
                                }) => t.uuid === (null == L ? void 0 : L.uuid))).map((({
                                    userSubaccount: t,
                                    itemsDisplayInfo: i
                                }) => i.filter((t => {
                                    var n, i;
                                    return (!m || t.isNotZeroBalance) && !["RWA", "FUND"].includes(null != (n = null == v || null == (i = v.currencies) || null == (i = i[null == t ? void 0 : t.ccy]) ? void 0 : i.digitalCcyType) ? n : "")
                                })).map((i => (0, C.jsx)(bt, {
                                    allowToSelectGroup: n,
                                    currencyStatic: v,
                                    displayInfo: i,
                                    userSubaccount: t,
                                    isContainerOverflown: I,
                                    columnWidth: _
                                }, i.uuid)))))
                            })]
                        })
                    })
                })
            }
            var yt = i(89003),
                ft = i(37360),
                vt = i(60858),
                At = i(11030);

            function jt() {
                const {
                    getMinLimitAmount: t
                } = (0, B.VS)(), n = (0, o.jL)(), {
                    t: i,
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, u.Bd)(), l = (0, o.GV)(d.T0), s = (0, f.useCallback)((async () => {
                    var t, i;
                    await Promise.all([n((0, B.ij)({
                        accountGroupUuid: null != (t = null == l ? void 0 : l.uuid) ? t : ""
                    })), n((0, B.Oy)(null != (i = null == l ? void 0 : l.uuid) ? i : ""))])
                }), [n, null == l ? void 0 : l.uuid]), [m, x] = (0, f.useState)(null), [h, p] = (0, f.useState)(null), [b, g] = (0, f.useState)([]), {
                    loadingStatus: y
                } = function({
                    requestsToLoad: t
                }) {
                    return {
                        loadingStatus: (0, At.N)(t)
                    }
                }({
                    requestsToLoad: s
                }), A = (0, o.GV)(B.P5), j = (0, o.GV)(r.j$), S = (0, o.GV)(D.mj), C = (0, o.GV)(d.PV), T = (0, f.useMemo)((() => A ? A.fiats.filter((t => {
                    var n;
                    return (null == j || null == (n = j.currencies[t]) ? void 0 : n.engineSettings.depositsEnabled) || t === C
                })).map((t => {
                    const n = null == j ? void 0 : j.currencies[t];
                    return {
                        textKey: i(`fees.currency.${t}`),
                        value: t,
                        disabled: !1,
                        iconSrc: n && v.zH.getCcyIconUrl(t, n)
                    }
                })) : []), [A, null == j ? void 0 : j.currencies, C, i]), [L, w] = (0, f.useState)({
                    min: "0",
                    max: String(Number.MAX_VALUE)
                });
                (0, f.useEffect)((() => {
                    S === N.Ob._OSLLC_COM && vt.p.getFunctionConfig().then((t => {
                        var n;
                        "200" === (null == t ? void 0 : t.code) && null != t && null != (n = t.data) && null != (n = n.EDDA) && n.userAccess && vt.p.getEddaLimit().then((t => {
                            if ("200" === (null == t ? void 0 : t.code) && t.data) {
                                const {
                                    notKycMin: n,
                                    notKycMax: i
                                } = t.data;
                                w({
                                    min: n || "",
                                    max: i || ""
                                })
                            }
                        }))
                    }))
                }), [S]);
                const I = (0, ot.mN)({
                        defaultValues: {
                            currency: "",
                            amount: "",
                            payinMethods: "",
                            eddaId: "",
                            amountEdda: "",
                            hasAuth: !1,
                            hasAuthPending: !1,
                            eddaBankList: []
                        },
                        mode: "onChange"
                    }),
                    [_, E] = (0, f.useState)(!1),
                    [M, k] = (0, f.useState)(!1),
                    [V, R] = (0, f.useState)({}),
                    [G, H] = (0, f.useState)({}),
                    U = (0, f.useMemo)((() => t({
                        isPI: !1,
                        actionType: "deposit",
                        transferType: "bankWire",
                        ccy: m || "HKD"
                    })), [t, m]),
                    F = (0, f.useCallback)((t => {
                        var n, a;
                        const l = null != (n = m && U) ? n : 0,
                            o = null != (a = m && (null == A ? void 0 : A.depositMethods[m][0].max)) ? a : Number.MAX_VALUE;
                        return Number(t) < l ? String(i("validation.error.min.notmet", {
                            param0: l
                        })) : Number(t) > o ? String(i("validation.error.max.notmet", {
                            param0: o
                        })) : "OK"
                    }), [A, i, m]),
                    P = (0, f.useCallback)((t => {
                        var n, a;
                        const l = null != (n = Number(L.min)) ? n : 0,
                            o = null != (a = Number(L.max)) ? a : Number.MAX_VALUE;
                        return Number(t) < l ? String(i("validation.error.min.notmet", {
                            param0: l
                        })) : Number(t) > o ? String(i("validation.error.max.notmet", {
                            param0: o
                        })) : "OK"
                    }), [L.min, L.max, i]);
                return {
                    loadingStatus: y,
                    fiatList: T,
                    onSubmit: t => {
                        if (E(!0), "edda" === t.payinMethods) {
                            const n = t.hasAuth ? P(t.amountEdda) : "OK";
                            if ("OK" !== n) return void g([n]);
                            const i = {
                                currency: t.currency,
                                eddaId: t.eddaId,
                                hasAuth: t.hasAuth,
                                amount: t.hasAuth ? t.amountEdda : ""
                            };
                            if (t.hasAuth && "addCard" === t.eddaId || !t.hasAuth) return void R(i);
                            const {
                                bankIcon: a,
                                bankCode: l,
                                bankName: o,
                                bankNumber: s
                            } = t.eddaBankList.find((n => n.eddaId === t.eddaId)), r = Object.assign({}, i, {
                                bankCode: l,
                                bankIcon: a,
                                bankName: o,
                                bankNumber: s
                            });
                            return void H(r)
                        }
                        const n = F(t.amount);
                        var i;
                        "OK" === n ? vt.p.submitDepositNotification({
                            amount: Number(t.amount).toString(),
                            ccy: t.currency,
                            method: O.Tn.BANK_WIRE,
                            accountGroupUuid: null != (i = null == l ? void 0 : l.uuid) ? i : ""
                        }).then((n => {
                            var i, o, s;
                            E(!1), p(null != (i = null == n ? void 0 : n.data) ? i : null), k(!0), (0, c.KI)("deposit_amount_cta", "deposit", null != (o = t.currency) ? o : "", null != a ? a : "", Number(t.amount), null != (s = null == l ? void 0 : l.uuid) ? s : "")
                        })).catch((t => {
                            var n, i;
                            E(!1), g([null != (n = null == t || null == (i = t.response) || null == (i = i.data) ? void 0 : i.message) ? n : ""])
                        })) : g([n])
                    },
                    methods: I,
                    selectedCurrency: m,
                    setSelectedCurrency: x,
                    formLoading: _,
                    submitted: M,
                    responseData: h,
                    siteEnum: S,
                    amountValidation: F,
                    errorMsg: b,
                    eddaAuthData: V,
                    eddaNext2fa: G,
                    limit: L
                }
            }
            var St = i(15696);

            function Ct(t) {
                var n, i;
                const {
                    getMinLimitAmount: a
                } = (0, B.VS)(), {
                    goEddaNextAuthModel: s,
                    goEddaNext2fa: c
                } = t, {
                    fiatList: m,
                    loadingStatus: p,
                    onSubmit: y,
                    methods: j,
                    setSelectedCurrency: S,
                    selectedCurrency: T,
                    responseData: L,
                    siteEnum: w,
                    errorMsg: I,
                    eddaAuthData: _,
                    eddaNext2fa: E,
                    limit: D
                } = jt(), {
                    watch: M,
                    setValue: k
                } = j, V = M("currency"), R = M("amount"), G = M("amountEdda"), H = M("payinMethods"), U = M("eddaId"), P = ((0, o.GV)(B.P5), (0, o.GV)(r.j$)), {
                    t: $,
                    i18n: W
                } = (0, u.Bd)(), [z, K] = (0, f.useState)(!1), [Y, X] = (0, f.useState)(!1), [J, q] = (0, f.useState)(!1), [Z, Q] = (0, f.useState)(!1), [ee, te] = (0, f.useState)(!1), [ne, ie] = (0, f.useState)([]), [ae, le] = (0, f.useState)(0), [oe, de] = (0, f.useState)([]), ce = (0, o.GV)(d.T0);
                (0, f.useEffect)((() => {
                    Object.keys(_).length && s(_)
                }), [_, s]), (0, f.useEffect)((() => {
                    Object.keys(E).length && c(E)
                }), [E, c]);
                const ue = t => {
                        var n;
                        fe(null != (n = t || (null == L ? void 0 : L.depositCode)) ? n : ""), X(!0)
                    },
                    {
                        amount: me,
                        depositNotificationFields: xe,
                        depositNoteI18nKey: he,
                        headerText: pe,
                        depositFpsFields: ge,
                        copyToClipboard: fe
                    } = (0, St.V)({
                        currency: null != T ? T : A.$X.USD,
                        currencyStatic: P,
                        depositMethod: O.Tn.BANK_WIRE,
                        depositNotification: L,
                        siteEnum: w
                    }),
                    Ae = (0, f.useMemo)((() => a({
                        isPI: !1,
                        actionType: "deposit",
                        transferType: "bankWire",
                        ccy: T || "HKD"
                    })), [a, T]),
                    je = $("placeholder.min.depositAmount", {
                        param0: Ae
                    }),
                    Se = `${D.min} - ${D.max}`;
                (0, f.useEffect)((() => {
                    w === N.Ob._OSLLC_COM && vt.p.getFunctionConfig().then((t => {
                        var n, i;
                        "200" === (null == t ? void 0 : t.code) && null != t && null != (n = t.data) && null != (n = n.EDDA) && n.userAccess && (Q((null == t || null == (i = t.data) || null == (i = i.EDDA) ? void 0 : i.userAccess) || !1), vt.p.getEddaAuthList({
                            userUuid: (null == ce ? void 0 : ce.uuid) || ""
                        }).then((t => {
                            var n, i;
                            const a = (null == t || null == (n = t.data) ? void 0 : n.some((t => t.status === l.ux.PENDING))) || !1,
                                o = (null == t || null == (i = t.data) ? void 0 : i.some((t => t.status === l.ux.SUCCESS))) || !1;
                            if (q(o), te(a), k("hasAuth", o), k("hasAuthPending", a), o || ie(["edda.quick_deposit", "edda.direct_deposit", "edda.fee"]), null != t && t.data && o) {
                                var s;
                                const n = [...t.data.map((t => {
                                    var n;
                                    return Object.assign({}, t, {
                                        value: t.eddaId || "",
                                        textKey: t.bankName || "",
                                        disabled: t.status !== l.ux.SUCCESS,
                                        additionalTextKey: t.status === l.ux.PENDING ? $("edda.authorizing") : "",
                                        iconSrc: t.bankIcon || "images/edda/defaultCard.svg",
                                        bankCode: t.bankCode || "",
                                        bankNumber: (null == (n = t.bankNumber) ? void 0 : n.slice(-4)) || ""
                                    })
                                })), {
                                    value: "addCard",
                                    textKey: $("edda.use_new_card"),
                                    disabled: !1,
                                    iconSrc: "images/edda/defaultCard.svg"
                                }];
                                de(n), k("eddaBankList", t.data);
                                const i = null == (s = t.data.find((t => t.status === l.ux.SUCCESS))) ? void 0 : s.eddaId;
                                i && k("eddaId", i)
                            }
                        })))
                    }))
                }), [k, w, $, null == ce ? void 0 : ce.uuid]);
                const Ce = (0, f.useCallback)((() => {
                        var t;
                        const n = null == (t = oe.sort(((t, n) => n.lastUpdated - t.lastUpdated)).find((t => t.status === l.ux.SUCCESS))) ? void 0 : t.value;
                        n && k("eddaId", U || "" + n)
                    }), [oe]),
                    Te = (0, f.useMemo)((() => {
                        if (Z && w === N.Ob._OSLLC_COM) {
                            return !V || "HKD" === V && !H || "edda" !== H && !R || "edda" === H && (!U && ("edda" === H && !J && ee) && !G || U && !G)
                        }
                        return !V || !R
                    }), [Z, w, V, H, R, J, U, G, ee]),
                    Le = (0, f.useMemo)((() => "addCard" === U ? "edda.authorization_and_deposit" : "button.confirm.label"), [U]);
                return (0, C.jsxs)(l.qH, {
                    loadingStatus: p,
                    children: [L && (0, C.jsxs)(x.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: [L.ccy === A.$X.HKD && (0, C.jsx)(at.A, {
                            sx: {
                                display: "flex",
                                padding: "0 16px 16px 16px"
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.HEADING_6,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml($("heading.bank.wire.fps.label"))
                                }
                            })
                        }), L.ccy === A.$X.HKD && (0, C.jsx)(be.A, {
                            component: at.A,
                            children: (0, C.jsx)(ye.A, {
                                "aria-label": "FPS Deposit Table",
                                children: (0, C.jsxs)(ve.A, {
                                    children: [ge.map((t => W.exists(t.value) && (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml($(t.label))
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml($(t.value))
                                                }
                                            })
                                        })]
                                    }, t.value))), (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml($("heading.amount.label"))
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(me)
                                                }
                                            })
                                        })]
                                    }, "heading.amount.label"), (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(`${$("heading.depositcode.label")}`)
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            children: (0, C.jsxs)(at.A, {
                                                sx: {
                                                    direction: "ltr",
                                                    flexDirection: "row-reverse",
                                                    display: "flex"
                                                },
                                                children: [(0, C.jsx)(yt.A, {
                                                    title: $("referrals.page.referral.copied"),
                                                    open: z,
                                                    onClose: () => {
                                                        K(!1)
                                                    },
                                                    children: (0, C.jsx)(F.A, {
                                                        component: "img",
                                                        sx: {
                                                            cursor: "pointer",
                                                            width: (0, v.ju)(16),
                                                            pl: (0, v.ju)(4)
                                                        },
                                                        image: "images/copy-to-clipboard.svg",
                                                        onClick: () => {
                                                            var t;
                                                            fe(null != (t = null == L ? void 0 : L.depositCode) ? t : ""), K(!0)
                                                        }
                                                    })
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml(null != (n = null == L ? void 0 : L.depositCode) ? n : "")
                                                    }
                                                })]
                                            })
                                        })]
                                    }, "heading.depositcode.label")]
                                })
                            })
                        }), L.ccy === A.$X.HKD && (0, C.jsx)(at.A, {
                            sx: {
                                padding: "16px"
                            }
                        }), (0, C.jsx)(at.A, {
                            sx: {
                                display: "flex",
                                padding: "0 16px 16px 16px"
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.HEADING_6,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(pe)
                                }
                            })
                        }), (0, C.jsx)(be.A, {
                            component: at.A,
                            children: (0, C.jsx)(ye.A, {
                                "aria-label": "Deposit Notification Table",
                                children: (0, C.jsxs)(ve.A, {
                                    children: [xe.map((t => W.exists(t.value) && (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml($(t.label))
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsxs)("div", {
                                                style: {
                                                    display: "flex",
                                                    justifyContent: "flex-end"
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml($(t.value))
                                                    }
                                                }), (0, C.jsx)(F.A, {
                                                    component: "img",
                                                    sx: {
                                                        cursor: "pointer",
                                                        width: (0, v.ju)(16),
                                                        height: (0, v.ju)(16),
                                                        pl: (0, v.ju)(4)
                                                    },
                                                    image: "images/copy-to-clipboard.svg",
                                                    onClick: () => ue($(t.value))
                                                })]
                                            })
                                        })]
                                    }, t.value))), (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml($("heading.amount.label"))
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsxs)("div", {
                                                style: {
                                                    display: "flex",
                                                    justifyContent: "flex-end"
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml(me)
                                                    }
                                                }), " ", (0, C.jsx)(F.A, {
                                                    component: "img",
                                                    sx: {
                                                        cursor: "pointer",
                                                        width: (0, v.ju)(16),
                                                        pl: (0, v.ju)(4)
                                                    },
                                                    image: "images/copy-to-clipboard.svg",
                                                    onClick: () => ue(me)
                                                })]
                                            })
                                        })]
                                    }, "heading.amount.label"), (0, C.jsx)(se.A, {
                                        children: (0, C.jsx)(re.A, {
                                            colSpan: 2,
                                            sx: {
                                                paddingBottom: "0",
                                                border: "none"
                                            },
                                            children: (0, C.jsxs)(at.A, {
                                                sx: {
                                                    borderRadius: "10px",
                                                    bgcolor: "lights.20",
                                                    padding: "10px",
                                                    display: "flex",
                                                    justifyContent: "flex-start",
                                                    color: "v3primary.50"
                                                },
                                                children: [(0, C.jsx)(ft.A, {
                                                    fontSize: "small",
                                                    sx: {
                                                        marginInlineEnd: "10px"
                                                    },
                                                    color: "warning"
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.dL.H16,
                                                    sx: {
                                                        color: "v3primary.50",
                                                        verticalAlign: "middle",
                                                        whiteSpace: "pre-wrap",
                                                        wordBreak: "break-word"
                                                    },
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml($("funds.deposit.note.tooltip"))
                                                    }
                                                })]
                                            })
                                        })
                                    }, "heading.depositcode.note"), (0, C.jsxs)(se.A, {
                                        children: [(0, C.jsx)(re.A, {
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(`${$("heading.depositcode.label")}`)
                                                }
                                            })
                                        }), (0, C.jsx)(re.A, {
                                            align: "right",
                                            children: (0, C.jsxs)(at.A, {
                                                sx: {
                                                    direction: "ltr",
                                                    flexDirection: "row-reverse",
                                                    display: "flex"
                                                },
                                                children: [(0, C.jsx)(yt.A, {
                                                    title: $("referrals.page.referral.copied"),
                                                    open: Y,
                                                    onClose: () => {
                                                        X(!1)
                                                    },
                                                    children: (0, C.jsx)(F.A, {
                                                        component: "img",
                                                        sx: {
                                                            cursor: "pointer",
                                                            width: (0, v.ju)(16),
                                                            pl: (0, v.ju)(4)
                                                        },
                                                        image: "images/copy-to-clipboard.svg",
                                                        onClick: () => ue(null == L ? void 0 : L.depositCode)
                                                    })
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    dangerouslySetInnerHTML: {
                                                        __html: g.NN.sanitizeHtml(null != (i = null == L ? void 0 : L.depositCode) ? i : "")
                                                    }
                                                })]
                                            })
                                        })]
                                    }, "heading.depositcode.label")]
                                })
                            })
                        }), W.exists(he) && !O.sL.includes(he) && (0, C.jsx)(at.A, {
                            sx: {
                                padding: "16px"
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml("*" + $(he))
                                }
                            })
                        })]
                    }), !L && (0, C.jsxs)(at.A, {
                        sx: {
                            padding: (0, v.ju)(20),
                            fontFamily: "Bai Jamjuree"
                        },
                        children: [(0, C.jsx)(h.A, {
                            variant: b.UM.LABEL_1,
                            sx: {
                                mt: (0, v.ju)(20)
                            },
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml($("v3.funds.deposit.description"))
                            }
                        }), (0, C.jsx)(ot.Op, Object.assign({}, j, {
                            children: (0, C.jsxs)(st.lV, {
                                bodyWrapperStyles: {
                                    display: "flex",
                                    flexDirection: "column",
                                    pt: 0,
                                    width: "100%"
                                },
                                onSubmit: y,
                                controls: (0, C.jsx)(st.LT, {
                                    wrapperStyles: {
                                        flexGrow: 1,
                                        alignItems: "flex-end",
                                        pt: 0
                                    },
                                    primaryButtonDataTestId: "fund-deposit-button",
                                    primaryButtonStyles: {
                                        width: "100%",
                                        fontFamily: "Bai Jamjuree",
                                        borderRadius: "48px",
                                        marginBottom: 0,
                                        marginTop: "16px",
                                        background: "#0D0E0F !important",
                                        color: "#fff !important",
                                        "&.Mui-disabled": {
                                            background: "rgba(13, 14, 15, 0.30) !important"
                                        }
                                    },
                                    primaryButtonDisabled: Boolean(Te),
                                    primaryButtonTextKey: Le
                                }),
                                children: [(0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    sx: {
                                        mt: (0, v.ju)(20)
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml($("v3.funds.form.asset.label"))
                                    }
                                }), (0, C.jsx)(st.FX, {
                                    iconStyles: {
                                        pr: (0, v.ju)(10),
                                        maxWidth: "2em"
                                    },
                                    selectStyle: {
                                        display: "flex",
                                        height: "48px",
                                        "> .MuiSelect-select ": {
                                            display: "flex",
                                            alignItems: "center",
                                            height: "48px"
                                        },
                                        "& .MuiCardMedia-img": {
                                            objectFit: "unset"
                                        },
                                        mt: (0, v.ju)(8)
                                    },
                                    id: "fund-currency-select",
                                    items: m,
                                    name: "currency",
                                    fullWidth: !0,
                                    placeHolderText: $("placeholder.selectAsset"),
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    onChange: t => {
                                        w === N.Ob._OSLLC_COM && (k("payinMethods", ""), le(0), k("eddaId", "")), S(t.target.value)
                                    }
                                }), Z && "HKD" === V && w === N.Ob._OSLLC_COM && (0, C.jsxs)(at.A, {
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1,
                                        sx: {
                                            mt: (0, v.ju)(20)
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml($("edda.deposit_method"))
                                        }
                                    }), (0, C.jsxs)(at.A, {
                                        sx: {
                                            cursor: "pointer",
                                            position: "relative",
                                            marginTop: "8px",
                                            display: "flex",
                                            padding: "24px 20px 20px",
                                            flexDirection: "column",
                                            alignItems: "flex-start",
                                            gap: "16px",
                                            borderRadius: "4px",
                                            border: "1px solid #DFE5E5",
                                            borderColor: "" + (1 === ae ? "#4D95B8" : "#DFE5E5")
                                        },
                                        onClick: () => {
                                            k("payinMethods", "edda"), k("amount", ""), k("amountEdda", ""), le(1), Ce()
                                        },
                                        children: [ee && (0, C.jsx)(at.A, {
                                            sx: {
                                                display: "flex",
                                                padding: "4px 8px 6px 8px",
                                                alignItems: "center",
                                                position: "absolute",
                                                right: "0",
                                                top: "0",
                                                borderRadius: "0px 4px",
                                                background: "rgba(242, 162, 49, 0.10)",
                                                color: "#F2A231",
                                                fontSize: "12px",
                                                fontWeight: "500",
                                                lineHeight: "16px"
                                            },
                                            children: $("edda.authorizing")
                                        }), !ee && (0, C.jsx)(at.A, {
                                            sx: {
                                                display: "flex",
                                                padding: "4px 8px 6px 8px",
                                                alignItems: "center",
                                                position: "absolute",
                                                right: "0",
                                                top: "0",
                                                borderRadius: "0px 4px",
                                                background: "rgba(50, 162, 116, 0.11)",
                                                color: "#32A274",
                                                fontSize: "12px",
                                                fontWeight: "500",
                                                lineHeight: "16px"
                                            },
                                            children: $("edda.recommended")
                                        }), (0, C.jsx)(at.A, {
                                            sx: {
                                                color: "#395663",
                                                fontSize: "16px",
                                                fontWeight: "500",
                                                lineHeight: "normal"
                                            },
                                            children: "eDDA"
                                        }), ne.length ? (0, C.jsx)(at.A, {
                                            sx: {
                                                display: "flex",
                                                padding: "16px 8px;",
                                                width: "100%",
                                                boxSizing: "border-box",
                                                flexDirection: "column",
                                                alignItems: "flex-start",
                                                gap: "12px",
                                                borderRadius: "6px",
                                                backgroundColor: "rgba(77, 149, 184, 0.06)"
                                            },
                                            children: ne.map((t => (0, C.jsxs)(at.A, {
                                                sx: {
                                                    display: "flex",
                                                    color: "#657A85",
                                                    fontSize: "14px",
                                                    lineHeight: "normal",
                                                    width: "100%",
                                                    boxSizing: "border-box",
                                                    "& span": {
                                                        color: "#395663",
                                                        fontWeight: "600"
                                                    }
                                                },
                                                children: [(0, C.jsx)(at.A, {
                                                    sx: {
                                                        width: "18px",
                                                        textAlign: "center"
                                                    },
                                                    children: "\xb7"
                                                }), (0, C.jsx)(u.x6, {
                                                    i18nKey: t,
                                                    components: {
                                                        span: (0, C.jsx)("span", {})
                                                    }
                                                })]
                                            }, t)))
                                        }) : null]
                                    }), (0, C.jsx)(at.A, {
                                        sx: {
                                            marginTop: "8px",
                                            "&>a": {
                                                color: "#4D95B8",
                                                fontSize: "14px",
                                                fontWeight: 500,
                                                lineHeight: "18px",
                                                textDecoration: "none"
                                            }
                                        },
                                        children: (0, C.jsx)(u.x6, {
                                            i18nKey: "edda.what_is_edda",
                                            components: {
                                                a: (0, C.jsx)("a", {
                                                    href: "https://www.osl.com/hk-en/support/article/kA0GB000001I3AH0A0",
                                                    target: "_blank",
                                                    rel: "noreferrer"
                                                })
                                            }
                                        })
                                    }), (0, C.jsx)(at.A, {
                                        sx: {
                                            cursor: "pointer",
                                            marginTop: "16px",
                                            display: "flex",
                                            padding: "24px 20px 20px",
                                            boxSizing: "border-box",
                                            flexDirection: "column",
                                            alignItems: "flex-start",
                                            gap: "16px",
                                            borderRadius: "4px",
                                            border: "1px solid #DFE5E5",
                                            borderColor: "" + (2 === ae ? "#4D95B8" : "#DFE5E5")
                                        },
                                        onClick: () => {
                                            k("payinMethods", "other"), k("eddaId", ""), k("amount", ""), k("amountEdda", ""), le(2)
                                        },
                                        children: (0, C.jsx)(at.A, {
                                            sx: {
                                                color: "#395663",
                                                fontSize: "16px",
                                                fontWeight: "500",
                                                lineHeight: "normal"
                                            },
                                            children: $("edda.fps_or_wire_transfer")
                                        })
                                    })]
                                }), w === N.Ob._OSLLC_COM && "edda" === H && J && (0, C.jsxs)(C.Fragment, {
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1,
                                        sx: {
                                            mt: (0, v.ju)(20)
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml($("edda.deducting_bank"))
                                        }
                                    }), (0, C.jsx)(st.FX, {
                                        iconStyles: {
                                            pr: (0, v.ju)(10),
                                            maxWidth: "2em"
                                        },
                                        selectStyle: {
                                            display: "flex",
                                            height: "48px",
                                            "> .MuiSelect-select ": {
                                                display: "flex",
                                                alignItems: "center",
                                                height: "48px"
                                            },
                                            mt: (0, v.ju)(8),
                                            minHeight: "48px"
                                        },
                                        id: "edda-bank-select",
                                        items: oe,
                                        name: "eddaId",
                                        fullWidth: !0,
                                        placeHolderText: $("placeholder.selectAsset"),
                                        formControlStyles: {
                                            width: "100%"
                                        },
                                        renderItem: t => (0, C.jsx)(Ge.A, {
                                            value: t.value,
                                            disabled: t.disabled,
                                            children: (0, C.jsxs)(at.A, {
                                                sx: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                    width: "100%"
                                                },
                                                children: [(0, C.jsxs)(at.A, {
                                                    sx: {
                                                        display: "flex",
                                                        flex: 1,
                                                        alignItems: "center"
                                                    },
                                                    children: [(0, C.jsx)(F.A, {
                                                        component: "img",
                                                        sx: {
                                                            width: 20,
                                                            height: 20,
                                                            marginRight: "12px",
                                                            flexShrink: 0
                                                        },
                                                        image: t.iconSrc
                                                    }), (0, C.jsxs)(at.A, {
                                                        sx: {
                                                            flex: 1,
                                                            color: "#395664",
                                                            fontSize: "14px",
                                                            wordBreak: "break-word",
                                                            lineHeight: 1
                                                        },
                                                        children: [t.bankCode ? `${t.bankCode}-` : "", t.textKey, t.bankNumber ? `(${t.bankNumber})` : ""]
                                                    })]
                                                }), t.additionalTextKey && (0, C.jsx)(at.A, {
                                                    component: "div",
                                                    sx: {
                                                        flexShrink: 0,
                                                        borderRadius: "4px 0px",
                                                        background: "rgba(242, 162, 49, 0.10)",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        height: "20px",
                                                        padding: "0px 6px",
                                                        color: "#F2A231",
                                                        fontSize: "11px",
                                                        fontWeight: "500",
                                                        lineHeight: "16px"
                                                    },
                                                    children: t.additionalTextKey
                                                })]
                                            })
                                        }, t.value)
                                    }), (0, C.jsx)(at.A, {
                                        sx: {
                                            marginTop: "8px",
                                            color: "#395663",
                                            fontSize: "14px",
                                            lineHeight: "16px",
                                            "& span": {
                                                color: "#32A274"
                                            }
                                        },
                                        children: (0, C.jsx)(u.x6, {
                                            i18nKey: "edda.card_free",
                                            components: {
                                                span: (0, C.jsx)("span", {})
                                            }
                                        })
                                    })]
                                }), w === N.Ob._OSLLC_COM && "HKD" === V && "edda" === H ? (0, C.jsxs)(C.Fragment, {
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1,
                                        sx: {
                                            mt: (0, v.ju)(20)
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml($("v3.funds.form.amount.label"))
                                        }
                                    }), (0, C.jsx)(st.ZQ, {
                                        id: "amountEdda",
                                        "data-test-id": "amountEdda",
                                        name: "amountEdda",
                                        placeholder: Se,
                                        inputStyles: {
                                            width: "100%",
                                            height: "48px",
                                            mt: (0, v.ju)(8),
                                            "& input": {
                                                height: "100% !important",
                                                borderRadius: "4px"
                                            }
                                        },
                                        labelStyle: {
                                            margin: "0",
                                            padding: "0",
                                            width: "100%",
                                            color: "darks.20"
                                        },
                                        labelTypography: b.UM.LABEL_1_MEDIUM,
                                        helperTextTypography: b.UM.LABEL_2,
                                        helperTextStyles: {
                                            mt: (0, v.ju)(8),
                                            color: "negatives.30",
                                            fontSize: (0, v.ju)(12)
                                        }
                                    }, "amountEdda"), (0, C.jsx)(at.A, {
                                        sx: {
                                            display: "flex",
                                            justifyContent: "flex-end",
                                            height: (0, v.ju)(10)
                                        },
                                        children: (0, C.jsx)(st.bg, {
                                            fieldName: "amountEdda",
                                            "data-test-id": "fund-amountEdda-input-error",
                                            errorData: I
                                        })
                                    })]
                                }) : null, w === N.Ob._OSLLC_COM && "edda" !== H || w !== N.Ob._OSLLC_COM ? (0, C.jsxs)(C.Fragment, {
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1,
                                        sx: {
                                            mt: (0, v.ju)(20)
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml($("v3.funds.form.amount.label"))
                                        }
                                    }), (0, C.jsx)(st.ZQ, {
                                        id: "amount",
                                        "data-test-id": "amount",
                                        name: "amount",
                                        placeholder: je,
                                        inputStyles: {
                                            width: "100%",
                                            height: "48px",
                                            mt: (0, v.ju)(8),
                                            "& input": {
                                                height: "100% !important",
                                                borderRadius: "4px"
                                            }
                                        },
                                        labelStyle: {
                                            margin: "0",
                                            padding: "0",
                                            width: "100%",
                                            color: "darks.20"
                                        },
                                        labelTypography: b.UM.LABEL_1_MEDIUM,
                                        helperTextTypography: b.UM.LABEL_2,
                                        helperTextStyles: {
                                            mt: (0, v.ju)(8),
                                            color: "negatives.30",
                                            fontSize: (0, v.ju)(12)
                                        }
                                    }, "amount"), (0, C.jsx)(at.A, {
                                        sx: {
                                            display: "flex",
                                            justifyContent: "flex-end",
                                            height: (0, v.ju)(10)
                                        },
                                        children: (0, C.jsx)(st.bg, {
                                            fieldName: "amount",
                                            "data-test-id": "fund-amount-input-error",
                                            errorData: I
                                        })
                                    })]
                                }) : null]
                            })
                        }))]
                    })]
                })
            }
            var Tt = i(86342),
                Lt = i(73441);

            function wt({
                selectedBank: t,
                selectedCurrency: n,
                selectedAccount: i,
                minLimitAmount: a
            }) {
                const {
                    t: l,
                    i18n: {
                        resolvedLanguage: s
                    }
                } = (0, u.Bd)(), m = (0, o.jL)(), x = (0, o.GV)(D.mj), h = (0, o.GV)(B.EM), p = (0, o.GV)(r.j$), b = (0, o.GV)(d.T0), g = (0, o.GV)(d.PV), [y, j] = (0, f.useState)(!1), [S, C] = (0, f.useState)(""), [T, L] = (0, f.useState)(""), [w, I] = (0, f.useState)(null), _ = (0, o.GV)(d.Ez), [E, O] = (0, f.useState)(v.BS.IDLE);
                (0, f.useEffect)((() => {
                    Tt.y.getAllFees().then((t => {
                        const n = null == t ? void 0 : t.data[0];
                        n && I(n)
                    }))
                }), []);
                const M = (0, f.useCallback)((async () => {
                    var t, n, i;
                    await Promise.all([m((0, B.p7)(null != (t = null == b ? void 0 : b.uuid) ? t : "")), m((0, B.Oy)(null != (n = null == b ? void 0 : b.uuid) ? n : "")), m((0, B.nA)(null != (i = null == b ? void 0 : b.uuid) ? i : ""))]).finally((() => {
                        O(v.BS.FULFILLED)
                    }))
                }), [m, null == b ? void 0 : b.uuid]);
                (0, f.useEffect)((() => {
                    E === v.BS.IDLE && (O(v.BS.PENDING), M())
                }), [E, M]);
                const k = (0, f.useMemo)((() => h ? Object.keys(h.fiats).filter((t => {
                        var n;
                        return (null == p || null == (n = p.currencies[t]) ? void 0 : n.engineSettings.withdrawalsEnabled) && (x && [N.Ob._OSL_COM, N.Ob._OSLSG_COM, N.Ob._OSLLC_COM].includes(x) || (t => {
                            var n, i, a, l;
                            return !(!_ || !_[t]) && (_ && null != (n = _[t]) && n.balance ? null == (i = _[t]) ? void 0 : i.balance : 0) + (_ && null != (a = _[t]) && a.brokerage ? null == (l = _[t]) ? void 0 : l.brokerage : 0) > 0
                        })(t) || t === g)
                    })).map((t => {
                        const n = null == p ? void 0 : p.currencies[t];
                        return {
                            textKey: l(`fees.currency.${t}`),
                            value: t,
                            disabled: !1,
                            iconSrc: n && v.zH.getCcyIconUrl(t, n)
                        }
                    })) : []), [h, null == p ? void 0 : p.currencies, x, g, l, _]),
                    V = (0, f.useMemo)((() => [A.$X.USD, A.$X.HKD].map((t => {
                        const n = null == p ? void 0 : p.currencies[t];
                        return {
                            textKey: l(`fees.currency.${t}`),
                            value: t,
                            disabled: !1,
                            iconSrc: n && v.zH.getCcyIconUrl(t, n)
                        }
                    }))), [null == p ? void 0 : p.currencies]),
                    {
                        requestWith2FA: R
                    } = (0, Lt.rA)(vt.p.submitCashWithdrawal, (t => {
                        var i, a, l;
                        j(!0), (0, c.KI)("withdraw_amount_cta", "withdraw", null != n ? n : "", null != s ? s : "", v.DW.convertFromLocalString(null != (i = null == t || null == (a = t.data) || null == (a = a.metaData) ? void 0 : a.utilized) ? i : "0"), null != (l = null == b ? void 0 : b.uuid) ? l : "")
                    }), (t => {
                        var n, i, a, l;
                        C(null != (n = null == (i = t.data) || null == (i = i.error) || null == (i = i.errors) || null == (i = i.amount) ? void 0 : i.i18n) ? n : ""), L(null != (a = null == (l = t.data) || null == (l = l.error) ? void 0 : l.i18n) ? a : "")
                    })),
                    G = (0, f.useCallback)((t => {
                        var n;
                        R({
                            accountGroupUuid: null != (n = null == b ? void 0 : b.uuid) ? n : "",
                            amount: Number(t.amount),
                            ccy: t.currency,
                            withdrawMethod: "bank",
                            withdrawMethodId: t.bank
                        })
                    }), [R, null == b ? void 0 : b.uuid]),
                    H = (0, f.useMemo)((() => {
                        var t, i;
                        return n && null != (t = Number(null == h || null == (i = h.fiatStats[n]) ? void 0 : i.balance)) ? t : 0
                    }), [n, h]),
                    U = (0, f.useMemo)((() => {
                        var i, a, o, s, r, d, c, u, m, x, b, g, y, f, A, j, S, C, T, L, I, _, E, D, B;
                        if (!n) return;
                        const O = null != (i = null == t ? void 0 : t.id) ? i : "",
                            M = null == p ? void 0 : p.currencies[n],
                            N = null == h ? void 0 : h.banks[n],
                            k = null == h || null == (a = h.banks[n]) || null == (a = a[O]) ? void 0 : a.methodAlias.split(".")[0],
                            V = null != (o = Number(k && (null == w || null == (s = w.fiatWithdrawal[n][k]) ? void 0 : s.feeAbs))) ? o : 0,
                            R = null != (r = Number(k && (null == w || null == (d = w.fiatWithdrawal[n][k]) ? void 0 : d.feePer))) ? r : 0;
                        return {
                            balance: v.DW.currencySymbol(null != (c = null == M ? void 0 : M.symbol) ? c : "", null != (u = Number(H)) ? u : 0, null != (m = null == M ? void 0 : M.decimals) ? m : 2),
                            fee: V > 0 && R > 0 ? V + R : V > 0 && !R ? V : !V && R > 0 ? R : l("fees.charge.free"),
                            max: v.DW.currencySymbol(null != (x = null == M ? void 0 : M.symbol) ? x : "", null != (b = Number(null == N || null == (g = N[O]) ? void 0 : g.maxOriginal)) ? b : 0, null != (y = null == M ? void 0 : M.decimals) ? y : 2),
                            limit: v.DW.currencySymbol(null != (f = null == M ? void 0 : M.symbol) ? f : "", null != (A = Number(null == N || null == (j = N[O]) ? void 0 : j.limit)) ? A : 0, null != (S = null == M ? void 0 : M.decimals) ? S : 2),
                            utilised: v.DW.currencySymbol(null != (C = null == M ? void 0 : M.symbol) ? C : "", null != (T = Number(null == N || null == (L = N[O]) ? void 0 : L.utilised)) ? T : 0, null != (I = null == M ? void 0 : M.decimals) ? I : 2),
                            availableBalance: v.DW.currencySymbol(null != (_ = null == M ? void 0 : M.symbol) ? _ : "", null != (E = Number(null == N || null == (D = N[O]) ? void 0 : D.availableBalance)) ? E : 0, null != (B = null == M ? void 0 : M.decimals) ? B : 2)
                        }
                    }), [w, n, p, t, l, H, h]),
                    F = (0, f.useCallback)((t => {
                        return Number(t) < (null != a ? a : 0) ? String(l("validation.error.min.notmet", {
                            param0: null != a ? a : 0
                        })) : !(Number(t) > (null != i && i.max ? Number(null == i ? void 0 : i.max) : Number.MAX_VALUE)) || String(l("validation.error.max.notmet", {
                            param0: null != (n = null == i ? void 0 : i.max) ? n : Number.MAX_VALUE
                        }));
                        var n
                    }), [null == i ? void 0 : i.max, a, l]);
                return {
                    fiatList: k,
                    allFiatList: V,
                    loadingStatus: E,
                    onSubmit: G,
                    successPaymentOut: y,
                    submitAmountError: S,
                    submitError: T,
                    totalBalance: H,
                    balanceData: U,
                    amountValidation: F
                }
            }
            var It = i(76784);
            const _t = ({
                    selectedCurrency: t,
                    selectedBank: n,
                    selectedAccount: i,
                    balanceData: a,
                    amount: l
                }) => {
                    var o, s;
                    const {
                        t: r
                    } = (0, u.Bd)();
                    return n ? (0, C.jsxs)(p.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: [(0, C.jsx)(h.A, {
                            variant: b.UM.HEADING_6_BOLD,
                            sx: {
                                mt: (0, v.ju)(20),
                                mb: (0, v.ju)(20)
                            },
                            children: r("funds.generic.withdraw.processing.label")
                        }), (0, C.jsxs)(p.A, {
                            children: [(0, C.jsx)(p.A, {
                                children: (0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    children: r("funds.withdrawl.confirmed.description")
                                })
                            }), (0, C.jsx)(be.A, {
                                component: ge.A,
                                sx: {
                                    boxShadow: "none"
                                },
                                children: (0, C.jsx)(ye.A, {
                                    sx: {
                                        border: "none"
                                    },
                                    children: (0, C.jsxs)(ve.A, {
                                        sx: {
                                            border: "none"
                                        },
                                        children: [(0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("funds.generic.header.asset.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: r(`fees.currency.${t}`)
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("heading.amount.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: l
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("label.withdraw.fee"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null == a ? void 0 : a.fee
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("funds.generic.bank.account.number.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null == n ? void 0 : n.accountNumber
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("heading.bank.generic.beneficiaryName.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null != (o = null == n ? void 0 : n.beneficiaryName) ? o : null == n ? void 0 : n.accountName
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [r("funds.generic.withdrawl.method.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: r(`fees.fundingType.${null==i||null==(s=i.methodAlias)?void 0:s.split(".")[0]}`)
                                            })]
                                        })]
                                    })
                                })
                            })]
                        }), (0, C.jsx)(It.A, {
                            href: k.GJ[k.pS.ACTIVITIES].path,
                            className: "account-activity-link",
                            children: (0, C.jsx)(U.A, {
                                variant: "contained",
                                sx: {
                                    width: "100%",
                                    mb: (0, v.ju)(20),
                                    height: 44,
                                    " > p ": {
                                        fontWeight: 700
                                    }
                                },
                                children: (0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    children: r("funds.generic.button.view.activities.label")
                                })
                            })
                        }), (0, C.jsx)(p.A, {
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: `${r("fees.withdrawalNote")}`
                                }
                            })
                        })]
                    }) : null
                },
                Et = ({
                    selectedCurrency: t,
                    selectedBank: n,
                    selectedAccount: i,
                    handleConfirmation: a,
                    balanceData: l,
                    amount: o,
                    setSteps: s
                }) => {
                    var r, d;
                    const {
                        t: c
                    } = (0, u.Bd)();
                    return (0, C.jsxs)(p.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.UM.HEADING_6_BOLD,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    flex: 1
                                },
                                children: c("funds.add.bank.confirmation.title")
                            }), (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    alignSelf: "flex-end",
                                    flexGrow: "inherit",
                                    "&:hover": {
                                        cursor: "pointer",
                                        textDecoration: "underline"
                                    },
                                    color: "#1A73E8"
                                },
                                onClick: () => s(0),
                                children: c("funds.button.back.label")
                            })]
                        }), (0, C.jsx)(p.A, {
                            children: (0, C.jsx)(be.A, {
                                component: ge.A,
                                sx: {
                                    boxShadow: "none"
                                },
                                children: (0, C.jsx)(ye.A, {
                                    sx: {
                                        border: "none"
                                    },
                                    children: (0, C.jsxs)(ve.A, {
                                        sx: {
                                            border: "none"
                                        },
                                        children: [(0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("funds.generic.header.asset.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: c(`fees.currency.${t}`)
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("heading.amount.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: o
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("label.withdraw.fee"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null == l ? void 0 : l.fee
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("funds.generic.bank.account.number.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null == n ? void 0 : n.accountNumber
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("heading.bank.generic.beneficiaryName.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: null != (r = null == n ? void 0 : n.beneficiaryName) ? r : null == n ? void 0 : n.accountName
                                            })]
                                        }), (0, C.jsxs)(se.A, {
                                            sx: {
                                                border: "none"
                                            },
                                            children: [(0, C.jsx)(re.A, {
                                                children: (0, C.jsxs)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: [c("funds.generic.withdrawl.method.label"), ":"]
                                                })
                                            }), (0, C.jsx)(re.A, {
                                                align: "right",
                                                children: c(`fees.fundingType.${null==i||null==(d=i.methodAlias)?void 0:d.split(".")[0]}`)
                                            })]
                                        })]
                                    })
                                })
                            })
                        }), (0, C.jsx)(U.A, {
                            variant: "contained",
                            sx: {
                                width: "100%",
                                mb: (0, v.ju)(20),
                                height: 44,
                                " > p ": {
                                    fontWeight: 700
                                }
                            },
                            onClick: a,
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                children: c("button.confirm.label")
                            })
                        }), (0, C.jsx)(p.A, {
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: `${c("fees.withdrawalNote")}`
                                }
                            })
                        })]
                    })
                };
            var Dt = i(51416),
                Bt = i(787),
                Ot = i(19528),
                Mt = i(76320);

            function Nt({
                currency: t,
                onCancel: n,
                onSuccess: i
            }) {
                const {
                    t: l
                } = (0, u.Bd)(), s = (0, H.A)(), r = (0, o.GV)(B.xH), c = (0, o.GV)(d.T0), m = (0, o.GV)(B.vM), {
                    onSubmit: x,
                    form: y,
                    getFooterI18nString: f,
                    methodsAvailable: v,
                    formValues: A,
                    methodSelected: j,
                    isLoading: S,
                    isMethodWithDynamicFields: T,
                    generalError: L,
                    countrySelected: w,
                    isCountryFieldRequired: I,
                    countriesItems: _
                } = (0, Bt.Tv)({
                    currency: t,
                    userCurrentSubaccount: c,
                    bankMetaData: r,
                    onSuccess: i,
                    isBankWireIntermediaryExpanded: m
                });
                return (0, C.jsx)(a.Ay, {
                    container: !0,
                    flexDirection: "column",
                    "data-test-id": "add-bank-form",
                    children: (0, C.jsx)(ot.Op, Object.assign({}, y, {
                        children: j && (0, C.jsxs)(st.lV, {
                            controls: (0, C.jsx)(st.LT, {
                                wrapperStyles: {
                                    flexDirection: "row-reverse",
                                    justifyContent: "flex-end",
                                    "& button:nth-of-type(2)": {
                                        marginRight: "15px"
                                    }
                                },
                                primaryButtonTextKey: "button.submit.label",
                                secondaryButtonTextKey: "button.cancel.label",
                                onSecondaryButtonClick: n,
                                primaryButtonLoading: S
                            }),
                            onSubmit: x,
                            children: [(0, C.jsx)(a.Ay, {
                                item: !0,
                                sm: 12,
                                children: (0, C.jsx)(h.A, {
                                    "data-test-id": "add-bank-form-label",
                                    variant: b.UM.LABEL_1,
                                    sx: {
                                        color: s.palette.grey[600],
                                        borderBottom: `1px solid ${s.palette.grey[400]}`,
                                        paddingBottom: "10px",
                                        marginBottom: "20px",
                                        display: "block"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(l("button.addbank.label"))
                                    }
                                })
                            }), (0, C.jsx)(a.Ay, {
                                item: !0,
                                sm: 12,
                                children: f(j) && (0, C.jsx)(h.A, {
                                    "data-test-id": "add-bank-form-instructions",
                                    variant: b.UM.LABEL_1,
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(l(`bankinfo.${f(j)}.footer.instructions`))
                                    }
                                })
                            }), (0, C.jsxs)(a.Ay, {
                                item: !0,
                                sm: 12,
                                container: !0,
                                flexDirection: "column",
                                children: [(0, C.jsx)(h.A, {
                                    "data-test-id": "form-methods-select-label",
                                    sx: {
                                        margin: "10px 0",
                                        color: s.palette.grey[900],
                                        display: "block"
                                    },
                                    variant: b.UM.LABEL_1,
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(l("heading.transfermethod.label"))
                                    }
                                }), (0, C.jsx)(st.FX, {
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    selectStyle: s.mixins.defaultSelectComponentStyle,
                                    "data-test-id": "form-methods-select",
                                    id: "form-methods-select",
                                    items: v,
                                    name: "method"
                                })]
                            }), I(j) && (0, C.jsxs)(a.Ay, {
                                item: !0,
                                sm: 12,
                                container: !0,
                                flexDirection: "column",
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        "data-test-id": "form-country-select-label",
                                        sx: {
                                            margin: "10px 0",
                                            color: s.palette.grey[900],
                                            display: "block"
                                        },
                                        variant: b.UM.LABEL_1,
                                        component: "span",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(l("heading.bank.generic.country.label"))
                                        }
                                    }), (0, C.jsx)(h.A, {
                                        component: "span",
                                        sx: {
                                            color: "red",
                                            marginLeft: "4px",
                                            mt: "10px"
                                        },
                                        variant: b.UM.LABEL_1,
                                        children: "*"
                                    })]
                                }), (0, C.jsx)(st.FX, {
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    selectStyle: s.mixins.defaultSelectComponentStyle,
                                    "data-test-id": "form-country-select",
                                    id: "form-country-select",
                                    disabled: !1,
                                    items: _,
                                    name: "country"
                                })]
                            }), T(j) ? Object.keys(A[j]).map((t => (0, C.jsx)(a.Ay, {
                                container: !0,
                                flexDirection: "column",
                                children: (0, C.jsx)(a.Ay, {
                                    sm: 12,
                                    item: !0,
                                    children: (0, C.jsx)(Ot.q, {
                                        variant: b.UM.LABEL_1,
                                        fieldName: t,
                                        method: j
                                    })
                                })
                            }, t))) : (0, C.jsx)(Mt.Q, {
                                variant: b.UM.LABEL_1,
                                selectedCurrency: t,
                                methodSelected: j,
                                countrySelected: w
                            }), L && (0, C.jsx)(a.Ay, {
                                item: !0,
                                sm: 12,
                                sx: {
                                    marginTop: "20px"
                                },
                                container: !0,
                                flexDirection: "column",
                                children: (0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    sx: {
                                        color: s.palette.error.main,
                                        fontFamily: "Lato"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(L)
                                    }
                                })
                            })]
                        })
                    }))
                })
            }
            const kt = ({
                    setParentSteps: t,
                    fiatList: n
                }) => {
                    const {
                        t: i
                    } = (0, u.Bd)(), [a, l] = (0, f.useState)(null), [o, s] = (0, f.useState)(!1), r = (0, ot.mN)({
                        defaultValues: {
                            currency: "",
                            bank: "",
                            amount: "",
                            method: ""
                        },
                        mode: "onChange"
                    }), d = (0, C.jsxs)(p.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.UM.HEADING_6_BOLD,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    flex: 1
                                },
                                children: i("funds.addBankMethodComponent.title")
                            }), (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    alignSelf: "flex-end",
                                    flexGrow: "inherit",
                                    "&:hover": {
                                        cursor: "pointer",
                                        textDecoration: "underline"
                                    },
                                    color: "#1A73E8"
                                },
                                onClick: () => t(0),
                                children: i("funds.button.back.label")
                            })]
                        }), (0, C.jsx)(ot.Op, Object.assign({}, r, {
                            children: (0, C.jsxs)(st.lV, {
                                bodyWrapperStyles: {
                                    display: "flex",
                                    flexDirection: "column",
                                    pt: 0,
                                    width: "100%"
                                },
                                onSubmit: () => {},
                                controls: (0, C.jsx)(st.LT, {
                                    primaryButtonDisabled: !1,
                                    wrapperStyles: {
                                        flexGrow: 1,
                                        alignItems: "flex-end",
                                        pt: 0,
                                        "& button[type='submit']": {
                                            width: "100%"
                                        }
                                    },
                                    isPrimaryButtonVisible: !1,
                                    primaryButtonTextKey: i("funds.add.account.label")
                                }),
                                children: [(0, C.jsxs)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    sx: {
                                        mt: (0, v.ju)(20)
                                    },
                                    children: [i("funds.generic.header.asset.label"), ":"]
                                }), (0, C.jsx)(st.FX, {
                                    id: "fund-currency-select",
                                    items: n,
                                    name: "currency",
                                    fullWidth: !0,
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    iconStyles: {
                                        pr: (0, v.ju)(10),
                                        maxWidth: "2em"
                                    },
                                    selectStyle: {
                                        mt: (0, v.ju)(8),
                                        display: "flex",
                                        "> .MuiSelect-select ": {
                                            display: "flex"
                                        }
                                    },
                                    onChange: t => {
                                        l(t.target.value)
                                    },
                                    placeHolderText: i("placeholder.selectAsset")
                                })]
                            })
                        }))]
                    }), c = (0, C.jsx)(p.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: (0, C.jsx)(p.A, {
                            sx: {
                                display: "flex"
                            },
                            children: a && (0, C.jsx)(Nt, {
                                currency: a,
                                onCancel: () => {
                                    l(null), t(0)
                                },
                                onSuccess: () => {
                                    s(!0)
                                }
                            })
                        })
                    });
                    return o ? (0, C.jsxs)(p.A, {
                        sx: {
                            padding: (0, v.ju)(20)
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex"
                            },
                            children: [(0, C.jsxs)(h.A, {
                                variant: b.UM.HEADING_6_BOLD,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    flex: 1
                                },
                                children: [i("funds.addedBankMethodComponent.title"), " ", (0, C.jsx)(Dt.A, {
                                    fontSize: "large",
                                    color: "success"
                                })]
                            }), (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                sx: {
                                    mt: (0, v.ju)(20),
                                    mb: (0, v.ju)(20),
                                    alignSelf: "flex-end",
                                    flexGrow: "inherit"
                                }
                            })]
                        }), (0, C.jsx)(U.A, {
                            variant: "contained",
                            onClick: () => t(0),
                            sx: Object.assign({}, b.zQ.typography[b.UM.LABEL_1_MEDIUM], {
                                textTransform: "none",
                                color: "#ffffff"
                            }),
                            fullWidth: !0,
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(i("funds.button.back.withdraw.label"))
                                }
                            })
                        })]
                    }) : a ? c : d
                },
                Vt = () => {
                    var t, n, i, a, s, d, c, m, x, p, y;
                    const {
                        getMinLimitAmount: A
                    } = (0, B.VS)(), {
                        t: j
                    } = (0, u.Bd)(), [S, T] = (0, f.useState)(null), [L, w] = (0, f.useState)(null), [I, _] = (0, f.useState)(null), [E, D] = (0, f.useState)(0), O = (0, o.GV)(B.EM), M = (0, o.GV)(B.SJ), [N, k] = (0, f.useState)(null), V = (0, o.GV)(r.j$), R = (0, f.useMemo)((() => A({
                        isPI: !1,
                        actionType: "withdrawal",
                        transferType: "HKG_BANK_TRANSFER" === (null == L ? void 0 : L.methodAlias) ? "bankTransfer" : "bankWire",
                        ccy: (null == L ? void 0 : L.ccy) || "HKD"
                    })), [L]), {
                        loadingStatus: G,
                        fiatList: H,
                        onSubmit: P,
                        successPaymentOut: $,
                        balanceData: W,
                        amountValidation: z
                    } = wt({
                        selectedBank: I,
                        selectedCurrency: S,
                        selectedAccount: L,
                        minLimitAmount: R
                    }), K = (0, ot.mN)({
                        defaultValues: {
                            currency: "",
                            bank: "",
                            amount: ""
                        },
                        mode: "onChange"
                    }), Y = () => {
                        P(N)
                    }, X = (0, f.useMemo)((() => {
                        if (S && O) {
                            if (!O.banks[S]) return [];
                            const t = null == O ? void 0 : O.banks[S],
                                n = [];
                            return Object.keys(t).forEach((i => {
                                var a;
                                const l = t[i];
                                n.push({
                                    textKey: `\n          <strong>${j("heading.transfermethod.label")}</strong>: ${j(`fees.fundingType.${null==(a=l.methodAlias)?void 0:a.split(".")[0]}`)} <br/>\n          <strong>${j("funds.bank.alias.label")}</strong>: ${l.alias}\n          `,
                                    value: l.id,
                                    disabled: !1
                                })
                            })), n
                        }
                        return []
                    }), [S, O, j]);
                    console.log("selectedAccount", L);
                    const J = (0, f.useMemo)((() => L && L ? j("placeholder.min.amount", {
                            param0: null != R ? R : 0
                        }) : ""), [R, L, j]),
                        q = L ? parseFloat(null == L ? void 0 : L.availableBalance) - parseFloat(null == L ? void 0 : L.utilised) : 0,
                        Z = (0, C.jsx)(l.qH, {
                            loadingStatus: G,
                            children: (0, C.jsxs)(at.A, {
                                sx: {
                                    padding: (0, v.ju)(20)
                                },
                                children: [(0, C.jsxs)(at.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        borderRadius: "8px",
                                        background: "rgba(255, 170, 0, 0.06)",
                                        padding: "10px 12px",
                                        gap: "8px",
                                        color: "#F5A300"
                                    },
                                    children: [(0, C.jsx)(F.A, {
                                        component: "img",
                                        sx: {
                                            width: (0, v.ju)(16),
                                            height: (0, v.ju)(16)
                                        },
                                        image: "images/yellow-warning.svg"
                                    }), (0, C.jsx)(h.A, {
                                        variant: b.UM.BODY_2_BOLD,
                                        sx: {
                                            lineHeight: "16px",
                                            fontSize: "12px"
                                        },
                                        children: j("v3.funds.withdrawal.fee_tips")
                                    })]
                                }), (0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_1,
                                    sx: {
                                        mt: (0, v.ju)(20)
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(j("v3.funds.withdrawal.description"))
                                    }
                                }), (0, C.jsx)(ot.Op, Object.assign({}, K, {
                                    children: (0, C.jsxs)(st.lV, {
                                        bodyWrapperStyles: {
                                            display: "flex",
                                            flexDirection: "column",
                                            pt: 0,
                                            width: "100%"
                                        },
                                        onSubmit: t => {
                                            D(E + 1), k(t)
                                        },
                                        controls: (0, C.jsx)(st.LT, {
                                            primaryButtonDisabled: !S || !L || q <= 0,
                                            wrapperStyles: {
                                                flexGrow: 1,
                                                alignItems: "flex-end",
                                                pt: 0,
                                                "& button[type='submit']": {
                                                    width: "100%",
                                                    fontFamily: "Bai Jamjuree, Lato, Roboto, Helvetica, Arial, sans-serif"
                                                }
                                            },
                                            primaryButtonTextKey: j("funds.button.next.label"),
                                            primaryButtonTypography: b.UM.LABEL_1
                                        }),
                                        children: [(0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1,
                                            sx: {
                                                mt: (0, v.ju)(20)
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(j("v3.funds.form.asset.label"))
                                            }
                                        }), (0, C.jsx)(st.FX, {
                                            id: "fund-currency-select",
                                            items: H,
                                            name: "currency",
                                            fullWidth: !0,
                                            formControlStyles: {
                                                width: "100%"
                                            },
                                            iconStyles: {
                                                pr: (0, v.ju)(10),
                                                maxWidth: "2em",
                                                objectFit: "unset"
                                            },
                                            selectStyle: {
                                                mt: (0, v.ju)(8),
                                                display: "flex",
                                                "> .MuiSelect-select ": {
                                                    display: "flex"
                                                }
                                            },
                                            onChange: t => {
                                                T(t.target.value), w(null), _(null)
                                            },
                                            placeHolderText: j("placeholder.selectAsset")
                                        }), (0, C.jsxs)(at.A, {
                                            sx: {
                                                display: "block",
                                                height: "3em",
                                                mb: ""
                                            },
                                            children: [(0, C.jsxs)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                sx: {
                                                    mt: (0, v.ju)(20),
                                                    float: "left"
                                                },
                                                children: [j("funds.generic.bank.name.label"), ":"]
                                            }), (0, C.jsx)(U.A, {
                                                color: "primary",
                                                variant: "contained",
                                                size: "small",
                                                fullWidth: !1,
                                                sx: {
                                                    maxWidth: (0, v.ju)(200),
                                                    mt: (0, v.ju)(10),
                                                    float: "right"
                                                },
                                                onClick: () => {
                                                    D(2)
                                                },
                                                children: (0, C.jsx)(h.A, {
                                                    variant: b.UM.LABEL_1,
                                                    children: j("button.addbank.label")
                                                })
                                            })]
                                        }), (0, C.jsx)(st.FX, {
                                            id: "fund-bank-select",
                                            items: X,
                                            name: "bank",
                                            disabled: 0 === X.length,
                                            onChange: t => {
                                                if (!S || !O) return;
                                                const n = null == O ? void 0 : O.banks[S][t.target.value];
                                                w(n);
                                                const i = M.filter((t => t.id === (null == n ? void 0 : n.id)));
                                                _(i[0])
                                            },
                                            formControlStyles: {
                                                width: "100%",
                                                label: {
                                                    top: "-5px"
                                                }
                                            },
                                            placeHolderText: j("placeholder.selectBankAccount")
                                        }), (0, C.jsxs)(h.A, {
                                            variant: b.UM.LABEL_1,
                                            sx: {
                                                mt: (0, v.ju)(20)
                                            },
                                            children: [j("heading.amount.label"), ":"]
                                        }), (0, C.jsx)(st.dD, {
                                            id: "fund-amount-input",
                                            "data-test-id": "fund-amount-input",
                                            name: "amount",
                                            placeholder: J,
                                            disabled: !L,
                                            validate: {
                                                amountValidation: z
                                            },
                                            prefix: S && null != (t = null == V ? void 0 : V.currencies[S].symbol) ? t : "",
                                            fixedDecimalScale: !0,
                                            allowNegative: !1,
                                            decimalScale: S && null != (n = null == V ? void 0 : V.currencies[S].decimals) ? n : 0,
                                            sx: {
                                                mt: (0, v.ju)(10),
                                                "& .MuiInputBase-input ": {
                                                    padding: "8px 14px"
                                                }
                                            }
                                        }, "fund-amount-input"), (0, C.jsx)(at.A, {
                                            sx: {
                                                display: "flex",
                                                justifyContent: "flex-end",
                                                height: (0, v.ju)(10)
                                            },
                                            children: (0, C.jsx)(st.bg, {
                                                fieldName: "amount",
                                                "data-test-id": "fund-amount-input-error"
                                            })
                                        }), (0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1,
                                            sx: {
                                                width: "100%",
                                                mt: (0, v.ju)(20),
                                                minHeight: (0, v.ju)(50)
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(L ? `\n                <strong>${null==(i=j("label.withdraw.balance"))?void 0:i.toUpperCase()}: </strong>\n                ${v.DW.currencySymbol(null==L?void 0:L.symbol,null!=L&&L.availableBalance?parseFloat(null==L?void 0:L.availableBalance):0)}\n                 <br/> <br/>\n                <strong>${null==(a=j("fees.title.fee"))?void 0:a.toUpperCase()}: </strong>\n                ${null!=L&&L.feeAbs||null!=L&&L.feeAbs&&(null==L||null==(s=L.feeAbs)?void 0:s.toFixed(8))===(null==(d=parseFloat("0.00"))?void 0:d.toFixed(8))?v.DW.currencySymbol(null==L?void 0:L.symbol,null!=L&&L.feeAbs?null==L?void 0:L.feeAbs:0):j("fees.charge.free")}\n                <br/>\n                ` : "")
                                            }
                                        })]
                                    })
                                }))]
                            })
                        });
                    return $ ? (0, C.jsx)(_t, {
                        selectedAccount: L,
                        selectedBank: I,
                        selectedCurrency: S,
                        balanceData: W,
                        amount: v.DW.currencySymbol(S && null != (c = null == V || null == (m = V.currencies[S]) ? void 0 : m.symbol) ? c : "", null != (x = Number(N ? null == N ? void 0 : N.amount : 0)) ? x : 0, S && null != (p = null == V || null == (y = V.currencies[S]) ? void 0 : y.decimals) ? p : 2)
                    }) : (() => {
                        var t, n, i, a, l;
                        switch (E) {
                            case 0:
                            default:
                                return Z;
                            case 1:
                                return (0, C.jsx)(Et, {
                                    selectedAccount: L,
                                    selectedBank: I,
                                    selectedCurrency: S,
                                    handleConfirmation: Y,
                                    balanceData: W,
                                    setSteps: D,
                                    amount: v.DW.currencySymbol(S && null != (t = null == V || null == (n = V.currencies[S]) ? void 0 : n.symbol) ? t : "", null != (i = Number(N ? null == N ? void 0 : N.amount : 0)) ? i : 0, S && null != (a = null == V || null == (l = V.currencies[S]) ? void 0 : l.decimals) ? a : 2)
                                });
                            case 2:
                                return (0, C.jsx)(kt, {
                                    setParentSteps: D,
                                    fiatList: H
                                })
                        }
                    })()
                };
            var Rt = i(99471);

            function Gt(t) {
                const n = (0, o.GV)(d.$u),
                    i = (0, o.GV)(B.P5),
                    a = (0, o.GV)(B.Ry),
                    s = (0, o.GV)(d.T0),
                    {
                        loadingStatus: r
                    } = (0, Rt.z)(n, i, a, s),
                    c = function(t) {
                        const {
                            goEddaNextAuthModel: n,
                            goEddaNext2fa: i
                        } = t;
                        return (0, f.useCallback)((t => {
                            switch (t) {
                                case O.v2.DEPOSIT:
                                    return (0, C.jsx)(Ct, {
                                        goEddaNextAuthModel: n,
                                        goEddaNext2fa: i
                                    });
                                case O.v2.WITHDRAWAL:
                                    return (0, C.jsx)(Vt, {});
                                case O.v2.TRANSFER:
                                default:
                                    return (0, C.jsx)(p.A, {})
                            }
                        }), [i, n])
                    }(t);
                return r !== v.ON.SUCCESS ? (0, C.jsx)(l.y$, {}) : c(Object.values(O.v2).find((t => t === a)))
            }
            var Ht = i(2520);
            const Ut = (0, f.forwardRef)(((t, n) => {
                    const [i, a] = (0, f.useState)(!1), [r, m] = (0, f.useState)({
                        open: !1,
                        title: "",
                        desc: ""
                    }), [x, y] = (0, f.useState)({
                        title: "",
                        content: "",
                        btnText: ""
                    }), [A, j] = (0, f.useState)({
                        title: "",
                        reasonInfo: "",
                        confirmBtnText: "",
                        bankInfo: {
                            icon: "",
                            cardText: ""
                        }
                    }), S = () => a(!0), T = () => a(!1), L = (t, n) => m({
                        open: !0,
                        title: t,
                        desc: n
                    }), [w, I] = (0, f.useState)(!1), [_, E] = (0, f.useState)(""), [D, M] = (0, f.useState)({}), [V, R] = (0, f.useState)({
                        bankName: "",
                        bankCode: "",
                        bankNumber: "",
                        username: "",
                        idType: "",
                        idAccountNumber: "",
                        eddaId: "",
                        yubikey: "",
                        secretKey: "",
                        email: ""
                    }), [G, P] = (0, f.useState)(!1), [$, W] = (0, f.useState)(!1), [z, K] = (0, f.useState)(!1), [Y, X] = (0, f.useState)({
                        title: "",
                        content: "",
                        btnText: ""
                    }), [q, Z] = (0, f.useState)(!1), [Q, ee] = (0, f.useState)(""), [te, ne] = (0, f.useState)(""), [ie, ae] = (0, f.useState)(!1), {
                        t: le
                    } = (0, u.Bd)(), oe = (0, o.GV)(s.Gt), se = (0, o.GV)(d.$u), re = (0, o.GV)(s.Wp), {
                        parsedConfig: de
                    } = (0, c.Qp)(), ce = (0, H.A)(), ue = (0, J.A)(ce.breakpoints.down("md")), me = (0, J.A)(ce.breakpoints.down("lg")), [xe, he] = (0, f.useState)(!1), {
                        accountActionButtons: pe,
                        onAccountActionButtonClick: be
                    } = function({
                        selectedGroupItem: t,
                        tradingButtonsConfig: n,
                        userInfo: i
                    }) {
                        const {
                            t: a
                        } = (0, u.Bd)(), l = (0, o.jL)(), s = (0, Qe.Zp)(), r = null == i ? void 0 : i.verificationState, d = (0, f.useMemo)((() => {
                            const n = null == t ? void 0 : t.userSubaccount.ownerProfile;
                            return {
                                depositRestriction: (null == i ? void 0 : i.depositRestricted) || (null == n ? void 0 : n.depositRestricted) || (null == t ? void 0 : t.userSubaccount.depositRestricted) || (null == i ? void 0 : i.depositFiatRestricted) || (null == n ? void 0 : n.depositFiatRestricted) || (null == i ? void 0 : i.depositFiatPageRestricted),
                                withdrawalRestriction: (null == i ? void 0 : i.withdrawalRestricted) || (null == n ? void 0 : n.withdrawalRestricted) || (null == t ? void 0 : t.userSubaccount.withdrawalRestricted) || (null == i ? void 0 : i.withdrawalFiatRestricted) || (null == n ? void 0 : n.withdrawalFiatRestricted),
                                tradeRestriction: (null == i ? void 0 : i.tradeRestricted) || (null == n ? void 0 : n.tradeRestricted) || (null == t ? void 0 : t.userSubaccount.tradeRestricted),
                                leverageRestriction: (null == i ? void 0 : i.leverageRestricted) || (null == n ? void 0 : n.leverageRestricted) || (null == t ? void 0 : t.userSubaccount.leverageRestricted),
                                rfqRestriction: (null == i ? void 0 : i.rfqRestricted) || (null == n ? void 0 : n.rfqRestricted) || (null == t ? void 0 : t.userSubaccount.rfqRestricted),
                                transferFundRestriction: (null == i ? void 0 : i.transferFundRestricted) || (null == n ? void 0 : n.transferFundRestricted) || (null == t ? void 0 : t.userSubaccount.transferFundRestricted)
                            }
                        }), [null == t ? void 0 : t.userSubaccount.ownerProfile, null == t ? void 0 : t.userSubaccount.depositRestricted, null == t ? void 0 : t.userSubaccount.withdrawalRestricted, null == t ? void 0 : t.userSubaccount.tradeRestricted, null == t ? void 0 : t.userSubaccount.leverageRestricted, null == t ? void 0 : t.userSubaccount.rfqRestricted, null == t ? void 0 : t.userSubaccount.transferFundRestricted, null == i ? void 0 : i.depositRestricted, null == i ? void 0 : i.depositFiatRestricted, null == i ? void 0 : i.withdrawalRestricted, null == i ? void 0 : i.withdrawalFiatRestricted, null == i ? void 0 : i.tradeRestricted, null == i ? void 0 : i.leverageRestricted, null == i ? void 0 : i.rfqRestricted, null == i ? void 0 : i.transferFundRestricted, null == i ? void 0 : i.depositFiatPageRestricted]);
                        return {
                            accountActionButtons: (0, f.useMemo)((() => [{
                                isVisible: (null == n ? void 0 : n.showDeposit) && (!t || et.HR.subaccountHasPermission(t.userSubaccount, v.zj.DEPOSIT)),
                                isDisabled: r !== v.YC.VERIFIED || (null == d ? void 0 : d.depositRestriction),
                                hasDisabledModal: null == d ? void 0 : d.depositRestriction,
                                navigateTo: `${k.GJ[k.pS.FUNDS].path}?ccy=${null==t?void 0:t.ccy}`,
                                titleKey: a("v3.dashboard.deposit.button").toUpperCase(),
                                title: a("v3.dashboard.deposit.button"),
                                disabledModalTitle: a("v3.dashboard.deposit.ban_title"),
                                disabledModalDesc: a("v3.dashboard.deposit.ban_desc"),
                                fundsAction: O.v2.DEPOSIT,
                                image: "images/v3/Deposit.svg",
                                dialog: !0,
                                sx: {
                                    backgroundColor: "v3primary.30",
                                    borderColor: "v3primary.30"
                                },
                                typographySx: {
                                    color: "lights.5"
                                }
                            }, {
                                isVisible: (null == n ? void 0 : n.showWithdraw) && (!t || et.HR.subaccountHasPermission(t.userSubaccount, v.zj.INITIATE_WITHDRAWAL)),
                                isDisabled: r !== v.YC.VERIFIED || (null == d ? void 0 : d.withdrawalRestriction),
                                hasDisabledModal: null == d ? void 0 : d.withdrawalRestriction,
                                disabledModalTitle: a("v3.dashboard.withdraw.ban_title"),
                                disabledModalDesc: a("v3.dashboard.withdraw.ban_desc"),
                                navigateTo: `${k.GJ[k.pS.FUNDS].path}?ccy=${null==t?void 0:t.ccy}`,
                                titleKey: a("v3.dashboard.withdraw.button").toUpperCase(),
                                title: a("v3.dashboard.withdraw.button"),
                                fundsAction: O.v2.WITHDRAWAL,
                                image: "images/v3/Withdraw.svg",
                                dialog: !0,
                                sx: {
                                    backgroundColor: "lights.5",
                                    borderColor: "lights.20"
                                },
                                typographySx: {
                                    color: "darks.40"
                                }
                            }, {
                                isVisible: !0,
                                isDisabled: r !== v.YC.VERIFIED || (null == d ? void 0 : d.transferFundRestriction),
                                navigateTo: `${k.GJ[k.pS.TRANSFER].path}`,
                                titleKey: a("v3.dashboard.transferFunds.button").toUpperCase(),
                                title: a("v3.dashboard.transferFunds.button"),
                                fundsAction: O.v2.TRANSFER,
                                image: "images/exchange.svg",
                                dialog: !1
                            }].filter((t => t.isVisible))), [null == n ? void 0 : n.showDeposit, null == n ? void 0 : n.showWithdraw, t, r, null == d ? void 0 : d.depositRestriction, null == d ? void 0 : d.withdrawalRestriction, null == d ? void 0 : d.transferFundRestriction, a]),
                            onAccountActionButtonClick: (0, f.useCallback)(((t, n, i) => {
                                n && !i && s(n), l((0, B.M9)(t))
                            }), [l, s])
                        }
                    }({
                        isMobileView: ue,
                        selectedGroupItem: oe,
                        tradingButtonsConfig: re,
                        userInfo: se
                    });
                    let ge, ye;
                    const fe = t => t && t ? `(******${t.slice(-4)})` : "";
                    if ((0, f.useImperativeHandle)(n, (() => ({
                            triggerDepositClick: () => {
                                const t = pe.find((t => "DEPOSIT" === t.fundsAction));
                                t && !t.isDisabled && (be(t.fundsAction, t.navigateTo, t.dialog), t.dialog && setTimeout((() => S()), 0))
                            }
                        }))), (0, f.useEffect)((() => {
                            (null == de ? void 0 : de.site.enum) === N.Ob._OSLLC_COM && vt.p.getFunctionConfig().then((t => {
                                var n;
                                "200" === (null == t ? void 0 : t.code) && null != t && null != (n = t.data) && null != (n = n.EDDA) && n.userAccess && vt.p.getEddaAuthLast().then((t => {
                                    if ("200" === (null == t ? void 0 : t.code) && null != t && t.data) {
                                        M(t.data);
                                        const n = JSON.parse(localStorage.getItem(v.g2) || "{}");
                                        (!n || n && n.lastUpdated !== t.data.lastUpdated) && (I(!0), E(t.data.status))
                                    }
                                }))
                            }))
                        }), [null == de ? void 0 : de.site.enum]), !pe.length) return null;
                    const ve = () => {
                            localStorage.setItem(v.g2, JSON.stringify({
                                status: D.status,
                                lastUpdated: D.lastUpdated
                            })), I(!1)
                        },
                        Ae = t => {
                            if (t === l.ux.PENDING) return y({
                                bankInfo: {
                                    icon: D.bankIcon || "",
                                    cardText: `${D.bankName}${fe(D.bankNumber)}`
                                }
                            }), void W(!0);
                            t === l.ux.FAILED && (j({
                                title: le("edda.authorize_failed"),
                                reasonTitle: le("edda.authorization_failure_reasons"),
                                reasonInfo: D.failureReason || "",
                                bankInfo: {
                                    icon: D.bankIcon || "",
                                    cardText: `${D.bankName}${fe(D.bankNumber)}`
                                }
                            }), Z(!0), ee("auth"))
                        },
                        je = t => {
                            R(t), P(!0), T()
                        },
                        Se = t => {
                            R(t), T(), P(!1), he(!0)
                        },
                        Ce = () => {
                            ge && clearInterval(ge), ye && clearInterval(ye), W(!1)
                        },
                        Te = t => {
                            ae(!0), ne(""), vt.p.authSubmit(t).then((t => {
                                "200" !== (null == t ? void 0 : t.code) ? null != t && t.msg && ne(t.msg): null != t && t.data.eddaId && (y({
                                    bankInfo: {
                                        icon: V.bankIcon || "",
                                        cardText: `${V.bankName}${fe(V.bankNumber)}`
                                    }
                                }), W(!0), he(!1), ge = setInterval((() => {
                                    Le(null == t ? void 0 : t.data.eddaId, null == t ? void 0 : t.data.orderId)
                                }), 3e3))
                            })).finally((() => {
                                ae(!1)
                            }))
                        },
                        Le = (t, n) => {
                            vt.p.getEddaAuthStatus({
                                eddaId: t
                            }).then((t => {
                                if ("200" === (null == t ? void 0 : t.code)) {
                                    const {
                                        status: i,
                                        failedReason: a,
                                        subStatus: o
                                    } = t.data;
                                    return i === l.ux.SUCCESS ? (ge && clearInterval(ge), void(V.hasAuth ? (y({
                                        title: le("edda.deposit_in_progress"),
                                        content: le("edda.deposit_tip")
                                    }), ye = setInterval((() => {
                                        Ie(n)
                                    }), 3e3)) : (X({
                                        title: le("edda.authorization_successful"),
                                        content: "",
                                        btnText: le("edda.finish")
                                    }), K(!0), W(!1)))) : i === l.ux.FAILED ? (j({
                                        title: le("edda.authorize_failed"),
                                        reasonTitle: le("edda.authorization_failure_reasons"),
                                        reasonInfo: a || "",
                                        bankInfo: {
                                            icon: V.bankIcon || "",
                                            cardText: `${V.bankName}${fe(V.bankNumber)}`
                                        }
                                    }), Z(!0), ee("auth"), W(!1), void(ge && clearInterval(ge))) : void(i === l.ux.PENDING && "WAIT_MANUAL_REVIEW" === o && console.log("\u7b49\u5f85\u4eba\u5de5\u5ba1\u6838"))
                                }
                                ge && clearInterval(ge)
                            })).catch((() => ge && clearInterval(ge)))
                        },
                        we = (t, n) => {
                            ne(""), vt.p.eddaDeposit(t).then((t => {
                                if ("200" === (null == t ? void 0 : t.code)) {
                                    const {
                                        orderId: n
                                    } = t.data;
                                    return y({
                                        title: le("edda.deposit_in_progress"),
                                        content: le("edda.deposit_tip")
                                    }), W(!0), he(!1), void(ye = setInterval((() => {
                                        Ie(n)
                                    }), 3e3))
                                }
                                n && null != t && t.msg && ne(t.msg)
                            }))
                        },
                        Ie = t => {
                            vt.p.getEddaDepositStatus({
                                orderId: t
                            }).then((t => {
                                if ("200" === (null == t ? void 0 : t.code)) {
                                    const {
                                        status: n,
                                        failedReason: i,
                                        amount: a,
                                        currency: o
                                    } = t.data;
                                    return n === l.ux.SUCCESS ? (ye && clearInterval(ye), X({
                                        title: le("edda.deposit_successful"),
                                        content: `${a} ${o}`,
                                        btnText: le("edda.finish")
                                    }), K(!0), void W(!1)) : n === l.ux.FAILED ? (j({
                                        title: le("edda.deposit_failure"),
                                        reasonTitle: le("edda.deposit_failure_reasons"),
                                        confirmBtnText: le("edda.retry"),
                                        reasonInfo: i || "",
                                        bankInfo: {
                                            icon: V.bankIcon || "",
                                            cardText: `${V.bankName}${fe(V.bankNumber)}`
                                        }
                                    }), Z(!0), ee("deposit"), W(!1), void(ye && clearInterval(ye))) : void 0
                                }
                                ye && clearInterval(ye)
                            })).catch((() => ye && clearInterval(ye)))
                        };
                    return (0, C.jsxs)(C.Fragment, {
                        children: [ue ? (0, C.jsxs)(C.Fragment, {
                            children: [(0, C.jsx)(l.vX, {
                                children: (0, C.jsx)(Gt, {
                                    goEddaNextAuthModel: je,
                                    goEddaNext2fa: Se
                                }),
                                isOpen: i,
                                onClose: T
                            }), (0, C.jsx)(p.A, {
                                "data-test-id": "trading-related-area",
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    gap: (0, v.ju)(8),
                                    maxWidth: "100%",
                                    width: "90vw"
                                },
                                children: pe.map((({
                                    isDisabled: t,
                                    hasDisabledModal: n,
                                    disabledModalTitle: i,
                                    disabledModalDesc: a,
                                    navigateTo: o,
                                    titleKey: s,
                                    fundsAction: r,
                                    image: d,
                                    sx: c,
                                    typographySx: u,
                                    dialog: m,
                                    title: x
                                }, g) => {
                                    var y, f, A, j;
                                    return (0, C.jsxs)(U.A, {
                                        "data-test-id": le(s).replace(/\s+/g, "-").toLowerCase(),
                                        disabled: t && !n,
                                        sx: {
                                            width: (0, v.ju)(168.5),
                                            height: (0, v.ju)(29),
                                            padding: `${(0,v.ju)(4)} ${(0,v.ju)(8)}`,
                                            gap: (0, v.ju)(4),
                                            backgroundColor: t ? "lights.20" : null != (y = null == c ? void 0 : c.backgroundColor) ? y : "lights.5",
                                            border: "1px solid",
                                            borderColor: t ? "lights.20" : null != (f = null == c ? void 0 : c.borderColor) ? f : "lights.20",
                                            borderRadius: (0, v.ju)(4),
                                            "&:disabled": {
                                                cursor: "not-allowed",
                                                pointerEvents: "all"
                                            },
                                            "&:hover": {
                                                backgroundColor: t ? "lights.20" : null != (A = null == c ? void 0 : c.borderColor) ? A : "lights.20"
                                            }
                                        },
                                        onClick: () => {
                                            t && n ? L(i, a) : (be(null != r ? r : null, o, m), m && setTimeout((() => S()), 0))
                                        },
                                        children: [(0, C.jsx)(F.A, {
                                            component: "img",
                                            sx: {
                                                maxWidth: (0, v.ju)(12),
                                                maxHeight: (0, v.ju)(12)
                                            },
                                            image: d
                                        }), (0, C.jsx)(p.A, {
                                            component: "span",
                                            sx: {
                                                color: t ? "darks.40" : null != (j = null == u ? void 0 : u.color) ? j : "darks.40",
                                                textTransform: "none"
                                            },
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_3_BOLD,
                                                children: x
                                            })
                                        }), (null == de ? void 0 : de.site.enum) === N.Ob._OSLLC_COM && "DEPOSIT" === r && w && (0, C.jsx)(p.A, {
                                            sx: {
                                                position: "absolute",
                                                top: "40px",
                                                left: "0"
                                            },
                                            children: (0, C.jsx)(l.Nh, {
                                                eddaPendingModal: Ae,
                                                close: ve,
                                                eddaTipType: _,
                                                num: 1
                                            })
                                        })]
                                    }, g)
                                }))
                            })]
                        }) : (0, C.jsxs)(p.A, {
                            "data-test-id": "trading-related-area",
                            sx: {
                                display: "flex",
                                gap: (0, v.ju)(me ? 8 : 16)
                            },
                            children: [pe.map((({
                                isDisabled: t,
                                hasDisabledModal: n,
                                disabledModalTitle: i,
                                disabledModalDesc: a,
                                navigateTo: o,
                                titleKey: s,
                                fundsAction: r,
                                image: d,
                                dialog: c,
                                title: u
                            }, m) => t ? (0, C.jsx)(yt.A, {
                                title: n ? "" : le("v3.dashboard.verification.button.tooltip.text").toString(),
                                children: (0, C.jsx)("span", {
                                    children: (0, C.jsxs)(U.A, {
                                        "data-test-id": le(s).replace(/\s+/g, "-").toLowerCase(),
                                        disabled: t && !n,
                                        sx: {
                                            backgroundColor: "lights.20",
                                            border: "2px solid",
                                            borderColor: "lights.20",
                                            borderRadius: "0.5rem"
                                        },
                                        onClick: () => {
                                            t && n ? L(i, a) : (be(null != r ? r : null, o, c), c && setTimeout((() => S()), 0))
                                        },
                                        children: [(0, C.jsx)(F.A, {
                                            component: "img",
                                            image: d
                                        }), (0, C.jsx)(p.A, {
                                            component: "span",
                                            sx: {
                                                marginLeft: "0.5rem",
                                                color: "darks.40",
                                                textTransform: "none"
                                            },
                                            children: (0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1_BOLD,
                                                sx: {
                                                    whiteSpace: "nowrap"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(u)
                                                }
                                            })
                                        })]
                                    })
                                })
                            }, m) : (0, C.jsxs)(U.A, {
                                "data-test-id": le(s).replace(/\s+/g, "-").toLowerCase(),
                                disabled: t && !n,
                                sx: {
                                    backgroundColor: "lights.5",
                                    border: "2px solid",
                                    borderColor: "lights.20",
                                    borderRadius: "0.5rem",
                                    position: "relative"
                                },
                                onClick: () => {
                                    t && n ? L(i, a) : (be(null != r ? r : null, o, c), c && setTimeout((() => S()), 0))
                                },
                                children: [(0, C.jsx)(F.A, {
                                    component: "img",
                                    image: d
                                }), (0, C.jsx)(p.A, {
                                    component: "span",
                                    sx: {
                                        marginLeft: "0.5rem",
                                        color: "darks.40",
                                        textTransform: "none"
                                    },
                                    children: (0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1_BOLD,
                                        sx: {
                                            whiteSpace: "nowrap"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(u)
                                        }
                                    })
                                }), (null == de ? void 0 : de.site.enum) === N.Ob._OSLLC_COM && "DEPOSIT" === r && w && (0, C.jsx)(p.A, {
                                    sx: {
                                        position: "absolute",
                                        top: "40px",
                                        left: "0"
                                    },
                                    children: (0, C.jsx)(l.Nh, {
                                        eddaPendingModal: Ae,
                                        close: ve,
                                        eddaTipType: _,
                                        num: 1
                                    })
                                })]
                            }, m))), (0, C.jsx)(l.vX, {
                                children: (0, C.jsx)(Gt, {
                                    goEddaNextAuthModel: je,
                                    goEddaNext2fa: Se
                                }),
                                isOpen: i,
                                onClose: T
                            })]
                        }), G && (0, C.jsx)(l.SK, {
                            isOpened: G,
                            closed: () => P(!1),
                            eddaDepositData: V,
                            goEddaNext2fa: Se
                        }), (0, C.jsx)(Ht.d2, {
                            "data-component-id": "edda-2fa",
                            onConfirm: t => {
                                ne("");
                                const {
                                    bankCode: n,
                                    bankName: i,
                                    bankNumber: a,
                                    idType: l,
                                    idAccountNumber: o,
                                    firstName: s,
                                    lastName: r,
                                    debtorName: d
                                } = V, {
                                    otp: c,
                                    yubikey: u,
                                    email: m
                                } = t, x = {
                                    secretKey: c,
                                    yubikey: u,
                                    email: m,
                                    bankName: i,
                                    bankCode: n,
                                    bankNumber: a,
                                    idType: l,
                                    kycDeposit: !1,
                                    idAccountNumber: o,
                                    debtorName: d
                                };
                                if (s && (x.firstName = s), r && (x.lastName = r), V.isNewCard) {
                                    const t = Object.assign({}, x, {
                                        eddaDepositReq: {}
                                    });
                                    V.hasAuth && (t.eddaDepositReq = {
                                        channelCode: "HKD",
                                        currency: "HKD",
                                        amount: V.amount,
                                        paymentMethod: "BANK_TRANSFER",
                                        yubikey: x.yubikey,
                                        secretKey: x.secretKey,
                                        email: x.email
                                    }), Te(t)
                                } else {
                                    const n = {
                                        kycDeposit: !1,
                                        eddaId: V.eddaId,
                                        channelCode: "HKD",
                                        currency: "HKD",
                                        amount: V.amount,
                                        paymentMethod: "BANK_TRANSFER",
                                        yubikey: t.yubikey,
                                        secretKey: t.otp,
                                        email: t.email
                                    };
                                    we(n, "authCard")
                                }
                            },
                            onClose: () => he(!1),
                            open: xe,
                            initEmail: !0,
                            loading: ie,
                            errorMessage: te
                        }), (0, C.jsx)(Ht.Qb, {
                            open: $,
                            onConfirm: Ce,
                            onClose: Ce,
                            title: x.title,
                            content: x.content,
                            btnText: x.btnText
                        }), (0, C.jsx)(Ht.td, {
                            open: z,
                            title: Y.title,
                            content: Y.content,
                            btnText: Y.btnText,
                            onConfirm: () => K(!1)
                        }), (0, C.jsx)(Ht.B9, {
                            open: q,
                            title: A.title,
                            bankInfo: A.bankInfo,
                            reasonInfo: {
                                title: A.reasonTitle || "",
                                reasons: [A.reasonInfo]
                            },
                            confirmBtnText: "deposit" === Q ? le("edda.retry") : "",
                            onConfirm: () => {
                                Z(!1), "auth" === Q ? P(!0) : a(!0)
                            },
                            onClose: () => Z(!1)
                        }), (0, C.jsx)(l.fd, {
                            isShowDialog: r.open,
                            closeDisabledTipsModal: () => m({
                                open: !1,
                                title: "",
                                desc: ""
                            }),
                            title: r.title,
                            desc: r.desc
                        })]
                    })
                })),
                Ft = ({
                    setPortfolioData: t,
                    allowToSelectGroup: n,
                    filteredViewInfo: i,
                    paginatedViewInfo: l,
                    hideZeroBalances: c
                }) => {
                    const g = (0, o.GV)(s.wb),
                        A = (0, o.GV)(r.j$),
                        j = (0, o.GV)(y.LF),
                        S = (0, o.GV)(d.PV),
                        T = ((0, o.GV)(d.Jt), (0, o.GV)(s.Gt)),
                        {
                            t: L
                        } = (0, u.Bd)(),
                        {
                            selectGroupItem: w,
                            portfolioViewContainerDisplayData: I
                        } = xt(t, g, i, l, A, j, S, 0, c),
                        _ = (0, o.GV)(d.T0),
                        E = (0, f.useMemo)((() => {
                            var t, n;
                            return null != (t = null == I || null == (n = I.find((({
                                userSubaccount: t
                            }) => t.uuid === (null == _ ? void 0 : _.uuid)))) ? void 0 : n.itemsDisplayInfo.filter((t => {
                                var n, i;
                                return (!c || t.isNotZeroBalance) && !["RWA", "FUND"].includes(null != (n = null == A || null == (i = A.currencies) || null == (i = i[null == t ? void 0 : t.ccy]) ? void 0 : i.digitalCcyType) ? n : "")
                            }))) ? t : []
                        }), [c, I, null == _ ? void 0 : _.uuid, A]),
                        D = (0, f.useMemo)((() => E.map((t => {
                            const {
                                fields: n,
                                ccy: i,
                                uuid: a,
                                icon: l,
                                balance: o
                            } = t;
                            return {
                                uuid: a,
                                icon: l,
                                originCcy: i,
                                balance: o,
                                datas: n.map((t => (null == t ? void 0 : t.data) || []))
                            }
                        }))), [E]),
                        B = (0, f.useCallback)(((t, n) => {
                            var i;
                            return null == t || null == (i = t.datas) ? void 0 : i.find((t => t.columnId === n))
                        }), []);
                    return (0, C.jsx)(p.A, {
                        sx: {
                            width: "90vw",
                            maxWidth: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, v.ju)(12)
                        },
                        children: D.map((t => {
                            var i, l, o, s, r, d, c, u;
                            return (0, C.jsx)(m.A, {
                                sx: Object.assign({
                                    boxSizing: "border-box",
                                    flexGrow: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    p: 2,
                                    borderTop: "4px solid",
                                    borderColor: `${v.TZ.getHexFromString(t.originCcy)}`,
                                    borderRadius: 1
                                }, n ? {
                                    cursor: "pointer"
                                } : {}, {
                                    boxShadow: (null == T ? void 0 : T.itemUuid) === t.uuid ? 6 : 1,
                                    zIndex: 0,
                                    "&:hover": {
                                        zIndex: 500,
                                        boxShadow: (null == T ? void 0 : T.itemUuid) === t.uuid ? 6 : 3
                                    }
                                }),
                                onClick: () => w(n, t),
                                children: (0, C.jsx)(x.A, {
                                    children: (0, C.jsxs)(a.Ay, {
                                        container: !0,
                                        spacing: 2,
                                        children: [(0, C.jsx)(a.Ay, {
                                            item: !0,
                                            xs: 12,
                                            children: (0, C.jsxs)(p.A, {
                                                sx: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: (0, v.ju)(8)
                                                },
                                                children: [(0, C.jsx)(F.A, {
                                                    component: "img",
                                                    sx: {
                                                        display: "block",
                                                        maxWidth: b.Ev.L,
                                                        maxHeight: b.Ev.L
                                                    },
                                                    image: t.icon
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.G0.BODY_BOLD,
                                                    sx: {
                                                        flex: 1
                                                    },
                                                    children: `${t.balance} ${(null==t?void 0:t.originCcy)&&L("ccy.label."+t.originCcy)}`
                                                })]
                                            })
                                        }), (0, C.jsx)(a.Ay, {
                                            item: !0,
                                            xs: 4,
                                            children: (0, C.jsxs)(p.A, {
                                                sx: {
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: (0, v.ju)(8)
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.G0.SUBTEXT_SECONDARY,
                                                    children: L("v3.dashboard.balanceTable.header.primary.label")
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.G0.BODY_REGULAR,
                                                    children: `${null==(i=B(t,ut.PRIMARY))?void 0:i.value} ${(null==(l=B(t,ut.PRIMARY))?void 0:l.ccy)&&L("ccy.label."+B(t,ut.PRIMARY).ccy)}`
                                                })]
                                            })
                                        }), (0, C.jsx)(a.Ay, {
                                            item: !0,
                                            xs: 4,
                                            children: (0, C.jsxs)(p.A, {
                                                sx: {
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: (0, v.ju)(8)
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.G0.SUBTEXT_SECONDARY,
                                                    children: L("v3.dashboard.balanceTable.header.brokerage.label")
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.G0.BODY_REGULAR,
                                                    children: `${null==(o=B(t,ut.BROKERAGE))?void 0:o.value} ${(null==(s=B(t,ut.BROKERAGE))?void 0:s.ccy)&&L("ccy.label."+B(t,ut.BROKERAGE).ccy)}`
                                                })]
                                            })
                                        }), (0, C.jsx)(a.Ay, {
                                            item: !0,
                                            xs: 4,
                                            children: (0, C.jsxs)(p.A, {
                                                sx: {
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: (0, v.ju)(8)
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.G0.SUBTEXT_SECONDARY,
                                                    children: L("v3.dashboard.balanceTable.header.exchange.label")
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.G0.BODY_REGULAR,
                                                    children: `${null==(r=B(t,ut.EXCHANGE))?void 0:r.value} ${(null==(d=B(t,ut.EXCHANGE))?void 0:d.ccy)&&L("ccy.label."+B(t,ut.EXCHANGE).ccy)}`
                                                })]
                                            })
                                        }), (0, C.jsx)(a.Ay, {
                                            item: !0,
                                            xs: 4,
                                            children: (0, C.jsxs)(p.A, {
                                                sx: {
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: (0, v.ju)(8)
                                                },
                                                children: [(0, C.jsx)(h.A, {
                                                    variant: b.G0.SUBTEXT_SECONDARY,
                                                    children: L("v3.dashboard.balanceTable.header.total.label")
                                                }), (0, C.jsx)(h.A, {
                                                    variant: b.G0.BODY_REGULAR,
                                                    children: `${null==(c=B(t,ut.TOTAL))?void 0:c.value} ${null==(u=B(t,ut.TOTAL))?void 0:u.ccy}`
                                                })]
                                            })
                                        })]
                                    })
                                })
                            }, t.uuid)
                        }))
                    })
                };

            function Pt() {
                const t = (0, H.A)(),
                    {
                        t: n
                    } = (0, u.Bd)(),
                    i = (0, o.jL)(),
                    r = (0, f.useRef)(null),
                    c = (0, o.GV)(d.ab),
                    m = (0, o.GV)(d.xz),
                    x = (0, o.GV)(s.dU),
                    y = (0, J.A)(t.breakpoints.down("md")),
                    A = (0, J.A)(t.breakpoints.down("lg")),
                    {
                        filteredViewInfo: j,
                        paginatedViewInfo: S,
                        currentPage: T,
                        ccyTypeFilter: L,
                        searchAccounts: w,
                        portfolioViewType: I,
                        setPortfolioData: _,
                        handleDownloadCSV: E
                    } = Ve(),
                    D = (0, ot.mN)({
                        defaultValues: {
                            hideZeroBalances: x
                        }
                    }),
                    B = (0, Qe.zy)(),
                    O = new URLSearchParams(B.search).get("flag"),
                    M = D.watch("hideZeroBalances");
                (0, f.useEffect)((() => {
                    "1" === O && setTimeout((() => {
                        var t;
                        null == (t = r.current) || t.triggerDepositClick()
                    }), 1e3)
                }), [O]), (0, f.useEffect)((() => {
                    i((0, s.aS)(M))
                }), [i, M]);
                const N = () => (0, C.jsx)(ot.Op, Object.assign({}, D, {
                        children: (0, C.jsx)(st.cG, {
                            "data-test-id": "hide-zero-balances-checkbox",
                            checkboxSx: {
                                padding: 0,
                                "& .MuiSvgIcon-root": {
                                    fontSize: (0, v.ju)(20),
                                    color: "lights.5",
                                    borderRadius: (0, v.ju)(4),
                                    backgroundColor: "lights.5",
                                    border: "1px solid",
                                    borderColor: "lights.20",
                                    boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)"
                                },
                                "&.Mui-checked": {
                                    "& .MuiSvgIcon-root": {
                                        color: "v3primary.30",
                                        borderRadius: (0, v.ju)(4),
                                        backgroundColor: "lights.5",
                                        border: "1px solid",
                                        borderColor: "v3primary.30",
                                        boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)"
                                    }
                                }
                            },
                            label: (0, C.jsx)(h.A, {
                                "data-test-id": "hide-zero-balances-label",
                                sx: {
                                    ml: (0, v.ju)(12),
                                    color: y ? "v3primary.50" : "darks.40"
                                },
                                variant: b.UM.LABEL_2,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(n("v3.dashboard.hideZeroBalances.label"))
                                }
                            }),
                            labelSx: {
                                m: 0,
                                display: "flex",
                                alignItems: "center"
                            },
                            name: "hideZeroBalances"
                        })
                    })),
                    k = () => (0, C.jsx)(U.A, {
                        onClick: E,
                        sx: {
                            height: (0, v.ju)(32),
                            padding: `${(0,v.ju)(8)} ${(0,v.ju)(18)}`,
                            background: "lights.5",
                            border: "1px solid",
                            borderColor: "lights.10",
                            borderRadius: (0, v.ju)(100)
                        },
                        children: (0, C.jsx)(h.A, {
                            variant: b.UM.LABEL_1,
                            sx: {
                                color: "darks.40",
                                textTransform: "none"
                            },
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(n("v3.dashboard.downloadCsv.button.label"))
                            }
                        })
                    });
                return (0, C.jsxs)(a.Ay, {
                    item: !0,
                    md: 8,
                    xs: 12,
                    "data-component-id": "grid-item",
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            mb: (0, v.ju)(y ? 12 : 16),
                            gap: (0, v.ju)(y ? 12 : 16)
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: y ? "column-reverse" : "row",
                                    alignItems: y ? "flex-start" : "center",
                                    gap: (0, v.ju)(y ? 24 : A ? 16 : 32)
                                },
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "row",
                                        width: y ? "90vw" : null,
                                        justifyContent: "space-between",
                                        maxWidth: "100%"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: y ? b.UM.BODY_2_BOLD : b.UM.HEADING_5_BOLD,
                                        sx: {
                                            color: y ? "v3primary.50" : "darks.40"
                                        },
                                        "data-test-id": "portfolio-main-asset-header",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(n("v3.dashboard.balanceTable.title"))
                                        }
                                    }), y && (0, C.jsx)(h.A, {
                                        variant: b.UM.BODY_2_BOLD,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        "data-test-id": "portfolio-main-asset-header",
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(n("v3.dashboard.balanceTable.header.primary.label"))
                                        }
                                    })]
                                }), (0, C.jsx)(Ut, {
                                    ref: r
                                })]
                            }), !y && (0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    gap: (0, v.ju)(A ? 16 : 32)
                                },
                                children: [(0, C.jsx)(N, {}), (0, C.jsx)(k, {})]
                            })]
                        }), y && (0, C.jsx)(N, {})]
                    }), y ? (0, C.jsx)(Ft, {
                        setPortfolioData: _,
                        filteredViewInfo: j,
                        paginatedViewInfo: S,
                        currentCcyFilter: L,
                        isSearchFilterApplied: !(null == w || !w.length),
                        currentPage: T,
                        allowToSelectGroup: !0,
                        hideZeroBalances: x
                    }) : (0, C.jsx)(gt, {
                        setPortfolioData: _,
                        currentCcyFilter: L,
                        filteredViewInfo: j,
                        paginatedViewInfo: S,
                        currentViewFormat: ne.ROWS,
                        isSearchFilterApplied: !(null == w || !w.length),
                        currentPage: T,
                        allowToSelectGroup: !1,
                        hideZeroBalances: x,
                        sx: Object.assign({
                            mb: 4
                        }, I === ke.LOANS ? {
                            display: "none"
                        } : {})
                    }), !c && (0, C.jsx)("div", {
                        className: "portfolio-accounts-pagination-loader",
                        "data-test-id": "portfolio-accounts-pagination-loader",
                        children: (0, C.jsx)(l.BN, {
                            value: m
                        })
                    })]
                })
            }
            var $t = i(9851),
                Wt = i(35181),
                zt = i(31146);
            const Kt = /^(trade-hk)/.test(window.location.hostname);

            function Yt() {
                const {
                    t
                } = (0, u.Bd)(), n = (0, o.GV)(Y.k0), i = (0, o.GV)(d.$u), a = (0, H.A)(), l = (0, J.A)(a.breakpoints.down("md")), [s, r] = (0, f.useState)(!1), c = (0, Qe.Zp)(), m = "company" !== (null == i ? void 0 : i.verifyAccountType), x = (null == i ? void 0 : i.verificationState) === v.YC.PENDING_VERIFICATION, y = (null == i ? void 0 : i.verificationState) === v.YC.PENDING_DEPOSIT, A = (null == i ? void 0 : i.verificationState) === v.YC.VERIFIED, j = (null == i ? void 0 : i.verificationState) === v.YC.REJECTED, S = [v.YC.NAME_SCREENING, v.YC.COMPLIANCE_REVIEW, v.YC.RISK_REVIEW, v.YC.WORLD_CHECK].includes(null == i ? void 0 : i.verificationState), T = y || A || j || x || S, L = ({
                    children: t,
                    isLink: n,
                    link: i
                }) => n ? (0, C.jsx)(It.A, {
                    underline: "hover",
                    color: "#0085FF",
                    className: "account_status_link",
                    sx: {
                        display: "flex",
                        gap: (0, v.ju)(10),
                        "&:hover": {
                            cursor: "pointer"
                        }
                    },
                    onClick: () => c(i || ""),
                    children: t
                }) : (0, C.jsx)(p.A, {
                    style: {
                        display: "flex",
                        gap: (0, v.ju)(10)
                    },
                    children: t
                }), w = {
                    "create-account": {
                        i18nLabel: "v3.dashboard.accountStatus.table.register.label",
                        icon: "images/v3/CreateAccount.svg",
                        isActive: !1,
                        isChecked: !0
                    }
                };
                w["submit-application"] = {
                    i18nLabel: "v3.dashboard.accountStatus.table.verification.label",
                    icon: "images/v3/SubmitApplication.svg",
                    isActive: Kt ? !y && !A : !T,
                    link: "/settings/verify",
                    isChecked: Kt ? y || A : T,
                    onClick: () => {
                        (0, et.bW)(et.dA.WEB_KYC_ENTRY, {
                            source: "assets"
                        })
                    }
                }, m && (w.deposit = {
                    i18nLabel: "v3.dashboard.accountStatus.table.deposit.label",
                    icon: "images/v3/Deposit.svg",
                    isActive: y,
                    link: "/settings/verify",
                    isChecked: Kt ? A : A || x || S
                }), w["2fa"] = {
                    i18nLabel: "v3.dashboard.accountStatus.table.2fa.label",
                    icon: "images/v3/Setup2FA.svg",
                    isActive: (A || x) && !n,
                    link: "/settings/twoFactor",
                    isChecked: n
                };
                const I = n => (0, C.jsx)(L, {
                        isLink: !!n.link && n.isActive,
                        link: n.link,
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            onClick: () => {
                                n.onClick && n.onClick()
                            },
                            children: [(0, C.jsx)(F.A, {
                                component: "img",
                                image: n.icon,
                                sx: {
                                    width: "1.25rem",
                                    height: "1.25rem",
                                    mr: (0, v.ju)(6)
                                }
                            }), (0, C.jsx)(h.A, {
                                variant: l ? b.UM.LABEL_2 : b.UM.BODY_2,
                                sx: {
                                    color: n.isActive ? "#0085FF" : "#B0BCC1"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t(n.i18nLabel))
                                }
                            }), (0, C.jsx)(F.A, {
                                component: "svg",
                                image: "images/v3/ArrowRight.svg",
                                sx: {
                                    width: "1rem",
                                    height: "1rem",
                                    ml: "1rem"
                                }
                            })]
                        })
                    }),
                    _ = () => (0, C.jsx)(be.A, {
                        component: ge.A,
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "none"
                        },
                        children: (0, C.jsxs)(ye.A, {
                            "data-test-id": "portfolio",
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, C.jsx)(fe.A, {
                                sx: {
                                    cursor: "default",
                                    backgroundColor: "lights.10",
                                    boxShadow: "inset 0px -2px 0px #E1E6E8"
                                },
                                children: (0, C.jsxs)(se.A, {
                                    children: [(0, C.jsx)(re.A, {
                                        children: (0, C.jsx)(h.A, {
                                            "data-test-id": "account-status-table-action",
                                            variant: b.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(t("v3.dashboard.accountStatusTable.header.action.label"))
                                            }
                                        })
                                    }), (0, C.jsx)(re.A, {
                                        align: "right",
                                        children: (0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            "data-test-id": "account-status-table-status",
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(t("v3.dashboard.accountStatusTable.header.status.label"))
                                            }
                                        })
                                    })]
                                })
                            }), (0, C.jsx)(ve.A, {
                                sx: {
                                    backgroundColor: "lights.5"
                                },
                                children: Object.entries(w).map((([t, n]) => (0, C.jsxs)(se.A, {
                                    children: [(0, C.jsx)(re.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, v.ju)(10)
                                        },
                                        children: (0, C.jsx)(I, Object.assign({}, n))
                                    }), (0, C.jsx)(re.A, {
                                        align: "right",
                                        children: n.isChecked ? (0, C.jsx)(Wt.A, {
                                            style: {
                                                color: "#45c764"
                                            }
                                        }) : (0, C.jsx)(zt.A, {
                                            style: {
                                                color: "#ffc342"
                                            }
                                        })
                                    })]
                                }, t)))
                            })]
                        })
                    }),
                    E = () => (0, C.jsx)(p.A, {
                        children: Object.entries(w).map((([t, n]) => (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                mb: "1rem",
                                justifyContent: "space-between"
                            },
                            children: [(0, C.jsx)(I, Object.assign({}, n)), (0, C.jsx)(F.A, {
                                component: "svg",
                                image: n.isChecked ? "images/v3/Icon=Check.png" : "images/v3/Icon=Pending.png",
                                sx: {
                                    display: "inline-flex",
                                    width: "1em",
                                    height: "1em",
                                    mr: (0, v.ju)(8)
                                }
                            })]
                        }, t)))
                    }),
                    D = () => {
                        let n = "v3warning.30";
                        return A ? n = "positives.30" : j && (n = "negatives.30"), (0, C.jsx)($t.A, {
                            label: t("v3.dashboard.accountStatus.status." + (null == i ? void 0 : i.verificationState) + ".label"),
                            variant: "outlined",
                            size: "small",
                            sx: Object.assign({
                                color: n,
                                borderColor: n
                            }, a.mixins.statusChipStyles)
                        })
                    };
                return (0, C.jsxs)(p.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: "column",
                        [a.breakpoints.down("md")]: {
                            width: "100%",
                            alignItems: "flex-start"
                        }
                    },
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            width: "90vw",
                            maxWidth: "100%",
                            mb: (0, v.ju)(16),
                            [a.breakpoints.down("md")]: {
                                justifyContent: "space-between",
                                mb: (0, v.ju)(12)
                            }
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: l ? b.UM.BODY_2_BOLD : b.UM.HEADING_5_BOLD,
                                sx: {
                                    color: "darks.40",
                                    marginRight: (0, v.ju)(12)
                                },
                                children: t("v3.dashboard.accountStatus.title.label")
                            }), (0, C.jsx)(D, {})]
                        }), l ? (0, C.jsx)(lt.A, {
                            onClick: () => r(!s),
                            children: (0, C.jsx)(F.A, {
                                component: "img",
                                image: s ? "images/v3/CaretDown.svg" : "images/v3/CaretUp.svg"
                            })
                        }) : null]
                    }), (0, C.jsx)(p.A, {
                        sx: {
                            width: "90vw",
                            maxWidth: "100%"
                        },
                        children: (0, C.jsx)(Ae.A, {
                            in: !s,
                            children: l ? (0, C.jsx)(E, {}) : (0, C.jsx)(_, {})
                        })
                    })]
                })
            }

            function Xt() {
                const {
                    t
                } = (0, u.Bd)(), n = (0, H.A)(), i = (0, J.A)(n.breakpoints.down("md")), [a, l] = (0, f.useState)(!1);
                return (0, C.jsxs)(p.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: "column",
                        [n.breakpoints.down("md")]: {
                            width: "100%",
                            alignItems: "flex-start"
                        }
                    },
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            width: "90vw",
                            maxWidth: "100%",
                            mb: (0, v.ju)(16),
                            [n.breakpoints.down("md")]: {
                                justifyContent: "space-between",
                                mb: (0, v.ju)(12)
                            }
                        },
                        children: [(0, C.jsx)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: i ? b.UM.BODY_2_BOLD : b.UM.HEADING_5_BOLD,
                                sx: {
                                    color: "darks.40",
                                    marginRight: (0, v.ju)(12)
                                },
                                children: t("v3.dashboard.updates.title.label")
                            })
                        }), i ? (0, C.jsx)(lt.A, {
                            onClick: () => l(!a),
                            children: (0, C.jsx)(F.A, {
                                component: "img",
                                image: a ? "images/v3/CaretDown.svg" : "images/v3/CaretUp.svg"
                            })
                        }) : null]
                    }), (0, C.jsx)(p.A, {
                        sx: {
                            width: "90vw",
                            maxWidth: "100%"
                        },
                        children: (0, C.jsx)(P.N_, {
                            to: k.GJ[k.pS.REFERRALS].path,
                            children: (0, C.jsx)(Ae.A, {
                                in: !a,
                                children: (0, C.jsx)(F.A, {
                                    component: "img",
                                    image: t("dashboard.referral.program.banner.file")
                                })
                            })
                        })
                    })]
                })
            }
            var Jt = i(90024),
                qt = i(51148),
                Zt = i(84421),
                Qt = i(50077);
            const en = ["className", "children"];
            let tn;
            const nn = (0, qt.Ay)((t => {
                let {
                    className: n,
                    children: i
                } = t, a = (0, Jt.A)(t, en);
                return (0, C.jsx)(yt.A, Object.assign({}, a, {
                    classes: {
                        popper: n
                    },
                    children: i
                }))
            }))(tn || (tn = (t => t)``));

            function an({
                userInfo: t
            }) {
                const n = (0, o.GV)(s.aw),
                    i = (0, o.GV)(s.Um);
                return (0, f.useMemo)((() => (null == t ? void 0 : t.verificationState) === v.YC.VERIFIED && n === v.BS.FULFILLED && null !== i && null !== i.concentrationLimitUsd && null !== i.concentrationLimitUsageUsd && null !== i.concentrationLimitUsagePercentage && !["INTERNAL", "INSTITUTIONAL_PI", "QUALIFIED_CORPORATE_PI"].includes(null == i ? void 0 : i.suitabilityClassification)), [null == t ? void 0 : t.verificationState, n, i]) && i ? (0, C.jsx)(ln, {
                    userInfo: t,
                    concentrationLimit: i
                }) : null
            }

            function ln({
                userInfo: t,
                concentrationLimit: n
            }) {
                const {
                    t: i,
                    i18n: {
                        language: a
                    }
                } = (0, u.Bd)(), l = (0, H.A)(), s = (0, J.A)(l.breakpoints.down("md")), r = (0, o.GV)(o.yY), c = (0, o.GV)(d.PV), m = (0, o.GV)(y.LF), [x, j] = (0, f.useState)(!1), {
                    currency: S,
                    percentage: T,
                    limitUsed: L,
                    limitUsage: w
                } = (0, f.useMemo)((() => {
                    const t = null != c ? c : A.$X.USD;
                    let i = 0;
                    n.concentrationLimitUsagePercentage > 0 && (i = Math.round(100 * n.concentrationLimitUsagePercentage));
                    let a = "0";
                    n.concentrationLimitUsageUsd > 0 && (a = `${i.toFixed(2)}%`);
                    return {
                        currency: t,
                        percentage: i,
                        limitUsed: a,
                        limitUsage: v.DW.convertToFormattedNumber(le.S.convertCurrency(n.concentrationLimitUsd, A.$X.USD, t, null != m ? m : {}), 0, 1)
                    }
                }), [c, m, n.concentrationLimitUsagePercentage, n.concentrationLimitUsageUsd, n.concentrationLimitUsd]), I = (0, f.useMemo)((() => {
                    var i;
                    const l = new Date(n.asOfDate),
                        o = a.replace("_", "-");
                    return l.toLocaleString(o, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: !0,
                        timeZone: null != (i = null == t ? void 0 : t.timeZone) ? i : "Asia/Hong_Kong"
                    })
                }), [n.asOfDate, a, null == t ? void 0 : t.timeZone]), {
                    color: _,
                    isLimitReached: E
                } = (0, f.useMemo)((() => {
                    let t = "positives",
                        n = !1;
                    return T >= 80 && T < 100 ? t = "v3warning" : T >= 100 && (t = "negatives", n = !0), {
                        color: t,
                        isLimitReached: n
                    }
                }), [T]), D = (0, f.useCallback)((({
                    image: t,
                    tooltipTextKey: n
                }) => (0, C.jsx)(nn, {
                    arrow: !0,
                    placement: "top-start",
                    title: (0, C.jsx)(h.A, {
                        variant: b.UM.LABEL_3,
                        sx: {
                            color: "lights.5"
                        },
                        dangerouslySetInnerHTML: {
                            __html: g.NN.sanitizeHtml(i(n))
                        }
                    }),
                    sx: {
                        "& .MuiTooltip-tooltip": {
                            padding: `${(0,v.ju)(8)} ${(0,v.ju)(12)}`,
                            borderRadius: s ? (0, v.ju)(8) : `${(0,v.ju)(8)} ${(0,v.ju)(8)} ${(0,v.ju)(8)} ${(0,v.ju)(4)}`,
                            backgroundColor: "v3primary.50"
                        },
                        "& \t.MuiTooltip-arrow": {
                            color: "v3primary.50"
                        }
                    },
                    children: (0, C.jsx)(F.A, {
                        component: "img",
                        sx: {
                            width: (0, v.ju)(20),
                            height: (0, v.ju)(20)
                        },
                        image: t
                    })
                })), [i, s]);
                return (0, C.jsxs)(p.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, v.ju)(12)
                    },
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between"
                        },
                        onClick: () => j((t => !t)),
                        children: [(0, C.jsx)(h.A, {
                            variant: s ? b.UM.BODY_2_BOLD : b.UM.HEADING_5_BOLD,
                            sx: {
                                color: s ? "v3primary.50" : "darks.40"
                            },
                            children: i("v3.dashboard.concentrationLimit.title")
                        }), (0, C.jsx)(F.A, {
                            component: "img",
                            sx: {
                                width: (0, v.ju)(20),
                                height: (0, v.ju)(20)
                            },
                            image: x ? "images/v3/CaretDown.svg" : "images/v3/CaretUp.svg"
                        })]
                    }), (0, C.jsx)(Ae.A, {
                        in: !x,
                        children: (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, v.ju)(32),
                                padding: (0, v.ju)(20),
                                borderWidth: (0, v.ju)(1),
                                borderStyle: "solid",
                                borderColor: "lights.20",
                                borderRadius: (0, v.ju)(8)
                            },
                            children: [(0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, v.ju)(16)
                                },
                                children: [(0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.UM.BODY_2_BOLD,
                                        sx: {
                                            color: s ? "v3primary.50" : "darks.40"
                                        },
                                        children: i("v3.dashboard.concentrationLimit.indicator.title")
                                    }), (0, C.jsx)(D, {
                                        image: "images/info.svg",
                                        tooltipTextKey: "v3.dashboard.concentrationLimit.indicator.title.info"
                                    })]
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, v.ju)(8),
                                        padding: `${(0,v.ju)(12)} ${(0,v.ju)(16)} ${(0,v.ju)(12)} ${(0,v.ju)(16)}`,
                                        borderRadius: (0, v.ju)(8),
                                        backgroundColor: "lights.10"
                                    },
                                    children: [(0, C.jsxs)(p.A, {
                                        sx: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: (0, v.ju)(8)
                                        },
                                        children: [(0, C.jsx)(p.A, {
                                            sx: {
                                                width: "100%",
                                                padding: (0, v.ju)(4),
                                                borderWidth: (0, v.ju)(1),
                                                borderStyle: "solid",
                                                borderColor: "lights.20",
                                                borderRadius: (0, v.ju)(100)
                                            },
                                            children: (0, C.jsx)(Zt.A, {
                                                variant: "determinate",
                                                value: T,
                                                sx: {
                                                    height: (0, v.ju)(8),
                                                    borderRadius: (0, v.ju)(100),
                                                    [`& .${Qt.A.bar}`]: {
                                                        borderRadius: (0, v.ju)(8),
                                                        backgroundColor: `${_}.30`
                                                    },
                                                    [`&.${Qt.A.colorPrimary}`]: {
                                                        backgroundColor: `${_}.${T>100?30:10}`
                                                    }
                                                }
                                            })
                                        }), (0, C.jsxs)(h.A, {
                                            variant: b.UM.LABEL_3,
                                            sx: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: (0, v.ju)(1),
                                                color: "#262626",
                                                textWrap: "nowrap",
                                                "& span": Object.assign({}, l.typography[b.UM.BODY_1_BOLD])
                                            },
                                            children: [(0, C.jsx)("span", {
                                                children: T
                                            }), " %"]
                                        })]
                                    }), (0, C.jsxs)(p.A, {
                                        children: [(0, C.jsx)(h.A, {
                                            variant: b.UM.LABEL_1,
                                            sx: {
                                                color: "v3primary.10"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: g.NN.sanitizeHtml(i("v3.dashboard.concentrationLimit.indicator.limitAmount.text", {
                                                    currency: i(`ccy.label.${S}`),
                                                    limitAmount: w
                                                }))
                                            }
                                        }), (0, C.jsxs)(p.A, {
                                            sx: {
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                marginTop: (0, v.ju)(8)
                                            },
                                            children: [(0, C.jsx)(h.A, {
                                                variant: b.UM.LABEL_1,
                                                sx: {
                                                    color: "v3primary.10",
                                                    "& span": {
                                                        color: E ? "negatives.30" : "darks.40"
                                                    }
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: g.NN.sanitizeHtml(i("v3.dashboard.concentrationLimit.indicator.usedLimit.text", {
                                                        limitUsed: L
                                                    }))
                                                }
                                            }), E && (0, C.jsx)(D, {
                                                image: "images/warning.svg",
                                                tooltipTextKey: "v3.dashboard.concentrationLimit.indicator.title.warning"
                                            })]
                                        })]
                                    })]
                                }), (0, C.jsx)(h.A, {
                                    variant: b.UM.LABEL_2,
                                    sx: {
                                        color: "v3primary.10"
                                    },
                                    children: i("v3.dashboard.concentrationLimit.indicator.date", {
                                        date: I
                                    })
                                })]
                            }), (0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    gap: (0, v.ju)(16)
                                },
                                children: [E && (0, C.jsx)(U.A, {
                                    variant: "contained",
                                    component: P.k2,
                                    to: k.GJ[k.pS.BUY_SELL].path,
                                    sx: {
                                        padding: `${(0,v.ju)(8)} ${(0,v.ju)(16)}`,
                                        borderWidth: (0, v.ju)(1),
                                        borderStyle: "solid",
                                        borderColor: "lights.20",
                                        borderRadius: (0, v.ju)(4),
                                        backgroundColor: "lights.5",
                                        "&:hover": {
                                            backgroundColor: "lights.5"
                                        }
                                    },
                                    children: (0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "darks.40"
                                        },
                                        children: i("v3.dashboard.concentrationLimit.indicator.reduce.link")
                                    })
                                }), (null == r ? void 0 : r[k.pS.SUITABILITY]) && (0, C.jsx)(U.A, {
                                    variant: "contained",
                                    component: P.k2,
                                    to: k.GJ[k.pS.SUITABILITY].path,
                                    sx: {
                                        padding: `${(0,v.ju)(8)} ${(0,v.ju)(16)}`,
                                        borderRadius: (0, v.ju)(4),
                                        backgroundColor: "v3primary.30"
                                    },
                                    children: (0, C.jsx)(h.A, {
                                        variant: b.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.5"
                                        },
                                        children: i("v3.dashboard.concentrationLimit.indicator.suitability.link")
                                    })
                                })]
                            })]
                        })
                    })]
                })
            }

            function on() {
                const {
                    parsedConfig: t
                } = (0, c.Qp)(), n = (0, o.GV)(r.MB), i = (0, o.GV)(d.$u), u = (0, o.GV)(s.uI), m = (0, o.GV)(d.T0), x = (0, M.z)(), {
                    loadingStatus: h,
                    themeConfig: p,
                    showAccountVerification: b
                } = X({
                    isFiatSupported: n,
                    userInfo: i,
                    userCurrentSubaccount: m
                }), g = (0, J.A)(p.breakpoints.down("md"));
                return (0, C.jsx)(l.mf, {
                    loadingStatus: h,
                    maxWidth: "xl",
                    sx: Object.assign({}, p.mixins.pageContainerWidthStyles, {
                        backgroundColor: "lights.5",
                        height: "100%",
                        [p.breakpoints.down("md")]: {
                            paddingLeft: g ? 0 : (0, v.ju)(24),
                            paddingRight: g ? 0 : (0, v.ju)(24)
                        }
                    }),
                    theme: p,
                    children: (0, C.jsxs)(a.Ay, {
                        "data-component-id": "grid-container",
                        container: !0,
                        spacing: g ? 0 : 2,
                        direction: g ? "column" : "row",
                        justifyContent: "center",
                        alignItems: g ? "center" : "flex-start",
                        sx: {
                            justifyContent: null != u && u.showAsset ? "" : "center",
                            backgroundColor: "lights.5",
                            gap: (0, v.ju)(g ? 24 : 0)
                        },
                        children: [(0, C.jsx)(a.Ay, {
                            item: !0,
                            md: null != u && u.showAsset ? 4 : 10,
                            xs: 12,
                            children: (0, C.jsxs)(at.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, v.ju)(g ? 24 : 16)
                                },
                                children: [(null == u ? void 0 : u.balance.showPortfolioBalance) && (0, C.jsx)(ct, {}), b && (0, C.jsx)(Yt, {}), (0, C.jsx)(an, {
                                    userInfo: i
                                }), !x && (0, C.jsx)(Xt, {})]
                            })
                        }), (null == u ? void 0 : u.showAsset) && (0, C.jsx)(Pt, {})]
                    })
                })
            }
            const sn = ["className", "children"];
            let rn;
            const dn = (0, qt.Ay)((t => {
                let {
                    className: n,
                    children: i
                } = t, a = (0, Jt.A)(t, sn);
                return (0, C.jsx)(yt.A, Object.assign({}, a, {
                    classes: {
                        popper: n
                    },
                    children: i
                }))
            }))(rn || (rn = (t => t)``));

            function cn({
                userInfo: t
            }) {
                const n = (0, o.GV)(s.aw),
                    i = (0, o.GV)(s.Um);
                return (0, f.useMemo)((() => (null == t ? void 0 : t.verificationState) === v.YC.VERIFIED && n === v.BS.FULFILLED && null !== i && null !== i.concentrationLimitUsd && null !== i.concentrationLimitUsageUsd && null !== i.concentrationLimitUsagePercentage && !["INSTITUTIONAL_PI", "QUALIFIED_CORPORATE_PI"].includes(null == i ? void 0 : i.suitabilityClassification)), [null == t ? void 0 : t.verificationState, n, i]) && i ? (0, C.jsx)(un, {
                    userInfo: t,
                    concentrationLimit: i
                }) : null
            }

            function un({
                userInfo: t,
                concentrationLimit: n
            }) {
                const {
                    t: i,
                    i18n: {
                        language: a
                    }
                } = (0, u.Bd)(), l = (0, H.A)(), s = (0, J.A)(l.breakpoints.down("md")), r = (0, o.GV)(d.PV), c = (0, o.GV)(y.LF), x = (0, o.GV)(o.yY), {
                    currency: j,
                    percentage: S,
                    limitUsed: T,
                    limitUsage: L
                } = (0, f.useMemo)((() => {
                    const t = null != r ? r : A.$X.USD;
                    let i = 0;
                    n.concentrationLimitUsagePercentage > 0 && (i = Math.round(100 * n.concentrationLimitUsagePercentage));
                    let a = "0";
                    n.concentrationLimitUsageUsd > 0 && (a = `${i.toFixed(2)}%`);
                    return {
                        currency: t,
                        percentage: i,
                        limitUsed: a,
                        limitUsage: v.DW.convertToFormattedNumber(le.S.convertCurrency(n.concentrationLimitUsd, A.$X.USD, t, null != c ? c : {}), 0, 1)
                    }
                }), [r, c, n.concentrationLimitUsagePercentage, n.concentrationLimitUsageUsd, n.concentrationLimitUsd]), w = (0, f.useMemo)((() => {
                    var i;
                    const l = new Date(n.asOfDate),
                        o = a.replace("_", "-");
                    return l.toLocaleString(o, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: !0,
                        timeZone: null != (i = null == t ? void 0 : t.timeZone) ? i : "Asia/Hong_Kong"
                    })
                }), [n.asOfDate, a, null == t ? void 0 : t.timeZone]), {
                    color: I,
                    isLimitReached: _
                } = (0, f.useMemo)((() => {
                    let t = "positives",
                        n = !1;
                    return S >= 80 && S < 100 ? t = "v3warning" : S >= 100 && (t = "negatives", n = !0), {
                        color: t,
                        isLimitReached: n
                    }
                }), [S]), E = (0, f.useCallback)((({
                    image: t,
                    tooltipTextKey: n
                }) => (0, C.jsx)(dn, {
                    arrow: !0,
                    placement: "top-start",
                    title: (0, C.jsx)(h.A, {
                        variant: b.UM.LABEL_3,
                        sx: {
                            color: "lights.5"
                        },
                        dangerouslySetInnerHTML: {
                            __html: g.NN.sanitizeHtml(i(n))
                        }
                    }),
                    sx: {
                        "& .MuiTooltip-tooltip": {
                            padding: `${(0,v.ju)(8)} ${(0,v.ju)(12)}`,
                            borderRadius: s ? (0, v.ju)(8) : `${(0,v.ju)(8)} ${(0,v.ju)(8)} ${(0,v.ju)(8)} ${(0,v.ju)(4)}`,
                            backgroundColor: "v3primary.50"
                        },
                        "& \t.MuiTooltip-arrow": {
                            color: "v3primary.50"
                        }
                    },
                    children: (0, C.jsx)(F.A, {
                        component: "img",
                        sx: {
                            width: (0, v.ju)(20),
                            height: (0, v.ju)(20)
                        },
                        image: t
                    })
                })), [i, s]);
                return (0, C.jsxs)(m.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        padding: (0, v.ju)(10),
                        gap: (0, v.ju)(16),
                        marginTop: 1,
                        backgroundColor: "background.common.white",
                        color: "common.headerText"
                    },
                    children: [(0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, v.ju)(12)
                        },
                        children: [(0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between"
                            },
                            children: [(0, C.jsx)(h.A, {
                                variant: b.dL.H18_BOLD_UP,
                                sx: {
                                    color: s ? "v3primary.50" : "darks.40"
                                },
                                children: i("v3.dashboard.concentrationLimit.indicator.title")
                            }), (0, C.jsx)(E, {
                                image: "images/info.svg",
                                tooltipTextKey: "v3.dashboard.concentrationLimit.indicator.title.info"
                            })]
                        }), (0, C.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, v.ju)(8),
                                padding: `${(0,v.ju)(12)} ${(0,v.ju)(16)} ${(0,v.ju)(12)} ${(0,v.ju)(16)}`,
                                borderRadius: (0, v.ju)(8),
                                backgroundColor: "lights.10"
                            },
                            children: [(0, C.jsxs)(p.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, v.ju)(8)
                                },
                                children: [(0, C.jsx)(p.A, {
                                    sx: {
                                        width: "100%",
                                        padding: (0, v.ju)(4),
                                        borderWidth: (0, v.ju)(1),
                                        borderStyle: "solid",
                                        borderColor: "lights.20",
                                        borderRadius: (0, v.ju)(100)
                                    },
                                    children: (0, C.jsx)(Zt.A, {
                                        variant: "determinate",
                                        value: S,
                                        sx: {
                                            height: (0, v.ju)(8),
                                            borderRadius: (0, v.ju)(100),
                                            [`& .${Qt.A.bar}`]: {
                                                borderRadius: (0, v.ju)(8),
                                                backgroundColor: `${I}.30`
                                            },
                                            [`&.${Qt.A.colorPrimary}`]: {
                                                backgroundColor: `${I}.${S>100?30:10}`
                                            }
                                        }
                                    })
                                }), (0, C.jsxs)(h.A, {
                                    variant: b.UM.LABEL_3,
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: (0, v.ju)(1),
                                        color: "#262626",
                                        textWrap: "nowrap",
                                        "& span": Object.assign({}, l.typography[b.UM.BODY_1_BOLD])
                                    },
                                    children: [(0, C.jsx)("span", {
                                        children: S
                                    }), " %"]
                                })]
                            }), (0, C.jsxs)(p.A, {
                                children: [(0, C.jsx)(h.A, {
                                    variant: b.dL.BODY_14_MEDIUM,
                                    sx: {
                                        color: "common.black"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: g.NN.sanitizeHtml(i("v3.dashboard.concentrationLimit.indicator.limitAmount.text", {
                                            currency: i(`ccy.label.${j}`),
                                            limitAmount: L
                                        }))
                                    }
                                }), (0, C.jsxs)(p.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        marginTop: (0, v.ju)(8)
                                    },
                                    children: [(0, C.jsx)(h.A, {
                                        variant: b.dL.BODY_14_MEDIUM,
                                        sx: {
                                            color: "common.black",
                                            "& span": {
                                                color: _ ? "negatives.30" : "common.black"
                                            }
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: g.NN.sanitizeHtml(i("v3.dashboard.concentrationLimit.indicator.usedLimit.text", {
                                                limitUsed: T
                                            }))
                                        }
                                    }), _ && (0, C.jsx)(E, {
                                        image: "images/warning.svg",
                                        tooltipTextKey: "v3.dashboard.concentrationLimit.indicator.title.warning"
                                    })]
                                })]
                            })]
                        }), (0, C.jsx)(h.A, {
                            variant: b.dL.BODY_12_MEDIUM,
                            sx: {
                                color: "text.primary"
                            },
                            children: i("v3.dashboard.concentrationLimit.indicator.date", {
                                date: w
                            })
                        })]
                    }), (0, C.jsxs)(p.A, {
                        sx: {
                            display: "flex",
                            gap: (0, v.ju)(16),
                            flexDirection: s ? "row" : "column",
                            justifyContent: s ? "flex-end" : "center"
                        },
                        children: [_ && (0, C.jsx)(U.A, {
                            variant: "contained",
                            component: P.k2,
                            to: k.GJ[k.pS.BUY_SELL].path,
                            sx: {
                                padding: `${(0,v.ju)(8)} ${(0,v.ju)(16)}`,
                                borderWidth: (0, v.ju)(1),
                                borderStyle: "solid",
                                borderColor: "lights.20",
                                borderRadius: (0, v.ju)(4),
                                backgroundColor: "lights.5",
                                "&:hover": {
                                    backgroundColor: "lights.5"
                                }
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1_BOLD,
                                sx: {
                                    color: "#040B0F"
                                },
                                children: i("v3.dashboard.concentrationLimit.indicator.reduce.link")
                            })
                        }), (null == x ? void 0 : x[k.pS.SUITABILITY]) && (0, C.jsx)(U.A, {
                            variant: "contained",
                            component: P.k2,
                            to: k.GJ[k.pS.SUITABILITY].path,
                            sx: {
                                backgroundColor: "#305766",
                                color: "#FFFFFF",
                                "&:hover": {
                                    backgroundColor: "#213C46"
                                }
                            },
                            children: (0, C.jsx)(h.A, {
                                variant: b.UM.LABEL_1_BOLD,
                                children: i("v3.dashboard.concentrationLimit.indicator.suitability.link")
                            })
                        })]
                    })]
                })
            }

            function mn({
                enableV3Design: t = !1
            }) {
                return (0, C.jsx)(l.UK, {
                    children: (0, C.jsx)(l.$A, {
                        children: (0, C.jsx)(l.hf, {
                            children: t ? (0, C.jsx)(on, {}) : (0, C.jsx)(xn, {})
                        })
                    })
                })
            }

            function xn() {
                const {
                    parsedConfig: t
                } = (0, c.Qp)(), n = (0, o.GV)(r.MB), i = (0, o.GV)(d.$u), u = (0, o.GV)(s.uI), m = (0, o.GV)(d.T0), {
                    loadingStatus: x,
                    themeConfig: h
                } = X({
                    isFiatSupported: n,
                    userInfo: i,
                    userCurrentSubaccount: m
                });
                return (0, C.jsx)(l.mf, {
                    loadingStatus: x,
                    maxWidth: "lg",
                    sx: h.mixins.pageContainerWidthStyles,
                    theme: h,
                    children: (0, C.jsxs)(a.Ay, {
                        container: !0,
                        spacing: 1,
                        sx: {
                            justifyContent: null != u && u.showAsset ? "" : "center"
                        },
                        children: [(0, C.jsxs)(a.Ay, {
                            sx: {
                                display: {
                                    xs: "none",
                                    md: "block"
                                }
                            },
                            item: !0,
                            md: null != u && u.showAsset ? 4 : 10,
                            xs: 12,
                            children: [(null == u ? void 0 : u.balance.showPortfolioBalance) && (0, C.jsx)(T, {}), (0, C.jsx)(K, {}), (0, C.jsx)(cn, {
                                userInfo: i
                            })]
                        }), (0, C.jsxs)(a.Ay, {
                            sx: {
                                display: {
                                    xs: "block",
                                    md: "none"
                                }
                            },
                            item: !0,
                            xs: 12,
                            children: [(null == u ? void 0 : u.balance.showPortfolioBalance) && (0, C.jsx)(E, {}), (0, C.jsx)(K, {
                                mobileView: !0
                            }), (0, C.jsx)(cn, {
                                userInfo: i
                            })]
                        }), (null == u ? void 0 : u.showAsset) && (0, C.jsx)(it, {})]
                    })
                })
            }
            var hn = i(40985),
                pn = i(43163),
                bn = i(8404),
                gn = i(76543),
                yn = i(84313);

            function fn(t, n) {
                const i = (0, o.GV)(Y.LB),
                    [a, l] = (0, f.useState)(!1),
                    [s, r] = (0, f.useState)(!1),
                    {
                        pathname: d
                    } = (0, Qe.zy)(),
                    c = (0, f.useCallback)((() => {
                        l(!1), r(!0)
                    }), []);
                return (0, f.useEffect)((() => {
                    s || !t || i || n !== v.YC.UNVERIFIED || d !== k.GJ[k.pS.SETTINGS].path && d !== k.GJ[k.pS.PORTFOLIO].path && d !== k.GJ[k.pS.ACTIVITIES].path && d !== k.GJ[k.pS.FUNDS].path && d !== k.GJ[k.pS.BUY_SELL].path && d !== k.GJ[k.pS.TRADE].path || l(!0)
                }), [t, i, n, d, s]), {
                    isOpen: a,
                    closeVerifyModal: c
                }
            }

            function vn() {
                const {
                    t
                } = (0, u.Bd)(), n = (0, H.A)(), i = (0, o.GV)(D.Wb), a = (0, o.GV)(d.$u), l = null == a ? void 0 : a.verificationState, s = (0, o.GV)(Y.dc), {
                    isOpen: r,
                    closeVerifyModal: c
                } = fn(s, null != l ? l : null);
                return (0, C.jsxs)(hn.A, {
                    "aria-labelledby": "verify-dialog",
                    "data-test-id": "verify-dialog",
                    open: r,
                    sx: {
                        "& .MuiDialog-paper": {
                            maxWidth: 480,
                            backgroundColor: "background.paper"
                        }
                    },
                    children: [(0, C.jsx)(lt.A, {
                        "data-test-id": "dialogue-close",
                        onClick: () => {
                            c()
                        },
                        sx: {
                            position: "absolute",
                            top: 5,
                            right: 5
                        },
                        children: (0, C.jsx)(yn.A, {})
                    }), (0, C.jsx)(pn.A, {
                        sx: {
                            marginBottom: 2
                        },
                        children: (0, C.jsx)(h.A, {
                            component: "span",
                            variant: b.UM.HEADING_5_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: g.NN.sanitizeHtml(t("dashboard.nextAction.getVerified.header"))
                            }
                        })
                    }), (0, C.jsxs)(bn.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            margin: "auto"
                        },
                        children: [(0, C.jsx)(gn.A, {
                            sx: {
                                maxWidth: 300,
                                textAlign: "center",
                                margin: "auto"
                            },
                            children: (0, C.jsx)(h.A, {
                                component: "span",
                                variant: b.UM.BODY_2,
                                sx: {
                                    wordBreak: "normal"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t("verify.modal.text", {
                                        brand: i
                                    }))
                                }
                            })
                        }), (0, C.jsx)(U.A, {
                            variant: "outlined",
                            component: P.k2,
                            sx: {
                                marginTop: n.spacing(4),
                                maxWidth: 320,
                                backgroundColor: "success.main",
                                color: "success.contrastText",
                                "&:hover": {
                                    backgroundColor: "success.dark"
                                }
                            },
                            onClick: c,
                            to: `${k.GJ[k.pS.SETTINGS].path}/${V.settingsRoutes[N.br.VERIFY]}`,
                            children: (0, C.jsx)(h.A, {
                                component: "span",
                                variant: b.UM.LABEL_1_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: g.NN.sanitizeHtml(t("dashboard.mobile-version.nextAction.GET_VERIFIED.button"))
                                }
                            })
                        })]
                    })]
                })
            }
        },
        72450: (t, n, i) => {
            i.d(n, {
                _: () => ReferralApi,
                z: () => u
            });
            var a = i(77875);
            const l = {
                generateReferralCode: "/referral/genCode"
            };
            class ReferralApi {
                static async generateReferralCode(t) {
                    return a.Qq.post(l.generateReferralCode, t)
                }
            }
            var o = i(15909),
                s = i(45281),
                r = i(9524),
                d = i(53731),
                c = i(50630);
            const u = () => {
                var t;
                const n = (0, c.GV)(o.$u),
                    {
                        parsedConfig: i
                    } = (0, r.Qp)();
                return (null == n ? void 0 : n.verificationState) !== d.YC.VERIFIED || "HKG" !== (null == n ? void 0 : n.country) || (null == i ? void 0 : i.site.enum) !== s.Ob._OSLLC_COM || (null == n ? void 0 : n.verifyAccountType) !== d.DS.PERSONAL || !(null != i && null != (t = i.features) && null != (t = t.referral) && null != (t = t.campaign) && t.enabled)
            }
        },
        31146: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm3.3 14.71L11 12.41V7h2v4.59l3.71 3.71-1.42 1.41z"
                }), "AccessTimeFilled");
            n.A = s
        },
        64065: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "m7 10 5 5 5-5z"
                }), "ArrowDropDown");
            n.A = s
        },
        6304: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "m7 14 5-5 5 5z"
                }), "ArrowDropUp");
            n.A = s
        },
        96300: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                }), "CheckBox");
            n.A = s
        },
        94260: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"
                }), "CheckBoxOutlineBlank");
            n.A = s
        },
        51416: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.29 16.29 5.7 12.7a.9959.9959 0 0 1 0-1.41c.39-.39 1.02-.39 1.41 0L10 14.17l6.88-6.88c.39-.39 1.02-.39 1.41 0 .39.39.39 1.02 0 1.41l-7.59 7.59c-.38.39-1.02.39-1.41 0z"
                }), "CheckCircleRounded");
            n.A = s
        },
        39312: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M3 14h4v-4H3v4zm0 5h4v-4H3v4zM3 9h4V5H3v4zm5 5h13v-4H8v4zm0 5h13v-4H8v4zM8 5v4h13V5H8z"
                }), "ViewList");
            n.A = s
        },
        65580: (t, n, i) => {
            var a = i(94105);
            n.A = void 0;
            var l = a(i(33380)),
                o = i(69500),
                s = (0, l.default)((0, o.jsx)("path", {
                    d: "M14.67 5v6.5H9.33V5h5.34zm1 6.5H21V5h-5.33v6.5zm-1 7.5v-6.5H9.33V19h5.34zm1-6.5V19H21v-6.5h-5.33zm-7.34 0H3V19h5.33v-6.5zm0-1V5H3v6.5h5.33z"
                }), "ViewModule");
            n.A = s
        },
        97293: (t, n, i) => {
            i.d(n, {
                A: () => f
            });
            var a = i(89209),
                l = i(90024),
                o = i(7552),
                s = i(45080),
                r = i(70799),
                d = i(70156),
                c = i(31049),
                u = i(51148),
                m = i(85693);

            function x(t) {
                return (0, m.Ay)("MuiTableHead", t)
            }(0, i(33761).A)("MuiTableHead", ["root"]);
            var h = i(69500);
            const p = ["className", "component"],
                b = (0, u.Ay)("thead", {
                    name: "MuiTableHead",
                    slot: "Root",
                    overridesResolver: (t, n) => n.root
                })({
                    display: "table-header-group"
                }),
                g = {
                    variant: "head"
                },
                y = "thead",
                f = o.forwardRef((function(t, n) {
                    const i = (0, c.A)({
                            props: t,
                            name: "MuiTableHead"
                        }),
                        {
                            className: o,
                            component: u = y
                        } = i,
                        m = (0, l.A)(i, p),
                        f = (0, a.A)({}, i, {
                            component: u
                        }),
                        v = (t => {
                            const {
                                classes: n
                            } = t;
                            return (0, r.A)({
                                root: ["root"]
                            }, x, n)
                        })(f);
                    return (0, h.jsx)(d.A.Provider, {
                        value: g,
                        children: (0, h.jsx)(b, (0, a.A)({
                            as: u,
                            className: (0, s.A)(v.root, o),
                            ref: n,
                            role: u === y ? null : "rowgroup",
                            ownerState: f
                        }, m))
                    })
                }))
        }
    }
]);
//# sourceMappingURL=660.57fcbe3f303a0f4a.js.map