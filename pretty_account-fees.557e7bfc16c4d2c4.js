try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            i = (new t.Error).stack;
        i && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[i] = "94366b2b-fa60-4dcd-be7f-10c733b9b079", t._sentryDebugIdIdentifier = "sentry-dbid-94366b2b-fa60-4dcd-be7f-10c733b9b079")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [98], {
        91198: (t, i, a) => {
            a.r(i), a.d(i, {
                default: () => He
            });
            var r = a(47779),
                n = a(48231),
                s = a(13475),
                l = a(27336),
                o = a(94617),
                d = a(79862),
                c = a(88440),
                g = a(53731),
                x = a(63591),
                h = a(99024),
                u = a(39748),
                p = a(45215),
                y = a(96612),
                m = a(53e3),
                b = a(7552),
                j = a(24387),
                f = a(93099),
                S = a(77875),
                C = a(95637),
                A = a(76338),
                T = a(99859),
                v = a(78538),
                E = a(69500);

            function w({
                onChange: t,
                tabIndex: i,
                tabs: a
            }) {
                return (0, E.jsx)(T.A, {
                    "aria-label": "footer-page-tabs",
                    "data-test-id": "footer-page-tabs",
                    onChange: t,
                    sx: {
                        minHeight: "unset",
                        "& .MuiTab-root": {
                            textTransform: "none",
                            padding: `${(0,g.ju)(8)} ${(0,g.ju)(12)}`,
                            borderRadius: (0, g.ju)(4),
                            minHeight: "unset"
                        },
                        "& .MuiTabs-indicator": {
                            display: "none"
                        },
                        "& .Mui-selected.MuiTab-root": {
                            backgroundColor: "lights.10"
                        }
                    },
                    textColor: "inherit",
                    value: i,
                    variant: "scrollable",
                    children: a.map(((t, a) => (0, E.jsx)(v.A, {
                        label: (0, E.jsx)(f.A, {
                            variant: i === a ? C.UM.BODY_3_BOLD : C.UM.BODY_3,
                            sx: {
                                color: "darks.40"
                            },
                            children: t.title
                        })
                    }, `${t}_${a}`)))
                })
            }
            var _ = a(22411),
                D = a(72190);

            function I({
                pageType: t
            }) {
                const i = (0, n.A)(),
                    {
                        t: a
                    } = (0, h.Bd)(),
                    {
                        tabs: r,
                        tabIndex: s,
                        onChange: l,
                        isLoading: o,
                        pageContent: d
                    } = function({
                        pageType: t
                    }) {
                        const i = (0, u.Zp)(),
                            {
                                t: a,
                                i18n: {
                                    resolvedLanguage: r
                                }
                            } = (0, h.Bd)(),
                            n = (0, p.GV)(p.DL),
                            s = (0, p.GV)(p.eh),
                            [l, o] = (0, b.useState)(!1),
                            [d, c] = (0, b.useState)(null),
                            [g, y] = (0, b.useState)(null);
                        let j = !1,
                            f = !1,
                            S = !1;
                        var C, A, T;
                        null != s && s[x.hI.V3_RISK_DISCLOSURE] && (j = null == (C = s[x.hI.V3_RISK_DISCLOSURE][r]) ? void 0 : C.external), null != s && s[x.hI.KYC] && (f = null == (A = s[x.hI.KYC][r]) ? void 0 : A.external), null != s && s[x.hI.TERMS_OF_USE] && (S = null == (T = s[x.hI.TERMS_OF_USE][r]) ? void 0 : T.external);
                        const v = (0, b.useMemo)((() => [{
                                pageType: x.hI.V3_RISK_DISCLOSURE,
                                path: m.pS.V3_RISK_DISCLOSURE,
                                title: a("v3.legals.tab.riskDisclosure"),
                                visible: !(null == n || !n.isDisclaimerPageDisplayed || j)
                            }, {
                                pageType: x.hI.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES,
                                path: m.pS.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES,
                                title: a("v3.legals.tab.tokenAdmissionAndRemovalRules"),
                                visible: !(null == n || !n.isKycPageDisplayed || f)
                            }, {
                                pageType: x.hI.V3_PRIVACY_POLICY,
                                path: m.pS.V3_PRIVACY_POLICY,
                                title: a("v3.legals.tab.privacyPolicy"),
                                visible: !(null == n || !n.isPrivacyPageDisplayed)
                            }, {
                                pageType: x.hI.V3_TRADING_RULES,
                                path: m.pS.V3_TRADING_RULES,
                                title: a("v3.legals.tab.tradingRules"),
                                visible: !(null == n || !n.isSecurityPageDisplayed)
                            }, {
                                pageType: x.hI.V3_TERMS_CONDITIONS,
                                path: m.pS.V3_TERMS_CONDITIONS,
                                title: a("v3.legals.tab.terms&Conditions"),
                                visible: !(null == n || !n.isTermsOfUsePageDisplayed || S)
                            }].filter((t => t.visible))), [a, null == n ? void 0 : n.isDisclaimerPageDisplayed, null == n ? void 0 : n.isKycPageDisplayed, null == n ? void 0 : n.isPrivacyPageDisplayed, null == n ? void 0 : n.isSecurityPageDisplayed, null == n ? void 0 : n.isTermsOfUsePageDisplayed, f, j, S]),
                            E = v.findIndex((i => i.pageType === t)),
                            w = (0, b.useCallback)(((t, a) => {
                                i(m.GJ[v[a].path].path)
                            }), [i, v]);
                        return (0, b.useEffect)((() => {
                            0 !== v.length && (t !== x.hI.V3_LEGALS && v.find((i => i.pageType === t && i.visible)) ? (o(!0), D.QS.getPageHtml({
                                pageType: t,
                                language: r
                            }).then((t => {
                                t && (c(t.title), y(t.value)), o(!1)
                            })).catch((t => {
                                o(!1), console.error(t)
                            }))) : i(m.GJ[v[0].path].path))
                        }), [v, t, r, i]), {
                            tabs: v,
                            tabIndex: E,
                            onChange: w,
                            isLoading: l,
                            pageTitle: d,
                            pageContent: g
                        }
                    }({
                        pageType: t
                    });
                return (0, E.jsxs)(E.Fragment, {
                    children: [(0, E.jsx)(_.y, {
                        title: a("v3.legals.page.title"),
                        description: a("v3.legals.page.description")
                    }), (0, E.jsx)(w, {
                        onChange: l,
                        tabIndex: s,
                        tabs: r
                    }), (0, E.jsx)(j.A, {
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20"
                        }
                    }), o && (0, E.jsx)(A.qH, {
                        loadingProgressType: A.cV.CIRCULAR,
                        loadingStatus: g.ON.IN_PROGRESS
                    }), !o && d && (0, E.jsx)(f.A, {
                        component: "div",
                        dangerouslySetInnerHTML: {
                            __html: S.NN.sanitizeHtml(d)
                        },
                        sx: i.mixins.homeSubPageContent,
                        variant: C.dL.H14
                    })]
                })
            }
            var K = a(9524),
                B = a(22122),
                R = a(51681);

            function k({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), {
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, h.Bd)(), {
                    tabs: n,
                    tabIndex: s,
                    onChange: l
                } = function({
                    pageType: t
                }) {
                    const i = (0, u.Zp)(),
                        a = (0, b.useMemo)((() => [{
                            pageType: x.hI.V3_API_REFERENCE,
                            path: m.pS.V3_PAGES_API,
                            title: "API",
                            visible: !0
                        }].filter((t => t.visible))), []),
                        r = a.findIndex((i => i.pageType === t)),
                        n = (0, b.useCallback)(((t, r) => {
                            i(m.GJ[a[r].path].path)
                        }), [i, a]);
                    return {
                        tabs: a,
                        tabIndex: r,
                        onChange: n
                    }
                }({
                    config: i,
                    language: a,
                    pageType: t
                });
                return (0, E.jsxs)(E.Fragment, {
                    children: [(0, E.jsx)(_.y, {
                        title: "Fees",
                        description: "Learn more about our transparent pricing for all virtual assets and fiat transactions from trading fees to deposits, withdrawals, and any other charges."
                    }), (0, E.jsx)(w, {
                        onChange: l,
                        tabIndex: s,
                        tabs: n
                    }), (0, E.jsx)(j.A, {
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20"
                        }
                    }), n[s].path === m.pS.V3_PAGES_API && (0, E.jsx)(B.A, {
                        sx: {
                            "& .MuiTableCell-root": {
                                border: "none"
                            }
                        },
                        children: (0, E.jsx)(R.u, {
                            title: "Monthly account management fee:",
                            description: "Calculated on the Virtual Asset balance.",
                            children: (0, E.jsx)(r.A, {
                                sx: {
                                    backgroundColor: "lights.10",
                                    display: "inline-block",
                                    p: 1,
                                    borderRadius: (0, g.ju)(8),
                                    width: (0, g.ju)(150)
                                },
                                children: (0, E.jsx)(f.A, {
                                    variant: C.UM.BODY_3,
                                    children: "0.20%"
                                })
                            })
                        })
                    })]
                })
            }
            var F = a(45281);
            let H = function(t) {
                return t.TRADING = "trading", t.DEPOSIT_AND_WITHDRAWAL = "deposit_and_withdrawal", t.MISCELLANEOUS = "miscellaneous", t
            }({});
            var M = a(69927),
                U = a(48792),
                P = a(97293),
                L = a(82210),
                N = a(74556),
                O = a(4629),
                W = a(83611),
                z = a(15909);
            const V = ["(BTC)", "(ETH)"];
            var $ = a(3363);

            function G(t, i, a, r) {
                return {
                    tier: t,
                    tradingVolumeRequirements: i,
                    maker: a,
                    taker: r
                }
            }

            function Y({
                makerFee: t = "0.00",
                takerFee: i = "0.05"
            }) {
                const {
                    isOSLSG: a
                } = (0, K.h4)(), {
                    t: r
                } = (0, h.Bd)(), {
                    parsedConfig: n
                } = (0, K.Qp)(), s = (0, b.useMemo)((() => (null == n ? void 0 : n.site.enum) === F.Ob._OSLLC_COM), [n]), l = [G(0, r("fees.page.table.tradingvolume.range", {
                    lower: "0",
                    upper: "1,000,000"
                }), r("fees.page.table.bps", {
                    bps: a ? "25" : "40"
                }), r("fees.page.table.bps", {
                    bps: a ? "35" : "50"
                })), G(1, r("fees.page.table.tradingvolume.range", {
                    lower: "1,000,001",
                    upper: "10,000,000"
                }), r("fees.page.table.bps", {
                    bps: a ? "15" : "20"
                }), r("fees.page.table.bps", {
                    bps: a ? "20" : "30"
                })), G(2, r("fees.page.table.tradingvolume.range", {
                    lower: "10,000,001",
                    upper: "50,000,000"
                }), r("fees.page.table.bps", {
                    bps: a ? "10" : "15"
                }), r("fees.page.table.bps", {
                    bps: a ? "15" : "25"
                })), a ? G(3, r("fees.page.table.tradingvolume.range", {
                    lower: "50,000,001",
                    upper: "100,000,000"
                }), r("fees.page.table.bps", {
                    bps: "0"
                }), r("fees.page.table.bps", {
                    bps: "8"
                })) : G(3, r("fees.page.table.tradingvolume.upperrange", {
                    upper: "50,000,001"
                }), r("fees.page.table.bps", {
                    bps: "10"
                }), r("fees.page.table.bps", {
                    bps: "20"
                }))];
                a && l.push(G(4, r("fees.page.table.tradingvolume.upperrange", {
                    upper: "100,000,001"
                }), r("fees.page.table.bps", {
                    bps: "0"
                }), r("fees.page.table.bps", {
                    bps: "4"
                })));
                const o = [G(1, r("fees.page.table.tradingvolume.range", {
                        lower: "0",
                        upper: "5,000,000"
                    }), "0.20%", "0.30%"), G(2, r("fees.page.table.tradingvolume.range", {
                        lower: "5,000,001",
                        upper: "20,000,000"
                    }), "0.15%", "0.25%"), G(3, r("fees.page.table.tradingvolume.upperrange", {
                        upper: "20,000,001"
                    }), "0.10%", "0.20%")],
                    d = a ? l : o;
                return (0, E.jsx)(M.A, {
                    component: U.A,
                    sx: {
                        maxWidth: s ? (0, g.ju)(300) : (0, g.ju)(600),
                        border: "1px solid",
                        borderColor: "lights.20",
                        borderRadius: (0, g.ju)(4),
                        boxShadow: "none",
                        "& .MuiTableCell-root": {
                            padding: `${(0,g.ju)(12)} ${(0,g.ju)(16)}`
                        }
                    },
                    children: (0, E.jsxs)(B.A, {
                        children: [(0, E.jsx)(P.A, {
                            sx: {
                                backgroundColor: "lights.10",
                                boxShadow: "0px -1px 0px 0px #E1E6E8 inset"
                            },
                            children: (0, E.jsxs)(L.A, {
                                children: [s ? (0, E.jsx)(N.A, {
                                    align: "center",
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(r("fees.page.table.maker"))
                                        }
                                    })
                                }) : (0, E.jsxs)(E.Fragment, {
                                    children: [(0, E.jsx)(N.A, {
                                        children: (0, E.jsx)(f.A, {
                                            variant: C.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: S.NN.sanitizeHtml(r("fees.page.table.tier"))
                                            }
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: (0, E.jsx)(f.A, {
                                            variant: C.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: S.NN.sanitizeHtml(r("fees.page.table.tradingvolume"))
                                            }
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: (0, E.jsx)(f.A, {
                                            variant: C.UM.LABEL_1_BOLD,
                                            sx: {
                                                color: "lights.50"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: S.NN.sanitizeHtml(r("fees.page.table.maker"))
                                            }
                                        })
                                    })]
                                }), (0, E.jsx)(N.A, {
                                    align: s ? "center" : "left",
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(r("fees.page.table.taker"))
                                        }
                                    })
                                })]
                            })
                        }), (0, E.jsx)(O.A, {
                            sx: {
                                "&:last-child tr": {
                                    boxShadow: "none"
                                }
                            },
                            children: s ? (0, E.jsxs)(L.A, {
                                sx: {
                                    boxShadow: "0px -1px 0px 0px #E1E6E8 inset"
                                },
                                children: [(0, E.jsx)(N.A, {
                                    align: "center",
                                    children: (0, E.jsxs)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: [t, "%"]
                                    })
                                }), (0, E.jsx)(N.A, {
                                    align: "center",
                                    children: (0, E.jsxs)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: [i, "%"]
                                    })
                                })]
                            }) : d.map((t => (0, E.jsxs)(L.A, {
                                sx: {
                                    boxShadow: "0px -1px 0px 0px #E1E6E8 inset"
                                },
                                children: [(0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3_BOLD,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        children: t.tier
                                    })
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        color: "lights.50"
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: t.tradingVolumeRequirements
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: t.maker
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: t.taker
                                    })
                                })]
                            }, t.tier)))
                        })]
                    })
                })
            }

            function X(t, i, a, r, n) {
                return {
                    asset: t,
                    depositMethod: i,
                    fee: a,
                    minimum: r,
                    maximum: n
                }
            }

            function q({
                selectedCurrency: t,
                allFees: i,
                isDeposit: a,
                isRetail: r
            }) {
                const n = (0, p.GV)(z.$u),
                    {
                        t: s
                    } = (0, h.Bd)(),
                    {
                        depositVerifiedFiat: l,
                        depositCoin: o,
                        withdrawalVerifiedCoin: d,
                        withdrawalVerifiedFiat: c
                    } = (0, $.O)({
                        allFees: i,
                        selectedCurrency: t,
                        userInfo: n
                    }),
                    x = (0, b.useMemo)((() => {
                        const t = l.map((t => X(t.currency, t.payment, t.fee, t.min, t.max))),
                            i = o.map((t => X(t.currency, t.payment, t.fee, t.min, t.max))),
                            n = t.concat(i),
                            s = c.map((t => X(t.currency, t.payment, t.fee, t.min, t.max))),
                            g = d.map((t => X(t.currency, t.payment, t.fee, t.min, t.max))),
                            x = d.filter((t => V.some((i => {
                                var a;
                                return null == (a = t.currency) ? void 0 : a.includes(i)
                            })))).map((t => X(t.currency, t.payment, t.fee, t.min, t.max))),
                            h = r ? s.concat(x) : s.concat(g);
                        return a ? n : h
                    }), [a, l, o, c, d, r]);
                return (0, E.jsx)(M.A, {
                    component: U.A,
                    sx: {
                        border: "1px solid",
                        borderColor: "lights.20",
                        borderRadius: (0, g.ju)(4),
                        boxShadow: "none",
                        "& .MuiTableCell-root": {
                            padding: `${(0,g.ju)(12)} ${(0,g.ju)(16)}`
                        }
                    },
                    children: (0, E.jsxs)(B.A, {
                        children: [(0, E.jsx)(P.A, {
                            sx: {
                                backgroundColor: "lights.10"
                            },
                            children: (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.label.currency"))
                                        }
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s(a ? "fees.label.depositvia" : "fees.label.withdrawvia"))
                                        }
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.label.fee"))
                                        }
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s(a ? "fees.label.mindepo" : "fees.label.minwithdraw"))
                                        }
                                    })
                                }), (0, E.jsx)(N.A, {
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_1_BOLD,
                                        sx: {
                                            color: "lights.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s(a ? "fees.label.maxdepo" : "fees.label.maxwithdraw"))
                                        }
                                    })
                                })]
                            })
                        }), (0, E.jsx)(O.A, {
                            children: x.map(((t, i) => (0, E.jsxs)(L.A, {
                                sx: {
                                    "&:last-child td, &:last-child th": {
                                        border: 0
                                    }
                                },
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        children: t.asset
                                    })
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: t.depositMethod && (0, E.jsx)(W.A, {
                                        sx: {
                                            display: "inline-block",
                                            p: `${(0,g.ju)(4)} ${(0,g.ju)(6)}`,
                                            backgroundColor: t.depositMethod === s("fees.currency.walletDeposit") || t.depositMethod === s("fees.currency.walletWithdrawal") ? "v3primary.50" : t.depositMethod === s("fees.fundingType.HKG_BANK_TRANSFER") ? "negatives.30" : "informational.50",
                                            borderRadius: (0, g.ju)(2)
                                        },
                                        children: (0, E.jsx)(f.A, {
                                            variant: C.UM.LABEL_2_BOLD,
                                            sx: {
                                                color: "lights.5"
                                            },
                                            children: t.depositMethod === s("fees.fundingType.BANK_WIRE") ? s("fees.fundingType.BANK_WIRE_NEW") : t.depositMethod
                                        })
                                    })
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3_BOLD,
                                        sx: {
                                            color: "Free" === t.fee || "\u514d\u8cbb" === t.fee || "\u514d\u8d39" === t.fee ? "positives.40" : "v3primary.50"
                                        },
                                        children: "Free" === t.fee || "\u514d\u8cbb" === t.fee || "\u514d\u8d39" === t.fee ? s("fees.charge.free_osl") : t.fee
                                    })
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: t.minimum
                                    })
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        children: t.maximum
                                    })
                                })]
                            }, `${t.asset}-${i}`)))
                        })]
                    })
                })
            }
            var Q = a(72281),
                J = a(53159);

            function Z({
                isRetail: t
            }) {
                const {
                    t: i
                } = (0, h.Bd)(), a = (0, p.GV)(Q.j$), n = (0, p.GV)(z.f2), {
                    allFees: s,
                    fiat: l,
                    coin: o
                } = (0, J.P)({
                    currencyStatic: a,
                    defaultFiat: n,
                    isRetail: t
                }), d = {
                    selectedFiat: l,
                    selectedCoin: o
                };
                return (0, E.jsxs)(r.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, g.ju)(40)
                    },
                    children: [(0, E.jsxs)(r.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, g.ju)(16)
                        },
                        children: [(0, E.jsxs)(r.A, {
                            sx: {
                                marginBottom: "-6px",
                                fontWeight: "500"
                            },
                            children: [(0, E.jsx)(r.A, {
                                children: i("fees.charge.free_notice1")
                            }), (0, E.jsx)(r.A, {
                                sx: {
                                    color: "darks.20"
                                },
                                children: i("fees.charge.free_notice2")
                            })]
                        }), (0, E.jsx)(f.A, {
                            variant: C.UM.BODY_2_BOLD,
                            sx: {
                                color: "#040B0F"
                            },
                            dangerouslySetInnerHTML: {
                                __html: S.NN.sanitizeHtml(i("fees.label.depositfee"))
                            }
                        }), (0, E.jsx)(q, {
                            selectedCurrency: d,
                            allFees: s,
                            isDeposit: !0,
                            isRetail: t
                        })]
                    }), (0, E.jsxs)(r.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, g.ju)(16)
                        },
                        children: [(0, E.jsx)(f.A, {
                            variant: C.UM.BODY_2_BOLD,
                            sx: {
                                color: "#040B0F"
                            },
                            dangerouslySetInnerHTML: {
                                __html: S.NN.sanitizeHtml(i("fees.label.withdrawalfee"))
                            }
                        }), (0, E.jsx)(q, {
                            selectedCurrency: d,
                            allFees: s,
                            isDeposit: !1,
                            isRetail: t
                        })]
                    })]
                })
            }
            var ee = a(11347),
                te = a(79433),
                ie = a(89598);
            let ae = function(t) {
                return t.TRADING = "trading", t.DEPOSIT = "deposit", t.Withdrawals = "withdrawals", t.MISCELLANEOUS = "miscellaneous", t
            }({});
            var re = a(86342);

            function ne({
                title: t,
                description: i
            }) {
                return (0, E.jsxs)(r.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, g.ju)(10),
                        "@media (max-width: 767px)": {
                            boxSizing: "border-box",
                            marginRight: (0, g.ju)(24)
                        }
                    },
                    children: [(0, E.jsx)(f.A, {
                        sx: {
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(40),
                            lineHeight: 1.25,
                            fontWeight: 600,
                            color: "#040B0F",
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: t
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(16),
                            lineHeight: 1.5,
                            fontWeight: 400,
                            color: "#2A373D",
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: i
                    })]
                })
            }

            function se({
                onChange: t,
                tabIndex: i,
                tabs: a
            }) {
                (0, n.A)();
                const r = (0, s.A)("(max-width: 700px)"),
                    l = (0, b.useRef)(null);
                return (0, E.jsx)(W.A, {
                    sx: {
                        "@media (max-width: 767px)": {
                            padding: `0 ${(0,g.ju)(24)} 0 0`,
                            boxSizing: "border-box"
                        },
                        marginBottom: (0, g.ju)(24),
                        marginTop: (0, g.ju)(38)
                    },
                    children: (0, E.jsxs)(W.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderBottom: "1px solid #DADEE0",
                            position: "relative"
                        },
                        children: [r && i > 0 && (0, E.jsx)(c.A, {
                            onClick: () => {
                                const r = 0 === i ? a.length - 1 : i - 1;
                                t({}, r)
                            },
                            component: "img",
                            sx: {
                                position: "absolute",
                                left: (0, g.ju)(-8),
                                top: "50%",
                                transform: "translateY(-50%) rotate(180deg)",
                                width: (0, g.ju)(38),
                                height: (0, g.ju)(44),
                                cursor: "pointer",
                                zIndex: 1
                            },
                            image: "images/right-arrow.svg"
                        }), (0, E.jsx)(W.A, {
                            ref: l,
                            sx: {
                                flex: 1,
                                overflow: "hidden",
                                display: "flex",
                                alignItems: "center",
                                "@media (max-width: 767px)": {
                                    overflowX: "auto",
                                    overflowY: "hidden",
                                    scrollbarWidth: "none",
                                    "&::-webkit-scrollbar": {
                                        display: "none"
                                    }
                                }
                            },
                            children: (0, E.jsx)(T.A, {
                                "aria-label": "footer-page-tabs",
                                "data-test-id": "footer-page-tabs",
                                onChange: (i, a) => {
                                    t(i, a)
                                },
                                sx: {
                                    minHeight: "unset",
                                    flex: 1,
                                    "& .MuiTab-root": {
                                        textTransform: "none",
                                        padding: `${(0,g.ju)(8)} ${(0,g.ju)(12)}`,
                                        paddingLeft: 0 === i ? 0 : (0, g.ju)(12),
                                        minHeight: "unset",
                                        marginRight: (0, g.ju)(16),
                                        maxWidth: "1000px",
                                        transition: "none",
                                        "@media (max-width: 767px)": {
                                            minWidth: "auto",
                                            flex: "none",
                                            whiteSpace: "nowrap"
                                        }
                                    },
                                    "& .MuiTabs-indicator": {
                                        display: "block",
                                        backgroundColor: "#B3FF38",
                                        height: "3px",
                                        borderRadius: "1.5px 1.5px 0 0",
                                        transition: "none"
                                    },
                                    "& .Mui-selected.MuiTab-root": {
                                        backgroundColor: "transparent"
                                    },
                                    transition: "none",
                                    "@media (max-width: 767px)": {
                                        width: "max-content",
                                        "& .MuiTabs-flexContainer": {
                                            justifyContent: "flex-start"
                                        }
                                    }
                                },
                                textColor: "inherit",
                                value: i,
                                variant: "standard",
                                children: a.map(((t, a) => (0, E.jsx)(v.A, {
                                    label: (0, E.jsx)(f.A, {
                                        sx: {
                                            color: i === a ? "#040B0F" : "#7C8C94",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(24),
                                            lineHeight: 1,
                                            fontWeight: i === a ? 500 : 400
                                        },
                                        children: t.title
                                    })
                                }, `${t.pageType}_${a}`)))
                            })
                        }), r && i < a.length - 1 && (0, E.jsx)(c.A, {
                            onClick: () => {
                                const r = (i + 1) % a.length;
                                t({}, r)
                            },
                            component: "img",
                            sx: {
                                position: "absolute",
                                right: (0, g.ju)(-8),
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: (0, g.ju)(38),
                                height: (0, g.ju)(44),
                                cursor: "pointer",
                                zIndex: 1
                            },
                            image: "images/right-arrow.svg"
                        })]
                    })
                })
            }

            function le({
                title: t,
                description: i
            }) {
                return (0, E.jsx)(W.A, {
                    sx: {
                        marginBottom: (0, g.ju)(11),
                        "@media (max-width: 767px)": {
                            overflowWrap: "break-word",
                            wordBreak: "break-word"
                        }
                    },
                    children: (0, E.jsxs)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(14),
                            fontStyle: "normal",
                            lineHeight: 1.5,
                            "@media (max-width: 767px)": {
                                marginRight: (0, g.ju)(24),
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: [(0, E.jsxs)(W.A, {
                            component: "span",
                            sx: {
                                fontWeight: 600
                            },
                            children: [t, ":", " "]
                        }), (0, E.jsx)(W.A, {
                            component: "span",
                            sx: {
                                fontWeight: 400
                            },
                            children: i
                        })]
                    })
                })
            }

            function oe({
                items: t,
                title: i
            }) {
                const {
                    t: a
                } = (0, h.Bd)();
                return (0, E.jsxs)(W.A, {
                    sx: {
                        mt: (0, g.ju)(50),
                        "@media (max-width: 767px)": {
                            boxSizing: "border-box"
                        }
                    },
                    children: [(0, E.jsx)(f.A, {
                        sx: {
                            color: "#040B0F",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: "24px",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "24px",
                            marginBottom: (0, g.ju)(16),
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word",
                                marginRight: (0, g.ju)(24)
                            }
                        },
                        children: i || "Glossary"
                    }), (0, E.jsx)(W.A, {
                        sx: {
                            "@media (max-width: 767px)": {
                                overflowWrap: "break-word",
                                wordBreak: "break-word"
                            }
                        },
                        children: t.map(((t, i) => (0, E.jsx)(le, {
                            title: t.title,
                            description: t.description
                        }, i)))
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(14),
                            fontWeight: 400,
                            lineHeight: 1.85,
                            mt: (0, g.ju)(23),
                            marginBottom: (0, g.ju)(50),
                            "@media (max-width: 767px)": {
                                marginRight: (0, g.ju)(24),
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        dangerouslySetInnerHTML: {
                            __html: S.NN.sanitizeHtml(a("v4.coin.fund.warning.USDCTRC.retail"))
                        }
                    })]
                })
            }

            function de({
                description: t,
                icon: i,
                sx: a = {},
                typographySx: r = {}
            }) {
                return (0, E.jsxs)(W.A, {
                    sx: Object.assign({
                        display: "flex",
                        boxSizing: "border-box",
                        padding: `${(0,g.ju)(13)} ${(0,g.ju)(17)} ${(0,g.ju)(13)} ${(0,g.ju)(12)}`,
                        flexShrink: 0,
                        borderRadius: (0, g.ju)(8),
                        background: "rgba(255, 170, 0, 0.06)",
                        minHeight: (0, g.ju)(64),
                        "@media (max-width: 767px)": {
                            margin: `0 ${(0,g.ju)(24)} 0 0`,
                            padding: `${(0,g.ju)(12)} ${(0,g.ju)(8)}`,
                            boxSizing: "border-box"
                        }
                    }, a),
                    children: [i && (0, E.jsx)(c.A, {
                        component: "img",
                        sx: {
                            width: (0, g.ju)(20),
                            maxHeight: (0, g.ju)(20),
                            marginRight: (0, g.ju)(8),
                            marginTop: (0, g.ju)(1),
                            "@media (max-width: 767px)": {
                                width: (0, g.ju)(16),
                                maxHeight: (0, g.ju)(16),
                                marginRight: (0, g.ju)(6),
                                flexShrink: 0,
                                marginTop: (0, g.ju)(4)
                            }
                        },
                        image: i
                    }), (0, E.jsx)(f.A, {
                        sx: Object.assign({
                            color: "#000",
                            fontFamily: "Inter, PingFang SC !important",
                            fontWeight: 400,
                            lineHeight: 1.66,
                            "@media (max-width: 767px)": {
                                wordWrap: "break-word",
                                overflowWrap: "break-word",
                                flex: 1,
                                wordBreak: "break-word"
                            }
                        }, r),
                        children: t
                    })]
                })
            }
            const ce = (t, i) => {
                    var a;
                    const r = (null == (a = t.match(/\(([^)]+)\)/)) ? void 0 : a[1]) || t;
                    return {
                        USD: "/images/USD.svg",
                        HKD: "/images/HKD.svg",
                        CNH: "/images/CNY.svg",
                        GBP: "/images/GBP.svg",
                        EUR: "/images/EUR.svg",
                        BTC: "/images/currencies/crypto/v3/BTC.svg",
                        ETH: "/images/currencies/crypto/v3/ETH.svg",
                        USDC: "/images/currencies/crypto/v3/USDC.svg",
                        USDT: "/images/currencies/crypto/v3/USDT.svg",
                        USDTTRC: "/images/currencies/crypto/v3/USDT.svg",
                        "TRC-20": "/images/currencies/crypto/v3/TRC-20.svg",
                        "ERC-20": "/images/currencies/crypto/v3/ERC-20.svg"
                    } [r] || (i === ie.ay.FIAT ? `/images/currencies/fiat/mobile/${r}.svg` : `/images/currencies/crypto/mobile/${r}.svg`)
                },
                ge = ({
                    rows: t = 5
                }) => (0, E.jsxs)(B.A, {
                    sx: {
                        minWidth: {
                            xs: "800px",
                            md: "auto"
                        },
                        "& .MuiTableHead-root": {
                            backgroundColor: "#142133"
                        },
                        "& .MuiTableHead-root .MuiTableCell-root": {
                            color: "#FFF",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(16),
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "24px",
                            border: "1px solid #E6E9EB",
                            height: (0, g.ju)(60),
                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                            boxSizing: "border-box"
                        },
                        "& .MuiTableBody-root .MuiTableCell-root": {
                            border: "1px solid #E6E9EB",
                            height: (0, g.ju)(70),
                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                            boxSizing: "border-box"
                        }
                    },
                    children: [(0, E.jsx)(P.A, {
                        children: (0, E.jsxs)(L.A, {
                            children: [(0, E.jsx)(N.A, {
                                sx: {
                                    width: "20%"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 24
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    width: "30%"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "70%",
                                    height: 24
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    width: "25%"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "50%",
                                    height: 24
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    width: "25%"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "65%",
                                    height: 24
                                })
                            })]
                        })
                    }), (0, E.jsx)(O.A, {
                        children: Array.from({
                            length: t
                        }).map(((t, i) => (0, E.jsxs)(L.A, {
                            children: [(0, E.jsx)(N.A, {
                                children: (0, E.jsxs)(W.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0, E.jsx)(ee.A, {
                                        variant: "circular",
                                        width: 24,
                                        height: 24,
                                        sx: {
                                            marginRight: (0, g.ju)(8)
                                        }
                                    }), (0, E.jsx)(ee.A, {
                                        variant: "text",
                                        width: "60%",
                                        height: 20
                                    })]
                                })
                            }), (0, E.jsx)(N.A, {
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 20
                                })
                            }), (0, E.jsx)(N.A, {
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "40%",
                                    height: 20
                                })
                            }), (0, E.jsx)(N.A, {
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "70%",
                                    height: 20
                                })
                            })]
                        }, i)))
                    })]
                }),
                xe = () => (0, E.jsxs)(B.A, {
                    sx: {
                        minWidth: {
                            xs: "600px",
                            md: "auto"
                        },
                        "& .MuiTableCell-root": {
                            borderLeft: "1px solid #E6E9EB"
                        },
                        "& .MuiTableHead-root": {
                            backgroundColor: "#142133"
                        },
                        "& .MuiTableHead-root .MuiTableCell-root": {
                            color: "#FFF",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: "16px",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "24px",
                            height: (0, g.ju)(60),
                            boxSizing: "border-box"
                        },
                        "& .MuiTableBody-root .MuiTableCell-root": {
                            color: "#040B0F",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: "16px",
                            fontStyle: "normal",
                            fontWeight: 500,
                            lineHeight: "24px",
                            height: (0, g.ju)(80),
                            boxSizing: "border-box"
                        }
                    },
                    children: [(0, E.jsx)(P.A, {
                        children: (0, E.jsxs)(L.A, {
                            children: [(0, E.jsx)(N.A, {
                                sx: {
                                    width: "18.8%",
                                    height: (0, g.ju)(60),
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "70%",
                                    height: 24
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    width: "40.6%",
                                    height: (0, g.ju)(60),
                                    borderLeft: "1px solid #E6E9EB",
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 24
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    width: "40.6%",
                                    height: (0, g.ju)(60),
                                    borderLeft: "1px solid #E6E9EB",
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 24
                                })
                            })]
                        })
                    }), (0, E.jsx)(O.A, {
                        children: Array.from({
                            length: 3
                        }).map(((t, i) => (0, E.jsxs)(L.A, {
                            children: [(0, E.jsx)(N.A, {
                                sx: {
                                    height: (0, g.ju)(80),
                                    border: "1px solid #E6E9EB",
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "80%",
                                    height: 20
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    height: (0, g.ju)(80),
                                    border: "1px solid #E6E9EB",
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 20
                                })
                            }), (0, E.jsx)(N.A, {
                                sx: {
                                    height: (0, g.ju)(80),
                                    border: "1px solid #E6E9EB",
                                    boxSizing: "border-box"
                                },
                                children: (0, E.jsx)(ee.A, {
                                    variant: "text",
                                    width: "60%",
                                    height: 20
                                })
                            })]
                        }, i)))
                    })]
                });

            function he({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), {
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, h.Bd)(), {
                    t: r
                } = (0, h.Bd)(), [n, s] = (0, b.useState)(null), [l, o] = (0, b.useState)(!1), {
                    retailDepositData: d,
                    depositData: y,
                    retailWithdrawalData: j,
                    withdrawalData: C,
                    isLoading: A
                } = function({
                    isRetail: t
                }) {
                    const {
                        t: i,
                        i18n: a
                    } = (0, h.Bd)(), r = (0, p.GV)(z.$u), n = (0, p.GV)(Q.j$), [s, l] = (0, b.useState)(null), [o, d] = (0, b.useState)(!1);
                    (0, b.useEffect)((() => {
                        (async () => {
                            d(!0);
                            try {
                                var i;
                                const a = await re.y.getAllFees(t);
                                null != a && null != (i = a.data) && i[0] && l(a.data[0])
                            } catch (a) {
                                console.error("Failed to fetch fees data:", a)
                            } finally {
                                d(!1)
                            }
                        })()
                    }), [t]);
                    const c = (t, a, r) => t > 0 && a > 0 ? `${r} ${t} + ${g.DW.percent(100*a,0)}` : t > 0 && !a ? `${r} ${t}` : !t && a > 0 ? g.DW.percent(100 * a, 0) : i("fees.charge.free_osl"),
                        x = t => {
                            if ("SOL" === t) {
                                console.error("SOL translation failed, using fallback");
                                const t = a.language;
                                let i = "Solana";
                                return ("zh_CN" === t || "zh_HK" === t) && (i = "\u7d22\u62c9\u7eb3"), i + " (SOL)"
                            }
                            return i("fees.currency." + t) + " (" + t + ")"
                        },
                        u = t => i(`fees.fundingType.${t}`),
                        y = t => {
                            const i = t.toString();
                            return i.includes(".") ? i.replace(/\.?0+$/, "") : i
                        },
                        m = (t, i) => null != t && t.min ? `${i} ${y(t.min)}` : `${i} 0`,
                        j = (t, i) => null != t && t.min ? `${i} ${y(t.min)}` : `${i} 0`;
                    return {
                        depositData: (0, b.useMemo)((() => {
                            if (!s) return [];
                            const t = [];
                            return Object.entries(s.fiatDeposit).forEach((([i, a]) => {
                                var r;
                                const {
                                    engineSettings: s
                                } = (null == n || null == (r = n.currencies) ? void 0 : r[i]) || {};
                                s && s.displayEnabled && (s.depositsEnabled || s.withdrawalsEnabled) && Object.entries(a).forEach((([a, r], s) => {
                                    var l, o;
                                    t.push({
                                        coinName: i,
                                        currency: 0 === s ? x(i) : "",
                                        depositMethod: u(a),
                                        fee: c(r.feeAbs, r.feePer, i),
                                        minDeposit: m(r, i),
                                        type: null != (l = null == n || null == (o = n.currencies) || null == (o = o[i]) ? void 0 : o.type) ? l : ie.ay.FIAT
                                    })
                                }))
                            })), Object.keys(s.coinDeposit).length > 0 && Object.keys(s.coinDeposit).some((t => {
                                var i;
                                const {
                                    engineSettings: a
                                } = (null == n || null == (i = n.currencies) ? void 0 : i[t]) || {};
                                return a && a.displayEnabled && (a.depositsEnabled || a.withdrawalsEnabled)
                            })) && t.push({
                                coinName: "All Virtual Assets",
                                currency: i("fees.currency.allCrypto"),
                                depositMethod: i("fees.currency.walletDeposit"),
                                fee: i("fees.charge.free_osl"),
                                minDeposit: i("fees.label.notApplicable")
                            }), t
                        }), [s, r, i, t, n]),
                        retailDepositData: (0, b.useMemo)((() => {
                            if (!s) return [];
                            const t = [];
                            return Object.entries(s.fiatDeposit).forEach((([i, a]) => {
                                if ("CNH" !== i) {
                                    var r;
                                    const {
                                        engineSettings: s
                                    } = (null == n || null == (r = n.currencies) ? void 0 : r[i]) || {};
                                    s && s.displayEnabled && (s.depositsEnabled || s.withdrawalsEnabled) && Object.entries(a).forEach((([a, r], s) => {
                                        var l, o;
                                        t.push({
                                            coinName: i,
                                            currency: 0 === s ? x(i) : "",
                                            depositMethod: u(a),
                                            fee: c(r.feeAbs, r.feePer, i),
                                            minDeposit: m(r, i),
                                            type: null != (l = null == n || null == (o = n.currencies) || null == (o = o[i]) ? void 0 : o.type) ? l : ie.ay.FIAT
                                        })
                                    }))
                                }
                            })), Object.keys(s.coinDeposit).length > 0 && Object.keys(s.coinDeposit).some((t => {
                                var i;
                                const {
                                    engineSettings: a
                                } = (null == n || null == (i = n.currencies) ? void 0 : i[t]) || {};
                                return a && a.displayEnabled && (a.depositsEnabled || a.withdrawalsEnabled)
                            })) && t.push({
                                coinName: "All Virtual Assets",
                                currency: i("fees.currency.allCrypto"),
                                depositMethod: i("fees.currency.walletDeposit"),
                                fee: i("fees.charge.free_osl"),
                                minDeposit: i("fees.label.notApplicable")
                            }), t
                        }), [s, r, i, t, n]),
                        withdrawalData: (0, b.useMemo)((() => {
                            if (!s) return [];
                            const t = [];
                            return Object.entries(s.fiatWithdrawal).forEach((([i, a]) => {
                                var r;
                                const {
                                    engineSettings: s
                                } = (null == n || null == (r = n.currencies) ? void 0 : r[i]) || {};
                                s && s.displayEnabled && (s.depositsEnabled || s.withdrawalsEnabled) && Object.entries(a).forEach((([a, r], s) => {
                                    var l, o;
                                    t.push({
                                        coinName: i,
                                        currency: 0 === s ? x(i) : "",
                                        withdrawalMethod: u(a),
                                        fee: c(r.feeAbs, r.feePer, i),
                                        minWithdrawal: j(r, i),
                                        type: null != (l = null == n || null == (o = n.currencies) || null == (o = o[i]) ? void 0 : o.type) ? l : ie.ay.FIAT
                                    })
                                }))
                            })), Object.entries(s.coinWithdrawal).forEach((([a, r]) => {
                                var s;
                                const l = r.CRYPTOCOIN,
                                    {
                                        engineSettings: o
                                    } = (null == n || null == (s = n.currencies) ? void 0 : s[a]) || {};
                                if (o && o.displayEnabled && (o.depositsEnabled || o.withdrawalsEnabled) && l) {
                                    var d, g, h;
                                    const r = (null != (d = l.networkFee) ? d : 0) + l.feeAbs;
                                    t.push({
                                        coinName: a,
                                        currency: x(a),
                                        withdrawalMethod: i("fees.currency.walletWithdrawal"),
                                        fee: c(r, l.feePer, a),
                                        minWithdrawal: j(l, a),
                                        type: null != (g = null == n || null == (h = n.currencies) || null == (h = h[a]) ? void 0 : h.type) ? g : ie.ay.CRYPTO
                                    })
                                }
                            })), t
                        }), [s, r, i, t, n]),
                        retailWithdrawalData: (0, b.useMemo)((() => {
                            if (!s) return [];
                            const t = [];
                            return Object.entries(s.fiatWithdrawal).forEach((([i, a]) => {
                                "CNH" !== i && Object.entries(a).forEach((([a, r], s) => {
                                    var l, o;
                                    t.push({
                                        coinName: i,
                                        currency: 0 === s ? x(i) : "",
                                        withdrawalMethod: u(a),
                                        fee: c(r.feeAbs, r.feePer, i),
                                        minWithdrawal: j(r, i),
                                        type: null != (l = null == n || null == (o = n.currencies) || null == (o = o[i]) ? void 0 : o.type) ? l : ie.ay.FIAT
                                    })
                                }))
                            })), ["BTC", "ETH", "SOL"].forEach((a => {
                                const r = s.coinWithdrawal[a];
                                if (r && r.CRYPTOCOIN) {
                                    var l, o, d;
                                    const s = r.CRYPTOCOIN,
                                        g = (null != (l = s.networkFee) ? l : 0) + s.feeAbs;
                                    t.push({
                                        coinName: a,
                                        currency: x(a),
                                        withdrawalMethod: i("fees.fundingType.Blockchain"),
                                        fee: c(g, s.feePer, a),
                                        minWithdrawal: j(s, a),
                                        type: null != (o = null == n || null == (d = n.currencies) || null == (d = d[a]) ? void 0 : d.type) ? o : ie.ay.CRYPTO
                                    })
                                }
                            })), t
                        }), [s, r, i, t, n]),
                        isLoading: o
                    }
                }({
                    isRetail: t === x.hI.V3_RETAIL_INVESTORS
                });
                (0, b.useEffect)((() => {
                    (async () => {
                        o(!0);
                        try {
                            const t = await S.BM.getFee();
                            t && s(t)
                        } catch (t) {
                            console.error("Failed to fetch fee data:", t)
                        } finally {
                            o(!1)
                        }
                    })()
                }), []);
                const T = [{
                        title: r("v4.tradingPairs.glossary.exchangeTrade.title"),
                        description: r("v4.tradingPairs.glossary.exchangeTrade.description")
                    }, {
                        title: r("v4.tradingPairs.glossary.maker.title"),
                        description: r("v4.tradingPairs.glossary.maker.description")
                    }, {
                        title: r("v4.tradingPairs.glossary.taker.title"),
                        description: r("v4.tradingPairs.glossary.taker.description")
                    }, {
                        title: r("v4.tradingPairs.glossary.oTCTrade.title"),
                        description: r("v4.tradingPairs.glossary.oTCTrade.description")
                    }, {
                        title: r("v4.tradingPairs.glossary.quickTrade.title"),
                        description: r("v4.tradingPairs.glossary.quickTrade.description")
                    }],
                    v = () => {
                        var t, i;
                        return (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                height: "auto",
                                marginTop: (0, g.ju)(20)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.retail")
                            }), l ? (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    marginTop: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsx)(xe, {})
                            }) : (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    marginTop: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsxs)(B.A, {
                                    sx: {
                                        minWidth: {
                                            xs: "600px",
                                            md: "auto"
                                        },
                                        "& .MuiTableCell-root": {
                                            borderLeft: "1px solid #E6E9EB"
                                        },
                                        "& .MuiTableHead-root": {
                                            backgroundColor: "#142133"
                                        },
                                        "& .MuiTableHead-root .MuiTableCell-root": {
                                            color: "#FFF",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: "16px",
                                            fontStyle: "normal",
                                            fontWeight: 600,
                                            lineHeight: "24px",
                                            height: (0, g.ju)(60),
                                            boxSizing: "border-box"
                                        },
                                        "& .MuiTableBody-root .MuiTableCell-root": {
                                            color: "#040B0F",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: "16px",
                                            fontStyle: "normal",
                                            fontWeight: 500,
                                            lineHeight: "24px",
                                            height: (0, g.ju)(80),
                                            boxSizing: "border-box"
                                        }
                                    },
                                    children: [(0, E.jsx)(P.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "18.8%",
                                                    height: (0, g.ju)(60),
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.tradeMethods")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "40.6%",
                                                    height: (0, g.ju)(60),
                                                    borderLeft: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.Maker")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "40.6%",
                                                    height: (0, g.ju)(60),
                                                    borderLeft: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.Taker")
                                            })]
                                        })
                                    }), (0, E.jsxs)(O.A, {
                                        children: [(0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.quickTrade")
                                            }), (0, E.jsx)(N.A, {
                                                colSpan: 2,
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.TakerAndTakerDesc")
                                            })]
                                        }), (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.exchangeTrade")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: l ? "--" : (null == n || null == (t = n.data) ? void 0 : t.retailMakerFees) || "0.00%"
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: l ? "--" : (null == n || null == (i = n.data) ? void 0 : i.retailTakerFees) || "0.05%"
                                            })]
                                        })]
                                    })]
                                })
                            })]
                        })
                    },
                    w = () => {
                        var t, i;
                        return (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                height: "auto",
                                marginTop: (0, g.ju)(60)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.professional_investors_and_institutions")
                            }), l ? (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    marginTop: (0, g.ju)(30)
                                },
                                children: (0, E.jsx)(xe, {})
                            }) : (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    marginTop: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                children: (0, E.jsxs)(B.A, {
                                    sx: {
                                        minWidth: {
                                            xs: "600px",
                                            md: "auto"
                                        },
                                        "& .MuiTableCell-root": {
                                            borderLeft: "1px solid #E6E9EB"
                                        },
                                        "& .MuiTableHead-root": {
                                            backgroundColor: "#142133"
                                        },
                                        "& .MuiTableHead-root .MuiTableCell-root": {
                                            color: "#FFF",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: "16px",
                                            fontStyle: "normal",
                                            fontWeight: 600,
                                            lineHeight: "24px",
                                            height: (0, g.ju)(60),
                                            boxSizing: "border-box"
                                        },
                                        "& .MuiTableBody-root .MuiTableCell-root": {
                                            color: "#040B0F",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: "16px",
                                            fontStyle: "normal",
                                            fontWeight: 500,
                                            lineHeight: "24px",
                                            height: (0, g.ju)(80),
                                            boxSizing: "border-box"
                                        }
                                    },
                                    children: [(0, E.jsx)(P.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "18.8%",
                                                    height: (0, g.ju)(60),
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.tradeMethods")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "40.6%",
                                                    height: (0, g.ju)(60),
                                                    borderLeft: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.Maker")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "40.6%",
                                                    height: (0, g.ju)(60),
                                                    borderLeft: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.Taker")
                                            })]
                                        })
                                    }), (0, E.jsxs)(O.A, {
                                        children: [(0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.quickTrade")
                                            }), (0, E.jsx)(N.A, {
                                                colSpan: 2,
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.TakerAndTakerDesc")
                                            })]
                                        }), (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.exchangeTrade")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: l ? "--" : (null == n || null == (t = n.data) ? void 0 : t.tradingMakerFees) || "0.00%"
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: l ? "--" : (null == n || null == (i = n.data) ? void 0 : i.tradingTakerFees) || "0.05%"
                                            })]
                                        }), (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.otcTrade")
                                            }), (0, E.jsx)(N.A, {
                                                colSpan: 2,
                                                sx: {
                                                    height: (0, g.ju)(80),
                                                    border: "1px solid #E6E9EB",
                                                    boxSizing: "border-box"
                                                },
                                                children: r("v4.fees.table.retail.otcDesc")
                                            })]
                                        })]
                                    })]
                                })
                            })]
                        })
                    },
                    _ = ({
                        data: t
                    }) => A ? (0, E.jsx)(ge, {
                        rows: 6
                    }) : (0, E.jsxs)(B.A, {
                        sx: {
                            minWidth: {
                                xs: "800px",
                                md: "auto"
                            },
                            "& .MuiTableHead-root": {
                                backgroundColor: "#142133"
                            },
                            "& .MuiTableHead-root .MuiTableCell-root": {
                                color: "#FFF",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: (0, g.ju)(16),
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "24px",
                                border: "1px solid #E6E9EB",
                                height: (0, g.ju)(60),
                                padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                boxSizing: "border-box"
                            },
                            "& .MuiTableBody-root .MuiTableCell-root": {
                                color: "#040B0F",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: (0, g.ju)(16),
                                fontStyle: "normal",
                                fontWeight: 500,
                                lineHeight: "24px",
                                border: "1px solid #E6E9EB",
                                height: (0, g.ju)(70),
                                padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                boxSizing: "border-box"
                            }
                        },
                        children: [(0, E.jsx)(P.A, {
                            children: (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%"
                                    },
                                    children: r("fees.label.currency")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "30%"
                                    },
                                    children: r("fees.label.depositvia")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "25%"
                                    },
                                    children: r("fees.label.fee")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "25%"
                                    },
                                    children: r("fees.label.mindepo")
                                })]
                            })
                        }), (0, E.jsx)(O.A, {
                            children: t.map(((i, a) => {
                                const n = null != i.currency && "" !== String(i.currency).trim(),
                                    s = a > 0 && t[a - 1].coinName === i.coinName && !n;
                                let l = 1;
                                if (n && !s)
                                    for (let r = a + 1; r < t.length && (t[r].coinName === i.coinName && (null == t[r].currency || "" === String(t[r].currency).trim())); r++) l++;
                                const o = i.isRetailWithdrawalCrypto;
                                return (0, E.jsxs)(L.A, {
                                    children: [s ? null : (0, E.jsx)(N.A, {
                                        rowSpan: n && l > 1 ? l : o ? 1 : void 0,
                                        children: (0, E.jsxs)(W.A, {
                                            sx: {
                                                display: "flex",
                                                alignItems: "center"
                                            },
                                            children: ["All Virtual Assets" === i.coinName ? (0, E.jsx)(E.Fragment, {}) : (0, E.jsx)(c.A, {
                                                component: "img",
                                                src: ce(i.currency || `US Dollar (${i.coinName})`, i.type),
                                                alt: i.currency || i.coinName,
                                                sx: {
                                                    width: (0, g.ju)(24),
                                                    height: (0, g.ju)(24),
                                                    marginRight: (0, g.ju)(8)
                                                }
                                            }), (0, E.jsx)(f.A, {
                                                sx: {
                                                    color: "#040B0F",
                                                    fontFamily: "Inter, PingFang SC !important",
                                                    fontSize: (0, g.ju)(16),
                                                    fontWeight: 500,
                                                    lineHeight: "1.5"
                                                },
                                                children: i.currency || ("All Virtual Assets" !== i.coinName ? `US Dollar (${i.coinName})` : "")
                                            })]
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: i.depositMethod && (0, E.jsx)(W.A, {
                                            sx: {
                                                display: "inline-block",
                                                padding: `${(0,g.ju)(4)} ${(0,g.ju)(6)}`,
                                                borderRadius: (0, g.ju)(2),
                                                maxWidth: "100%",
                                                wordBreak: "break-word"
                                            },
                                            children: (0, E.jsx)(f.A, {
                                                sx: {
                                                    color: "#040B0F",
                                                    fontFamily: "Inter, PingFang SC !important",
                                                    fontSize: (0, g.ju)(16),
                                                    fontWeight: 500,
                                                    lineHeight: "1.5",
                                                    wordBreak: "break-word",
                                                    overflowWrap: "break-word"
                                                },
                                                children: i.depositMethod === r("fees.fundingType.BANK_WIRE") ? r("fees.fundingType.BANK_WIRE_NEW") : i.depositMethod
                                            })
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: (0, E.jsx)(W.A, {
                                            sx: {
                                                display: "flex",
                                                height: "23px",
                                                width: "max-content",
                                                padding: "1.5px 7px",
                                                justifyContent: i.fee === r("fees.charge.free_osl") ? "center" : "flex-start",
                                                alignItems: "center",
                                                backgroundColor: i.fee === r("fees.charge.free_osl") ? "#B3FF38" : "",
                                                borderRadius: "3px",
                                                color: i.fee === r("fees.charge.free_osl") ? "#040B0F" : "var(--Text-Primary_Text, #040B0F)",
                                                fontFamily: i.fee === r("fees.charge.free_osl") ? "Inter !important" : "Inter, PingFang SC !important",
                                                fontSize: i.fee === r("fees.charge.free_osl") ? (0, g.ju)(14) : "16px",
                                                fontStyle: "normal",
                                                fontWeight: i.fee === r("fees.charge.free_osl") ? 600 : 500,
                                                lineHeight: i.fee === r("fees.charge.free_osl") ? "140%" : "24px"
                                            },
                                            children: i.fee
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: i.minDeposit
                                    })]
                                }, `deposit-${a}`)
                            }))
                        })]
                    }),
                    D = ({
                        data: t
                    }) => A ? (0, E.jsx)(ge, {
                        rows: 6
                    }) : (0, E.jsxs)(B.A, {
                        sx: {
                            minWidth: {
                                xs: "800px",
                                md: "auto"
                            },
                            "& .MuiTableHead-root": {
                                backgroundColor: "#142133"
                            },
                            "& .MuiTableHead-root .MuiTableCell-root": {
                                color: "#FFF",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: (0, g.ju)(16),
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "24px",
                                border: "1px solid #E6E9EB",
                                height: (0, g.ju)(60),
                                padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                boxSizing: "border-box"
                            },
                            "& .MuiTableBody-root .MuiTableCell-root": {
                                color: "#040B0F",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: (0, g.ju)(16),
                                fontStyle: "normal",
                                fontWeight: 500,
                                lineHeight: "24px",
                                border: "1px solid #E6E9EB",
                                height: (0, g.ju)(70),
                                padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                boxSizing: "border-box"
                            }
                        },
                        children: [(0, E.jsx)(P.A, {
                            children: (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        width: "20%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    },
                                    children: r("fees.label.currency")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "30%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    },
                                    children: r("fees.label.withdrawvia")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "25%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    },
                                    children: r("fees.label.fee")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "25%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    },
                                    children: r("fees.label.minwithdraw")
                                })]
                            })
                        }), (0, E.jsx)(O.A, {
                            children: t.map(((i, a) => {
                                const n = null != i.currency && "" !== String(i.currency).trim(),
                                    s = a > 0 && t[a - 1].coinName === i.coinName && !n;
                                let l = 1;
                                if (n && !s)
                                    for (let r = a + 1; r < t.length && (t[r].coinName === i.coinName && (null == t[r].currency || "" === String(t[r].currency).trim())); r++) l++;
                                return (0, E.jsxs)(L.A, {
                                    children: [s ? null : (0, E.jsx)(N.A, {
                                        rowSpan: n && l > 1 ? l : void 0,
                                        children: (0, E.jsxs)(W.A, {
                                            sx: {
                                                display: "flex",
                                                alignItems: "center"
                                            },
                                            children: ["All Virtual Assets" === i.coinName ? (0, E.jsx)(E.Fragment, {}) : (0, E.jsx)(c.A, {
                                                component: "img",
                                                src: ce(i.currency || `US Dollar (${i.coinName})`, i.type),
                                                alt: i.currency || i.coinName,
                                                sx: {
                                                    width: (0, g.ju)(24),
                                                    height: (0, g.ju)(24),
                                                    marginRight: (0, g.ju)(8)
                                                }
                                            }), (0, E.jsx)(f.A, {
                                                sx: {
                                                    color: "#040B0F",
                                                    fontFamily: "Inter, PingFang SC !important",
                                                    fontSize: (0, g.ju)(16),
                                                    fontWeight: 500,
                                                    lineHeight: "1.5"
                                                },
                                                children: i.currency || ("All Virtual Assets" !== i.coinName ? `US Dollar (${i.coinName})` : "")
                                            })]
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: i.withdrawalMethod && (0, E.jsx)(W.A, {
                                            sx: {
                                                display: "inline-block",
                                                padding: `${(0,g.ju)(4)} ${(0,g.ju)(6)}`,
                                                borderRadius: (0, g.ju)(2),
                                                maxWidth: "100%",
                                                wordBreak: "break-word"
                                            },
                                            children: (0, E.jsx)(f.A, {
                                                sx: {
                                                    color: "#040B0F",
                                                    fontFamily: "Inter, PingFang SC !important",
                                                    fontSize: (0, g.ju)(16),
                                                    fontWeight: 500,
                                                    lineHeight: "1.5",
                                                    wordBreak: "break-word",
                                                    overflowWrap: "break-word"
                                                },
                                                children: i.withdrawalMethod === r("fees.fundingType.BANK_WIRE") ? r("fees.fundingType.BANK_WIRE_NEW") : i.withdrawalMethod
                                            })
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: (0, E.jsx)(W.A, {
                                            sx: {
                                                display: "flex",
                                                height: "23px",
                                                width: "max-content",
                                                padding: "1.5px 7px",
                                                justifyContent: i.fee === r("fees.charge.free_osl") ? "center" : "flex-start",
                                                alignItems: "center",
                                                backgroundColor: i.fee === r("fees.charge.free_osl") ? "#B3FF38" : "",
                                                borderRadius: "3px",
                                                color: i.fee === r("fees.charge.free_osl") ? "#040B0F" : "var(--Text-Primary_Text, #040B0F)",
                                                fontFamily: i.fee === r("fees.charge.free_osl") ? "Inter !important" : "Inter, PingFang SC !important",
                                                fontSize: i.fee === r("fees.charge.free_osl") ? (0, g.ju)(14) : "16px",
                                                fontStyle: "normal",
                                                fontWeight: i.fee === r("fees.charge.free_osl") ? 600 : 500,
                                                lineHeight: i.fee === r("fees.charge.free_osl") ? "140%" : "24px"
                                            },
                                            children: i.fee
                                        })
                                    }), (0, E.jsx)(N.A, {
                                        children: i.minWithdrawal
                                    })]
                                }, `withdrawal-${a}`)
                            }))
                        })]
                    }),
                    {
                        tabs: I,
                        tabIndex: R,
                        onChangeTab: k,
                        subTab: F,
                        subTabs: H,
                        subTabIndex: M,
                        onChangeSubTab: U
                    } = function({
                        pageType: t
                    }) {
                        const {
                            t: i
                        } = (0, h.Bd)(), a = (0, u.Zp)(), {
                            parsedConfig: r
                        } = (0, K.Qp)(), [n, s] = (0, b.useState)(ae.TRADING), l = (0, b.useMemo)((() => [{
                            pageType: x.hI.V3_RETAIL_FEES,
                            path: m.pS.V3_PAGES_RETAIL_FEES,
                            title: i("fees.tab.retail"),
                            visible: !0
                        }, {
                            pageType: x.hI.V3_PI_FEES,
                            path: m.pS.V3_PAGES_PI_FEES,
                            title: i("fees.tab.professional_investors_and_institutions"),
                            visible: !0
                        }].filter((t => t.visible))), [i]), o = l.findIndex((i => i.pageType === t)), d = (0, b.useCallback)(((t, i) => {
                            a(m.GJ[l[i].path].path)
                        }), [a, l]), c = (0, b.useMemo)((() => [{
                            pageType: ae.TRADING,
                            title: i("v4.fees.tab.trading"),
                            visible: !0
                        }, {
                            pageType: ae.DEPOSIT,
                            title: i("v4.fees.tab.deposit"),
                            visible: !0
                        }, {
                            pageType: ae.Withdrawals,
                            title: i("v4.fees.tab.withdrawals"),
                            visible: !0
                        }, {
                            pageType: ae.MISCELLANEOUS,
                            title: i("v4.fees.tab.miscellaneous"),
                            visible: !0
                        }].filter((t => t.visible))), [i, r]), g = c.findIndex((t => t.pageType === n)), p = (0, b.useCallback)(((t, i) => {
                            s(c[i].pageType)
                        }), [c]);
                        return {
                            tabs: l,
                            tabIndex: o,
                            onChangeTab: d,
                            subTab: n,
                            subTabs: c,
                            subTabIndex: g,
                            onChangeSubTab: p
                        }
                    }({
                        config: i,
                        language: a,
                        pageType: t
                    });
                return (0, b.useEffect)((() => {
                    t === x.hI.V3_RETAIL_FEES && (F === ae.TRADING ? (0, te.bW)(te.dA.WEB_HK_FEES_TRADING_SHOW) : F === ae.DEPOSIT ? (0, te.bW)(te.dA.WEB_HK_FEES_DEPOSITS_PAGE_SHOW) : F === ae.Withdrawals ? (0, te.bW)(te.dA.WEB_HK_FEES_WITHDRAWALS_PAGE_SHOW) : F === ae.MISCELLANEOUS && (0, te.bW)(te.dA.WEB_HK_FEES_OTHERS_SHOW))
                }), [t, F]), (0, E.jsxs)(W.A, {
                    sx: {
                        overflowX: {
                            xs: "hidden",
                            md: "visible"
                        },
                        maxWidth: "100%",
                        width: "100%",
                        position: "relative",
                        "& > *": {
                            maxWidth: "100%",
                            overflowX: "hidden"
                        },
                        "@media (max-width: 767px)": {
                            overflowX: "hidden",
                            width: "100%",
                            maxWidth: "100%",
                            "& *": {
                                maxWidth: "100%",
                                boxSizing: "border-box"
                            }
                        }
                    },
                    children: [(0, E.jsx)(ne, {
                        title: r("fees.page.title"),
                        description: r("fees.page.description")
                    }), (0, E.jsx)(se, {
                        onChange: U,
                        tabIndex: M,
                        tabs: H
                    }), F === ae.TRADING && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(v, {}), (0, E.jsx)(w, {})]
                    }), F === ae.DEPOSIT && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(de, {
                            description: r("fees.charge.free_notice2"),
                            icon: "/images/v3/Trade-Warn.svg",
                            typographySx: {
                                fontSize: (0, g.ju)(16),
                                fontWeight: 400,
                                lineHeight: 1.5,
                                color: "#2A373D",
                                fontFamily: "Inter, PingFang SC !important"
                            },
                            sx: {
                                padding: `${(0,g.ju)(8)} ${(0,g.ju)(12)}`
                            }
                        }), (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(25)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.retail")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsx)(_, {
                                    data: d
                                })
                            })]
                        }), (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(60)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.professional_investors_and_institutions")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsx)(_, {
                                    data: y
                                })
                            })]
                        })]
                    }), F === ae.Withdrawals && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(de, {
                            description: r("fees.charge.free_notice2"),
                            icon: "/images/v3/Trade-Warn.svg",
                            typographySx: {
                                fontSize: (0, g.ju)(16),
                                fontWeight: 400,
                                lineHeight: 1.5,
                                color: "#2A373D",
                                fontFamily: "Inter, PingFang SC !important"
                            },
                            sx: {
                                padding: `${(0,g.ju)(8)} ${(0,g.ju)(12)}`
                            }
                        }), (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(25)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.retail")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsx)(D, {
                                    data: j
                                })
                            })]
                        }), (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(60)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.professional_investors_and_institutions")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsx)(D, {
                                    data: C
                                })
                            })]
                        })]
                    }), F === ae.MISCELLANEOUS && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(20)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.retail")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsxs)(B.A, {
                                    sx: {
                                        minWidth: {
                                            xs: "600px",
                                            md: "auto"
                                        },
                                        "& .MuiTableHead-root": {
                                            backgroundColor: "#142133"
                                        },
                                        "& .MuiTableHead-root .MuiTableCell-root": {
                                            color: "#FFF",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(16),
                                            fontStyle: "normal",
                                            fontWeight: 600,
                                            lineHeight: "24px",
                                            border: "1px solid #E6E9EB",
                                            height: (0, g.ju)(60),
                                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                            boxSizing: "border-box"
                                        },
                                        "& .MuiTableBody-root .MuiTableCell-root": {
                                            color: "#040B0F",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(16),
                                            fontStyle: "normal",
                                            fontWeight: 500,
                                            lineHeight: "24px",
                                            border: "1px solid #E6E9EB",
                                            height: (0, g.ju)(70),
                                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                            boxSizing: "border-box"
                                        }
                                    },
                                    children: [(0, E.jsx)(P.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "50%"
                                                },
                                                children: r("method.ACCOUNT_MAINTENANCE")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "50%"
                                                },
                                                children: r("fees.page.historical.v2")
                                            })]
                                        })
                                    }), (0, E.jsx)(O.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                children: r("fees.page.content.waived")
                                            }), (0, E.jsx)(N.A, {
                                                children: r("fees.page.content.waived")
                                            })]
                                        })
                                    })]
                                })
                            })]
                        }), (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                marginTop: (0, g.ju)(60)
                            },
                            children: [(0, E.jsx)(f.A, {
                                sx: {
                                    color: "#040B0F",
                                    fontFamily: "Inter, PingFang SC !important",
                                    fontSize: (0, g.ju)(30),
                                    fontWeight: "600",
                                    marginBottom: (0, g.ju)(30),
                                    "@media (max-width: 767px)": {
                                        marginRight: (0, g.ju)(24)
                                    }
                                },
                                children: r("fees.tab.professional_investors_and_institutions")
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    overflowX: {
                                        xs: "auto",
                                        md: "visible"
                                    },
                                    width: "100%",
                                    "@media (max-width: 767px)": {
                                        paddingRight: (0, g.ju)(24)
                                    }
                                },
                                "data-table-container": "true",
                                className: "table-container",
                                children: (0, E.jsxs)(B.A, {
                                    sx: {
                                        minWidth: {
                                            xs: "600px",
                                            md: "auto"
                                        },
                                        "& .MuiTableHead-root": {
                                            backgroundColor: "#142133"
                                        },
                                        "& .MuiTableHead-root .MuiTableCell-root": {
                                            color: "#FFF",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(16),
                                            fontStyle: "normal",
                                            fontWeight: 600,
                                            lineHeight: "24px",
                                            border: "1px solid #E6E9EB",
                                            height: (0, g.ju)(60),
                                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                            boxSizing: "border-box"
                                        },
                                        "& .MuiTableBody-root .MuiTableCell-root": {
                                            color: "#040B0F",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(16),
                                            fontStyle: "normal",
                                            fontWeight: 500,
                                            lineHeight: "24px",
                                            border: "1px solid #E6E9EB",
                                            height: (0, g.ju)(70),
                                            padding: `${(0,g.ju)(18)} ${(0,g.ju)(16)}`,
                                            boxSizing: "border-box"
                                        }
                                    },
                                    children: [(0, E.jsx)(P.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "33.33%"
                                                },
                                                children: r("method.MONTHLY_STORAGE_FEE")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "33.33%"
                                                },
                                                children: r("fees.page.historical.v2")
                                            }), (0, E.jsx)(N.A, {
                                                sx: {
                                                    width: "33.33%"
                                                },
                                                children: r("fees.page.audit.v2")
                                            })]
                                        })
                                    }), (0, E.jsx)(O.A, {
                                        children: (0, E.jsxs)(L.A, {
                                            children: [(0, E.jsxs)(N.A, {
                                                children: [(0, E.jsx)("div", {
                                                    children: r("fees.page.content.waived_v2_1")
                                                }), (0, E.jsx)("div", {
                                                    children: r("fees.page.content.waived_v2_2")
                                                })]
                                            }), (0, E.jsx)(N.A, {
                                                children: r("fees.page.content.waived")
                                            }), (0, E.jsx)(N.A, {
                                                children: r("fees.page.content.waived")
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })]
                    }), (0, E.jsx)(oe, {
                        title: r("v4.tradingPairs.glossary.title"),
                        items: T
                    })]
                })
            }

            function ue({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), a = (0, b.useMemo)((() => (null == i ? void 0 : i.site.enum) === F.Ob._OSLLC_COM), [i]), {
                    i18n: {
                        resolvedLanguage: n
                    }
                } = (0, h.Bd)(), {
                    t: s
                } = (0, h.Bd)(), {
                    tabs: l,
                    tabIndex: o,
                    onChangeTab: d,
                    subTab: c,
                    subTabs: p,
                    subTabIndex: y,
                    onChangeSubTab: A
                } = function({
                    pageType: t
                }) {
                    const {
                        t: i
                    } = (0, h.Bd)(), a = (0, u.Zp)(), {
                        parsedConfig: r
                    } = (0, K.Qp)(), [n, s] = (0, b.useState)(H.TRADING), l = (0, b.useMemo)((() => [{
                        pageType: x.hI.V3_RETAIL_FEES,
                        path: m.pS.V3_PAGES_RETAIL_FEES,
                        title: i("fees.tab.retail"),
                        visible: !0
                    }, {
                        pageType: x.hI.V3_PI_FEES,
                        path: m.pS.V3_PAGES_PI_FEES,
                        title: i("fees.tab.professional_investors_and_institutions"),
                        visible: !0
                    }].filter((t => t.visible))), [i]), o = l.findIndex((i => i.pageType === t)), d = (0, b.useCallback)(((t, i) => {
                        a(m.GJ[l[i].path].path)
                    }), [a, l]), c = (0, b.useMemo)((() => [{
                        pageType: H.TRADING,
                        title: i("fees.tab.trading"),
                        visible: !0
                    }, {
                        pageType: H.DEPOSIT_AND_WITHDRAWAL,
                        title: i("fees.tab.depositandwithdrawal"),
                        visible: !0
                    }, {
                        pageType: H.MISCELLANEOUS,
                        title: i("fees.tab.miscellaneous"),
                        visible: (null == r ? void 0 : r.site.enum) === F.Ob._OSLLC_COM
                    }].filter((t => t.visible))), [i, r]), g = c.findIndex((t => t.pageType === n)), p = (0, b.useCallback)(((t, i) => {
                        s(c[i].pageType)
                    }), [c]);
                    return {
                        tabs: l,
                        tabIndex: o,
                        onChangeTab: d,
                        subTab: n,
                        subTabs: c,
                        subTabIndex: g,
                        onChangeSubTab: p
                    }
                }({
                    config: i,
                    language: n,
                    pageType: t
                });
                return a ? (0, E.jsx)(he, {
                    pageType: t
                }) : (0, E.jsxs)(E.Fragment, {
                    children: [(null == i ? void 0 : i.site.enum) === F.Ob._OSLLC_COM && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(_.y, {
                            title: s("fees.page.title"),
                            description: s("fees.page.description")
                        }), (0, E.jsx)(w, {
                            onChange: d,
                            tabIndex: o,
                            tabs: l
                        }), (0, E.jsx)(j.A, {
                            sx: {
                                border: "1px solid",
                                borderColor: "lights.20"
                            }
                        }), (0, E.jsx)(w, {
                            onChange: A,
                            tabIndex: y,
                            tabs: p
                        })]
                    }), (null == i ? void 0 : i.site.enum) === F.Ob._OSLSG_COM && (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(_.y, {
                            title: s("fees.page.title"),
                            description: s("fees.page.description")
                        }), (0, E.jsx)(w, {
                            onChange: A,
                            tabIndex: y,
                            tabs: p
                        }), (0, E.jsx)(j.A, {
                            sx: {
                                border: "1px solid",
                                borderColor: "lights.20"
                            }
                        })]
                    }), t === x.hI.V3_RETAIL_FEES && (0, E.jsxs)(E.Fragment, {
                        children: [c === H.TRADING && (0, E.jsxs)(B.A, {
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, E.jsx)(R.u, {
                                title: s("fees.page.exchange"),
                                children: a ? (0, E.jsx)(Y, {
                                    makerFee: "0.00",
                                    takerFee: "0.05"
                                }) : (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml("0.25%")
                                        }
                                    })
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.rfq"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.rfq.description"))
                                        }
                                    })
                                })
                            })]
                        }), c === H.DEPOSIT_AND_WITHDRAWAL && (0, E.jsx)(Z, {
                            isRetail: !0
                        }), c === H.MISCELLANEOUS && (0, E.jsxs)(B.A, {
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, E.jsx)(R.u, {
                                title: s("fees.page.accountMaintenance"),
                                description: s("fees.page.accountMaintenance.description"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2_BOLD,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.retail.accountMaintenance.content"))
                                        }
                                    })
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.historical"),
                                description: s("fees.page.historical.description"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.content.waived"))
                                        }
                                    })
                                })
                            })]
                        })]
                    }), t === x.hI.V3_PI_FEES && (0, E.jsxs)(E.Fragment, {
                        children: [c === H.TRADING && (0, E.jsxs)(B.A, {
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, E.jsx)(R.u, {
                                title: s("fees.page.exchange"),
                                description: (null == i || i.site.enum, F.Ob._OSLSG_COM, s("fees.page.exchange.description.one")),
                                children: (0, E.jsx)(Y, {
                                    makerFee: "0.00",
                                    takerFee: "0.05"
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.otc"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.content.free"))
                                        }
                                    })
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.rfq"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.rfq.description"))
                                        }
                                    })
                                })
                            })]
                        }), c === H.DEPOSIT_AND_WITHDRAWAL && (0, E.jsx)(Z, {
                            isRetail: !1
                        }), c === H.MISCELLANEOUS && (0, E.jsxs)(B.A, {
                            sx: {
                                "& .MuiTableCell-root": {
                                    border: "none"
                                }
                            },
                            children: [(0, E.jsx)(R.u, {
                                title: s("fees.page.accountMaintenance"),
                                description: s("fees.page.accountMaintenance.description"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml("0.05%")
                                        }
                                    })
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.historical"),
                                description: s("fees.page.historical.description"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.content.waived"))
                                        }
                                    })
                                })
                            }), (0, E.jsx)(R.u, {
                                title: s("fees.page.audit"),
                                description: s("fees.page.audit.description"),
                                children: (0, E.jsx)(r.A, {
                                    sx: {
                                        width: (0, g.ju)(256),
                                        padding: (0, g.ju)(12),
                                        backgroundColor: "lights.10",
                                        borderRadius: (0, g.ju)(4)
                                    },
                                    children: (0, E.jsx)(f.A, {
                                        variant: C.UM.LABEL_2,
                                        sx: {
                                            color: "v3primary.50"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(s("fees.page.content.waived"))
                                        }
                                    })
                                })
                            })]
                        })]
                    })]
                })
            }
            var pe = a(10435);
            const ye = [{
                    tradedCcyKey: "ccy.label.BAT",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.BCH",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.BTC",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.COMP",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.ETH",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.LINK",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.LTC",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.USDC",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.USDT",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.USDTTRC",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.XRP",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.SOL",
                    settlementCcyKey: "ccy.label.USD"
                }, {
                    tradedCcyKey: "ccy.label.TON",
                    settlementCcyKey: "ccy.label.USD"
                }],
                me = [{
                    tradedCcyKey: "ccy.label.BTC",
                    settlementCcyKey: "ccy.label.USDT"
                }, {
                    tradedCcyKey: "ccy.label.ETH",
                    settlementCcyKey: "ccy.label.USDT"
                }, {
                    tradedCcyKey: "ccy.label.XRP",
                    settlementCcyKey: "ccy.label.USDT"
                }, {
                    tradedCcyKey: "ccy.label.SOL",
                    settlementCcyKey: "ccy.label.USDT"
                }, {
                    tradedCcyKey: "ccy.label.TON",
                    settlementCcyKey: "ccy.label.USDT"
                }],
                be = [{
                    tradedCcyKey: "ccy.label.BTC",
                    settlementCcyKey: "ccy.label.USDTTRC"
                }, {
                    tradedCcyKey: "ccy.label.ETH",
                    settlementCcyKey: "ccy.label.USDTTRC"
                }, {
                    tradedCcyKey: "ccy.label.XRP",
                    settlementCcyKey: "ccy.label.USDTTRC"
                }];
            const je = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "BCH",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "LINK",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "BAT",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "LTC",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "COMP",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "UNI",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "SOL",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "TON",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "AAVE",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "GRT",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "ONDO",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "SUSDE",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "USDT",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "USDC",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "USDTTRC",
                    settlementCcyKey: "USD"
                }],
                fe = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDT",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDTTRC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "SOL",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "TON",
                    settlementCcyKey: "HKD"
                }],
                Se = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "USDC"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "USDC"
                }],
                Ce = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "USDTTRC"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "USDTTRC"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "USDTTRC"
                }, {
                    tradedCcyKey: "SUSDE",
                    settlementCcyKey: "USDTTRC"
                }, {
                    tradedCcyKey: "PAXG",
                    settlementCcyKey: "USDTTRC"
                }],
                Ae = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "BCH",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "LINK",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "BAT",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "LTC",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "COMP",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "UNI",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "SOL",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "AAVE",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "TON",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "GRT",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "ONDO",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "SUSDE",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "TRX",
                    settlementCcyKey: "USD"
                }, {
                    tradedCcyKey: "PAXG",
                    settlementCcyKey: "USD"
                }],
                Te = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDT",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "USDTTRC",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "SOL",
                    settlementCcyKey: "HKD"
                }, {
                    tradedCcyKey: "TON",
                    settlementCcyKey: "HKD"
                }],
                ve = [{
                    tradedCcyKey: "BTC",
                    settlementCcyKey: "CNH"
                }, {
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "CNH"
                }, {
                    tradedCcyKey: "USDT",
                    settlementCcyKey: "CNH"
                }, {
                    tradedCcyKey: "USDTTRC",
                    settlementCcyKey: "CNH"
                }, {
                    tradedCcyKey: "USDC",
                    settlementCcyKey: "CNH"
                }, {
                    tradedCcyKey: "XRP",
                    settlementCcyKey: "CNH"
                }],
                Ee = [{
                    tradedCcyKey: "ETH",
                    settlementCcyKey: "BTC"
                }];

            function we({
                pageType: t
            }) {
                const i = (0, u.Zp)(),
                    {
                        t: a
                    } = (0, h.Bd)(),
                    r = (0, p.GV)(Q.j$),
                    [n, s] = (0, b.useState)(null),
                    [l, o] = (0, b.useState)(!1);
                (0, b.useEffect)((() => {
                    (async () => {
                        o(!0);
                        try {
                            const t = await S.Qq.get("/v1/user/pub/config/web/trade/pair");
                            t && s(t)
                        } catch (t) {
                            console.error("Failed to fetch trade pair data:", t)
                        } finally {
                            o(!1)
                        }
                    })()
                }), []);
                const d = (t, i) => {
                        if (null == n || !n.data) return [];
                        const a = n.data[i][t];
                        return a ? (t => Object.entries(t).map((([t, i]) => {
                            return {
                                name: t,
                                image: (a = t, {
                                    USD: "/images/USD.svg",
                                    HKD: "/images/HKD.svg",
                                    CNH: "/images/CNY.svg",
                                    SGD: "/images/SGD.svg",
                                    EUR: "/images/EUR.svg",
                                    GBP: "/images/GBP.svg",
                                    BTC: "/images/currencies/crypto/v3/BTC.svg",
                                    ETH: "/images/currencies/crypto/v3/ETH.svg",
                                    USDC: "/images/currencies/crypto/v3/USDC.svg",
                                    USDT: "/images/currencies/crypto/v3/USDT.svg",
                                    USDTTRC: "/images/currencies/crypto/v3/USDT.svg",
                                    "USDT-ERC20": "/images/currencies/crypto/v3/USDT.svg"
                                } [a] || `/images/currencies/crypto/mobile/${a}.svg`),
                                currencyPairs: i.map((i => {
                                    let [a] = i.split("/");
                                    return a && a.includes("USDTTRC") && (a = "USDTTRC"), {
                                        tradedCcyKey: a,
                                        settlementCcyKey: t
                                    }
                                }))
                            };
                            var a
                        })))(a) : []
                    },
                    c = (0, b.useMemo)((() => [{
                        pageType: x.hI.V3_RETAIL_INVESTORS,
                        path: m.pS.V3_RETAIL_INVESTORS,
                        title: a("v4.tradingPairs.tab.retailInvestors"),
                        visible: !0
                    }, {
                        pageType: x.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES,
                        path: m.pS.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES,
                        title: a("v4.tradingPairs.tab.professionalInvestorsAndCorporates"),
                        visible: !0
                    }].filter((t => t.visible))), [a]),
                    y = null != r && r.currencies ? Object.keys(r.currencies) : [],
                    j = t => {
                        const i = null != r && r.currencies ? Object.keys(r.currencies) : [];
                        return t.filter((t => i.includes(t.tradedCcyKey.split(".")[t.tradedCcyKey.split(".").length - 1]) && i.includes(t.settlementCcyKey.split(".")[t.settlementCcyKey.split(".").length - 1])))
                    },
                    f = (0, b.useMemo)((() => (t === x.hI.V3_RETAIL_INVESTORS ? [{
                        name: "HKD",
                        image: "/images/v3/HK_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: j([{
                            tradedCcyKey: "BTC",
                            settlementCcyKey: "HKD"
                        }, {
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "HKD"
                        }])
                    }, {
                        name: "USD",
                        image: "/images/v3/US_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: j([{
                            tradedCcyKey: "BTC",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "USD"
                        }])
                    }, {
                        name: "BTC",
                        image: "/images/currencies/crypto/v3/BTC.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j([{
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "BTC"
                        }])
                    }] : [{
                        name: "USD",
                        image: "/images/v3/US_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: j(je)
                    }, {
                        name: "HKD",
                        image: "/images/v3/HK_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(fe)
                    }, {
                        name: "USDC",
                        image: "/images/currencies/crypto/v3/USDC.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j([{
                            tradedCcyKey: "BTC",
                            settlementCcyKey: "USDC"
                        }, {
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "USDC"
                        }])
                    }, {
                        name: "USDTTRC",
                        image: "/images/currencies/crypto/v3/USDT.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(Ce)
                    }, {
                        name: "CNH",
                        image: "/images/currencies/fiat/CNH.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(Se)
                    }]).filter((t => y.includes(t.name)))), [t, r]),
                    C = (0, b.useMemo)((() => [{
                        name: "USD",
                        image: "/images/v3/US_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: j(Ae)
                    }, {
                        name: "HKD",
                        image: "/images/v3/HK_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(Te)
                    }, {
                        name: "CNH",
                        image: "/images/currencies/fiat/CNH.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(ve)
                    }, {
                        name: "BTC",
                        image: "/images/currencies/crypto/v3/BTC.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(20)
                        },
                        currencyPairs: j(Ee)
                    }].filter((t => y.includes(t.name)))), [t, r]),
                    A = (0, b.useMemo)((() => [{
                        name: "USD",
                        image: "/images/v3/US_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: [{
                            tradedCcyKey: "BTC",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "USD"
                        }]
                    }]), []),
                    T = (0, b.useMemo)((() => [{
                        name: "USD",
                        image: "/images/v3/US_Flag.svg",
                        imageSx: {
                            width: (0, g.ju)(20),
                            height: (0, g.ju)(15)
                        },
                        currencyPairs: [{
                            tradedCcyKey: "BTC",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "ETH",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "LINK",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "LTC",
                            settlementCcyKey: "USD"
                        }, {
                            tradedCcyKey: "UNI",
                            settlementCcyKey: "USD"
                        }]
                    }]), []),
                    v = l ? [] : d("Economic", t === x.hI.V3_RETAIL_INVESTORS ? "retail" : "pi") || f,
                    E = l ? [] : d("Exchange", "retail") || A,
                    w = l ? [] : d("Exchange", "pi") || T,
                    _ = l ? [] : d("OTC", "pi") || C,
                    D = c.findIndex((i => i.pageType === t)),
                    I = (0, b.useCallback)(((t, a) => {
                        i(m.GJ[c[a].path].path)
                    }), [i, c]);
                return {
                    tabs: c,
                    tabIndex: D,
                    onChange: I,
                    brokeregeMarkets: v,
                    exchangeMarkets: E,
                    exchangeMarketsPi: w,
                    otcMarkets: _,
                    isLoadingTradePairs: l
                }
            }

            function _e({
                title: t,
                description: i
            }) {
                return (0, E.jsxs)(r.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, g.ju)(10),
                        "@media (max-width: 767px)": {
                            boxSizing: "border-box",
                            marginRight: (0, g.ju)(24)
                        }
                    },
                    children: [(0, E.jsx)(f.A, {
                        sx: {
                            color: "#040B0F",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(40),
                            lineHeight: 1.25,
                            fontWeight: 600,
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: t
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(16),
                            lineHeight: 1.5,
                            fontWeight: 400,
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: i
                    })]
                })
            }

            function De({
                onChange: t,
                tabIndex: i,
                tabs: a
            }) {
                (0, n.A)();
                const r = (0, s.A)("(max-width: 700px)"),
                    l = (0, b.useRef)(null);
                return (0, E.jsx)(W.A, {
                    sx: {
                        "@media (max-width: 767px)": {
                            padding: `0 ${(0,g.ju)(24)} 0 0`,
                            boxSizing: "border-box"
                        },
                        marginBottom: (0, g.ju)(24),
                        marginTop: (0, g.ju)(38)
                    },
                    children: (0, E.jsxs)(W.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderBottom: "1px solid #DADEE0",
                            position: "relative"
                        },
                        children: [r && i > 0 && (0, E.jsx)(c.A, {
                            onClick: () => {
                                const r = 0 === i ? a.length - 1 : i - 1;
                                t({}, r)
                            },
                            component: "img",
                            sx: {
                                position: "absolute",
                                left: (0, g.ju)(-8),
                                top: "50%",
                                transform: "translateY(-50%) rotate(180deg)",
                                width: (0, g.ju)(38),
                                height: (0, g.ju)(44),
                                cursor: "pointer",
                                zIndex: 1
                            },
                            image: "images/right-arrow.svg"
                        }), (0, E.jsx)(W.A, {
                            ref: l,
                            sx: {
                                flex: 1,
                                overflow: "hidden",
                                display: "flex",
                                alignItems: "center",
                                "@media (max-width: 767px)": {
                                    overflowX: "auto",
                                    overflowY: "hidden",
                                    scrollbarWidth: "none",
                                    "&::-webkit-scrollbar": {
                                        display: "none"
                                    }
                                }
                            },
                            children: (0, E.jsx)(T.A, {
                                "aria-label": "footer-page-tabs",
                                "data-test-id": "footer-page-tabs",
                                onChange: (i, a) => {
                                    t(i, a)
                                },
                                sx: {
                                    minHeight: "unset",
                                    flex: 1,
                                    "& .MuiTab-root": {
                                        textTransform: "none",
                                        padding: `${(0,g.ju)(8)} ${(0,g.ju)(12)}`,
                                        paddingLeft: 0 === i ? 0 : (0, g.ju)(12),
                                        minHeight: "unset",
                                        marginRight: (0, g.ju)(16),
                                        maxWidth: "1000px",
                                        transition: "none",
                                        "@media (max-width: 767px)": {
                                            minWidth: "auto",
                                            flex: "none",
                                            whiteSpace: "nowrap"
                                        }
                                    },
                                    "& .MuiTabs-indicator": {
                                        display: "block",
                                        backgroundColor: "#B3FF38",
                                        height: "3px",
                                        borderRadius: "1.5px 1.5px 0 0",
                                        transition: "none"
                                    },
                                    "& .Mui-selected.MuiTab-root": {
                                        backgroundColor: "transparent"
                                    },
                                    transition: "none",
                                    "@media (max-width: 767px)": {
                                        width: "max-content",
                                        "& .MuiTabs-flexContainer": {
                                            justifyContent: "flex-start"
                                        }
                                    }
                                },
                                textColor: "inherit",
                                value: i,
                                variant: "standard",
                                children: a.map(((t, a) => (0, E.jsx)(v.A, {
                                    label: (0, E.jsx)(f.A, {
                                        sx: {
                                            color: i === a ? "#040B0F" : "#7C8C94",
                                            fontFamily: "Inter, PingFang SC !important",
                                            fontSize: (0, g.ju)(24),
                                            lineHeight: 1,
                                            fontWeight: i === a ? 500 : 400,
                                            "@media (max-width: 767px)": {
                                                wordBreak: "break-word",
                                                overflowWrap: "break-word",
                                                whiteSpace: "normal"
                                            }
                                        },
                                        children: t.title
                                    })
                                }, `${t.pageType}_${a}`)))
                            })
                        }), r && i < a.length - 1 && (0, E.jsx)(c.A, {
                            onClick: () => {
                                const r = (i + 1) % a.length;
                                t({}, r)
                            },
                            component: "img",
                            sx: {
                                position: "absolute",
                                right: (0, g.ju)(-8),
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: (0, g.ju)(38),
                                height: (0, g.ju)(44),
                                cursor: "pointer",
                                zIndex: 1
                            },
                            image: "images/right-arrow.svg"
                        })]
                    })
                })
            }

            function Ie({
                description: t,
                icon: i,
                sx: a = {}
            }) {
                return (0, E.jsxs)(W.A, {
                    sx: Object.assign({
                        display: "flex",
                        boxSizing: "border-box",
                        padding: `${(0,g.ju)(13)} ${(0,g.ju)(17)} ${(0,g.ju)(13)} ${(0,g.ju)(12)}`,
                        flexShrink: 0,
                        borderRadius: (0, g.ju)(8),
                        background: "rgba(255, 170, 0, 0.06)"
                    }, a),
                    children: [i && (0, E.jsx)(c.A, {
                        component: "img",
                        sx: {
                            width: (0, g.ju)(20),
                            maxHeight: (0, g.ju)(20),
                            marginRight: (0, g.ju)(8)
                        },
                        image: i
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            color: "#000",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(12),
                            fontWeight: 400,
                            lineHeight: 1.66,
                            "@media (max-width: 767px)": {
                                wordWrap: "break-word",
                                overflowWrap: "break-word",
                                flex: 1,
                                wordBreak: "break-word"
                            }
                        },
                        children: t
                    })]
                })
            }

            function Ke({
                title: t,
                description: i
            }) {
                return (0, E.jsx)(W.A, {
                    sx: {
                        marginBottom: (0, g.ju)(11),
                        "@media (max-width: 767px)": {
                            overflowWrap: "break-word",
                            wordBreak: "break-word"
                        }
                    },
                    children: (0, E.jsxs)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(14),
                            fontStyle: "normal",
                            lineHeight: 1.5,
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: [(0, E.jsxs)(W.A, {
                            component: "span",
                            sx: {
                                fontWeight: 600,
                                "@media (max-width: 767px)": {
                                    wordBreak: "break-word",
                                    overflowWrap: "break-word"
                                }
                            },
                            children: [t, ":", " "]
                        }), (0, E.jsx)(W.A, {
                            component: "span",
                            sx: {
                                fontWeight: 400,
                                "@media (max-width: 767px)": {
                                    wordBreak: "break-word",
                                    overflowWrap: "break-word"
                                }
                            },
                            children: i
                        })]
                    })
                })
            }

            function Be({
                tabs: t,
                tabIndex: i,
                items: a,
                title: r
            }) {
                const {
                    t: n
                } = (0, h.Bd)();
                return (0, E.jsxs)(W.A, {
                    sx: {
                        "@media (max-width: 767px)": {
                            boxSizing: "border-box"
                        }
                    },
                    children: [(0, E.jsx)(f.A, {
                        sx: {
                            color: "#040B0F",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: "24px",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "24px",
                            marginBottom: (0, g.ju)(16),
                            marginTop: (0, g.ju)(60),
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        children: r || "Glossary"
                    }), (0, E.jsx)(W.A, {
                        sx: {
                            marginRight: (0, g.ju)(24),
                            "@media (max-width: 767px)": {
                                overflowWrap: "break-word",
                                wordBreak: "break-word"
                            }
                        },
                        children: a.map(((t, i) => (0, E.jsx)(Ke, {
                            title: t.title,
                            description: t.description
                        }, i)))
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(14),
                            fontWeight: 400,
                            lineHeight: 1.85,
                            mt: (0, g.ju)(23),
                            marginRight: (0, g.ju)(24),
                            "@media (max-width: 767px)": {
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                            }
                        },
                        dangerouslySetInnerHTML: {
                            __html: S.NN.sanitizeHtml(t[i].path === m.pS.V3_RETAIL_INVESTORS ? n("v4.coin.fund.warning.USDCTRC.retail") : n("v4.coin.fund.warning.USDCTRC.pi"))
                        }
                    })]
                })
            }

            function Re({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), {
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, h.Bd)(), {
                    t: r
                } = (0, h.Bd)();
                (0, b.useEffect)((() => {
                    t === x.hI.V3_RETAIL_INVESTORS ? (console.error("pageType1", t), (0, te.bW)(te.dA.WEB_HK_TRADING_PAIRS_RETAIL_SHOW)) : t === x.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES && (console.error("pageType2", t), (0, te.bW)(te.dA.WEB_HK_TRADING_PAIRS_PI_SHOW))
                }), [t]);
                const {
                    tabs: n,
                    tabIndex: s,
                    onChange: l,
                    brokeregeMarkets: o,
                    exchangeMarkets: d,
                    exchangeMarketsPi: u,
                    otcMarkets: p
                } = we({
                    config: i,
                    language: a,
                    pageType: t
                }), y = t => ["USDTTRC", "USDT-TRC20", "USDCTRC"].includes(t) ? "*" : "", j = [{
                    title: r("v4.tradingPairs.glossary.exchangeTrade.title"),
                    description: r("v4.tradingPairs.glossary.exchangeTrade.description")
                }, {
                    title: r("v4.tradingPairs.glossary.maker.title"),
                    description: r("v4.tradingPairs.glossary.maker.description")
                }, {
                    title: r("v4.tradingPairs.glossary.taker.title"),
                    description: r("v4.tradingPairs.glossary.taker.description")
                }, {
                    title: r("v4.tradingPairs.glossary.oTCTrade.title"),
                    description: r("v4.tradingPairs.glossary.oTCTrade.description")
                }, {
                    title: r("v4.tradingPairs.glossary.quickTrade.title"),
                    description: r("v4.tradingPairs.glossary.quickTrade.description")
                }], A = ({
                    markets: t
                }) => (0, E.jsx)(W.A, {
                    children: 0 === t.length ? (0, E.jsx)(W.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            height: "100%"
                        },
                        children: (0, E.jsx)(c.A, {
                            component: "img",
                            sx: {
                                width: (0, g.ju)(200),
                                maxHeight: (0, g.ju)(122)
                            },
                            image: "images/trade-no-data.png"
                        })
                    }) : (0, E.jsx)(W.A, {
                        sx: {
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, g.ju)(20),
                            "@media (max-width: 767px)": {
                                gap: (0, g.ju)(16)
                            }
                        },
                        children: t.map((t => (0, E.jsxs)(W.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, g.ju)(8),
                                border: "1px solid #E6E9EB"
                            },
                            children: [(0, E.jsxs)(W.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, g.ju)(8),
                                    padding: `${(0,g.ju)(16)}`,
                                    borderBottom: "1px solid #E6E9EB"
                                },
                                children: [(0, E.jsx)(c.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, g.ju)(20),
                                        maxHeight: (0, g.ju)(20)
                                    },
                                    image: t.image
                                }), (0, E.jsx)(f.A, {
                                    variant: C.UM.BODY_3_BOLD,
                                    sx: {
                                        color: "#000000",
                                        "@media (max-width: 767px)": {
                                            fontSize: (0, g.ju)(14),
                                            lineHeight: 1.3,
                                            wordWrap: "break-word",
                                            overflowWrap: "break-word",
                                            wordBreak: "break-word"
                                        }
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: S.NN.sanitizeHtml(t.name + " " + r("v3.tradingPairs.markets.label"))
                                    }
                                })]
                            }), (0, E.jsx)(W.A, {
                                sx: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: (0, g.ju)(16),
                                    padding: `${(0,g.ju)(14)} ${(0,g.ju)(12)} ${(0,g.ju)(16)}`,
                                    "@media (max-width: 767px)": {
                                        gap: (0, g.ju)(12),
                                        padding: `${(0,g.ju)(12)} ${(0,g.ju)(10)} ${(0,g.ju)(14)}`
                                    }
                                },
                                children: t.currencyPairs.map((({
                                    tradedCcyKey: t,
                                    settlementCcyKey: i
                                }) => (0, E.jsx)(W.A, {
                                    sx: {
                                        display: "flex",
                                        gap: (0, g.ju)(10),
                                        padding: `${(0,g.ju)(2)} ${(0,g.ju)(8)}`,
                                        borderRadius: (0, g.ju)(4),
                                        backgroundColor: "lights.60",
                                        "@media (max-width: 767px)": {
                                            gap: (0, g.ju)(6),
                                            padding: `${(0,g.ju)(1)} ${(0,g.ju)(6)}`
                                        }
                                    },
                                    children: (0, E.jsxs)(W.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, g.ju)(4),
                                            "@media (max-width: 767px)": {
                                                gap: (0, g.ju)(2)
                                            }
                                        },
                                        children: [(0, E.jsx)(f.A, {
                                            variant: C.UM.BODY_3_BOLD,
                                            sx: {
                                                color: "darks.40",
                                                "@media (max-width: 767px)": {
                                                    fontSize: (0, g.ju)(12),
                                                    lineHeight: 1.2,
                                                    wordBreak: "break-word",
                                                    overflowWrap: "break-word"
                                                }
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: S.NN.sanitizeHtml(t + y(t))
                                            }
                                        }), (0, E.jsx)(f.A, {
                                            variant: C.UM.LABEL_1,
                                            sx: {
                                                color: "darks.20",
                                                "@media (max-width: 767px)": {
                                                    fontSize: (0, g.ju)(12),
                                                    lineHeight: 1.2,
                                                    wordBreak: "break-word",
                                                    overflowWrap: "break-word"
                                                }
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: S.NN.sanitizeHtml(i + y(i))
                                            }
                                        })]
                                    })
                                }, t + i)))
                            })]
                        }, t.name)))
                    })
                }), T = ({
                    brokeregeMarkets: t,
                    exchangeMarkets: i
                }) => (0, E.jsx)(M.A, {
                    sx: {
                        overflowX: "auto",
                        "@media (max-width: 767px)": {
                            paddingRight: (0, g.ju)(24)
                        },
                        "&::-webkit-scrollbar": {
                            height: "8px"
                        },
                        "&::-webkit-scrollbar-track": {
                            background: "#f1f1f1",
                            borderRadius: "4px"
                        },
                        "&::-webkit-scrollbar-thumb": {
                            background: "#c1c1c1",
                            borderRadius: "4px",
                            "&:hover": {
                                background: "#a8a8a8"
                            }
                        }
                    },
                    children: (0, E.jsxs)(B.A, {
                        sx: {
                            minWidth: {
                                xs: "900px",
                                md: "auto"
                            },
                            "& .MuiTableCell-root": {
                                borderLeft: "1px solid #E6E9EB"
                            },
                            "& .MuiTableHead-root": {
                                backgroundColor: "#142133"
                            },
                            "& .MuiTableHead-root .MuiTableCell-root": {
                                color: "#FFF",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "24px"
                            },
                            "& .MuiTableBody-root .MuiTableCell-root": {
                                color: "#040B0F",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 500,
                                lineHeight: "24px"
                            }
                        },
                        children: [(0, E.jsx)(P.A, {
                            children: (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        width: "17%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    }
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "41.5%",
                                        height: (0, g.ju)(60),
                                        borderLeft: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.quickTrade.table.title")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "41.5%",
                                        height: (0, g.ju)(60),
                                        borderLeft: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.exchange.table.title")
                                })]
                            })
                        }), (0, E.jsxs)(O.A, {
                            children: [(0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.execution")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.execution.quick")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.execution.exchange")
                                })]
                            }), (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.pricing")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.execution.price.quick")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.execution.price.exchange")
                                })]
                            }), (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    children: r("v4.tradingPairs.table.pairsTrading")
                                }), (0, E.jsxs)(N.A, {
                                    sx: {
                                        verticalAlign: "top"
                                    },
                                    children: [(0, E.jsx)(Ie, {
                                        description: r("v4.tradingPairs.brokerage.description.two"),
                                        icon: "/images/v3/Trade-Warn.svg",
                                        sx: {
                                            marginBottom: (0, g.ju)(16)
                                        }
                                    }), (0, E.jsx)(A, {
                                        markets: t
                                    })]
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        verticalAlign: "top",
                                        border: "1px solid #E6E9EB"
                                    },
                                    children: (0, E.jsx)(A, {
                                        markets: i
                                    })
                                })]
                            })]
                        })]
                    })
                }), v = ({
                    brokeregeMarkets: t,
                    exchangeMarketsPi: i,
                    otcMarkets: a
                }) => (0, E.jsx)(M.A, {
                    sx: {
                        overflowX: "auto",
                        "@media (max-width: 767px)": {
                            paddingRight: (0, g.ju)(24)
                        },
                        "&::-webkit-scrollbar": {
                            height: "8px"
                        },
                        "&::-webkit-scrollbar-track": {
                            background: "#f1f1f1",
                            borderRadius: "4px"
                        },
                        "&::-webkit-scrollbar-thumb": {
                            background: "#c1c1c1",
                            borderRadius: "4px",
                            "&:hover": {
                                background: "#a8a8a8"
                            }
                        }
                    },
                    children: (0, E.jsxs)(B.A, {
                        sx: {
                            minWidth: {
                                xs: "900px",
                                md: "auto"
                            },
                            "& .MuiTableCell-root": {
                                borderLeft: "1px solid #E6E9EB"
                            },
                            "& .MuiTableHead-root": {
                                backgroundColor: "#142133"
                            },
                            "& .MuiTableHead-root .MuiTableCell-root": {
                                color: "#FFF",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "24px"
                            },
                            "& .MuiTableBody-root .MuiTableCell-root": {
                                color: "#040B0F",
                                fontFamily: "Inter, PingFang SC !important",
                                fontSize: "16px",
                                fontStyle: "normal",
                                fontWeight: 500,
                                lineHeight: "24px"
                            }
                        },
                        children: [(0, E.jsx)(P.A, {
                            children: (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        width: "11.5%",
                                        height: (0, g.ju)(60),
                                        boxSizing: "border-box"
                                    }
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "29.5%",
                                        height: (0, g.ju)(60),
                                        borderLeft: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.quickTrade.table.title")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "29.5%",
                                        height: (0, g.ju)(60),
                                        borderLeft: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.otcTrade.table.title")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        width: "29.5%",
                                        height: (0, g.ju)(60),
                                        borderLeft: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.exchange.table.title")
                                })]
                            })
                        }), (0, E.jsxs)(O.A, {
                            children: [(0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.pricing")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.pricing.quick")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.pricing.otc")
                                }), (0, E.jsx)(N.A, {
                                    sx: {
                                        height: (0, g.ju)(100),
                                        border: "1px solid #E6E9EB",
                                        boxSizing: "border-box"
                                    },
                                    children: r("v4.tradingPairs.table.pricing.exchange")
                                })]
                            }), (0, E.jsxs)(L.A, {
                                children: [(0, E.jsx)(N.A, {
                                    children: r("v4.tradingPairs.table.pairsTrading")
                                }), (0, E.jsxs)(N.A, {
                                    sx: {
                                        verticalAlign: "top"
                                    },
                                    children: [(0, E.jsx)(Ie, {
                                        description: r("v4.tradingPairs.brokerage.description.two"),
                                        icon: "/images/v3/Trade-Warn.svg",
                                        sx: {
                                            marginBottom: (0, g.ju)(16)
                                        }
                                    }), (0, E.jsx)(A, {
                                        markets: t
                                    })]
                                }), (0, E.jsxs)(N.A, {
                                    sx: {
                                        verticalAlign: "top",
                                        border: "1px solid #E6E9EB"
                                    },
                                    children: [(0, E.jsx)(Ie, {
                                        description: r("v4.tradingPairs.pi_tip"),
                                        icon: "/images/v3/Trade-Warn.svg",
                                        sx: {
                                            marginBottom: (0, g.ju)(16)
                                        }
                                    }), (0, E.jsx)(A, {
                                        markets: a
                                    })]
                                }), (0, E.jsxs)(N.A, {
                                    sx: {
                                        verticalAlign: "top",
                                        border: "1px solid #E6E9EB"
                                    },
                                    children: [(0, E.jsx)(Ie, {
                                        description: r("v4.tradingPairs.brokerage.description.two"),
                                        icon: "/images/v3/Trade-Warn.svg",
                                        sx: {
                                            marginBottom: (0, g.ju)(16)
                                        }
                                    }), (0, E.jsx)(A, {
                                        markets: i
                                    })]
                                })]
                            })]
                        })]
                    })
                });
                return (0, E.jsxs)(W.A, {
                    sx: {
                        overflowX: {
                            xs: "hidden",
                            md: "visible"
                        },
                        position: "relative",
                        "& > *": {
                            maxWidth: "100%",
                            overflowX: "hidden"
                        },
                        "@media (max-width: 767px)": {
                            overflowX: "hidden",
                            width: "100%",
                            maxWidth: "100%",
                            "& *": {
                                maxWidth: "100%",
                                boxSizing: "border-box"
                            }
                        }
                    },
                    children: [(0, E.jsx)(_e, {
                        title: r("v3.tradingPairs.page.title"),
                        description: r("v4.tradingPairs.page.description")
                    }), (0, E.jsx)(De, {
                        onChange: l,
                        tabIndex: s,
                        tabs: n
                    }), (0, E.jsx)(f.A, {
                        sx: {
                            color: "#2A373D",
                            fontFamily: "Inter, PingFang SC !important",
                            fontSize: (0, g.ju)(16),
                            fontWeight: 400,
                            lineHeight: 1.625,
                            "@media (max-width: 767px)": {
                                fontSize: (0, g.ju)(16),
                                lineHeight: 1.4,
                                wordBreak: "break-word",
                                overflowWrap: "break-word",
                                marginRight: (0, g.ju)(24)
                            }
                        },
                        children: n[s].path === m.pS.V3_RETAIL_INVESTORS ? r("v4.tradingPairs.retail.tab.content") : r("v4.tradingPairs.pi.tab.content")
                    }), n[s].path === m.pS.V3_RETAIL_INVESTORS ? (0, E.jsx)(W.A, {
                        sx: {
                            overflowX: {
                                xs: "auto",
                                md: "visible"
                            },
                            width: "100%",
                            marginTop: (0, g.ju)(30),
                            "@media (max-width: 767px)": {
                                width: "100%",
                                maxWidth: "100%",
                                overflowX: "auto"
                            }
                        },
                        "data-table-container": "true",
                        className: "table-container",
                        children: (0, E.jsx)(T, {
                            brokeregeMarkets: o,
                            exchangeMarkets: d
                        })
                    }) : (0, E.jsx)(W.A, {
                        sx: {
                            overflowX: {
                                xs: "auto",
                                md: "visible"
                            },
                            width: "100%",
                            marginTop: (0, g.ju)(30),
                            "@media (max-width: 767px)": {
                                width: "100%",
                                maxWidth: "100%",
                                overflowX: "auto"
                            }
                        },
                        "data-table-container": "true",
                        className: "table-container",
                        children: (0, E.jsx)(v, {
                            otcMarkets: p,
                            brokeregeMarkets: o,
                            exchangeMarketsPi: u
                        })
                    }), (0, E.jsx)(Be, {
                        title: r("v4.tradingPairs.glossary.title"),
                        items: j,
                        tabs: n,
                        tabIndex: s
                    })]
                })
            }

            function ke({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), {
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, h.Bd)(), {
                    t: r
                } = (0, h.Bd)(), {
                    tabs: n,
                    tabIndex: s,
                    onChange: l,
                    brokeregeMarkets: o,
                    exchangeMarkets: d,
                    exchangeMarketsPi: y
                } = function({
                    pageType: t
                }) {
                    const i = (0, u.Zp)(),
                        {
                            t: a
                        } = (0, h.Bd)(),
                        r = (0, p.GV)(Q.j$),
                        n = (0, p.GV)(pe.SH),
                        s = (0, b.useMemo)((() => [{
                            pageType: x.hI.V3_RETAIL_INVESTORS,
                            path: m.pS.V3_RETAIL_INVESTORS,
                            title: a("v3.tradingPairs.tab.retailInvestors"),
                            visible: !0
                        }, {
                            pageType: x.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES,
                            path: m.pS.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES,
                            title: a("v3.tradingPairs.tab.professionalInvestorsAndCorporates"),
                            visible: !0
                        }].filter((t => t.visible))), [a]),
                        l = n ? [...me, {
                            tradedCcyKey: "ccy.label.ONDO",
                            settlementCcyKey: "ccy.label.USDT"
                        }, {
                            tradedCcyKey: "ccy.label.SUSDE",
                            settlementCcyKey: "ccy.label.USDT"
                        }, {
                            tradedCcyKey: "ccy.label.PEPE",
                            settlementCcyKey: "ccy.label.USDT"
                        }, {
                            tradedCcyKey: "ccy.label.DOGE",
                            settlementCcyKey: "ccy.label.USDT"
                        }] : me,
                        o = n ? [...ye, {
                            tradedCcyKey: "ccy.label.ONDO",
                            settlementCcyKey: "ccy.label.USD"
                        }, {
                            tradedCcyKey: "ccy.label.SUSDE",
                            settlementCcyKey: "ccy.label.USD"
                        }, {
                            tradedCcyKey: "ccy.label.DOGE",
                            settlementCcyKey: "ccy.label.USD"
                        }] : ye,
                        d = n ? [...be, {
                            tradedCcyKey: "ccy.label.SUSDE",
                            settlementCcyKey: "ccy.label.USDTTRC"
                        }, {
                            tradedCcyKey: "ccy.label.PAXG",
                            settlementCcyKey: "ccy.label.USDTTRC"
                        }, {
                            tradedCcyKey: "ccy.label.DOGE",
                            settlementCcyKey: "ccy.label.USDTTRC"
                        }] : be,
                        c = [{
                            tradedCcyKey: "ccy.label.BTC",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.ETH",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.USDTTRC",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.XRP",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.SOL",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.TON",
                            settlementCcyKey: "ccy.label.HKD"
                        }],
                        y = n ? [...c, {
                            tradedCcyKey: "ccy.label.USDT",
                            settlementCcyKey: "ccy.label.HKD"
                        }, {
                            tradedCcyKey: "ccy.label.USDC",
                            settlementCcyKey: "ccy.label.HKD"
                        }] : c,
                        j = [{
                            tradedCcyKey: "ccy.label.BTC",
                            settlementCcyKey: "ccy.label.USDC"
                        }, {
                            tradedCcyKey: "ccy.label.ETH",
                            settlementCcyKey: "ccy.label.USDC"
                        }],
                        f = n ? [...j, {
                            tradedCcyKey: "ccy.label.USDT",
                            settlementCcyKey: "ccy.label.USDC"
                        }] : j,
                        S = (0, b.useMemo)((() => {
                            const i = null != r && r.currencies ? Object.keys(r.currencies) : [],
                                a = t => {
                                    const i = null != r && r.currencies ? Object.keys(r.currencies) : [];
                                    return t.filter((t => i.includes(t.tradedCcyKey.split(".")[t.tradedCcyKey.split(".").length - 1]) && i.includes(t.settlementCcyKey.split(".")[t.settlementCcyKey.split(".").length - 1])))
                                };
                            return (t === x.hI.V3_RETAIL_INVESTORS ? [{
                                name: "HKD",
                                image: "/images/v3/HK_Flag.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(15)
                                },
                                currencyPairs: a([{
                                    tradedCcyKey: "ccy.label.BTC",
                                    settlementCcyKey: "ccy.label.HKD"
                                }, {
                                    tradedCcyKey: "ccy.label.ETH",
                                    settlementCcyKey: "ccy.label.HKD"
                                }])
                            }, {
                                name: "USD",
                                image: "/images/v3/US_Flag.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(15)
                                },
                                currencyPairs: a([{
                                    tradedCcyKey: "ccy.label.BTC",
                                    settlementCcyKey: "ccy.label.USD"
                                }, {
                                    tradedCcyKey: "ccy.label.ETH",
                                    settlementCcyKey: "ccy.label.USD"
                                }])
                            }, {
                                name: "BTC",
                                image: "/images/currencies/crypto/v3/BTC.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([{
                                    tradedCcyKey: "ccy.label.ETH",
                                    settlementCcyKey: "ccy.label.BTC"
                                }])
                            }] : [{
                                name: "USD",
                                image: "/images/v3/US_Flag.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(15)
                                },
                                currencyPairs: a(o)
                            }, {
                                name: "BTC",
                                image: "/images/currencies/crypto/v3/BTC.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([{
                                    tradedCcyKey: "ccy.label.ETH",
                                    settlementCcyKey: "ccy.label.BTC"
                                }])
                            }, {
                                name: "HKD",
                                image: "/images/v3/HK_Flag.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([...y])
                            }, {
                                name: "USDT",
                                image: "/images/currencies/crypto/v3/USDT.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a(l)
                            }, {
                                name: "USDTTRC",
                                image: "/images/currencies/crypto/v3/USDT.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([...d])
                            }, {
                                name: "USDC",
                                image: "/images/currencies/crypto/v3/USDC.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([...f])
                            }, {
                                name: "CNH",
                                image: "/images/currencies/fiat/CNH.svg",
                                imageSx: {
                                    width: (0, g.ju)(20),
                                    height: (0, g.ju)(20)
                                },
                                currencyPairs: a([{
                                    tradedCcyKey: "ccy.label.BTC",
                                    settlementCcyKey: "ccy.label.CNH"
                                }, {
                                    tradedCcyKey: "ccy.label.ETH",
                                    settlementCcyKey: "ccy.label.CNH"
                                }, {
                                    tradedCcyKey: "ccy.label.USDT",
                                    settlementCcyKey: "ccy.label.CNH"
                                }, {
                                    tradedCcyKey: "ccy.label.USDTTRC",
                                    settlementCcyKey: "ccy.label.CNH"
                                }, {
                                    tradedCcyKey: "ccy.label.USDC",
                                    settlementCcyKey: "ccy.label.CNH"
                                }, {
                                    tradedCcyKey: "ccy.label.XRP",
                                    settlementCcyKey: "ccy.label.CNH"
                                }])
                            }]).filter((t => i.includes(t.name)))
                        }), [t, r]),
                        C = (0, b.useMemo)((() => [{
                            name: "USD",
                            image: "/images/v3/US_Flag.svg",
                            imageSx: {
                                width: (0, g.ju)(20),
                                height: (0, g.ju)(15)
                            },
                            currencyPairs: [{
                                tradedCcyKey: "ccy.label.BTC",
                                settlementCcyKey: "ccy.label.USD"
                            }, {
                                tradedCcyKey: "ccy.label.ETH",
                                settlementCcyKey: "ccy.label.USD"
                            }]
                        }]), []),
                        A = (0, b.useMemo)((() => [{
                            name: "USD",
                            image: "/images/v3/US_Flag.svg",
                            imageSx: {
                                width: (0, g.ju)(20),
                                height: (0, g.ju)(15)
                            },
                            currencyPairs: [{
                                tradedCcyKey: "ccy.label.BTC",
                                settlementCcyKey: "ccy.label.USD"
                            }, {
                                tradedCcyKey: "ccy.label.ETH",
                                settlementCcyKey: "ccy.label.USD"
                            }, {
                                tradedCcyKey: "ccy.label.LINK",
                                settlementCcyKey: "ccy.label.USD"
                            }, {
                                tradedCcyKey: "ccy.label.LTC",
                                settlementCcyKey: "ccy.label.USD"
                            }]
                        }]), []),
                        T = s.findIndex((i => i.pageType === t)),
                        v = (0, b.useCallback)(((t, a) => {
                            i(m.GJ[s[a].path].path)
                        }), [i, s]);
                    return {
                        tabs: s,
                        tabIndex: T,
                        onChange: v,
                        brokeregeMarkets: S,
                        exchangeMarkets: C,
                        exchangeMarketsPi: A
                    }
                }({
                    config: i,
                    language: a,
                    pageType: t
                });
                if ((0, p.GV)(pe.SH)) return (0, E.jsx)(Re, {
                    pageType: t
                });
                const A = [...o, ...d, ...y],
                    T = t => A.find((i => i.name === t)),
                    v = t => ["USDTTRC", "USDT-TRC20", "USDCTRC"].includes(t) ? "*" : "",
                    D = ({
                        markets: t
                    }) => (0, E.jsx)(W.A, {
                        children: 0 === t.length ? (0, E.jsx)(W.A, {
                            sx: {
                                maxWidth: (0, g.ju)(256),
                                padding: (0, g.ju)(12),
                                borderRadius: (0, g.ju)(4),
                                backgroundColor: "lights.10"
                            },
                            children: (0, E.jsx)(f.A, {
                                variant: C.UM.LABEL_2,
                                sx: {
                                    color: "negatives.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: S.NN.sanitizeHtml(r("v3.tradingPairs.notApplicable.label"))
                                }
                            })
                        }) : (0, E.jsx)(W.A, {
                            sx: {
                                maxWidth: (0, g.ju)(400),
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, g.ju)(20)
                            },
                            children: t.map((t => (0, E.jsxs)(W.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, g.ju)(8)
                                },
                                children: [(0, E.jsxs)(W.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: (0, g.ju)(8)
                                    },
                                    children: [(0, E.jsx)(c.A, {
                                        component: "img",
                                        sx: {
                                            width: (0, g.ju)(20),
                                            maxHeight: (0, g.ju)(20)
                                        },
                                        image: t.image
                                    }), (0, E.jsx)(f.A, {
                                        variant: C.UM.BODY_3_BOLD,
                                        sx: {
                                            color: "#000000"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: S.NN.sanitizeHtml(r(`ccy.label.${t.name}`) + " " + r("v3.tradingPairs.markets.label"))
                                        }
                                    })]
                                }), (0, E.jsx)(W.A, {
                                    sx: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: (0, g.ju)(8)
                                    },
                                    children: t.currencyPairs.map((({
                                        tradedCcyKey: t,
                                        settlementCcyKey: i
                                    }) => (0, E.jsx)(W.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, g.ju)(8),
                                            padding: `${(0,g.ju)(4)} ${(0,g.ju)(8)}`,
                                            border: "1px solid",
                                            borderColor: "lights.20",
                                            borderRadius: (0, g.ju)(4),
                                            backgroundColor: "lights.10"
                                        },
                                        children: (0, E.jsxs)(W.A, {
                                            sx: {
                                                display: "flex",
                                                gap: (0, g.ju)(4)
                                            },
                                            children: [(0, E.jsx)(f.A, {
                                                variant: C.UM.BODY_3_BOLD,
                                                sx: {
                                                    color: "#040B0F"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: S.NN.sanitizeHtml(r(t) + v(r(t)))
                                                }
                                            }), (0, E.jsx)(f.A, {
                                                variant: C.UM.LABEL_1,
                                                sx: {
                                                    color: "darks.20"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: S.NN.sanitizeHtml(r(i) + v(r(i)))
                                                }
                                            })]
                                        })
                                    }, t + i)))
                                })]
                            }, t.name)))
                        })
                    });
                return (0, E.jsxs)(E.Fragment, {
                    children: [(0, E.jsx)(_.y, {
                        title: r("v3.tradingPairs.page.title"),
                        description: r("v3.tradingPairs.page.description")
                    }), (0, E.jsx)(w, {
                        onChange: l,
                        tabIndex: s,
                        tabs: n
                    }), (0, E.jsx)(j.A, {
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20"
                        }
                    }), (0, E.jsxs)(B.A, {
                        sx: {
                            "& .MuiTableCell-root": {
                                border: "none"
                            }
                        },
                        children: [n[s].path === m.pS.V3_RETAIL_INVESTORS && (0, E.jsxs)(E.Fragment, {
                            children: [(0, E.jsx)(R.u, {
                                title: r("v3.tradingPairs.brokerage.title"),
                                description: [r("v3.tradingPairs.retailInvestors.brokerage.description.one"), r("v3.tradingPairs.brokerage.description.two")],
                                children: (0, E.jsx)(D, {
                                    markets: o
                                })
                            }), (0, E.jsx)(R.u, {
                                title: r("v3.tradingPairs.exchange.title"),
                                description: 0 === d.length ? r("v3.tradingPairs.retailInvestors.exchange.unsupported.description") : void 0,
                                children: (0, E.jsx)(D, {
                                    markets: d
                                })
                            })]
                        }), n[s].path === m.pS.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES && (0, E.jsxs)(E.Fragment, {
                            children: [(0, E.jsx)(R.u, {
                                title: r("v3.tradingPairs.brokerage.title"),
                                description: (() => {
                                    const t = [r("v3.tradingPairs.professionalInvestorsAndCorporates.brokerage.description.one"), r("v3.tradingPairs.brokerage.description.two"), r("v3.tradingPairs.otc.USDTTRC.TON"), r("v3.tradingPairs.pi_tip")];
                                    return T("USDCTRC") && t.push(r("v3.tradingPairs.otc.USDCTRC")), T("CNH") && t.push(r("v3.tradingPairs.otc.CNH")), t
                                })(),
                                children: (0, E.jsx)(D, {
                                    markets: o
                                })
                            }), (0, E.jsx)(R.u, {
                                title: r("v3.tradingPairs.exchange.title"),
                                children: (0, E.jsx)(D, {
                                    markets: y
                                })
                            }), T("USDTTRC") && (0, E.jsx)(R.u, {
                                title: r(""),
                                children: (0, E.jsx)(f.A, {
                                    variant: C.UM.LABEL_2,
                                    dangerouslySetInnerHTML: {
                                        __html: S.NN.sanitizeHtml(r("coin.fund.warning.USDTTRC"))
                                    }
                                })
                            }), T("USDCTRC") && (0, E.jsx)(R.u, {
                                title: r(""),
                                children: (0, E.jsx)(f.A, {
                                    variant: C.UM.LABEL_2,
                                    dangerouslySetInnerHTML: {
                                        __html: S.NN.sanitizeHtml(r("coin.fund.warning.USDCTRC"))
                                    }
                                })
                            })]
                        })]
                    })]
                })
            }

            function Fe({
                pageType: t
            }) {
                const {
                    parsedConfig: i
                } = (0, K.Qp)(), {
                    i18n: {
                        resolvedLanguage: a
                    }
                } = (0, h.Bd)(), {
                    tabs: n,
                    tabIndex: s,
                    onChange: l
                } = function({
                    pageType: t
                }) {
                    const i = (0, u.Zp)(),
                        {
                            parsedConfig: a
                        } = (0, K.Qp)(),
                        {
                            t: r
                        } = (0, h.Bd)(),
                        n = (0, b.useMemo)((() => [{
                            pageType: [x.hI.V3_RETAIL_FEES, x.hI.V3_PI_FEES],
                            path: m.pS.V3_PAGES_RETAIL_FEES,
                            title: r("fees.page.title"),
                            visible: !0
                        }, {
                            pageType: [x.hI.V3_RETAIL_INVESTORS, x.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES],
                            path: m.pS.V3_RETAIL_INVESTORS,
                            title: r("v3.tradingPairs.page.title"),
                            visible: (null == a ? void 0 : a.site.enum) === F.Ob._OSLLC_COM
                        }].filter((t => t.visible))), [r, a]),
                        s = n.findIndex((i => i.pageType.includes(t))),
                        l = (0, b.useCallback)(((t, a) => {
                            i(m.GJ[n[a].path].path)
                        }), [i, n]);
                    return {
                        tabs: n,
                        tabIndex: s,
                        onChange: l
                    }
                }({
                    config: i,
                    language: a,
                    pageType: t
                });
                return (0, E.jsx)(r.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, g.ju)(16)
                    },
                    children: (0, E.jsx)(T.A, {
                        value: s,
                        onChange: l,
                        orientation: "vertical",
                        variant: "scrollable",
                        scrollButtons: "auto",
                        textColor: "inherit",
                        sx: {
                            minHeight: "unset",
                            "& .MuiTab-root": {
                                textTransform: "none",
                                padding: `${(0,g.ju)(12)} ${(0,g.ju)(16)}`,
                                borderRadius: `0 ${(0,g.ju)(4)} ${(0,g.ju)(4)} 0`,
                                minHeight: "unset"
                            },
                            "& .MuiTabs-indicator": {
                                display: "none"
                            },
                            "& .Mui-selected.MuiTab-root": {
                                backgroundColor: "#F2F4F5",
                                borderLeft: "3px solid #B3FF38",
                                marginRight: (0, g.ju)(16)
                            }
                        },
                        children: n.map(((t, i) => (0, E.jsx)(v.A, {
                            label: (0, E.jsx)(f.A, {
                                variant: s === i ? C.UM.LABEL_2_BOLD : C.UM.LABEL_2,
                                sx: {
                                    color: "#040B0F"
                                },
                                children: t.title
                            }),
                            sx: {
                                alignItems: "start"
                            }
                        }, i)))
                    })
                })
            }

            function He({
                pageType: t
            }) {
                const i = (0, n.A)(),
                    {
                        t: a
                    } = (0, h.Bd)(),
                    j = (0, u.Zp)(),
                    f = (0, p.GV)(y.dc),
                    S = (0, s.A)(i.breakpoints.down("md")),
                    [C, A] = (0, b.useState)(!1),
                    T = ((0, b.useCallback)((() => {
                        j(f ? m.GJ[m.pS.PORTFOLIO].path : m.GJ[m.pS.HOME].path)
                    }), [j, f]), (0, b.useCallback)((() => {
                        A(!C)
                    }), [C])),
                    v = (0, b.useCallback)((() => {
                        A(!1)
                    }), []);
                return (0, E.jsx)(r.A, {
                    sx: {
                        width: 1,
                        marginBottom: (0, g.ju)(10)
                    },
                    className: "v3-footer-pages-container",
                    children: (0, E.jsx)(l.A, {
                        theme: i,
                        children: (0, E.jsx)(o.A, {
                            sx: Object.assign({}, i.mixins.pageContainerWidthStyles, {
                                backgroundColor: "lights.5",
                                height: "100%",
                                [i.breakpoints.down("md")]: {
                                    paddingLeft: (0, g.ju)(24),
                                    paddingRight: (0, g.ju)(24)
                                },
                                padding: "20px 0",
                                minHeight: "calc(100vh - 260px)",
                                "@media (max-width: 767px)": {
                                    paddingRight: "0",
                                    width: "100%"
                                }
                            }),
                            maxWidth: "xl",
                            children: (0, E.jsxs)(d.Ay, {
                                "data-component-id": "grid-container",
                                container: !0,
                                spacing: S ? 0 : 2,
                                direction: S ? "column" : "row",
                                sx: {
                                    justifyContent: "",
                                    backgroundColor: "lights.5",
                                    "@media (max-width: 767px)": {
                                        paddingRight: "0",
                                        width: "100%"
                                    }
                                },
                                children: [(0, E.jsx)(d.Ay, {
                                    md: 2,
                                    sx: {
                                        borderRight: "1px solid #DADEE0"
                                    },
                                    children: !S && (0, E.jsx)(Fe, {
                                        pageType: t
                                    })
                                }), S && C && (0, E.jsxs)(r.A, {
                                    sx: {
                                        position: "fixed",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                        zIndex: 1300,
                                        display: "flex"
                                    },
                                    children: [(0, E.jsx)(r.A, {
                                        sx: {
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "100%",
                                            backgroundColor: "rgba(0, 0, 0, 0.5)"
                                        },
                                        onClick: v
                                    }), (0, E.jsx)(r.A, {
                                        sx: {
                                            position: "relative",
                                            width: (0, g.ju)(168),
                                            height: "100%",
                                            backgroundColor: "white",
                                            zIndex: 1301,
                                            overflowY: "auto"
                                        },
                                        children: (0, E.jsx)(r.A, {
                                            sx: {
                                                marginTop: (0, g.ju)(16)
                                            },
                                            children: (0, E.jsx)(Fe, {
                                                pageType: t
                                            })
                                        })
                                    })]
                                }), (0, E.jsxs)(d.Ay, {
                                    md: S ? 12 : 10,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, g.ju)(24),
                                        width: "100%",
                                        maxWidth: "100%",
                                        paddingLeft: S ? 0 : (0, g.ju)(48),
                                        paddingTop: S ? 0 : (0, g.ju)(28)
                                    },
                                    children: [S && (0, E.jsx)(r.A, {
                                        sx: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "flex-start",
                                            cursor: "pointer"
                                        },
                                        onClick: T,
                                        children: (0, E.jsx)(c.A, {
                                            component: "img",
                                            sx: {
                                                width: (0, g.ju)(24),
                                                height: (0, g.ju)(24)
                                            },
                                            image: "images/trade-menu.svg"
                                        })
                                    }), (t === x.hI.V3_RETAIL_FEES || t === x.hI.V3_PI_FEES) && (0, E.jsx)(ue, {
                                        pageType: t
                                    }), (t === x.hI.V3_RETAIL_INVESTORS || t === x.hI.V3_PROFESSIONAL_INVESTORS_AND_CORPORATES) && (0, E.jsx)(ke, {
                                        pageType: t
                                    }), t === x.hI.V3_API_REFERENCE && (0, E.jsx)(k, {
                                        pageType: t
                                    }), (t === x.hI.V3_LEGALS || t === x.hI.V3_RISK_DISCLOSURE || t === x.hI.V3_TOKEN_ADMISSION_AND_REMOVAL_RULES || t === x.hI.V3_PRIVACY_POLICY || t === x.hI.V3_TRADING_RULES || t === x.hI.V3_TERMS_CONDITIONS) && (0, E.jsx)(I, {
                                        pageType: t
                                    })]
                                })]
                            })
                        })
                    })
                })
            }
        }
    }
]);
//# sourceMappingURL=account-fees.557e7bfc16c4d2c4.js.map