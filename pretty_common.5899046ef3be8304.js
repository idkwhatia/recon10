try {
    ! function() {
        var r = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new r.Error).stack;
        n && (r._sentryDebugIds = r._sentryDebugIds || {}, r._sentryDebugIds[n] = "b0b7f3dd-3296-4078-935e-5bf2a4757eac", r._sentryDebugIdIdentifier = "sentry-dbid-b0b7f3dd-3296-4078-935e-5bf2a4757eac")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [76], {
        53159: (r, n, t) => {
            t.d(n, {
                P: () => c
            });
            var a = t(89598),
                i = t(86342),
                l = t(53731),
                o = t(7552),
                s = t(99024);

            function c({
                currencyStatic: r,
                defaultFiat: n,
                isRetail: t
            }) {
                const {
                    t: c
                } = (0, s.Bd)(), [d, u] = (0, o.useState)(!1), [f, m] = (0, o.useState)(""), [p, v] = (0, o.useState)([]), [h, y] = (0, o.useState)([]), [g, A] = (0, o.useState)([]), [b, x] = (0, o.useState)([]), [w, N] = (0, o.useState)(null), [$, S] = (0, o.useState)(!1), k = (0, o.useCallback)((n => null != r && r.currencies ? n.filter((n => {
                    const {
                        engineSettings: t
                    } = r.currencies[n] || {};
                    return t && t.displayEnabled && (t.depositsEnabled || t.withdrawalsEnabled)
                })).map((n => {
                    const t = r.currencies[n];
                    return {
                        currencyName: n,
                        currencyImg: t ? l.zH.getCcyIconUrl(n, t) : "/images/currencies/default.svg"
                    }
                })) : []), [null == r ? void 0 : r.currencies]), C = (0, o.useCallback)((() => u(!0)), []), j = (0, o.useCallback)((() => {
                    u(!1), m("")
                }), []), P = (0, o.useCallback)((() => {
                    v(g), y(b)
                }), [g, b]), D = (0, o.useCallback)((() => {
                    v(n && null != r && r.currencies[n].engineSettings.displayEnabled ? [{
                        currencyName: n,
                        currencyImg: `/images/currencies/fiat/${n}.svg`
                    }] : []), y([])
                }), [n, r]), T = (0, o.useCallback)((() => {
                    p.length === g.length ? v([]) : v(g)
                }), [g, p.length]), L = (0, o.useCallback)((() => {
                    h.length === b.length ? y([]) : y(b)
                }), [b, h.length]), M = (0, o.useCallback)((n => {
                    const t = null == r ? void 0 : r.currencies[n.currencyName].type,
                        {
                            currencyName: i
                        } = n;
                    t === a.ay.CRYPTO ? y(h.filter((r => r.currencyName === i)).length ? h.filter((r => r.currencyName !== i)) : [...h, n]) : v(p.filter((r => r.currencyName === i)).length ? p.filter((r => r.currencyName !== i)) : [...p, n])
                }), [null == r ? void 0 : r.currencies, h, p]), H = (0, o.useCallback)((r => {
                    m(r.target.value)
                }), []), I = (0, o.useMemo)((() => [...b, ...g].filter((r => {
                    const n = (c(`fees.currency.${r.currencyName}`) + ` (${r.currencyName})`).toLowerCase();
                    return n.includes(f.toLowerCase()) || n.includes(f.toLowerCase())
                }))), [b, g, f, c]);
                return (0, o.useEffect)((() => {
                    v(g), y(b)
                }), [g, b]), (0, o.useEffect)((() => {
                    S(!0), i.y.getAllFees(t).then((r => {
                        r && N(r.data[0])
                    })).finally((() => S(!1)))
                }), [t]), (0, o.useEffect)((() => {
                    w && (A(k(w.cashs)), x(k(w.coins)))
                }), [w, k]), {
                    allFees: w,
                    coin: b,
                    fiat: g,
                    filteredCurrency: I,
                    handleResetSelectedCurrency: D,
                    handleSearchChange: H,
                    handleSelectAllCoin: L,
                    handleSelectAllCurrency: P,
                    handleSelectAllFiat: T,
                    handleSelectCurrency: M,
                    isLoading: $,
                    isOpened: d,
                    onCloseSelector: j,
                    onShowSelector: C,
                    searchField: f,
                    selectedCoin: h,
                    selectedFiat: p
                }
            }
        },
        3363: (r, n, t) => {
            t.d(n, {
                O: () => s
            });
            var a = t(7552),
                i = t(99024),
                l = t(53731);
            const o = r => r.toLocaleString("en-US", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 8
            });

            function s({
                allFees: r,
                selectedCurrency: n,
                userInfo: t
            }) {
                const {
                    t: s
                } = (0, i.Bd)(), [c, d] = (0, a.useState)([]), [u, f] = (0, a.useState)([]), [m, p] = (0, a.useState)([]), [v, h] = (0, a.useState)([]), [y, g] = (0, a.useState)([]), [A, b] = (0, a.useState)([]), [x, w] = (0, a.useState)([]);
                return (0, a.useEffect)((() => {
                    r && Object.keys(null == r ? void 0 : r.fiatDeposit).length > 0 && n.selectedFiat.map((r => d([{
                        currency: 1 === n.selectedFiat.length ? `${s(`fees.currency.${r.currencyName}`)} (${r.currencyName})` : s("fees.currency.allFiat"),
                        payment: s("fees.label.notAvailable"),
                        fee: s("fees.label.notAvailable"),
                        min: s("fees.label.notAvailable"),
                        max: s("fees.label.notAvailable")
                    }]))), n.selectedCoin.length > 0 && f([{
                        currency: s("fees.currency.allCrypto"),
                        payment: s("fees.currency.walletDeposit"),
                        fee: s("fees.charge.free"),
                        min: s("fees.label.notApplicable"),
                        max: s("fees.label.nolimit")
                    }]), r && Object.keys(null == r ? void 0 : r.fiatWithdrawal).length > 0 && n.selectedFiat.map((r => h([{
                        currency: 1 === n.selectedFiat.length ? `${s(`fees.currency.${r.currencyName}`)} (${r.currencyName})` : s("fees.currency.allFiat"),
                        payment: s("fees.label.notAvailable"),
                        fee: s("fees.label.notAvailable"),
                        min: s("fees.label.notAvailable"),
                        max: s("fees.label.notAvailable")
                    }]))), g(n.selectedCoin.length > 0 ? n.selectedCoin.map((t => {
                        var a;
                        const i = r && (null == r ? void 0 : r.coinWithdrawal[t.currencyName].CRYPTOCOIN),
                            l = r ? null == r ? void 0 : r.coinWithdrawal[t.currencyName] : {},
                            o = l[Object.keys(l)[0]],
                            c = null != (a = null == o ? void 0 : o.networkFee) ? a : 0 + (null == o ? void 0 : o.feeAbs);
                        return {
                            currency: `${s(`fees.currency.${t.currencyName}`)} (${t.currencyName})`,
                            payment: n.selectedCoin[0].currencyName === t.currencyName ? s("fees.currency.walletWithdrawal") : "",
                            fee: 0 === (null == i ? void 0 : i.maxUnverified) ? s("fees.label.notAvailable") : c > 0 && (null == o ? void 0 : o.feePer) > 0 ? "" + (t.currencyName + "" + c + " + " + 100 * (null == o ? void 0 : o.feePer) + "%") : c > 0 && !((null == o ? void 0 : o.feePer) > 0) ? `${t.currencyName} ${c}` : !c && (null == o ? void 0 : o.feePer) > 0 ? 100 * (null == o ? void 0 : o.feePer) + "%" : (c || null != o && o.feePer, `${s("fees.charge.free")}`),
                            min: i && 0 === (null == i ? void 0 : i.maxUnverified) ? s("fees.label.notAvailable") : `${t.currencyName} ${null==i?void 0:i.min}`,
                            max: i && 0 === (null == i ? void 0 : i.maxUnverified) ? s("fees.label.notAvailable") : `${t.currencyName} ${null==i?void 0:i.maxUnverified}`
                        }
                    })) : [])
                }), [r, n, s]), (0, a.useEffect)((() => {
                    p(n.selectedFiat.map((n => {
                        const a = r ? null == r ? void 0 : r.fiatDeposit[n.currencyName] : {};
                        if (a) {
                            const r = [];
                            for (let $ = 0; $ < Object.entries(a).length; $++) {
                                var i, c, d, u, f, m, p, v, h, y, g, A, b, x, w, N;
                                const S = Object.keys(a)[$];
                                r.push({
                                    currency: $ > 0 ? "" : `${s(`fees.currency.${n.currencyName}`)} (${n.currencyName})`,
                                    payment: s(`fees.fundingType.${S}`),
                                    fee: (null == (i = a[S]) ? void 0 : i.feeAbs) > 0 && (null == (c = a[S]) ? void 0 : c.feePer) > 0 ? "" + (n.currencyName + "" + (null == (d = a[S]) ? void 0 : d.feeAbs) + " + " + l.DW.percent(100 * (null == (u = a[S]) ? void 0 : u.feePer), 0)) : (null == (f = a[S]) ? void 0 : f.feeAbs) > 0 && !((null == (m = a[S]) ? void 0 : m.feePer) > 0) ? `${n.currencyName} ${null==(p=a[S])?void 0:p.feeAbs}` : (null == (v = a[S]) || !v.feeAbs) && (null == (h = a[S]) ? void 0 : h.feePer) > 0 ? l.DW.percent(100 * (null == (y = a[S]) ? void 0 : y.feePer), 0) : null != (g = a[S]) && g.feeAbs || null != (A = a[S]) && A.feePer ? "" : `${s("fees.charge.free")}`,
                                    min: `${n.currencyName} ${o(null==(b=a[S])?void 0:b.min)}`,
                                    max: null != t && t.isPartner || null != t && t.isTrusted ? t.isTrusted && !t.isPartner ? `${n.currencyName} ${o(null==(w=a[S])?void 0:w.maxTrusted)}` : t.isPartner ? `${n.currencyName} ${o(null==(N=a[S])?void 0:N.maxPartner)}` : "" : `${n.currencyName} ${o(null==(x=a[S])?void 0:x.max)}`
                                })
                            }
                            return r
                        }
                        return []
                    })).flat()), b(n.selectedFiat.map((n => {
                        const a = r ? null == r ? void 0 : r.fiatWithdrawal[n.currencyName] : {};
                        if (a) {
                            const r = [];
                            for (let $ = 0; $ < Object.entries(a).length; $++) {
                                var i, c, d, u, f, m, p, v, h, y, g, A, b, x, w, N;
                                const S = Object.keys(a)[$];
                                r.push({
                                    currency: $ > 0 ? "" : `${s(`fees.currency.${n.currencyName}`)} (${n.currencyName})`,
                                    payment: s(`fees.fundingType.${S}`),
                                    fee: (null == (i = a[S]) ? void 0 : i.feeAbs) > 0 && (null == (c = a[S]) ? void 0 : c.feePer) > 0 ? "" + (n.currencyName + "" + (null == (d = a[S]) ? void 0 : d.feeAbs) + " + " + l.DW.percent(100 * (null == (u = a[S]) ? void 0 : u.feePer), 0)) : (null == (f = a[S]) ? void 0 : f.feeAbs) > 0 && !((null == (m = a[S]) ? void 0 : m.feePer) > 0) ? `${n.currencyName} ${null==(p=a[S])?void 0:p.feeAbs}` : (null == (v = a[S]) || !v.feeAbs) && (null == (h = a[S]) ? void 0 : h.feePer) > 0 ? l.DW.percent(100 * (null == (y = a[S]) ? void 0 : y.feePer), 0) : null != (g = a[S]) && g.feeAbs || null != (A = a[S]) && A.feePer ? "" : `${s("fees.charge.free")}`,
                                    min: `${n.currencyName} ${o(null==(b=a[S])?void 0:b.min)}`,
                                    max: null != t && t.isPartner || null != t && t.isTrusted ? t.isTrusted && !t.isPartner ? `${n.currencyName} ${o(null==(w=a[S])?void 0:w.maxTrusted)}` : t.isPartner ? `${n.currencyName} ${o(null==(N=a[S])?void 0:N.maxPartner)}` : "" : `${n.currencyName} ${o(null==(x=a[S])?void 0:x.max)}`
                                })
                            }
                            return r
                        }
                        return []
                    })).flat()), w(n.selectedCoin.length > 0 ? n.selectedCoin.map((n => {
                        var a, i, l, c, d;
                        const u = r && (null == r ? void 0 : r.coinWithdrawal[n.currencyName].CRYPTOCOIN),
                            f = r ? null == r ? void 0 : r.coinWithdrawal[n.currencyName] : {},
                            m = f[Object.keys(f)[0]],
                            p = null != (a = null == m ? void 0 : m.networkFee) ? a : 0 + (null == m ? void 0 : m.feeAbs);
                        return {
                            currency: `${s(`fees.currency.${n.currencyName}`)} (${n.currencyName})`,
                            payment: s("fees.currency.walletWithdrawal"),
                            fee: 0 === (null == u ? void 0 : u.maxVerified) ? s("fees.label.notAvailable") : p > 0 && (null == m ? void 0 : m.feePer) > 0 ? "" + (n.currencyName + "" + p + " + " + 100 * (null == m ? void 0 : m.feePer) + "%") : p > 0 && !((null == m ? void 0 : m.feePer) > 0) ? `${n.currencyName} ${p}` : !p && (null == m ? void 0 : m.feePer) > 0 ? 100 * (null == m ? void 0 : m.feePer) + "%" : (p || null != m && m.feePer, `${s("fees.charge.free")}`),
                            min: u && 0 === (null == u ? void 0 : u.maxVerified) ? s("fees.label.notAvailable") : `${n.currencyName} ${o(null!=(i=null==u?void 0:u.min)?i:0)}`,
                            max: u && 0 === (null == u ? void 0 : u.maxVerified) ? s("fees.label.notAvailable") : null != t && t.isPartner || null != t && t.isTrusted ? t.isTrusted && !t.isPartner ? `${n.currencyName} ${o(null!=(c=null==u?void 0:u.maxTrusted)?c:0)}` : t.isPartner ? `${n.currencyName} ${o(null!=(d=null==u?void 0:u.maxPartner)?d:0)}` : "" : `${n.currencyName} ${o(null!=(l=null==u?void 0:u.maxVerified)?l:0)}`
                        }
                    })) : [])
                }), [r, n, s, null == t ? void 0 : t.isPartner, null == t ? void 0 : t.isTrusted]), {
                    depositUnverifiedFiat: c,
                    depositCoin: u,
                    depositVerifiedFiat: m,
                    withdrawalUnverifiedFiat: v,
                    withdrawalUnverifiedCoin: y,
                    withdrawalVerifiedFiat: A,
                    withdrawalVerifiedCoin: x
                }
            }
        },
        67108: (r, n, t) => {
            t.d(n, {
                X: () => o
            });
            var a = t(48231),
                i = t(83611),
                l = t(69500);

            function o({
                children: r
            }) {
                const n = (0, a.A)();
                return (0, l.jsx)(i.A, {
                    sx: {
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        padding: n.spacing(4, 2),
                        boxSizing: "border-box"
                    },
                    children: (0, l.jsx)(i.A, {
                        sx: {
                            width: {
                                lg: 1300,
                                md: 990,
                                xs: "100%"
                            },
                            overflow: "scroll"
                        },
                        children: r
                    })
                })
            }
        },
        30915: (r, n, t) => {
            t.d(n, {
                s: () => l
            });
            var a = t(7552),
                i = t(72190);

            function l({
                language: r,
                pageType: n
            }) {
                const [t, l] = (0, a.useState)(!1), [o, s] = (0, a.useState)(null), [c, d] = (0, a.useState)(null);
                return (0, a.useEffect)((() => {
                    l(!0), i.QS.getPageHtml({
                        pageType: n,
                        language: r
                    }).then((r => {
                        r && (s(r.title), d(r.value)), l(!1)
                    })).catch((r => {
                        l(!1), console.error(r)
                    }))
                }), [r, n]), {
                    isLoading: t,
                    pageTitle: o,
                    pageContent: c
                }
            }
        },
        51681: (r, n, t) => {
            t.d(n, {
                u: () => h
            });
            var a = t(7552),
                i = t(48231),
                l = t(13475),
                o = t(82210),
                s = t(74556),
                c = t(93099),
                d = t(95637),
                u = t(53731),
                f = t(77875),
                m = t(9524),
                p = t(45281),
                v = t(69500);

            function h({
                title: r,
                description: n,
                children: t
            }) {
                const h = (0, i.A)(),
                    y = (0, l.A)(h.breakpoints.down("md")),
                    {
                        parsedConfig: g
                    } = (0, m.Qp)(),
                    A = (0, a.useMemo)((() => (null == g ? void 0 : g.site.enum) === p.Ob._OSLLC_COM), [g]);
                return (0, v.jsxs)(o.A, {
                    sx: y ? {
                        display: "flex",
                        gap: (0, u.ju)(10),
                        flexDirection: "column",
                        paddingBottom: (0, u.ju)(24)
                    } : {},
                    children: [(0, v.jsxs)(s.A, {
                        sx: {
                            width: y ? "auto" : (0, u.ju)(240),
                            maxWidth: y ? "none" : (0, u.ju)(240),
                            verticalAlign: "top",
                            padding: 0,
                            paddingBottom: y ? 0 : (0, u.ju)(24),
                            paddingRight: y ? 0 : (0, u.ju)(24)
                        },
                        children: [(0, v.jsx)(c.A, {
                            variant: d.UM.BODY_3_BOLD,
                            sx: {
                                color: "darks.40",
                                wordWrap: "break-word"
                            },
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(r)
                            }
                        }), n && (Array.isArray(n) ? (0, v.jsx)("ul", {
                            style: {
                                listStyleType: "disc",
                                paddingLeft: (0, u.ju)(20)
                            },
                            children: n.map(((r, n) => (0, v.jsx)("li", {
                                children: (0, v.jsx)(c.A, {
                                    variant: d.UM.LABEL_2,
                                    sx: {
                                        color: "darks.20",
                                        wordWrap: "break-word"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(r)
                                    }
                                })
                            }, n)))
                        }) : A ? null : (0, v.jsx)(c.A, {
                            variant: d.UM.LABEL_2,
                            sx: {
                                color: "darks.20",
                                wordWrap: "break-word",
                                wordBreak: "normal"
                            },
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(n)
                            }
                        }))]
                    }), (0, v.jsx)(s.A, {
                        sx: {
                            verticalAlign: "top",
                            padding: 0,
                            paddingBottom: y ? 0 : (0, u.ju)(24)
                        },
                        children: t
                    })]
                })
            }
        },
        22411: (r, n, t) => {
            t.d(n, {
                y: () => c
            });
            var a = t(47779),
                i = t(93099),
                l = t(95637),
                o = t(53731),
                s = t(69500);

            function c({
                title: r,
                description: n
            }) {
                return (0, s.jsxs)(a.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, o.ju)(8)
                    },
                    children: [(0, s.jsx)(i.A, {
                        variant: l.UM.HEADING_6,
                        sx: {
                            color: "darks.40"
                        },
                        children: r
                    }), (0, s.jsx)(i.A, {
                        variant: l.UM.BODY_3,
                        sx: {
                            maxWidth: "60%",
                            color: "darks.20"
                        },
                        children: n
                    })]
                })
            }
        },
        73813: (r, n, t) => {
            t.d(n, {
                $: () => m
            });
            var a = t(48231),
                i = t(83611),
                l = t(88440),
                o = t(93099),
                s = t(77875),
                c = t(23903),
                d = t(95637),
                u = t(99024),
                f = t(69500);

            function m({
                items: r,
                onRemove: n,
                isHeader: t = !1
            }) {
                const m = (0, a.A)(),
                    {
                        t: p
                    } = (0, u.Bd)();
                return (0, f.jsx)(i.A, {
                    "data-test-id": "notifications-list",
                    children: r.map((r => (0, f.jsxs)(i.A, {
                        sx: Object.assign({
                            alignItems: "center",
                            cursor: "default",
                            display: "flex",
                            padding: m.spacing(1, 0)
                        }, t ? {
                            background: "#161B1E"
                        } : {
                            "&:nth-of-type(odd)": {
                                backgroundColor: "common.notificationItem"
                            }
                        }),
                        children: [(0, f.jsx)(l.A, {
                            component: "img",
                            src: t ? "images/activity/CASH_DEPOSIT-white.svg" : "images/activity/CASH_DEPOSIT.svg",
                            sx: {
                                margin: 2,
                                maxHeight: 20,
                                width: 20
                            }
                        }), (0, f.jsxs)(i.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%"
                            },
                            children: [(0, f.jsxs)(i.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column"
                                },
                                children: [(0, f.jsx)(o.A, {
                                    variant: d.dL.H16_BOLD,
                                    sx: {
                                        pb: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: s.NN.sanitizeHtml(p(r.typeDescription))
                                    }
                                }), (0, f.jsx)(o.A, {
                                    variant: d.dL.H14,
                                    "data-test-id": "notifications-transaction-date",
                                    children: r.submittedDateTime
                                })]
                            }), (0, f.jsxs)(i.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end"
                                },
                                children: [(0, f.jsx)(o.A, {
                                    variant: d.dL.H16,
                                    sx: {
                                        color: "common.brightGreen",
                                        pb: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: s.NN.sanitizeHtml(`${r.depositNotifyamount} ${p("ccy.label."+r.ccy)}`)
                                    }
                                }), (0, f.jsx)(o.A, {
                                    variant: d.dL.H14,
                                    dangerouslySetInnerHTML: {
                                        __html: s.NN.sanitizeHtml(p(r.coinConfirmations ? "activity.table.confirms.label" : "activity.status.pending.label"))
                                    }
                                })]
                            })]
                        }), (0, f.jsx)(c.A, {
                            onClick: () => n(r.id),
                            sx: {
                                margin: 2,
                                cursor: "pointer"
                            }
                        })]
                    }, r.id)))
                })
            }
        },
        777: (r, n, t) => {
            t.d(n, {
                u: () => u
            });
            var a = t(83611),
                i = t(88440),
                l = t(93099),
                o = t(77875),
                s = t(95637),
                c = t(99024),
                d = t(69500);

            function u() {
                const {
                    t: r
                } = (0, c.Bd)();
                return (0, d.jsxs)(a.A, {
                    "data-test-id": "notifications-placeholder",
                    children: [(0, d.jsx)(a.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: (0, d.jsx)(i.A, {
                            component: "img",
                            sx: {
                                width: 100,
                                maxHeight: 100,
                                mt: 6,
                                mb: 3,
                                color: "grey.200"
                            },
                            image: "images/activity/no-notification.svg"
                        })
                    }), (0, d.jsx)(a.A, {
                        sx: {
                            mb: 6,
                            textAlign: "center"
                        },
                        children: (0, d.jsx)(l.A, {
                            variant: s.dL.BODY_14_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: o.NN.sanitizeHtml(r("notification.empty.message"))
                            }
                        })
                    })]
                })
            }
        },
        93405: (r, n, t) => {
            t.d(n, {
                E: () => s
            });
            var a = t(7552),
                i = t(60858),
                l = t(11030);
            const o = 1e4;

            function s(r = !1) {
                const [n, t] = (0, a.useState)([]);
                (0, a.useEffect)((() => {
                    r || i.p.getNotifications().then((r => {
                        const n = null == r ? void 0 : r.data[0];
                        t(n ? Object.values(n) : [])
                    }))
                }), [r]), (0, l.A)({
                    request: i.p.getNotifications,
                    interval: o,
                    onCacheUpdate: r => {
                        const n = null == r ? void 0 : r.data[0];
                        t(n ? Object.values(n) : [])
                    },
                    isNotificationPollingDisabled: r
                });
                const s = (0, a.useCallback)((r => {
                    i.p.removeNotification({
                        id: r
                    }).then((() => {
                        t(n.filter((n => n.id !== r)))
                    }))
                }), [n]);
                return {
                    notifications: n,
                    onRemove: s
                }
            }
        },
        57610: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"
                }), "Add");
            n.A = o
        },
        41898: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"
                }), "AttachMoney");
            n.A = o
        },
        35478: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"
                }), "BarChart");
            n.A = o
        },
        91318: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"
                }), "Menu");
            n.A = o
        },
        38130: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"
                }), "Refresh");
            n.A = o
        },
        23903: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "M7 11v2h10v-2H7zm5-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                }), "RemoveCircleOutline");
            n.A = o
        },
        25402: (r, n, t) => {
            var a = t(94105);
            n.A = void 0;
            var i = a(t(33380)),
                l = t(69500),
                o = (0, i.default)((0, l.jsx)("path", {
                    d: "m3.5 18.49 6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"
                }), "ShowChart");
            n.A = o
        },
        83023: (r, n, t) => {
            t.d(n, {
                Ay: () => k
            });
            var a = t(90024),
                i = t(89209),
                l = t(7552),
                o = t(45080),
                s = t(70799),
                c = t(27514),
                d = t(46983),
                u = t(48792),
                f = t(15622),
                m = t(48231),
                p = t(31049),
                v = t(51148),
                h = t(85693);

            function y(r) {
                return (0, h.Ay)("MuiDrawer", r)
            }(0, t(33761).A)("MuiDrawer", ["root", "docked", "paper", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
            var g = t(69500);
            const A = ["BackdropProps"],
                b = ["anchor", "BackdropProps", "children", "className", "elevation", "hideBackdrop", "ModalProps", "onClose", "open", "PaperProps", "SlideProps", "TransitionComponent", "transitionDuration", "variant"],
                x = (r, n) => {
                    const {
                        ownerState: t
                    } = r;
                    return [n.root, ("permanent" === t.variant || "persistent" === t.variant) && n.docked, n.modal]
                },
                w = (0, v.Ay)(c.A, {
                    name: "MuiDrawer",
                    slot: "Root",
                    overridesResolver: x
                })((({
                    theme: r
                }) => ({
                    zIndex: (r.vars || r).zIndex.drawer
                }))),
                N = (0, v.Ay)("div", {
                    shouldForwardProp: v.ep,
                    name: "MuiDrawer",
                    slot: "Docked",
                    skipVariantsResolver: !1,
                    overridesResolver: x
                })({
                    flex: "0 0 auto"
                }),
                $ = (0, v.Ay)(u.A, {
                    name: "MuiDrawer",
                    slot: "Paper",
                    overridesResolver: (r, n) => {
                        const {
                            ownerState: t
                        } = r;
                        return [n.paper, n[`paperAnchor${(0,f.A)(t.anchor)}`], "temporary" !== t.variant && n[`paperAnchorDocked${(0,f.A)(t.anchor)}`]]
                    }
                })((({
                    theme: r,
                    ownerState: n
                }) => (0, i.A)({
                    overflowY: "auto",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    flex: "1 0 auto",
                    zIndex: (r.vars || r).zIndex.drawer,
                    WebkitOverflowScrolling: "touch",
                    position: "fixed",
                    top: 0,
                    outline: 0
                }, "left" === n.anchor && {
                    left: 0
                }, "top" === n.anchor && {
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "auto",
                    maxHeight: "100%"
                }, "right" === n.anchor && {
                    right: 0
                }, "bottom" === n.anchor && {
                    top: "auto",
                    left: 0,
                    bottom: 0,
                    right: 0,
                    height: "auto",
                    maxHeight: "100%"
                }, "left" === n.anchor && "temporary" !== n.variant && {
                    borderRight: `1px solid ${(r.vars||r).palette.divider}`
                }, "top" === n.anchor && "temporary" !== n.variant && {
                    borderBottom: `1px solid ${(r.vars||r).palette.divider}`
                }, "right" === n.anchor && "temporary" !== n.variant && {
                    borderLeft: `1px solid ${(r.vars||r).palette.divider}`
                }, "bottom" === n.anchor && "temporary" !== n.variant && {
                    borderTop: `1px solid ${(r.vars||r).palette.divider}`
                }))),
                S = {
                    left: "right",
                    right: "left",
                    top: "down",
                    bottom: "up"
                };
            const k = l.forwardRef((function(r, n) {
                const t = (0, p.A)({
                        props: r,
                        name: "MuiDrawer"
                    }),
                    c = (0, m.A)(),
                    u = {
                        enter: c.transitions.duration.enteringScreen,
                        exit: c.transitions.duration.leavingScreen
                    },
                    {
                        anchor: v = "left",
                        BackdropProps: h,
                        children: x,
                        className: k,
                        elevation: C = 16,
                        hideBackdrop: j = !1,
                        ModalProps: {
                            BackdropProps: P
                        } = {},
                        onClose: D,
                        open: T = !1,
                        PaperProps: L = {},
                        SlideProps: M,
                        TransitionComponent: H = d.A,
                        transitionDuration: I = u,
                        variant: _ = "temporary"
                    } = t,
                    O = (0, a.A)(t.ModalProps, A),
                    R = (0, a.A)(t, b),
                    B = l.useRef(!1);
                l.useEffect((() => {
                    B.current = !0
                }), []);
                const E = function(r, n) {
                        return "rtl" === r.direction && function(r) {
                            return -1 !== ["left", "right"].indexOf(r)
                        }(n) ? S[n] : n
                    }(c, v),
                    z = v,
                    F = (0, i.A)({}, t, {
                        anchor: z,
                        elevation: C,
                        open: T,
                        variant: _
                    }, R),
                    W = (r => {
                        const {
                            classes: n,
                            anchor: t,
                            variant: a
                        } = r, i = {
                            root: ["root"],
                            docked: [("permanent" === a || "persistent" === a) && "docked"],
                            modal: ["modal"],
                            paper: ["paper", `paperAnchor${(0,f.A)(t)}`, "temporary" !== a && `paperAnchorDocked${(0,f.A)(t)}`]
                        };
                        return (0, s.A)(i, y, n)
                    })(F),
                    U = (0, g.jsx)($, (0, i.A)({
                        elevation: "temporary" === _ ? C : 0,
                        square: !0
                    }, L, {
                        className: (0, o.A)(W.paper, L.className),
                        ownerState: F,
                        children: x
                    }));
                if ("permanent" === _) return (0, g.jsx)(N, (0, i.A)({
                    className: (0, o.A)(W.root, W.docked, k),
                    ownerState: F,
                    ref: n
                }, R, {
                    children: U
                }));
                const V = (0, g.jsx)(H, (0, i.A)({
                    in: T,
                    direction: S[E],
                    timeout: I,
                    appear: B.current
                }, M, {
                    children: U
                }));
                return "persistent" === _ ? (0, g.jsx)(N, (0, i.A)({
                    className: (0, o.A)(W.root, W.docked, k),
                    ownerState: F,
                    ref: n
                }, R, {
                    children: V
                })) : (0, g.jsx)(w, (0, i.A)({
                    BackdropProps: (0, i.A)({}, h, P, {
                        transitionDuration: I
                    }),
                    className: (0, o.A)(W.root, W.modal, k),
                    open: T,
                    ownerState: F,
                    onClose: D,
                    hideBackdrop: j,
                    ref: n
                }, R, O, {
                    children: V
                }))
            }))
        },
        31723: (r, n, t) => {
            t.d(n, {
                A: () => y
            });
            var a = t(90024),
                i = t(89209),
                l = t(7552),
                o = t(37120),
                s = t(71958),
                c = t(11835),
                d = t(78745),
                u = t(51148),
                f = t(31049),
                m = t(69500);
            const p = ["component", "direction", "spacing", "divider", "children"];

            function v(r, n) {
                const t = l.Children.toArray(r).filter(Boolean);
                return t.reduce(((r, a, i) => (r.push(a), i < t.length - 1 && r.push(l.cloneElement(n, {
                    key: `separator-${i}`
                })), r)), [])
            }
            const h = (0, u.Ay)("div", {
                    name: "MuiStack",
                    slot: "Root",
                    overridesResolver: (r, n) => [n.root]
                })((({
                    ownerState: r,
                    theme: n
                }) => {
                    let t = (0, i.A)({
                        display: "flex"
                    }, (0, o.NI)({
                        theme: n
                    }, (0, o.kW)({
                        values: r.direction,
                        breakpoints: n.breakpoints.values
                    }), (r => ({
                        flexDirection: r
                    }))));
                    if (r.spacing) {
                        const a = (0, s.LX)(n),
                            i = Object.keys(n.breakpoints.values).reduce(((n, t) => (null == r.spacing[t] && null == r.direction[t] || (n[t] = !0), n)), {}),
                            l = (0, o.kW)({
                                values: r.direction,
                                base: i
                            }),
                            c = (0, o.kW)({
                                values: r.spacing,
                                base: i
                            }),
                            u = (n, t) => {
                                return {
                                    "& > :not(style) + :not(style)": {
                                        margin: 0,
                                        [`margin${i=t?l[t]:r.direction,{row:"Left","row-reverse":"Right",column:"Top","column-reverse":"Bottom"}[i]}`]: (0, s._W)(a, n)
                                    }
                                };
                                var i
                            };
                        t = (0, d.A)(t, (0, o.NI)({
                            theme: n
                        }, c, u))
                    }
                    return t
                })),
                y = l.forwardRef((function(r, n) {
                    const t = (0, f.A)({
                            props: r,
                            name: "MuiStack"
                        }),
                        l = (0, c.A)(t),
                        {
                            component: o = "div",
                            direction: s = "column",
                            spacing: d = 0,
                            divider: u,
                            children: y
                        } = l,
                        g = (0, a.A)(l, p),
                        A = {
                            direction: s,
                            spacing: d
                        };
                    return (0, m.jsx)(h, (0, i.A)({
                        as: o,
                        ownerState: A,
                        ref: n
                    }, g, {
                        children: u ? v(y, u) : y
                    }))
                }))
        },
        65823: (r, n, t) => {
            var a;
            t.d(n, {
                A: () => f
            });
            var i = new Uint8Array(16);

            function l() {
                if (!a && !(a = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" != typeof msCrypto && "function" == typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
                return a(i)
            }
            const o = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
            const s = function(r) {
                return "string" == typeof r && o.test(r)
            };
            for (var c = [], d = 0; d < 256; ++d) c.push((d + 256).toString(16).substr(1));
            const u = function(r) {
                var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    t = (c[r[n + 0]] + c[r[n + 1]] + c[r[n + 2]] + c[r[n + 3]] + "-" + c[r[n + 4]] + c[r[n + 5]] + "-" + c[r[n + 6]] + c[r[n + 7]] + "-" + c[r[n + 8]] + c[r[n + 9]] + "-" + c[r[n + 10]] + c[r[n + 11]] + c[r[n + 12]] + c[r[n + 13]] + c[r[n + 14]] + c[r[n + 15]]).toLowerCase();
                if (!s(t)) throw TypeError("Stringified UUID is invalid");
                return t
            };
            const f = function(r, n, t) {
                var a = (r = r || {}).random || (r.rng || l)();
                if (a[6] = 15 & a[6] | 64, a[8] = 63 & a[8] | 128, n) {
                    t = t || 0;
                    for (var i = 0; i < 16; ++i) n[t + i] = a[i];
                    return n
                }
                return u(a)
            }
        }
    }
]);
//# sourceMappingURL=common.5899046ef3be8304.js.map