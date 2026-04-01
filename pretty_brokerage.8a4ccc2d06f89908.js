try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            r = (new t.Error).stack;
        r && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[r] = "6654fac3-993a-4ad6-9c26-f27274de7e53", t._sentryDebugIdIdentifier = "sentry-dbid-6654fac3-993a-4ad6-9c26-f27274de7e53")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [773], {
        12880: (t, r, n) => {
            n.r(r), n.d(r, {
                default: () => Br
            });
            var a = n(76338),
                i = n(9524),
                s = n(13475),
                l = n(83611),
                o = n(45215),
                c = n(94144),
                d = n(15909),
                u = n(48231),
                m = n(93099),
                p = n(77875),
                g = n(99024),
                b = n(95637),
                x = n(10435),
                y = n(69500);

            function h() {
                const {
                    t
                } = (0, g.Bd)(), r = (0, u.A)(), n = (0, o.GV)(x.tk);
                return (0, y.jsx)(l.A, {
                    "data-test-id": "irfq-unverified-user-message",
                    sx: {
                        height: 1,
                        width: 1,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    },
                    children: (0, y.jsx)(l.A, {
                        sx: {
                            height: 500,
                            width: 1,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: r.palette.background.default,
                            border: `24px solid ${r.palette.background.home}`,
                            m: 2
                        },
                        children: (0, y.jsx)(m.A, {
                            sx: r.mixins.backgroundMessage,
                            variant: b.dL.BODY_14_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: p.NN.sanitizeHtml(t("simpletrade.fail.nopair.trading", {
                                    supportEmail: n
                                }))
                            }
                        })
                    })
                })
            }
            var v = n(7552),
                f = n(48792),
                C = n(84478),
                A = n(16084),
                S = n(5247),
                j = n(43450);

            function k() {
                const t = (0, u.A)(),
                    r = (0, s.A)(t.breakpoints.down("md")),
                    {
                        t: n
                    } = (0, g.Bd)(),
                    [a, i] = (0, v.useState)(!1);
                return (0, y.jsxs)(f.A, {
                    "data-test-id": "instructions",
                    sx: {
                        height: "fit-content",
                        width: {
                            md: 390,
                            lg: 560
                        },
                        p: 2,
                        my: 2,
                        ml: r ? 0 : 2
                    },
                    children: [(0, y.jsx)(C.A, {
                        variant: "text",
                        onClick: () => i((t => !t)),
                        sx: {
                            width: 1,
                            color: "primary.main"
                        },
                        endIcon: a ? (0, y.jsx)(S.A, {}) : (0, y.jsx)(j.A, {}),
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.CAPTION_20_LIGHT_UP,
                            children: n("heading.instructions.label")
                        })
                    }), (0, y.jsx)(A.A, {
                        orientation: "vertical",
                        in: !a,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            component: "ol",
                            sx: {
                                mt: 1,
                                color: "primary.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: p.NN.sanitizeHtml(n("help.instructions.buysell.text"))
                            }
                        })
                    })]
                })
            }
            var B = n(53731);

            function I() {
                const t = (0, o.jL)(),
                    r = (0, o.GV)(d.T0);
                return {
                    getUserLimitInfo: (0, v.useCallback)((() => null != r && r.uuid ? t((0, d.JC)(null == r ? void 0 : r.uuid)) : Promise.resolve()), [t, null == r ? void 0 : r.uuid])
                }
            }

            function T() {
                const {
                    t
                } = (0, g.Bd)(), r = (0, u.A)(), n = (0, s.A)(r.breakpoints.down("md")), i = (0, o.GV)(d.p6);
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        pt: n ? 2 : 3
                    },
                    children: [(0, y.jsx)(m.A, {
                        "data-test-id": "irfq-page-title",
                        component: "div",
                        variant: n ? b.dL.BODY_23_LIGHT_UP : b.dL.CAPTION_39_LIGHT_CAP,
                        sx: {
                            color: r.palette.grey[900]
                        },
                        children: t("transfer.funds.brokerage.label")
                    }), i && !n && (0, y.jsx)(a.iw, {})]
                })
            }
            var O = n(72281);
            var w = n(30611),
                E = n(80824),
                L = n(68638),
                D = n(24387),
                M = n(18483),
                R = n(89598);
            const V = 17;
            var U = n(45879),
                _ = n(41204),
                N = n.n(_),
                P = n(54240),
                G = n(67734),
                $ = n(60858),
                q = n(29589);
            const Y = 1e3,
                F = 5e3,
                H = 30,
                Q = 3;

            function W({
                activeCircularAnimation: t,
                basketCurrencies: r,
                setActiveCircularAnimation: n,
                brokerageRepeatedResponse: a,
                basketBrokerageRepeatedResponse: i,
                setBrokerageRepeatedResponse: s,
                setBrokerageQuoteError: l,
                setBasketBrokerageRepeatedResponse: c
            }) {
                const {
                    t: u
                } = (0, g.Bd)(), m = (0, o.jL)(), {
                    getUserLimitInfo: p
                } = I(), b = (0, o.GV)(d.zm), x = (0, o.GV)(d.Ez), y = (0, o.GV)(O.j$), h = (0, o.GV)(d.T0), f = (0, o.GV)(d.$u), {
                    watch: C,
                    setValue: A
                } = (0, E.xW)(), {
                    amount: S,
                    settlementCcy: j,
                    tradedCcy: k,
                    amountSelect: T,
                    action: w
                } = C(), [L, D] = (0, v.useState)(0), [R, V] = (0, v.useState)(null), [U, _] = (0, v.useState)(!1), [W, z] = (0, v.useState)(null), [X, J] = (0, v.useState)(!1), [Z, K] = (0, v.useState)(!1), [ee, te] = (0, v.useState)(H), [re, ne] = (0, v.useState)(ee), [ae, ie] = (0, v.useState)(0);
                (0, v.useEffect)((() => {
                    const t = setInterval((() => {
                        ie(0)
                    }), 5e3);
                    return () => clearInterval(t)
                }), [ae]);
                const se = (0, v.useCallback)(((t, r) => {
                        if (M.NZ.QUOTE_EXPIRED === r || M.NZ.INVALID_QUOTE_ID === r) l("simpletrade.error.QUOTE_EXPIRED");
                        else {
                            const r = t === M.by.RFS600001 ? "simpletrade.error.general.tryagain" : "simpletrade.error.general.notavailable",
                                n = "simpletrade.error.errorText." + t;
                            l(`${u(r)} ${t?`(${t}) ${u(n)===n?"":u(n)}`:""}`)
                        }
                        R && clearInterval(R), _(!1), n(!1)
                    }), [l, u, R, n]),
                    le = (0, v.useCallback)((t => {
                        if (!t) return se();
                        const {
                            buyTradedCurrency: r,
                            errorCode: n,
                            isPtsSufficient: a,
                            quotedSettlementCurrencyAmount: i,
                            quotedTradedCurrencyAmount: o,
                            responseCode: c,
                            timeToLive: d,
                            settlementCurrency: m,
                            tradedCurrency: p
                        } = t.data;
                        if (c === M.NZ.FULL_QUOTE) {
                            const r = Math.floor((null != d ? d : F) / Y) - 1;
                            te(r), ne(r), s(t), D(100)
                        } else if (c !== M.NZ.FULL_QUOTE && n) {
                            const t = n === M.by.RFS600001 ? "simpletrade.error.general.tryagain" : "simpletrade.error.general.notavailable",
                                r = "simpletrade.error.errorText." + n;
                            l(`${u(t)} (${n}) ${u(r)===r?"":u(r)}`)
                        } else c !== M.NZ.FULL_QUOTE && l(u("simpletrade.error.QUOTE_EXPIRED"));
                        if (!b || !x) return se();
                        const {
                            isPtsEnabled: g,
                            isByPassPrefunding: y
                        } = b, h = (null == f ? void 0 : f.accountClassification) === B.tM.RETAIL, v = x[p], C = x[m];
                        if (r) {
                            const t = h ? (null == C ? void 0 : C.brokerage) + (null == C ? void 0 : C.availableBalance) : null == C ? void 0 : C.brokerage,
                                r = t < Number(i),
                                n = !g && (N()(t) || r);
                            z(n ? "simpletrade.no.available.balance" : g && (!a && y || !a && r) ? "simpletrade.insufficient.limit" : null)
                        } else {
                            const t = h ? (null == v ? void 0 : v.brokerage) + (null == v ? void 0 : v.availableBalance) : null == v ? void 0 : v.brokerage,
                                r = t < Number(o),
                                n = !g && (N()(t) || r);
                            z(n ? "simpletrade.no.available.balance" : g && (!a && y || !a && r) ? "simpletrade.insufficient.limit" : null)
                        }
                        J(!1)
                    }), [b, x, null == f ? void 0 : f.accountClassification, se, s, l, u]),
                    oe = (0, v.useCallback)((t => {
                        if (!t) return se();
                        const {
                            isPtsSufficient: r,
                            quoteResponses: n,
                            responseCode: a,
                            timeToLive: i
                        } = t.data;
                        if (t.status && n.length > 0) {
                            const r = Math.floor((null != i ? i : F) / Y) - 1;
                            te(r), ne(r), c(t), D(100)
                        } else a !== M.NZ.FULL_QUOTE && l(u("simpletrade.error.QUOTE_EXPIRED"));
                        if (!b || !x) return se();
                        const {
                            isPtsEnabled: s,
                            isByPassPrefunding: o
                        } = b;
                        if (w === M.O8.BUY) {
                            var d;
                            const t = n.map((t => {
                                    var r;
                                    return null != (r = t.quotedSettlementCurrencyAmount) ? r : 0
                                })).reduce(((t, r) => t + r), 0),
                                {
                                    settlementCurrency: a
                                } = n[0],
                                i = null == (d = x[a]) ? void 0 : d.brokerage,
                                l = i < t,
                                c = !s && (N()(i) || l) || s && (!r && o || !r && l);
                            z(c ? "simpletrade.no.available.balance" : null)
                        } else z(n.every((t => {
                            var n;
                            const a = null == (n = x[t.tradedCurrency]) ? void 0 : n.brokerage,
                                i = a < Number(t.quotedTradedCurrencyAmount);
                            return !s && (N()(a) || i) || s && (!r && o || !r && i)
                        })) ? "simpletrade.no.available.balance" : null);
                        J(!1)
                    }), [w, se, b, c, l, u, x]),
                    ce = (0, v.useCallback)((t => {
                        var r, n;
                        const {
                            status: a,
                            data: i
                        } = t;
                        var s, o, c;
                        if (null != i && null != (r = i.error) && r.errors)
                            if (null != i && null != (s = i.error) && null != (s = s.errors) && s.tradedCurrencyAmount) l(u(null == i || null == (o = i.error) || null == (o = o.errors) || null == (o = o.tradedCurrencyAmount) ? void 0 : o.i18n, null == i || null == (c = i.error) || null == (c = c.errors) || null == (c = c.tradedCurrencyAmount) ? void 0 : c.params));
                            else if (i.error.errors.settlementCurrencyAmount) {
                            var d, m;
                            l(u(null == i || null == (d = i.error) || null == (d = d.errors) || null == (d = d.settlementCurrencyAmount) ? void 0 : d.i18n, null == i || null == (m = i.error) || null == (m = m.errors) || null == (m = m.settlementCurrencyAmount) ? void 0 : m.params))
                        } else l(u("simpletrade.error.QUOTE_EXPIRED"));
                        else if (null != i && null != (n = i.error) && n.i18n) {
                            var p, g;
                            l(u(null == i || null == (p = i.error) ? void 0 : p.i18n, null == (g = i.error) ? void 0 : g.params))
                        } else {
                            let t = "simpletrade.error.general.notavailable";
                            const r = a ? `(${a})` : "";
                            400 === a ? t = "simpletrade.error.general.somethingwrong" : 401 === a ? t = "simpletrade.error.general.logoutloginmessage" : 403 === a && (t = "simpletrade.error.general.sessionexpired"), l(`${u(t)} ${r}`)
                        }
                    }), [l, u]),
                    de = (0, v.useCallback)((t => r => {
                        clearInterval(t), V(null), ce(r), J(!1)
                    }), [ce]),
                    ue = (0, v.useMemo)((() => u("ccy.label.BasketTop3")), [u]),
                    me = (0, v.useCallback)((t => {
                        const n = !(null == h || !h.uuid),
                            a = !(null == h || !h.ownerUuid);
                        if (n && a) {
                            if (k === ue && w && x && j) J(!0), G.r.basketTrade({
                                accountGroupUuid: h.uuid,
                                userUuid: h.ownerUuid,
                                basketSettlementCurrency: j,
                                side: w,
                                isInvoice: !1,
                                basketRequests: r.slice(0, Q).filter((t => {
                                    var r, n;
                                    return (null == y || null == (r = y.currencyPairs[`${t}${j}`]) ? void 0 : r.simpleTradeEnabled) && (w !== M.O8.SELL || (null == (n = x[t]) ? void 0 : n.balance))
                                })).map((t => ({
                                    tradedCurrency: t
                                }))),
                                basketSettlementCurrencyAmount: Number(S)
                            }).then(oe).catch(de(t)).finally((() => {
                                p()
                            }));
                            else if (k && j) {
                                var i;
                                J(!0);
                                const r = w === M.O8.BUY ? j : k;
                                var s;
                                if (0 === ae && (null == f ? void 0 : f.accountClassification) === B.tM.RETAIL && x && (null == (i = x[r]) ? void 0 : i.availableBalance) > 0) ie((t => t + 1)), $.p.submitTransferFundsForm({
                                    from: P.zX.AVAILABLE,
                                    to: P.zX.BROKERAGE,
                                    amount: x[r].availableBalance.toString(),
                                    ccy: r,
                                    accountGroupUuid: null != (s = null == h ? void 0 : h.uuid) ? s : ""
                                }).catch();
                                G.r.simpleTrade(Object.assign({
                                    accountGroupUuid: h.uuid,
                                    userUuid: h.ownerUuid,
                                    tradedCurrency: k,
                                    settlementCurrency: j,
                                    isInvoice: !1,
                                    side: w
                                }, T === k ? {
                                    tradedCurrencyAmount: Number(S)
                                } : {
                                    settlementCurrencyAmount: Number(S)
                                })).then(le).catch(de(t)).finally((() => {
                                    p()
                                }))
                            }
                        } else de(t)({
                            status: 400
                        })
                    }), [null == h ? void 0 : h.uuid, null == h ? void 0 : h.ownerUuid, k, ue, w, x, j, de, r, S, oe, null == y ? void 0 : y.currencyPairs, p, ae, null == f ? void 0 : f.accountClassification, T, le]);
                (0, v.useEffect)((() => {
                    J(!0)
                }), []), (0, v.useEffect)((() => {
                    let r;
                    return t ? (r = setInterval((() => {
                        const t = re > 0 ? re - 1 : 0;
                        L > 0 ? (D(t / ee * 100), ne(t)) : U || me(r)
                    }), Y), r || V(r)) : R && (V(null), D(0), clearInterval(R)), () => {
                        clearInterval(r), V(null)
                    }
                }), [t, R, re, L, me, U, ee]);
                const pe = (0, v.useCallback)((() => {
                        _(!1), n(!1), A("amount", "")
                    }), [_, n, A]),
                    ge = (0, v.useCallback)((t => {
                        ce(t), R && clearInterval(R), _(!1), n(!1)
                    }), [ce, R, n]),
                    be = (0, v.useCallback)((async () => {
                        var t;
                        const r = await q.iR.getUserMonetaryAccounts({
                            subaccountUuid: null == h ? void 0 : h.uuid,
                            limit: 1
                        });
                        m((0, d.ie)(null != (t = null == r ? void 0 : r.accountGroupsData.accountGroups[0]) ? t : null))
                    }), [m, h]),
                    xe = (0, v.useCallback)((() => {
                        var t;
                        const r = !(null == h || !h.uuid),
                            n = !(null == h || !h.ownerUuid);
                        r && n ? null != a && null != (t = a.data) && t.quoteId && (K(!0), G.r.postConfirmQuote({
                            quoteId: a.data.quoteId,
                            accountGroupUuid: h.uuid,
                            userUuid: h.ownerUuid
                        }).then((t => {
                            (null == t ? void 0 : t.data.responseCode) === M.NZ.EXECUTED ? (z(null), be().finally((() => {
                                _(!0), K(!1), R && clearInterval(R)
                            }))) : null != t && t.data.errorCode && null != t && t.data.responseCode ? se(null == t ? void 0 : t.data.errorCode, null == t ? void 0 : t.data.responseCode) : se()
                        })).catch((t => ge(t)))) : se()
                    }), [a, R, se, ge, null == h ? void 0 : h.uuid, null == h ? void 0 : h.ownerUuid, be]),
                    ye = (0, v.useCallback)((() => {
                        var t;
                        null != i && i.data.quoteResponses && (K(!0), G.r.postBasketConfirmQuote({
                            basketRequests: i.data.quoteResponses.map((t => {
                                var r;
                                return {
                                    quoteId: null != (r = t.quoteId) ? r : ""
                                }
                            })),
                            accountGroupUuid: null != (t = null == h ? void 0 : h.uuid) ? t : ""
                        }).then((t => {
                            null != t && t.data && t.data.every((t => t.responseCode === M.NZ.EXECUTED)) ? (z(null), be().finally((() => {
                                _(!0), K(!1), R && clearInterval(R)
                            }))) : se()
                        })).catch((t => ge(t))))
                    }), [i, R, se, ge, h, be]);
                return {
                    circularAnimationInterval: R,
                    confirmBasketSaveQuote: ye,
                    confirmRequestInProgress: Z,
                    confirmSaveQuote: xe,
                    confirmSaveQuoteBtnState: W,
                    isIRFQ3: ue,
                    progressTime: re,
                    requestCircularProgressValue: L,
                    requestLoading: X,
                    resetTradeForm: pe,
                    setRequestCircularProgressValue: D,
                    setSuccessTradeMsgState: _,
                    successTradeMsgState: U
                }
            }
            var z = n(35181);

            function X({
                resetTradeForm: t
            }) {
                const r = (0, u.A)(),
                    {
                        t: n
                    } = (0, g.Bd)(),
                    a = (0, o.GV)(x.Wb);
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center"
                    },
                    children: [(0, y.jsx)(l.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: (0, y.jsx)(z.A, {
                            sx: {
                                fontSize: "3rem",
                                color: r.palette.grey[700]
                            }
                        })
                    }), (0, y.jsx)(m.A, {
                        sx: {
                            color: r.palette.primary.main,
                            margin: r.spacing(1, 0, 2, 0),
                            textAlign: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: p.NN.sanitizeHtml(n("simpletrade.countdown.orderplaced.message", {
                                brand: a
                            }))
                        }
                    }), (0, y.jsx)(C.A, {
                        onClick: t,
                        sx: {
                            display: "block",
                            backgroundColor: r.palette.grey[700],
                            width: "100%",
                            color: "common.emailButtonText",
                            "&:hover": {
                                backgroundColor: r.palette.grey[600]
                            }
                        },
                        children: n("button.ok.label")
                    })]
                })
            }
            var J = n(22122),
                Z = n(4629),
                K = n(82210),
                ee = n(74556);

            function te({
                brokerageRepeatedResponse: t
            }) {
                const {
                    t: r
                } = (0, g.Bd)(), n = (0, o.GV)(O.j$), {
                    watch: a
                } = (0, E.xW)(), {
                    action: i,
                    tradedCcy: s,
                    settlementCcy: l
                } = a();
                if (null == t || !t.data) return null;
                const {
                    quotedTradedCurrencyAmount: c = 0,
                    quotedSettlementCurrencyAmount: d = 0,
                    retailRateInSettlementCurrency: u = 0
                } = t.data, m = B.DW.convertToFormattedNumber(c, null == n ? void 0 : n.currencies[s].decimals), p = B.DW.convertToFormattedNumber(d, null == n ? void 0 : n.currencies[l].decimals), b = B.DW.convertToFormattedNumber(u, null == n ? void 0 : n.currencyPairs[`${s}${l}`].priceDecimals);
                return (0, y.jsx)(J.A, {
                    children: (0, y.jsxs)(Z.A, {
                        children: [(0, y.jsxs)(K.A, {
                            children: [(0, y.jsx)(ee.A, {
                                children: r(i === M.O8.BUY ? "simpletrade.countdown.buy.label" : "simpletrade.countdown.receive.label")
                            }), (0, y.jsx)(ee.A, {
                                children: i === M.O8.BUY ? m : p
                            }), (0, y.jsx)(ee.A, {
                                children: r(`ccy.label.${i===M.O8.BUY?s:l}`)
                            })]
                        }), (0, y.jsxs)(K.A, {
                            children: [(0, y.jsx)(ee.A, {
                                children: r("simpletrade.countdown.price.label")
                            }), (0, y.jsx)(ee.A, {
                                children: b
                            }), (0, y.jsx)(ee.A, {
                                children: r(`ccy.label.${l}`)
                            })]
                        }), (0, y.jsxs)(K.A, {
                            children: [(0, y.jsx)(ee.A, {
                                children: r(i === M.O8.BUY ? "simpletrade.countdown.pay.label" : "simpletrade.countdown.sell.label")
                            }), (0, y.jsx)(ee.A, {
                                children: i === M.O8.BUY ? p : m
                            }), (0, y.jsx)(ee.A, {
                                children: r(`ccy.label.${i===M.O8.BUY?l:s}`)
                            })]
                        })]
                    })
                })
            }
            var re = n(97293);

            function ne({
                basketBrokerageRepeatedResponse: t
            }) {
                var r, n;
                const {
                    t: a
                } = (0, g.Bd)(), i = (0, o.GV)(O.j$), {
                    watch: s
                } = (0, E.xW)(), l = s("action") === M.O8.BUY ? "simpletrade.countdown.buy.label" : "simpletrade.countdown.receive.label", c = null != (r = `ccy.label.${null==t||null==(n=t.data.quoteResponses[0])?void 0:n.settlementCurrency}`) ? r : "";
                return (0, y.jsxs)(J.A, {
                    children: [(0, y.jsx)(re.A, {
                        children: (0, y.jsxs)(K.A, {
                            children: [(0, y.jsx)(ee.A, {
                                children: a("simpletrade.label.digitalAssets")
                            }), (0, y.jsx)(ee.A, {
                                children: a(l)
                            }), (0, y.jsx)(ee.A, {
                                children: `${a("simpletrade.countdown.price.label")} ${a(c)}`
                            }), (0, y.jsx)(ee.A, {
                                children: `${a(l)} ${a(c)}`
                            })]
                        })
                    }), (0, y.jsx)(Z.A, {
                        children: null == t ? void 0 : t.data.quoteResponses.map((t => {
                            var r, n, s;
                            return (0, y.jsxs)(K.A, {
                                children: [(0, y.jsx)(ee.A, {
                                    children: a(`ccy.label.${t.tradedCurrency}`)
                                }), (0, y.jsx)(ee.A, {
                                    children: B.DW.convertToFormattedNumber(null != (r = t.quotedTradedCurrencyAmount) ? r : 0, null == i ? void 0 : i.currencies[t.tradedCurrency].decimals)
                                }), (0, y.jsx)(ee.A, {
                                    children: B.DW.convertToFormattedNumber(null != (n = t.retailRateInSettlementCurrency) ? n : 0, null == i ? void 0 : i.currencyPairs[`${t.tradedCurrency}${t.settlementCurrency}`].priceDecimals)
                                }), (0, y.jsx)(ee.A, {
                                    children: B.DW.convertToFormattedNumber(null != (s = t.quotedSettlementCurrencyAmount) ? s : 0, null == i ? void 0 : i.currencies[t.settlementCurrency].decimals)
                                })]
                            }, t.quoteId)
                        }))
                    })]
                })
            }

            function ae({
                activeCircularAnimation: t,
                basketBrokerageRepeatedResponse: r,
                brokerageRepeatedResponse: n,
                setActiveCircularAnimation: a,
                setBasketBrokerageRepeatedResponse: i,
                setBrokerageQuoteError: d,
                setBrokerageRepeatedResponse: p
            }) {
                const {
                    t: x
                } = (0, g.Bd)(), h = (0, u.A)(), {
                    watch: v
                } = (0, E.xW)(), f = (0, s.A)(h.breakpoints.down("md")), A = (0, o.GV)(c.xk), {
                    circularAnimationInterval: S,
                    confirmBasketSaveQuote: j,
                    confirmRequestInProgress: k,
                    confirmSaveQuote: I,
                    progressTime: T,
                    confirmSaveQuoteBtnState: O,
                    isIRFQ3: w,
                    requestCircularProgressValue: L,
                    requestLoading: D,
                    resetTradeForm: M,
                    setRequestCircularProgressValue: R,
                    successTradeMsgState: V
                } = W({
                    activeCircularAnimation: t,
                    basketBrokerageRepeatedResponse: r,
                    basketCurrencies: A,
                    brokerageRepeatedResponse: n,
                    setActiveCircularAnimation: a,
                    setBasketBrokerageRepeatedResponse: i,
                    setBrokerageQuoteError: d,
                    setBrokerageRepeatedResponse: p
                }), {
                    tradedCcy: _,
                    amountSelect: N
                } = v();
                return V ? (0, y.jsx)(X, {
                    resetTradeForm: M
                }) : D || k ? (0, y.jsx)(l.A, {
                    sx: {
                        minHeight: 400,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    },
                    children: (0, y.jsx)(U.A, {
                        size: 80
                    })
                }) : (0, y.jsxs)(l.A, {
                    sx: {
                        padding: h.spacing(1, 2)
                    },
                    children: [(0, y.jsxs)(l.A, {
                        sx: _ === w || f ? {
                            display: "flex",
                            flexDirection: "column-reverse",
                            justifyContent: "center"
                        } : {
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: [_ === w && r && (null == r ? void 0 : r.data.quoteResponses.length) < Q && (0, y.jsx)(m.A, {
                            "data-test-id": "error-container",
                            variant: b.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "common.red"
                            },
                            children: x("simpletrade.warning.basket.quote.incomplete")
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                flexGrow: 1,
                                margin: h.spacing(4, 0, 8)
                            },
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_BOLD,
                                sx: {
                                    marginBottom: 2
                                },
                                children: x("simpletrade.countdown.timetolift.label")
                            }), (0, y.jsxs)(l.A, {
                                sx: {
                                    position: "relative"
                                },
                                children: [(0, y.jsx)(U.A, {
                                    size: 150,
                                    color: "primary",
                                    variant: "determinate",
                                    value: L
                                }), (0, y.jsx)(m.A, {
                                    sx: {
                                        width: 150,
                                        height: 150,
                                        top: 0,
                                        left: 0,
                                        bottom: 0,
                                        right: 0,
                                        position: "absolute",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    },
                                    variant: b.dL.H40_BOLD,
                                    color: "primary",
                                    component: "div",
                                    children: B.DW.numWithLeadZero(T, 2)
                                })]
                            })]
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                flexGrow: 1
                            },
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_BOLD,
                                sx: {
                                    color: O ? "common.red" : "primary.main"
                                },
                                children: x(O || "simpletrade.countdown.pending.message")
                            }), _ === w ? (0, y.jsx)(ne, {
                                basketBrokerageRepeatedResponse: r
                            }) : (0, y.jsx)(te, {
                                brokerageRepeatedResponse: n
                            })]
                        })]
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, y.jsx)(C.A, {
                            sx: {
                                display: "block",
                                backgroundColor: "grey.700",
                                color: "common.headerText",
                                margin: h.spacing(2, 0),
                                "&:hover": {
                                    backgroundColor: "grey.600"
                                }
                            },
                            disabled: !!O,
                            onClick: () => {
                                N === w ? j() : I()
                            },
                            children: x("button.confirm.label")
                        }), (0, y.jsx)(C.A, {
                            sx: {
                                display: "block",
                                backgroundColor: "grey.400",
                                color: "common.pageText",
                                "&:hover": {
                                    backgroundColor: "grey.300"
                                }
                            },
                            onClick: () => {
                                a(!1), R(0), S && clearInterval(S)
                            },
                            children: x("button.cancel.label")
                        })]
                    })]
                })
            }

            function ie({
                defaultTradedCcy: t,
                digitalAssetsList: r,
                setProvidedTradedCcy: n
            }) {
                const {
                    t: a
                } = (0, g.Bd)(), i = (0, u.A)(), s = (0, o.GV)(c.xk), p = (0, o.GV)(O.j$), x = (0, o.GV)(c.H1), h = (0, o.GV)(d.Ez), f = (0, o.GV)(c.v8), {
                    activeCircularAnimation: A,
                    basketBrokerageRepeatedResponse: S,
                    amountPlaceholder: j,
                    brokerageQuoteError: k,
                    brokerageRepeatedResponse: I,
                    isIRFQ3: T,
                    formMethods: U,
                    onSubmit: _,
                    setActiveCircularAnimation: N,
                    setBasketBrokerageRepeatedResponse: P,
                    setBrokerageQuoteError: G,
                    setBrokerageRepeatedResponse: $,
                    settlementCurrencies: q,
                    validateAmount: Y,
                    decimalPrecision: F
                } = function({
                    currencyStatic: t,
                    defaultTradedCcy: r = null,
                    setProvidedTradedCcy: n,
                    tradedCurrenciesList: a,
                    userAccounts: i,
                    brokerageConfig: s
                }) {
                    const {
                        t: l
                    } = (0, g.Bd)(), [o, c] = (0, v.useState)(), [d, u] = (0, v.useState)(), [m, p] = (0, v.useState)(!1), [b, x] = (0, v.useState)(null), y = (0, v.useCallback)((async () => {
                        x(null), p(!0)
                    }), []), h = (0, v.useCallback)((r => {
                        var n, i;
                        const l = null != (n = null == a ? void 0 : a.filter((t => t.traded === r)).map((t => t.settlement))) ? n : [];
                        return Object.keys(null != (i = null == t ? void 0 : t.currencies) ? i : {}).filter((t => l.includes(t))).filter((r => {
                            var n, a;
                            if (!t) return !1;
                            const i = null == (n = t.currencies[r]) ? void 0 : n.riskLevelValue;
                            return !i || (null != (a = null == s ? void 0 : s.riskProfileLevel) ? a : 0) >= i
                        })).sort(((t, r) => t === R.$X.USD ? -1 : r === R.$X.USD ? 1 : 0))
                    }), [null == s ? void 0 : s.riskProfileLevel, t, a]), f = (0, v.useMemo)((() => {
                        var t;
                        const n = null != r ? r : R.$X.BTC;
                        return {
                            action: M.O8.BUY,
                            amount: "",
                            amountSelect: null != r ? r : R.$X.USD,
                            settlementCcy: null != (t = h(n)[0]) ? t : R.$X.USD,
                            tradedCcy: n
                        }
                    }), [r, h]), C = (0, E.mN)({
                        defaultValues: f,
                        mode: "onChange"
                    }), {
                        watch: A,
                        setValue: S
                    } = C, {
                        action: j,
                        amountSelect: k,
                        amount: I,
                        tradedCcy: T,
                        settlementCcy: O
                    } = A(), w = (0, v.useMemo)((() => l("ccy.label.BasketTop3")), [l]), L = (0, v.useMemo)((() => {
                        let r, n = "",
                            s = 0;
                        const l = null == a ? void 0 : a.find((t => t.traded === T && t.settlement === O));
                        if (T === w && i && O) {
                            var o, c, d, u;
                            const a = "USDT-ERC20" === O ? R.$X.USDT : O;
                            s = null != (o = null == t || null == (c = t.currencies[a]) ? void 0 : c.decimals) ? o : 0, n = null != (d = i[a]) && d.brokerage ? `0 - ${B.DW.convertToFormattedNumber(null==(u=i[a])?void 0:u.brokerage,null==t?void 0:t.currencies[a].decimals)}` : "0", r = 0
                        } else if (l) {
                            var m, p;
                            s = (null == t || null == (m = t.currencies[k]) ? void 0 : m.type) === R.ay.CRYPTO ? 8 : 2;
                            const a = k === T ? "tradedCcyRange" : "settlementCcyRange",
                                o = l.tradeRange.wallet[j][a];
                            r = Number(o.min);
                            const c = Number(o.max);
                            n = i && (!i[T] || 0 === (null == (p = i[T]) ? void 0 : p.brokerage)) && j === M.O8.SELL || c < r ? B.DW.convertToFormattedNumber(0, s) : `${B.DW.convertToFormattedNumber(Number(o.min),s)} - ${B.DW.convertToFormattedNumber(Number(o.max),s)}`
                        }
                        return {
                            placeholder: n,
                            decimalPrecision: s,
                            validation: {
                                min: r,
                                maxLength: V
                            }
                        }
                    }), [j, k, null == t ? void 0 : t.currencies, w, O, T, a, i]), D = (0, v.useMemo)((() => h(T).map((t => ({
                        textKey: null != t ? t : "",
                        value: null != t ? t : "",
                        disabled: !1
                    })))), [h, T]), U = (0, v.useCallback)((t => {
                        var r;
                        const n = null != (r = L.validation.min) ? r : 0;
                        return Number(t) >= n || l("validation.error.minSize.notmet", {
                            param0: n
                        })
                    }), [L, l]);
                    return (0, v.useEffect)((() => {
                        var t;
                        n(T), S("amountSelect", T), S("settlementCcy", null != (t = h(T)[0]) ? t : R.$X.USD), p(!1)
                    }), [h, T, S, n]), (0, v.useEffect)((() => {
                        b && !I && (x(null), p(!1))
                    }), [I, b]), (0, v.useEffect)((() => {
                        (T || O || k || j) && (x(null), p(!1))
                    }), [T, O, k, j]), {
                        activeCircularAnimation: m,
                        basketBrokerageRepeatedResponse: d,
                        amountPlaceholder: L.placeholder,
                        decimalPrecision: L.decimalPrecision,
                        brokerageQuoteError: b,
                        brokerageRepeatedResponse: o,
                        isIRFQ3: w,
                        formMethods: C,
                        onSubmit: y,
                        setActiveCircularAnimation: p,
                        setBasketBrokerageRepeatedResponse: u,
                        setBrokerageQuoteError: x,
                        setBrokerageRepeatedResponse: c,
                        settlementCurrencies: D,
                        validateAmount: U
                    }
                }({
                    basketCurrencies: s,
                    currencyStatic: p,
                    defaultTradedCcy: t,
                    setProvidedTradedCcy: n,
                    tradedCurrenciesList: x,
                    userAccounts: h,
                    brokerageConfig: f
                }), {
                    setValue: H,
                    watch: Q
                } = U, {
                    action: W,
                    amount: z,
                    settlementCcy: X,
                    tradedCcy: J
                } = Q(), Z = A && !k, K = Object.keys(r).map((t => ({
                    textKey: t,
                    value: t,
                    disabled: !1
                })));
                return 0 === K.length ? (0, y.jsx)(m.A, {
                    variant: b.dL.BODY_14_MEDIUM,
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        color: "error.main"
                    },
                    children: a("simpletrade.error.general.somethingwrong")
                }) : (0, y.jsx)(E.Op, Object.assign({}, U, {
                    children: (0, y.jsx)(w.lV, {
                        formStyles: {
                            height: "auto"
                        },
                        onSubmit: _,
                        controls: Z ? void 0 : (0, y.jsx)(w.LT, {
                            primaryButtonDisabled: !z,
                            primaryButtonStyles: {
                                display: "flex",
                                flexGrow: 1
                            },
                            primaryButtonTextKey: a("simpletrade.button.placeorder.label"),
                            watchFormErrors: !0,
                            wrapperStyles: {
                                pt: 1
                            }
                        }),
                        children: Z ? (0, y.jsx)(ae, {
                            activeCircularAnimation: A,
                            brokerageRepeatedResponse: I,
                            basketBrokerageRepeatedResponse: S,
                            setBasketBrokerageRepeatedResponse: P,
                            setActiveCircularAnimation: N,
                            setBrokerageRepeatedResponse: $,
                            setBrokerageQuoteError: G
                        }) : (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(w.FX, {
                                "data-test-id": "irfq-digital-assets-list",
                                id: "brokerage-traded-currencies",
                                items: K,
                                label: a("simpletrade.label.digitalAssets"),
                                name: "tradedCcy",
                                formControlStyles: {
                                    width: 1
                                },
                                selectStyle: i.mixins.brokerageSelectStyles,
                                labelStyles: i.mixins.brokerageLabelStyles,
                                sxMenuStyles: {
                                    "&": {
                                        maxHeight: 400
                                    }
                                },
                                labelTypography: b.dL.BODY_14_MEDIUM
                            }), (0, y.jsxs)(L.A, {
                                variant: "text",
                                sx: {
                                    width: 1,
                                    mt: 1
                                },
                                children: [(0, y.jsx)(C.A, {
                                    "data-test-id": "irfq-buy-btc-button",
                                    onClick: () => {
                                        H("action", M.O8.BUY)
                                    },
                                    sx: Object.assign({
                                        flexGrow: 1,
                                        backgroundColor: "grey.100"
                                    }, W === M.O8.BUY && {
                                        backgroundColor: "common.green",
                                        color: "common.headerText",
                                        "&:hover": {
                                            backgroundColor: "common.hoveredGreen"
                                        }
                                    }, {
                                        textTransform: "none"
                                    }),
                                    children: (0, y.jsx)(m.A, {
                                        children: `${a("simpletrade.tradeSide.buy.label").toUpperCase()} ${J===T?T:a(`ccy.label.${J}`)}`
                                    })
                                }), (0, y.jsx)(C.A, {
                                    "data-test-id": "irfq-sell-btc-button",
                                    onClick: () => {
                                        H("action", M.O8.SELL)
                                    },
                                    sx: Object.assign({
                                        flexGrow: 1,
                                        backgroundColor: "grey.100"
                                    }, W === M.O8.SELL && {
                                        backgroundColor: "common.red",
                                        color: "common.headerText",
                                        "&:hover": {
                                            backgroundColor: "common.hoveredRed"
                                        }
                                    }, {
                                        textTransform: "none"
                                    }),
                                    children: (0, y.jsx)(m.A, {
                                        children: `${a("simpletrade.tradeSide.sell.label").toUpperCase()} ${J===T?T:a(`ccy.label.${J}`)}`
                                    })
                                })]
                            }), (0, y.jsx)(w.FX, {
                                "data-test-id": "irfq-trade-pair",
                                id: "brokerage-settlement-currencies",
                                items: q,
                                disabled: 0 === q.length,
                                label: a("simpletrade.withfor.label"),
                                name: "settlementCcy",
                                formControlStyles: {
                                    width: 1
                                },
                                selectStyle: i.mixins.brokerageSelectStyles,
                                sxMenuStyles: {
                                    "&": {
                                        maxHeight: 400
                                    }
                                },
                                labelStyles: i.mixins.brokerageLabelStyles,
                                labelTypography: b.dL.BODY_14_MEDIUM
                            }), (0, y.jsx)(m.A, {
                                sx: {
                                    margin: i.spacing(1, 2),
                                    display: "block",
                                    color: "primary.main"
                                },
                                variant: b.dL.BODY_14_MEDIUM,
                                children: a("simpletrade.amount.label")
                            }), (0, y.jsxs)(l.A, {
                                sx: {
                                    display: "flex"
                                },
                                children: [(0, y.jsx)(w.dD, {
                                    "data-test-id": "irfq-trade-amount",
                                    id: "brokerage-action-amount",
                                    name: "amount",
                                    placeholder: j,
                                    decimalScale: F,
                                    sx: {
                                        display: "flex",
                                        flexGrow: 1,
                                        width: 1,
                                        "& .MuiOutlinedInput-root": {
                                            height: 40,
                                            borderTopRightRadius: 0,
                                            borderBottomRightRadius: 0
                                        }
                                    },
                                    validate: {
                                        validateAmount: Y
                                    }
                                }), J !== T && (0, y.jsx)(w.FX, {
                                    "data-test-id": "irfq-trade-currency",
                                    id: "brokerage-amount-select",
                                    name: "amountSelect",
                                    items: [J, X].map((t => ({
                                        textKey: null != t ? t : "",
                                        value: null != t ? t : "",
                                        disabled: !1
                                    }))),
                                    formControlStyles: {
                                        width: "30%",
                                        pb: 2
                                    },
                                    selectStyle: Object.assign({}, i.mixins.brokerageSelectStyles, {
                                        width: 1,
                                        borderTopLeftRadius: 0,
                                        borderBottomLeftRadius: 0
                                    }),
                                    sxMenuStyles: {
                                        "&": {
                                            maxHeight: 400
                                        }
                                    },
                                    labelStyles: i.mixins.brokerageLabelStyles,
                                    labelTypography: b.dL.BODY_14_MEDIUM
                                })]
                            }), (0, y.jsx)(w.bg, {
                                "data-test-id": "form-error",
                                errorData: k,
                                fieldName: "amount",
                                sx: {
                                    textAlign: "center"
                                },
                                wrapperStyles: {
                                    p: 2
                                }
                            }), (0, y.jsx)(D.A, {})]
                        })
                    })
                }))
            }
            var se = n(37135),
                le = n(42728),
                oe = n(88440),
                ce = n(69927);

            function de({
                currencyStatic: t,
                isToAddCurrencyAsSufix: r = !1,
                userLimit: n
            }) {
                const {
                    t: a
                } = (0, g.Bd)(), i = (t, r, n = !1) => n ? `${r} ${t}` : `${t} ${r}`;
                return {
                    tableData: (0, v.useMemo)((() => {
                        var s, l;
                        if (!n) return null;
                        const {
                            exposureAmount: o,
                            exposureCurrency: c,
                            limitAmount: d,
                            limitCurrency: u,
                            isNetSettlementMode: m,
                            limitUtilisation: p
                        } = n;
                        return u && c && Number.isFinite(d) && Number.isFinite(o) ? {
                            headers: ["simpletrade.limit.netsettlement", "simpletrade.limit.exposureamount", "simpletrade.limit.amount", "simpletrade.limit.usage"],
                            rows: [a(m ? "simpletrade.limit.settlement.type.netsettlement" : "simpletrade.limit.settlement.type.grosssettlement"), i(a("ccy.label." + c), B.DW.convertToFormattedNumber(o, null != (s = null == t ? void 0 : t.currencies[c].decimals) ? s : 2), r), i(a("ccy.label." + u), B.DW.convertToFormattedNumber(d, null != (l = null == t ? void 0 : t.currencies[u].decimals) ? l : 2), r), p]
                        } : null
                    }), [t, r, n, a])
                }
            }

            function ue() {
                const {
                    t
                } = (0, g.Bd)(), r = (0, o.GV)(d.CU), n = (0, o.GV)(O.j$), {
                    tableData: a
                } = de({
                    currencyStatic: n,
                    userLimit: r
                });
                return a ? (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(m.A, {
                        component: "div",
                        variant: b.dL.BODY_14_MEDIUM,
                        children: t("brokerage.limitInfoSection.title")
                    }), (0, y.jsx)(ce.A, {
                        sx: {
                            backgroundColor: "transparent",
                            mt: 1,
                            mb: 3
                        },
                        component: f.A,
                        elevation: 0,
                        children: (0, y.jsxs)(J.A, {
                            size: "small",
                            children: [(0, y.jsx)(re.A, {
                                children: (0, y.jsx)(K.A, {
                                    sx: {
                                        backgroundColor: "grey.300"
                                    },
                                    children: a.headers.map((r => (0, y.jsx)(ee.A, {
                                        align: "right",
                                        sx: {
                                            px: {
                                                xs: 1,
                                                lg: 2
                                            },
                                            color: "grey.700"
                                        },
                                        children: (0, y.jsx)(m.A, {
                                            variant: b.dL.H12_BOLD_UP,
                                            dangerouslySetInnerHTML: {
                                                __html: p.NN.sanitizeHtml(t(r))
                                            }
                                        })
                                    }, r)))
                                })
                            }), (0, y.jsx)(Z.A, {
                                children: (0, y.jsx)(K.A, {
                                    children: a.rows.map(((t, r) => (0, y.jsx)(ee.A, {
                                        align: "right",
                                        sx: {
                                            px: {
                                                xs: 1,
                                                lg: 2
                                            },
                                            color: "primary.main"
                                        },
                                        children: t
                                    }, r)))
                                })
                            })]
                        })
                    })]
                }) : null
            }

            function me({
                balanceTableList: t,
                currencyStatic: r,
                userInfo: n
            }) {
                const a = (0, u.A)(),
                    {
                        t: i
                    } = (0, g.Bd)();
                return (0, y.jsxs)(l.A, {
                    "data-test-id": "irfq-holding-list",
                    sx: {
                        paddingBottom: 2.5,
                        marginBottom: 2.5,
                        borderBottom: `1px solid ${a.palette.grey[300]}`
                    },
                    children: [(0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            marginBottom: a.spacing(2)
                        },
                        children: [(0, y.jsx)(m.A, {
                            component: "div",
                            variant: b.dL.CAPTION_20_LIGHT,
                            sx: {
                                mb: 1,
                                color: "primary.main"
                            },
                            children: i("simpletrade.buysell.heading")
                        }), (0, y.jsx)(m.A, {
                            component: "div",
                            sx: {
                                mb: .5,
                                color: "primary.main"
                            },
                            variant: b.dL.BODY_14_MEDIUM,
                            children: i("simpletrade.countdown.begin.message")
                        })]
                    }), (0, y.jsx)(ue, {}), (0, y.jsx)(l.A, {
                        children: (0, y.jsx)(m.A, {
                            component: "div",
                            sx: {
                                borderBottom: `1px solid ${a.palette.grey[300]}`
                            },
                            variant: b.dL.BODY_14_MEDIUM,
                            children: i("simpletrade.available.funds.label")
                        })
                    }), (0, y.jsx)(l.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            minHeight: 50,
                            pt: 1
                        },
                        children: (0, y.jsx)(se.A, {
                            sx: {
                                padding: 0,
                                width: "100%"
                            },
                            children: null == t ? void 0 : t.map((({
                                ccy: t,
                                brokerage: i,
                                available: s
                            }) => (0, y.jsxs)(le.Ay, {
                                sx: {
                                    margin: 0,
                                    padding: a.spacing(1, 0),
                                    "&:not(:first-of-type)": {
                                        borderTop: `1px solid ${a.palette.grey[300]}`
                                    }
                                },
                                children: [(null == r ? void 0 : r.currencies[t]) && (0, y.jsx)(oe.A, {
                                    component: "img",
                                    sx: {
                                        width: 30,
                                        marginRight: 2.5,
                                        display: "inline-block"
                                    },
                                    image: (null == r ? void 0 : r.currencies[t].type) === R.ay.CRYPTO ? `/images/currencies/crypto/${t}.svg` : `/images/currencies/fiat/${t}.svg`
                                }), (0, y.jsxs)(l.A, {
                                    sx: {
                                        width: "calc(100% - 50px)",
                                        display: "flex",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, y.jsx)(m.A, {
                                        "data-test-id": `irfq-holidng-list-item-${t}`,
                                        sx: {
                                            color: "primary.main"
                                        },
                                        variant: b.dL.BODY_14_MEDIUM,
                                        children: t
                                    }), (0, y.jsx)(m.A, {
                                        "data-test-id": `irfq-holidng-list-balance-${t}`,
                                        sx: {
                                            color: "primary.main"
                                        },
                                        variant: b.dL.BODY_14_MEDIUM,
                                        children: null != r && r.currencies[t] ? B.DW.convertToFormattedNumber(null != n && n.accountClassification && (null == n ? void 0 : n.accountClassification) === B.tM.RETAIL ? i + s : i, r.currencies[t].decimals) : null
                                    })]
                                })]
                            }, t)))
                        })
                    })]
                })
            }

            function pe() {
                const t = (0, o.GV)(c.v8),
                    r = (0, o.GV)(O.j$),
                    n = (0, o.GV)(d.Uc),
                    a = (0, o.GV)(c.H1),
                    i = (0, o.GV)(d.Ez),
                    s = (0, o.GV)(c.x2),
                    l = (0, o.GV)(d.$u),
                    {
                        balanceTableList: u,
                        digitalAssetsList: m,
                        setProvidedTradedCcy: p
                    } = function({
                        brokerageConfig: t,
                        currencyStatic: r,
                        tradedCurrenciesList: n,
                        userAccounts: a
                    }) {
                        const [i, s] = (0, v.useState)(null), l = (0, v.useMemo)((() => r && n ? Object.values(r.currencyPairs).filter((({
                            tradedCcy: n,
                            settlementCcy: a,
                            simpleTradeEnabled: i
                        }) => {
                            var s, l, o, c;
                            const d = null == (s = r.currencies[n]) ? void 0 : s.riskLevelValue,
                                u = null == (l = r.currencies[a]) ? void 0 : l.riskLevelValue,
                                m = !d || (null != (o = null == t ? void 0 : t.riskProfileLevel) ? o : 0) >= d,
                                p = !u || (null != (c = null == t ? void 0 : t.riskProfileLevel) ? c : 0) >= u;
                            return i && m && p
                        })) : []), [r, n, t]), o = (0, v.useMemo)((() => {
                            const t = {};
                            return l.forEach((({
                                tradedCcy: r,
                                settlementCcy: n
                            }) => {
                                var a;
                                r && t[r] ? (null != (a = t[r]) ? a : []).push(n) : t[r] = [n]
                            })), t
                        }), [l]);
                        return {
                            balanceTableList: (0, v.useMemo)((() => {
                                if (!a || !r || !i) return [];
                                const n = Object.values(r.currencyPairs).filter((t => t.tradedCcy === i && t.simpleTradeEnabled)).filter((n => {
                                    var a, i;
                                    if (!r) return !1;
                                    const s = null == (a = r.currencies[n.settlementCcy]) ? void 0 : a.riskLevelValue;
                                    return !s || (null != (i = null == t ? void 0 : t.riskProfileLevel) ? i : 0) >= s
                                })).map((t => t.settlementCcy));
                                return n.length ? [{
                                    ccy: i,
                                    brokerage: a[i] ? a[i].brokerage : 0,
                                    available: a[i] ? a[i].availableBalance : 0
                                }, ...n.map((t => ({
                                    ccy: t,
                                    brokerage: a[t] ? a[t].brokerage : 0,
                                    available: a[t] ? a[t].availableBalance : 0
                                })))] : []
                            }), [null == t ? void 0 : t.riskProfileLevel, r, i, a]),
                            digitalAssetsList: o,
                            setProvidedTradedCcy: s
                        }
                    }({
                        brokerageConfig: t,
                        currencyStatic: r,
                        tradedCurrenciesList: a,
                        userAccounts: i
                    }),
                    g = s && m[s] ? s : n;
                return (0, y.jsxs)(f.A, {
                    "data-test-id": "brokerage-content",
                    sx: {
                        width: {
                            md: 520,
                            lg: 660
                        },
                        p: 2,
                        my: 2
                    },
                    children: [r && (0, y.jsx)(me, {
                        balanceTableList: u,
                        currencyStatic: r,
                        userInfo: l
                    }), (0, y.jsx)(ie, {
                        defaultTradedCcy: g,
                        digitalAssetsList: m,
                        setProvidedTradedCcy: p
                    })]
                })
            }
            const ge = () => {
                    const t = (0, o.GV)(c.v8),
                        r = (0, o.GV)(O.j$);
                    return (0, v.useMemo)((() => void 0 === (null == t ? void 0 : t.riskProfileLevel) || void 0 !== (null == r ? void 0 : r.currencyPairs) && Object.values(r.currencyPairs).filter((({
                        tradedCcy: n,
                        settlementCcy: a,
                        simpleTradeEnabled: i
                    }) => {
                        var s, l;
                        const o = null == (s = r.currencies[n]) ? void 0 : s.riskLevelValue,
                            c = null == (l = r.currencies[a]) ? void 0 : l.riskLevelValue;
                        let d = !0,
                            u = !0;
                        var m, p;
                        o && (d = o <= (null != (m = null == t ? void 0 : t.riskProfileLevel) ? m : 0));
                        c && (u = c <= (null != (p = null == t ? void 0 : t.riskProfileLevel) ? p : 0));
                        return d && u && i
                    })).length > 0), [t, r])
                },
                be = () => {
                    const t = (0, o.GV)(c.v8),
                        r = (0, o.GV)(O.j$),
                        n = (0, o.GV)(d.$u);
                    return (0, v.useMemo)((() => r ? Object.values(r.currencyPairs).filter((({
                        tradedCcy: a,
                        settlementCcy: i,
                        simpleTradeEnabled: s
                    }) => {
                        var l, o;
                        const c = null == (l = r.currencies[a]) ? void 0 : l.riskLevelValue,
                            d = null == (o = r.currencies[i]) ? void 0 : o.riskLevelValue;
                        let u = null == t ? void 0 : t.riskProfileLevel;
                        void 0 !== u || (null == n ? void 0 : n.accountClassification) !== B.tM.RETAIL && (null == n ? void 0 : n.accountClassification) !== B.tM.PI || (u = 3);
                        let m = !0,
                            p = !0;
                        return null != t && t.isVerified || void 0 !== u || void 0 !== (null == n ? void 0 : n.accountClassification) ? (c && (m = c <= (null != u ? u : 0)), d && (p = d <= (null != u ? u : 0)), m && p && s) : s
                    })) : []), [t, r, n])
                };

            function xe() {
                const t = (0, o.GV)(d.$u),
                    r = (0, o.GV)(c.v8),
                    {
                        loadingStatus: n,
                        themeConfig: u
                    } = function({
                        userInfo: t
                    }) {
                        const r = (0, o.jL)(),
                            {
                                getUserLimitInfo: n
                            } = I(),
                            {
                                parsedConfig: a
                            } = (0, i.Qp)(),
                            s = (0, o.GV)(d.T0),
                            l = (0, v.useCallback)((n => {
                                var a;
                                const i = p.N1.isUserVerified(t);
                                r((0, c.vE)({
                                    isVerified: i,
                                    isCompanyVerifyAccountType: (null == t ? void 0 : t.verifyAccountType) === B.DS.COMPANY,
                                    riskProfileLevel: null == t ? void 0 : t.riskProfileLevelValue,
                                    simpleTrade: null == (a = n.features) || null == (a = a.simpleTrade) || null == (a = a.basket) ? void 0 : a.enabled,
                                    isBuyTradeRestricted: !0 === (null == t ? void 0 : t.buyTradeRestricted)
                                }))
                            }), [r, t]),
                            u = (0, v.useCallback)((async () => {
                                await Promise.all([r((0, d.u1)()), r((0, c.up)()), r((0, c.SF)({
                                    accountGroupUuid: null == s ? void 0 : s.uuid
                                })), n()])
                            }), [r, n, null == s ? void 0 : s.uuid]),
                            {
                                loadingStatus: m,
                                themeConfig: g
                            } = (0, i.bP)({
                                loadComponentInfo: u,
                                loadComponentConfig: l,
                                parsedConfig: a
                            });
                        return {
                            loadingStatus: m,
                            themeConfig: g
                        }
                    }({
                        userInfo: t
                    }),
                    m = (0, s.A)(u.breakpoints.down("md")),
                    g = ge();
                return (0, y.jsx)(a.mf, {
                    loadingStatus: n,
                    maxWidth: "lg",
                    sx: Object.assign({}, u.mixins.responsiveWidth, {
                        "&.MuiContainer-root": {
                            p: m ? u.spacing(0, 3) : 0
                        }
                    }),
                    theme: u,
                    children: null != r && r.isVerified && g ? (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(T, {}), (0, y.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                [u.breakpoints.down("md")]: {
                                    flexDirection: "column-reverse"
                                },
                                color: "primary.main"
                            },
                            children: [(0, y.jsx)(pe, {}), (0, y.jsx)(k, {})]
                        })]
                    }) : (0, y.jsx)(h, {})
                })
            }
            var ye = n(79862);

            function he({
                currencyStatic: t,
                userLimit: r
            }) {
                const {
                    t: n
                } = (0, g.Bd)(), a = (0, u.A)(), {
                    tableData: i
                } = de({
                    currencyStatic: t,
                    isToAddCurrencyAsSufix: !0,
                    userLimit: r
                });
                return i ? (0, y.jsx)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        p: a.spacing(1.5, .5, 1, .5),
                        overflow: "hidden"
                    },
                    children: i.headers.map(((t, r) => (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            p: a.spacing(0, 2, .5, 2)
                        },
                        children: [(0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_BOLD,
                            sx: {
                                color: "primary.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: p.NN.sanitizeHtml(n(t))
                            }
                        }), (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "primary.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: p.NN.sanitizeHtml(i.rows[r])
                            }
                        })]
                    }, r)))
                }) : null
            }

            function ve({
                title: t,
                headerContent: r,
                children: n,
                sx: a
            }) {
                return (0, y.jsxs)(f.A, {
                    elevation: 0,
                    sx: Object.assign({}, a, {
                        border: 1,
                        borderColor: "primary.main",
                        borderBottomRightRadius: 0,
                        borderBottomLeftRadius: 0
                    }),
                    children: [(0, y.jsxs)(l.A, {
                        sx: {
                            backgroundColor: "primary.main",
                            color: "common.headerText",
                            padding: 1,
                            borderTopLeftRadius: 2,
                            borderTopRightRadius: 2,
                            minHeight: 24,
                            display: "flex",
                            alignItems: "center"
                        },
                        children: [!r && t && (0, y.jsx)(m.A, {
                            variant: b.G0.BODY_WHITE,
                            children: t
                        }), r]
                    }), (0, y.jsx)(l.A, {
                        sx: {
                            p: 1
                        },
                        children: n
                    })]
                })
            }
            const fe = v.memo(ve);

            function Ce({
                currencyStatic: t,
                sx: r,
                userLimit: n
            }) {
                const {
                    t: a
                } = (0, g.Bd)();
                return (0, y.jsx)(fe, {
                    title: a("brokerage.limitInfoSection.title"),
                    sx: Object.assign({}, r, {
                        mt: 1
                    }),
                    children: (0, y.jsx)(he, {
                        currencyStatic: t,
                        userLimit: n
                    })
                })
            }

            function Ae({
                setIsModalOpen: t,
                sx: r
            }) {
                const {
                    t: n
                } = (0, g.Bd)();
                return (0, y.jsx)(C.A, {
                    sx: r,
                    variant: "outlined",
                    size: "small",
                    onClick: () => t(!0),
                    children: n("brokerage.advanced.addPairButton.label")
                })
            }
            var Se = n(51148),
                je = n(17177);
            const ke = (0, Se.Ay)(je.A)((({
                theme: t,
                inputProps: r
            }) => ({
                "&": {
                    width: "8rem"
                },
                "& .MuiSwitch-switchBase": {
                    margin: 0,
                    padding: 0,
                    transform: "translateX(0px)",
                    width: "4rem",
                    "&.Mui-checked": {
                        color: `${t.palette.common.white}`,
                        transform: "translateX(100%)",
                        width: "50%",
                        "& .MuiSwitch-thumb:before": {
                            content: `"${null==r?void 0:r["aria-label"]}"`
                        },
                        "& + .MuiSwitch-track:before": {
                            content: `"${null==r?void 0:r["aria-details"]}"`
                        },
                        "& + .MuiSwitch-track": {
                            backgroundColor: `${t.palette.common.white}`,
                            opacity: 1,
                            transform: "translateX(0px)"
                        }
                    }
                },
                "& .MuiSwitch-thumb": {
                    backgroundColor: `${t.palette.primary.main}`,
                    borderRadius: t.spacing(.25),
                    padding: t.spacing(0, 1),
                    "&:before": {
                        content: `"${null==r?void 0:r["aria-details"]}"`
                    },
                    textAlign: "center",
                    width: "100%"
                },
                "& .MuiSwitch-track": {
                    backgroundColor: `${t.palette.common.white}`,
                    color: `${t.palette.primary.main}`,
                    display: "inline-flex",
                    justifyContent: "center",
                    position: "absolute",
                    opacity: 1,
                    top: 0,
                    left: 0,
                    transform: "translateX(100%)",
                    width: "4rem"
                },
                "& .MuiSwitch-track:before": {
                    content: `"${null==r?void 0:r["aria-label"]}"`
                }
            })));

            function Be({
                firstOption: t,
                secondOption: r,
                defaultChecked: n,
                id: a,
                name: i,
                onSwitch: s,
                sx: l
            }) {
                return (0, y.jsx)(ke, {
                    id: a,
                    name: i,
                    checked: n,
                    onChange: (t, r) => {
                        s(r)
                    },
                    inputProps: {
                        "aria-label": r,
                        "aria-details": t
                    },
                    size: "medium",
                    sx: Object.assign({}, l)
                })
            }

            function Ie({
                alertData: t,
                isRfsEnabled: r,
                isSimpleView: n,
                handleOnSwitchSimpleView: i,
                setIsModalOpen: s,
                isUserVerified: o,
                isAdvancedViewEnabled: c
            }) {
                const d = (0, u.A)(),
                    {
                        t: p
                    } = (0, g.Bd)();
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        width: "100%"
                    },
                    children: [(0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center"
                        },
                        children: [(0, y.jsx)(m.A, {
                            variant: b.G0.BODY_WHITE,
                            children: p("brokerage.tradingSection.title")
                        }), r && o && c && (0, y.jsx)(l.A, {
                            sx: {
                                backgroundColor: "common.white",
                                borderRadius: "3.2px",
                                padding: d.spacing(0, .25, .25, .25),
                                marginLeft: d.spacing(1)
                            },
                            children: (0, y.jsx)(Be, {
                                firstOption: p("simpletrade.label.simple"),
                                secondOption: p("simpletrade.label.advanced"),
                                defaultChecked: !n,
                                sx: {
                                    width: 140,
                                    height: 20,
                                    lineHeight: 1.8,
                                    padding: 0
                                },
                                onSwitch: i
                            })
                        })]
                    }), (0, y.jsx)(a.Fc, {
                        alertData: t,
                        sx: {
                            fontSize: "0.75rem",
                            lineHeight: "normal",
                            p: d.spacing(0, 1.5, 0, .5),
                            "& .MuiAlert-icon": {
                                m: d.spacing(0)
                            },
                            "& .MuiSvgIcon-root": {
                                height: "0.5em"
                            },
                            "& .MuiAlert-message": {
                                m: "auto",
                                p: d.spacing(0)
                            }
                        }
                    }), (0, y.jsx)(l.A, {
                        sx: {
                            width: "130px"
                        },
                        children: (0, y.jsx)(Ae, {
                            sx: Object.assign({
                                backgroundColor: "common.white",
                                border: "none"
                            }, n ? {
                                display: "none"
                            } : {}, {
                                fontSize: "0.6rem",
                                width: "130px",
                                "&:hover": {
                                    backgroundColor: "common.white",
                                    border: "none"
                                }
                            }),
                            setIsModalOpen: s
                        })
                    })]
                })
            }
            var Te = n(11347);

            function Oe({
                rows: t = 5
            }) {
                return (0, y.jsx)(l.A, {
                    sx: {
                        padding: 4
                    },
                    children: Array.from({
                        length: t
                    }).map(((t, r) => (0, y.jsx)(Te.A, {
                        variant: "text",
                        animation: "wave",
                        sx: {
                            width: "100%",
                            height: 30
                        }
                    }, r)))
                })
            }
            var we = n(99859),
                Ee = n(78538);

            function Le({
                isToShowUserLimitTab: t,
                tabValue: r,
                setTabValue: n
            }) {
                const {
                    t: a
                } = (0, g.Bd)();
                return (0, y.jsx)(l.A, {
                    sx: {
                        zIndex: "appBar",
                        position: "sticky",
                        backgroundColor: "common.offWhiteBlue",
                        top: 0
                    },
                    children: (0, y.jsxs)(we.A, {
                        variant: "fullWidth",
                        value: r,
                        onChange: (t, r) => {
                            n(r)
                        },
                        sx: {
                            "& .MuiButtonBase-root": Object.assign({
                                color: "common.lightTeal"
                            }, t ? {
                                fontSize: "0.650rem"
                            } : {})
                        },
                        children: [(0, y.jsx)(Ee.A, {
                            label: a("brokerage.tradingSection.title")
                        }), (0, y.jsx)(Ee.A, {
                            label: a("brokerage.accountInfoSection.title")
                        }), (0, y.jsx)(Ee.A, {
                            label: a("brokerage.limitInfoSection.title"),
                            sx: Object.assign({}, t ? {} : {
                                display: "none"
                            })
                        }), (0, y.jsx)(Ee.A, {
                            label: a("brokerage.tradeHistorySection.title")
                        })]
                    })
                })
            }
            const De = v.memo(Le);
            var Me = n(31723);

            function Re({
                items: t = 6,
                linesPerItem: r = 3,
                sx: n = {}
            }) {
                return (0, y.jsx)(Me.A, {
                    spacing: 1,
                    divider: (0, y.jsx)(D.A, {}),
                    sx: Object.assign({}, n),
                    children: Array.from({
                        length: t
                    }).map(((t, n) => (0, y.jsx)(l.A, {
                        px: 2,
                        children: Array.from({
                            length: r
                        }).map(((t, r) => (0, y.jsx)(Te.A, {
                            variant: "text",
                            animation: "wave",
                            sx: {
                                width: "100%",
                                height: 32
                            }
                        }, r)))
                    }, n)))
                })
            }

            function Ve({
                label: t,
                data: r,
                variant: n
            }) {
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column"
                    },
                    children: [(0, y.jsx)(m.A, {
                        variant: "caption",
                        sx: {
                            color: "primary.light"
                        },
                        children: t
                    }), (0, y.jsx)(m.A, {
                        variant: n,
                        sx: {
                            color: "primary.main"
                        },
                        children: r
                    })]
                })
            }
            var Ue = n(57152);
            class TradingErrorBoundary extends v.Component {
                constructor(t) {
                    super(t), this.componentDidCatch = t => {
                        this.setState({
                            error: t
                        })
                    }, this.state = {
                        error: null
                    }
                }
                static getDerivedStateFromError(t) {
                    return {
                        error: t
                    }
                }
                render() {
                    return this.state.error ? (0, y.jsx)(l.A, {
                        sx: {
                            display: "flex"
                        },
                        children: (0, y.jsx)(Ue.A, {
                            severity: "error",
                            sx: {
                                width: "100%"
                            },
                            children: this.state.error.toString()
                        })
                    }) : this.props.children
                }
            }
            var _e = n(71199);

            function Ne({
                currencyStatic: t,
                tradeHistory: r
            }) {
                const {
                    t: n
                } = (0, g.Bd)(), a = (0, v.useMemo)((() => (null == t ? void 0 : t.currencies) || {}), [null == t ? void 0 : t.currencies]);
                return (0, y.jsx)(l.A, {
                    children: 0 === r.length ? (0, y.jsx)(l.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            mt: (0, B.ju)(16)
                        },
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_BOLD,
                            sx: {
                                color: "primary.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: p.NN.sanitizeHtml(n("brokerage.table.no.rows"))
                            }
                        })
                    }) : (0, y.jsx)(Me.A, {
                        spacing: 1,
                        divider: (0, y.jsx)(D.A, {}),
                        children: r.map((({
                            id: r,
                            time: i,
                            symbol: s,
                            side: o,
                            price: c,
                            quantity: d,
                            settlementAmount: u,
                            status: p
                        }) => {
                            var g;
                            const x = s.split("/")[1];
                            return (0, y.jsxs)(l.A, {
                                sx: {
                                    display: "flex",
                                    px: 2,
                                    "& > div": {
                                        width: "50%"
                                    }
                                },
                                children: [(0, y.jsxs)(Me.A, {
                                    spacing: 1,
                                    children: [(0, y.jsxs)(l.A, {
                                        sx: {
                                            display: "flex",
                                            flexDirection: "column"
                                        },
                                        children: [(0, y.jsx)(m.A, {
                                            variant: b.dL.BODY_14_BOLD_UP,
                                            sx: {
                                                color: o === M.O8.BUY ? "common.green" : "common.red"
                                            },
                                            children: o === M.O8.BUY ? n("simpletrade.countdown.buy.label") : n("simpletrade.countdown.sell.label")
                                        }), (0, y.jsx)(m.A, {
                                            variant: b.dL.BODY_14_BOLD,
                                            sx: {
                                                color: "primary.main"
                                            },
                                            children: s
                                        })]
                                    }), (0, y.jsx)(Ve, {
                                        variant: b.dL.BODY_14_BOLD,
                                        label: n("brokerage.history.time"),
                                        data: i
                                    }), (0, y.jsx)(Ve, {
                                        variant: b.dL.BODY_14_BOLD,
                                        label: n("brokerage.history.status"),
                                        data: (0, M.In)(p)
                                    })]
                                }), (0, y.jsxs)(Me.A, {
                                    spacing: 1,
                                    children: [(0, y.jsx)(Ve, {
                                        variant: b.dL.BODY_14_BOLD,
                                        label: n("brokerage.history.settlementAmount"),
                                        data: (0, M.vv)(u, a, {
                                            currency: x
                                        })
                                    }), (0, y.jsx)(Ve, {
                                        variant: b.dL.BODY_14_BOLD,
                                        label: n("brokerage.history.quantity"),
                                        data: d
                                    }), (0, y.jsx)(Ve, {
                                        variant: b.dL.BODY_14_BOLD,
                                        label: n("brokerage.history.price"),
                                        data: (0, M.vv)(c, a, {
                                            currency: x,
                                            maximumFractionDigits: "CRYPTO" === (null == t || null == (g = t.currencies[x]) ? void 0 : g.type) ? 8 : 2
                                        })
                                    })]
                                })]
                            }, r)
                        }))
                    })
                })
            }
            const Pe = 3e3;

            function Ge() {
                const t = (0, o.jL)(),
                    r = (0, o.GV)(d.T0),
                    n = (0, v.useCallback)((async () => {
                        var n;
                        await t((0, c.bM)({
                            accountGroupUuid: null != (n = null == r ? void 0 : r.uuid) ? n : ""
                        }))
                    }), [t, r]),
                    a = (0, v.useCallback)((() => {
                        setTimeout((async () => {
                            n()
                        }), Pe)
                    }), [n]);
                return {
                    updateTradeHistory: n,
                    updateTradeHistoryWithTimeout: a
                }
            }

            function $e() {
                const t = (0, o.GV)(O.j$),
                    r = (0, o.GV)(c.E),
                    n = (0, o.GV)(c.AQ),
                    a = (0, o.GV)(c.Cy),
                    {
                        updateTradeHistory: i
                    } = Ge();
                return (0, v.useEffect)((() => {
                    i()
                }), [i]), {
                    currencyStatic: t,
                    tradeHistory: r || [],
                    isLoading: null === n && a !== B.BS.FULFILLED
                }
            }

            function qe() {
                const {
                    currencyStatic: t,
                    tradeHistory: r,
                    isLoading: n
                } = $e();
                return !n && r ? (0, y.jsx)(Ne, {
                    currencyStatic: t,
                    tradeHistory: r
                }) : (0, y.jsx)(Re, {})
            }
            var Ye = n(87069),
                Fe = n(85397);
            const He = 10,
                Qe = 10,
                We = (t, r) => [{
                    field: "time",
                    headerName: r("brokerage.history.time"),
                    flex: 1.1,
                    type: "string",
                    sortable: !0,
                    editable: !1,
                    valueFormatter: ({
                        value: t
                    }) => "string" == typeof t ? (0, Fe.A)(new Date(t), "dd/MM/y HH:mm:ss") : t
                }, {
                    field: "symbol",
                    headerName: r("brokerage.history.symbol"),
                    flex: .6,
                    type: "string",
                    sortable: !0,
                    editable: !1,
                    cellClassName: "symbol",
                    align: "center",
                    headerAlign: "center"
                }, {
                    field: "side",
                    headerName: r("brokerage.history.side"),
                    flex: .5,
                    type: "string",
                    sortable: !0,
                    editable: !1,
                    cellClassName: ({
                        value: t
                    }) => t === M.O8.BUY ? r("brokerage.history.request.status.buy") : r("brokerage.history.request.status.sell"),
                    align: "center",
                    headerAlign: "center",
                    valueFormatter: ({
                        value: t
                    }) => {
                        var n;
                        return "string" == typeof t ? null == (n = r("brokerage.history.status." + t)) ? void 0 : n.toUpperCase() : t
                    }
                }, {
                    field: "status",
                    headerName: r("brokerage.history.status"),
                    flex: .75,
                    type: "string",
                    sortable: !0,
                    editable: !1,
                    cellClassName: "status",
                    align: "center",
                    headerAlign: "center",
                    valueFormatter: ({
                        value: t
                    }) => r(t)
                }, {
                    field: "quantity",
                    headerName: r("brokerage.history.quantity"),
                    flex: .75,
                    type: "number",
                    sortable: !0,
                    editable: !1,
                    cellClassName: "quantity",
                    valueFormatter: ({
                        value: t
                    }) => t
                }, {
                    field: "price",
                    headerName: r("brokerage.history.price"),
                    flex: 1,
                    type: "number",
                    sortable: !0,
                    editable: !1,
                    cellClassName: "price",
                    valueGetter: ({
                        row: r,
                        value: n
                    }) => "number" == typeof n && r.symbol ? (0, M.vv)(n, t, {
                        currency: r.symbol.split("/")[1],
                        maximumFractionDigits: r.isCrypto ? 8 : 2
                    }) : n
                }, {
                    field: "settlementAmount",
                    headerName: r("brokerage.history.settlementAmount"),
                    flex: 1,
                    type: "number",
                    sortable: !0,
                    editable: !1,
                    valueGetter: ({
                        row: r,
                        value: n
                    }) => "number" == typeof n && r.symbol ? (0, M.vv)(n, t, {
                        currency: r.symbol.split("/")[1],
                        maximumFractionDigits: r.isCrypto ? 8 : 2
                    }) : n
                }];

            function ze({
                currencyStatic: t,
                tradeHistory: r
            }) {
                const n = (0, u.A)(),
                    {
                        t: a
                    } = (0, g.Bd)(),
                    i = (0, v.useMemo)((() => (null == t ? void 0 : t.currencies) || {}), [null == t ? void 0 : t.currencies]);
                return (0, y.jsx)(Ye.z, {
                    sx: {
                        border: 0,
                        color: "primary.main",
                        "& .MuiDataGrid-columnHeaderTitle": Object.assign({}, n.typography.overline, {
                            color: "primary.light",
                            fontWeight: 900
                        }),
                        "&.MuiDataGrid-root .MuiDataGrid-columnHeader:focus, &.MuiDataGrid-root .MuiDataGrid-cell:focus": {
                            outline: "none"
                        },
                        "& .symbol , .side , .quantity, .price, .transactiontype, .status": {
                            fontWeight: 900
                        },
                        "& .status": {
                            minWidth: 50
                        },
                        "& .transactiontype": {
                            textTransform: "capitalize"
                        },
                        "& .buy": {
                            color: "common.green"
                        },
                        "& .sell": {
                            color: "common.red"
                        }
                    },
                    localeText: {
                        noRowsLabel: a("brokerage.table.no.rows"),
                        noResultsOverlayLabel: a("brokerage.table.no.result"),
                        footerRowSelected: t => a(1 !== t ? "brokerage.table.no.rows.selected" : "brokerage.table.no.row.selected", {
                            count: t.toLocaleString()
                        })
                    },
                    rows: r,
                    columns: We(i, a),
                    autoHeight: !0,
                    density: "compact",
                    disableColumnMenu: !0,
                    pageSize: He,
                    rowsPerPageOptions: [Qe]
                })
            }

            function Xe() {
                const {
                    tradeHistory: t,
                    isLoading: r
                } = $e(), n = (0, o.GV)(O.j$);
                return !r && t ? (0, y.jsx)(ze, {
                    currencyStatic: n,
                    tradeHistory: t
                }) : (0, y.jsx)(Oe, {})
            }
            var Je = n(81839),
                Ze = n(26201),
                Ke = n(7356),
                et = n(6212),
                tt = n(59697);
            const rt = () => {
                    const t = (0, o.GV)(d.PV),
                        r = (0, o.GV)(tt.rJ);
                    return (0, v.useMemo)((() => r && null != t ? t : R.$X.USD), [t, r])
                },
                nt = ({
                    currencyStatic: t,
                    title: r,
                    total: n,
                    totalInCrypto: a,
                    totalInFiat: i
                }) => {
                    const s = (0, u.A)(),
                        {
                            t: o
                        } = (0, g.Bd)(),
                        c = rt(),
                        d = (0, v.useMemo)((() => (0, M.vv)(n, (null == t ? void 0 : t.currencies) || {}, {
                            currency: c.toString()
                        })), [c, null == t ? void 0 : t.currencies, n]),
                        p = (0, v.useMemo)((() => (0, M.vv)(a, (null == t ? void 0 : t.currencies) || {}, {
                            currency: c.toString()
                        })), [c, null == t ? void 0 : t.currencies, a]),
                        x = (0, v.useMemo)((() => n ? (0, M.Ee)(a / n) : "0%"), [n, a]),
                        h = (0, v.useMemo)((() => (0, M.vv)(i, (null == t ? void 0 : t.currencies) || {}, {
                            currency: c.toString()
                        })), [c, null == t ? void 0 : t.currencies, i]),
                        f = (0, v.useMemo)((() => n ? (0, M.Ee)(i / n) : "0%"), [n, i]);
                    return (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "left",
                            marginBottom: 0,
                            flexWrap: "wrap"
                        },
                        children: [(0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_BOLD,
                                sx: {
                                    marginBottom: s.spacing(.5),
                                    color: "primary.main"
                                },
                                children: o("dashboard.label.".concat(r))
                            })
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0,
                                textAlign: "end"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_BOLD,
                                sx: {
                                    color: "primary.main"
                                },
                                children: d
                            })
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0
                            },
                            children: [(0, y.jsxs)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: [o("brokerage.account.cryptoBalance"), " "]
                            }), (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: x
                            })]
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0,
                                textAlign: "end"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: p
                            })
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0
                            },
                            children: [(0, y.jsxs)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: [o("brokerage.account.fiatBalance"), " "]
                            }), (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: f
                            })]
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "50%",
                                flexGrow: 0,
                                textAlign: "end"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: h
                            })
                        })]
                    })
                };

            function at({
                balance: t,
                balanceInCcy: r,
                currencyStatic: n,
                isCrypto: a
            }) {
                const i = rt(),
                    s = (0, v.useMemo)((() => a ? B.DW.convertToFormattedNumber(t, 8) : B.DW.convertToFormattedNumber(t, 2)), [a, t]),
                    o = (0, v.useMemo)((() => "~".concat((0, M.vv)(r, (null == n ? void 0 : n.currencies) || {}, {
                        currency: i
                    }))), [r, i, null == n ? void 0 : n.currencies]);
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center"
                    },
                    children: [(0, y.jsx)(m.A, {
                        variant: b.dL.H13_BOLD,
                        sx: {
                            color: "primary.main"
                        },
                        children: s
                    }), (0, y.jsx)(m.A, {
                        variant: b.dL.BODY_12_LIGHT,
                        sx: {
                            fontWeight: 300
                        },
                        children: o
                    })]
                })
            }

            function it({
                asset: t,
                holdingPercent: r,
                icon: n
            }) {
                const a = (0, u.A)();
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: [(0, y.jsx)(l.A, {
                        children: (0, y.jsx)("img", {
                            src: n,
                            width: 24,
                            height: 24,
                            alt: ""
                        })
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, y.jsx)(m.A, {
                            variant: b.dL.H14,
                            sx: {
                                color: "primary.main",
                                marginLeft: a.spacing(1)
                            },
                            children: t
                        }), (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_12_MEDIUM,
                            sx: {
                                marginLeft: a.spacing(1),
                                fontWeight: 300
                            },
                            children: r
                        })]
                    })]
                })
            }

            function st({
                currencyStatic: t,
                pnl: r
            }) {
                const n = r[0],
                    a = r[1],
                    i = rt(),
                    s = (0, v.useMemo)((() => (0, M.Ee)(n, {
                        signDisplay: "exceptZero",
                        minimumFractionDigits: 3
                    })), [n]),
                    o = (0, v.useMemo)((() => (0, M.vv)(a, (null == t ? void 0 : t.currencies) || {}, {
                        currency: i.toString(),
                        signDisplay: "exceptZero"
                    })), [a, i, null == t ? void 0 : t.currencies]),
                    c = (0, v.useMemo)((() => 0 === n ? "common.lightTeal" : n < 0 ? "common.red" : "common.green"), [n]);
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "end"
                    },
                    children: [(0, y.jsx)(m.A, {
                        sx: {
                            color: c
                        },
                        variant: b.dL.H13_BOLD,
                        children: s
                    }), (0, y.jsx)(m.A, {
                        variant: b.dL.BODY_12_MEDIUM,
                        sx: {
                            color: c
                        },
                        children: o
                    })]
                })
            }

            function lt({
                balances: t = [],
                currencyStatic: r
            }) {
                const n = (0, u.A)(),
                    {
                        t: a
                    } = (0, g.Bd)();
                return (0, y.jsxs)(l.A, {
                    sx: {
                        width: "100%"
                    },
                    children: [(0, y.jsx)(D.A, {
                        sx: {
                            mb: 1
                        }
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            marginBottom: n.spacing(.5),
                            padding: n.spacing(0, 1, 0, 1)
                        },
                        children: [(0, y.jsx)(l.A, {
                            sx: {
                                display: "flex",
                                flexBasis: "30%",
                                justifyContent: "center"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "common.accountsGreyColor"
                                },
                                children: a("brokerage.account.tableAsset")
                            })
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                display: "flex",
                                flexBasis: "40%",
                                justifyContent: "center"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "common.accountsGreyColor"
                                },
                                children: a("brokerage.account.tableBalance")
                            })
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                display: "flex",
                                flexBasis: "30%",
                                justifyContent: "right"
                            },
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    color: "common.accountsGreyColor"
                                },
                                children: a("brokerage.account.tablePnL")
                            })
                        })]
                    }), (t.length > 0 ? t : (0, M.be)()).map((t => (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            padding: n.spacing(0, 1, 1, 1)
                        },
                        children: [(0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "30%"
                            },
                            children: (0, y.jsx)(it, {
                                asset: t.asset,
                                holdingPercent: t.holdingPercent,
                                icon: t.icon
                            })
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "40%"
                            },
                            children: (0, y.jsx)(at, {
                                balance: t.balance,
                                balanceInCcy: t.balanceInCcy,
                                currencyStatic: r,
                                isCrypto: t.type === R.ay.CRYPTO
                            })
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                flexBasis: "30%"
                            },
                            children: (0, y.jsx)(st, {
                                currencyStatic: r,
                                pnl: t.pnl
                            })
                        })]
                    }, t.asset)))]
                })
            }
            const ot = (0, n(36293).Mz)(d.Ez, tt.rJ, tt.W4, d.Jt, d.PV, O.ad, d.$u, ((t, r, n, a, i, s) => {
                if (!s) return [];
                return (0, M.GB)().map((l => {
                    const o = l.name.toLowerCase(),
                        c = null != i ? i : R.$X.USD,
                        d = t ? Object.values(t).map((t => {
                            const a = t.ccy,
                                i = s[a],
                                o = (0, M.UF)(t, c),
                                d = (0, M.UF)(t, R.$X.USD),
                                u = (0, M.r1)(l.name, t),
                                m = r && r[o] && a !== c ? (0, M.MA)(a, u, r[o].last) : u,
                                p = n && a !== R.$X.USD ? (0, M.V8)(n[d]) : 0;
                            return {
                                asset: a,
                                type: i,
                                balance: u,
                                balanceInCcy: m,
                                pnl: [p, p && m ? p * m : 0],
                                icon: (0, M.sW)(a, i)
                            }
                        })) : [],
                        {
                            total: u,
                            totalInCrypto: m,
                            totalInFiat: p
                        } = (0, M.SB)(d);
                    return {
                        name: o,
                        balances: d.map((t => (0, M.EX)(t, u))).sort(((t, r) => t.balanceInCcy < r.balanceInCcy ? 1 : -1)),
                        isEnabled: (0, M.Ip)(l, a),
                        total: u,
                        totalInCrypto: m,
                        totalInFiat: p
                    }
                }))
            }));

            function ct({
                useRequestLinkToGetQuote: t = !1
            }) {
                const r = (0, o.jL)(),
                    n = (0, o.GV)(d.Ez),
                    a = (0, o.GV)(d.Zq),
                    i = rt(),
                    [s, l] = (0, v.useState)(!1),
                    c = (0, v.useCallback)((async () => Promise.all([l(!0)]).then((() => Promise.all([r((0, d.y5)())])))), [r]);
                return (0, v.useEffect)((() => {
                    const o = !t || s;
                    a === B.BS.FULFILLED && n && o && Promise.all([l(!1)]).then((() => {
                        const t = (0, M.an)(n, i),
                            a = (0, M.an)(n, R.$X.USD);
                        Promise.all([r((0, tt.Hg)(t)), r((0, tt.AG)(a))])
                    }))
                }), [n, i, r, a, s, t]), {
                    getMonetaryAccounts: c
                }
            }

            function dt() {
                const t = (0, u.A)(),
                    {
                        accountsBalance: r,
                        currencyStatic: n,
                        isLoading: a
                    } = function() {
                        const {
                            getMonetaryAccounts: t
                        } = ct({
                            useRequestLinkToGetQuote: !1
                        }), r = (0, o.GV)(d.Ez), n = (0, o.GV)(ot), a = (0, o.GV)(tt.rJ), i = (0, o.GV)(tt.W4), s = (0, o.GV)(d.Zq), l = (0, o.GV)(tt.JH), c = (0, o.GV)(tt.db), u = (0, o.GV)(O.j$);
                        return (0, v.useEffect)((() => {
                            r || t()
                        }), [r, t]), {
                            accountsBalance: n,
                            currencyStatic: u,
                            isLoading: null === r && s !== B.BS.FULFILLED || null === a && l !== B.BS.FULFILLED || null === i && c !== B.BS.FULFILLED
                        }
                    }(),
                    [i, s] = (0, v.useState)(r.map((() => !1)));
                return a ? (0, y.jsx)(Re, {
                    items: 3,
                    linesPerItem: 2,
                    sx: {
                        mt: 8
                    }
                }) : (0, y.jsx)(l.A, {
                    children: r.map(((r, a) => {
                        return r.isEnabled && (0, y.jsxs)(Je.A, {
                            expanded: !!i[a],
                            onChange: (l = a, (t, r) => {
                                s(i.map(((t, n) => l === n ? r : t)))
                            }),
                            sx: {
                                boxShadow: "none",
                                "&.Mui-expanded": {
                                    margin: 0
                                },
                                "&:before": {
                                    left: 16,
                                    right: 16
                                },
                                "&.Mui-expanded:before": {
                                    opacity: "1"
                                },
                                "& .MuiBox-root": {
                                    width: "100%"
                                }
                            },
                            children: [(0, y.jsx)(Ze.A, {
                                expandIcon: (0, y.jsx)(et.A, {
                                    color: "primary"
                                }),
                                id: "account-header",
                                sx: {
                                    "& .MuiAccordionSummary-content.Mui-expanded": {
                                        margin: t.spacing(1.5, 0)
                                    }
                                },
                                children: (0, y.jsx)(nt, {
                                    currencyStatic: n,
                                    title: r.name,
                                    total: r.total,
                                    totalInCrypto: r.totalInCrypto,
                                    totalInFiat: r.totalInFiat
                                })
                            }), (0, y.jsx)(Ke.A, {
                                children: (0, y.jsx)(lt, {
                                    balances: r.balances,
                                    currencyStatic: n
                                })
                            })]
                        }, a);
                        var l
                    }))
                })
            }
            var ut = n(49237),
                mt = n(47125),
                pt = n(23981),
                gt = n(61848),
                bt = n(90874);
            const xt = 17;

            function yt({
                currencyStatic: t,
                defaultTradedCcy: r = null,
                isMarginOfSimpleViewEnabled: n,
                setProvidedTradedCcy: a,
                brokerageCurrencyPairs: i,
                userAccounts: s
            }) {
                const {
                    t: l
                } = (0, g.Bd)(), {
                    getMaxTradeSizeToAmountValidation: u,
                    isMaxTradeSizeLoading: m
                } = function() {
                    const t = (0, o.GV)(O.j$),
                        r = (0, o.GV)(tt.LF),
                        n = (0, o.GV)(c.l0),
                        a = (0, o.GV)(c.to),
                        i = (0, v.useMemo)((() => {
                            var r;
                            return null != (r = null == t ? void 0 : t.currencies) ? r : {}
                        }), [null == t ? void 0 : t.currencies]);
                    return {
                        getMaxTradeSizeToAmountValidation: (0, v.useCallback)(((t, s, l) => {
                            var o;
                            if (a) return null;
                            const c = t.toUpperCase(),
                                d = null == n ? void 0 : n.maxTrade[c];
                            return Number(B.DW.convertToFormattedNumber(bt.S.convertCurrency(null != d ? d : 0, l, s, r || {}), null == (o = i[s]) ? void 0 : o.decimals).replace(new RegExp(",", "g"), ""))
                        }), [i, r, a, null == n ? void 0 : n.maxTrade]),
                        isMaxTradeSizeLoading: a
                    }
                }(), {
                    getMaxUserLimitToAmountValidation: p,
                    hasUserLimit: b
                } = function() {
                    const t = (0, o.GV)(O.j$),
                        r = (0, o.GV)(tt.LF),
                        n = (0, o.GV)(d.CU),
                        a = (0, v.useMemo)((() => {
                            var r;
                            return null != (r = null == t ? void 0 : t.currencies) ? r : {}
                        }), [null == t ? void 0 : t.currencies]),
                        i = !!n;
                    return {
                        getMaxUserLimitToAmountValidation: (0, v.useCallback)(((t, s) => {
                            var l;
                            const o = t === M.O8.BUY;
                            if (!i || !o) return null;
                            const c = n.limitAmount - n.exposureAmount;
                            return Number(B.DW.convertToFormattedNumber(bt.S.convertCurrency(c, null == n ? void 0 : n.exposureCurrency, s, r || {}), null == (l = a[s]) ? void 0 : l.decimals).replace(new RegExp(",", "g"), ""))
                        }), [a, i, r, null == n ? void 0 : n.exposureCurrency, null == n ? void 0 : n.limitAmount, null == n ? void 0 : n.exposureAmount]),
                        hasUserLimit: i
                    }
                }(), x = R.$X.USD, [y, h] = (0, v.useState)(), [f, C] = (0, v.useState)(), [A, S] = (0, v.useState)(!1), [j, k] = (0, v.useState)(null), I = (0, v.useCallback)((t => {
                    var r;
                    return null != (r = null == i ? void 0 : i.filter((r => r.traded === t)).map((t => t.settlement))) ? r : []
                }), [i]), T = (0, v.useMemo)((() => {
                    const t = r || R.$X.BTC,
                        n = I(t).length;
                    return {
                        action: M.O8.BUY,
                        amount: "",
                        amountSelect: n ? t : R.$X.USD,
                        settlementCcy: x,
                        tradedCcy: n ? t : R.$X.BTC
                    }
                }), [x, r, I]), w = (0, E.mN)({
                    defaultValues: T,
                    mode: "onChange"
                }), {
                    watch: L,
                    setValue: D,
                    reset: V,
                    getFieldState: U
                } = w, {
                    action: _,
                    amount: N,
                    amountSelect: P,
                    settlementCcy: G,
                    tradedCcy: $
                } = L(), q = (0, v.useCallback)((() => U("settlementCcy").isDirty), [U]), Y = (0, v.useCallback)((() => V({
                    action: _,
                    amount: N,
                    amountSelect: P,
                    settlementCcy: T.settlementCcy,
                    tradedCcy: $
                })), [V, _, N, P, $, T]), F = (0, v.useCallback)((async () => {
                    k(null), S(!0)
                }), []);
                (0, v.useEffect)((() => {
                    a($), D("settlementCcy", G), D("amountSelect", $), S(!1)
                }), [$, D, a, G]), (0, v.useEffect)((() => {
                    j && !N && (k(null), S(!1)), j && S(!1)
                }), [N, j]);
                const H = (0, v.useMemo)((() => l("ccy.label.BasketTop3")), [l]),
                    Q = (0, v.useMemo)((() => {
                        const r = {
                                placeholder: "",
                                validation: {
                                    min: void 0,
                                    max: void 0,
                                    maxLength: xt
                                }
                            },
                            a = R.$X.USDT_ERC20 === G ? R.$X.USDT : G;
                        var l, o, c, d;
                        if ($ === H && s && G) return r.placeholder = null != (l = s[a]) && l.brokerage ? `0 - ${B.DW.convertToFormattedNumber(null==(o=s[a])?void 0:o.brokerage,null==t?void 0:t.currencies[a].decimals)}` : "0", r.validation.min = 0, r.validation.max = null != (c = null == (d = s[a]) ? void 0 : d.brokerage) ? c : 0, r;
                        const g = null == i ? void 0 : i.find((t => t.traded === $ && t.settlement === G)),
                            x = null != t && t.currencies[null != P ? P : ""] && (null == t ? void 0 : t.currencies[null != P ? P : ""].type) === R.ay.CRYPTO ? 8 : 2;
                        if (g) {
                            var y;
                            const t = P === $ ? "tradedCcyRange" : "settlementCcyRange";
                            r.validation.min = Number(g.tradeRange.wallet[_][t].min), r.validation.max = Number(g.tradeRange.wallet[_][t].max);
                            const n = s && (!s[$] || 0 === (null == (y = s[$]) ? void 0 : y.brokerage)) && _ === M.O8.SELL;
                            r.placeholder = n ? B.DW.convertToFormattedNumber(0, x) : `${B.DW.convertToFormattedNumber(Number(g.tradeRange.wallet[_][t].min),x)} - ${B.DW.convertToFormattedNumber(Number(g.tradeRange.wallet[_][t].max),x)}`
                        }
                        if (n && !m) {
                            var h, v;
                            const t = null != (h = u(_, P, $)) ? h : 0;
                            t < (null != (v = r.validation.min) ? v : 0) && (r.validation.min = t), r.validation.max = t
                        } else if (b) {
                            var f, C;
                            const t = null != (f = p(_, P)) ? f : 0;
                            t > (null != (C = r.validation.max) ? C : 0) && (r.validation.max = t)
                        }
                        return r
                    }), [_, P, null == t ? void 0 : t.currencies, u, p, b, m, H, n, G, $, s, i]),
                    W = (0, v.useMemo)((() => ({
                        ifLess: t => {
                            var r;
                            const n = null != (r = Q.validation.min) ? r : 0;
                            return Number(t) >= n || l("validation.error.minSize.notmet", {
                                param0: n
                            })
                        }
                    })), [Q, l]),
                    z = (0, v.useMemo)((() => {
                        var t, r;
                        return (null != (t = null == i || null == (r = i.filter((t => t.settlement === G))) ? void 0 : r.map((t => {
                            var r, n;
                            return {
                                textKey: null != (r = t.traded) ? r : "",
                                value: null != (n = t.traded) ? n : "",
                                disabled: !1
                            }
                        }))) ? t : []).sort(((t, r) => t.value.localeCompare(r.value)))
                    }), [G, i]),
                    X = (0, v.useMemo)((() => I($).map((t => ({
                        textKey: null != t ? t : "",
                        value: null != t ? t : "",
                        disabled: !1
                    }))).sort(((t, r) => t.value.localeCompare(r.value)))), [I, $]),
                    J = (0, v.useRef)(),
                    Z = (0, v.useCallback)((() => {
                        const {
                            current: t
                        } = J;
                        t && t.triggerValidation()
                    }), [J]);
                return (0, v.useEffect)((() => {
                    const t = new URLSearchParams(window.location.search),
                        r = t.get("type"),
                        n = t.get("tradedCurrency"),
                        a = t.get("settlementCurrency"),
                        i = t.get("settlementCurrencyAmount");
                    r && D("action", "SELL" === r ? M.O8.SELL : M.O8.BUY), n && D("tradedCcy", n), a && D("settlementCcy", a), i && D("amount", i)
                }), [D]), {
                    activeCircularAnimation: A,
                    amountInputRef: J,
                    basketBrokerageRepeatedResponse: f,
                    brokerageQuoteError: j,
                    brokerageRepeatedResponse: y,
                    handleTriggerValidation: Z,
                    isMaxTradeSizeLoading: m,
                    methods: w,
                    onSubmit: F,
                    setActiveCircularAnimation: S,
                    setBasketBrokerageRepeatedResponse: C,
                    setBrokerageQuoteError: k,
                    setBrokerageRepeatedResponse: h,
                    settlementCurrencies: X,
                    validateAmount: W,
                    tradedCurrencies: z,
                    resetSettlementCcy: Y,
                    isSettlementCurrencyFieldDirty: q
                }
            }
            var ht = n(76784),
                vt = n(39748),
                ft = n(53e3);
            const Ct = 1e3,
                At = 5e3,
                St = 30,
                jt = 3;

            function kt({
                activeCircularAnimation: t,
                basketCurrencies: r,
                setActiveCircularAnimation: n,
                brokerageRepeatedResponse: a,
                basketBrokerageRepeatedResponse: s,
                setBrokerageRepeatedResponse: l,
                setBrokerageQuoteError: u,
                setBasketBrokerageRepeatedResponse: m
            }) {
                const {
                    t: p,
                    i18n: {
                        resolvedLanguage: b
                    }
                } = (0, g.Bd)(), x = (0, o.jL)(), {
                    getMonetaryAccounts: y
                } = ct({
                    useRequestLinkToGetQuote: !0
                }), {
                    getUserLimitInfo: h
                } = I(), {
                    updateTradeHistoryWithTimeout: f
                } = Ge(), {
                    watch: C,
                    setValue: A
                } = (0, E.xW)(), S = (0, o.GV)(d.zm), j = (0, o.GV)(d.Ez), k = (0, o.GV)(O.j$), T = (0, o.GV)(d.T0), w = (0, o.GV)(d.$u), L = (0, o.GV)(c.v8), {
                    amount: D,
                    settlementCcy: R,
                    tradedCcy: V,
                    amountSelect: U,
                    action: _,
                    leverage: P
                } = C(), [$, Y] = (0, v.useState)(0), [F, H] = (0, v.useState)(null), [Q, W] = (0, v.useState)(!1), [z, X] = (0, v.useState)(null), [J, Z] = (0, v.useState)(!1), [K, ee] = (0, v.useState)(!1), [te, re] = (0, v.useState)(St), [ne, ae] = (0, v.useState)(te), [ie, se] = (0, v.useState)(0), [le, oe] = (0, v.useState)(!1), [ce, de] = (0, v.useState)(""), [ue, me] = (0, v.useState)(!1);
                (0, v.useEffect)((() => {
                    const t = setInterval((() => {
                        se(0)
                    }), 5e3);
                    return () => clearInterval(t)
                }), [ie]);
                const pe = (0, v.useCallback)(((t, r) => {
                        if (M.NZ.QUOTE_EXPIRED === r || M.NZ.INVALID_QUOTE_ID === r) u("simpletrade.error.QUOTE_EXPIRED");
                        else {
                            const r = t === M.by.RFS600001 ? "simpletrade.error.general.tryagain" : "simpletrade.error.general.notavailable",
                                n = "simpletrade.error.errorText." + t;
                            u(`${p(r)} ${t?`(${t}) ${p(n)===n?"":p(n)}`:""}`)
                        }
                        F && clearInterval(F), W(!1), n(!1)
                    }), [u, p, F, n]),
                    ge = (0, v.useCallback)((t => {
                        if (!t) return pe();
                        const {
                            buyTradedCurrency: r,
                            errorCode: n,
                            isMtPreDealPreCheckSuccess: a = !1,
                            isPtsSufficient: i,
                            quotedSettlementCurrencyAmount: s,
                            quotedTradedCurrencyAmount: o,
                            responseCode: c,
                            settlementCurrency: d,
                            timeToLive: m,
                            tradedCurrency: g
                        } = t.data;
                        if (c === M.NZ.FULL_QUOTE) {
                            const r = Math.floor((null != m ? m : At) / Ct) - 1;
                            re(r), ae(r), l(t), Y(100), oe(!0)
                        } else if (c !== M.NZ.FULL_QUOTE && n) {
                            const t = n === M.by.RFS600001 ? "simpletrade.error.general.tryagain" : "simpletrade.error.general.notavailable",
                                r = "simpletrade.error.errorText." + n;
                            u(`${p(t)} (${n}) ${p(r)===r?"":p(r)}`)
                        } else c !== M.NZ.FULL_QUOTE && u(p("simpletrade.error.QUOTE_EXPIRED"));
                        if (!S || !j) return pe();
                        const {
                            isPtsEnabled: b,
                            isByPassPrefunding: x
                        } = S;
                        let y = !1,
                            h = !1;
                        if (P) X(a ? null : "simpletrade.no.available.balance");
                        else {
                            const t = j[g],
                                n = j[d],
                                a = (null == w ? void 0 : w.accountClassification) === B.tM.RETAIL;
                            if (r) {
                                const t = a ? (null == n ? void 0 : n.brokerage) + (null == n ? void 0 : n.availableBalance) : null == n ? void 0 : n.brokerage,
                                    r = t < Number(s);
                                y = !b && (void 0 === t || r), h = b && (!i && x || !i && r)
                            } else {
                                const r = a ? (null == t ? void 0 : t.brokerage) + (null == t ? void 0 : t.availableBalance) : null == t ? void 0 : t.brokerage,
                                    n = r < Number(o);
                                y = !b && (void 0 === r || n), h = b && (!i && x || !i && n)
                            }
                        }
                        const v = "RETAIL" === (null == w ? void 0 : w.accountClassification);
                        X(null != L && L.isVerified && y && !v ? "simpletrade.no.available.balance" : null != L && L.isVerified && h ? "simpletrade.insufficient.limit" : null != L && L.isVerified && null != L && L.isBuyTradeRestricted && _ === M.O8.BUY ? "simpletrade.buy.trade.restricted.message" : null), Z(!1), de(`${h?"insufficient_limit ":""}${y?"insufficient_funds":""}`), y && v && me(!0)
                    }), [S, j, P, null == w ? void 0 : w.accountClassification, null == L ? void 0 : L.isVerified, null == L ? void 0 : L.isBuyTradeRestricted, _, pe, l, u, p]),
                    be = (0, v.useCallback)((t => {
                        if (!t) return pe();
                        const {
                            isPtsSufficient: r,
                            quoteResponses: n,
                            responseCode: a,
                            timeToLive: i
                        } = t.data;
                        if (t.status && n.length > 0) {
                            const r = Math.floor((null != i ? i : At) / Ct) - 1;
                            re(r), ae(r), m(t), Y(100)
                        } else a !== M.NZ.FULL_QUOTE && u(p("simpletrade.error.QUOTE_EXPIRED"));
                        if (!S || !j) return pe();
                        const {
                            isPtsEnabled: s,
                            isByPassPrefunding: l
                        } = S;
                        if (_ === M.O8.BUY) {
                            var o;
                            const t = n.map((t => {
                                    var r;
                                    return null != (r = t.quotedSettlementCurrencyAmount) ? r : 0
                                })).reduce(((t, r) => t + r), 0),
                                {
                                    settlementCurrency: a
                                } = n[0],
                                i = null == (o = j[a]) ? void 0 : o.brokerage,
                                c = i < t,
                                d = !s && (N()(i) || c) || s && (!r && l || !r && c);
                            X(d ? "simpletrade.no.available.balance" : null)
                        } else X(n.every((t => {
                            var n;
                            const a = null == (n = j[t.tradedCurrency]) ? void 0 : n.brokerage,
                                i = a < Number(t.quotedTradedCurrencyAmount);
                            return !s && (N()(a) || i) || s && (!r && l || !r && i)
                        })) ? "simpletrade.no.available.balance" : null);
                        Z(!1)
                    }), [_, pe, S, m, u, p, j]),
                    xe = (0, v.useCallback)((t => {
                        var r, n;
                        const {
                            status: a,
                            data: i
                        } = t;
                        var s, l, o;
                        if (null != i && null != (r = i.error) && r.errors)
                            if (null != i && null != (s = i.error) && null != (s = s.errors) && s.tradedCurrencyAmount) u(p(null == i || null == (l = i.error) || null == (l = l.errors) || null == (l = l.tradedCurrencyAmount) ? void 0 : l.i18n, null == i || null == (o = i.error) || null == (o = o.errors) || null == (o = o.tradedCurrencyAmount) ? void 0 : o.params));
                            else if (i.error.errors.settlementCurrencyAmount) {
                            var c, d;
                            u(p(null == i || null == (c = i.error) || null == (c = c.errors) || null == (c = c.settlementCurrencyAmount) ? void 0 : c.i18n, null == i || null == (d = i.error) || null == (d = d.errors) || null == (d = d.settlementCurrencyAmount) ? void 0 : d.params))
                        } else u(p("simpletrade.error.QUOTE_EXPIRED"));
                        else if (null != i && null != (n = i.error) && n.i18n) {
                            var m, g;
                            u(p(null == i || null == (m = i.error) ? void 0 : m.i18n, null == (g = i.error) ? void 0 : g.params))
                        } else {
                            let t = "simpletrade.error.general.notavailable";
                            const r = a ? `(${a})` : "";
                            400 === a ? t = "simpletrade.error.general.somethingwrong" : 401 === a ? t = "simpletrade.error.general.logoutloginmessage" : 403 === a && (t = "simpletrade.error.general.sessionexpired"), u(`${p(t)} ${r}`)
                        }
                    }), [u, p]),
                    ye = (0, v.useCallback)((t => r => {
                        clearInterval(t), H(null), xe(r), Z(!1)
                    }), [xe]),
                    he = (0, v.useMemo)((() => p("ccy.label.BasketTop3")), [p]),
                    ve = (0, v.useCallback)((t => {
                        const n = !(null == T || !T.uuid),
                            a = !(null == T || !T.ownerUuid);
                        n && a ? V === he && _ && j && R ? (Z(!0), G.r.basketTrade({
                            accountGroupUuid: T.uuid,
                            userUuid: T.ownerUuid,
                            basketSettlementCurrency: R,
                            side: _,
                            isInvoice: !1,
                            basketRequests: r.slice(0, jt).filter((t => {
                                var r, n;
                                return (null == k || null == (r = k.currencyPairs[`${t}${R}`]) ? void 0 : r.simpleTradeEnabled) && (_ !== M.O8.SELL || (null == (n = j[t]) ? void 0 : n.balance))
                            })).map((t => ({
                                tradedCurrency: t
                            }))),
                            basketSettlementCurrencyAmount: Number(D)
                        }).then(be, ye(t)).catch((t => {
                            console.error("Error occurred during processing quote response\n", t)
                        })).finally((async () => {
                            await Promise.all([y(), h(), f()])
                        }))) : V && R && (Z(!0), G.r.simpleTrade(Object.assign({
                            accountGroupUuid: T.uuid,
                            userUuid: T.ownerUuid,
                            tradedCurrency: V,
                            settlementCurrency: R,
                            isInvoice: !1,
                            side: _
                        }, U === V ? {
                            tradedCurrencyAmount: Number(D)
                        } : {
                            settlementCurrencyAmount: Number(D)
                        }, P ? {
                            marginLeverage: Number(P)
                        } : {})).then(ge, ye(t)).catch((t => {
                            console.error("Error occurred during processing quote response\n", t)
                        })).finally((async () => {
                            await Promise.all([y(), P ? Promise.resolve() : h(), f()])
                        }))) : ye(t)({
                            status: 400
                        })
                    }), [null == T ? void 0 : T.uuid, null == T ? void 0 : T.ownerUuid, V, he, _, j, R, ye, r, D, be, null == k ? void 0 : k.currencyPairs, y, h, f, U, P, ge]);
                (0, v.useEffect)((() => {
                    var t;
                    le && (0, i.BY)("quote_price_cta", "quote request", null != V ? V : "", null != R ? R : "", null != U ? U : "", null != _ ? _ : "", null != b ? b : "", Number(D), le, null != (t = null == T ? void 0 : T.ownerUuid) ? t : "", null != ce ? ce : "")
                }), [V, R, U, _, b, D, le, T, ce]), (0, v.useEffect)((() => {
                    var t;
                    Q && (0, i.BY)("trade_price_cta", "trade request", null != V ? V : "", null != R ? R : "", null != U ? U : "", null != _ ? _ : "", null != b ? b : "", Number(D), Q, null != (t = null == T ? void 0 : T.ownerUuid) ? t : "", null != ce ? ce : "")
                }), [V, R, U, _, b, D, Q, T, ce]), (0, v.useEffect)((() => {
                    Z(!0)
                }), []), (0, v.useEffect)((() => {
                    let r;
                    return t ? (r = setInterval((() => {
                        if ($ > 0) {
                            const t = ne > 0 ? ne - 1 : 0;
                            Y(t / te * 100), ae(t)
                        } else Q || K || ve(r)
                    }), Ct), r || H(r)) : F && (H(null), Y(0), clearInterval(F)), () => {
                        clearInterval(r), H(null)
                    }
                }), [t, F, ne, $, ve, Q, te, K]);
                const fe = (0, v.useCallback)((() => {
                        W(!1), n(!1), A("amount", ""), f()
                    }), [W, n, A, f]),
                    Ce = (0, v.useCallback)((() => {
                        Y(0), u(null), n(!0)
                    }), [u, n, Y]),
                    Ae = (0, v.useCallback)((t => {
                        xe(t), F && clearInterval(F), W(!1), n(!1)
                    }), [xe, F, n]),
                    Se = (0, v.useCallback)((async () => {
                        var t;
                        const r = await q.iR.getUserMonetaryAccounts({
                            subaccountUuid: null == T ? void 0 : T.uuid,
                            limit: 1
                        });
                        await Promise.all([x((0, d.ie)(null != (t = null == r ? void 0 : r.accountGroupsData.accountGroups[0]) ? t : null)), y(), h(), f()])
                    }), [x, y, h, f, T]),
                    je = (0, v.useCallback)((() => {
                        var t;
                        const r = !(null == T || !T.uuid),
                            n = !(null == T || !T.ownerUuid);
                        r && n ? null != a && null != (t = a.data) && t.quoteId && (ee(!0), G.r.postConfirmQuote({
                            quoteId: a.data.quoteId,
                            accountGroupUuid: T.uuid,
                            userUuid: T.ownerUuid
                        }).then((t => {
                            var r, n, a;
                            (null == t || null == (r = t.data) ? void 0 : r.responseCode) === M.NZ.EXECUTED ? (X(null), Se().finally((() => {
                                W(!0), ee(!1), F && clearInterval(F)
                            }))) : null != t && null != (n = t.data) && n.errorCode && null != t && null != (a = t.data) && a.responseCode ? pe(null == t ? void 0 : t.data.errorCode, null == t ? void 0 : t.data.responseCode) : pe()
                        }), Ae).catch((t => {
                            console.error("Error occurred during processing confirm quote response\n", t)
                        }))) : pe()
                    }), [a, F, pe, Ae, null == T ? void 0 : T.uuid, null == T ? void 0 : T.ownerUuid, Se]),
                    ke = (0, v.useCallback)((() => {
                        var t;
                        null != s && s.data.quoteResponses && (ee(!0), G.r.postBasketConfirmQuote({
                            basketRequests: s.data.quoteResponses.map((t => {
                                var r;
                                return {
                                    quoteId: null != (r = t.quoteId) ? r : ""
                                }
                            })),
                            accountGroupUuid: null != (t = null == T ? void 0 : T.uuid) ? t : ""
                        }).then((t => {
                            null != t && t.data && t.data.every((t => t.responseCode === M.NZ.EXECUTED)) ? (X(null), Se().finally((() => {
                                W(!0), ee(!1), F && clearInterval(F)
                            }))) : pe()
                        }), Ae).catch((t => {
                            console.error("Error occurred during processing confirm basket quote response\n", t)
                        })))
                    }), [s, F, pe, Ae, T, Se]);
                return {
                    circularAnimationInterval: F,
                    confirmBasketSaveQuote: ke,
                    confirmRequestInProgress: K,
                    confirmSaveQuote: je,
                    confirmSaveQuoteBtnState: z,
                    isIRFQ3: he,
                    progressTime: ne,
                    refreshQuote: Ce,
                    requestCircularProgressValue: $,
                    requestLoading: J,
                    resetTradeForm: fe,
                    setRequestCircularProgressValue: Y,
                    setSuccessTradeMsgState: W,
                    successTradeMsgState: Q,
                    retailInsufficientFunds: ue
                }
            }
            var Bt = n(16745);

            function It(t) {
                const r = (0, Se.Ay)((t => (0, y.jsx)(ye.Ay, Object.assign({}, t))))((({
                    theme: t
                }) => ({
                    [`&.${Bt.A.item}.no-spacing`]: {
                        paddingTop: t.spacing(0)
                    }
                })));
                return (0, y.jsx)(r, Object.assign({}, t))
            }

            function Tt({
                brokerageRepeatedResponse: t,
                currencyStatic: r
            }) {
                var n;
                const {
                    t: a
                } = (0, g.Bd)(), i = (0, u.A)(), {
                    watch: s
                } = (0, E.xW)(), {
                    tradedCcy: l,
                    settlementCcy: o,
                    leverage: c
                } = s(), d = (0, v.useMemo)((() => "CRYPTO" === (null == r ? void 0 : r.currencies[l].type) && "CRYPTO" === (null == r ? void 0 : r.currencies[o].type)), [r, l, o]), p = (0, v.useMemo)((() => !!M.IN.find((t => l === t)) || !!M.IN.find((t => o === t))), [l, o]), {
                    rateDecimals: x,
                    totalDecimals: h
                } = (0, v.useMemo)((() => d && !p || p ? {
                    rateDecimals: 8,
                    totalDecimals: 8
                } : {
                    rateDecimals: void 0,
                    totalDecimals: void 0
                }), [d, p]), f = (0, v.useMemo)((() => {
                    var n;
                    return (0, M.vv)(null != (n = null == t ? void 0 : t.data.retailRateInSettlementCurrency) ? n : 0, (null == r ? void 0 : r.currencies) || {}, {
                        currency: o,
                        maximumFractionDigits: x
                    })
                }), [null == t ? void 0 : t.data.retailRateInSettlementCurrency, null == r ? void 0 : r.currencies, o, x]);
                return (0, y.jsxs)(ye.Ay, {
                    container: !0,
                    direction: "row",
                    sx: {
                        color: "primary.main"
                    },
                    spacing: 1,
                    children: [(0, y.jsx)(ye.Ay, {
                        item: !0,
                        xs: 12,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            children: a("simpletrade.countdown.pending.message")
                        })
                    }), (0, y.jsxs)(It, {
                        item: !0,
                        xs: 4,
                        md: 6,
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            gap: "4px"
                        },
                        children: [(0, y.jsx)(oe.A, {
                            component: "img",
                            sx: {
                                width: 24
                            },
                            image: `/images/currencies/crypto/${l}.svg`
                        }), (0, y.jsx)(m.A, {
                            variant: b.dL.H14_BOLD,
                            children: a(`ccy.label.${l}`)
                        })]
                    }), (0, y.jsx)(It, {
                        item: !0,
                        xs: 8,
                        md: 6,
                        sx: i.mixins.quoteConfirmation,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.H14_BOLD,
                            children: null == t ? void 0 : t.data.quotedTradedCurrencyAmount
                        })
                    }), (0, y.jsx)(D.A, {
                        sx: i.mixins.quoteConfirmationDivider
                    }), (0, y.jsx)(It, {
                        item: !0,
                        className: "no-spacing",
                        xs: 4,
                        md: 6,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            children: a("simpletrade.countdown.rate.label")
                        })
                    }), (0, y.jsx)(It, {
                        item: !0,
                        className: "no-spacing",
                        xs: 8,
                        md: 6,
                        sx: i.mixins.quoteConfirmation,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            children: f
                        })
                    }), (0, y.jsx)(D.A, {
                        sx: i.mixins.quoteConfirmationDivider
                    }), c && (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(It, {
                            item: !0,
                            className: "no-spacing",
                            xs: 4,
                            md: 6,
                            children: (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                children: a("simpletrade.countdown.leverage.label")
                            })
                        }), (0, y.jsx)(It, {
                            item: !0,
                            className: "no-spacing",
                            xs: 8,
                            md: 6,
                            sx: i.mixins.quoteConfirmation,
                            children: (0, y.jsxs)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                children: [c, " X"]
                            })
                        }), (0, y.jsx)(D.A, {
                            sx: i.mixins.quoteConfirmationDivider
                        })]
                    }), (0, y.jsx)(It, {
                        item: !0,
                        className: "no-spacing",
                        xs: 4,
                        md: 6,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.H14_BOLD,
                            children: a("simpletrade.countdown.total.label")
                        })
                    }), (0, y.jsx)(It, {
                        item: !0,
                        className: "no-spacing",
                        xs: 8,
                        md: 6,
                        sx: i.mixins.quoteConfirmation,
                        children: (0, y.jsx)(m.A, {
                            variant: b.dL.H14_BOLD,
                            children: (0, M.vv)(null != (n = null == t ? void 0 : t.data.quotedSettlementCurrencyAmount) ? n : 0, (null == r ? void 0 : r.currencies) || {}, {
                                currency: o,
                                maximumFractionDigits: h
                            })
                        })
                    })]
                })
            }

            function Ot({
                resetTradeForm: t
            }) {
                const r = (0, u.A)(),
                    {
                        t: n
                    } = (0, g.Bd)(),
                    a = (0, o.GV)(x.Wb);
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        minHeight: 300
                    },
                    children: [(0, y.jsx)(l.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            marginTop: 5
                        },
                        children: (0, y.jsx)(z.A, {
                            sx: {
                                fontSize: "3rem",
                                color: r.palette.grey[700]
                            }
                        })
                    }), (0, y.jsx)(m.A, {
                        sx: {
                            color: r.palette.primary.main,
                            margin: r.spacing(1, 0),
                            textAlign: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: p.NN.sanitizeHtml(n("simpletrade.countdown.orderplaced.message", {
                                brand: a
                            }))
                        }
                    }), (0, y.jsx)(C.A, {
                        onClick: t,
                        sx: {
                            display: "block",
                            backgroundColor: r.palette.grey[700],
                            width: "100%",
                            marginTop: 10,
                            color: "common.emailButtonText",
                            "&:hover": {
                                backgroundColor: r.palette.grey[600]
                            }
                        },
                        children: n("button.ok.label")
                    })]
                })
            }

            function wt({
                activeCircularAnimation: t,
                basketBrokerageRepeatedResponse: r,
                brokerageRepeatedResponse: n,
                setActiveCircularAnimation: a,
                setBasketBrokerageRepeatedResponse: i,
                setBrokerageQuoteError: s,
                setBrokerageRepeatedResponse: d
            }) {
                const {
                    t: p
                } = (0, g.Bd)(), x = (0, u.A)(), h = (0, vt.Zp)(), v = (0, o.GV)(c.xk), f = (0, o.GV)(O.j$), A = (0, o.GV)(c.v8), {
                    watch: S
                } = (0, E.xW)(), {
                    action: j,
                    amountSelect: k,
                    tradedCcy: I
                } = S(), {
                    circularAnimationInterval: T,
                    confirmBasketSaveQuote: L,
                    confirmRequestInProgress: D,
                    confirmSaveQuote: R,
                    progressTime: V,
                    confirmSaveQuoteBtnState: _,
                    isIRFQ3: N,
                    refreshQuote: P,
                    requestCircularProgressValue: G,
                    requestLoading: $,
                    resetTradeForm: q,
                    setRequestCircularProgressValue: Y,
                    successTradeMsgState: F,
                    retailInsufficientFunds: H
                } = kt({
                    activeCircularAnimation: t,
                    basketCurrencies: v,
                    brokerageRepeatedResponse: n,
                    basketBrokerageRepeatedResponse: r,
                    setBasketBrokerageRepeatedResponse: i,
                    setActiveCircularAnimation: a,
                    setBrokerageRepeatedResponse: d,
                    setBrokerageQuoteError: s
                });
                return F ? (0, y.jsx)(Ot, {
                    resetTradeForm: q
                }) : $ || D ? (0, y.jsx)(l.A, {
                    sx: {
                        minHeight: 315,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    },
                    children: (0, y.jsx)(U.A, {
                        size: 80
                    })
                }) : (0, y.jsxs)(l.A, {
                    children: [(0, y.jsxs)(l.A, {
                        sx: I === N ? {
                            display: "flex",
                            flexDirection: "column-reverse",
                            justifyContent: "center"
                        } : {
                            display: "flex",
                            justifyContent: "center",
                            padding: x.spacing(1),
                            backgroundColor: "common.tradePanel"
                        },
                        children: [I === N && r && (null == r ? void 0 : r.data.quoteResponses.length) < jt && (0, y.jsx)(m.A, {
                            variant: b.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "common.red"
                            },
                            children: p("simpletrade.warning.basket.quote.incomplete")
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                alignItems: "center",
                                borderRight: `1px solid ${x.palette.common.accountsGreyColor}`,
                                display: "flex",
                                flexDirection: "column",
                                flexBasis: "30%",
                                gap: x.spacing(1),
                                justifyContent: "space-around",
                                padding: x.spacing(2, 2, .5, 2),
                                textAlign: "center",
                                minHeight: 175
                            },
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.H14_BOLD,
                                sx: {
                                    color: "primary.main"
                                },
                                children: p("simpletrade.countdown.timetolift.label")
                            }), (0, y.jsxs)(l.A, {
                                sx: {
                                    position: "relative"
                                },
                                children: [(0, y.jsx)(U.A, {
                                    size: 70,
                                    color: "primary",
                                    variant: "determinate",
                                    value: G
                                }), (0, y.jsxs)(m.A, {
                                    sx: {
                                        width: 70,
                                        height: 70,
                                        top: 0,
                                        left: 0,
                                        bottom: 0,
                                        right: 0,
                                        position: "absolute",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    },
                                    variant: b.dL.H16_BOLD,
                                    color: "primary",
                                    component: "div",
                                    children: [B.DW.numWithLeadZero(V, 2), "s"]
                                })]
                            }), (0, y.jsx)(ht.A, {
                                component: "button",
                                onClick: P,
                                children: p("simpletrade.countdown.refresh.label")
                            })]
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                flexBasis: "70%",
                                padding: x.spacing(2)
                            },
                            children: [!!_ && (0, y.jsx)(w.bg, {
                                errorData: p(_),
                                fieldName: ""
                            }), (0, y.jsx)(Tt, {
                                brokerageRepeatedResponse: n,
                                currencyStatic: f
                            })]
                        })]
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [!1 === (null == A ? void 0 : A.isVerified) ? (0, y.jsx)(C.A, {
                            sx: Object.assign({
                                margin: x.spacing(2, 0),
                                textTransform: "uppercase"
                            }, x.mixins.quoteVerifyAccountButton),
                            onClick: () => {
                                window.location.href = "/settings/verify"
                            },
                            children: p("simpletrade.verify.account.button")
                        }) : j === M.O8.BUY && !0 === (null == A ? void 0 : A.isBuyTradeRestricted) ? (0, y.jsx)(C.A, {
                            onClick: () => {
                                h(ft.GJ[ft.pS.SUITABILITY].path)
                            },
                            sx: Object.assign({
                                margin: x.spacing(2, 0),
                                textTransform: "uppercase"
                            }, x.mixins.quoteVerifyAccountButton),
                            children: p("simpletrade.buy.trade.restricted.button.label")
                        }) : (0, y.jsx)(C.A, {
                            sx: Object.assign({
                                margin: x.spacing(2, 0),
                                textTransform: "uppercase"
                            }, j === M.O8.BUY ? x.mixins.quoteFormBuyButton : x.mixins.quoteFormSellButton),
                            disabled: !!_ && !H,
                            onClick: () => {
                                k === N ? L() : H ? h(ft.GJ[ft.pS.PORTFOLIO].path) : R()
                            },
                            children: H ? p("brokerage.quote.insufficientFunds.button.label") : p("simpletrade.countdown.confirm.label", {
                                action: p("simpletrade.countdown." + j + ".label")
                            })
                        }), (0, y.jsx)(C.A, {
                            sx: {
                                color: "primary.main"
                            },
                            variant: "outlined",
                            onClick: () => {
                                a(!1), Y(0), T && clearInterval(T)
                            },
                            children: p("button.cancel.label")
                        })]
                    })]
                })
            }
            var Et = n(81481),
                Lt = n(16101);
            const Dt = (0, Se.Ay)(Lt.A)((({
                theme: t
            }) => ({
                "& .MuiToggleButtonGroup-grouped": {
                    flexGrow: 1,
                    border: 1,
                    borderColor: t.palette.common.lightTeal,
                    borderStyle: "solid",
                    color: t.palette.common.lightTeal,
                    "&.Mui-selected": {
                        backgroundColor: t.palette.common.lightTeal,
                        color: t.palette.common.headerText,
                        "&:hover": {
                            backgroundColor: t.palette.common.hoveredPrimary
                        }
                    }
                }
            })));

            function Mt({
                isMarginOfSimpleViewEnabled: t,
                handleTriggerValidation: r,
                methods: n,
                setIsMarginOfSimpleViewEnabled: i
            }) {
                const {
                    t: s
                } = (0, g.Bd)(), {
                    handleLeverageOnChange: u,
                    handleMarginSwitchOnChange: p,
                    isBrokerageMarginDisabled: x,
                    marginTradeLeverageOptions: h,
                    maxTradeSize: f
                } = function({
                    isMarginOfSimpleViewEnabled: t,
                    handleTriggerValidation: r,
                    methods: n,
                    setIsMarginOfSimpleViewEnabled: a,
                    t: i
                }) {
                    const s = (0, o.jL)(),
                        l = (0, o.GV)(O.j$),
                        u = (0, o.GV)(d.T0),
                        m = (0, o.GV)(tt.LF),
                        p = (0, o.GV)(d.ys),
                        g = (0, o.GV)(c.l0),
                        b = (0, o.GV)(c.to),
                        {
                            action: x,
                            amountSelect: y,
                            leverage: h,
                            tradedCcy: f
                        } = n.watch(),
                        [C, A] = (0, v.useState)("--"),
                        S = (0, v.useCallback)((() => {
                            let r = null;
                            !t && null != p && p.haircuts && (r = M.JN.ONE), a((t => !t)), n.setValue("leverage", r)
                        }), [t, null == p ? void 0 : p.haircuts, n, a]),
                        j = (0, v.useCallback)(((t, r) => {
                            r && n.setValue("leverage", r)
                        }), [n]),
                        k = (0, v.useMemo)((() => {
                            var t;
                            return null != (t = null == l ? void 0 : l.currencies) ? t : {}
                        }), [null == l ? void 0 : l.currencies]),
                        I = (0, v.useMemo)((() => {
                            const t = (t, r) => {
                                if (null == p || !p.haircuts) return !0;
                                const n = null == p ? void 0 : p.haircuts[t];
                                return !n || !n.active || Number(r) > 100 / n.initialMargin
                            };
                            return [{
                                key: M.JN.ONE,
                                value: M.JN.ONE,
                                disabled: t(f, M.JN.ONE)
                            }, {
                                key: M.JN.TWO,
                                value: M.JN.TWO,
                                disabled: t(f, M.JN.TWO)
                            }, {
                                key: M.JN.THREE,
                                value: M.JN.THREE,
                                disabled: t(f, M.JN.THREE)
                            }, {
                                key: M.JN.FOUR,
                                value: M.JN.FOUR,
                                disabled: t(f, M.JN.FOUR)
                            }, {
                                key: M.JN.FIVE,
                                value: M.JN.FIVE,
                                disabled: t(f, M.JN.FIVE)
                            }]
                        }), [null == p ? void 0 : p.haircuts, f]),
                        T = (0, v.useMemo)((() => I.every((({
                            disabled: t
                        }) => t))), [I]);
                    return (0, v.useEffect)((() => {
                        if (!t) return;
                        const r = null == u ? void 0 : u.ownerUuid,
                            n = null == u ? void 0 : u.uuid;
                        r && n && x && h && f && s((0, c.ks)({
                            maxTradeSizeRequest: {
                                currency: f,
                                leverage: h,
                                userUuid: r
                            },
                            accountGroupUuid: n
                        }))
                    }), [s, u, x, h, f, t]), (0, v.useEffect)((() => {
                        if (!t) return;
                        const r = x.toUpperCase(),
                            n = null == g ? void 0 : g.maxTrade[r];
                        if (b) A(i("simpletrade.countdown.maximumtrade_loading.label"));
                        else if (h) {
                            var a;
                            A(B.DW.currencyCode(y, bt.S.convertCurrency(null != n ? n : 0, f, y, m || {}), null == (a = k[y]) ? void 0 : a.decimals))
                        } else A("--")
                    }), [x, y, k, t, h, m, g, b, f, i]), (0, v.useEffect)((() => {
                        t && null != p && p.haircuts && n.setValue("leverage", M.JN.ONE)
                    }), [x, null == p ? void 0 : p.haircuts, n, t]), (0, v.useEffect)((() => {
                        T && (a(!1), n.setValue("leverage", null))
                    }), [T, a, n]), (0, v.useEffect)((() => {
                        t && r()
                    }), [r, t, g]), {
                        handleLeverageOnChange: j,
                        handleMarginSwitchOnChange: S,
                        isBrokerageMarginDisabled: T,
                        marginTradeLeverageOptions: I,
                        maxTradeSize: C
                    }
                }({
                    isMarginOfSimpleViewEnabled: t,
                    handleTriggerValidation: r,
                    methods: n,
                    setIsMarginOfSimpleViewEnabled: i,
                    t: s
                }), {
                    leverage: C
                } = n.watch();
                return (0, y.jsx)(l.A, {
                    sx: {
                        color: "common.lightTeal"
                    },
                    children: (0, y.jsxs)(ye.Ay, {
                        container: !0,
                        spacing: 1,
                        children: [(0, y.jsxs)(ye.Ay, {
                            item: !0,
                            container: !0,
                            gap: .5,
                            justifyContent: "flex-end",
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_MEDIUM,
                                sx: {
                                    pt: 1
                                },
                                children: s("simpletrade.countdown.margin.label")
                            }), (0, y.jsx)(a.m_, {
                                iconSx: {
                                    p: 0
                                },
                                children: (0, y.jsx)(m.A, {
                                    variant: b.dL.BODY_12_MEDIUM,
                                    component: "p",
                                    children: s("simpletrade.countdown.margin.description.label")
                                })
                            }), (0, y.jsx)(je.A, {
                                checked: t,
                                onChange: p,
                                disabled: x,
                                inputProps: {
                                    "aria-label": "controlled"
                                },
                                "data-test-id": "margin-trade-switch"
                            })]
                        }), (0, y.jsxs)(ye.Ay, {
                            item: !0,
                            container: !0,
                            sx: Object.assign({}, t ? {} : {
                                display: "none"
                            }),
                            children: [(0, y.jsxs)(ye.Ay, {
                                item: !0,
                                container: !0,
                                gap: .5,
                                sx: {
                                    pb: 2
                                },
                                children: [(0, y.jsxs)(ye.Ay, {
                                    item: !0,
                                    children: [(0, y.jsx)(m.A, {
                                        variant: b.dL.BODY_12_MEDIUM,
                                        children: s("simpletrade.countdown.leverage.label")
                                    }), (0, y.jsx)(a.m_, {
                                        iconSx: {
                                            p: 0,
                                            pl: .25
                                        },
                                        children: (0, y.jsxs)(y.Fragment, {
                                            children: [(0, y.jsx)(m.A, {
                                                variant: b.dL.BODY_12_MEDIUM,
                                                component: "p",
                                                children: s("simpletrade.countdown.leverage.description.label")
                                            }), (0, y.jsx)(m.A, {
                                                variant: b.dL.BODY_12_MEDIUM,
                                                component: "p",
                                                children: s("simpletrade.countdown.leverage.description.example.label")
                                            })]
                                        })
                                    })]
                                }), (0, y.jsx)(Dt, {
                                    color: "secondary",
                                    size: "small",
                                    fullWidth: !0,
                                    exclusive: !0,
                                    value: C,
                                    onChange: u,
                                    children: h.map((t => (0, y.jsxs)(Et.A, {
                                        value: t.value,
                                        disabled: t.disabled,
                                        children: [t.value, " X"]
                                    }, t.key)))
                                })]
                            }), (0, y.jsxs)(ye.Ay, {
                                item: !0,
                                container: !0,
                                gap: .5,
                                justifyContent: "space-between",
                                children: [(0, y.jsxs)(ye.Ay, {
                                    item: !0,
                                    children: [(0, y.jsx)(m.A, {
                                        variant: b.dL.BODY_12_MEDIUM,
                                        children: s("simpletrade.countdown.maximumtrade.label")
                                    }), (0, y.jsx)(a.m_, {
                                        iconSx: {
                                            p: 0,
                                            pl: .25
                                        },
                                        children: (0, y.jsx)(m.A, {
                                            variant: b.dL.BODY_12_MEDIUM,
                                            component: "p",
                                            children: s("simpletrade.countdown.maximumtrade.description.label")
                                        })
                                    })]
                                }), (0, y.jsx)(ye.Ay, {
                                    item: !0,
                                    justifyContent: "center",
                                    alignItems: "center",
                                    sx: {
                                        display: "flex"
                                    },
                                    children: (0, y.jsx)(m.A, {
                                        variant: b.dL.H12_BOLD,
                                        sx: {
                                            color: "primary.main"
                                        },
                                        children: f
                                    })
                                })]
                            })]
                        })]
                    })
                })
            }

            function Rt({
                defaultTradedCcy: t,
                brokerageCurrencyPairs: r,
                isMarginOfSimpleViewEnabled: n,
                setIsMarginOfSimpleViewEnabled: a,
                setProvidedTradedCcy: i
            }) {
                const {
                    t: s
                } = (0, g.Bd)(), c = (0, u.A)(), p = (0, o.GV)(O.j$), x = (0, o.GV)(d.Jt), h = (0, o.GV)(d.Ez), v = (0, o.GV)(d.$u), {
                    activeCircularAnimation: f,
                    amountInputRef: A,
                    basketBrokerageRepeatedResponse: S,
                    brokerageQuoteError: j,
                    brokerageRepeatedResponse: k,
                    handleTriggerValidation: B,
                    isMaxTradeSizeLoading: I,
                    methods: T,
                    onSubmit: L,
                    setActiveCircularAnimation: D,
                    setBasketBrokerageRepeatedResponse: R,
                    setBrokerageQuoteError: V,
                    setBrokerageRepeatedResponse: U,
                    settlementCurrencies: _,
                    validateAmount: N,
                    tradedCurrencies: P,
                    resetSettlementCcy: G,
                    isSettlementCurrencyFieldDirty: $
                } = yt({
                    currencyStatic: p,
                    defaultTradedCcy: t,
                    isMarginOfSimpleViewEnabled: n,
                    setProvidedTradedCcy: i,
                    brokerageCurrencyPairs: r,
                    userAccounts: h,
                    userInfo: v
                }), {
                    setValue: q,
                    watch: Y
                } = T, {
                    action: F,
                    amount: H,
                    amountSelect: Q,
                    settlementCcy: W,
                    tradedCcy: z
                } = Y();
                return (0, y.jsx)(E.Op, Object.assign({}, T, {
                    children: (0, y.jsxs)(w.lV, {
                        formStyles: {
                            display: "block",
                            height: "auto",
                            margin: "auto",
                            overflow: "hidden",
                            width: "100%"
                        },
                        bodyWrapperStyles: {
                            pb: 0
                        },
                        onSubmit: L,
                        controls: (0, y.jsx)(w.LT, {
                            wrapperStyles: {
                                pt: 0,
                                mb: 0
                            },
                            watchFormErrors: !0,
                            primaryButtonDisabled: !H || I,
                            primaryButtonStyles: {
                                display: "flex",
                                flexGrow: 1
                            },
                            primaryButtonTextKey: s("simpletrade.button.placeorder.label"),
                            isPrimaryButtonVisible: !f
                        }),
                        children: [(0, y.jsxs)(ye.Ay, {
                            container: !0,
                            item: !0,
                            xs: 12,
                            sx: {
                                padding: c.spacing(1, 0)
                            },
                            children: [(0, y.jsx)(C.A, {
                                "data-test-id": "irfq-buy-btc-button",
                                disabled: f,
                                sx: Object.assign({
                                    display: "flex",
                                    flexGrow: 1,
                                    borderRadius: c.spacing(.4, 0, 0, .4),
                                    borderColor: "common.lightTeal"
                                }, F === M.O8.BUY ? c.mixins.simpleFormHoverButtons : c.mixins.simpleFormButtons),
                                onClick: () => {
                                    q("action", M.O8.BUY)
                                },
                                children: (0, y.jsx)(m.A, {
                                    children: s("simpletrade.tradeSide.buy.label")
                                })
                            }), (0, y.jsx)(C.A, {
                                "data-test-id": "irfq-sell-btc-button",
                                disabled: f,
                                sx: Object.assign({
                                    display: "flex",
                                    flexGrow: 1,
                                    borderRadius: c.spacing(0, .4, .4, 0),
                                    borderColor: "common.lightTeal"
                                }, F === M.O8.SELL ? c.mixins.simpleFormHoverButtons : c.mixins.simpleFormButtons),
                                onClick: () => {
                                    q("action", M.O8.SELL)
                                },
                                children: (0, y.jsx)(m.A, {
                                    children: s("simpletrade.tradeSide.sell.label")
                                })
                            })]
                        }), !f && (0, y.jsx)(l.A, {
                            sx: {
                                color: "common.lightTeal",
                                marginBottom: c.spacing(1)
                            },
                            children: (0, y.jsxs)(ye.Ay, {
                                container: !0,
                                direction: "row",
                                spacing: 1,
                                children: [(0, y.jsxs)(ye.Ay, {
                                    item: !0,
                                    xs: 6,
                                    md: 3,
                                    children: [(0, y.jsx)(m.A, {
                                        variant: b.dL.BODY_12_MEDIUM,
                                        children: s("simpletrade.label.digitalAsset")
                                    }), (0, y.jsx)(w.FX, {
                                        "data-test-id": "irfq-digital-assets-list",
                                        id: "brokerage-traded-currencies",
                                        items: P,
                                        formControlStyles: {
                                            width: "100%",
                                            minwidth: 120
                                        },
                                        selectStyle: Object.assign({}, c.mixins.brokerageSelectStyles, {
                                            width: "100%"
                                        }),
                                        name: "tradedCcy",
                                        labelStyles: c.mixins.brokerageLabelStyles,
                                        sxMenuStyles: {
                                            "&": {
                                                maxHeight: 400
                                            }
                                        },
                                        labelTypography: b.dL.BODY_14_MEDIUM
                                    })]
                                }), (0, y.jsxs)(ye.Ay, {
                                    item: !0,
                                    xs: 6,
                                    md: 3,
                                    children: [(0, y.jsx)(m.A, {
                                        variant: b.dL.BODY_12_MEDIUM,
                                        children: F === M.O8.BUY ? s("simpletrade.with.label") : s("simpletrade.for.label")
                                    }), (0, y.jsx)(w.FX, {
                                        "data-test-id": "irfq-trade-pair",
                                        id: "brokerage-settlement-currencies",
                                        items: _,
                                        name: "settlementCcy",
                                        formControlStyles: {
                                            width: "100%",
                                            minwidth: 120
                                        },
                                        selectProps: {
                                            IconComponent: $() ? () => (0, y.jsx)(ut.A, {
                                                onClick: G,
                                                sx: {
                                                    mr: .25,
                                                    fontSize: "1rem"
                                                },
                                                children: (0, y.jsx)(gt.A, {
                                                    sx: {
                                                        fontSize: "1.1rem"
                                                    }
                                                })
                                            }) : void 0
                                        },
                                        selectStyle: Object.assign({}, c.mixins.brokerageSelectStyles, {
                                            width: "100%"
                                        }),
                                        sxMenuStyles: {
                                            "&": {
                                                maxHeight: 400
                                            }
                                        },
                                        labelStyles: c.mixins.brokerageLabelStyles,
                                        labelTypography: b.dL.BODY_14_MEDIUM
                                    })]
                                }), (0, y.jsxs)(ye.Ay, {
                                    item: !0,
                                    xs: 12,
                                    md: 6,
                                    children: [(0, y.jsx)(m.A, {
                                        variant: b.dL.BODY_12_MEDIUM,
                                        children: s("simpletrade.amount.action.label", {
                                            action: s("simpletrade.countdown.".concat(F, ".label")).toUpperCase()
                                        })
                                    }), (0, y.jsx)(w.ZQ, {
                                        "data-test-id": "irfq-trade-amount",
                                        id: "brokerage-action-amount",
                                        type: "text",
                                        name: "amount",
                                        shouldTriggerValidate: !0,
                                        triggerValidateRef: A,
                                        inputProps: {
                                            endAdornment: (0, y.jsx)(mt.A, {
                                                position: "end",
                                                children: (0, y.jsx)(pt.A, {
                                                    sx: {
                                                        backgroundColor: "common.white",
                                                        borderRadius: "4px",
                                                        padding: c.spacing(.25, .5),
                                                        marginRight: c.spacing(.25)
                                                    },
                                                    control: (0, y.jsx)(Be, {
                                                        id: "brokerage-amount-select",
                                                        name: "amountSelect",
                                                        secondOption: W,
                                                        firstOption: z,
                                                        defaultChecked: Q === W,
                                                        onSwitch: t => {
                                                            q("amountSelect", t ? W : z)
                                                        },
                                                        sx: {
                                                            width: 90,
                                                            height: 22,
                                                            lineHeight: 1.8,
                                                            p: 0
                                                        }
                                                    }),
                                                    label: ""
                                                })
                                            })
                                        },
                                        inputStyles: {
                                            display: "flex",
                                            flexGrow: 1,
                                            width: "100%",
                                            "& .MuiInputBase-formControl": {
                                                paddingRight: 0
                                            }
                                        },
                                        validate: {
                                            validate: N
                                        }
                                    })]
                                })]
                            })
                        }), !f && x && (0, y.jsx)(Mt, {
                            isMarginOfSimpleViewEnabled: n,
                            handleTriggerValidation: B,
                            methods: T,
                            setIsMarginOfSimpleViewEnabled: a
                        }), H && (0, y.jsx)(w.bg, {
                            fieldName: "amount"
                        }), j && (0, y.jsx)(w.bg, {
                            errorData: j,
                            fieldName: ""
                        }), f && !j && (0, y.jsx)(wt, {
                            activeCircularAnimation: f,
                            brokerageRepeatedResponse: k,
                            basketBrokerageRepeatedResponse: S,
                            setBasketBrokerageRepeatedResponse: R,
                            setActiveCircularAnimation: D,
                            setBrokerageRepeatedResponse: U,
                            setBrokerageQuoteError: V
                        })]
                    })
                }))
            }

            function Vt({
                isMarginOfSimpleViewEnabled: t,
                setIsMarginOfSimpleViewEnabled: r
            }) {
                const {
                    t: n
                } = (0, g.Bd)(), s = (0, o.GV)(c.xk), u = (0, o.GV)(d.Uc), x = (0, o.GV)(c.H1), h = (0, o.GV)(d.$u), f = (0, o.GV)(c.v8), {
                    brokerageCurrencyPairs: C,
                    loadingStatus: A,
                    setProvidedTradedCcy: S
                } = function({
                    defaultTradedCcy: t,
                    userInfo: r,
                    tradedCurrenciesList: n
                }) {
                    const a = (0, o.jL)(),
                        {
                            parsedConfig: s
                        } = (0, i.Qp)(),
                        l = (0, o.GV)(O.j$),
                        u = (0, o.GV)(d.Ez),
                        m = (0, o.GV)(tt.LF),
                        p = (0, o.GV)(d.T0),
                        [g, b] = (0, v.useState)(null),
                        x = be(),
                        y = (0, v.useMemo)((() => l && n ? (null == r ? void 0 : r.verifyAccountType) !== B.DS.COMPANY || null != r && r.riskProfileLevelValue ? x : Object.values(l.currencyPairs).filter((({
                            simpleTradeEnabled: t
                        }) => t)) : []), [null == r ? void 0 : r.verifyAccountType, null == r ? void 0 : r.riskProfileLevelValue, l, n, x]),
                        h = (0, v.useMemo)((() => {
                            var t;
                            return null != (t = null == n ? void 0 : n.filter((t => !!y.find((r => r.tradedCcy === t.traded && r.settlementCcy === t.settlement))))) ? t : []
                        }), [n, y]),
                        f = (0, v.useCallback)((async () => {
                            const r = [];
                            n || r.push(a((0, c.SF)({
                                accountGroupUuid: null == p ? void 0 : p.uuid
                            }))), t || r.push(a((0, c.up)()), a((0, d.u1)())), u || r.push(a((0, d.y5)())), l || r.push(a((0, O.Uw)())), m || r.push(a((0, tt.ux)())), await Promise.all(r)
                        }), [l, t, a, m, n, u, null == p ? void 0 : p.uuid]),
                        {
                            loadingStatus: C
                        } = (0, i.bP)({
                            loadComponentInfo: f,
                            loadComponentConfig: () => Promise.resolve(),
                            parsedConfig: s
                        });
                    return {
                        brokerageCurrencyPairs: h,
                        loadingStatus: C,
                        providedTradedCcy: g,
                        setProvidedTradedCcy: b
                    }
                }({
                    basketCurrencies: s,
                    defaultTradedCcy: u,
                    userInfo: h,
                    tradedCurrenciesList: x,
                    brokerageConfig: f
                });
                return (0, y.jsx)(a.qH, {
                    loadingStatus: A,
                    customLoadingComponent: (0, y.jsx)(l.A, {
                        sx: {
                            mt: 8
                        },
                        children: (0, y.jsx)(Re, {
                            items: 3,
                            linesPerItem: 2
                        })
                    }),
                    children: u && x && (0, y.jsxs)(l.A, {
                        sx: {
                            display: "block",
                            height: "auto",
                            margin: "auto",
                            overflow: "hidden",
                            width: "100%"
                        },
                        children: [(0, y.jsx)(Rt, {
                            defaultTradedCcy: u,
                            brokerageCurrencyPairs: C,
                            setProvidedTradedCcy: S,
                            isMarginOfSimpleViewEnabled: t,
                            setIsMarginOfSimpleViewEnabled: r
                        }), (0, y.jsxs)(l.A, {
                            sx: {
                                mb: 2,
                                mt: 3
                            },
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_12_BOLD,
                                sx: {
                                    color: "primary.main"
                                },
                                children: n("heading.instructions.label")
                            }), (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_11_MEDIUM,
                                component: "ol",
                                sx: {
                                    mt: 1,
                                    pl: 2
                                },
                                dangerouslySetInnerHTML: {
                                    __html: p.NN.sanitizeHtml(n("help.instructions.buysell.2.text"))
                                }
                            })]
                        })]
                    })
                })
            }
            var Ut = n(16984),
                _t = n(54148),
                Nt = n(38109),
                Pt = n(45281),
                Gt = n(14993),
                $t = n.n(Gt);
            const qt = 300;
            var Yt = n(65823);
            const Ft = {
                    code: "2",
                    message: "WITHOUT_CONNECTION"
                },
                Ht = {
                    code: "RFS100017",
                    message: "ALREADY_REGISTERED"
                },
                Qt = {
                    code: "4",
                    message: "WITHOUT_SOCKET"
                },
                Wt = {
                    code: "5",
                    message: "UNSUBSCRIBE_ERROR"
                };
            const zt = "#";

            function Xt({
                subscriptions: t,
                connection: r,
                options: n
            }) {
                const [a, i] = (0, v.useState)(null), [s, l] = (0, v.useState)(!1), o = (0, v.useRef)(!1), {
                    errorHandler: c,
                    invalidTokenHandler: d,
                    errorMessagehandler: u,
                    priceStreamHandler: m,
                    openHandler: p,
                    orderHandler: g,
                    subscribeHandler: b,
                    unsubscribeHandler: x
                } = function({
                    errorCallback: t
                }) {
                    const r = (0, v.useRef)({}),
                        n = (0, v.useRef)({}),
                        a = (0, v.useRef)({}),
                        i = (0, v.useRef)({}),
                        s = (0, v.useRef)({}),
                        l = (0, v.useRef)({});
                    return {
                        errorMessagehandler: {
                            add: t => {
                                s.current[t.id] = t
                            },
                            clear: t => {
                                delete s.current[t]
                            },
                            handler: t => {
                                const {
                                    data: r
                                } = t, n = JSON.parse(r), {
                                    messageType: a
                                } = n;
                                if (a !== _e.Vs.ERROR) return;
                                const {
                                    clientRequestId: i
                                } = n;
                                s.current[i].method(n)
                            }
                        },
                        priceStreamHandler: {
                            add: t => {
                                a.current[t.id] = t
                            },
                            clear: t => {
                                delete a.current[t]
                            },
                            handler: t => {
                                const {
                                    data: r
                                } = t, n = JSON.parse(r), {
                                    messageType: i
                                } = n;
                                if (i !== _e.Vs.PRICESTREAM) return;
                                const {
                                    bid: s,
                                    offer: l,
                                    tag: o
                                } = n;
                                a.current[o].method(Object.assign({}, n, {
                                    bid: Object.assign({}, s, {
                                        price: Number(s.price),
                                        quantity: Number(s.quantity)
                                    }),
                                    offer: Object.assign({}, l, {
                                        price: Number(l.price),
                                        quantity: Number(l.quantity)
                                    })
                                }))
                            }
                        },
                        openHandler: {
                            add: t => {
                                r.current[t.id] = t
                            },
                            clear: t => {
                                delete r.current[t]
                            },
                            handler: t => {
                                var n;
                                const a = t;
                                null == (n = Object.values(r.current)) || n.forEach((({
                                    method: t
                                }) => {
                                    t(a)
                                }))
                            }
                        },
                        orderHandler: {
                            add: t => {
                                l.current[t.id] = t
                            },
                            clear: t => {
                                delete l.current[t]
                            },
                            handler: t => {
                                const {
                                    data: r
                                } = t, n = JSON.parse(r), {
                                    messageType: a
                                } = n;
                                if (a !== _e.Vs.ORDER) return;
                                const {
                                    clientRequestId: i
                                } = n;
                                l.current[i].method(n)
                            }
                        },
                        subscribeHandler: {
                            add: t => {
                                if (n.current[t.id]) throw Ht;
                                n.current[t.id] = t
                            },
                            clear: t => {
                                delete n.current[t]
                            },
                            handler: t => {
                                const {
                                    data: r
                                } = t, a = JSON.parse(r), {
                                    messageType: i
                                } = a;
                                if (i !== _e.Vs.SUBSCRIBE) return;
                                const {
                                    quantity: s,
                                    tag: l
                                } = a;
                                n.current[l].method(Object.assign({}, a, {
                                    quantity: Number(s)
                                }))
                            }
                        },
                        unsubscribeHandler: {
                            add: t => {
                                i.current[t.id] = t
                            },
                            clear: t => {
                                delete i.current[t]
                            },
                            handler: t => {
                                const {
                                    data: r
                                } = t, n = JSON.parse(r), {
                                    messageType: a
                                } = n;
                                if (a !== _e.Vs.UNSUBSCRIBE) return;
                                const {
                                    quantity: s,
                                    subscriptionId: l
                                } = n;
                                i.current[l].method(Object.assign({}, n, {
                                    quantity: Number(s)
                                }))
                            }
                        },
                        errorHandler: {
                            handler: r => {
                                t && t()
                            }
                        },
                        invalidTokenHandler: {
                            handler: r => {
                                const {
                                    data: n
                                } = r;
                                t && (n.includes(_e.Vs.INVALID_TOKEN) || n.includes(_e.Vs.JWT)) && t(_e.Vs.INVALID_TOKEN.toString())
                            }
                        }
                    }
                }({
                    errorCallback: null == n ? void 0 : n.errorCallback
                }), {
                    sendOrderMessage: y,
                    sendSubscribeMessage: h,
                    sendUnsubscribeMessage: f
                } = {
                    sendOrderMessage: (t, r) => {
                        const n = JSON.stringify(r);
                        t.readyState === WebSocket.OPEN ? t.send(n) : t.addEventListener("open", (() => {
                            t.send(n)
                        }))
                    },
                    sendSubscribeMessage: (t, r) => {
                        const n = JSON.stringify(r);
                        t.readyState === WebSocket.OPEN ? t.send(n) : t.addEventListener("open", (() => {
                            t.send(n)
                        }))
                    },
                    sendUnsubscribeMessage: (t, r) => {
                        const n = JSON.stringify(r);
                        t.readyState === WebSocket.OPEN ? t.send(n) : t.addEventListener("open", (() => {
                            t.send(n)
                        }))
                    }
                }, C = (0, v.useCallback)((({
                    endpoint: t,
                    token: r
                }) => {
                    if (!r || null !== a) return;
                    const s = new WebSocket(`${t}?authToken=${r}`);
                    null != n && n.errorCallback && (s.addEventListener(_e.Aj.ERROR, c.handler), s.addEventListener(_e.Aj.MESSAGE, d.handler)), s.addEventListener(_e.Aj.OPEN, p.handler), [u, m, g, b, x].forEach((({
                        handler: t
                    }) => {
                        s.addEventListener(_e.Aj.MESSAGE, t)
                    })), i(s)
                }), [a, c, u, d, m, p, null == n ? void 0 : n.errorCallback, g, b, x]), A = (0, v.useCallback)((async () => {
                    const t = (0, Yt.A)();
                    return new Promise(((r, n) => {
                        s ? r() : p.add({
                            id: t,
                            method: t => {
                                r()
                            }
                        })
                    })).then((r => (p.clear(t), r))).catch((r => {
                        throw p.clear(t), r
                    }))
                }), [s, p]), S = (0, v.useCallback)((async (t, r, n, i) => {
                    const l = (0, Yt.A)();
                    return new Promise(((o, c) => {
                        if (s)
                            if (a) {
                                try {
                                    b.add({
                                        id: l,
                                        method: ({
                                            code: t,
                                            message: r,
                                            subscriptionId: n,
                                            success: a
                                        }) => {
                                            a || t === Ht.code ? o(`${n}${zt}${l}`) : c({
                                                code: t,
                                                message: r
                                            })
                                        }
                                    })
                                } catch (d) {
                                    return void c(d)
                                }
                                m.add({
                                    id: l,
                                    method: t => {
                                        i(t)
                                    }
                                }), a && h(a, {
                                    messageType: _e.Vs.SUBSCRIBE,
                                    currency: t,
                                    instrument: r,
                                    quantity: n,
                                    tag: l
                                })
                            } else c(Qt);
                        else c(Ft)
                    })).then((t => (b.clear(l), t))).catch((t => {
                        throw "3" !== t.code && (b.clear(l), m.clear(l)), t
                    }))
                }), [s, m, h, a, b]), j = (0, v.useCallback)((async (t, r, n) => {
                    const i = (0, Yt.A)();
                    return new Promise(((l, o) => {
                        s ? a ? (g.add({
                            id: i,
                            method: ({
                                code: t,
                                message: r,
                                orderStatus: n
                            }) => {
                                n === _e.EU.SUCCESS ? l() : o({
                                    code: t,
                                    message: r
                                })
                            }
                        }), u.add({
                            id: i,
                            method: ({
                                code: t,
                                message: r
                            }) => {
                                o({
                                    code: t,
                                    message: r
                                })
                            }
                        }), a && y(a, {
                            messageType: _e.Vs.ORDER,
                            accountGrpUuid: t,
                            clientRequestId: i,
                            quoteId: r,
                            side: n
                        })) : o(Qt) : o(Ft)
                    })).then((t => (g.clear(i), u.clear(i), t))).catch((t => {
                        throw g.clear(i), u.clear(i), t
                    }))
                }), [u, s, g, y, a]), k = (0, v.useCallback)((async t => {
                    const [r, n] = t.split(zt);
                    return new Promise(((t, n) => {
                        s ? a ? (x.add({
                            id: r,
                            method: ({
                                message: r,
                                success: a
                            }) => {
                                a ? t() : n(Object.assign({}, Wt, {
                                    message: r
                                }))
                            }
                        }), a && f(a, {
                            messageType: _e.Vs.UNSUBSCRIBE,
                            subscriptionId: r
                        })) : n(Qt) : n(Ft)
                    })).then((t => (m.clear(n), x.clear(r), t))).catch((t => {
                        throw x.clear(r), t
                    }))
                }), [s, m, f, a, x]), B = (0, v.useCallback)((async () => {
                    const r = Object.keys(t);
                    for (const n of r) {
                        const r = t[n];
                        r.subscriptionId && await k(r.subscriptionId)
                    }
                    null == a || a.close(), l(!1)
                }), [a, t, k]), I = (0, v.useCallback)((async () => await A().then((t => (l(!0), t)))), [A]);
                return (0, v.useEffect)((() => {
                    null === a && C(r)
                }), [r, a, C]), (0, v.useEffect)((() => {
                    a && !s && I().catch((t => {
                        throw t
                    }))
                }), [a, s, I]), (0, v.useEffect)((() => () => {
                    o.current = !0
                }), [o]), (0, v.useEffect)((() => () => {
                    o.current && B()
                }), [o, B]), {
                    isConnected: s,
                    sendOrder: async (t, r, n) => await j(t, r, n),
                    subscribe: async (t, r, n, a) => await S(t, r, n, a),
                    unsubscribe: async (t, r) => {
                        await k(r)
                    }
                }
            }

            function Jt({
                availableInstruments: t,
                config: r,
                currentSubaccount: n,
                onAlertOpen: i,
                t: s
            }) {
                const l = (0, o.jL)(),
                    d = (0, _t.d4)(Ut.Su),
                    u = (0, o.GV)(c.v8),
                    m = (0, v.useMemo)((() => (null == r ? void 0 : r.siteType) === Pt.Ob._DBS_COM ? sessionStorage.getItem(B.$x) : localStorage.getItem(B.$x)), [null == r ? void 0 : r.siteType]),
                    {
                        isConnected: p,
                        sendOrder: g,
                        subscribe: b,
                        unsubscribe: x
                    } = Xt({
                        subscriptions: d,
                        connection: {
                            endpoint: Nt.J.rfs.getSocketUrl(window.location.host),
                            token: m
                        },
                        options: {
                            errorCallback: t => {
                                let r = s("brokerage.advanced.socketUnavailable");
                                throw t && (r += ` (${t})`), new Error(r)
                            }
                        }
                    }),
                    {
                        onSocketChangeInput: y,
                        onSocketResetSubscribe: h,
                        onSocketSendOrder: f,
                        onSocketSubscribe: C,
                        onSocketUnsubscribe: A,
                        isToDisableBuyButton: S
                    } = function({
                        availableInstruments: t,
                        currentSubaccount: r,
                        onAlertOpen: n,
                        sendOrder: i,
                        subscribe: s,
                        unsubscribe: l,
                        t: c,
                        brokerageConfig: d
                    }) {
                        const u = (0, o.jL)(),
                            {
                                getMonetaryAccounts: m
                            } = ct({
                                useRequestLinkToGetQuote: !0
                            }),
                            {
                                getUserLimitInfo: p
                            } = I(),
                            {
                                updateTradeHistoryWithTimeout: g
                            } = Ge(),
                            [b, x] = (0, v.useState)(!1),
                            y = $t()((async (r, n, a, i) => {
                                if (!a.subscriptionId) return;
                                const {
                                    quantityTier: s
                                } = t[a.instrumentName], o = null != n ? n : s;
                                if (o !== a.quantityTier) try {
                                    u((0, Ut.rD)({
                                        instrumentName: a.instrumentName
                                    })), await l(a.instrumentName, a.subscriptionId), await f(r, a.instrumentName, o, !1)
                                } catch (c) {
                                    let t;
                                    t = c instanceof Error ? c.message : String(c), i({
                                        message: t
                                    })
                                }
                            }), qt),
                            h = (0, v.useCallback)((async (t, s) => null != r && r.uuid ? i(null == r ? void 0 : r.uuid, t, s).then((async t => (await Promise.all([m(), p(), g()]), t))).then((t => (n(c("brokerage.advanced.tradeSuccessful"), a.gI.SUCCESS), t))).catch((({
                                code: t,
                                message: r
                            }) => {
                                n(`${r} (${t})`, a.gI.ERROR)
                            })) : Promise.reject()), [null == r ? void 0 : r.uuid, m, p, n, i, c, g]),
                            f = (0, v.useCallback)((async (t, r, n, a) => {
                                try {
                                    u(a ? (0, Ut.O$)({
                                        instrumentName: r
                                    }) : (0, Ut.Yt)({
                                        instrumentName: r
                                    }));
                                    const i = await s(t, r, n, (({
                                        bid: t,
                                        quoteId: n,
                                        offer: a
                                    }) => {
                                        u((0, Ut.GU)({
                                            instrumentName: r,
                                            bid: Object.assign({}, t),
                                            offer: Object.assign({}, a),
                                            quoteId: n
                                        }))
                                    }));
                                    return u(a ? (0, Ut.$t)({
                                        instrumentName: r,
                                        quantityTier: n,
                                        subscriptionId: i
                                    }) : (0, Ut.vC)({
                                        instrumentName: r,
                                        quantityTier: n,
                                        subscriptionId: i
                                    })), !0 === (null == d ? void 0 : d.isBuyTradeRestricted) && x(!0), Promise.resolve(i)
                                } catch (i) {
                                    throw u(a ? (0, Ut.Nh)({
                                        instrumentName: r
                                    }) : (0, Ut.D9)({
                                        instrumentName: r
                                    })), i
                                }
                            }), [s, null == d ? void 0 : d.isBuyTradeRestricted, u]),
                            C = (0, v.useCallback)((async (t, r) => l(t, r).then((async r => (await Promise.all([u((0, Ut.GA)({
                                instrumentName: t
                            }))]), r))).catch((t => {
                                const {
                                    code: r,
                                    message: i
                                } = t;
                                throw n(`${i} (${r})`, a.gI.ERROR), t
                            }))), [u, n, l]);
                        return {
                            onSocketChangeInput: y,
                            onSocketResetSubscribe: (0, v.useCallback)((async r => {
                                const {
                                    instrumentName: n
                                } = r, [a] = r.instrumentName.split("."), {
                                    quantityTier: i
                                } = t[r.instrumentName];
                                return f(a, n, i, !0)
                            }), [t, f]),
                            onSocketSendOrder: h,
                            onSocketSubscribe: f,
                            onSocketUnsubscribe: C,
                            isToDisableBuyButton: b
                        }
                    }({
                        availableInstruments: t,
                        currentSubaccount: n,
                        onAlertOpen: i,
                        sendOrder: g,
                        subscribe: b,
                        unsubscribe: x,
                        t: s,
                        brokerageConfig: u
                    });
                return (0, v.useEffect)((() => {
                    l((0, Ut.Go)(m))
                }), [l, m]), {
                    isConnected: p,
                    onSocketChangeInput: y,
                    onSocketResetSubscribe: h,
                    onSocketSendOrder: f,
                    onSocketSubscribe: C,
                    onSocketUnsubscribe: A,
                    isToDisableBuyButton: S
                }
            }
            var Zt = n(38130);
            const Kt = 4;
            var er = n(55547);
            const tr = 2,
                rr = 4;
            var nr = n(69525);
            const ar = 2,
                ir = 4;

            function sr({
                isLoading: t,
                instrument: r,
                side: n,
                price: a,
                disabled: i,
                isToDisableBuyButton: s,
                handleOnClick: o
            }) {
                const {
                    t: c
                } = (0, g.Bd)(), d = (0, u.A)(), p = !!M.IN.find((t => r.startsWith(t))), b = p ? ir : ar, x = n === M.O8.BUY && s;
                return (0, y.jsx)(nr.A, {
                    onClick: o,
                    disabled: i || t || x,
                    sx: x ? d.mixins.brokerageGreyedOutTradingButton : d.mixins.brokerageTradingButton,
                    children: t ? (0, y.jsx)(U.A, {
                        color: "primary",
                        thickness: 2.6,
                        size: 20,
                        disableShrink: !0
                    }) : (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(m.A, {
                            sx: {
                                alignItems: "center",
                                display: "flex",
                                fontSize: "12px",
                                fontWeight: 700,
                                justifyContent: "center",
                                textTransform: "uppercase",
                                color: x ? "grey.500" : "common." + (n === M.O8.BUY ? "green" : "red")
                            },
                            children: c(`simpletrade.countdown.${n.toLowerCase()}.label`)
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                alignItems: "center",
                                display: "flex",
                                fontSize: "12px",
                                fontWeight: 700,
                                justifyContent: "center",
                                color: x ? "grey.500" : "primary.main"
                            },
                            children: p ? (0, M.t6)(a, b) : (0, M.ZV)((0, M.t6)(a, b))
                        })]
                    })
                })
            }

            function lr({
                disabled: t,
                instrument: r,
                isLoading: n,
                onSendOrder: a,
                price: i,
                quoteId: s,
                side: l,
                isToDisableBuyButton: o
            }) {
                const [c, d] = (0, v.useState)(!1), u = (0, v.useCallback)((async () => {
                    t || n || (d(!0), await a(s, l), d(!1))
                }), [t, n, a, s, l]);
                return (0, y.jsx)(sr, {
                    isLoading: n || c,
                    instrument: r,
                    side: l,
                    price: i,
                    handleOnClick: u,
                    isToDisableBuyButton: o,
                    disabled: t
                })
            }

            function or({
                currencyStatic: t,
                instrumentName: r,
                quantityTierData: n,
                selectedCcy: a,
                inputQuantity: i,
                inputErrorMessage: s,
                isLoading: o,
                isToDisableOrderButton: c,
                handleInputChange: d,
                handleToggleCcy: p,
                onSendOrder: g,
                isToDisableBuyButton: x
            }) {
                const h = (0, u.A)(),
                    {
                        disabledButton: f,
                        priceData: C,
                        quoteId: A,
                        settlementCcy: S,
                        tradedCcy: j
                    } = function({
                        currencyStatic: t,
                        inputErrorMessage: r,
                        inputQuantity: n,
                        instrumentName: a,
                        isToDisableOrderButton: i,
                        quantityTierData: s,
                        selectedCcy: l
                    }) {
                        const [o, c] = a.split("."), {
                            bid: d,
                            quoteId: u,
                            offer: m
                        } = s, p = (0, v.useMemo)((() => !!r || !n || i), [r, n, i]), g = (0, v.useMemo)((() => (null == t ? void 0 : t.currencies) || {}), [null == t ? void 0 : t.currencies]), b = M.IN.find((t => l === t)) ? rr : tr;
                        return {
                            disabledButton: p,
                            priceData: (0, v.useMemo)((() => ({
                                [o]: {
                                    buyPrice: m.price,
                                    buyPriceByQuantity: (0, M.t6)((null != n ? n : m.quantity) * m.price, g[c].decimals),
                                    sellPrice: d.price,
                                    sellPriceByQuantity: (0, M.t6)((null != n ? n : d.quantity) * d.price, g[c].decimals),
                                    buyToSellPriceDiff: (0, M.t6)(m.price - d.price, b),
                                    tradeCurrencyDisplay: c
                                },
                                [c]: {
                                    buyPrice: m.price,
                                    buyPriceByQuantity: (0, M.t6)((null != n ? n : m.quantity) / m.price, g[o].decimals),
                                    sellPrice: d.price,
                                    sellPriceByQuantity: (0, M.t6)((null != n ? n : d.quantity) / d.price, g[o].decimals),
                                    buyToSellPriceDiff: (0, M.t6)(m.price - d.price, 2),
                                    tradeCurrencyDisplay: o
                                }
                            })), [d, g, n, c, m, o, b])[l],
                            quoteId: u,
                            settlementCcy: c,
                            tradedCcy: o
                        }
                    }({
                        currencyStatic: t,
                        inputErrorMessage: s,
                        inputQuantity: i,
                        instrumentName: r,
                        isToDisableOrderButton: c,
                        quantityTierData: n,
                        selectedCcy: a
                    });
                return (0, y.jsxs)(Me.A, {
                    direction: "column",
                    spacing: .8,
                    children: [(0, y.jsx)(l.A, {
                        children: (0, y.jsx)(er.A, {
                            fullWidth: !0,
                            size: "small",
                            inputProps: {
                                type: "number",
                                step: "any"
                            },
                            value: null != i ? i : "",
                            error: !!s,
                            disabled: o || c,
                            helperText: s,
                            InputProps: {
                                endAdornment: (0, y.jsx)(Be, {
                                    name: "ccy",
                                    secondOption: S,
                                    firstOption: j,
                                    defaultChecked: a === S,
                                    onSwitch: p,
                                    sx: {
                                        width: 70,
                                        height: 22,
                                        lineHeight: 1.8
                                    }
                                })
                            },
                            onChange: d,
                            sx: h.mixins.brokerageTradingInput
                        })
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        },
                        children: [(0, y.jsxs)(l.A, {
                            sx: h.mixins.brokerageQuotedPrice,
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                sx: {
                                    color: "common.lightTeal"
                                },
                                children: C.tradeCurrencyDisplay
                            }), (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: (0, M.ZV)(C.sellPriceByQuantity)
                            })]
                        }), (0, y.jsxs)(l.A, {
                            sx: Object.assign({}, h.mixins.brokerageQuotedPrice, {
                                textAlign: "right"
                            }),
                            children: [(0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                sx: {
                                    color: "common.lightTeal"
                                },
                                children: C.tradeCurrencyDisplay
                            }), (0, y.jsx)(m.A, {
                                variant: b.dL.BODY_14_MEDIUM,
                                sx: {
                                    color: "primary.main"
                                },
                                children: (0, M.ZV)(C.buyPriceByQuantity)
                            })]
                        })]
                    }), (0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            gap: .5
                        },
                        children: [(0, y.jsx)(lr, {
                            onSendOrder: g,
                            disabled: f,
                            isLoading: o,
                            instrument: r,
                            side: M.O8.SELL,
                            price: C.sellPrice,
                            quoteId: A,
                            isToDisableBuyButton: !1
                        }), (0, y.jsx)(l.A, {
                            sx: h.mixins.brokerageSpreadPrice,
                            children: C.buyToSellPriceDiff
                        }), (0, y.jsx)(lr, {
                            onSendOrder: g,
                            disabled: f,
                            instrument: r,
                            isLoading: o,
                            side: M.O8.BUY,
                            price: C.buyPrice,
                            quoteId: A,
                            isToDisableBuyButton: x
                        })]
                    })]
                })
            }

            function cr({
                inputErrorMessage: t,
                instrumentName: r,
                isToDisableOrderButton: n,
                onChangeInput: a,
                onSendOrder: i,
                onShowInputErrorMessage: s,
                isToDisableBuyButton: l
            }) {
                const {
                    t: c
                } = (0, g.Bd)(), d = (0, o.GV)(O.j$), {
                    state: u
                } = (0, o.GV)((0, Ut.o3)(r)), m = (0, o.GV)((0, Ut.ho)(r)), p = u !== _e.LY.PRICE_DATA_AVAILABLE, {
                    handleToggleCcy: b,
                    handleInputChange: x,
                    inputQuantity: h,
                    selectedCcy: f
                } = function({
                    currencyStatic: t,
                    instrumentName: r,
                    onChangeInput: n,
                    onShowInputErrorMessage: a,
                    t: i
                }) {
                    const [s, l] = (0, v.useMemo)((() => r.split(".")), [r]), [o, c] = (0, v.useState)(null), [d, u] = (0, v.useState)(s), m = (0, v.useMemo)((() => (null == t ? void 0 : t.currencies) || {}), [null == t ? void 0 : t.currencies]), p = (0, v.useCallback)((t => ({
                        min: m[t].minOrderSize,
                        max: m[t].maxOrderSize
                    })), [m]), g = (0, v.useCallback)((t => ({
                        decimals: m[t].decimals
                    })), [m]), b = (0, v.useCallback)((t => t === s ? null : m[t].minOrderSize), [m, s]), x = (0, v.useCallback)((async t => {
                        const r = t ? l : s;
                        await Promise.all([u(r), a(void 0), c(null)]).then((async () => {
                            await n(r, b(r))
                        }))
                    }), [b, n, a, l, s]), y = (0, v.useCallback)((t => {
                        const r = t.target.value;
                        let s = !0;
                        if ("" === r) return c(null), a(void 0), void n(d, null);
                        let {
                            decimals: l
                        } = g(d);
                        void 0 === l && (l = Kt);
                        const o = (0, M.t6)(+r, l),
                            {
                                min: u,
                                max: b
                            } = p(d);
                        o < u ? (s = !1, a(i("brokerage.advanced.tradingCardMinError") + (0, M.E7)(u, m, {
                            currency: d
                        }))) : o > b ? (s = !1, a(i("brokerage.advanced.tradingCardMaxError") + (0, M.E7)(b, m, {
                            currency: d
                        }))) : a(void 0), c(o), s && n(d, o)
                    }), [m, p, g, n, a, d, i]);
                    return {
                        ccyProps: m,
                        handleToggleCcy: x,
                        selectedCcy: d,
                        handleInputChange: y,
                        inputQuantity: o
                    }
                }({
                    currencyStatic: d,
                    instrumentName: r,
                    onChangeInput: a,
                    onShowInputErrorMessage: s,
                    t: c
                });
                return m ? (0, y.jsx)(or, {
                    currencyStatic: d,
                    instrumentName: r,
                    quantityTierData: m,
                    selectedCcy: f,
                    inputQuantity: h,
                    inputErrorMessage: t,
                    isLoading: p,
                    isToDisableOrderButton: n,
                    handleInputChange: x,
                    handleToggleCcy: b,
                    onSendOrder: i,
                    isToDisableBuyButton: l
                }) : null
            }
            var dr = n(84313);

            function ur({
                instrumentName: t,
                handleRemoveInstrumentCardClick: r
            }) {
                const [n, a] = t.split(".");
                return (0, y.jsxs)(l.A, {
                    sx: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    },
                    children: [(0, y.jsxs)(l.A, {
                        sx: {
                            display: "flex"
                        },
                        children: [(0, y.jsx)(l.A, {
                            sx: {
                                mr: 1
                            },
                            children: (0, y.jsx)("img", {
                                src: `/images/currencies/crypto/${n}.svg`,
                                width: 24,
                                height: 24,
                                alt: "icon"
                            })
                        }), (0, y.jsx)(m.A, {
                            children: n + "/" + a
                        })]
                    }), (0, y.jsx)(l.A, {
                        children: (0, y.jsx)(ut.A, {
                            onClick: r,
                            children: (0, y.jsx)(dr.A, {
                                fontSize: "small"
                            })
                        })
                    })]
                })
            }
            const mr = (t, r) => {
                switch (r) {
                    case _e.LY.INACTIVE:
                        return t("brokerage.advanced.socketSubscribing");
                    case _e.LY.SUBSCRIBED:
                    case _e.LY.SUBSCRIBING:
                        return t("brokerage.advanced.socketSubscribed");
                    case _e.LY.ERROR_BY_USER:
                        return t("brokerage.advanced.socketUnavailable");
                    default:
                        return "Unknown subscription state"
                }
            };

            function pr({
                instrumentName: t,
                onSocketChangeInput: r,
                onSocketResetSubscribe: n,
                onSocketSendOrder: a,
                onSocketSubscribe: i,
                onSocketUnsubscribe: s,
                isToDisableBuyButton: l
            }) {
                const {
                    t: c
                } = (0, g.Bd)(), d = (0, o.GV)((0, Ut.o3)(t)), {
                    handleRemoveInstrumentCardClick: u,
                    handleResetSubscribe: p,
                    inputErrorMessage: b,
                    isToDisableOrderButton: x,
                    onChangeInput: h,
                    onSendOrder: C,
                    onShowInputErrorMessage: A,
                    subscriptionErrorMessage: S
                } = function({
                    instrumentName: t,
                    onSocketChangeInput: r,
                    onSocketResetSubscribe: n,
                    onSocketSendOrder: a,
                    onSocketSubscribe: i,
                    onSocketUnsubscribe: s,
                    subscription: l,
                    isToDisableBuyButton: c
                }) {
                    const d = (0, o.jL)(),
                        u = (0, v.useRef)(!1),
                        [m, p] = (0, v.useState)(!1),
                        [g, b] = (0, v.useState)(),
                        [x, y] = (0, v.useState)(),
                        h = (0, v.useCallback)((async () => {
                            await Promise.all([d((0, Ut.vF)({
                                instrumentName: t
                            }))]).then((() => {
                                l.subscriptionId && s(l.instrumentName, l.subscriptionId)
                            }))
                        }), [d, t, s, l.instrumentName, l.subscriptionId]),
                        f = (0, v.useCallback)((async () => {
                            await Promise.all([b(void 0)]).then((async () => {
                                await n(l)
                            }))
                        }), [n, l]),
                        C = (0, v.useCallback)((t => {
                            b(t)
                        }), [b]),
                        A = (0, v.useCallback)((async (t, r) => {
                            if (m) return Promise.reject();
                            const n = r.toUpperCase();
                            await Promise.all([p(!0)]).then((async () => await a(t, n))).then((t => (p(!1), t))).catch((t => {
                                throw p(!1), t
                            }))
                        }), [m, a]);
                    return (0, v.useEffect)((() => {
                        if (!l.subscriptionId && l.state === _e.LY.INACTIVE && !u.current) {
                            u.current = !0;
                            const [t] = l.instrumentName.split(".");
                            i(t, l.instrumentName, l.quantityTier, !0).catch((({
                                message: t
                            }) => {
                                y(t)
                            })).finally((() => {
                                u.current = !1
                            }))
                        }
                    }), [i, l.instrumentName, l.quantityTier, l.state, l.subscriptionId]), {
                        handleRemoveInstrumentCardClick: h,
                        handleResetSubscribe: f,
                        inputErrorMessage: g,
                        isToDisableOrderButton: m,
                        isToDisableBuyButton: c,
                        onChangeInput: (t, n) => {
                            p(!0), r(t, n, l, (({
                                message: t
                            }) => {
                                C(`${t}`)
                            })), p(!1)
                        },
                        onSendOrder: A,
                        onShowInputErrorMessage: C,
                        subscriptionErrorMessage: x
                    }
                }({
                    instrumentName: t,
                    onSocketChangeInput: r,
                    onSocketResetSubscribe: n,
                    onSocketSendOrder: a,
                    onSocketSubscribe: i,
                    onSocketUnsubscribe: s,
                    subscription: d,
                    isToDisableBuyButton: l
                });
                return (0, y.jsxs)(f.A, {
                    sx: {
                        p: 1,
                        height: b ? 200 : 185
                    },
                    elevation: 3,
                    children: [(0, y.jsx)(ur, {
                        instrumentName: t,
                        handleRemoveInstrumentCardClick: u
                    }), [_e.LY.PRICE_DATA_AVAILABLE, _e.LY.UNSUBSCRIBING_BY_USER, _e.LY.SUBSCRIBING_BY_USER, _e.LY.SUBSCRIBED_BY_USER].includes(d.state) && (0, y.jsx)(cr, {
                        inputErrorMessage: b,
                        instrumentName: t,
                        isToDisableOrderButton: x,
                        onChangeInput: h,
                        onSendOrder: C,
                        onShowInputErrorMessage: A,
                        isToDisableBuyButton: l
                    }), [_e.LY.SUBSCRIBING, _e.LY.SUBSCRIBED].includes(d.state) && (0, y.jsxs)(gr, {
                        children: [(0, y.jsx)(U.A, {
                            color: "primary",
                            disableShrink: !0,
                            size: 30
                        }), (0, y.jsx)(m.A, {
                            variant: "caption",
                            sx: {
                                mt: .5,
                                textAlign: "center"
                            },
                            children: mr(c, d.state)
                        })]
                    }), d.state === _e.LY.ERROR && S && (0, y.jsx)(gr, {
                        children: (0, y.jsx)(m.A, {
                            variant: "caption",
                            sx: {
                                mt: .5,
                                textAlign: "center"
                            },
                            children: S
                        })
                    }), d.state === _e.LY.ERROR_BY_USER && (0, y.jsxs)(gr, {
                        children: [(0, y.jsx)(m.A, {
                            variant: "caption",
                            sx: {
                                mt: .5,
                                textAlign: "center"
                            },
                            children: `${mr(c,d.state)} (${b})`
                        }), (0, y.jsx)(ut.A, {
                            onClick: p,
                            children: (0, y.jsx)(Zt.A, {
                                sx: {
                                    color: "primary"
                                }
                            })
                        })]
                    })]
                })
            }
            const gr = ({
                children: t
            }) => (0, y.jsx)(l.A, {
                sx: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    pt: 5
                },
                children: t
            });
            var br = n(40985),
                xr = n(15368);

            function yr({
                closeModal: t,
                isOpen: r,
                onSocketUnsubscribe: n
            }) {
                const {
                    t: a
                } = (0, g.Bd)(), i = (0, u.A)(), s = (0, o.GV)(Ut.fs), c = (0, o.GV)(Ut.Su), d = (0, o.GV)(Ut.$U), {
                    checkIfInstrumentChecked: p,
                    handleAddClick: x,
                    handleCheckboxChange: h
                } = function({
                    closeModal: t,
                    onSocketUnsubscribe: r,
                    selectedInstruments: n,
                    subscriptions: a
                }) {
                    const i = (0, o.jL)(),
                        [s, l] = (0, v.useState)([]),
                        c = (0, v.useCallback)((t => s.includes(t)), [s]),
                        d = (0, v.useCallback)((async () => {
                            const l = n.filter((t => !s.includes(t)));
                            await Promise.all([i((0, Ut.gR)({
                                instruments: s
                            }))]).then((async () => await Promise.all(l.map((t => {
                                const n = a[t];
                                return n.subscriptionId ? r(n.instrumentName, n.subscriptionId) : Promise.resolve()
                            }))))).then((() => {
                                t()
                            }))
                        }), [t, i, r, n, s, a]);
                    return (0, v.useEffect)((() => {
                        l(n)
                    }), [n]), {
                        checkIfInstrumentChecked: c,
                        handleAddClick: d,
                        handleCheckboxChange: t => () => {
                            if (s.includes(t)) {
                                const r = s.filter((r => r !== t));
                                l(r)
                            } else l((r => [...r, t]))
                        }
                    }
                }({
                    closeModal: t,
                    onSocketUnsubscribe: n,
                    selectedInstruments: d,
                    subscriptions: c
                });
                return (0, y.jsx)(br.A, {
                    keepMounted: !0,
                    open: r,
                    onClose: t,
                    maxWidth: "sm",
                    scroll: "paper",
                    children: (0, y.jsxs)(Me.A, {
                        direction: "column",
                        spacing: 2,
                        children: [(0, y.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, y.jsx)(m.A, {
                                variant: b.G0.BODY_SECONDARY,
                                sx: {
                                    color: "primary.main"
                                },
                                children: a("brokerage.advanced.addPairModal.title")
                            }), (0, y.jsx)(ut.A, {
                                onClick: t,
                                children: (0, y.jsx)(dr.A, {
                                    fontSize: "small"
                                })
                            })]
                        }), (0, y.jsx)(l.A, {
                            sx: {
                                height: 470,
                                overflowY: "scroll"
                            },
                            children: (0, y.jsx)(ye.Ay, {
                                container: !0,
                                spacing: 1,
                                children: s && Object.keys(s).map(((t, r) => {
                                    const [n, a] = t.split(".");
                                    return (0, y.jsx)(ye.Ay, {
                                        item: !0,
                                        xs: 12,
                                        md: 6,
                                        children: (0, y.jsxs)(l.A, {
                                            sx: {
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                border: 1,
                                                borderColor: "grey.500",
                                                borderRadius: .6,
                                                padding: .5
                                            },
                                            children: [(0, y.jsxs)(l.A, {
                                                sx: {
                                                    display: "flex",
                                                    alignItems: "center"
                                                },
                                                children: [(0, y.jsx)(l.A, {
                                                    mr: .5,
                                                    children: (0, y.jsx)("img", {
                                                        src: `/images/currencies/crypto/${n}.svg`,
                                                        width: 24,
                                                        height: 24,
                                                        alt: "crypto asset icon"
                                                    })
                                                }), (0, y.jsxs)(m.A, {
                                                    sx: {
                                                        fontWeight: "bold",
                                                        color: "primary.main"
                                                    },
                                                    children: [n, " / ", a]
                                                })]
                                            }), (0, y.jsx)(l.A, {
                                                children: (0, y.jsx)(xr.A, {
                                                    checked: p(t),
                                                    onChange: h(t),
                                                    sx: i.mixins.brokerageCheckboxIcon
                                                })
                                            })]
                                        })
                                    }, r)
                                }))
                            })
                        }), (0, y.jsxs)(Me.A, {
                            direction: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            spacing: 1,
                            children: [(0, y.jsx)(C.A, {
                                fullWidth: !0,
                                variant: "outlined",
                                onClick: t,
                                children: a("brokerage.advanced.addPairModal.cancelButton")
                            }), (0, y.jsx)(C.A, {
                                fullWidth: !0,
                                variant: "contained",
                                onClick: x,
                                children: a("brokerage.advanced.addPairModal.addButton")
                            })]
                        })]
                    })
                })
            }

            function hr({
                isModalOpen: t,
                isMobileView: r,
                alertData: n,
                onAlertOpen: i,
                setIsModalOpen: s
            }) {
                const {
                    t: l
                } = (0, g.Bd)(), c = (0, u.A)(), p = (0, o.GV)(Ut.Jn), x = (0, o.GV)(d.T0), h = (0, o.GV)(o.DL), v = (0, o.GV)(Ut.$U), C = 0 === Object.keys(p).length, {
                    isConnected: A,
                    onSocketChangeInput: S,
                    onSocketResetSubscribe: j,
                    onSocketSendOrder: k,
                    onSocketSubscribe: B,
                    onSocketUnsubscribe: I,
                    isToDisableBuyButton: T
                } = Jt({
                    availableInstruments: p,
                    config: h,
                    currentSubaccount: x,
                    onAlertOpen: i,
                    t: l
                });
                return (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsxs)(ye.Ay, {
                        container: !0,
                        spacing: 2,
                        padding: 2,
                        children: [r && (0, y.jsxs)(y.Fragment, {
                            children: [n && (0, y.jsx)(ye.Ay, {
                                item: !0,
                                xs: 12,
                                sx: {
                                    p: c.spacing(1, 1, 0, 1),
                                    display: "flex",
                                    justifyContent: "center"
                                },
                                children: (0, y.jsx)(a.Fc, {
                                    alertData: n,
                                    sx: {
                                        fontSize: "0.75rem",
                                        lineHeight: "normal",
                                        p: c.spacing(0, 1.5, 0, .5),
                                        "& .MuiAlert-icon": {
                                            m: c.spacing(0)
                                        },
                                        "& .MuiSvgIcon-root": {
                                            height: "0.5em"
                                        },
                                        "& .MuiAlert-message": {
                                            m: "auto",
                                            p: c.spacing(0)
                                        }
                                    }
                                })
                            }), (0, y.jsx)(ye.Ay, {
                                item: !0,
                                xs: 12,
                                sx: {
                                    p: c.spacing(1, 1, 0, 1)
                                },
                                children: (0, y.jsx)(Ae, {
                                    setIsModalOpen: s
                                })
                            })]
                        }), (0, y.jsxs)(ye.Ay, {
                            item: !0,
                            xs: 12,
                            sx: {
                                "&.MuiGrid-item": {
                                    paddingTop: r ? 1 : 0
                                }
                            },
                            children: [(0, y.jsx)(m.A, {
                                "data-testid": "advanced-trading-warning-message",
                                variant: b.dL.BODY_11_MEDIUM,
                                sx: {
                                    color: "common.red",
                                    display: "block"
                                },
                                children: l("brokerage.advanced.warning.label")
                            }), T && (0, y.jsx)(m.A, {
                                "data-testid": "advanced-trading-buy-restricted-message",
                                variant: b.dL.BODY_11_MEDIUM,
                                sx: {
                                    color: "common.red",
                                    display: "block"
                                },
                                paddingTop: 1,
                                children: l("brokerage.advanced.warning.buy.restriction")
                            })]
                        }), v.map((t => C || !A ? (0, y.jsx)(ye.Ay, Object.assign({
                            item: !0
                        }, r ? {
                            xs: 12
                        } : {
                            xs: 6,
                            md: 6,
                            lg: 4
                        }, {
                            children: (0, y.jsx)(f.A, {
                                sx: {
                                    p: 1,
                                    height: 185
                                },
                                elevation: 3,
                                children: (0, y.jsx)(Re, {
                                    items: 1,
                                    linesPerItem: 4,
                                    sx: {
                                        mt: 3
                                    }
                                })
                            })
                        }), t) : (0, y.jsx)(ye.Ay, Object.assign({
                            item: !0
                        }, r ? {
                            xs: 12
                        } : {
                            xs: 6,
                            md: 6,
                            lg: 4
                        }, {
                            children: (0, y.jsx)(pr, {
                                instrumentName: t,
                                onSocketChangeInput: S,
                                onSocketResetSubscribe: j,
                                onSocketSendOrder: k,
                                onSocketSubscribe: B,
                                onSocketUnsubscribe: I,
                                isToDisableBuyButton: T
                            })
                        }), t)))]
                    }), (0, y.jsx)(yr, {
                        closeModal: () => s(!1),
                        isOpen: t,
                        onSocketUnsubscribe: I
                    })]
                })
            }
            const vr = () => {
                    const t = (0, vt.zy)();
                    return {
                        showBrokerageVersion: (0, v.useMemo)((() => {
                            const r = new URLSearchParams(t.search);
                            return {
                                v1: "true" === r.get("brokerageV1"),
                                v2: "true" === r.get("brokerageV2")
                            }
                        }), [t])
                    }
                },
                fr = "isSimpleView";
            const Cr = ({
                    isRfsEnabled: t,
                    userInfo: r
                }) => {
                    const n = (0, o.jL)(),
                        l = (0, u.A)(),
                        m = (0, s.A)(l.breakpoints.down("sm")),
                        g = (() => {
                            const t = (0, o.GV)(d.$u);
                            return (0, v.useMemo)((() => p.N1.isUserVerified(t)), [t])
                        })(),
                        b = (() => {
                            const t = (0, o.GV)(c.v8),
                                r = (0, o.GV)(O.j$),
                                n = (0, o.GV)(d.$u);
                            return (0, v.useMemo)((() => void 0 !== (null == r ? void 0 : r.currencyPairs) && Object.values(r.currencyPairs).filter((({
                                tradedCcy: a,
                                settlementCcy: i,
                                simpleTradeEnabled: s
                            }) => {
                                var l, o;
                                const c = null == (l = r.currencies[a]) ? void 0 : l.riskLevelValue,
                                    d = null == (o = r.currencies[i]) ? void 0 : o.riskLevelValue;
                                let u = null == t ? void 0 : t.riskProfileLevel;
                                void 0 !== u || (null == n ? void 0 : n.accountClassification) !== B.tM.RETAIL && (null == n ? void 0 : n.accountClassification) !== B.tM.PI || (u = 3);
                                let m = !0,
                                    p = !0;
                                return null != t && t.isVerified || void 0 !== u || void 0 !== (null == n ? void 0 : n.accountClassification) ? (c && (m = c <= (null != u ? u : 0)), d && (p = d <= (null != u ? u : 0)), m && p && s) : s
                            })).length > 0), [t, r, n])
                        })(),
                        {
                            getPreviousIsSimpleViewState: x,
                            saveIsSimpleViewState: y
                        } = function({
                            isRfsEnabled: t
                        }) {
                            return {
                                getPreviousIsSimpleViewState: () => {
                                    const r = localStorage.getItem(fr);
                                    return !t || null === r || "true" === r
                                },
                                saveIsSimpleViewState: t => {
                                    localStorage.setItem(fr, JSON.stringify(t))
                                }
                            }
                        }({
                            isRfsEnabled: t
                        }),
                        h = (() => {
                            var t;
                            const r = (0, o.GV)(d.$u),
                                {
                                    parsedConfig: n
                                } = (0, i.Qp)();
                            if (!r || !n) return !1;
                            const a = r.verifyAccountType === B.DS.PERSONAL,
                                s = r.verifyAccountType === B.DS.COMPANY;
                            let l = !(null == n || null == (t = n.features) || null == (t = t.advancedTrade) || null == (t = t.view) || !t.enabled);
                            var c, u;
                            if (l && a) {
                                if (l = !(null == n || null == (c = n.features) || null == (c = c.advancedTrade) || null == (c = c.view) || null == (c = c.personal) || !c.enabled), l)
                                    if ("RETAIL" !== (null == r ? void 0 : r.accountClassification) && null != r && r.accountClassification) {
                                        if ("PI" === (null == r ? void 0 : r.accountClassification)) {
                                            var m;
                                            l = !(null == n || null == (m = n.features) || null == (m = m.advancedTrade) || null == (m = m.view) || null == (m = m.personal) || null == (m = m.pi) || !m.enabled)
                                        }
                                    } else l = !(null == n || null == (u = n.features) || null == (u = u.advancedTrade) || null == (u = u.view) || null == (u = u.personal) || null == (u = u.retail) || !u.enabled)
                            } else if (l && s) {
                                var p;
                                l = !(null == n || null == (p = n.features) || null == (p = p.advancedTrade) || null == (p = p.view) || null == (p = p.company) || !p.enabled)
                            }
                            return l
                        })(),
                        {
                            getMarginTradeInfo: f
                        } = (0, i.KU)(),
                        {
                            getUserLimitInfo: C
                        } = I(),
                        {
                            parsedConfig: A
                        } = (0, i.Qp)(),
                        [S, j] = (0, v.useState)(0),
                        [k, T] = (0, v.useState)(x()),
                        [w, E] = (0, v.useState)(!1),
                        {
                            alertData: L,
                            onAlertOpen: D
                        } = (0, a.MW)(),
                        [M, R] = (0, v.useState)(!1),
                        V = (0, v.useCallback)((t => {
                            n((0, c.vE)({
                                isVerified: g,
                                isCompanyVerifyAccountType: (null == r ? void 0 : r.verifyAccountType) === B.DS.COMPANY,
                                riskProfileLevel: null == r ? void 0 : r.riskProfileLevelValue,
                                simpleTrade: t.features.simpleTrade.basket.enabled,
                                isBuyTradeRestricted: !0 === (null == r ? void 0 : r.buyTradeRestricted)
                            }))
                        }), [n, g, r]),
                        U = (0, v.useCallback)((async () => {
                            await Promise.all([n((0, d.KH)())])
                        }), [n]),
                        _ = (0, v.useCallback)((async () => {
                            await Promise.all([f(), C()])
                        }), [f, C]),
                        {
                            loadingStatus: N
                        } = (0, i.bP)({
                            loadComponentInfo: _,
                            loadComponentConfig: V,
                            loadComponentAuthInfo: U,
                            parsedConfig: A
                        }),
                        P = (0, v.useCallback)((t => {
                            T(!t), R(!1), y(!t)
                        }), [y]);
                    return {
                        tabValue: S,
                        setTabValue: j,
                        isMobileView: m,
                        isUserVerified: g,
                        loadingStatus: N,
                        isSimpleView: k,
                        isAdvancedViewEnabled: h,
                        handleOnSwitchSimpleView: P,
                        isModalOpen: w,
                        setIsModalOpen: E,
                        alertData: L,
                        onAlertOpen: D,
                        isMarginOfSimpleViewEnabled: M,
                        setIsMarginOfSimpleViewEnabled: R,
                        isUserRiskProfileSufficient: b
                    }
                },
                Ar = 170,
                Sr = 750,
                jr = Sr - 56;

            function kr() {
                var t;
                const {
                    t: r
                } = (0, g.Bd)(), n = (0, u.A)(), i = (0, o.GV)(O.j$), s = (0, o.GV)(d.l4), m = (0, o.GV)(d.$u), p = (0, o.GV)(d.CU), b = (0, o.GV)(c.v8), {
                    tabValue: x,
                    setTabValue: h,
                    loadingStatus: v,
                    isMobileView: f,
                    isSimpleView: C,
                    isAdvancedViewEnabled: A,
                    handleOnSwitchSimpleView: S,
                    isModalOpen: j,
                    setIsModalOpen: k,
                    alertData: B,
                    onAlertOpen: I,
                    isMarginOfSimpleViewEnabled: T,
                    setIsMarginOfSimpleViewEnabled: w
                } = Cr({
                    isRfsEnabled: s,
                    userInfo: m
                }), E = !!p && !T;
                return (0, y.jsxs)(a.mf, {
                    loadingStatus: v,
                    maxWidth: "lg",
                    sx: n.mixins.pageContainerWidthStyles,
                    theme: n,
                    children: [f && (0, y.jsxs)(l.A, {
                        sx: {
                            backgroundColor: "background.paper"
                        },
                        children: [(0, y.jsx)(De, {
                            isToShowUserLimitTab: E,
                            tabValue: x,
                            setTabValue: h
                        }), (0, y.jsxs)(l.A, {
                            pt: 2,
                            children: [0 === x && (0, y.jsxs)(l.A, {
                                sx: {
                                    p: (s ? "16px" : "0") + " 16px 16px 16px",
                                    m: "auto"
                                },
                                children: [s && (null == b ? void 0 : b.isVerified) && A && (0, y.jsx)(ye.Ay, {
                                    item: !0,
                                    container: !0,
                                    gap: 1.5,
                                    xs: 12,
                                    md: 12,
                                    direction: "column",
                                    sx: {
                                        border: .4,
                                        borderRadius: "4px",
                                        borderColor: "secondary.main",
                                        display: "flex",
                                        m: 0,
                                        p: "2px"
                                    },
                                    children: (0, y.jsx)(l.A, {
                                        children: (0, y.jsx)(Be, {
                                            firstOption: r("simpletrade.label.simple"),
                                            secondOption: r("simpletrade.label.advanced"),
                                            defaultChecked: !C,
                                            sx: {
                                                height: 22,
                                                lineHeight: 1.8,
                                                p: 0,
                                                width: "100%"
                                            },
                                            onSwitch: S
                                        })
                                    })
                                }), (0, y.jsx)(TradingErrorBoundary, {
                                    children: C || !A ? (0, y.jsx)(Vt, {
                                        isMarginOfSimpleViewEnabled: T,
                                        setIsMarginOfSimpleViewEnabled: w
                                    }) : (0, y.jsx)(hr, {
                                        isMobileView: f,
                                        isModalOpen: j,
                                        alertData: B,
                                        onAlertOpen: I,
                                        setIsModalOpen: k
                                    })
                                })]
                            }), 1 === x && (0, y.jsx)(dt, {}), 2 === x && E && (0, y.jsx)(he, {
                                currencyStatic: i,
                                userLimit: p
                            }), 3 === x && (0, y.jsx)(qe, {})]
                        })]
                    }), !f && (0, y.jsxs)(ye.Ay, {
                        container: !0,
                        pt: 2,
                        columnSpacing: 1,
                        rowSpacing: 2,
                        children: [(0, y.jsxs)(ye.Ay, {
                            item: !0,
                            xs: 12,
                            md: 4,
                            children: [(0, y.jsx)(fe, {
                                sx: Object.assign({}, E ? {
                                    height: `calc(100% - ${Ar+Number(n.spacing(1).replace(/px/,""))}px)`
                                } : {
                                    height: "100%"
                                }, {
                                    boxSizing: "border-box"
                                }),
                                title: r("brokerage.accountInfoSection.title"),
                                children: (0, y.jsx)(l.A, {
                                    sx: Object.assign({}, E ? {
                                        height: `calc(90% - ${Ar+Number(n.spacing(1).replace(/px/,""))}px)`
                                    } : {
                                        height: "90%"
                                    }, {
                                        boxSizing: "border-box",
                                        padding: n.spacing(.5),
                                        overflowY: "auto",
                                        overflowX: "hidden"
                                    }),
                                    children: (0, y.jsx)(dt, {})
                                })
                            }), E && (0, y.jsx)(Ce, {
                                currencyStatic: i,
                                sx: {
                                    boxSizing: "border-box",
                                    height: Ar
                                },
                                userLimit: p
                            })]
                        }), (0, y.jsx)(ye.Ay, {
                            item: !0,
                            xs: 12,
                            md: 8,
                            children: (0, y.jsx)(fe, {
                                sx: {
                                    minHeight: Sr
                                },
                                headerContent: (0, y.jsx)(Ie, {
                                    handleOnSwitchSimpleView: S,
                                    isRfsEnabled: s,
                                    isSimpleView: C,
                                    setIsModalOpen: k,
                                    alertData: B,
                                    isUserVerified: null != (t = null == b ? void 0 : b.isVerified) && t,
                                    isAdvancedViewEnabled: A
                                }),
                                children: (0, y.jsx)(TradingErrorBoundary, {
                                    children: C || !A ? (0, y.jsx)(l.A, {
                                        sx: {
                                            height: jr,
                                            m: "auto",
                                            maxWidth: 500,
                                            display: "grid"
                                        },
                                        children: (0, y.jsx)(Vt, {
                                            isMarginOfSimpleViewEnabled: T,
                                            setIsMarginOfSimpleViewEnabled: w
                                        })
                                    }) : (0, y.jsx)(hr, {
                                        isMobileView: f,
                                        isModalOpen: j,
                                        onAlertOpen: I,
                                        setIsModalOpen: k
                                    })
                                })
                            })
                        }), (0, y.jsx)(ye.Ay, {
                            item: !0,
                            xs: 12,
                            children: (0, y.jsx)(fe, {
                                title: r("brokerage.tradeHistorySection.title"),
                                children: (0, y.jsx)(Xe, {})
                            })
                        })]
                    })]
                })
            }

            function Br() {
                var t;
                const {
                    showBrokerageVersion: r
                } = vr(), {
                    parsedConfig: n
                } = (0, i.Qp)(), s = "true" === (null == n || null == (t = n.site) || null == (t = t.newBrokerageUI) ? void 0 : t.enabled) && !r.v1 || r.v2;
                return (0, y.jsx)(a.UK, {
                    children: s ? (0, y.jsx)(kr, {}) : (0, y.jsx)(xe, {})
                })
            }
        }
    }
]);
//# sourceMappingURL=brokerage.8a4ccc2d06f89908.js.map