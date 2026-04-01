try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "dc89b549-20b9-412b-9e69-029ad516ba38", n._sentryDebugIdIdentifier = "sentry-dbid-dc89b549-20b9-412b-9e69-029ad516ba38")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [234], {
        75573: (n, t, s) => {
            s.r(t), s.d(t, {
                default: () => ge
            });
            var r = s(76338),
                a = s(45215),
                i = s(83219),
                l = s(15909),
                u = s(9524),
                o = s(53731),
                d = s(7552),
                c = s(77875),
                f = s(79433);
            const m = (0, d.createContext)(null);
            var y = s(69500);

            function p({
                children: n
            }) {
                const [t, s] = (0, d.useState)(null), [r, a] = (0, d.useState)(!1), i = (0, d.useCallback)((() => {
                    a((n => !n))
                }), []);
                return (0, y.jsx)(m.Provider, {
                    value: {
                        scannedData: t,
                        setScannedData: s,
                        showScanner: r,
                        toggleScanner: i
                    },
                    children: n
                })
            }
            var g = s(54240),
                x = s(89598),
                b = s(72281),
                v = s(60858),
                A = s(80824),
                h = s(99024),
                S = s(48231),
                C = s(13475),
                E = s(6458),
                T = s(83611),
                I = s(93099),
                j = s(88440),
                L = s(24387),
                R = s(23981),
                D = s(17177),
                N = s(45281),
                w = s(95637),
                _ = s(10435);
            var H = s(30611),
                M = s(6698),
                O = s(44881),
                z = s(95915),
                B = s(80736);
            let V = function(n) {
                return n.EXCEED = "EXCEED", n.API_ERROR = "API_ERROR", n.RESTRICTED = "RESTRICTED", n.INSUFFICIENT_FUNDS = "InsufficientFundsException", n.USER_ACTIVITY_RESTRICTED = "UserActivityRestrictedException", n.TRANSFER_RESTRICTED = "ProhibitTransferException", n.MAINTENANCE = "MaintenanceException", n.CONTACT_ADMIN = "CONTACT_ADMIN", n.MEGA_EXCEPTION = "MegaException", n
            }({});
            const X = {
                25: 25,
                50: 50,
                75: 75,
                100: 100
            };

            function F({
                balances: n,
                currency: t,
                currencyStatic: s,
                isDigitalCoin: r,
                isBetweenSubaccounts: f,
                transferMetaData: m,
                onSuccessRequest: p,
                getTransferHistory: x
            }) {
                var b, E;
                const {
                    t: D
                } = (0, h.Bd)(), N = (0, S.A)(), _ = (0, C.A)(N.breakpoints.down("md")), F = (0, a.GV)(l.Jt), G = (0, a.GV)(l.T0), k = (0, a.GV)(l.U$), {
                    control: U,
                    formState: {
                        isValid: $
                    }
                } = (0, A.xW)(), {
                    amountValidation: K,
                    errorMessage: P,
                    formLoading: W,
                    onTransferFormInputChange: q,
                    onSubmit: Y,
                    transferFrom: J,
                    transferTo: Z,
                    transferFromAccount: Q,
                    transferToAccount: ee,
                    transferFromAccountItems: ne,
                    transferToAccountItems: te,
                    transferAmount: se,
                    transferFromItems: re,
                    transferFundsInputPlaceholder: ae,
                    transferToItems: ie
                } = function({
                    balances: n,
                    currency: t,
                    currencyStatic: s,
                    isDigitalCoin: r,
                    isBetweenSubaccounts: l,
                    transferMetaData: c,
                    onSuccessRequest: f,
                    userCurrentSubaccount: m,
                    subaccounts: y,
                    isMarginTradingEnabled: p,
                    getTransferHistory: x
                }) {
                    var b;
                    const S = (0, a.jL)(),
                        {
                            t: C
                        } = (0, h.Bd)(),
                        {
                            getMarginTradeInfo: E
                        } = (0, u.KU)(),
                        {
                            watch: T,
                            reset: I,
                            setValue: j,
                            setFocus: L
                        } = (0, A.xW)(),
                        {
                            transferFrom: R,
                            transferTo: D,
                            transferFromAccount: N,
                            transferToAccount: w,
                            transferAmount: _,
                            percentControls: H
                        } = T(),
                        [M, O] = (0, d.useState)(0),
                        [z, B] = (0, d.useState)(null),
                        [X, F] = (0, d.useState)(!1),
                        G = (0, d.useMemo)((() => {
                            var t, s;
                            return null != (t = null == (s = n.find((n => n.name === R))) ? void 0 : s.value) ? t : "0"
                        }), [n, R]),
                        k = (0, d.useCallback)((() => {
                            j("percentControls", 0)
                        }), [j]),
                        U = (0, d.useMemo)((() => {
                            var n, a;
                            return `${o.DW.currencySymbol("",0,null!=(n=null==s||null==(a=s.currencies)||null==(a=a[t])?void 0:a.decimals)?n:r?8:2)}-${G}`
                        }), [t, s, r, G]),
                        $ = (0, d.useMemo)((() => l ? [{
                            textKey: "transfer.funds.available.label",
                            value: g.zX.AVAILABLE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.AVAILABLE))
                        }] : [{
                            textKey: "transfer.funds.available.label",
                            value: g.zX.AVAILABLE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.AVAILABLE))
                        }, {
                            textKey: "transfer.funds.exchange.label",
                            value: g.zX.EXCHANGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.EXCHANGE))
                        }, {
                            textKey: "transfer.funds.brokerage.label",
                            value: g.zX.BROKERAGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.BROKERAGE))
                        }, {
                            textKey: "transfer.funds.leverage.label",
                            value: g.zX.LEVERAGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.LEVERAGE))
                        }, {
                            textKey: "transfer.funds.margin_long.label",
                            value: g.zX.MARGIN,
                            disabled: !p || !(null != c && c.balanceTypes.includes(g.zX.MARGIN))
                        }, {
                            textKey: "transfer.funds.custody.label",
                            value: g.zX.CUSTODY,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.CUSTODY))
                        }]), [l, p, c]),
                        K = (0, d.useMemo)((() => l ? [{
                            textKey: "transfer.funds.available.label",
                            value: g.zX.AVAILABLE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.AVAILABLE))
                        }] : [{
                            textKey: "transfer.funds.available.label",
                            value: g.zX.AVAILABLE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.AVAILABLE)) || R === g.zX.AVAILABLE
                        }, {
                            textKey: "transfer.funds.exchange.label",
                            value: g.zX.EXCHANGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.EXCHANGE)) || R === g.zX.EXCHANGE || R === g.zX.BROKERAGE || R === g.zX.LEVERAGE || R === g.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.brokerage.label",
                            value: g.zX.BROKERAGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.BROKERAGE)) || R === g.zX.EXCHANGE || R === g.zX.BROKERAGE || R === g.zX.LEVERAGE
                        }, {
                            textKey: "transfer.funds.leverage.label",
                            value: g.zX.LEVERAGE,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.LEVERAGE)) || R === g.zX.EXCHANGE || R === g.zX.BROKERAGE || R === g.zX.LEVERAGE || R === g.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.margin_long.label",
                            value: g.zX.MARGIN,
                            disabled: !p || !(null != c && c.balanceTypes.includes(g.zX.MARGIN)) || R === g.zX.AVAILABLE || R === g.zX.EXCHANGE || R === g.zX.LEVERAGE || R === g.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.custody.label",
                            value: g.zX.CUSTODY,
                            disabled: !(null != c && c.balanceTypes.includes(g.zX.CUSTODY)) || R === g.zX.CUSTODY || R === g.zX.EXCHANGE || R === g.zX.LEVERAGE || R === g.zX.MARGIN || R === g.zX.BROKERAGE
                        }]), [R, c, l, p]),
                        P = (0, d.useMemo)((() => {
                            var n, t, s;
                            return [{
                                additionalTextKey: null != (n = null == m ? void 0 : m.ownerName) ? n : "",
                                textKey: null != (t = null == m ? void 0 : m.name) ? t : "",
                                value: null != (s = null == m ? void 0 : m.uuid) ? s : "",
                                disabled: !(!m || null != c && c.balanceTypes.includes(g.zX.AVAILABLE))
                            }]
                        }), [c, m]),
                        W = (0, d.useMemo)((() => l && y ? null == y ? void 0 : y.filter((n => n.uuid !== (null == m ? void 0 : m.uuid))).map((n => ({
                            additionalTextKey: n.ownerName,
                            textKey: n.name,
                            value: n.uuid,
                            disabled: !n
                        }))) : []), [l, y, m]);
                    (0, d.useEffect)((() => {
                        "." === (null == _ ? void 0 : _[0]) && j("transferAmount", `0${_}`)
                    }), [j, _]), (0, d.useEffect)((() => {
                        if (H) {
                            const n = Number(G.replace(/,/g, "")) * H / 100;
                            j("transferAmount", n.toString())
                        }
                    }), [j, G, H]), (0, d.useEffect)((() => {
                        R !== D || l || j("transferTo", "")
                    }), [j, R, D, l]), (0, d.useEffect)((() => {
                        I()
                    }), [t, I]);
                    const q = (0, d.useCallback)((n => !(Number(n) > Number(G.replace(/,/g, ""))) || C("transfer.funds.error.exceed")), [G, C]),
                        Y = (0, d.useCallback)((() => {
                            var n;
                            return F(!0), (l ? v.p.submitTransferFundsFormBetweenAccounts({
                                fromAccountGroupUuid: N,
                                toAccountGroupUuid: w,
                                amount: _,
                                ccy: t
                            }) : v.p.submitTransferFundsForm({
                                from: R,
                                to: D,
                                amount: _,
                                ccy: t,
                                accountGroupUuid: null != (n = null == m ? void 0 : m.uuid) ? n : ""
                            })).then((() => {
                                F(!1), f(o.BS.FULFILLED), j("transferFrom", ""), j("transferTo", "")
                            })).catch((n => {
                                var t;
                                F(!1), O(M + 1);
                                const s = R === g.zX.MARGIN || D === g.zX.MARGIN,
                                    r = null != n && n.data ? n.data : null;
                                if (r && r.status) switch (r.error) {
                                    case V.INSUFFICIENT_FUNDS:
                                        B("transfer.funds.error.exceed");
                                        break;
                                    case V.USER_ACTIVITY_RESTRICTED:
                                        B(s ? "transfer.funds.error.margin.restricted" : null != m && null != (t = m.ownerProfile) && t.isCustodyOnly ? "transfer.funds.error.restricted.custody" : "transfer.funds.error.restricted");
                                        break;
                                    case V.TRANSFER_RESTRICTED:
                                        B("transfer.funds.error.transfer.restricted");
                                        break;
                                    case V.MAINTENANCE:
                                        B("transfer.funds.error.transfer.maintenance");
                                        break;
                                    default:
                                        B("transfer.funds.error.api")
                                } else B("exception.MegaException");
                                M >= 3 && B("exception.MegaException")
                            })).finally((async () => {
                                await Promise.all([x(), E()]), setTimeout((() => {
                                    var n;
                                    S((0, i.B7)(null != (n = null == m ? void 0 : m.uuid) ? n : ""))
                                }), 2e3)
                            }))
                        }), [t, S, M, E, x, l, f, j, _, R, N, D, w, null == m || null == (b = m.ownerProfile) ? void 0 : b.isCustodyOnly, null == m ? void 0 : m.uuid]),
                        J = (0, d.useCallback)((() => {
                            Y()
                        }), [Y]);
                    return (0, d.useEffect)((() => {
                        R && D && L("transferAmount")
                    }), [L, R, D]), (0, d.useEffect)((() => {
                        var n, t;
                        l && (j("transferFrom", null != (n = null == (t = $.filter((n => !n.disabled))) ? void 0 : t[0].value) ? n : ""), j("transferTo", g.zX.AVAILABLE))
                    }), [l, j, P, $]), {
                        amountValidation: q,
                        errorMessage: z,
                        formLoading: X,
                        onTransferFormInputChange: k,
                        onSubmit: J,
                        transferFrom: R,
                        transferTo: D,
                        transferFromAccount: N,
                        transferToAccount: w,
                        transferFromAccountItems: P,
                        transferToAccountItems: W,
                        transferAmount: _,
                        transferFromItems: $,
                        transferFundsInputPlaceholder: U,
                        transferToItems: K
                    }
                }({
                    balances: n,
                    currency: t,
                    currencyStatic: s,
                    isDigitalCoin: r,
                    isBetweenSubaccounts: f,
                    transferMetaData: m,
                    onSuccessRequest: p,
                    userCurrentSubaccount: G,
                    subaccounts: k,
                    isMarginTradingEnabled: F,
                    getTransferHistory: x
                });
                return (0, y.jsxs)(H.lV, {
                    formStyles: {
                        width: "100%",
                        padding: _ ? N.spacing(0, 2) : 0,
                        overflow: "unset",
                        boxSizing: "border-box"
                    },
                    "data-test-id": "tansfer-funds-form",
                    onSubmit: Y,
                    controls: (0, y.jsx)(B.A, {
                        type: "submit",
                        variant: "contained",
                        loading: W,
                        disabled: !$ || !J || !Z || f && !Q || f && !ee || !(Number(se) > 0),
                        sx: N.mixins.fundsSubmitButton,
                        "data-test-id": "funds-transfer-funds-form-submit-btn",
                        children: (0, y.jsx)(I.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(D("transfer.funds.label"))
                            }
                        })
                    }),
                    children: [(0, y.jsxs)(T.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            py: 4
                        },
                        children: [(0, y.jsxs)(T.A, {
                            children: [(0, y.jsx)(H.FX, {
                                id: "funds-transfer-funds-form-from-account",
                                name: "transferFrom",
                                "data-test-id": "funds-transfer-funds-form-from-account",
                                selectLabel: D(f ? "transfer.funds.account" : "transfer.funds.from.placeholder"),
                                items: re,
                                formControlStyles: {
                                    width: {
                                        xs: 160,
                                        sm: 0
                                    },
                                    minWidth: {
                                        xs: 0,
                                        sm: 200,
                                        md: 240
                                    }
                                },
                                selectStyle: Object.assign({}, N.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, N.mixins.selectComponentStyle),
                                variant: "standard"
                            }), f && (0, y.jsx)(H.FX, {
                                id: "funds-transfer-funds-form-from-account-name",
                                name: "transferFromAccount",
                                "data-test-id": "funds-transfer-funds-form-from-account-name",
                                selectLabel: D("transfer.funds.from.label"),
                                items: ne,
                                formControlStyles: {
                                    width: {
                                        xs: 160,
                                        sm: 0
                                    },
                                    minWidth: {
                                        xs: 0,
                                        sm: 200,
                                        md: 240
                                    },
                                    marginTop: 4
                                },
                                selectStyle: Object.assign({}, N.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, N.mixins.selectComponentStyle),
                                additionalTextStyle: Object.assign({}, N.typography.BODY_SECONDARY),
                                visibleItemsStyles: {
                                    flexDirection: "column",
                                    alignItems: "start"
                                },
                                variant: "standard"
                            })]
                        }), (0, y.jsx)(j.A, {
                            component: "img",
                            sx: {
                                width: 128,
                                height: 13,
                                mx: 3
                            },
                            image: "/images/funds/funds_arrow.svg"
                        }), (0, y.jsxs)(T.A, {
                            children: [(0, y.jsx)(H.FX, {
                                id: "funds-transfer-funds-form-to-account",
                                name: "transferTo",
                                "data-test-id": "funds-transfer-funds-form-to-account",
                                selectLabel: D(f ? "transfer.funds.account" : "transfer.funds.to.placeholder"),
                                items: ie,
                                formControlStyles: {
                                    width: {
                                        xs: 160,
                                        sm: 0
                                    },
                                    minWidth: {
                                        xs: 0,
                                        sm: 200,
                                        md: 240
                                    }
                                },
                                selectStyle: Object.assign({}, N.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, N.mixins.selectComponentStyle),
                                variant: "standard",
                                disabled: !J
                            }), f && (0, y.jsx)(H.FX, {
                                id: "funds-transfer-funds-form-to-account-name",
                                name: "transferToAccount",
                                "data-test-id": "funds-transfer-funds-form-to-account-name",
                                selectLabel: D("transfer.funds.to.label"),
                                items: te,
                                formControlStyles: {
                                    width: {
                                        xs: 160,
                                        sm: 0
                                    },
                                    minWidth: {
                                        xs: 0,
                                        sm: 200,
                                        md: 240
                                    },
                                    marginTop: 4
                                },
                                selectStyle: Object.assign({}, N.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, N.mixins.selectComponentStyle),
                                additionalTextStyle: Object.assign({}, N.typography.BODY_SECONDARY),
                                visibleItemsStyles: {
                                    flexDirection: "column",
                                    alignItems: "start"
                                },
                                variant: "standard",
                                disabled: !Q
                            })]
                        })]
                    }), (0, y.jsx)(L.A, {
                        sx: Object.assign({
                            width: 1
                        }, N.mixins.regularDivider)
                    }), (0, y.jsxs)(T.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            width: 1,
                            paddingTop: 3,
                            paddingBottom: 1
                        },
                        children: [(0, y.jsx)(I.A, {
                            variant: _ ? w.dL.H14_BOLD : w.dL.H16_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(`${D("heading.ccy.label.fiat")}`)
                            }
                        }), (0, y.jsx)(I.A, {
                            variant: _ ? w.dL.H14_BOLD : w.dL.H16_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(`${D("heading.amount.label")}`)
                            }
                        })]
                    }), (0, y.jsxs)(T.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            color: "common.brightGreen",
                            "& .MuiOutlinedInput-input": Object.assign({
                                width: 1,
                                height: "" + (_ ? "35px" : "50px"),
                                p: "5px 10px",
                                textAlign: "end"
                            }, N.typography.H28BoldUp, {
                                fontSize: {
                                    xs: 14,
                                    sm: 18,
                                    md: 28
                                },
                                color: "inherit",
                                cursor: `${!J&&"not-allowed"}`,
                                "&::placeholder": {
                                    color: "grey.700"
                                }
                            }),
                            "& .MuiOutlinedInput-root": {
                                width: 1,
                                color: "inherit"
                            }
                        },
                        children: [(0, y.jsx)(I.A, {
                            "data-test-id": "funds-transfer-funds-form-currency",
                            variant: w.dL.H16_BOLD_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(D(`ccy.label.${t}`))
                            }
                        }), (0, y.jsx)(M.A, {
                            sx: Object.assign({
                                width: 362
                            }, N.mixins.modalInputComponentStyle),
                            children: (0, y.jsx)(H.dD, {
                                disabled: !J,
                                name: "transferAmount",
                                "data-test-id": "fiat-transfer-funds-form-input",
                                prefix: null != (b = null == s ? void 0 : s.currencies[t].symbol) ? b : "",
                                fixedDecimalScale: !0,
                                allowNegative: !1,
                                decimalScale: null != (E = null == s ? void 0 : s.currencies[t].decimals) ? E : 2,
                                placeholder: J ? ae : D("transfer.funds.amount.placeholder"),
                                validate: {
                                    amountValidation: K
                                },
                                onChange: q,
                                sx: {
                                    "& .MuiOutlinedInput-root": {
                                        "& .MuiOutlinedInput-input": Object.assign({}, N.typography.H14, {
                                            height: 17,
                                            paddingBottom: 1.5,
                                            paddingTop: 1.5
                                        })
                                    }
                                }
                            })
                        })]
                    }), (0, y.jsx)(T.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            width: 1
                        },
                        children: (0, y.jsx)(A.xI, {
                            render: ({
                                field: n
                            }) => (0, y.jsx)(O.A, Object.assign({
                                "aria-label": "percentageChoice",
                                "data-test-id": "funds-transfer-funds-form-radio-group",
                                row: !0
                            }, n, {
                                children: Object.values(X).map((n => (0, y.jsx)(R.A, {
                                    value: n,
                                    disabled: !J,
                                    control: (0, y.jsx)(z.A, {
                                        "data-test-id": `funds-transfer-funds-form-radio-${n}%`,
                                        sx: Object.assign({}, N.mixins.checkBox, {
                                            fontSize: w.Ev.M,
                                            padding: .5
                                        })
                                    }),
                                    label: `${n}%`,
                                    sx: {
                                        marginRight: 2,
                                        "&:last-child": {
                                            marginRight: 0
                                        }
                                    }
                                }, n)))
                            })),
                            name: "percentControls",
                            control: U
                        })
                    }), (0, y.jsx)(T.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            minHeight: 20,
                            py: 1.25
                        },
                        children: (0, y.jsx)(H.bg, {
                            "data-test-id": "funds-transfer-funds-form-field-error",
                            errorData: P,
                            fieldName: "transferAmount",
                            sx: {
                                textTransform: "none",
                                color: "inherit"
                            }
                        })
                    })]
                })
            }
            var G = s(84478),
                k = s(35181);

            function U({
                onDone: n
            }) {
                const {
                    t
                } = (0, h.Bd)();
                return (0, y.jsxs)(T.A, {
                    "data-test-id": "funds-transfer-funds-form-success-message",
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: 1,
                        py: 9
                    },
                    children: [(0, y.jsx)(k.A, {
                        color: "primary",
                        sx: {
                            fontSize: 140,
                            mb: 3
                        }
                    }), (0, y.jsx)(I.A, {
                        variant: w.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "text.primary"
                        },
                        dangerouslySetInnerHTML: {
                            __html: c.NN.sanitizeHtml(t("transfer.funds.successful.message"))
                        }
                    }), (0, y.jsx)(G.A, {
                        onClick: n,
                        variant: "contained",
                        sx: {
                            margin: "auto",
                            marginTop: 6
                        },
                        children: (0, y.jsx)(I.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(t("withdrawal.done.label"))
                            }
                        })
                    })]
                })
            }

            function $({
                currency: n,
                currencyStatic: t,
                transferMetaData: s,
                isDigitalCoin: i,
                setSelectedCurrency: m,
                getTransferHistory: p
            }) {
                const {
                    t: b
                } = (0, h.Bd)(), v = (0, S.A)(), H = (0, C.A)(v.breakpoints.down("md")), {
                    parsedConfig: M
                } = (0, u.Qp)(), O = (0, a.GV)(l.$u), z = (0, a.GV)(l.T0), B = (0, a.GV)(_.mj), V = (0, a.GV)(l.ys), X = (0, a.GV)(l.Jt), {
                    balances: G,
                    formMethods: k,
                    isRequestSuccessful: $,
                    setIsRequestSuccessful: K,
                    isBetweenSubaccounts: P,
                    setIsBetweenSubaccounts: W
                } = function({
                    currency: n,
                    currencyStatic: t,
                    parsedConfig: s,
                    transferMetaData: r,
                    isDigitalCoin: a,
                    userInfo: i,
                    marginTrading: l,
                    isMarginTradingEnabled: c,
                    userCurrentSubaccount: f
                }) {
                    const [m, y] = (0, d.useState)(o.BS.IDLE), [p, b] = (0, d.useState)(!1), v = null == r ? void 0 : r.accounts.filter((t => t.ccy === n)), {
                        useRetailDesign: h
                    } = (0, u.h4)(), S = (0, d.useMemo)((() => ({
                        transferFrom: "",
                        transferTo: "",
                        transferAmount: "",
                        percentControls: 0
                    })), []), C = (0, A.mN)({
                        mode: "onChange",
                        defaultValues: S
                    }), E = (0, d.useMemo)((() => {
                        var s, r, a;
                        return l && c ? n === x.$X.USD ? {
                            value: Math.max(null == l ? void 0 : l.availableFunds, 0),
                            displayValue: (null == l ? void 0 : l.availableFunds) < 0 ? null : null == l ? void 0 : l.availableFunds
                        } : (null == t ? void 0 : t.currencies[n].type) === x.ay.FIAT || 0 !== (null == l || null == (s = l.marginAssets[x.$X.USD]) ? void 0 : s.marginShort) ? {
                            value: 0,
                            displayValue: 0
                        } : {
                            value: null == l || null == (r = l.marginAssets[n]) ? void 0 : r.marginLong,
                            displayValue: null == l || null == (a = l.marginAssets[n]) ? void 0 : a.marginLong
                        } : {
                            value: 0,
                            displayValue: 0
                        }
                    }), [n, t, l, c]), T = (0, d.useMemo)((() => {
                        var r, l, u, d, m, y, p, x, b, A, S, C, T, I, j, L, R, D, N, w, _, H, M, O, z, B;
                        return [{
                            name: g.zX.AVAILABLE,
                            id: 1,
                            titleKey: "transfer.funds.available.label",
                            description: "transfer.funds.available.description",
                            isVisible: !0,
                            value: o.DW.currencySymbol("", null != (r = null == v || null == (l = v[0]) ? void 0 : l.availableBalance) ? r : 0, null != (u = null == t || null == (d = t.currencies) || null == (d = d[n]) ? void 0 : d.decimals) ? u : a ? 8 : 2)
                        }, {
                            name: g.zX.EXCHANGE,
                            id: 2,
                            titleKey: "transfer.funds.exchange.label",
                            description: "transfer.funds.exchange.description",
                            isVisible: !(null != i && i.isCustodyOnly) && (h || (null == s ? void 0 : s.features.trade.enabled) && !(null != i && i.tradeRestricted) && !(null != f && f.tradeRestricted)),
                            value: o.DW.currencySymbol("", null != (m = null == v || null == (y = v[0]) ? void 0 : y.exchangeAvailableBalance) ? m : 0, null != (p = null == t || null == (x = t.currencies) || null == (x = x[n]) ? void 0 : x.decimals) ? p : a ? 8 : 2)
                        }, {
                            name: g.zX.BROKERAGE,
                            id: 3,
                            titleKey: "transfer.funds.brokerage.label",
                            description: "transfer.funds.brokerage.description",
                            isVisible: ((null == s ? void 0 : s.features.otcTrade.enabled) || (null == s ? void 0 : s.features.simpleTrade.enabled) && (!(null != s && s.features.simpleTrade.perUser.enabled) || (null == i ? void 0 : i.roles.includes(o.tX.ROLE_RFQ_USER)))) && !(null != i && i.isCustodyOnly),
                            value: o.DW.currencySymbol("", null != (b = null == v || null == (A = v[0]) ? void 0 : A.brokerage) ? b : 0, null != (S = null == t || null == (C = t.currencies) || null == (C = C[n]) ? void 0 : C.decimals) ? S : a ? 8 : 2)
                        }, {
                            name: g.zX.LEVERAGE,
                            id: 4,
                            titleKey: "transfer.funds.leverage.label",
                            isVisible: null == s ? void 0 : s.features.leverage.trade.enabled,
                            value: o.DW.currencySymbol("", null != (T = null == v || null == (I = v[0]) ? void 0 : I.leverageAvailableBalance) ? T : 0, null != (j = null == t || null == (L = t.currencies) || null == (L = L[n]) ? void 0 : L.decimals) ? j : a ? 8 : 2)
                        }, {
                            name: g.zX.MARGIN,
                            id: 5,
                            titleKey: "transfer.funds.margin_long.label",
                            description: "transfer.funds.margin_long.description",
                            isVisible: c,
                            value: o.DW.currencySymbol("", null != (R = E.value) ? R : 0, null != (D = null == t || null == (N = t.currencies) || null == (N = N[n]) ? void 0 : N.decimals) ? D : a ? 8 : 2),
                            displayValue: null !== E.displayValue ? o.DW.currencySymbol("", null != (w = E.displayValue) ? w : 0, null != (_ = null == t || null == (H = t.currencies) || null == (H = H[n]) ? void 0 : H.decimals) ? _ : a ? 8 : 2) : "--"
                        }, {
                            name: g.zX.CUSTODY,
                            id: 6,
                            titleKey: "transfer.funds.custody.label",
                            isVisible: null == i ? void 0 : i.isCustodyOnly,
                            value: o.DW.currencySymbol("", null != (M = null == v || null == (O = v[0]) ? void 0 : O.custodyBalance) ? M : 0, null != (z = null == t || null == (B = t.currencies) || null == (B = B[n]) ? void 0 : B.decimals) ? z : a ? 8 : 2)
                        }]
                    }), [v, null == t ? void 0 : t.currencies, n, a, h, null == s ? void 0 : s.features.trade.enabled, null == s ? void 0 : s.features.otcTrade.enabled, null == s ? void 0 : s.features.simpleTrade.enabled, null == s ? void 0 : s.features.simpleTrade.perUser.enabled, null == s ? void 0 : s.features.leverage.trade.enabled, null == i ? void 0 : i.tradeRestricted, null == i ? void 0 : i.isCustodyOnly, null == i ? void 0 : i.roles, null == f ? void 0 : f.tradeRestricted, c, E.value, E.displayValue]).filter((n => n.isVisible));
                    return (0, d.useEffect)((() => {
                        y(o.BS.IDLE)
                    }), [n, y]), {
                        balances: T,
                        formMethods: C,
                        isRequestSuccessful: m,
                        setIsRequestSuccessful: y,
                        isBetweenSubaccounts: p,
                        setIsBetweenSubaccounts: b
                    }
                }({
                    currency: n,
                    currencyStatic: t,
                    parsedConfig: M,
                    transferMetaData: s,
                    isDigitalCoin: i,
                    userInfo: O,
                    marginTrading: V,
                    isMarginTradingEnabled: X,
                    userCurrentSubaccount: z
                }), q = (0, d.useMemo)((() => f.HR.subaccountHasPermission(z, o.zj.CROSS_ACCOUNT_TRANSFER) && !1 === (null == z ? void 0 : z.hasTradeAhead) && B === N.Ob._ZODIA_COM), [B, z]), Y = (0, d.useCallback)(((n, t) => W(t)), [W]);
                return (0, y.jsx)(E.A, {
                    "data-test-id": "funds-transfer-funds-form",
                    sx: Object.assign({
                        p: 0,
                        color: "grey.600"
                    }, v.mixins.pdaxTextColor),
                    children: (0, y.jsxs)(T.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, H ? {
                            alignItems: "center"
                        } : {}),
                        children: [H ? (0, y.jsxs)(T.A, {
                            "data-test-id": `funds-transfer-funds-form-${n}-flag`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                pt: 2.5,
                                pb: 1
                            },
                            children: [(0, y.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 65
                                },
                                image: `/images/currencies/${i?"crypto":"fiat"}/${n}.svg`
                            }), (0, y.jsx)(I.A, {
                                variant: w.dL.H16_BOLD_UP,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(n)
                                }
                            })]
                        }) : (0, y.jsx)(I.A, {
                            "data-test-id": "funds-transfer-funds-form-title",
                            variant: w.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(b("transfer.funds.label"))
                            }
                        }), (0, y.jsx)(L.A, {
                            sx: Object.assign({
                                width: 1
                            }, v.mixins.regularDivider)
                        }), $ === o.BS.FULFILLED ? (0, y.jsx)(U, {
                            onDone: () => m(null)
                        }) : (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(T.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-around",
                                    width: H ? 1 : .7,
                                    py: 2.5
                                },
                                children: G.map((n => (0, y.jsxs)(T.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column"
                                    },
                                    children: [(0, y.jsxs)(T.A, {
                                        sx: {
                                            height: 34,
                                            display: "flex",
                                            alignItems: "center"
                                        },
                                        children: [(0, y.jsx)(I.A, {
                                            variant: w.dL.H14,
                                            sx: {
                                                textAlign: "center",
                                                mb: .5,
                                                color: "text.primary"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: c.NN.sanitizeHtml(b(n.titleKey))
                                            }
                                        }), n.description && (0, y.jsx)(r.m_, {
                                            iconSize: w.Ev.M,
                                            children: (0, y.jsx)(I.A, {
                                                sx: {
                                                    font: "inherit"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: c.NN.sanitizeHtml(b(n.description))
                                                }
                                            })
                                        })]
                                    }), (0, y.jsx)(I.A, {
                                        "data-test-id": "funds-transfer-funds-balance",
                                        variant: H ? w.dL.H14_BOLD : w.dL.H16_BOLD,
                                        sx: {
                                            color: "text.primary"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: c.NN.sanitizeHtml(n.displayValue || n.value)
                                        }
                                    })]
                                }, n.id)))
                            }), (0, y.jsx)(L.A, {
                                sx: Object.assign({
                                    width: 1
                                }, v.mixins.regularDivider)
                            }), q && (0, y.jsx)(T.A, {
                                sx: {
                                    marginTop: 4
                                },
                                children: (0, y.jsx)(R.A, {
                                    control: (0, y.jsx)(D.A, {
                                        "data-test-id": "transfer-between-account",
                                        checked: P,
                                        onChange: Y
                                    }),
                                    label: `${b("transfer.funds.account.between")}`
                                })
                            }), (0, y.jsx)(A.Op, Object.assign({}, k, {
                                children: (0, y.jsx)(F, {
                                    balances: G,
                                    currency: n,
                                    currencyStatic: t,
                                    isDigitalCoin: i,
                                    isBetweenSubaccounts: P,
                                    transferMetaData: s,
                                    onSuccessRequest: K,
                                    getTransferHistory: p
                                })
                            }))]
                        })]
                    })
                })
            }
            var K = s(39748),
                P = s(53e3),
                W = s(11030);

            function q() {
                var n;
                const t = (0, a.jL)(),
                    [s, r] = (0, d.useState)([]),
                    u = (0, a.GV)(i.Wr),
                    c = (0, a.GV)(b.j$),
                    f = (0, a.GV)(l.T0),
                    m = (0, d.useCallback)((() => {
                        var n;
                        v.p.getTransferHistory(null != (n = null == f ? void 0 : f.uuid) ? n : "").then((n => {
                            const t = (null == n ? void 0 : n.data[0]) && Object.values(null == n ? void 0 : n.data[0]);
                            r(null != t ? t : [])
                        }))
                    }), [null == f ? void 0 : f.uuid]),
                    p = (0, d.useCallback)((async () => {
                        var n;
                        await Promise.all([t((0, i.B7)(null != (n = null == f ? void 0 : f.uuid) ? n : "")), m()])
                    }), [t, m, null == f ? void 0 : f.uuid]),
                    {
                        selectedCurrency: g,
                        setSelectedCurrency: A,
                        loadingStatus: h,
                        isVerificationMessageRequired: S,
                        isDigitalCoin: C,
                        isCcySelectionAvailable: E
                    } = function({
                        currencyStatic: n,
                        transactions: t,
                        requestsToLoad: s
                    }) {
                        const {
                            search: r
                        } = (0, K.zy)(), u = (0, K.Zp)(), c = (0, a.GV)(i.Ur), f = (0, a.GV)(l.$u), m = (0, a.GV)(l.T0), y = (null == f ? void 0 : f.verificationState) === o.YC.DORMANT, [p, g] = (0, d.useState)(null), b = (0, W.N)(s), v = (0, d.useRef)(void 0);
                        (0, d.useEffect)((() => {
                            const n = null == m ? void 0 : m.uuid;
                            void 0 !== v.current && v.current !== n && g(null), v.current = n
                        }), [null == m ? void 0 : m.uuid]), (0, d.useEffect)((() => {
                            if (r && null != n && n.currencies) {
                                const t = new URLSearchParams(r).get("ccy");
                                Object.entries(n.currencies).filter((([, n]) => n.engineSettings.displayEnabled)).map((([n]) => n)).find((n => n === t)) ? g(t) : u(P.GJ[P.pS.FUNDS].path)
                            }
                        }), [n, u, r]);
                        const A = (0, d.useMemo)((() => {
                                var t;
                                return !!p && (null == n || null == (t = n.currencies) || null == (t = t[p]) ? void 0 : t.type) === x.ay.CRYPTO
                            }), [n, p]),
                            h = (0, d.useMemo)((() => !(null != c && c.isVerified) && !y && p && !A || !(null != c && c.isVerified) && !y && (null == c ? void 0 : c.enforceKYC) && p && A || (null == c ? void 0 : c.jurisdiction) && p && !(null != c && c.isVerified) && !y && !(null != c && c.enforceKYC) && !(null != c && c.allowUnverifiedUsers) && A || !(null != c && c.isVerified) && !p && !(null != t && t.length)), [c, A, t, p, y]);
                        return {
                            selectedCurrency: p,
                            setSelectedCurrency: g,
                            loadingStatus: b,
                            isVerificationMessageRequired: h,
                            isDigitalCoin: A,
                            isCcySelectionAvailable: null == c ? void 0 : c.isVerified
                        }
                    }({
                        currencyStatic: c,
                        transactions: s,
                        requestsToLoad: p
                    }),
                    T = (0, d.useMemo)((() => null == u ? void 0 : u.accounts.map((n => n.ccy))), [null == u ? void 0 : u.accounts]),
                    I = (0, d.useMemo)((() => {
                        var n;
                        return null != f && null != (n = f.ownerProfile) && n.isCustodyOnly ? [] : null == T ? void 0 : T.filter((n => (null == c ? void 0 : c.currencies[n].type) === x.ay.FIAT)).map((n => {
                            const t = null == c ? void 0 : c.currencies[n];
                            return {
                                currencyName: n,
                                currencyImg: t && o.zH.getCcyIconUrl(n, t)
                            }
                        }))
                    }), [T, null == c ? void 0 : c.currencies, null == f || null == (n = f.ownerProfile) ? void 0 : n.isCustodyOnly]),
                    j = (0, d.useMemo)((() => null == T ? void 0 : T.filter((n => (null == c ? void 0 : c.currencies[n].type) === x.ay.CRYPTO)).map((n => {
                        const t = n === x.$X.USDT_ERC20 ? x.$X.USDT : n,
                            s = null == c ? void 0 : c.currencies[t];
                        return {
                            currencyName: t,
                            currencyImg: s && o.zH.getCcyIconUrl(t, s)
                        }
                    }))), [T, null == c ? void 0 : c.currencies]),
                    L = (0, d.useMemo)((() => g && (0, y.jsx)($, {
                        currency: g,
                        currencyStatic: c,
                        isDigitalCoin: C,
                        transferMetaData: u,
                        setSelectedCurrency: A,
                        getTransferHistory: m
                    })), [c, m, C, g, A, u]);
                return {
                    fiatList: I,
                    coinList: j,
                    setSelectedCurrency: A,
                    selectedCurrency: g,
                    loadingStatus: h,
                    isVerificationMessageRequired: S,
                    isDigitalCoin: C,
                    transactions: s,
                    isCcySelectionAvailable: E,
                    universalSteps: L
                }
            }
            var Y = s(41845),
                J = s(66299),
                Z = s(79862),
                Q = s(17411);

            function ee({
                amount: n,
                ccy: t,
                currencyStatic: s,
                fromType: r,
                lastUpdated: a,
                processedDateTime: i,
                state: l,
                status: u,
                toType: f,
                actionType: m,
                fromAccountGroupName: p,
                toAccountGroupName: b
            }) {
                var v, A, C, E;
                const {
                    t: T
                } = (0, h.Bd)(), j = (0, S.A)(), L = (0, d.useMemo)((() => r && f), [r, f]), R = l === g.hY.REVERSED || "status.account.REVERSED" === u;
                return (0, y.jsxs)(Z.Ay, {
                    sx: Object.assign({
                        padding: "10px 15px"
                    }, j.mixins.FundsActions),
                    container: !0,
                    children: [(0, y.jsxs)(Z.Ay, {
                        item: !0,
                        container: !0,
                        justifyContent: "space-between",
                        flexDirection: "row",
                        children: [(0, y.jsx)(Z.Ay, {
                            item: !0,
                            sm: 4,
                            container: !0,
                            children: (0, y.jsx)(I.A, {
                                "data-test-id": `funds-${m}-recent-transactions-record-date`,
                                variant: w.dL.BODY_14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(null != (v = null != i ? i : a) ? v : "")
                                }
                            })
                        }), (0, y.jsxs)(Z.Ay, {
                            item: !0,
                            sm: 8,
                            container: !0,
                            justifyContent: "flex-end",
                            sx: {
                                color: R ? "atomicBase.error.main" : "common.brightGreen"
                            },
                            children: [(0, y.jsx)(I.A, {
                                "data-test-id": `funds-${m}-recent-transactions-record-amount`,
                                variant: w.dL.BODY_14_BOLD,
                                sx: {
                                    marginRight: "10px"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(o.DW.convertToFormattedNumber(Number(n), null != (A = null == s || null == (C = s.currencies) || null == (C = C[t]) ? void 0 : C.decimals) ? A : (null == s || null == (E = s.currencies) || null == (E = E[t]) ? void 0 : E.type) === x.ay.CRYPTO ? 8 : 2))
                                }
                            }), (0, y.jsx)(I.A, {
                                variant: w.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(t)
                                }
                            })]
                        })]
                    }), (0, y.jsxs)(Z.Ay, {
                        item: !0,
                        container: !0,
                        sm: 12,
                        justifyContent: "" + (L ? "space-between" : "flex-end"),
                        children: [(0, y.jsxs)(Z.Ay, {
                            item: !0,
                            sm: 2,
                            sx: {
                                textAlign: L ? "start" : "end",
                                fontWeight: "700"
                            },
                            children: [u && (0, y.jsx)(I.A, {
                                "data-test-id": `funds-${m}-recent-transactions-record-status`,
                                variant: w.dL.BODY_14_BOLD,
                                sx: {
                                    color: R ? "atomicBase.error.main" : null
                                },
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(T(u))
                                }
                            }), l && (0, y.jsx)(I.A, {
                                variant: w.dL.H14_BOLD,
                                sx: {
                                    color: R ? "atomicBase.error.main" : null
                                },
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(T(`status.account.${l}`))
                                }
                            })]
                        }), L && (0, y.jsxs)(Z.Ay, {
                            sm: 9,
                            item: !0,
                            container: !0,
                            justifyContent: "flex-end",
                            alignItems: "center",
                            children: [(0, y.jsx)(I.A, {
                                variant: w.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(T(`transfer.funds.${null==r?void 0:r.toLowerCase()}.label`) + (p ? `(${T(p)})` : ""))
                                }
                            }), (0, y.jsx)(I.A, {
                                sx: {
                                    height: 20,
                                    mx: .5
                                },
                                children: (0, y.jsx)(Q.A, {
                                    fontSize: "small",
                                    sx: {
                                        color: R ? "atomicBase.error.main" : "common.brightGreen"
                                    }
                                })
                            }), (0, y.jsx)(I.A, {
                                variant: w.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(T(`transfer.funds.${null==f?void 0:f.toLowerCase()}.label`) + (b ? `(${T(b)})` : ""))
                                }
                            })]
                        })]
                    })]
                })
            }
            const ne = {
                    [g.v2.DEPOSIT]: "deposit.recent.deposit",
                    [g.v2.WITHDRAWAL]: "withdrawal.recent.withdrawal",
                    [g.v2.TRANSFER]: "transfer.funds.label"
                },
                te = {
                    [g.v2.DEPOSIT]: "deposit.no.deposit",
                    [g.v2.WITHDRAWAL]: "withdrawal.no.withdrawal",
                    [g.v2.TRANSFER]: "transfer.funds.pre.fund"
                },
                se = 6;

            function re({
                actionType: n,
                currencyStatic: t,
                items: s
            }) {
                const r = (0, S.A)(),
                    {
                        t: a
                    } = (0, h.Bd)(),
                    i = (0, C.A)(r.breakpoints.down("md")),
                    l = s && s.length > se ? s.slice(0, se) : s;
                return (0, y.jsx)(Z.Ay, {
                    "data-test-id": `funds-${n}-recent-transactions`,
                    container: !0,
                    sx: {
                        display: i ? "none" : "flex",
                        flexDirection: "column",
                        pl: 2.5
                    },
                    children: null != l && l.length ? (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(Z.Ay, {
                            item: !0,
                            sx: {
                                marginBottom: "10px"
                            },
                            children: (0, y.jsx)(I.A, {
                                "data-test-id": `funds-${n}-recent-transactions-title`,
                                variant: w.dL.H20_BOLD_UP,
                                sx: r.mixins.MainFont,
                                dangerouslySetInnerHTML: {
                                    __html: c.NN.sanitizeHtml(a(`${ne[n]}`))
                                }
                            })
                        }), (0, y.jsx)(Z.Ay, {
                            "data-test-id": `funds-${n}-recent-transactions-records`,
                            item: !0,
                            container: !0,
                            children: l.map(((s, r) => (0, y.jsx)(ee, Object.assign({}, s, {
                                currencyStatic: t,
                                actionType: n
                            }), r)))
                        })]
                    }) : (0, y.jsx)(T.A, {
                        sx: {
                            alignItems: "center",
                            border: "1px solid",
                            borderColor: "grey.400",
                            display: "flex",
                            height: 400,
                            justifyContent: "center"
                        },
                        children: (0, y.jsx)(I.A, {
                            "data-test-id": "funds-payment-out-placeholder",
                            variant: w.dL.H18_BOLD,
                            sx: {
                                color: "grey.600"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(a(te[n]))
                            }
                        })
                    })
                })
            }
            var ae = s(49237),
                ie = s(84313),
                le = s(41900),
                ue = s.n(le);

            function oe({
                onClose: n,
                onScan: t
            }) {
                const {
                    t: s
                } = (0, h.Bd)(), {
                    isCameraGranted: r,
                    onLoadedMetaData: a,
                    videoRef: i
                } = function({
                    onClose: n,
                    onScan: t
                }) {
                    const [s, r] = (0, d.useState)(!1), a = (0, d.useRef)(document.createElement("canvas")), i = (0, d.useRef)(), l = (0, d.useRef)(null), u = (0, d.useCallback)((async () => {
                        try {
                            i.current = await navigator.mediaDevices.getUserMedia({
                                video: {
                                    facingMode: "environment"
                                }
                            }), l.current && (l.current.srcObject = i.current), r(!0)
                        } catch (n) {
                            console.error(n)
                        }
                    }), []), o = (0, d.useCallback)((async () => {
                        try {
                            var n;
                            null == (n = i.current) || n.getTracks().forEach((n => {
                                n.stop()
                            })), r(!1)
                        } catch (t) {
                            console.error(t)
                        }
                    }), []);
                    (0, d.useEffect)((() => (u(), () => {
                        o()
                    })), [u, o]), (0, d.useEffect)((() => {
                        let r;
                        return s && (r = setInterval((() => {
                            var s, r;
                            const i = l.current,
                                u = a.current,
                                o = u.getContext("2d");
                            u.height = null != (s = null == i ? void 0 : i.videoHeight) ? s : 100, u.width = null != (r = null == i ? void 0 : i.videoWidth) ? r : 100, i && (null == o || o.drawImage(i, 0, 0, u.width, u.height));
                            const d = null == o ? void 0 : o.getImageData(0, 0, u.width, u.height),
                                c = null != d && d.data ? ue()(null == d ? void 0 : d.data, null == d ? void 0 : d.width, null == d ? void 0 : d.height, {
                                    inversionAttempts: "dontInvert"
                                }) : null;
                            c && (t(c.data), n())
                        }), 1e3)), () => {
                            clearInterval(r)
                        }
                    }), [s, n, t]);
                    const c = (0, d.useCallback)((n => {
                        n.target.play()
                    }), []);
                    return {
                        isCameraGranted: s,
                        onLoadedMetaData: c,
                        videoRef: l
                    }
                }({
                    onClose: n,
                    onScan: t
                });
                return (0, y.jsxs)(T.A, {
                    "data-test-id": "funds-qr-scanner",
                    sx: {
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        padding: 5,
                        position: "relative"
                    },
                    children: [(0, y.jsx)(ae.A, {
                        "data-test-id": "dialogue-close",
                        onClick: n,
                        sx: {
                            position: "absolute",
                            top: 5,
                            right: 5
                        },
                        children: (0, y.jsx)(ie.A, {})
                    }), (0, y.jsx)(I.A, {
                        "data-test-id": "funds-qr-scanner-title",
                        sx: {
                            marginBottom: 1
                        },
                        variant: w.dL.CAPTION_23_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: c.NN.sanitizeHtml(s("qrscanner.scanqr"))
                        }
                    }), (0, y.jsx)("video", {
                        "data-test-id": "funds-qr-scanner-video",
                        onLoadedMetadata: a,
                        ref: i,
                        style: {
                            maxWidth: "500px",
                            display: r ? "block" : "none"
                        }
                    }), (0, y.jsx)(I.A, {
                        "data-test-id": "funds-qr-scanner-help",
                        sx: {
                            marginTop: 1
                        },
                        variant: w.dL.H14,
                        dangerouslySetInnerHTML: {
                            __html: c.NN.sanitizeHtml(s("qrscanner.help"))
                        }
                    })]
                })
            }

            function de({
                firstHeader: n,
                firstList: t,
                secondHeader: s,
                secondList: r,
                selectCurrency: a,
                selectedCurrency: i,
                listsFiatDisplayed: l = !0,
                listsCryptoDisplayed: u = !0
            }) {
                const {
                    t: o
                } = (0, h.Bd)(), f = (0, S.A)(), m = (0, C.A)(f.breakpoints.down("md")), {
                    selectedCurrencyElement: p
                } = function() {
                    const n = (0, d.useRef)(null);
                    return (0, d.useEffect)((() => {
                        var t;
                        null == n || null == (t = n.current) || t.scrollIntoView()
                    }), []), {
                        selectedCurrencyElement: n
                    }
                }();
                return (0, y.jsxs)(T.A, {
                    "data-test-id": "funds-currencies-list",
                    sx: Object.assign({}, f.mixins.fundsCurrencyListContainer, {
                        position: "relative",
                        display: `${m?i&&"none":"block"}`,
                        width: `${m?!i&&1:.3}`,
                        height: m ? "inherit" : 400
                    }),
                    children: [(0, y.jsx)(T.A, {
                        sx: f.mixins.fundsCurrencyListItem,
                        dangerouslySetInnerHTML: {
                            __html: c.NN.sanitizeHtml(o(`ccy.label.${n}`))
                        }
                    }), l && t && t.map((n => (0, y.jsxs)(T.A, {
                        ref: n.currencyName === i ? p : null,
                        sx: Object.assign({}, f.mixins.fundsCurrencyListItem, {
                            backgroundColor: `${n.currencyName===i?f.palette.background.selectedCurrency:f.palette.background.currencyItem}`
                        }),
                        onClick: () => a(n.currencyName),
                        children: [(0, y.jsx)(j.A, {
                            component: "img",
                            sx: {
                                width: 30,
                                maxHeight: 30,
                                mr: 2
                            },
                            image: n.currencyImg
                        }), (0, y.jsx)(I.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(o(`ccy.label.${n.currencyName}`))
                            }
                        })]
                    }, n.currencyName))), (0, y.jsx)(T.A, {
                        sx: f.mixins.fundsCurrencyListItem,
                        dangerouslySetInnerHTML: {
                            __html: c.NN.sanitizeHtml(o(`ccy.label.${s}`))
                        }
                    }), u && r && r.map((n => (0, y.jsxs)(T.A, {
                        ref: n.currencyName === i ? p : null,
                        sx: Object.assign({}, f.mixins.fundsCurrencyListItem, {
                            backgroundColor: `${n.currencyName===i?f.palette.background.selectedCurrency:f.palette.background.currencyItem}`
                        }),
                        onClick: () => a(n.currencyName),
                        children: [(0, y.jsx)(j.A, {
                            component: "img",
                            sx: {
                                width: 30,
                                maxHeight: 30,
                                mr: 2
                            },
                            image: n.currencyImg
                        }), (0, y.jsx)(I.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: c.NN.sanitizeHtml(o(`ccy.label.${n.currencyName}`))
                            }
                        })]
                    }, n.currencyName)))]
                })
            }
            var ce = s(9316),
                fe = s.n(ce);

            function me({
                i18nKey: n
            }) {
                const t = (0, S.A)(),
                    {
                        t: s
                    } = (0, h.Bd)();
                return (0, y.jsx)(T.A, {
                    "data-test-id": "funds-verification-message",
                    sx: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: 400,
                        ml: 2.5,
                        px: 9,
                        border: "1px solid",
                        borderColor: "grey.400"
                    },
                    children: (0, y.jsx)(I.A, {
                        variant: w.dL.H18_BOLD,
                        sx: t.mixins.backgroundMessage,
                        dangerouslySetInnerHTML: {
                            __html: fe()(c.NN.sanitizeHtml(s(n)))
                        }
                    })
                })
            }

            function ye({
                fiatList: n,
                coinList: t,
                fundsActionType: s,
                transactions: i,
                cryptoSteps: o,
                fiatSteps: c,
                isVerificationMessageRequired: f,
                verificationRequiredI18nKey: p,
                selectedCurrency: x,
                setSelectedCurrency: v,
                loadingStatus: A,
                isCcyCryptoSelectionAvailable: h,
                isCcyFiatSelectionAvailable: E,
                isCcyListHidden: I = !1,
                isDigitalCoin: j,
                withScanner: L = !1
            }) {
                const R = (0, S.A)(),
                    D = (0, C.A)(R.breakpoints.down("md")),
                    N = (0, a.GV)(b.j$),
                    w = (0, a.GV)(l.$u),
                    H = (0, a.GV)(_.wc),
                    M = (null == w ? void 0 : w.betaFeatures) && (null == w ? void 0 : w.betaFeatureList.includes("TRP_UI_DEPOSIT")),
                    {
                        setScannedData: O,
                        toggleScanner: z,
                        showScanner: B
                    } = (0, u.JS)(m),
                    V = (0, d.useMemo)((() => f ? (0, y.jsx)(me, {
                        i18nKey: p
                    }) : x ? j ? o : c : (M || H) && s === g.v2.DEPOSIT ? (0, y.jsx)(J.A, {
                        componentName: "Deposits",
                        id: "deposits-id",
                        assetPath: "/travelrule"
                    }, "deposits-id") : (0, y.jsx)(re, {
                        actionType: s,
                        currencyStatic: N,
                        items: i
                    })), [f, p, x, j, o, c, s, N, i, H, M]);
                return (0, y.jsx)(Y.A, {
                    "data-test-id": `funds-tab-${s}`,
                    sx: {
                        marginTop: 4,
                        borderRadius: 0
                    },
                    children: (0, y.jsxs)(r.qH, {
                        loadingStatus: A,
                        children: [L && B && O && z && (0, y.jsx)(oe, {
                            onClose: z,
                            onScan: O
                        }), (0, y.jsxs)(T.A, {
                            sx: Object.assign({
                                display: B ? "none" : "flex",
                                minHeight: 450,
                                padding: D ? "10px 0" : "20px",
                                justifyContent: I ? "center" : "space-between"
                            }, R.mixins.fundsPaymentContainer),
                            children: [!I && (0, y.jsx)(de, {
                                firstHeader: "fiatgroup",
                                firstList: n,
                                secondHeader: "cryptogroup",
                                secondList: t,
                                selectCurrency: v,
                                selectedCurrency: x,
                                listsFiatDisplayed: E,
                                listsCryptoDisplayed: h
                            }), (0, y.jsx)(T.A, {
                                sx: {
                                    padding: D ? "8px 0" : "0 0 0 20px",
                                    width: `${D?x&&1:.7}`
                                },
                                children: V
                            })]
                        })]
                    })
                })
            }

            function pe() {
                var n, t;
                const s = q();
                return (0, y.jsx)(ye, {
                    fiatList: null != (n = s.fiatList) ? n : [],
                    coinList: null != (t = s.coinList) ? t : [],
                    header: "transfer.funds.label",
                    fundsActionType: g.v2.TRANSFER,
                    transactions: s.transactions,
                    cryptoSteps: s.universalSteps,
                    fiatSteps: s.universalSteps,
                    isVerificationMessageRequired: s.isVerificationMessageRequired,
                    verificationRequiredI18nKey: "kyc.warning.transfer.text",
                    selectedCurrency: s.selectedCurrency,
                    setSelectedCurrency: s.setSelectedCurrency,
                    loadingStatus: s.loadingStatus,
                    isCcyFiatSelectionAvailable: !!s.isCcySelectionAvailable,
                    isCcyCryptoSelectionAvailable: !!s.isCcySelectionAvailable,
                    isDigitalCoin: s.isDigitalCoin,
                    hideActionModalHint: !0
                })
            }

            function ge() {
                const n = (0, a.GV)(l.$u),
                    t = (0, a.GV)(i.P5),
                    s = (0, a.GV)(i.Ry),
                    m = (0, a.GV)(l.T0),
                    {
                        loadingStatus: g,
                        themeConfig: x
                    } = function(n, t, s, r) {
                        const l = (0, a.jL)(),
                            [m, y] = (0, d.useState)(!0),
                            {
                                getMarginTradeInfo: p
                            } = (0, u.KU)(),
                            {
                                parsedConfig: g
                            } = (0, u.Qp)();
                        (0, d.useEffect)((() => () => {
                            l((0, i.M9)(!1))
                        }), [l]);
                        const x = (0, d.useCallback)((async s => {
                            var a, u, d;
                            const f = null != (a = null == r ? void 0 : r.ownerProfile) ? a : n,
                                m = !o.el.isBrokerageEnabled(s, f) && ((null == n ? void 0 : n.tradeRestricted) || (null == r ? void 0 : r.tradeRestricted)),
                                y = c.N1.isUserVerified(f),
                                g = {
                                    allowUnverifiedUsers: null == s ? void 0 : s.features.funds.deposit.coins.allowUnverifiedUsers,
                                    enforceKYC: null == s ? void 0 : s.site.enforceKYC,
                                    jurisdiction: (null == t ? void 0 : t.jurisdiction) || !1,
                                    isTransferFundsEnabled: ((null == (u = s.features) || null == (u = u.trade) ? void 0 : u.enabled) || o.el.isBrokerageEnabled(s, f)) && !m && !(null != n && n.transferFundRestricted) && !(null != r && r.transferFundRestricted),
                                    isDepositEnabled: !(null != f && f.depositRestricted || null != n && n.depositRestricted || null != r && r.depositRestricted),
                                    isDepositFiatEnabled: !(null != f && f.depositFiatRestricted || null != n && n.depositFiatRestricted || null != r && r.depositFiatRestricted),
                                    isDepositCryptoEnabled: !(null != f && f.depositCryptoRestricted || null != n && n.depositCryptoRestricted || null != r && r.depositCryptoRestricted),
                                    isWithdrawalFiatEnabled: !(null != f && f.withdrawalFiatRestricted || null != n && n.withdrawalFiatRestricted || null != r && r.withdrawalFiatRestricted),
                                    isVerified: y,
                                    isWithdrawalEnabled: !(null != f && f.withdrawalRestricted || null != n && n.withdrawalRestricted || null != r && r.withdrawalRestricted),
                                    isWithdrawalCryptoEnabled: !(null != f && f.withdrawalCryptoRestricted || null != n && n.withdrawalCryptoRestricted || null != r && r.withdrawalCryptoRestricted),
                                    isWithdrawalUtilizedDisplayed: !(null == s || !s.features.funds.withdrawal.balance.utilized.enabled),
                                    payoutAddBankDisable: !!s.site.payoutAddBankDisable,
                                    isAmfEnabled: null == s || null == (d = s.features) || null == (d = d.accountMaintenanceFee) ? void 0 : d.enabled
                                };
                            await Promise.all([p(), l((0, i.RZ)(g))])
                        }), [t, l, p, r, n]);
                        (0, d.useEffect)((() => {
                            if (s) {
                                const n = (0, i.rZ)(s);
                                y(!(s && (Array.isArray(n) ? f.HR.subaccountHasAnyOfPermissions(r, n) : f.HR.subaccountHasPermission(r, n))))
                            } else y(!0)
                        }), [s, r, x]);
                        const {
                            loadingStatus: b,
                            themeConfig: v
                        } = (0, u.bP)({
                            loadComponentConfig: x,
                            parsedConfig: g
                        });
                        return {
                            loadingStatus: b,
                            themeConfig: v,
                            isWidgetsMenuDisplayed: m
                        }
                    }(n, t, s, m);
                return (0, y.jsx)(r.mf, {
                    loadingStatus: g,
                    maxWidth: "xl",
                    sx: Object.assign({}, x.mixins.responsiveWidth, {
                        "&.MuiContainer-root": {
                            px: .5,
                            [x.breakpoints.down("md")]: {
                                p: 0
                            }
                        }
                    }),
                    theme: x,
                    children: (0, y.jsx)(p, {
                        children: (0, y.jsx)(pe, {})
                    })
                })
            }
        },
        11030: (n, t, s) => {
            s.d(t, {
                N: () => i,
                A: () => o
            });
            var r = s(7552),
                a = s(53731);

            function i(n, t) {
                const [s, i] = (0, r.useState)(a.BS.IDLE);
                return (0, r.useEffect)((() => {
                    i(a.BS.PENDING), n().then((() => {
                        i(a.BS.FULFILLED)
                    })).catch((n => {
                        console.error(n), i(a.BS.REJECTED)
                    }))
                }), [n, t]), s
            }
            var l = s(70632),
                u = s.n(l);

            function o({
                request: n,
                requestParams: t,
                onCacheUpdate: s,
                interval: a,
                isNotificationPollingDisabled: i = !1
            }) {
                const [l, o] = (0, r.useState)(null);
                (0, r.useEffect)((() => {
                    const r = setInterval((async () => {
                        const r = await n(t);
                        l ? u()(l, r) || (o(r), s(r)) : o(r)
                    }), a);
                    return i && clearInterval(r), () => clearInterval(r)
                }), [n, t, s, a, l, i])
            }
        }
    }
]);
//# sourceMappingURL=transfer.9ceb1be3d160fe51.js.map