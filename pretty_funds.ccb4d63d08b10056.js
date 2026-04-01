try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "33a51035-4f63-4342-b2a6-d5515bee4732", t._sentryDebugIdIdentifier = "sentry-dbid-33a51035-4f63-4342-b2a6-d5515bee4732")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [77], {
        9170: (t, n, a) => {
            a.r(n), a.d(n, {
                default: () => Qt
            });
            var i = a(76338),
                s = a(45215),
                l = a(83219),
                r = a(15909),
                o = a(65505),
                d = a(93099),
                u = a(95637),
                c = a(99024),
                m = a(77875),
                x = a(99471),
                f = a(6212),
                y = a(48231),
                p = a(81839),
                g = a(26201),
                h = a(88440),
                b = a(7356),
                A = a(69500);

            function v() {
                const {
                    t
                } = (0, c.Bd)(), n = (0, y.A)();
                return (0, A.jsxs)(p.A, {
                    "data-test-id": "funds-quick-tips",
                    sx: {
                        marginBottom: "20px"
                    },
                    children: [(0, A.jsxs)(g.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center"
                        },
                        expandIcon: (0, A.jsx)(f.A, {
                            "data-test-id": "funds-quick-tips-expand",
                            sx: {
                                color: "text.primary"
                            }
                        }),
                        children: [(0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: "30px",
                                height: "30px",
                                marginRight: "10px",
                                objectFit: "contain"
                            },
                            image: "/images/funds/quicktips.svg"
                        }), (0, A.jsx)(d.A, {
                            "data-test-id": "funds-quick-tips-title",
                            variant: u.dL.H26,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(t("heading.tips.label"))
                            }
                        })]
                    }), (0, A.jsx)(b.A, {
                        children: (0, A.jsx)(d.A, {
                            sx: Object.assign({}, n.mixins.textWithLinks, {
                                "& p": {
                                    marginTop: 0
                                }
                            }),
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(t("help.funds.general.text"))
                            }
                        })
                    })]
                })
            }
            var S = a(13475),
                j = a(41845),
                C = a(6458),
                T = a(24387),
                N = a(83611),
                _ = a(7552),
                L = a(39748);

            function H({
                name: t,
                description: n,
                backgroundImageUrl: a,
                fundsAction: i,
                sx: r,
                dataTestId: o
            }) {
                const {
                    t: x
                } = (0, c.Bd)(), f = (0, s.jL)(), p = (0, y.A)();
                return (0, A.jsx)(j.A, {
                    "data-test-id": o,
                    sx: Object.assign({
                        border: `solid 1px ${p.palette.common.contrastLines}`,
                        display: "flex",
                        margin: "8px",
                        width: "100%",
                        height: "300px",
                        cursor: "pointer"
                    }, r),
                    children: (0, A.jsxs)(C.A, {
                        sx: {
                            position: "relative",
                            padding: "24px 16px",
                            transition: "0.2s",
                            "&:hover": {
                                opacity: .7
                            },
                            "&:hover .funds-widget_background-icon": {
                                backgroundColor: "common.contrastSvgHighlighted",
                                opacity: .5
                            }
                        },
                        onClick: () => {
                            f((0, l.M9)(i))
                        },
                        children: [(0, A.jsx)(d.A, {
                            "data-test-id": "funds-widget-title",
                            variant: u.dL.H26,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x(t))
                            }
                        }), (0, A.jsx)(T.A, {
                            sx: {
                                background: "common.contrastLines",
                                margin: "20px 35px"
                            }
                        }), (0, A.jsx)(d.A, {
                            component: "div",
                            variant: u.dL.H14,
                            "data-test-id": "funds-widget-body",
                            sx: {
                                height: "150px"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x(n))
                            }
                        }), (0, A.jsx)(N.A, {
                            className: "funds-widget_background-icon",
                            sx: {
                                position: "absolute",
                                right: {
                                    lg: p.spacing(-2),
                                    xs: p.spacing(-12)
                                },
                                top: "10%",
                                width: "188px",
                                height: "200px",
                                backgroundColor: "common.contrastSvg",
                                opacity: .1,
                                transition: "0.24s",
                                maskImage: `url(${a})`,
                                maskSize: "cover"
                            }
                        })]
                    })
                })
            }
            var I = a(54240),
                w = a(53731),
                M = a(79433);

            function D(t) {
                const n = (0, s.GV)(r.T0);
                return {
                    fundsWidgets: (0, _.useMemo)((() => [{
                        isEnabled: !(null == t || !t.isDepositEnabled) && M.HR.subaccountHasPermission(n, w.zj.DEPOSIT),
                        name: "nav.label.deposit",
                        description: "deposit.tab.information",
                        backgroundImageUrl: "images/funds/deposit.svg",
                        fundsAction: I.v2.DEPOSIT,
                        dataTestId: "funds-payment-in"
                    }, {
                        isEnabled: !(null == t || !t.isWithdrawalEnabled) && M.HR.subaccountHasPermission(n, w.zj.INITIATE_WITHDRAWAL),
                        name: "nav.label.withdraw",
                        description: "withdrawal.tab.information",
                        backgroundImageUrl: "images/funds/withdrawal.svg",
                        fundsAction: I.v2.WITHDRAWAL,
                        dataTestId: "funds-payment-out"
                    }, {
                        isEnabled: !(null == t || !t.isTransferFundsEnabled) && M.HR.subaccountHasAnyOfPermissions(n, [w.zj.CROSS_ACCOUNT_TRANSFER, w.zj.INTERNAL_TRANSFER]),
                        name: "transfer.funds.label",
                        description: "transfer.funds.description",
                        backgroundImageUrl: "images/activity/FILL.svg",
                        fundsAction: I.v2.TRANSFER,
                        dataTestId: "funds-transfer-funds",
                        sx: {
                            "& .funds-widget_background-icon": {
                                transform: "rotate(90deg)"
                            }
                        }
                    }].filter((t => t.isEnabled))), [null == t ? void 0 : t.isDepositEnabled, null == t ? void 0 : t.isTransferFundsEnabled, null == t ? void 0 : t.isWithdrawalEnabled, n])
                }
            }

            function E({
                restricted: t
            }) {
                const {
                    t: n
                } = (0, c.Bd)(), a = (0, y.A)(), i = (0, s.GV)(l.Ur), {
                    fundsWidgets: r
                } = D(i), o = (0, S.A)(a.breakpoints.down("md")), x = n(t ? "help.funds.permission.label" : "deposit.select.title"), f = (0, s.jL)();
                return (0, _.useEffect)((() => {
                        const t = new URLSearchParams(window.location.search).get("fundaction");
                        if (t) {
                            const n = r.find((n => n.fundsAction.toLowerCase() === t));
                            n && f((0, l.M9)(n.fundsAction))
                        }
                    }), [f, r]),
                    function() {
                        const t = (0, s.jL)(),
                            n = (0, L.zy)();
                        (0, _.useEffect)((() => {
                            var a;
                            const i = null == (a = n.state) ? void 0 : a.fundaction;
                            i && t((0, l.M9)(i))
                        }), [t, n])
                    }(), (0, A.jsx)(j.A, {
                        children: (0, A.jsxs)(C.A, {
                            sx: {
                                p: 2
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H26,
                                sx: {
                                    ml: 6
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(x)
                                }
                            }), (0, A.jsx)(T.A, {
                                sx: {
                                    background: "common.contrastLines",
                                    m: a.spacing(2.5, 14)
                                }
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: o ? "column" : "row"
                                },
                                children: [t && (0, A.jsx)(d.A, {
                                    variant: u.dL.BODY_14_MEDIUM,
                                    sx: {
                                        ml: 6
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(n("help.funds.permission.text"))
                                    }
                                }), r.map((t => (0, A.jsx)(H, {
                                    name: t.name,
                                    description: t.description,
                                    backgroundImageUrl: t.backgroundImageUrl,
                                    fundsAction: t.fundsAction,
                                    sx: t.sx,
                                    dataTestId: t.dataTestId
                                }, t.fundsAction)))]
                            })]
                        })
                    })
            }
            var O = a(99859),
                k = a(78538);

            function B() {
                const t = (0, s.jL)();
                return {
                    handleChange: (0, _.useCallback)(((n, a) => {
                        t((0, l.M9)(a))
                    }), [t])
                }
            }

            function R() {
                const {
                    t
                } = (0, c.Bd)(), n = (0, y.A)(), a = (0, S.A)(n.breakpoints.down("md")), r = (0, s.GV)(l.Ry), o = (0, s.GV)(l.Ur), {
                    handleChange: x
                } = B(), {
                    fundsWidgets: f
                } = D(o);
                return function() {
                    const {
                        handleChange: t
                    } = B(), n = (0, L.zy)();
                    (0, _.useEffect)((function() {
                        var a;
                        const i = null == (a = n.state) ? void 0 : a.fundaction;
                        i && t(void 0, i)
                    }), [t, n])
                }(), (0, A.jsx)(N.A, {
                    sx: {
                        width: "100%",
                        bgcolor: n.palette.background.paper
                    },
                    children: (0, A.jsx)(O.A, {
                        "data-test-id": "funds-menu-bar",
                        value: r,
                        onChange: x,
                        centered: !0,
                        variant: "fullWidth",
                        sx: {
                            "& .MuiTabs-indicator": {
                                height: 3,
                                backgroundColor: "common.contrastSvgHighlighted"
                            }
                        },
                        children: f.map((n => (0, A.jsx)(k.A, {
                            "data-test-id": `funds-menu-bar-${t(n.name).replace(/\s+/g,"-").toLowerCase()}`,
                            sx: Object.assign({
                                color: "grey.400",
                                py: a ? 1.5 : 3.5,
                                "&.Mui-selected": {
                                    color: "common.contrastSvgHighlighted"
                                }
                            }, n.sx),
                            label: (0, A.jsxs)(A.Fragment, {
                                children: [(0, A.jsx)(i.GE, {
                                    className: "funds-widget_background-icon",
                                    srcImage: n.backgroundImageUrl,
                                    width: a ? 35 : 48,
                                    height: a ? 35 : 48
                                }), (0, A.jsx)(d.A, {
                                    sx: {
                                        textTransform: "none",
                                        fontWeight: 700
                                    },
                                    variant: u.dL.BODY_18_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(t(n.name))
                                    }
                                })]
                            }),
                            value: n.fundsAction
                        }, n.fundsAction)))
                    })
                })
            }
            var z = a(50585),
                F = a(89598),
                P = a(10435),
                V = a(72281),
                U = a(57973),
                G = a(66299),
                $ = a(45879),
                W = a(60858);
            var K = a(49678),
                X = a(84478);

            function q({
                ccyIcon: t,
                coinAddress: n,
                coinAddressTag: a,
                createNewAddress: i,
                digitalCurrencyType: s,
                errorCodeKey: l,
                currency: r,
                setCcyIcon: o
            }) {
                const {
                    t: x
                } = (0, c.Bd)(), f = (0, y.A)();
                return (0, A.jsxs)(N.A, {
                    "data-test-id": "funds-payment-form",
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        width: 1
                    },
                    children: [(0, A.jsxs)(N.A, {
                        sx: {
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, A.jsx)(d.A, {
                            variant: u.dL.H16_BOLD_UP,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x("ccy.label." + r))
                            }
                        }), (0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: 65,
                                maxHeight: 65,
                                mb: 1
                            },
                            image: t,
                            onError: () => {
                                o("/images/currencies/default.svg")
                            }
                        })]
                    }), (0, A.jsx)(d.A, {
                        "data-test-id": "payment-form-title",
                        variant: u.dL.CAPTION_18_MEDIUM_CAP,
                        sx: Object.assign({
                            color: "grey.600"
                        }, f.mixins.pdaxTextColor, {
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(`${x("nav.label.depositby")} ${x("ccy.label."+r)}`)
                        }
                    }), (0, A.jsx)(T.A, {
                        sx: {
                            background: "common.contrastLines",
                            my: 1.5
                        }
                    }), (0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 1.5
                        },
                        children: [(0, A.jsx)(d.A, {
                            "data-test-id": "payment-info-message",
                            variant: u.dL.BODY_18_MEDIUM,
                            sx: {
                                width: "90%",
                                textAlign: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x("deposit.body.instructions"))
                            }
                        }), r === F.$X.ETH && (0, A.jsx)(d.A, {
                            "data-test-id": "payment-warning-nosmartcontract",
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x("deposit.warning.nosmartcontract"))
                            }
                        }), s && [F.PF.ETHEREUM, F.PF.ETHEREUM_TOKEN].includes(s) && (0, A.jsx)(d.A, {
                            "data-test-id": "payment-warning-ERC20",
                            variant: u.dL.H14_BOLD,
                            sx: {
                                width: "70%",
                                textAlign: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x("funds.ERC20.warning"))
                            }
                        }), l && (0, A.jsx)(d.A, {
                            "data-test-id": "payment-error-cannot-create",
                            variant: u.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "common.red",
                                textAlign: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x(l, {
                                    supportEmail: x("deposits.supportEmail")
                                }))
                            }
                        }), (0, A.jsx)(K.Xe, {
                            "data-test-id": "payment-qr-code",
                            size: 200,
                            value: a ? `${n}?dt=${a}` : n
                        }), (0, A.jsx)(d.A, {
                            "data-test-id": "payment-destination-address",
                            variant: u.dL.H14_BOLD,
                            sx: Object.assign({
                                padding: 1.5,
                                color: "common.black",
                                border: "1px solid",
                                borderColor: "common.black",
                                borderRadius: 3,
                                textAlign: "center",
                                width: {
                                    xs: "90%",
                                    md: "60%"
                                },
                                overflowX: "auto"
                            }, f.mixins.fundsDigitalAssetAddress),
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(n)
                            }
                        }), a && (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center"
                            },
                            children: [(0, A.jsx)(d.A, {
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(x("deposit.destinationTag.label").toUpperCase())
                                }
                            }), (0, A.jsx)(d.A, {
                                variant: u.dL.H16_BOLD_UP,
                                sx: {
                                    ml: 1
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(a)
                                }
                            })]
                        }), (0, A.jsx)(X.A, {
                            color: "primary",
                            "data-test-id": "funds-digital-create-new-address",
                            onClick: i,
                            variant: "contained",
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(x("button.create.new.coinaddress.label"))
                                }
                            })
                        }), (0, A.jsx)(d.A, {
                            "data-test-id": "payment-alert-message",
                            variant: u.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "error.main",
                                textAlign: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(x("deposit.warning.generate.address"))
                            }
                        })]
                    })]
                })
            }

            function Y({
                currency: t,
                currencyStatic: n
            }) {
                const a = (0, s.GV)(r.T0),
                    {
                        addressLoading: i,
                        ccyIcon: l,
                        coinAddress: o,
                        coinAddressTag: d,
                        createNewAddress: u,
                        digitalCurrencyType: c,
                        errorCodeKey: m,
                        setCcyIcon: x
                    } = function({
                        currency: t,
                        currencyStatic: n,
                        userCurrentSubaccount: a
                    }) {
                        const [i, s] = (0, _.useState)(""), [l, r] = (0, _.useState)(""), [o, d] = (0, _.useState)(!1), [u, c] = (0, _.useState)({});
                        (0, _.useEffect)((() => {
                            n && r(w.zH.getCcyIconUrl(t, null == n ? void 0 : n.currencies[t]))
                        }), [t, n, r]);
                        const m = (0, _.useCallback)((t => {
                                var n;
                                d(!0), W.p.getCoinAddress(t, null != (n = null == a ? void 0 : a.uuid) ? n : "").then((t => {
                                    t && c(t), d(!1)
                                })).catch((t => {
                                    var n;
                                    404 === t.status ? s("deposit.generate.newcoinaddress.fail.label") : s(null != (n = t.data.errorCode) ? n : ""), d(!1)
                                }))
                            }), [null == a ? void 0 : a.uuid]),
                            x = (0, _.useCallback)((() => {
                                var n;
                                s(""), W.p.createNewCoinAddress(t, null != (n = null == a ? void 0 : a.uuid) ? n : "").then((() => {
                                    m(t)
                                })).catch((t => {
                                    s(t.data.errorCode)
                                }))
                            }), [t, null == a ? void 0 : a.uuid, m]),
                            f = (0, _.useMemo)((() => {
                                var a;
                                return null == n || null == (a = n.currencies[t]) ? void 0 : a.digitalCurrencyType
                            }), [t, n]),
                            y = (0, _.useCallback)((() => {
                                s(""), c({})
                            }), [c, s]);
                        return (0, _.useEffect)((() => {
                            y(), m(t)
                        }), [m, t, y, s]), {
                            addressLoading: o,
                            ccyIcon: l,
                            coinAddress: u.address,
                            coinAddressTag: u.tag,
                            createNewAddress: x,
                            digitalCurrencyType: f,
                            errorCodeKey: i,
                            setCcyIcon: r
                        }
                    }({
                        currency: t,
                        currencyStatic: n,
                        userCurrentSubaccount: a
                    });
                return i || !o ? (0, A.jsx)(N.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%"
                    },
                    children: (0, A.jsx)($.A, {
                        color: "inherit"
                    })
                }) : (0, A.jsx)(q, {
                    ccyIcon: l,
                    coinAddress: o,
                    coinAddressTag: d,
                    createNewAddress: u,
                    currency: t,
                    digitalCurrencyType: c,
                    errorCodeKey: m,
                    setCcyIcon: x
                })
            }
            var J = a(9524),
                Q = a(50630),
                Z = a(45281),
                ee = a(2520);
            let te = function(t) {
                return t.DEPOSIT_DISABLED = "DEPOSIT_DISABLED", t.CASH_DEPOSIT_RESTRICTION = "CASH_DEPOSIT_RESTRICTION", t
            }({});

            function ne({
                methodType: t,
                onMethodClick: n,
                title: a,
                paymentInCcy: i,
                siteEnum: s
            }) {
                const {
                    t: l
                } = (0, c.Bd)(), r = {
                    [I.Tn.CASH_IN]: !0,
                    [I.Tn.GENERIC_BANK_TRANSFER]: !0,
                    [I.Tn.SIGNET_BANK]: !0,
                    [I.Tn.APC_MASTERCARD]: !0,
                    [I.Tn.CASH_IN]: !0,
                    [I.Tn.COINARCH_TRANSFER]: !0,
                    [I.Tn.CASH_OUT]: !0,
                    [I.Tn.CHE_BANK_TRANSFER]: !0
                } [t] ? I.Tn.BANK_WIRE : t;
                return (0, A.jsxs)(N.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        height: "84px",
                        justifyContent: "space-between",
                        alignItems: "center",
                        margin: "0 30px"
                    },
                    children: [(0, A.jsx)(X.A, {
                        "data-test-id": `funds-payment-method-button-${t.replace(/_/g,"-").toLowerCase()}`,
                        onClick: () => n(t),
                        sx: {
                            padding: 0,
                            width: "112px",
                            height: "64px",
                            borderRadius: "12px"
                        },
                        children: (0, A.jsx)(h.A, {
                            component: "img",
                            image: `images/funds/${r}.svg`,
                            sx: {
                                objectFit: "contain"
                            },
                            onError: t => {
                                t.currentTarget.src = `images/funds/${I.Tn.BANK_WIRE}.svg`
                            }
                        })
                    }), (0, A.jsx)(d.A, {
                        variant: u.dL.H14,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(null != a ? a : "BANK_WIRE" === t.toUpperCase() && s === Z.Ob._OSLLC_COM && i === F.$X.HKD ? l("method.BANK") + " / " + l("method.FPS") : "BANK_WIRE" === t.toUpperCase() && s === Z.Ob._OSLLC_COM ? l("method.BANK") : l(`method.${t.toUpperCase()}`))
                        }
                    })]
                })
            }

            function ae({
                paymentInCcy: t,
                onAllowedMethodSelected: n,
                depositMetadata: a,
                isCcyFiatSelectionAvailable: o
            }) {
                var x;
                const {
                    t: f
                } = (0, c.Bd)(), p = (0, s.jL)(), g = (0, y.A)(), b = (0, Q.GV)(P.mj), v = (0, S.A)(g.breakpoints.down("md")), [j, T] = (0, _.useState)(!1), L = () => T(!0), {
                    selectedMethodRestriction: H,
                    depositMethods: M,
                    isInDepositRestrictedGroup: D,
                    onPaymentMethodSelection: E
                } = function(t, n, a, i, o, d) {
                    const [u, c] = (0, _.useState)(null), m = (0, s.GV)(r.$u), x = Boolean((null == m ? void 0 : m.depositFiatPageRestricted) || !d), f = null == t ? void 0 : t.depositMethods[n], y = (0, _.useCallback)((t => !t || null != t && t.isRequestable ? (null == t ? void 0 : t.value) === I.Tn.CASH_DEPOSIT && (c(te.CASH_DEPOSIT_RESTRICTION), c(null), !0) : (c(te.DEPOSIT_DISABLED), !0)), [c]);
                    (0, _.useEffect)((() => {
                        c(null)
                    }), [n]);
                    const p = (0, _.useCallback)((t => {
                        if (x) return void o();
                        const n = null == f ? void 0 : f.find((n => n.value === t));
                        y(null != n ? n : null) || a(t)
                    }), [f, a, y, x, o]);
                    return i((0, l.vG)(!0)), {
                        selectedMethodRestriction: u,
                        depositMethods: f,
                        isInDepositRestrictedGroup: x,
                        onPaymentMethodSelection: p
                    }
                }(a, t, n, p, L, o), O = t => t && t ? `(******${t.slice(-4)})` : "", [k, B] = (0, _.useState)(!1), [R, z] = (0, _.useState)(!1), [V, U] = (0, _.useState)(""), [G, $] = (0, _.useState)(!1), [K, X] = (0, _.useState)([]), [q, Y] = (0, _.useState)(!1), [J, ae] = (0, _.useState)({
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
                }), [ie, se] = (0, _.useState)(!1), [le, re] = (0, _.useState)("PENDING"), [oe, de] = (0, _.useState)({}), [ue, ce] = (0, _.useState)({
                    title: "",
                    content: "",
                    btnText: ""
                }), [me, xe] = (0, _.useState)({
                    title: "",
                    reasonInfo: "",
                    confirmBtnText: "",
                    bankInfo: {
                        icon: "",
                        cardText: ""
                    }
                }), [fe, ye] = (0, _.useState)(!1), [pe, ge] = (0, _.useState)(""), [he, be] = (0, _.useState)(!1), [Ae, ve] = (0, _.useState)(!1), [Se, je] = (0, _.useState)(""), [Ce, Te] = (0, _.useState)({
                    title: "",
                    content: "",
                    btnText: ""
                }), [Ne, _e] = (0, _.useState)(!1), Le = (0, Q.GV)(r.T0);
                let He, Ie;
                (0, _.useEffect)((() => {
                    b === Z.Ob._OSLLC_COM && W.p.getFunctionConfig().then((t => {
                        var n, a;
                        "200" === (null == t ? void 0 : t.code) && null != t && null != (n = t.data) && null != (n = n.EDDA) && n.userAccess && (B((null == t || null == (a = t.data) || null == (a = a.EDDA) ? void 0 : a.userAccess) || !1), W.p.getEddaAuthLast().then((t => {
                            if ("200" === (null == t ? void 0 : t.code) && null != t && t.data) {
                                de(t.data);
                                const n = JSON.parse(localStorage.getItem(w.g2) || "{}");
                                (!n || n && n.lastUpdated !== t.data.lastUpdated) && (z(!0), re(t.data.status))
                            }
                        })))
                    }))
                }), [b]);
                const we = t => {
                        console.log("edda\u52302fa\u65f6\u5019\u7684\u4fe1\u606f-pi", t), ae(t), _e(!1), Y(!1), se(!0)
                    },
                    Me = () => {
                        He && clearInterval(He), Ie && clearInterval(Ie), be(!1)
                    },
                    De = t => {
                        $(!0), U(""), W.p.authSubmit(t).then((t => {
                            "200" !== (null == t ? void 0 : t.code) ? null != t && t.msg && U(t.msg): null != t && t.data.eddaId && (ce({
                                bankInfo: {
                                    icon: J.bankIcon || "",
                                    cardText: `${J.bankName}${O(J.bankNumber)}`
                                }
                            }), be(!0), se(!1), He = setInterval((() => {
                                Ee(null == t ? void 0 : t.data.eddaId, t.data.orderId)
                            }), 3e3))
                        })).finally((() => {
                            $(!1)
                        }))
                    },
                    Ee = (t, n) => {
                        W.p.getEddaAuthStatus({
                            eddaId: t
                        }).then((t => {
                            if ("200" === (null == t ? void 0 : t.code)) {
                                const {
                                    status: a,
                                    failedReason: s,
                                    subStatus: l
                                } = t.data;
                                return a === i.ux.SUCCESS ? (He && clearInterval(He), void(J.hasAuth ? (ce({
                                    title: f("edda.deposit_in_progress"),
                                    content: [f("edda.deposit_tip")],
                                    bankInfo: {
                                        icon: J.bankIcon || "",
                                        cardText: `${J.bankName}${O(J.bankNumber)}`
                                    }
                                }), Ie = setInterval((() => {
                                    ke(n)
                                }), 3e3)) : (Te({
                                    title: f("edda.authorization_successful"),
                                    content: "",
                                    btnText: f("edda.finish")
                                }), ve(!0), be(!1)))) : a === i.ux.FAILED ? (xe({
                                    title: f("edda.authorize_failed"),
                                    reasonTitle: f("edda.authorization_failure_reasons"),
                                    reasonInfo: s || "",
                                    bankInfo: {
                                        icon: J.bankIcon || "",
                                        cardText: `${J.bankName}${O(J.bankNumber)}`
                                    }
                                }), ye(!0), ge("auth"), be(!1), void(He && clearInterval(He))) : void(a === i.ux.PENDING && "WAIT_MANUAL_REVIEW" === l && console.log("\u7b49\u5f85\u4eba\u5de5\u5ba1\u6838"))
                            }
                            He && clearInterval(He)
                        })).catch((() => He && clearInterval(He)))
                    },
                    Oe = (t, n) => {
                        U(""), W.p.eddaDeposit(t).then((t => {
                            if ("200" === (null == t ? void 0 : t.code)) {
                                const {
                                    orderId: n
                                } = t.data;
                                return ce({
                                    title: f("edda.deposit_in_progress"),
                                    content: [f("edda.deposit_tip")],
                                    bankInfo: {
                                        icon: J.bankIcon || "",
                                        cardText: `${J.bankName}${O(J.bankNumber)}`
                                    }
                                }), be(!0), se(!1), void(Ie = setInterval((() => {
                                    ke(n)
                                }), 3e3))
                            }
                            n && null != t && t.msg && U(t.msg)
                        }))
                    },
                    ke = t => {
                        W.p.getEddaDepositStatus({
                            orderId: t
                        }).then((t => {
                            if ("200" === (null == t ? void 0 : t.code)) {
                                const {
                                    status: n,
                                    failedReason: a,
                                    amount: s,
                                    currency: l
                                } = t.data;
                                return n === i.ux.SUCCESS ? (Ie && clearInterval(Ie), Te({
                                    title: f("edda.deposit_successful"),
                                    content: `${s} ${l}`,
                                    btnText: f("edda.finish")
                                }), je("deposit"), ve(!0), void be(!1)) : n === i.ux.FAILED ? (xe({
                                    title: f("edda.deposit_failure"),
                                    reasonTitle: f("edda.deposit_failure_reasons"),
                                    confirmBtnText: f("edda.retry"),
                                    reasonInfo: a || "",
                                    bankInfo: {
                                        icon: J.bankIcon || "",
                                        cardText: `${J.bankName}${O(J.bankNumber)}`
                                    }
                                }), ye(!0), ge("deposit"), be(!1), void(Ie && clearInterval(Ie))) : void 0
                            }
                            Ie && clearInterval(Ie)
                        })).catch((() => Ie && clearInterval(Ie)))
                    };
                return (0, A.jsxs)(C.A, {
                    sx: {
                        padding: 0
                    },
                    "data-test-id": "funds-payment-form",
                    children: [(0, A.jsxs)(N.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, v ? {
                            alignItems: "center"
                        } : {}),
                        children: [v ? (0, A.jsxs)(N.A, {
                            "data-test-id": `funds-payment-in-fiat-methods-${t}-flag`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                pt: 2.5,
                                pb: 1
                            },
                            children: [(0, A.jsx)(h.A, {
                                component: "img",
                                sx: {
                                    width: 65
                                },
                                image: `/images/currencies/fiat/${t}.svg`
                            }), (0, A.jsx)(d.A, {
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(t)
                                }
                            })]
                        }) : (0, A.jsx)(d.A, {
                            "data-test-id": "fiat-payment-in-methods-header",
                            variant: u.dL.CAPTION_18_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(f("deposit.select.method"))
                            }
                        }), (0, A.jsxs)(N.A, {
                            sx: Object.assign({
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            }, g.mixins.containerWithDividers, v && {
                                width: "100%",
                                pt: 2
                            }),
                            children: [v && (0, A.jsx)(d.A, {
                                "data-test-id": "fiat-payment-in-methods-header",
                                variant: u.dL.CAPTION_18_MEDIUM_CAP,
                                sx: {
                                    mb: 5
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(f("deposit.select.method"))
                                }
                            }), (0, A.jsx)(N.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-around"
                                },
                                children: null == M || null == (x = M.filter((t => "HKG_BANK_TRANSFER" !== t.value))) ? void 0 : x.map((n => (0, A.jsx)(ne, {
                                    "data-test-id": `fiat-payment-in-method-button-${n.value}`,
                                    methodType: n.value,
                                    onMethodClick: E,
                                    paymentInCcy: t,
                                    siteEnum: b
                                }, n.value)))
                            })]
                        }), H && (0, A.jsxs)(N.A, {
                            "data-test-id": "payment-error-message",
                            sx: Object.assign({
                                height: "60px",
                                border: `1px solid ${g.palette.common.contrastLines}`,
                                borderRadius: "12px",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                padding: "5px 10px",
                                color: "text.primary"
                            }, v ? {
                                width: "100%"
                            } : {}),
                            children: [H === te.DEPOSIT_DISABLED && (0, A.jsx)(d.A, {
                                "data-test-id": "fiat-payment-in-method-error-disabled",
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(f("deposit.payment.notification.blocked"))
                                }
                            }), H === te.CASH_DEPOSIT_RESTRICTION && (0, A.jsx)(d.A, {
                                "data-test-id": "fiat-payment-in-method-error-restriction",
                                sx: g.mixins.textWithLinks,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(f(`depositcash.CASH_DEPOSIT.${t}.instructions`))
                                }
                            })]
                        })]
                    }), b === Z.Ob._OSLLC_COM && k && t === F.$X.HKD && (0, A.jsx)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "10px 12px",
                            boxSizing: "border-box",
                            height: "206px",
                            cursor: "pointer"
                        },
                        children: (0, A.jsxs)(N.A, {
                            sx: {
                                position: "relative",
                                justifyContent: "center",
                                display: "flex",
                                gap: "8px",
                                flexDirection: "column",
                                alignItems: "center"
                            },
                            children: [(0, A.jsx)(N.A, {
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
                                children: (0, A.jsx)(c.x6, {
                                    i18nKey: "edda.what_is_edda",
                                    components: {
                                        a: (0, A.jsx)("a", {
                                            href: "https://www.osl.com/hk-en/support/article/kA0GB000001I3AH0A0",
                                            target: "_blank",
                                            rel: "noreferrer"
                                        })
                                    }
                                })
                            }), (0, A.jsx)(h.A, {
                                component: "img",
                                onClick: () => {
                                    D ? L() : W.p.getEddaAuthList({
                                        userUuid: (null == Le ? void 0 : Le.uuid) || ""
                                    }).then((t => {
                                        if (null != t && t.data) {
                                            var n, a;
                                            const o = null == t || null == (n = t.data) ? void 0 : n.filter((t => t.status === i.ux.PENDING)),
                                                d = !!o.length;
                                            if (null == t || null == (a = t.data) ? void 0 : a.some((t => t.status === i.ux.SUCCESS))) X(t.data), _e(!0);
                                            else {
                                                var s, l, r;
                                                if (d) return ce({
                                                    bankInfo: {
                                                        icon: (null == (s = o[0]) ? void 0 : s.bankIcon) || "",
                                                        cardText: `${(null==(l=o[0])?void 0:l.bankName)||""}${O(null==(r=o[0])?void 0:r.bankNumber)}`
                                                    }
                                                }), void be(!0);
                                                Y(!0)
                                            }
                                        }
                                    }))
                                },
                                sx: {
                                    width: 111
                                },
                                image: "images/edda/eddaPayInIcon.svg"
                            }), R && (0, A.jsx)(N.A, {
                                sx: {},
                                children: (0, A.jsx)(i.Nh, {
                                    eddaPendingModal: t => {
                                        if (t === i.ux.PENDING) return ce({
                                            bankInfo: {
                                                icon: oe.bankIcon || "",
                                                cardText: `${oe.bankName}${O(oe.bankNumber)}`
                                            }
                                        }), void be(!0);
                                        t === i.ux.FAILED && (xe({
                                            title: f("edda.authorize_failed"),
                                            reasonTitle: f("edda.authorization_failure_reasons"),
                                            reasonInfo: oe.failureReason || "",
                                            bankInfo: {
                                                icon: oe.bankIcon || "",
                                                cardText: `${oe.bankName}${O(oe.bankNumber)}`
                                            }
                                        }), ye(!0), ge("auth"))
                                    },
                                    close: () => {
                                        localStorage.setItem(w.g2, JSON.stringify({
                                            status: oe.status,
                                            lastUpdated: oe.lastUpdated
                                        })), z(!1)
                                    },
                                    eddaTipType: le,
                                    num: 1,
                                    isPi: !0
                                })
                            })]
                        })
                    }), q && (0, A.jsx)(i.SK, {
                        isOpened: q,
                        closed: () => Y(!1),
                        eddaDepositData: J,
                        goEddaNext2fa: we
                    }), Ne && (0, A.jsx)(i.gl, {
                        isOpened: Ne,
                        closed: () => _e(!1),
                        next: t => {
                            "addCard" === t.eddaId ? Y(!0) : we(t), ae(t), _e(!1)
                        },
                        sourceEddaList: K
                    }), (0, A.jsx)(ee.d2, {
                        "data-component-id": "edda-2fa",
                        onConfirm: t => {
                            U("");
                            const {
                                bankCode: n,
                                bankName: a,
                                bankNumber: i,
                                idType: s,
                                idAccountNumber: l,
                                firstName: r,
                                lastName: o,
                                debtorName: d
                            } = J, {
                                otp: u,
                                yubikey: c,
                                email: m
                            } = t, x = {
                                secretKey: u,
                                yubikey: c,
                                email: m,
                                bankName: a,
                                bankCode: n,
                                bankNumber: i,
                                idType: s,
                                kycDeposit: !1,
                                idAccountNumber: l,
                                debtorName: d
                            };
                            if (r && (x.firstName = r), o && (x.lastName = o), J.isNewCard) {
                                const t = Object.assign({}, x, {
                                    eddaDepositReq: {}
                                });
                                J.hasAuth && (t.eddaDepositReq = {
                                    channelCode: "HKD",
                                    currency: "HKD",
                                    amount: J.amount,
                                    paymentMethod: "BANK_TRANSFER",
                                    yubikey: x.yubikey,
                                    secretKey: x.secretKey,
                                    email: x.email
                                }), De(t)
                            } else {
                                const n = {
                                    kycDeposit: !1,
                                    eddaId: J.eddaId,
                                    channelCode: "HKD",
                                    currency: "HKD",
                                    amount: J.amount,
                                    paymentMethod: "BANK_TRANSFER",
                                    yubikey: t.yubikey,
                                    secretKey: t.otp,
                                    email: t.email
                                };
                                Oe(n, "authCard")
                            }
                        },
                        onClose: () => se(!1),
                        open: ie,
                        initEmail: !0,
                        loading: G,
                        errorMessage: V
                    }), (0, A.jsx)(ee.Qb, {
                        open: he,
                        onConfirm: Me,
                        onClose: Me,
                        title: ue.title,
                        content: ue.content,
                        btnText: ue.btnText
                    }), (0, A.jsx)(ee.td, {
                        open: Ae,
                        title: Ce.title,
                        content: Ce.content,
                        btnText: Ce.btnText,
                        onConfirm: () => {
                            ve(!1), "deposit" === Se && window.location.reload()
                        }
                    }), (0, A.jsx)(ee.B9, {
                        open: fe,
                        title: me.title,
                        bankInfo: me.bankInfo,
                        reasonInfo: {
                            title: me.reasonTitle || "",
                            reasons: [me.reasonInfo]
                        },
                        confirmBtnText: "deposit" === pe ? f("edda.retry") : "",
                        onConfirm: () => {
                            ye(!1), "auth" === pe ? Y(!0) : _e(!0)
                        },
                        onClose: () => ye(!1)
                    }), (0, A.jsx)(i.fd, {
                        isShowDialog: j,
                        closeDisabledTipsModal: () => T(!1),
                        title: f("v3.dashboard.deposit.ban_title"),
                        desc: f("v3.dashboard.deposit.ban_desc")
                    })]
                })
            }
            var ie = a(80824),
                se = a(30611);
            let le = function(t) {
                return t.FEE = "FEE", t.MAX = "MAX", t.MIN = "MIN", t
            }({});

            function re({
                paymentInMethod: t,
                depositMetadata: n,
                paymentInCcy: a,
                onPaymentInSuccess: i
            }) {
                var o, x;
                const {
                    t: f
                } = (0, c.Bd)(), p = (0, y.A)(), g = (0, S.A)(p.breakpoints.down("md")), h = (0, s.GV)(V.j$), b = (0, s.GV)(r.T0), {
                    amountValidation: v,
                    formMethods: j,
                    onSubmit: T,
                    paymentInDetails: L,
                    inputRangePlaceholder: H,
                    formLoading: M
                } = function(t, n, a, i, o, d) {
                    var u, m, x;
                    const [f, y] = (0, _.useState)(!1), p = null == n ? void 0 : n.depositMethods[a], g = null == i ? void 0 : i.currencies[a], {
                        t: h,
                        i18n: {
                            resolvedLanguage: b
                        }
                    } = (0, c.Bd)(), A = (0, s.GV)(r.$u), v = (null == A ? void 0 : A.accountClassification) === w.tM.PI, {
                        getMinLimitAmount: S
                    } = (0, l.VS)(), j = S({
                        isPI: v,
                        actionType: "deposit",
                        transferType: t === I.Tn.BANK_WIRE ? "bankWire" : "bankTransfer",
                        ccy: a
                    }), C = null == p ? void 0 : p.find((n => n.value === t)), T = w.DW.currencySymbol(null != (u = null == g ? void 0 : g.symbol) ? u : "", null != (m = null == C ? void 0 : C.min) ? m : 0, null != (x = null == g ? void 0 : g.decimals) ? x : 2), N = String(h("placeholder.min.depositAmount", {
                        param0: null != j ? j : 0
                    })), L = (0, ie.mN)({
                        defaultValues: {
                            amount: null
                        }
                    }), H = (0, _.useCallback)((t => !(Number(t) < (null != j ? j : 0)) || String(h("validation.error.min.notmet", {
                        param0: null != j ? j : 0
                    }))), [j, h]), M = (0, _.useCallback)((t => "00" === t.split(".")[1] || String(h("validation.error.error.centsprovided"))), [h]), D = (0, _.useMemo)((() => () => {
                        const t = null == C ? void 0 : C.depositFeeAbs,
                            n = null == C ? void 0 : C.depositFeePer,
                            a = [];
                        var i, s;
                        return t && a.push(w.DW.currencySymbol(null != (i = null == g ? void 0 : g.symbol) ? i : "", t, null != (s = null == g ? void 0 : g.decimals) ? s : 2)), n && (t && a.push(" + "), a.push(w.DW.percent(100 * n, 2))), n || t || a.push(h("fees.charge.free")), a.join("")
                    }), [null == C ? void 0 : C.depositFeeAbs, null == C ? void 0 : C.depositFeePer, null == g ? void 0 : g.decimals, null == g ? void 0 : g.symbol, h]), E = (0, _.useMemo)((() => [{
                        type: le.FEE,
                        name: "heading.fee.label",
                        detail: D()
                    }, {
                        type: le.MIN,
                        name: "label.withdraw.min",
                        detail: T
                    }]), [D, T]);
                    return {
                        amountValidation: H,
                        centsValidation: M,
                        formMethods: L,
                        onSubmit: n => {
                            var i;
                            y(!0), W.p.submitDepositNotification({
                                amount: n.amount,
                                ccy: a,
                                method: t,
                                accountGroupUuid: null != (i = null == d ? void 0 : d.uuid) ? i : ""
                            }).then((t => {
                                var i, s;
                                y(!1), o(null != (i = null == t ? void 0 : t.data) ? i : null), (0, J.KI)("deposit_amount_cta", "deposit", null != a ? a : "", null != b ? b : "", Number(n.amount.split(".")[0]), null != (s = null == d ? void 0 : d.uuid) ? s : "")
                            })).catch((t => {
                                var n;
                                y(!1), L.setError("amount", {
                                    message: String(h(`validation.error.${t.data.errorCode}`, {
                                        amount: T
                                    }, (null == (n = t.data) ? void 0 : n.message) || ""))
                                })
                            }))
                        },
                        paymentInDetails: E,
                        inputRangePlaceholder: N,
                        formLoading: f
                    }
                }(t, n, a, h, i, b);
                return (0, A.jsx)(C.A, {
                    sx: {
                        padding: 0
                    },
                    children: (0, A.jsx)(ie.Op, Object.assign({}, j, {
                        children: (0, A.jsxs)(se.lV, {
                            controls: (0, A.jsx)(se.LT, {
                                primaryButtonTextKey: f("nav.label.deposit"),
                                primaryButtonStyles: Object.assign({
                                    padding: "10px 15px",
                                    margin: "0 30px"
                                }, g ? {
                                    width: "100%"
                                } : {}),
                                primaryButtonLoading: M,
                                wrapperStyles: Object.assign({
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    marginTop: "20px"
                                }, g ? {
                                    width: "100%"
                                } : {})
                            }),
                            "data-test-id": "fiats-payment-in-form",
                            onSubmit: T,
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": "fiat-payment-in-form-header",
                                variant: u.dL.CAPTION_18_MEDIUM_CAP,
                                sx: {
                                    display: {
                                        xs: "none",
                                        md: "flex"
                                    }
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(f(`method.${t}`))
                                }
                            }), (0, A.jsx)(N.A, {
                                "data-test-id": "fiat-payment-in-form-details",
                                sx: Object.assign({}, p.mixins.containerWithDividers),
                                children: L.map((({
                                    type: t,
                                    name: n,
                                    detail: a
                                }) => (0, A.jsxs)(N.A, {
                                    "data-test-id": `fiat-payment-in-form-detail-${t}`,
                                    sx: Object.assign({}, p.mixins.paymentDetail),
                                    children: [(0, A.jsx)(d.A, {
                                        variant: u.dL.H16,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(f(n))
                                        }
                                    }), (0, A.jsx)(d.A, {
                                        className: "payment-detail__condition",
                                        variant: u.dL.H16,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(a)
                                        }
                                    })]
                                }, t)))
                            }), (0, A.jsxs)(N.A, {
                                sx: Object.assign({
                                    padding: "30px"
                                }, g ? {
                                    flexDirection: "column"
                                } : {}),
                                children: [(0, A.jsxs)(N.A, {
                                    "data-test-id": "fiat-payment-in-form-info-headers",
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        marginBottom: "10px"
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        variant: g ? u.dL.H16 : u.dL.H20,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(f("heading.ccy.label.fiat"))
                                        }
                                    }), (0, A.jsx)(d.A, {
                                        variant: g ? u.dL.H16 : u.dL.H20,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(f("heading.amount.label"))
                                        }
                                    })]
                                }), (0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        "& .MuiOutlinedInput-input": {
                                            height: "17px",
                                            textAlign: "end"
                                        },
                                        "& .MuiFormControl-root": {
                                            width: g ? "80%" : "60%"
                                        }
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        "data-test-id": "fiat-payment-in-form-ccy-code",
                                        variant: u.dL.H28_BOLD_UP,
                                        sx: {
                                            color: "text.primary"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(f(`ccy.label.${a}`))
                                        }
                                    }), (0, A.jsx)(se.dD, {
                                        name: "amount",
                                        "data-test-id": "fiat-payment-in-form-input",
                                        prefix: null != (o = null == h ? void 0 : h.currencies[a].symbol) ? o : "",
                                        fixedDecimalScale: !0,
                                        decimalScale: null != (x = null == h ? void 0 : h.currencies[a].decimals) ? x : 0,
                                        placeholder: H,
                                        validate: {
                                            amountValidation: v
                                        },
                                        sx: {
                                            "& .MuiOutlinedInput-input": {
                                                [p.breakpoints.down("sm")]: Object.assign({}, p.typography.body12Medium)
                                            }
                                        }
                                    })]
                                }), (0, A.jsx)(N.A, {
                                    sx: {
                                        display: "flex",
                                        justifyContent: "flex-end"
                                    },
                                    children: (0, A.jsx)(se.bg, {
                                        fieldName: "amount",
                                        "data-test-id": "fiat-payment-in-form-error"
                                    })
                                })]
                            })]
                        })
                    }))
                })
            }
            var oe = a(69927),
                de = a(22122),
                ue = a(4629),
                ce = a(82210),
                me = a(74556),
                xe = a(89003),
                fe = a(37360),
                ye = a(15696);

            function pe({
                depositNotification: t,
                depositMethod: n,
                paymentInCcy: a
            }) {
                var i, l, r;
                const {
                    t: o,
                    i18n: x
                } = (0, c.Bd)(), f = (0, s.GV)(V.j$), y = (0, s.GV)(P.mj), [p, g] = (0, _.useState)(!1), [b, v] = (0, _.useState)(!1), {
                    amount: S,
                    depositNotificationFields: j,
                    depositNoteI18nKey: T,
                    headerText: L,
                    depositFpsFields: H,
                    copyToClipboard: M
                } = (0, ye.V)({
                    currency: a,
                    currencyStatic: f,
                    depositMethod: n,
                    depositNotification: t,
                    siteEnum: y
                });
                return (0, A.jsxs)(C.A, {
                    sx: {
                        padding: 0
                    },
                    children: [a === F.$X.HKD && y === Z.Ob._OSLLC_COM && (0, A.jsx)(N.A, {
                        sx: {
                            display: "flex",
                            padding: "0 16px 16px 16px"
                        },
                        children: (0, A.jsx)(d.A, {
                            variant: u.dL.H20_BOLD_UP,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o("heading.bank.wire.fps.label"))
                            }
                        })
                    }), a === F.$X.HKD && y === Z.Ob._OSLLC_COM && (0, A.jsx)(oe.A, {
                        component: N.A,
                        children: (0, A.jsx)(de.A, {
                            "aria-label": "Deposit Notification Table",
                            children: (0, A.jsxs)(ue.A, {
                                children: [H.map((t => x.exists(t.value) && (0, A.jsxs)(ce.A, {
                                    children: [(0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o(t.label))
                                            }
                                        })
                                    }), (0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o(t.value))
                                            }
                                        })
                                    })]
                                }, t.value))), (0, A.jsxs)(ce.A, {
                                    children: [(0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o("heading.amount.label"))
                                            }
                                        })
                                    }), (0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(S)
                                            }
                                        })
                                    })]
                                }, "heading.amount.label"), (0, A.jsxs)(ce.A, {
                                    children: [(0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(`${o("heading.depositcode.label")} *`)
                                            }
                                        })
                                    }), (0, A.jsx)(me.A, {
                                        children: (0, A.jsxs)(N.A, {
                                            style: {
                                                display: "flex",
                                                direction: "ltr",
                                                flexDirection: "row-reverse",
                                                justifyContent: "flex-end",
                                                alignItems: "center"
                                            },
                                            children: [(0, A.jsx)(xe.A, {
                                                title: o("referrals.page.referral.copied"),
                                                open: p,
                                                onClose: () => {
                                                    g(!1)
                                                },
                                                children: (0, A.jsx)(h.A, {
                                                    component: "img",
                                                    sx: {
                                                        cursor: "pointer",
                                                        width: (0, w.ju)(16),
                                                        pl: (0, w.ju)(4)
                                                    },
                                                    image: "images/copy-to-clipboard.svg",
                                                    onClick: () => {
                                                        var n;
                                                        M(null != (n = null == t ? void 0 : t.depositCode) ? n : ""), g(!0)
                                                    }
                                                })
                                            }), (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(null != (i = null == t ? void 0 : t.depositCode) ? i : "")
                                                }
                                            })]
                                        })
                                    })]
                                }, "heading.depositcode.label")]
                            })
                        })
                    }), a === F.$X.HKD && y === Z.Ob._OSLLC_COM && (0, A.jsx)(N.A, {
                        sx: {
                            padding: "16px"
                        }
                    }), (0, A.jsx)(N.A, {
                        sx: {
                            display: "flex",
                            padding: "0 16px 16px 16px"
                        },
                        children: (0, A.jsx)(d.A, {
                            variant: u.dL.H20_BOLD_UP,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(L)
                            }
                        })
                    }), (0, A.jsx)(oe.A, {
                        component: N.A,
                        children: (0, A.jsx)(de.A, {
                            "aria-label": "Deposit Notification Table",
                            children: (0, A.jsxs)(ue.A, {
                                children: [j.map((t => x.exists(t.value) && (0, A.jsxs)(ce.A, {
                                    children: [(0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o(t.label))
                                            }
                                        })
                                    }), (0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o(t.value))
                                            }
                                        })
                                    })]
                                }, t.value))), (0, A.jsxs)(ce.A, {
                                    children: [(0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(o("heading.amount.label"))
                                            }
                                        })
                                    }), (0, A.jsx)(me.A, {
                                        children: (0, A.jsx)(d.A, {
                                            variant: u.dL.H16,
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(S)
                                            }
                                        })
                                    })]
                                }, "heading.amount.label"), n === I.Tn.CAD_BANK_TRANSFER ? (0, A.jsxs)(A.Fragment, {
                                    children: [(0, A.jsxs)(ce.A, {
                                        children: [(0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(o("heading.bankcode.label"))
                                                }
                                            })
                                        }), (0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(null != (l = null == t ? void 0 : t.bankCode) ? l : "")
                                                }
                                            })
                                        })]
                                    }, "heading.bankcode.label"), (0, A.jsxs)(ce.A, {
                                        children: [(0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(o("heading.accountnumber.label"))
                                                }
                                            })
                                        }), (0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(null != t && t.accountNumber ? t.accountNumber.toString() : "")
                                                }
                                            })
                                        })]
                                    }, "heading.accountnumber.label"), (0, A.jsxs)(ce.A, {
                                        children: [(0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(o("heading.fees.label"))
                                                }
                                            })
                                        }), (0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(`${null==t?void 0:t.symbol} ${null==t?void 0:t.fee}`)
                                                }
                                            })
                                        })]
                                    }, "heading.fees.label")]
                                }) : (0, A.jsxs)(A.Fragment, {
                                    children: [(0, A.jsx)(ce.A, {
                                        children: (0, A.jsx)(me.A, {
                                            colSpan: 2,
                                            sx: {
                                                paddingBottom: "0",
                                                border: "none"
                                            },
                                            children: (0, A.jsxs)(N.A, {
                                                sx: {
                                                    borderRadius: "10px",
                                                    bgcolor: "lights.20",
                                                    padding: "10px",
                                                    display: "flex",
                                                    justifyContent: "flex-start",
                                                    color: "v3primary.50"
                                                },
                                                children: [(0, A.jsx)(fe.A, {
                                                    fontSize: "small",
                                                    sx: {
                                                        marginInlineEnd: "10px"
                                                    },
                                                    color: "warning"
                                                }), (0, A.jsx)(d.A, {
                                                    variant: u.dL.H16,
                                                    sx: {
                                                        color: "v3primary.50",
                                                        verticalAlign: "middle",
                                                        whiteSpace: "pre-wrap",
                                                        wordBreak: "break-word"
                                                    },
                                                    dangerouslySetInnerHTML: {
                                                        __html: m.NN.sanitizeHtml(o("funds.deposit.note.tooltip"))
                                                    }
                                                })]
                                            })
                                        })
                                    }, "heading.depositcode.note"), (0, A.jsxs)(ce.A, {
                                        children: [(0, A.jsx)(me.A, {
                                            children: (0, A.jsx)(d.A, {
                                                variant: u.dL.H16,
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(`${o("heading.depositcode.label")} *`)
                                                }
                                            })
                                        }), (0, A.jsx)(me.A, {
                                            children: (0, A.jsxs)(N.A, {
                                                style: {
                                                    display: "flex",
                                                    direction: "ltr",
                                                    flexDirection: "row-reverse",
                                                    justifyContent: "flex-end",
                                                    alignItems: "center"
                                                },
                                                children: [(0, A.jsx)(xe.A, {
                                                    title: o("referrals.page.referral.copied"),
                                                    open: b,
                                                    onClose: () => {
                                                        v(!1)
                                                    },
                                                    children: (0, A.jsx)(h.A, {
                                                        component: "img",
                                                        sx: {
                                                            cursor: "pointer",
                                                            width: (0, w.ju)(16),
                                                            pl: (0, w.ju)(4)
                                                        },
                                                        image: "images/copy-to-clipboard.svg",
                                                        onClick: () => {
                                                            var n;
                                                            M(null != (n = null == t ? void 0 : t.depositCode) ? n : ""), v(!0)
                                                        }
                                                    })
                                                }), (0, A.jsx)(d.A, {
                                                    variant: u.dL.H16,
                                                    dangerouslySetInnerHTML: {
                                                        __html: m.NN.sanitizeHtml(null != (r = null == t ? void 0 : t.depositCode) ? r : "")
                                                    }
                                                })]
                                            })
                                        })]
                                    }, "heading.depositcode.label")]
                                })]
                            })
                        })
                    }), x.exists(T) && !I.sL.includes(T) && (0, A.jsx)(N.A, {
                        sx: {
                            padding: "16px"
                        },
                        children: (0, A.jsx)(d.A, {
                            variant: u.dL.H16,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml("*" + o(T))
                            }
                        })
                    })]
                })
            }
            let ge = function(t) {
                return t.METHODS_MENU = "METHODS_MENU", t.PAYMENT_FORM = "PAYMENT_FORM", t.BANKWIRE_NOTIFICATION = "BANKWIRE_NOTIFICATION", t
            }({});

            function he({
                currency: t,
                isCcyFiatSelectionAvailable: n
            }) {
                const a = (0, s.GV)(l.P5),
                    i = (0, y.A)(),
                    {
                        activeStep: r,
                        steps: o
                    } = function(t, n, a) {
                        const [i, r] = (0, _.useState)(null), {
                            onOpenGatewayWindow: o
                        } = (0, J.Un)(I.Tn.CASH_IN), d = (0, s.jL)(), u = (0, s.GV)(l.Wu), [c, m] = (0, _.useState)(ge.METHODS_MENU);
                        (0, _.useEffect)((() => {
                            m(ge.METHODS_MENU), d((0, l.gl)(null))
                        }), [d, t]);
                        const x = (0, _.useMemo)((() => ({
                            [ge.METHODS_MENU]: (0, A.jsx)(ae, {
                                paymentInCcy: t,
                                onAllowedMethodSelected: t => {
                                    t === I.Tn.CASH_IN ? o() : m(ge.PAYMENT_FORM), d((0, l.gl)(t))
                                },
                                depositMetadata: n,
                                isCcyFiatSelectionAvailable: a
                            }),
                            [ge.PAYMENT_FORM]: (0, A.jsx)(re, {
                                paymentInCcy: t,
                                paymentInMethod: u,
                                depositMetadata: n,
                                onPaymentInSuccess: t => {
                                    r(t), m(ge.BANKWIRE_NOTIFICATION)
                                }
                            }),
                            [ge.BANKWIRE_NOTIFICATION]: (0, A.jsx)(pe, {
                                depositMethod: u,
                                depositNotification: i,
                                paymentInCcy: t
                            })
                        })), [t, n, u, i, a, d, o]);
                        return {
                            activeStep: c,
                            methodSelected: u,
                            steps: x
                        }
                    }(t, a, n);
                return (0, A.jsx)(j.A, {
                    "data-test-id": "funds-payment-in-fiat-card",
                    sx: Object.assign({
                        width: "100%",
                        boxShadow: "none",
                        color: "grey.600"
                    }, i.mixins.pdaxTextColor),
                    children: o[r]
                })
            }
            var be = a(53e3),
                Ae = a(11030);

            function ve({
                currencyStatic: t,
                transactions: n,
                requestsToLoad: a
            }) {
                const {
                    search: i
                } = (0, L.zy)(), o = (0, L.Zp)(), d = (0, s.GV)(l.Ur), u = (0, s.GV)(r.$u), c = (0, s.GV)(r.T0), m = (null == u ? void 0 : u.verificationState) === w.YC.DORMANT, [x, f] = (0, _.useState)(null), y = (0, Ae.N)(a), p = (0, _.useRef)(void 0);
                (0, _.useEffect)((() => {
                    const t = null == c ? void 0 : c.uuid;
                    void 0 !== p.current && p.current !== t && f(null), p.current = t
                }), [null == c ? void 0 : c.uuid]), (0, _.useEffect)((() => {
                    if (i && null != t && t.currencies) {
                        const n = new URLSearchParams(i).get("ccy");
                        Object.entries(t.currencies).filter((([, t]) => t.engineSettings.displayEnabled)).map((([t]) => t)).find((t => t === n)) ? f(n) : o(be.GJ[be.pS.FUNDS].path)
                    }
                }), [t, o, i]);
                const g = (0, _.useMemo)((() => {
                        var n;
                        return !!x && (null == t || null == (n = t.currencies) || null == (n = n[x]) ? void 0 : n.type) === F.ay.CRYPTO
                    }), [t, x]),
                    h = (0, _.useMemo)((() => !(null != d && d.isVerified) && !m && x && !g || !(null != d && d.isVerified) && !m && (null == d ? void 0 : d.enforceKYC) && x && g || (null == d ? void 0 : d.jurisdiction) && x && !(null != d && d.isVerified) && !m && !(null != d && d.enforceKYC) && !(null != d && d.allowUnverifiedUsers) && g || !(null != d && d.isVerified) && !x && !(null != n && n.length)), [d, g, n, x, m]);
                return {
                    selectedCurrency: x,
                    setSelectedCurrency: f,
                    loadingStatus: y,
                    isVerificationMessageRequired: h,
                    isDigitalCoin: g,
                    isCcySelectionAvailable: null == d ? void 0 : d.isVerified
                }
            }
            var Se = a(7334),
                je = a(49237),
                Ce = a(79862),
                Te = a(17411);

            function Ne({
                amount: t,
                ccy: n,
                currencyStatic: a,
                fromType: i,
                lastUpdated: s,
                processedDateTime: l,
                state: r,
                status: o,
                toType: x,
                actionType: f,
                fromAccountGroupName: p,
                toAccountGroupName: g
            }) {
                var h, b, v, S;
                const {
                    t: j
                } = (0, c.Bd)(), C = (0, y.A)(), T = (0, _.useMemo)((() => i && x), [i, x]), N = r === I.hY.REVERSED || "status.account.REVERSED" === o;
                return (0, A.jsxs)(Ce.Ay, {
                    sx: Object.assign({
                        padding: "10px 15px"
                    }, C.mixins.FundsActions),
                    container: !0,
                    children: [(0, A.jsxs)(Ce.Ay, {
                        item: !0,
                        container: !0,
                        justifyContent: "space-between",
                        flexDirection: "row",
                        children: [(0, A.jsx)(Ce.Ay, {
                            item: !0,
                            sm: 4,
                            container: !0,
                            children: (0, A.jsx)(d.A, {
                                "data-test-id": `funds-${f}-recent-transactions-record-date`,
                                variant: u.dL.BODY_14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != (h = null != l ? l : s) ? h : "")
                                }
                            })
                        }), (0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            sm: 8,
                            container: !0,
                            justifyContent: "flex-end",
                            sx: {
                                color: N ? "atomicBase.error.main" : "common.brightGreen"
                            },
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": `funds-${f}-recent-transactions-record-amount`,
                                variant: u.dL.BODY_14_BOLD,
                                sx: {
                                    marginRight: "10px"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(w.DW.convertToFormattedNumber(Number(t), null != (b = null == a || null == (v = a.currencies) || null == (v = v[n]) ? void 0 : v.decimals) ? b : (null == a || null == (S = a.currencies) || null == (S = S[n]) ? void 0 : S.type) === F.ay.CRYPTO ? 8 : 2))
                                }
                            }), (0, A.jsx)(d.A, {
                                variant: u.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(n)
                                }
                            })]
                        })]
                    }), (0, A.jsxs)(Ce.Ay, {
                        item: !0,
                        container: !0,
                        sm: 12,
                        justifyContent: "" + (T ? "space-between" : "flex-end"),
                        children: [(0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            sm: 2,
                            sx: {
                                textAlign: T ? "start" : "end",
                                fontWeight: "700"
                            },
                            children: [o && (0, A.jsx)(d.A, {
                                "data-test-id": `funds-${f}-recent-transactions-record-status`,
                                variant: u.dL.BODY_14_BOLD,
                                sx: {
                                    color: N ? "atomicBase.error.main" : null
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(j(o))
                                }
                            }), r && (0, A.jsx)(d.A, {
                                variant: u.dL.H14_BOLD,
                                sx: {
                                    color: N ? "atomicBase.error.main" : null
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(j(`status.account.${r}`))
                                }
                            })]
                        }), T && (0, A.jsxs)(Ce.Ay, {
                            sm: 9,
                            item: !0,
                            container: !0,
                            justifyContent: "flex-end",
                            alignItems: "center",
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(j(`transfer.funds.${null==i?void 0:i.toLowerCase()}.label`) + (p ? `(${j(p)})` : ""))
                                }
                            }), (0, A.jsx)(d.A, {
                                sx: {
                                    height: 20,
                                    mx: .5
                                },
                                children: (0, A.jsx)(Te.A, {
                                    fontSize: "small",
                                    sx: {
                                        color: N ? "atomicBase.error.main" : "common.brightGreen"
                                    }
                                })
                            }), (0, A.jsx)(d.A, {
                                variant: u.dL.H14_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(j(`transfer.funds.${null==x?void 0:x.toLowerCase()}.label`) + (g ? `(${j(g)})` : ""))
                                }
                            })]
                        })]
                    })]
                })
            }
            const _e = {
                    [I.v2.DEPOSIT]: "deposit.recent.deposit",
                    [I.v2.WITHDRAWAL]: "withdrawal.recent.withdrawal",
                    [I.v2.TRANSFER]: "transfer.funds.label"
                },
                Le = {
                    [I.v2.DEPOSIT]: "deposit.no.deposit",
                    [I.v2.WITHDRAWAL]: "withdrawal.no.withdrawal",
                    [I.v2.TRANSFER]: "transfer.funds.pre.fund"
                },
                He = 20;

            function Ie({
                actionType: t,
                currencyStatic: n,
                items: a
            }) {
                const i = (0, y.A)(),
                    {
                        t: s
                    } = (0, c.Bd)(),
                    l = (0, S.A)(i.breakpoints.down("md")),
                    r = a && a.length > He ? a.slice(0, He) : a;
                return (0, A.jsx)(Ce.Ay, {
                    "data-test-id": `funds-${t}-recent-transactions`,
                    container: !0,
                    sx: {
                        display: l ? "none" : "flex",
                        flexDirection: "column",
                        pl: 2.5
                    },
                    children: null != r && r.length ? (0, A.jsxs)(A.Fragment, {
                        children: [(0, A.jsx)(Ce.Ay, {
                            item: !0,
                            sx: {
                                marginBottom: "10px"
                            },
                            children: (0, A.jsx)(d.A, {
                                "data-test-id": `funds-${t}-recent-transactions-title`,
                                variant: u.dL.H20_BOLD_UP,
                                sx: i.mixins.MainFont,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(s(`${_e[t]}`))
                                }
                            })
                        }), (0, A.jsx)(Ce.Ay, {
                            "data-test-id": `funds-${t}-recent-transactions-records`,
                            item: !0,
                            container: !0,
                            children: (0, A.jsx)("div", {
                                style: {
                                    overflowY: "auto",
                                    maxHeight: "400px",
                                    width: "100%"
                                },
                                children: r.map(((a, i) => (0, A.jsx)(Ne, Object.assign({}, a, {
                                    currencyStatic: n,
                                    actionType: t
                                }), i)))
                            })
                        })]
                    }) : (0, A.jsx)(N.A, {
                        sx: {
                            alignItems: "center",
                            border: "1px solid",
                            borderColor: "grey.400",
                            display: "flex",
                            height: 400,
                            justifyContent: "center"
                        },
                        children: (0, A.jsx)(d.A, {
                            "data-test-id": "funds-payment-out-placeholder",
                            variant: u.dL.H18_BOLD,
                            sx: {
                                color: "grey.600"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(s(Le[t]))
                            }
                        })
                    })
                })
            }
            var we = a(84313),
                Me = a(41900),
                De = a.n(Me);

            function Ee({
                onClose: t,
                onScan: n
            }) {
                const {
                    t: a
                } = (0, c.Bd)(), {
                    isCameraGranted: i,
                    onLoadedMetaData: s,
                    videoRef: l
                } = function({
                    onClose: t,
                    onScan: n
                }) {
                    const [a, i] = (0, _.useState)(!1), s = (0, _.useRef)(document.createElement("canvas")), l = (0, _.useRef)(), r = (0, _.useRef)(null), o = (0, _.useCallback)((async () => {
                        try {
                            l.current = await navigator.mediaDevices.getUserMedia({
                                video: {
                                    facingMode: "environment"
                                }
                            }), r.current && (r.current.srcObject = l.current), i(!0)
                        } catch (t) {
                            console.error(t)
                        }
                    }), []), d = (0, _.useCallback)((async () => {
                        try {
                            var t;
                            null == (t = l.current) || t.getTracks().forEach((t => {
                                t.stop()
                            })), i(!1)
                        } catch (n) {
                            console.error(n)
                        }
                    }), []);
                    (0, _.useEffect)((() => (o(), () => {
                        d()
                    })), [o, d]), (0, _.useEffect)((() => {
                        let i;
                        return a && (i = setInterval((() => {
                            var a, i;
                            const l = r.current,
                                o = s.current,
                                d = o.getContext("2d");
                            o.height = null != (a = null == l ? void 0 : l.videoHeight) ? a : 100, o.width = null != (i = null == l ? void 0 : l.videoWidth) ? i : 100, l && (null == d || d.drawImage(l, 0, 0, o.width, o.height));
                            const u = null == d ? void 0 : d.getImageData(0, 0, o.width, o.height),
                                c = null != u && u.data ? De()(null == u ? void 0 : u.data, null == u ? void 0 : u.width, null == u ? void 0 : u.height, {
                                    inversionAttempts: "dontInvert"
                                }) : null;
                            c && (n(c.data), t())
                        }), 1e3)), () => {
                            clearInterval(i)
                        }
                    }), [a, t, n]);
                    const u = (0, _.useCallback)((t => {
                        t.target.play()
                    }), []);
                    return {
                        isCameraGranted: a,
                        onLoadedMetaData: u,
                        videoRef: r
                    }
                }({
                    onClose: t,
                    onScan: n
                });
                return (0, A.jsxs)(N.A, {
                    "data-test-id": "funds-qr-scanner",
                    sx: {
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        padding: 5,
                        position: "relative"
                    },
                    children: [(0, A.jsx)(je.A, {
                        "data-test-id": "dialogue-close",
                        onClick: t,
                        sx: {
                            position: "absolute",
                            top: 5,
                            right: 5
                        },
                        children: (0, A.jsx)(we.A, {})
                    }), (0, A.jsx)(d.A, {
                        "data-test-id": "funds-qr-scanner-title",
                        sx: {
                            marginBottom: 1
                        },
                        variant: u.dL.CAPTION_23_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(a("qrscanner.scanqr"))
                        }
                    }), (0, A.jsx)("video", {
                        "data-test-id": "funds-qr-scanner-video",
                        onLoadedMetadata: s,
                        ref: l,
                        style: {
                            maxWidth: "500px",
                            display: i ? "block" : "none"
                        }
                    }), (0, A.jsx)(d.A, {
                        "data-test-id": "funds-qr-scanner-help",
                        sx: {
                            marginTop: 1
                        },
                        variant: u.dL.H14,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(a("qrscanner.help"))
                        }
                    })]
                })
            }

            function Oe({
                firstHeader: t,
                firstList: n,
                secondHeader: a,
                secondList: i,
                selectCurrency: s,
                selectedCurrency: l,
                listsFiatDisplayed: r = !0,
                listsCryptoDisplayed: o = !0
            }) {
                const {
                    t: u
                } = (0, c.Bd)(), x = (0, y.A)(), f = (0, S.A)(x.breakpoints.down("md")), {
                    selectedCurrencyElement: p
                } = function() {
                    const t = (0, _.useRef)(null);
                    return (0, _.useEffect)((() => {
                        var n;
                        null == t || null == (n = t.current) || n.scrollIntoView()
                    }), []), {
                        selectedCurrencyElement: t
                    }
                }();
                return (0, A.jsxs)(N.A, {
                    "data-test-id": "funds-currencies-list",
                    sx: Object.assign({}, x.mixins.fundsCurrencyListContainer, {
                        position: "relative",
                        display: `${f?l&&"none":"block"}`,
                        width: `${f?!l&&1:.3}`,
                        height: f ? "inherit" : 400
                    }),
                    children: [(0, A.jsx)(N.A, {
                        sx: x.mixins.fundsCurrencyListItem,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(u(`ccy.label.${t}`))
                        }
                    }), r && n && n.map((t => (0, A.jsxs)(N.A, {
                        ref: t.currencyName === l ? p : null,
                        sx: Object.assign({}, x.mixins.fundsCurrencyListItem, {
                            backgroundColor: `${t.currencyName===l?x.palette.background.selectedCurrency:x.palette.background.currencyItem}`
                        }),
                        onClick: () => s(t.currencyName),
                        children: [(0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: 30,
                                maxHeight: 30,
                                mr: 2
                            },
                            image: t.currencyImg
                        }), (0, A.jsx)(d.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(u(`ccy.label.${t.currencyName}`))
                            }
                        })]
                    }, t.currencyName))), (0, A.jsx)(N.A, {
                        sx: x.mixins.fundsCurrencyListItem,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(u(`ccy.label.${a}`))
                        }
                    }), o && i && i.map((t => (0, A.jsxs)(N.A, {
                        ref: t.currencyName === l ? p : null,
                        sx: Object.assign({}, x.mixins.fundsCurrencyListItem, {
                            backgroundColor: `${t.currencyName===l?x.palette.background.selectedCurrency:x.palette.background.currencyItem}`
                        }),
                        onClick: () => s(t.currencyName),
                        children: [(0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: 30,
                                maxHeight: 30,
                                mr: 2
                            },
                            image: t.currencyImg
                        }), (0, A.jsx)(d.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(u(`ccy.label.${t.currencyName}`))
                            }
                        })]
                    }, t.currencyName)))]
                })
            }
            var ke = a(9316),
                Be = a.n(ke);

            function Re({
                i18nKey: t
            }) {
                const n = (0, y.A)(),
                    {
                        t: a
                    } = (0, c.Bd)();
                return (0, A.jsx)(N.A, {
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
                    children: (0, A.jsx)(d.A, {
                        variant: u.dL.H18_BOLD,
                        sx: n.mixins.backgroundMessage,
                        dangerouslySetInnerHTML: {
                            __html: Be()(m.NN.sanitizeHtml(a(t)))
                        }
                    })
                })
            }
            const ze = (0, _.createContext)(null);
            var Fe = a(40985),
                Pe = a(43163);

            function Ve({
                selectedCurrency: t,
                isDigitalCoin: n
            }) {
                const {
                    t: a
                } = (0, c.Bd)(), i = (0, s.GV)(l.Wu), r = (0, s.GV)(l.P5), o = (0, s.GV)(V.j$), u = (0, s.GV)(P.Wb), {
                    dialogContent: x
                } = function({
                    selectedDepositMethod: t,
                    isDigitalCoin: n,
                    selectedCurrency: a,
                    depositMetaData: i,
                    currencyStatic: s,
                    brand: r
                }) {
                    const {
                        t: o
                    } = (0, c.Bd)();
                    return {
                        dialogContent: (0, _.useMemo)((() => {
                            var d, u, c, m, x, f, y, p;
                            let g = t;
                            var h, b;
                            if (g || a && null != i && null != (h = i.depositMethods) && null != (h = h[a]) && h[0] && (g = (0, l.f4)(null == i || null == (b = i.depositMethods) || null == (b = b[a]) || null == (b = b[0]) ? void 0 : b.value)), n || !g) return o("depositcash.instructions.nofees", {
                                brand: r
                            });
                            const A = a && (null == i ? void 0 : i.depositMethods[a].find((t => t.value === g))),
                                {
                                    feeAbs: v,
                                    feePer: S,
                                    symbol: j
                                } = {
                                    feeAbs: null == A ? void 0 : A.depositFeeAbs,
                                    feePer: null == A ? void 0 : A.depositFeePer,
                                    symbol: a && (null == s ? void 0 : s.currencies[a].symbol)
                                };
                            switch (g) {
                                case I.Tn.BANK_WIRE:
                                    return o("depositcash.BANK_WIRE.instructions", {
                                        brand: r
                                    });
                                case I.Tn.CHE_BANK_TRANSFER:
                                    return o("depositcash.FULL.instructions", {
                                        brand: r,
                                        cheDepositFeeDepositFeeAbs: null != (d = null == i ? void 0 : i.depositFeesMsgArgs[0]) ? d : "",
                                        cheDepositFeeDepositFeePer: null != (u = null == i ? void 0 : i.depositFeesMsgArgs[1]) ? u : "",
                                        sepaDepositFeeDepositFeeAbs: null != (c = null == i ? void 0 : i.depositFeesMsgArgs[2]) ? c : "",
                                        sepaDepositFeeDepositFeePer: null != (m = null == i ? void 0 : i.depositFeesMsgArgs[3]) ? m : "",
                                        zipzapGBPDepositFeeDepositFeeAbs: null != (x = null == i ? void 0 : i.depositFeesMsgArgs[4]) ? x : "",
                                        zipzapGBPDepositFeeDepositFeePer: null != (f = null == i ? void 0 : i.depositFeesMsgArgs[5]) ? f : "",
                                        zipzapUSDDepositFeeDepositFeeAbs: null != (y = null == i ? void 0 : i.depositFeesMsgArgs[6]) ? y : "",
                                        zipzapUSDDepositFeeDepositFeePer: null != (p = null == i ? void 0 : i.depositFeesMsgArgs[7]) ? p : ""
                                    });
                                default:
                                    return S && v && v > 0 && S > 0 ? o("depositcash.instructions.hasfees", {
                                        brand: r
                                    }) : v && v > 0 ? o("depositcash.instructions.hasAbsfees", {
                                        brand: r,
                                        currency: null != a ? a : "",
                                        symbol: j,
                                        feeAbs: v
                                    }) : S && S > 0 ? o("depositcash.instructions.hasPerfees", {
                                        brand: r,
                                        name: a,
                                        feePer: 100 * S
                                    }) : 0 === S && 0 === v ? o("depositcash.instructions.nofees", {
                                        brand: r
                                    }) : ""
                            }
                        }), [t, n, a, null == i ? void 0 : i.depositMethods, null == i ? void 0 : i.depositFeesMsgArgs, null == s ? void 0 : s.currencies, o, r])
                    }
                }({
                    selectedDepositMethod: i,
                    isDigitalCoin: n,
                    selectedCurrency: t,
                    depositMetaData: r,
                    currencyStatic: o,
                    brand: u
                });
                return (0, A.jsxs)(A.Fragment, {
                    children: [(0, A.jsx)(d.A, {
                        "data-test-id": "dialogue-body",
                        sx: {
                            wordBreak: "break-word"
                        },
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(x)
                        }
                    }), n && (0, A.jsx)(d.A, {
                        "data-test-id": "dialog-crypto-label",
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(a("deposit.body.instructions"))
                        }
                    }), n && t !== F.$X.STR && t !== F.$X.XRP && (0, A.jsx)(d.A, {
                        "data-test-id": "dialog-additional-crypto-label",
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(a("deposit.body.notes"))
                        }
                    })]
                })
            }

            function Ue({
                selectedCurrency: t
            }) {
                const {
                    t: n
                } = (0, c.Bd)(), a = (0, s.GV)(l.EM), i = (0, s.GV)(l.YO), r = (0, s.GV)(l.SJ), o = (0, s.GV)(l.d), {
                    key: u,
                    options: x
                } = function(t, n, a, i, s) {
                    return (0, _.useMemo)((() => {
                        if (i && s) {
                            let s = n;
                            if (!n) {
                                var r, o;
                                const n = null == a ? void 0 : a.filter((t => t.ccy === i))[0];
                                null != t && null != (r = t.banks) && null != (r = r[i]) && r[null != (o = null == n ? void 0 : n.id) ? o : ""] && (s = n)
                            }
                            var d, u, c, m, x, f, y, p, g, h, b, A;
                            if (s) return {
                                key: `withdrawcash.instructions.${(0,l.OV)(s.class)}.${i}`,
                                options: {
                                    feeAbs: null != (d = null == t || null == (u = t.banks[i]) || null == (u = u[null != (c = null == (m = s) ? void 0 : m.id) ? c : ""]) ? void 0 : u.feeAbs) ? d : 0,
                                    feePer: null != (x = null == t || null == (f = t.banks[i]) || null == (f = f[null != (y = null == (p = s) ? void 0 : p.id) ? y : ""]) ? void 0 : f.feePer) ? x : 0,
                                    selectedCurrency: i,
                                    min: null != (g = null == t || null == (h = t.banks[i]) || null == (h = h[null != (b = null == (A = s) ? void 0 : A.id) ? b : ""]) ? void 0 : h.min) ? g : 0
                                }
                            }
                        }
                        return {
                            key: "withdrawcash.instructions"
                        }
                    }), [s, i, n, a, null == t ? void 0 : t.banks])
                }(a, i, r, t, o);
                return (0, A.jsxs)(Ce.Ay, {
                    container: !0,
                    flexDirection: "column",
                    children: [o === I.Tn.BANK && (0, A.jsx)(Ce.Ay, {
                        sm: 12,
                        item: !0,
                        children: (0, A.jsx)(d.A, {
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(n("withdrawcash.main.instructions"))
                            }
                        })
                    }), (0, A.jsx)(Ce.Ay, {
                        sm: 12,
                        item: !0,
                        children: (0, A.jsx)(d.A, {
                            sx: {
                                wordBreak: "break-word"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(n([u, "withdrawcash.instructions"], x))
                            }
                        })
                    })]
                })
            }

            function Ge({
                isDialogOpen: t,
                closeDialog: n,
                selectedCurrency: a,
                fundsAction: i,
                isDigitalCoin: s
            }) {
                var l;
                const {
                    t: r
                } = (0, c.Bd)(), {
                    getDialogContentFromFundsAction: o,
                    titles: x
                } = function(t, n) {
                    const a = {
                        [I.v2.DEPOSIT]: "nav.label.deposit",
                        [I.v2.WITHDRAWAL]: "nav.label.withdraw"
                    };
                    return {
                        getDialogContentFromFundsAction: (0, _.useCallback)((a => {
                            switch (a) {
                                case I.v2.DEPOSIT:
                                    return (0, A.jsx)(Ve, {
                                        selectedCurrency: n,
                                        isDigitalCoin: t
                                    });
                                case I.v2.WITHDRAWAL:
                                    return (0, A.jsx)(Ue, {
                                        selectedCurrency: n
                                    });
                                default:
                                    return (0, A.jsx)(N.A, {})
                            }
                        }), [t, n]),
                        titles: a
                    }
                }(s, a);
                return (0, A.jsxs)(Fe.A, {
                    "aria-labelledby": "funds-payment-in-info-dialog",
                    open: t,
                    onClose: n,
                    children: [(0, A.jsx)(Ce.Ay, {
                        container: !0,
                        justifyContent: "flex-end",
                        sx: {
                            fontWeight: "bold"
                        },
                        children: (0, A.jsx)(je.A, {
                            "data-test-id": "dialogue-close",
                            onClick: n,
                            children: (0, A.jsx)(we.A, {})
                        })
                    }), (0, A.jsx)(Ce.Ay, {
                        container: !0,
                        justifyContent: "center",
                        children: (0, A.jsx)(Pe.A, {
                            sx: {
                                margin: 0
                            },
                            children: (0, A.jsx)(d.A, {
                                variant: u.dL.H20_BOLD_UP,
                                "data-test-id": "dialogue-title",
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(r(null != (l = x[i]) ? l : ""))
                                }
                            })
                        })
                    }), (0, A.jsx)(Ce.Ay, {
                        children: o(i)
                    })]
                })
            }

            function $e({
                fiatList: t,
                coinList: n,
                header: a,
                fundsActionType: l,
                transactions: o,
                cryptoSteps: x,
                fiatSteps: f,
                isVerificationMessageRequired: p,
                verificationRequiredI18nKey: g,
                selectedCurrency: h,
                setSelectedCurrency: b,
                loadingStatus: v,
                isCcyCryptoSelectionAvailable: C,
                isCcyFiatSelectionAvailable: T,
                isCcyListHidden: L = !1,
                isDigitalCoin: H,
                withScanner: w = !1,
                hideActionModalHint: M = !1
            }) {
                const D = (0, y.A)(),
                    E = (0, S.A)(D.breakpoints.down("md")),
                    [O, k] = (0, _.useState)(!1),
                    B = (0, s.GV)(V.j$),
                    R = (0, s.GV)(r.$u),
                    z = (0, s.GV)(P.wc),
                    F = (null == R ? void 0 : R.betaFeatures) && (null == R ? void 0 : R.betaFeatureList.includes("TRP_UI_DEPOSIT")),
                    {
                        t: U
                    } = (0, c.Bd)(),
                    {
                        setScannedData: $,
                        toggleScanner: W,
                        showScanner: K
                    } = (0, J.JS)(ze),
                    X = (0, _.useCallback)((() => {
                        k((t => !t))
                    }), [k]),
                    q = (0, _.useMemo)((() => p ? (0, A.jsx)(Re, {
                        i18nKey: g
                    }) : h ? H ? x : f : (F || z) && l === I.v2.DEPOSIT ? (0, A.jsx)(G.A, {
                        componentName: "Deposits",
                        id: "deposits-id",
                        assetPath: "/travelrule"
                    }, "deposits-id") : (0, A.jsx)(Ie, {
                        actionType: l,
                        currencyStatic: B,
                        items: o
                    })), [p, g, h, H, x, f, l, B, o, z, F]);
                return (0, A.jsx)(j.A, {
                    "data-test-id": `funds-tab-${l}`,
                    sx: {
                        marginTop: 4,
                        borderRadius: 0
                    },
                    children: (0, A.jsxs)(i.qH, {
                        loadingStatus: v,
                        children: [w && K && $ && W && (0, A.jsx)(Ee, {
                            onClose: W,
                            onScan: $
                        }), (0, A.jsxs)(N.A, {
                            "data-test-id": "funds-tab-header",
                            sx: Object.assign({
                                color: "common.headerTitle",
                                display: K ? "none" : "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                p: "10px 20px"
                            }, D.mixins.fundsPaymentHeader),
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": "funds-tab-header-title",
                                variant: u.dL.BODY_18_MEDIUM_UP,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(U(a))
                                }
                            }), h && !M && (0, A.jsxs)(A.Fragment, {
                                children: [(0, A.jsx)(je.A, {
                                    size: "small",
                                    sx: {
                                        p: 0,
                                        color: "common.emailButtonText"
                                    },
                                    onClick: X,
                                    children: (0, A.jsx)(Se.A, {})
                                }), (0, A.jsx)(Ge, {
                                    isDialogOpen: O,
                                    closeDialog: X,
                                    selectedCurrency: h,
                                    isDigitalCoin: H,
                                    fundsAction: l
                                })]
                            })]
                        }), (0, A.jsxs)(N.A, {
                            sx: Object.assign({
                                display: K ? "none" : "flex",
                                minHeight: 450,
                                padding: E ? "10px 0" : "20px",
                                justifyContent: L ? "center" : "space-between"
                            }, D.mixins.fundsPaymentContainer),
                            children: [!L && (0, A.jsx)(Oe, {
                                firstHeader: "fiatgroup",
                                firstList: t,
                                secondHeader: "cryptogroup",
                                secondList: n,
                                selectCurrency: b,
                                selectedCurrency: h,
                                listsFiatDisplayed: T,
                                listsCryptoDisplayed: C
                            }), (0, A.jsx)(N.A, {
                                sx: {
                                    padding: E ? "8px 0" : "0 0 0 20px",
                                    width: `${E?h&&1:.7}`
                                },
                                children: q
                            })]
                        })]
                    })
                })
            }

            function We() {
                const t = function() {
                    var t;
                    const n = (0, s.jL)(),
                        [a, i] = (0, _.useState)(!1),
                        o = (0, s.GV)(l.Ur),
                        d = (0, s.GV)(l.P5),
                        u = (0, s.GV)(U.e2),
                        c = (0, s.GV)(l.Wu),
                        m = (0, s.GV)(V.j$),
                        x = (0, s.GV)(l.oW),
                        f = (0, s.GV)(r.T0),
                        y = (0, s.GV)(r.$u),
                        p = (0, s.GV)(P.wc),
                        g = (null == y ? void 0 : y.betaFeatures) && (null == y ? void 0 : y.betaFeatureList.includes("TRP_UI_DEPOSIT")),
                        h = (0, _.useCallback)((async () => {
                            var t, a;
                            await Promise.all([n((0, l.ij)({
                                accountGroupUuid: null != (t = null == f ? void 0 : f.uuid) ? t : ""
                            })), n((0, U.v$)({
                                filter: {
                                    type: z.eI.DEPOSIT,
                                    accountGroupUuid: null != (a = null == f ? void 0 : f.uuid) ? a : ""
                                }
                            }))])
                        }), [n, f]),
                        {
                            selectedCurrency: b,
                            setSelectedCurrency: v,
                            loadingStatus: S,
                            isVerificationMessageRequired: j,
                            isDigitalCoin: C
                        } = ve({
                            currencyStatic: m,
                            transactions: u,
                            requestsToLoad: h
                        }),
                        T = (0, _.useMemo)((() => {
                            var t;
                            return !d || null != f && null != (t = f.ownerProfile) && t.isCustodyOnly ? [] : d.fiatStrings.map((t => {
                                const n = null == m ? void 0 : m.currencies[t];
                                return {
                                    currencyName: t,
                                    currencyImg: n ? w.zH.getCcyIconUrl(t, n) : "/images/currencies/default.svg"
                                }
                            }))
                        }), [null == m ? void 0 : m.currencies, d, null == f || null == (t = f.ownerProfile) ? void 0 : t.isCustodyOnly]),
                        N = (0, _.useMemo)((() => d ? d.coinStrings.map((t => {
                            const n = t === F.$X.USDT_ERC20 ? F.$X.USDT : t,
                                a = null == m ? void 0 : m.currencies[n];
                            return {
                                currencyName: n,
                                currencyImg: a ? w.zH.getCcyIconUrl(n, a) : "/images/currencies/default.svg"
                            }
                        })) : []), [null == m ? void 0 : m.currencies, d]),
                        L = (0, _.useMemo)((() => {
                            var t, n, a;
                            return !b || C ? {} : {
                                depositMethod: c,
                                feeAbs: null == d || null == (t = d.depositMethods[b].find((t => t.value === I.Tn.BANK_WIRE))) ? void 0 : t.depositFeeAbs,
                                feePer: null == d || null == (n = d.depositMethods[b].find((t => t.value === I.Tn.BANK_WIRE))) ? void 0 : n.depositFeePer,
                                symbol: null == m || null == (a = m.currencies[b]) ? void 0 : a.symbol
                            }
                        }), [m, d, C, b, c]),
                        H = (0, _.useCallback)((() => {
                            i((t => !t))
                        }), [i]),
                        M = (0, _.useMemo)((() => b ? g || p ? (0, A.jsx)(G.A, {
                            componentName: "Deposit",
                            id: "deposit-id",
                            context: b,
                            assetPath: "/travelrule",
                            storesToClearBeforeUnmount: ["coinAddress"]
                        }, "deposit-id") : (0, A.jsx)(Y, {
                            currency: b,
                            currencyStatic: m
                        }) : null), [b, m, p, g]),
                        D = !(null == o || !o.isDepositFiatEnabled || null == o || !o.isVerified),
                        E = (0, _.useMemo)((() => b && (0, A.jsx)(he, {
                            currency: b,
                            isCcyFiatSelectionAvailable: D
                        })), [b, D]),
                        O = !!(null != o && o.isDepositEnabled && null != o && o.isDepositCryptoEnabled && null != o && o.isVerified),
                        k = !(null != o && o.jurisdiction);
                    return {
                        coinList: N,
                        fiatList: T,
                        isDigitalCoin: C,
                        isCcyFiatSelectionAvailable: D,
                        isCcyCryptoSelectionAvailable: O,
                        isVerificationMessageRequired: j,
                        isHelpModalOpen: a,
                        onToggleHelpModal: H,
                        paymentInModalInfo: L,
                        setSelectedCurrency: v,
                        selectedCurrency: b,
                        loadingStatus: S,
                        cryptoSteps: M,
                        fiatSteps: E,
                        transactions: u,
                        isCcyListHidden: k,
                        showActionModalHint: x
                    }
                }();
                return (0, A.jsx)($e, {
                    fiatList: t.fiatList,
                    coinList: t.coinList,
                    header: "nav.label.deposit",
                    fundsActionType: I.v2.DEPOSIT,
                    transactions: t.transactions,
                    cryptoSteps: t.cryptoSteps,
                    fiatSteps: t.fiatSteps,
                    isVerificationMessageRequired: t.isVerificationMessageRequired,
                    verificationRequiredI18nKey: "kyc.warning.deposit.text",
                    selectedCurrency: t.selectedCurrency,
                    setSelectedCurrency: t.setSelectedCurrency,
                    loadingStatus: t.loadingStatus,
                    isCcyFiatSelectionAvailable: t.isCcyFiatSelectionAvailable,
                    isCcyCryptoSelectionAvailable: t.isCcyCryptoSelectionAvailable,
                    isDigitalCoin: t.isDigitalCoin,
                    isCcyListHidden: t.isCcyListHidden,
                    hideActionModalHint: !t.showActionModalHint
                })
            }
            const Ke = t => {
                    const n = (t => t.replace(/^([A-Z])|[\s-_]+(\w)/g, ((t, n, a) => a ? a.toUpperCase() : n.toLowerCase())))(t);
                    return n.charAt(0).toUpperCase() + n.slice(1)
                },
                Xe = (...t) => t.filter(((t, n, a) => Boolean(t) && "" !== t.trim() && a.indexOf(t) === n)).join(" ").trim(),
                qe = t => {
                    for (const n in t)
                        if (n.startsWith("aria-") || "role" === n || "title" === n) return !0
                };
            var Ye = {
                xmlns: "http://www.w3.org/2000/svg",
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round"
            };
            const Je = (0, _.forwardRef)((({
                    color: t = "currentColor",
                    size: n = 24,
                    strokeWidth: a = 2,
                    absoluteStrokeWidth: i,
                    className: s = "",
                    children: l,
                    iconNode: r,
                    ...o
                }, d) => (0, _.createElement)("svg", {
                    ref: d,
                    ...Ye,
                    width: n,
                    height: n,
                    stroke: t,
                    strokeWidth: i ? 24 * Number(a) / Number(n) : a,
                    className: Xe("lucide", s),
                    ...!l && !qe(o) && {
                        "aria-hidden": "true"
                    },
                    ...o
                }, [...r.map((([t, n]) => (0, _.createElement)(t, n))), ...Array.isArray(l) ? l : [l]]))),
                Qe = ((t, n) => {
                    const a = (0, _.forwardRef)((({
                        className: a,
                        ...i
                    }, s) => {
                        return (0, _.createElement)(Je, {
                            ref: s,
                            iconNode: n,
                            className: Xe(`lucide-${l=Ke(t),l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${t}`, a),
                            ...i
                        });
                        var l
                    }));
                    return a.displayName = Ke(t), a
                })("circle-alert", [
                    ["circle", {
                        cx: "12",
                        cy: "12",
                        r: "10",
                        key: "1mglay"
                    }],
                    ["line", {
                        x1: "12",
                        x2: "12",
                        y1: "8",
                        y2: "12",
                        key: "1pkeuh"
                    }],
                    ["line", {
                        x1: "12",
                        x2: "12.01",
                        y1: "16",
                        y2: "16",
                        key: "4dfq90"
                    }]
                ]);
            var Ze = a(57152);
            var et = a(6698),
                tt = a(44881),
                nt = a(23981),
                at = a(95915),
                it = a(80736);
            let st = function(t) {
                return t.EXCEED = "EXCEED", t.API_ERROR = "API_ERROR", t.RESTRICTED = "RESTRICTED", t.INSUFFICIENT_FUNDS = "InsufficientFundsException", t.USER_ACTIVITY_RESTRICTED = "UserActivityRestrictedException", t.TRANSFER_RESTRICTED = "ProhibitTransferException", t.MAINTENANCE = "MaintenanceException", t.CONTACT_ADMIN = "CONTACT_ADMIN", t.MEGA_EXCEPTION = "MegaException", t
            }({});
            var lt = a(10892);
            const rt = () => {
                    const [t, n] = (0, _.useState)({
                        open: !1,
                        message: "",
                        severity: "info",
                        autoHideDuration: 3e3
                    }), a = () => {
                        n((t => Object.assign({}, t, {
                            open: !1
                        })))
                    };
                    return {
                        show: (t, a) => {
                            n({
                                open: !0,
                                message: t,
                                severity: (null == a ? void 0 : a.severity) || "info",
                                autoHideDuration: (null == a ? void 0 : a.autoHideDuration) || 3e3
                            })
                        },
                        toastJsx: (0, A.jsx)(lt.A, {
                            open: t.open,
                            autoHideDuration: t.autoHideDuration,
                            onClose: a,
                            anchorOrigin: {
                                vertical: "top",
                                horizontal: "center"
                            },
                            children: (0, A.jsx)(Ze.A, {
                                onClose: a,
                                severity: t.severity,
                                sx: {
                                    width: "100%"
                                },
                                children: t.message
                            })
                        })
                    }
                },
                ot = {
                    25: 25,
                    50: 50,
                    75: 75,
                    100: 100
                };

            function dt({
                balances: t,
                currency: n,
                currencyStatic: a,
                isDigitalCoin: i,
                isBetweenSubaccounts: o,
                isTransferBetweenAccountAvailable: x,
                transferMetaData: f,
                onSuccessRequest: p,
                getTransferHistory: g
            }) {
                var b, v, j;
                const {
                    t: C
                } = (0, c.Bd)(), L = (0, y.A)(), H = (0, S.A)(L.breakpoints.down("md")), M = (0, s.GV)(r.Jt), D = (0, s.GV)(r.T0), E = (0, s.GV)(r.U$), O = (0, s.GV)(r.qp), {
                    setValue: k,
                    getValues: B,
                    control: R,
                    formState: {
                        isValid: z
                    }
                } = (0, ie.xW)(), {
                    show: F,
                    toastJsx: P
                } = rt(), {
                    amountValidation: V,
                    errorMessage: U,
                    formLoading: G,
                    onTransferFormInputChange: $,
                    onSubmit: K,
                    transferFrom: X,
                    transferTo: q,
                    transferFromAccount: Y,
                    transferToAccount: Q,
                    transferFromAccountItems: Z,
                    transferAmount: ee,
                    transferFromItems: te,
                    transferFundsInputPlaceholder: ne
                } = function({
                    balances: t,
                    currency: n,
                    currencyStatic: a,
                    isDigitalCoin: i,
                    isBetweenSubaccounts: o,
                    transferMetaData: d,
                    onSuccessRequest: u,
                    userCurrentSubaccount: m,
                    subaccounts: x,
                    isMarginTradingEnabled: f,
                    getTransferHistory: y,
                    isTransferBetweenAccountAvailable: p,
                    show: g
                }) {
                    var h;
                    const b = (0, s.jL)(),
                        {
                            t: A
                        } = (0, c.Bd)(),
                        {
                            getMarginTradeInfo: v
                        } = (0, J.KU)(),
                        {
                            watch: S,
                            reset: j,
                            setValue: C,
                            setFocus: T
                        } = (0, ie.xW)(),
                        {
                            transferFrom: N,
                            transferTo: L,
                            transferFromAccount: H,
                            transferToAccount: M,
                            transferAmount: D,
                            percentControls: E
                        } = S(),
                        [O, k] = (0, _.useState)(0),
                        [B, R] = (0, _.useState)(null),
                        [z, F] = (0, _.useState)(!1),
                        P = (0, _.useMemo)((() => {
                            var n, a;
                            return null != (n = null == (a = t.find((t => t.name === N))) ? void 0 : a.value) ? n : "0"
                        }), [t, N]),
                        V = (0, _.useMemo)((() => {
                            var n;
                            return (null == t || null == (n = t.find((t => "AVAILABLE" === (null == t ? void 0 : t.name)))) ? void 0 : n.value) || 0
                        }), [t]),
                        U = (0, _.useCallback)((() => {
                            C("percentControls", 0)
                        }), [C]),
                        G = (0, _.useMemo)((() => {
                            var t, s;
                            return `${w.DW.currencySymbol("",0,null!=(t=null==a||null==(s=a.currencies)||null==(s=s[n])?void 0:s.decimals)?t:i?8:2)}-${P}`
                        }), [n, a, i, P]),
                        $ = (0, _.useMemo)((() => o ? [{
                            textKey: "transfer.funds.available.label",
                            value: I.zX.AVAILABLE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.AVAILABLE))
                        }] : [{
                            textKey: "transfer.funds.available.label",
                            value: I.zX.AVAILABLE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.AVAILABLE))
                        }, {
                            textKey: "transfer.funds.exchange.label",
                            value: I.zX.EXCHANGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.EXCHANGE))
                        }, {
                            textKey: "transfer.funds.brokerage.label",
                            value: I.zX.BROKERAGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.BROKERAGE))
                        }, {
                            textKey: "transfer.funds.leverage.label",
                            value: I.zX.LEVERAGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.LEVERAGE))
                        }, {
                            textKey: "transfer.funds.margin_long.label",
                            value: I.zX.MARGIN,
                            disabled: !f || !(null != d && d.balanceTypes.includes(I.zX.MARGIN))
                        }, {
                            textKey: "transfer.funds.custody.label",
                            value: I.zX.CUSTODY,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.CUSTODY))
                        }]), [o, f, d]),
                        K = (0, _.useMemo)((() => o ? [{
                            textKey: "transfer.funds.available.label",
                            value: I.zX.AVAILABLE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.AVAILABLE))
                        }] : [{
                            textKey: "transfer.funds.available.label",
                            value: I.zX.AVAILABLE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.AVAILABLE)) || N === I.zX.AVAILABLE
                        }, {
                            textKey: "transfer.funds.exchange.label",
                            value: I.zX.EXCHANGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.EXCHANGE)) || N === I.zX.EXCHANGE || N === I.zX.BROKERAGE || N === I.zX.LEVERAGE || N === I.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.brokerage.label",
                            value: I.zX.BROKERAGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.BROKERAGE)) || N === I.zX.EXCHANGE || N === I.zX.BROKERAGE || N === I.zX.LEVERAGE
                        }, {
                            textKey: "transfer.funds.leverage.label",
                            value: I.zX.LEVERAGE,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.LEVERAGE)) || N === I.zX.EXCHANGE || N === I.zX.BROKERAGE || N === I.zX.LEVERAGE || N === I.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.margin_long.label",
                            value: I.zX.MARGIN,
                            disabled: !f || !(null != d && d.balanceTypes.includes(I.zX.MARGIN)) || N === I.zX.AVAILABLE || N === I.zX.EXCHANGE || N === I.zX.LEVERAGE || N === I.zX.MARGIN
                        }, {
                            textKey: "transfer.funds.custody.label",
                            value: I.zX.CUSTODY,
                            disabled: !(null != d && d.balanceTypes.includes(I.zX.CUSTODY)) || N === I.zX.CUSTODY || N === I.zX.EXCHANGE || N === I.zX.LEVERAGE || N === I.zX.MARGIN || N === I.zX.BROKERAGE
                        }]), [N, d, o, f]),
                        X = (0, _.useMemo)((() => {
                            var t, n, a;
                            return [{
                                additionalTextKey: null != (t = null == m ? void 0 : m.ownerName) ? t : "",
                                textKey: null != (n = null == m ? void 0 : m.name) ? n : "",
                                value: null != (a = null == m ? void 0 : m.uuid) ? a : "",
                                disabled: !(!m || null != d && d.balanceTypes.includes(I.zX.AVAILABLE))
                            }]
                        }), [d, m]),
                        q = (0, _.useMemo)((() => o && x ? null == x ? void 0 : x.filter((t => t.uuid !== (null == m ? void 0 : m.uuid))).map((t => ({
                            additionalTextKey: t.ownerName,
                            textKey: t.name,
                            value: t.uuid,
                            disabled: !t
                        }))) : []), [o, x, m]);
                    (0, _.useEffect)((() => {
                        "." === (null == D ? void 0 : D[0]) && C("transferAmount", `0${D}`)
                    }), [C, D]), (0, _.useEffect)((() => {
                        if (E && !p) {
                            const t = Number(P.replace(/,/g, "")) * E / 100;
                            C("transferAmount", t.toString())
                        }
                    }), [C, P, E, p]), (0, _.useEffect)((() => {
                        if (E && p) {
                            const t = Number(V.replace(/,/g, "")) * E / 100;
                            C("transferAmount", t.toString())
                        }
                    }), [C, V, E, p]), (0, _.useEffect)((() => {
                        if (!o && N && N === L) {
                            var t;
                            const n = null == (t = $.filter((t => !t.disabled)).filter((t => t.value !== L))) || null == (t = t[0]) ? void 0 : t.value;
                            null == g || g(A("common.exchangeSwitch.sameError")), C("transferTo", n)
                        }
                    }), [C, N, o]), (0, _.useEffect)((() => {
                        if (!o && N && N === L) {
                            var t;
                            const n = null == (t = $.filter((t => !t.disabled)).filter((t => t.value !== N))) || null == (t = t[0]) ? void 0 : t.value;
                            null == g || g(A("common.exchangeSwitch.sameError")), C("transferFrom", n)
                        }
                    }), [C, L, o]), (0, _.useEffect)((() => {
                        j()
                    }), [n, j]);
                    const Y = (0, _.useCallback)((t => !(Number(t) > Number(P.replace(/,/g, ""))) || A("transfer.funds.error.exceed")), [P, A]),
                        Q = (0, _.useCallback)((() => {
                            var t;
                            return F(!0), (p ? W.p.submitTransferFundsHighLevelCrossAccountTransfer({
                                sourceAccountGroupUuid: H,
                                targetAccountGroupUuid: M,
                                amount: D,
                                ccy: n
                            }) : W.p.submitTransferFundsForm({
                                from: N,
                                to: L,
                                amount: D,
                                ccy: n,
                                accountGroupUuid: null != (t = null == m ? void 0 : m.uuid) ? t : ""
                            })).then((() => {
                                F(!1), u(w.BS.FULFILLED), C("transferFrom", ""), C("transferTo", ""), b((0, r.y5)())
                            })).catch((t => {
                                var n;
                                F(!1), k(O + 1);
                                const a = N === I.zX.MARGIN || L === I.zX.MARGIN,
                                    i = null != t && t.data ? t.data : null;
                                if (i && i.status) switch (i.error) {
                                    case st.INSUFFICIENT_FUNDS:
                                        R("transfer.funds.error.exceed");
                                        break;
                                    case st.USER_ACTIVITY_RESTRICTED:
                                        R(a ? "transfer.funds.error.margin.restricted" : null != m && null != (n = m.ownerProfile) && n.isCustodyOnly ? "transfer.funds.error.restricted.custody" : "transfer.funds.error.restricted");
                                        break;
                                    case st.TRANSFER_RESTRICTED:
                                        R("transfer.funds.error.transfer.restricted");
                                        break;
                                    case st.MAINTENANCE:
                                        R("transfer.funds.error.transfer.maintenance");
                                        break;
                                    default:
                                        R("transfer.funds.error.api")
                                } else R("exception.MegaException");
                                O >= 3 && R("exception.MegaException")
                            })).finally((async () => {
                                await Promise.all([y(), v()]), setTimeout((() => {
                                    var t;
                                    b((0, l.B7)(null != (t = null == m ? void 0 : m.uuid) ? t : ""))
                                }), 2e3)
                            }))
                        }), [n, b, O, v, y, u, C, D, N, H, L, M, null == m || null == (h = m.ownerProfile) ? void 0 : h.isCustodyOnly, null == m ? void 0 : m.uuid, p]),
                        Z = (0, _.useCallback)((() => {
                            Q()
                        }), [Q]);
                    return (0, _.useEffect)((() => {
                        N && L && T("transferAmount")
                    }), [T, N, L]), (0, _.useEffect)((() => {
                        var t, n;
                        o && (C("transferFrom", null != (t = null == (n = $.filter((t => !t.disabled))) ? void 0 : n[0].value) ? t : ""), C("transferTo", I.zX.AVAILABLE))
                    }), [o, C, X, $]), (0, _.useEffect)((() => {
                        C("transferAmount", ""), C("percentControls", "")
                    }), [p, C]), {
                        amountValidation: Y,
                        errorMessage: B,
                        formLoading: z,
                        onTransferFormInputChange: U,
                        onSubmit: Z,
                        transferFrom: N,
                        transferTo: L,
                        transferFromAccount: H,
                        transferToAccount: M,
                        transferFromAccountItems: X,
                        transferToAccountItems: q,
                        transferAmount: D,
                        transferFromItems: $,
                        transferFundsInputPlaceholder: G,
                        transferToItems: K
                    }
                }({
                    balances: t,
                    currency: n,
                    currencyStatic: a,
                    isDigitalCoin: i,
                    isBetweenSubaccounts: o,
                    transferMetaData: f,
                    onSuccessRequest: p,
                    userCurrentSubaccount: D,
                    subaccounts: E,
                    isMarginTradingEnabled: M,
                    getTransferHistory: g,
                    show: F,
                    isTransferBetweenAccountAvailable: x
                }), ae = te.filter((t => !t.disabled)), le = Z.map((n => {
                    var a;
                    return Object.assign({}, n, {
                        availableBalance: (null == t || null == (a = t.find((t => "AVAILABLE" === (null == t ? void 0 : t.name)))) ? void 0 : a.value) || 0
                    })
                })), re = null == (b = (O || []).filter((t => {
                    var n, a;
                    return (null == (n = t.accountGroup) ? void 0 : n.uuid) !== (null == Z || null == (a = Z[0]) ? void 0 : a.value)
                }))) ? void 0 : b.map((t => {
                    var a, i, s, l, r;
                    return {
                        availableBalance: null != (a = null == (i = t.accounts) || null == (i = i[n]) ? void 0 : i.availableBalance) ? a : 0,
                        additionalTextKey: null == (s = t.accountGroup) ? void 0 : s.ownerName,
                        disabled: !1,
                        textKey: null == (l = t.accountGroup) ? void 0 : l.name,
                        value: null == (r = t.accountGroup) ? void 0 : r.uuid
                    }
                })).sort(((t, n) => Number(n.availableBalance) - Number(t.availableBalance))), oe = (0, _.useMemo)((() => {
                    var t, n;
                    return null != (t = null == le || null == (n = le[0]) ? void 0 : n.availableBalance) ? t : "0"
                }), [le]), de = (0, _.useMemo)((() => {
                    var t, s;
                    return `${w.DW.currencySymbol("",0,null!=(t=null==a||null==(s=a.currencies)||null==(s=s[n])?void 0:s.decimals)?t:i?8:2)}-${oe}`
                }), [n, a, i, oe]), ue = (0, _.useCallback)((t => !(Number(t) > Number(null == oe ? void 0 : oe.replace(/,/g, ""))) || C("transfer.funds.error.exceed")), [oe, C]);
                (0, _.useEffect)((() => {
                    var t;
                    null == le || !le.length || null != (t = B()) && t.transferFromAccount || k("transferFromAccount", le[0].value)
                }), [le, k, B]);
                const ce = (0, _.useMemo)((() => x ? !(z && Y && Q && Number(ee) > 0) : !(z && X && q && Number(ee) > 0)), [z, X, q, Y, Q, ee, x]);
                return (0, A.jsxs)(se.lV, {
                    formStyles: {
                        width: "100%",
                        padding: H ? L.spacing(0, 2) : 0,
                        overflow: "unset",
                        boxSizing: "border-box"
                    },
                    "data-test-id": "tansfer-funds-form",
                    onSubmit: K,
                    controls: (0, A.jsx)(it.A, {
                        type: "submit",
                        variant: "contained",
                        loading: G,
                        disabled: ce,
                        sx: L.mixins.fundsSubmitButton,
                        "data-test-id": "funds-transfer-funds-form-submit-btn",
                        children: (0, A.jsx)(d.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(C("transfer.funds.label"))
                            }
                        })
                    }),
                    children: [P, (0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            py: 4
                        },
                        children: [(0, A.jsxs)(N.A, {
                            children: [!x && (0, A.jsx)(se.FX, {
                                id: "funds-transfer-funds-form-from-account",
                                name: "transferFrom",
                                "data-test-id": "funds-transfer-funds-form-from-account",
                                selectLabel: C("transfer.funds.account"),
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
                                    }
                                },
                                selectStyle: Object.assign({}, L.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, L.mixins.selectComponentStyle),
                                variant: "standard"
                            }), x && (0, A.jsx)(se.sB, {
                                id: "funds-transfer-funds-form-from-account-name",
                                name: "transferFromAccount",
                                "data-test-id": "funds-transfer-funds-form-from-account-name",
                                selectLabel: C("transfer.funds.from.label"),
                                items: le,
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
                                selectStyle: Object.assign({}, L.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, L.mixins.selectComponentStyle),
                                visibleItemsStyles: {
                                    flexDirection: "column",
                                    alignItems: "start"
                                },
                                variant: "standard",
                                showAvailableBalance: !0,
                                readOnly: !0
                            })]
                        }), (0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: 128,
                                height: 13,
                                mx: 3
                            },
                            image: "/images/funds/funds_arrow.svg"
                        }), (0, A.jsxs)(N.A, {
                            children: [!x && (0, A.jsx)(se.FX, {
                                id: "funds-transfer-funds-form-to-account",
                                name: "transferTo",
                                "data-test-id": "funds-transfer-funds-form-to-account",
                                selectLabel: C("transfer.funds.account"),
                                items: ae,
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
                                selectStyle: Object.assign({}, L.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, L.mixins.selectComponentStyle),
                                variant: "standard",
                                disabled: !X
                            }), x && (0, A.jsx)(se.sB, {
                                id: "funds-transfer-funds-form-to-account-name",
                                name: "transferToAccount",
                                "data-test-id": "funds-transfer-funds-form-to-account-name",
                                selectLabel: C("transfer.funds.to.label"),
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
                                selectStyle: Object.assign({}, L.typography.H14, {
                                    "& .MuiInput-input:focus": {
                                        backgroundColor: "transparent"
                                    }
                                }, L.mixins.selectComponentStyle),
                                visibleItemsStyles: {
                                    flexDirection: "column",
                                    alignItems: "start"
                                },
                                variant: "standard",
                                disabled: !Y
                            })]
                        })]
                    }), (0, A.jsx)(T.A, {
                        sx: Object.assign({
                            width: 1
                        }, L.mixins.regularDivider)
                    }), (0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            width: 1,
                            paddingTop: 3,
                            paddingBottom: 1
                        },
                        children: [(0, A.jsx)(d.A, {
                            variant: H ? u.dL.H14_BOLD : u.dL.H16_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(`${C("heading.ccy.label.fiat")}`)
                            }
                        }), (0, A.jsx)(d.A, {
                            variant: H ? u.dL.H14_BOLD : u.dL.H16_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(`${C("heading.amount.label")}`)
                            }
                        })]
                    }), (0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            color: "common.brightGreen",
                            "& .MuiOutlinedInput-input": Object.assign({
                                width: 1,
                                height: "" + (H ? "35px" : "50px"),
                                p: "5px 10px",
                                textAlign: "end"
                            }, L.typography.H28BoldUp, {
                                fontSize: {
                                    xs: 14,
                                    sm: 18,
                                    md: 28
                                },
                                color: "inherit",
                                cursor: `${!X&&"not-allowed"}`,
                                "&::placeholder": {
                                    color: "grey.700"
                                }
                            }),
                            "& .MuiOutlinedInput-root": {
                                width: 1,
                                color: "inherit"
                            }
                        },
                        children: [(0, A.jsx)(d.A, {
                            "data-test-id": "funds-transfer-funds-form-currency",
                            variant: u.dL.H16_BOLD_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(C(`ccy.label.${n}`))
                            }
                        }), (0, A.jsx)(et.A, {
                            sx: Object.assign({
                                width: 362
                            }, L.mixins.modalInputComponentStyle),
                            children: (0, A.jsx)(se.dD, {
                                disabled: x ? !Q : !X,
                                name: "transferAmount",
                                "data-test-id": "fiat-transfer-funds-form-input",
                                prefix: null != (v = null == a ? void 0 : a.currencies[n].symbol) ? v : "",
                                fixedDecimalScale: !0,
                                allowNegative: !1,
                                decimalScale: null != (j = null == a ? void 0 : a.currencies[n].decimals) ? j : 2,
                                placeholder: (x ? Y && de : X && ne) || C("transfer.funds.amount.placeholder"),
                                validate: {
                                    amountValidation: x ? ue : V
                                },
                                onChange: $,
                                sx: {
                                    "& .MuiOutlinedInput-root": {
                                        "& .MuiOutlinedInput-input": Object.assign({}, L.typography.H14, {
                                            height: 17,
                                            paddingBottom: 1.5,
                                            paddingTop: 1.5
                                        })
                                    }
                                }
                            })
                        })]
                    }), (0, A.jsx)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end",
                            width: 1
                        },
                        children: (0, A.jsx)(ie.xI, {
                            render: ({
                                field: t
                            }) => (0, A.jsx)(tt.A, Object.assign({
                                "aria-label": "percentageChoice",
                                "data-test-id": "funds-transfer-funds-form-radio-group",
                                row: !0
                            }, t, {
                                children: Object.values(ot).map((t => (0, A.jsx)(nt.A, {
                                    value: t,
                                    disabled: x ? !Q : !X,
                                    control: (0, A.jsx)(at.A, {
                                        "data-test-id": `funds-transfer-funds-form-radio-${t}%`,
                                        sx: Object.assign({}, L.mixins.checkBox, {
                                            fontSize: u.Ev.M,
                                            padding: .5
                                        })
                                    }),
                                    label: `${t}%`,
                                    sx: {
                                        marginRight: 2,
                                        "&:last-child": {
                                            marginRight: 0
                                        }
                                    }
                                }, t)))
                            })),
                            name: "percentControls",
                            control: R
                        })
                    }), (0, A.jsx)(N.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            minHeight: 20,
                            py: 1.25
                        },
                        children: (0, A.jsx)(se.bg, {
                            "data-test-id": "funds-transfer-funds-form-field-error",
                            errorData: U,
                            fieldName: "transferAmount",
                            sx: {
                                textTransform: "none",
                                color: "inherit"
                            }
                        })
                    })]
                })
            }
            var ut = a(35181);

            function ct({
                onDone: t
            }) {
                const {
                    t: n
                } = (0, c.Bd)();
                return (0, A.jsxs)(N.A, {
                    "data-test-id": "funds-transfer-funds-form-success-message",
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: 1,
                        py: 9
                    },
                    children: [(0, A.jsx)(ut.A, {
                        color: "primary",
                        sx: {
                            fontSize: 140,
                            mb: 3
                        }
                    }), (0, A.jsx)(d.A, {
                        variant: u.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "text.primary"
                        },
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(n("transfer.funds.successful.message"))
                        }
                    }), (0, A.jsx)(X.A, {
                        onClick: t,
                        variant: "contained",
                        sx: {
                            margin: "auto",
                            marginTop: 6
                        },
                        children: (0, A.jsx)(d.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(n("withdrawal.done.label"))
                            }
                        })
                    })]
                })
            }
            const mt = {
                IN_ACCOUNT_GROUP: 1,
                BETWEEN_ACCOUNT_GROUP: 2
            };

            function xt({
                currency: t,
                currencyStatic: n,
                transferMetaData: a,
                isDigitalCoin: l,
                setSelectedCurrency: o,
                getTransferHistory: x
            }) {
                var f;
                const [p, g] = (0, _.useState)(mt.IN_ACCOUNT_GROUP), {
                    t: b
                } = (0, c.Bd)(), v = (0, y.A)(), j = (0, S.A)(v.breakpoints.down("md")), {
                    parsedConfig: L
                } = (0, J.Qp)(), H = (0, s.GV)(r.$u), M = (0, s.GV)(r.T0), D = (0, s.GV)(r.ys), E = (0, s.GV)(r.Jt), B = (0, s.GV)(r.qp), {
                    balances: R,
                    formMethods: z,
                    isRequestSuccessful: P,
                    setIsRequestSuccessful: V,
                    isBetweenSubaccounts: U
                } = function({
                    currency: t,
                    currencyStatic: n,
                    parsedConfig: a,
                    transferMetaData: i,
                    isDigitalCoin: s,
                    userInfo: l,
                    marginTrading: r,
                    isMarginTradingEnabled: o,
                    userCurrentSubaccount: d
                }) {
                    const [u, c] = (0, _.useState)(w.BS.IDLE), [m, x] = (0, _.useState)(!1), {
                        useRetailDesign: f
                    } = (0, J.h4)(), y = null == i ? void 0 : i.accounts.filter((n => n.ccy === t)), p = (0, _.useMemo)((() => ({
                        transferFrom: "",
                        transferTo: "",
                        transferFromAccount: "",
                        transferToAccount: "",
                        transferAmount: "",
                        percentControls: 0
                    })), []), g = (0, ie.mN)({
                        mode: "onChange",
                        defaultValues: p
                    }), h = (0, _.useMemo)((() => {
                        var a, i, s;
                        return r && o ? t === F.$X.USD ? {
                            value: Math.max(null == r ? void 0 : r.availableFunds, 0),
                            displayValue: (null == r ? void 0 : r.availableFunds) < 0 ? null : null == r ? void 0 : r.availableFunds
                        } : (null == n ? void 0 : n.currencies[t].type) === F.ay.FIAT || 0 !== (null == r || null == (a = r.marginAssets[F.$X.USD]) ? void 0 : a.marginShort) ? {
                            value: 0,
                            displayValue: 0
                        } : {
                            value: null == r || null == (i = r.marginAssets[t]) ? void 0 : i.marginLong,
                            displayValue: null == r || null == (s = r.marginAssets[t]) ? void 0 : s.marginLong
                        } : {
                            value: 0,
                            displayValue: 0
                        }
                    }), [t, n, r, o]), b = (0, _.useMemo)((() => {
                        var i, r, u, c, m, x, p, g, b, A, v, S, j, C, T, N, _, L, H, M, D, E, O, k, B, R;
                        return [{
                            name: I.zX.AVAILABLE,
                            id: 1,
                            titleKey: "transfer.funds.available.label",
                            description: "transfer.funds.available.description",
                            isVisible: !0,
                            value: w.DW.currencySymbol("", null != (i = null == y || null == (r = y[0]) ? void 0 : r.availableBalance) ? i : 0, null != (u = null == n || null == (c = n.currencies) || null == (c = c[t]) ? void 0 : c.decimals) ? u : s ? 8 : 2)
                        }, {
                            name: I.zX.EXCHANGE,
                            id: 2,
                            titleKey: "transfer.funds.exchange.label",
                            description: "transfer.funds.exchange.description",
                            isVisible: !(null != l && l.isCustodyOnly) && (f || (null == a ? void 0 : a.features.trade.enabled) && !(null != l && l.tradeRestricted) && !(null != d && d.tradeRestricted)),
                            value: w.DW.currencySymbol("", null != (m = null == y || null == (x = y[0]) ? void 0 : x.exchangeAvailableBalance) ? m : 0, null != (p = null == n || null == (g = n.currencies) || null == (g = g[t]) ? void 0 : g.decimals) ? p : s ? 8 : 2)
                        }, {
                            name: I.zX.BROKERAGE,
                            id: 3,
                            titleKey: "transfer.funds.brokerage.label",
                            description: "transfer.funds.brokerage.description",
                            isVisible: ((null == a ? void 0 : a.features.otcTrade.enabled) || (null == a ? void 0 : a.features.simpleTrade.enabled) && (!(null != a && a.features.simpleTrade.perUser.enabled) || (null == l ? void 0 : l.roles.includes(w.tX.ROLE_RFQ_USER)))) && !(null != l && l.isCustodyOnly),
                            value: w.DW.currencySymbol("", null != (b = null == y || null == (A = y[0]) ? void 0 : A.brokerage) ? b : 0, null != (v = null == n || null == (S = n.currencies) || null == (S = S[t]) ? void 0 : S.decimals) ? v : s ? 8 : 2)
                        }, {
                            name: I.zX.LEVERAGE,
                            id: 4,
                            titleKey: "transfer.funds.leverage.label",
                            isVisible: null == a ? void 0 : a.features.leverage.trade.enabled,
                            value: w.DW.currencySymbol("", null != (j = null == y || null == (C = y[0]) ? void 0 : C.leverageAvailableBalance) ? j : 0, null != (T = null == n || null == (N = n.currencies) || null == (N = N[t]) ? void 0 : N.decimals) ? T : s ? 8 : 2)
                        }, {
                            name: I.zX.MARGIN,
                            id: 5,
                            titleKey: "transfer.funds.margin_long.label",
                            description: "transfer.funds.margin_long.description",
                            isVisible: o,
                            value: w.DW.currencySymbol("", null != (_ = h.value) ? _ : 0, null != (L = null == n || null == (H = n.currencies) || null == (H = H[t]) ? void 0 : H.decimals) ? L : s ? 8 : 2),
                            displayValue: null !== h.displayValue ? w.DW.currencySymbol("", null != (M = h.displayValue) ? M : 0, null != (D = null == n || null == (E = n.currencies) || null == (E = E[t]) ? void 0 : E.decimals) ? D : s ? 8 : 2) : "--"
                        }, {
                            name: I.zX.CUSTODY,
                            id: 6,
                            titleKey: "transfer.funds.custody.label",
                            isVisible: null == l ? void 0 : l.isCustodyOnly,
                            value: w.DW.currencySymbol("", null != (O = null == y || null == (k = y[0]) ? void 0 : k.custodyBalance) ? O : 0, null != (B = null == n || null == (R = n.currencies) || null == (R = R[t]) ? void 0 : R.decimals) ? B : s ? 8 : 2)
                        }]
                    }), [y, null == n ? void 0 : n.currencies, t, s, null == l ? void 0 : l.isCustodyOnly, null == l ? void 0 : l.tradeRestricted, null == l ? void 0 : l.roles, f, null == a ? void 0 : a.features.trade.enabled, null == a ? void 0 : a.features.otcTrade.enabled, null == a ? void 0 : a.features.simpleTrade.enabled, null == a ? void 0 : a.features.simpleTrade.perUser.enabled, null == a ? void 0 : a.features.leverage.trade.enabled, null == d ? void 0 : d.tradeRestricted, o, h.value, h.displayValue]).filter((t => t.isVisible));
                    return (0, _.useEffect)((() => {
                        c(w.BS.IDLE)
                    }), [t, c]), {
                        balances: b,
                        formMethods: g,
                        isRequestSuccessful: u,
                        setIsRequestSuccessful: c,
                        isBetweenSubaccounts: m,
                        setIsBetweenSubaccounts: x
                    }
                }({
                    currency: t,
                    currencyStatic: n,
                    parsedConfig: L,
                    transferMetaData: a,
                    isDigitalCoin: l,
                    userInfo: H,
                    marginTrading: D,
                    isMarginTradingEnabled: E,
                    userCurrentSubaccount: M
                }), G = null == (f = (B || []).filter((t => {
                    var n;
                    return (null == (n = t.accountGroup) ? void 0 : n.uuid) !== (null == M ? void 0 : M.uuid)
                }))) ? void 0 : f.map((a => {
                    var i, s, r, o, d, u, c, m;
                    return {
                        availableBalance: null != (i = null == (s = a.accounts) || null == (s = s[t]) ? void 0 : s.availableBalance) ? i : 0,
                        additionalTextKey: w.DW.currencySymbol("", null != (r = null == (o = a.accounts) || null == (o = o[t]) ? void 0 : o.availableBalance) ? r : 0, null != (d = null == n || null == (u = n.currencies) || null == (u = u[t]) ? void 0 : u.decimals) ? d : l ? 8 : 2),
                        disabled: !1,
                        textKey: null == (c = a.accountGroup) ? void 0 : c.name,
                        value: null == (m = a.accountGroup) ? void 0 : m.uuid
                    }
                })).sort(((t, n) => Number(t.availableBalance) - Number(n.availableBalance))), $ = (null == H ? void 0 : H.accountClassification) === w.tM.PI, W = (0, _.useMemo)((() => $ && B && B.length > 1 || !1), [$, B]), K = $ && p === mt.BETWEEN_ACCOUNT_GROUP;
                return (0, A.jsx)(C.A, {
                    "data-test-id": "funds-transfer-funds-form",
                    sx: Object.assign({
                        p: 0,
                        color: "grey.600"
                    }, v.mixins.pdaxTextColor),
                    children: (0, A.jsxs)(N.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, j ? {
                            alignItems: "center"
                        } : {}),
                        children: [$ && (0, A.jsxs)(O.A, {
                            value: p,
                            onChange: (t, n) => {
                                g(n)
                            },
                            sx: {
                                marginBottom: "18px"
                            },
                            children: [(0, A.jsx)(k.A, {
                                value: 1,
                                label: b("transfer.funds.between.account.tap1")
                            }), (0, A.jsx)(k.A, {
                                disabled: !W,
                                value: 2,
                                label: b("transfer.funds.between.account.tap2")
                            })]
                        }), p === mt.BETWEEN_ACCOUNT_GROUP && (0, A.jsx)(Ze.A, {
                            severity: "warning",
                            icon: (0, A.jsx)(Qe, {
                                color: "#f5a300",
                                size: "14",
                                style: {
                                    marginTop: 4
                                }
                            }),
                            sx: {
                                backgroundColor: "#fff4df",
                                borderRadius: 2,
                                fontSize: 12,
                                lineHeight: 1.5,
                                marginBottom: "18px"
                            },
                            children: (0, A.jsx)("div", {
                                style: {
                                    color: "#F5A300"
                                },
                                children: b("transfer.funds.between.account.tip")
                            })
                        }), j ? (0, A.jsxs)(N.A, {
                            "data-test-id": `funds-transfer-funds-form-${t}-flag`,
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                pt: 2.5,
                                pb: 1
                            },
                            children: [(0, A.jsx)(h.A, {
                                component: "img",
                                sx: {
                                    width: 65
                                },
                                image: `/images/currencies/${l?"crypto":"fiat"}/${t}.svg`
                            }), (0, A.jsx)(d.A, {
                                variant: u.dL.H16_BOLD_UP,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(t)
                                }
                            })]
                        }) : (0, A.jsx)(d.A, {
                            "data-test-id": "funds-transfer-funds-form-title",
                            variant: u.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(b("transfer.funds.label"))
                            }
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, v.mixins.regularDivider)
                        }), P === w.BS.FULFILLED ? (0, A.jsx)(ct, {
                            onDone: () => o(null)
                        }) : (0, A.jsxs)(A.Fragment, {
                            children: [(0, A.jsx)(N.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-around",
                                    width: j || K ? 1 : .7,
                                    py: 2.5,
                                    overflow: "auto"
                                },
                                children: K ? null == G ? void 0 : G.map((t => (0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        padding: "0 36px"
                                    },
                                    children: [(0, A.jsx)("div", {
                                        style: {
                                            marginBottom: "12px",
                                            fontSize: "14px",
                                            color: "#333"
                                        },
                                        children: t.textKey
                                    }), (0, A.jsx)("div", {
                                        style: {
                                            color: "#111",
                                            fontWeight: 700
                                        },
                                        children: t.additionalTextKey
                                    })]
                                }, t.value))) : null == R ? void 0 : R.map((t => (0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column"
                                    },
                                    children: [(0, A.jsxs)(N.A, {
                                        sx: {
                                            height: 34,
                                            display: "flex",
                                            alignItems: "center"
                                        },
                                        children: [(0, A.jsx)(d.A, {
                                            variant: u.dL.H14,
                                            sx: {
                                                textAlign: "center",
                                                mb: .5,
                                                color: "text.primary"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(b(t.titleKey))
                                            }
                                        }), t.description && (0, A.jsx)(i.m_, {
                                            iconSize: u.Ev.M,
                                            children: (0, A.jsx)(d.A, {
                                                sx: {
                                                    font: "inherit"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: m.NN.sanitizeHtml(b(t.description))
                                                }
                                            })
                                        })]
                                    }), (0, A.jsx)(d.A, {
                                        "data-test-id": "funds-transfer-funds-balance",
                                        variant: j ? u.dL.H14_BOLD : u.dL.H16_BOLD,
                                        sx: {
                                            color: "text.primary"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(t.displayValue || t.value)
                                        }
                                    })]
                                }, t.id)))
                            }), (0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, v.mixins.regularDivider)
                            }), (0, A.jsx)(ie.Op, Object.assign({}, z, {
                                children: (0, A.jsx)(dt, {
                                    balances: R,
                                    currency: t,
                                    currencyStatic: n,
                                    isDigitalCoin: l,
                                    isBetweenSubaccounts: U,
                                    isTransferBetweenAccountAvailable: K,
                                    transferMetaData: a,
                                    onSuccessRequest: V,
                                    getTransferHistory: x
                                })
                            }))]
                        })]
                    })
                })
            }

            function ft() {
                var t, n;
                const a = function() {
                    var t;
                    const n = (0, s.jL)(),
                        [a, i] = (0, _.useState)([]),
                        o = (0, s.GV)(l.Wr),
                        d = (0, s.GV)(V.j$),
                        u = (0, s.GV)(r.T0),
                        c = (0, _.useCallback)((() => {
                            var t;
                            W.p.getTransferHistory(null != (t = null == u ? void 0 : u.uuid) ? t : "").then((t => {
                                const n = (null == t ? void 0 : t.data[0]) && Object.values(null == t ? void 0 : t.data[0]);
                                i(null != n ? n : [])
                            }))
                        }), [null == u ? void 0 : u.uuid]),
                        m = (0, _.useCallback)((async () => {
                            var t;
                            await Promise.all([n((0, l.B7)(null != (t = null == u ? void 0 : u.uuid) ? t : "")), c()])
                        }), [n, c, null == u ? void 0 : u.uuid]),
                        {
                            selectedCurrency: x,
                            setSelectedCurrency: f,
                            loadingStatus: y,
                            isVerificationMessageRequired: p,
                            isDigitalCoin: g,
                            isCcySelectionAvailable: h
                        } = ve({
                            currencyStatic: d,
                            transactions: a,
                            requestsToLoad: m
                        }),
                        b = (0, _.useMemo)((() => null == o ? void 0 : o.accounts.map((t => t.ccy))), [null == o ? void 0 : o.accounts]),
                        v = (0, _.useMemo)((() => {
                            var t;
                            return null != u && null != (t = u.ownerProfile) && t.isCustodyOnly ? [] : null == b ? void 0 : b.filter((t => (null == d ? void 0 : d.currencies[t].type) === F.ay.FIAT)).map((t => {
                                const n = null == d ? void 0 : d.currencies[t];
                                return {
                                    currencyName: t,
                                    currencyImg: n && w.zH.getCcyIconUrl(t, n)
                                }
                            }))
                        }), [b, null == d ? void 0 : d.currencies, null == u || null == (t = u.ownerProfile) ? void 0 : t.isCustodyOnly]),
                        S = (0, _.useMemo)((() => null == b ? void 0 : b.filter((t => (null == d ? void 0 : d.currencies[t].type) === F.ay.CRYPTO)).map((t => {
                            const n = t === F.$X.USDT_ERC20 ? F.$X.USDT : t,
                                a = null == d ? void 0 : d.currencies[n];
                            return {
                                currencyName: n,
                                currencyImg: a && w.zH.getCcyIconUrl(n, a)
                            }
                        }))), [b, null == d ? void 0 : d.currencies]),
                        j = (0, _.useMemo)((() => x && (0, A.jsx)(xt, {
                            currency: x,
                            currencyStatic: d,
                            isDigitalCoin: g,
                            transferMetaData: o,
                            setSelectedCurrency: f,
                            getTransferHistory: c
                        })), [d, c, g, x, f, o]);
                    return {
                        fiatList: v,
                        coinList: S,
                        setSelectedCurrency: f,
                        selectedCurrency: x,
                        loadingStatus: y,
                        isVerificationMessageRequired: p,
                        isDigitalCoin: g,
                        transactions: a,
                        isCcySelectionAvailable: h,
                        universalSteps: j
                    }
                }();
                return (0, A.jsx)($e, {
                    fiatList: null != (t = a.fiatList) ? t : [],
                    coinList: null != (n = a.coinList) ? n : [],
                    header: "transfer.funds.label",
                    fundsActionType: I.v2.TRANSFER,
                    transactions: a.transactions,
                    cryptoSteps: a.universalSteps,
                    fiatSteps: a.universalSteps,
                    isVerificationMessageRequired: a.isVerificationMessageRequired,
                    verificationRequiredI18nKey: "kyc.warning.transfer.text",
                    selectedCurrency: a.selectedCurrency,
                    setSelectedCurrency: a.setSelectedCurrency,
                    loadingStatus: a.loadingStatus,
                    isCcyFiatSelectionAvailable: !!a.isCcySelectionAvailable,
                    isCcyCryptoSelectionAvailable: !!a.isCcySelectionAvailable,
                    isDigitalCoin: a.isDigitalCoin,
                    hideActionModalHint: !0
                })
            }
            var yt = a(86342),
                pt = a(59697);

            function gt({
                dataTestId: t,
                leftText: n,
                rightText: a
            }) {
                return (0, A.jsxs)(N.A, {
                    sx: {
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: "1px solid",
                        borderColor: "common.contrastLines",
                        marginBottom: 1
                    },
                    children: [(0, A.jsx)(d.A, {
                        variant: u.dL.H16_BOLD,
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(null != n ? n : "")
                        }
                    }), (0, A.jsx)(d.A, {
                        "data-test-id": t,
                        variant: u.dL.H16_BOLD,
                        sx: {
                            color: "primary.main"
                        },
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(null != a ? a : "")
                        }
                    })]
                })
            }

            function ht({
                cryptoBalanceData: t,
                fiatBalanceData: n,
                amfData: a,
                currency: i
            }) {
                var r, o, x, y, h;
                const {
                    t: v
                } = (0, c.Bd)(), S = null != t ? t : n, [j, C] = (0, _.useState)(!1), T = (0, s.GV)(l.Ur);
                return (0, _.useEffect)((() => {
                    var t, n;
                    C(null != (t = null != (n = null == T ? void 0 : T.isAmfEnabled) && n && a && i && a.ccy === i) && t)
                }), [null == T ? void 0 : T.isAmfEnabled, a, i]), (0, A.jsxs)(p.A, {
                    disableGutters: !0,
                    sx: {
                        color: "grey.600",
                        boxShadow: "none",
                        display: "flex",
                        flexDirection: "column",
                        width: 1
                    },
                    children: [(0, A.jsxs)(g.A, {
                        expandIcon: (0, A.jsx)(f.A, {}),
                        "aria-controls": "panel1a-content",
                        children: [(0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                mx: "auto"
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(v("label.withdraw.balance"))
                                }
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-balance",
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    color: "common.brightGreen",
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != (r = null == S ? void 0 : S.balance) ? r : "")
                                }
                            })]
                        }), j && (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                mx: "auto"
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(v("label.withdraw.account_maintenance_fee"))
                                }
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-balance",
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    color: "common.brightGreen",
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != (o = null == a ? void 0 : a.fee) ? o : "")
                                }
                            })]
                        }), j && (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                mx: "auto"
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(v("label.withdraw.available"))
                                }
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-balance",
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    color: "common.brightGreen",
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != (x = null == S ? void 0 : S.availableBalance) ? x : "")
                                }
                            })]
                        })]
                    }), (0, A.jsxs)(b.A, {
                        sx: {
                            padding: "0 10%"
                        },
                        children: [!j && (0, A.jsx)(gt, {
                            dataTestId: "funds-payment-out-balance-fee",
                            leftText: v("heading.fee.label"),
                            rightText: null != (y = null == t ? void 0 : t.fee) ? y : v("fees.charge.free")
                        }), j && (0, A.jsx)(gt, {
                            dataTestId: "funds-payment-out-balance-fee",
                            leftText: v("label.withdraw.fee"),
                            rightText: null != (h = null == t ? void 0 : t.fee) ? h : v("fees.charge.free")
                        }), (null == t ? void 0 : t.networkFee) && (0, A.jsx)(gt, {
                            dataTestId: "funds-payment-out-balance-network-fee",
                            leftText: v("label.withdraw.network"),
                            rightText: null == t ? void 0 : t.networkFee
                        }), !j && (0, A.jsx)(gt, {
                            dataTestId: "funds-payment-out-balance-max",
                            leftText: v("label.withdraw.max"),
                            rightText: null == S ? void 0 : S.max
                        }), (null == t ? void 0 : t.min) && (0, A.jsx)(gt, {
                            dataTestId: "funds-payment-out-balance-min",
                            leftText: v("label.withdraw.min"),
                            rightText: null == t ? void 0 : t.min
                        })]
                    })]
                })
            }

            function bt({
                currency: t,
                balanceData: n,
                onMethodSelect: a,
                withdrawalMethods: i
            }) {
                const {
                    t: s
                } = (0, c.Bd)(), l = (0, y.A)(), r = (0, S.A)(l.breakpoints.down("md"));
                return (0, A.jsx)(C.A, {
                    "data-test-id": "funds-payment-out-digital-methods-menu",
                    sx: Object.assign({
                        padding: 0,
                        color: "grey.600"
                    }, l.mixins.pdaxTextColor),
                    children: (0, A.jsxs)(N.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, r ? {
                            alignItems: "center"
                        } : {}),
                        children: [!r && (0, A.jsx)(d.A, {
                            "data-test-id": "funds-payment-out-digital-title",
                            variant: u.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(s("heading.withdraw.method.label"))
                            }
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, l.mixins.regularDivider)
                        }), (0, A.jsx)(ht, {
                            cryptoBalanceData: n
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, l.mixins.regularDivider)
                        }), r && (0, A.jsxs)(A.Fragment, {
                            children: [(0, A.jsxs)(N.A, {
                                "data-test-id": `funds-payment-out-digital-methods-${t}-flag`,
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    pt: 2.5,
                                    pb: 1
                                },
                                children: [(0, A.jsx)(h.A, {
                                    component: "img",
                                    sx: {
                                        width: 65
                                    },
                                    image: `/images/currencies/crypto/${t}.svg`
                                }), (0, A.jsx)(d.A, {
                                    variant: u.dL.H18_BOLD,
                                    sx: {
                                        textAlign: "center"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(t)
                                    }
                                })]
                            }), (0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, l.mixins.regularDivider)
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-digital-title",
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    mt: 2.5
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(s("heading.withdraw.method.label"))
                                }
                            })]
                        }), (0, A.jsx)(N.A, {
                            "data-test-id": "funds-payment-out-digital-method-buttons-container",
                            sx: Object.assign({
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-around",
                                padding: "60px"
                            }, r ? {
                                width: "100%",
                                py: 2.5
                            } : {}),
                            children: null == i ? void 0 : i.map((({
                                method: t,
                                methodTitle: n
                            }) => (0, A.jsx)(ne, {
                                methodType: t,
                                onMethodClick: a,
                                title: n
                            }, t)))
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, l.mixins.regularDivider)
                        })]
                    })
                })
            }
            var At = a(47125),
                vt = a(32306),
                St = a(90874),
                jt = a(73441);
            let Ct = function(t) {
                    return t.YES = "Yes", t.NO = "No", t
                }({}),
                Tt = function(t) {
                    return t.QUARTERS = "QUARTERS", t.HALF = "HALF", t.THREE_QUARTERS = "THREE_QUARTERS", t.FULL = "FULL", t
                }({});
            const Nt = {
                    [Tt.QUARTERS]: .25,
                    [Tt.HALF]: .5,
                    [Tt.THREE_QUARTERS]: .75,
                    [Tt.FULL]: 1
                },
                _t = {
                    amount: "0",
                    amountToSent: null,
                    destinationTag: "",
                    equivalentAmount: "0",
                    totalFee: "0"
                },
                Lt = {
                    coinAddress: "",
                    destinationTag: "",
                    amount: "",
                    general: ""
                };

            function Ht({
                onCancel: t,
                onSubmit: n,
                isOpen: a = !0,
                bankMethod: i,
                submitButtonText: s = "nav.label.withdraw",
                amountLabel: l,
                totalAmount: r
            }) {
                const {
                    t: o
                } = (0, c.Bd)(), x = (0, y.A)();
                return (0, A.jsxs)(Fe.A, {
                    open: a,
                    onClose: t,
                    sx: {
                        fontFamily: "Lato",
                        ".MuiPaper-root": {
                            width: 260,
                            px: 2,
                            py: 4
                        }
                    },
                    "aria-labelledby": "funds-confirmation-dialog",
                    "data-test-id": "funds-confirmation-dialog",
                    children: [(0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            flexDirection: "column"
                        },
                        children: [(0, A.jsx)(d.A, {
                            sx: {
                                mt: 1,
                                mb: 3
                            },
                            variant: u.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o("withdraw.confirmation"))
                            }
                        }), (0, A.jsx)(d.A, {
                            variant: u.dL.H14,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o("heading.withdraw.method.label"))
                            }
                        }), (0, A.jsx)(d.A, {
                            sx: {
                                mb: 3
                            },
                            variant: u.dL.H14_BOLD,
                            "data-test-id": "funds-confirmation-dialog-payment-method",
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o(i))
                            }
                        }), (0, A.jsx)(d.A, {
                            variant: u.dL.H14,
                            "data-test-id": "funds-confirmation-dialog-amount-title",
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o(l))
                            }
                        }), (0, A.jsx)(d.A, {
                            "data-test-id": "funds-confirmation-dialog-total-amount",
                            variant: u.dL.H14_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(r)
                            }
                        })]
                    }), (0, A.jsxs)(N.A, {
                        sx: {
                            marginTop: 3,
                            marginBottom: 1,
                            display: "flex",
                            justifyContent: "center"
                        },
                        children: [(0, A.jsx)(X.A, {
                            onClick: t,
                            variant: "contained",
                            color: "secondary",
                            sx: Object.assign({}, x.mixins.CancelButton, {
                                width: 124,
                                height: 44,
                                marginRight: 1.5
                            }),
                            "data-test-id": "funds-confirmation-dialog-secondary-button",
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("button.cancel.label"))
                                }
                            })
                        }), (0, A.jsx)(X.A, {
                            onClick: n,
                            variant: "contained",
                            color: "primary",
                            sx: Object.assign({}, x.mixins.ConfirmButton, {
                                width: 124,
                                height: 44,
                                lineHeight: 1.25
                            }),
                            "data-test-id": "funds-confirmation-dialog-primary-button",
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o(s))
                                }
                            })
                        })]
                    })]
                })
            }

            function It({
                balanceData: t,
                currency: n,
                digitalCurrencyType: a,
                setSuccessPaymentOut: i
            }) {
                var l, o, x, f;
                const {
                    t: p
                } = (0, c.Bd)(), g = (0, y.A)(), {
                    scannedData: h,
                    setScannedData: b,
                    toggleScanner: v
                } = (0, J.JS)(ze), S = (0, s.GV)(r.PV), j = (0, s.GV)(pt.LF), C = (0, s.GV)(V.j$), T = (0, s.GV)(r.T0), {
                    coinAddress: H,
                    disabledPaymentOut: M,
                    formMethods: D,
                    isOpen: E,
                    isRequired: O,
                    minMaxError: k,
                    onChangeAmountToSent: B,
                    onChangeEquivalentAmount: R,
                    onChangePercentage: z,
                    onModalClose: P,
                    onModalOpen: U,
                    onSubmit: G,
                    percentage: $,
                    rootWarning: K,
                    setPercentage: X,
                    submitErrors: q,
                    disabledForm: Y,
                    destinationTagChoice: Q,
                    handleChangeDestinationTagChoice: Z,
                    isDestinationTagProvided: ee,
                    destinationTagNumberError: te
                } = function({
                    balanceData: t,
                    baseCurrency: n,
                    currency: a,
                    digitalCurrencyType: i,
                    marketRates: s,
                    scannedData: l,
                    setScannedData: r,
                    setSuccessPaymentOut: o,
                    userCurrentSubaccount: d
                }) {
                    var u;
                    const {
                        search: c
                    } = (0, L.zy)(), [m, x] = (0, _.useState)(Lt), [f, y] = (0, _.useState)(null), [p, g] = (0, _.useState)(null), [h, b] = (0, _.useState)(!1), [A, v] = (0, _.useState)(""), [S, j] = (0, _.useState)(!1), C = (0, _.useCallback)((() => b(!1)), [b]), T = (0, _.useCallback)((() => b(!0)), [b]), N = (0, ie.mN)({
                        defaultValues: Object.assign({}, _t, {
                            coinAddress: null != (u = new URLSearchParams(c).get("wallet")) ? u : "",
                            ccy: a,
                            withdrawMethod: I.Tn.WALLET
                        })
                    }), {
                        amountToSent: H,
                        coinAddress: M,
                        equivalentAmount: D,
                        destinationTag: E
                    } = N.watch(), O = (0, _.useCallback)((t => {
                        const {
                            value: i
                        } = t.target;
                        g(null), i ? N.setValue("equivalentAmount", w.DW.convertToFormattedNumber(St.S.convertCurrency(w.DW.convertFromLocalString(i), a, null != n ? n : F.$X.HKD, null != s ? s : {}))) : N.setValue("equivalentAmount", "0")
                    }), [g, N, s, a, n]), k = (0, _.useMemo)((() => !St.S.isMarketRateValid(a, null != n ? n : F.$X.HKD, null != s ? s : {})), [n, a, s]), B = (0, _.useCallback)((t => {
                        const {
                            value: i
                        } = t.target;
                        g(null), N.setValue("amountToSent", w.DW.convertToFormattedNumber(St.S.convertCurrency(w.DW.convertFromLocalString(i), null != n ? n : F.$X.HKD, a, null != s ? s : {})))
                    }), [N, s, a, n]), R = (0, _.useCallback)((t => {
                        y(t.target.value === Ct.YES ? Ct.YES : Ct.NO)
                    }), []), z = (0, _.useCallback)((t => {
                        j("" !== t.target.value)
                    }), []), P = (0, _.useCallback)((t => {
                        const n = Nt[t.target.value];
                        g(n)
                    }), []);
                    (0, _.useEffect)((() => {
                        p && (N.setValue("amountToSent", w.DW.convertToFormattedNumber(w.DW.convertFromLocalString(t.max) * p)), N.setValue("equivalentAmount", w.DW.convertToFormattedNumber(St.S.convertCurrency(w.DW.convertFromLocalString(t.max) * p, a, null != n ? n : F.$X.HKD, null != s ? s : {}))))
                    }), [t, n, a, N, s, p]), (0, _.useEffect)((() => {
                        const {
                            feeAbs: n,
                            feePer: a
                        } = t, i = w.DW.convertFromLocalString(null != H ? H : "0"), s = n + i * a + ("string" == typeof t.networkFee ? Number(t.networkFee.replace(/,/g, "")) : t.networkFee), l = i && i > 0 ? i + s : 0;
                        N.setValue("amount", w.DW.convertToFormattedNumber(l)), (n > 0 || a > 0) && i > 0 && N.setValue("totalFee", w.DW.convertToFormattedNumber(s))
                    }), [H, t, N]);
                    const V = (0, _.useMemo)((() => {
                            const n = Number(t.balance),
                                a = Number(t.min),
                                i = n < a + Number(t.networkFee);
                            return n >= a && i ? "withdrawl.error.insufficient.without.fee" : i ? "withdrawl.error.insufficient.with.fee" : k ? "withdrawl.error.invalid.market.rate" : ""
                        }), [t, k]),
                        U = (0, _.useMemo)((() => H ? Number(H) < Number(t.min) ? "validation.error.default.invalid.min.message" : Number(H) > Number(t.max) ? "validation.error.default.invalid.max.message" : "" : ""), [H, t]),
                        G = (0, _.useMemo)((() => A === Ct.NO ? "" : "" === E ? "validation.error.destinationtag.required" : Number(E) < 0 ? "validation.error.destinationtag.minSize.notMet" : Number(E) > 4294967295 ? "validation.error.destinationtag.maxSize.exceeded" : ""), [E, A]),
                        $ = (0, _.useMemo)((() => !(H && !V && (i !== F.PF.RIPPLE || f && f && S || !G) && !U && M && "error.withdrawal.address" !== (null == m ? void 0 : m.general))), [H, V, i, f, S, G, U, M, null == m ? void 0 : m.general]);
                    (0, _.useEffect)((() => {
                        x((t => t ? Lt : t))
                    }), [M]);
                    const {
                        requestWith2FA: K
                    } = (0, jt.rA)(W.p.submitCoinWithdrawal, (() => {
                        o(!0)
                    }), (t => {
                        var n, a, i, s, l, r, o;
                        const d = null != (n = t.data.error.i18n) ? n : "",
                            u = null != (a = null == (i = t.data.error.errors) || null == (i = i.coinAddress) ? void 0 : i.i18n) ? a : "",
                            c = null != (s = null == (l = t.data.error.errors) || null == (l = l.destinationTag) ? void 0 : l.i18n) ? s : "",
                            m = null != (r = null == (o = t.data.error.errors) || null == (o = o.amount) ? void 0 : o.i18n) ? r : "";
                        x({
                            amount: m,
                            coinAddress: u,
                            destinationTag: c,
                            general: d
                        }), C()
                    })), X = (0, _.useCallback)((() => {
                        var t;
                        const {
                            amount: n,
                            coinAddress: i,
                            destinationTag: s
                        } = N.getValues(), l = A === Ct.YES ? s : "";
                        K({
                            amount: w.DW.convertFromLocalString(n).toString(),
                            coinAddress: i,
                            destinationTag: l,
                            ccy: a,
                            withdrawMethod: "wallet",
                            accountGroupUuid: null != (t = null == d ? void 0 : d.uuid) ? t : ""
                        })
                    }), [N, A, K, a, null == d ? void 0 : d.uuid]);
                    return (0, _.useEffect)((() => {
                        l && (N.setValue("coinAddress", l), r(null))
                    }), [N, l, r]), {
                        amountToSent: H,
                        coinAddress: M,
                        disabledPaymentOut: $,
                        equivalentAmount: D,
                        formMethods: N,
                        isOpen: h,
                        isRequired: f,
                        minMaxError: U,
                        onChangeAmountToSent: O,
                        onChangeEquivalentAmount: B,
                        onChangePercentage: P,
                        onChangeRequired: R,
                        onModalClose: C,
                        onModalOpen: T,
                        onSubmit: X,
                        percentage: p,
                        rootWarning: V,
                        setPercentage: g,
                        submitErrors: m,
                        disabledForm: k,
                        isDestinationTagProvided: S,
                        onChangeDestinationTagProvided: z,
                        destinationTagChoice: A,
                        handleChangeDestinationTagChoice: t => {
                            v(t.target.value), t.target.value === Ct.YES ? y(Ct.YES) : y(Ct.NO)
                        },
                        destinationTagNumberError: G
                    }
                }({
                    balanceData: t,
                    baseCurrency: S,
                    currency: n,
                    digitalCurrencyType: a,
                    marketRates: j,
                    scannedData: h,
                    setScannedData: b,
                    setSuccessPaymentOut: i,
                    userCurrentSubaccount: T
                }), ne = null != (l = null == C || null == (o = C.currencies[n]) ? void 0 : o.decimals) ? l : 8, ae = null != (x = null == C || null == (f = C.currencies[null != S ? S : F.$X.HKD]) ? void 0 : f.decimals) ? x : 2;
                return (0, A.jsxs)(A.Fragment, {
                    children: [(0, A.jsx)(ie.Op, Object.assign({}, D, {
                        children: (0, A.jsxs)(se.lV, {
                            controls: (0, A.jsx)(se.LT, {
                                onSecondaryButtonClick: () => X(Nt[Tt.FULL]),
                                primaryButtonDataTestId: "funds-digital-payment-out-wallet-form-payment-out",
                                primaryButtonDisabled: M || Y,
                                primaryButtonStyles: {
                                    width: "40%"
                                },
                                primaryButtonTextKey: "nav.label.withdraw",
                                secondaryButtonDataTestId: "funds-digital-payment-out-wallet-form-maximum",
                                secondaryButtonStyles: {
                                    width: "40%"
                                },
                                secondaryButtonTextKey: "label.withdraw.max",
                                secondaryButtonDisabled: Y
                            }),
                            "data-test-id": "funds-digital-payment-out-wallet-form",
                            onSubmit: U,
                            formStyles: {
                                padding: g.spacing(0, 2)
                            },
                            children: [K && (0, A.jsx)(N.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    marginBottom: 2
                                },
                                children: (0, A.jsx)(d.A, {
                                    "data-test-id": "funds-digital-payment-out-wallet-form-root-warning",
                                    variant: u.dL.H14,
                                    sx: {
                                        color: "common.red"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p(K))
                                    }
                                })
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    marginBottom: 1
                                },
                                children: [(0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex"
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        variant: u.dL.H14,
                                        sx: {
                                            paddingBottom: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p("heading.coinaddress.label", {
                                                ccy: p(`ccy.label.${n}`)
                                            }).toUpperCase())
                                        }
                                    }), q.coinAddress && (0, A.jsx)(d.A, {
                                        "data-test-id": "funds-digital-payment-out-wallet-form-coin-address-submit-errors",
                                        variant: u.dL.H14,
                                        sx: {
                                            color: "common.red",
                                            marginLeft: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p(q.coinAddress))
                                        }
                                    })]
                                }), n === F.$X.BCH && (0, A.jsx)(d.A, {
                                    "data-test-id": "funds-digital-payment-out-wallet-form-currency-warning",
                                    variant: u.dL.H14,
                                    sx: {
                                        color: "common.red",
                                        paddingBottom: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p(`withdrawal.warningMessage.${n}`))
                                    }
                                }), a && [F.PF.ETHEREUM, F.PF.ETHEREUM_TOKEN].includes(a) && (0, A.jsx)(d.A, {
                                    "data-test-id": "funds-digital-payment-out-wallet-form-erc20-warning",
                                    variant: u.dL.H14,
                                    sx: {
                                        color: "common.red",
                                        paddingBottom: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p("funds.ERC20.warning"))
                                    }
                                }), (0, A.jsx)(se.ZQ, {
                                    name: "coinAddress",
                                    disabled: Y,
                                    id: "funds-digital-payment-out-wallet-form-coin-address",
                                    inputProps: {
                                        endAdornment: (0, A.jsx)(At.A, {
                                            position: "end",
                                            children: (0, A.jsx)(je.A, {
                                                disabled: Y,
                                                "aria-label": "toggle-camera-scanner",
                                                onClick: v,
                                                edge: "end",
                                                children: (0, A.jsx)(vt.A, {})
                                            })
                                        })
                                    }
                                })]
                            }), a === F.PF.RIPPLE && (0, A.jsxs)(A.Fragment, {
                                children: [H && (0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "100%",
                                        marginBottom: 1
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        variant: u.dL.H14,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p("heading.destinationTagChoice.label").toUpperCase())
                                        }
                                    }), (0, A.jsxs)(tt.A, {
                                        "aria-label": "destinationTagChoice",
                                        name: "destinationTagChoiceRadioGroup",
                                        row: !0,
                                        sx: {
                                            marginLeft: 2
                                        },
                                        value: Q,
                                        onChange: Z,
                                        children: [(0, A.jsx)(nt.A, {
                                            disabled: Y,
                                            control: (0, A.jsx)(at.A, {}),
                                            label: p("heading.destinationTagChoiceYes.label"),
                                            value: Ct.YES
                                        }), (0, A.jsx)(nt.A, {
                                            disabled: Y,
                                            control: (0, A.jsx)(at.A, {}),
                                            label: p("heading.destinationTagChoiceNo.label"),
                                            value: Ct.NO
                                        })]
                                    })]
                                }), O === Ct.YES && H && (0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "100%",
                                        marginBottom: 1
                                    },
                                    children: [(0, A.jsxs)(N.A, {
                                        sx: {
                                            display: "flex"
                                        },
                                        children: [(0, A.jsx)(d.A, {
                                            variant: u.dL.H14,
                                            sx: {
                                                paddingBottom: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(p("heading.destinationTag.label").toUpperCase())
                                            }
                                        }), ee && (0, A.jsx)(d.A, {
                                            variant: u.dL.H14,
                                            sx: {
                                                color: "common.red",
                                                marginLeft: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(p("heading.destinationTagChoiceMandatory.label"))
                                            }
                                        }), q.destinationTag && (0, A.jsx)(d.A, {
                                            "data-test-id": "funds-digital-payment-out-wallet-form-destination-tag-errors",
                                            variant: u.dL.H14,
                                            sx: {
                                                color: "common.red",
                                                marginLeft: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(p(q.destinationTag))
                                            }
                                        }), te && (0, A.jsx)(d.A, {
                                            "data-test-id": "funds-digital-payment-out-wallet-form-destination-tag-errors",
                                            variant: u.dL.H14,
                                            sx: {
                                                color: "common.red",
                                                marginLeft: 1
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: m.NN.sanitizeHtml(p(te))
                                            }
                                        })]
                                    }), (0, A.jsx)(se.kj, {
                                        disabled: Y,
                                        name: "destinationTag",
                                        id: "funds-digital-payment-out-wallet-form-destination-tag",
                                        "data-test-id": "funds-digital-payment-out-wallet-form-destination-tag",
                                        allowNegative: !1,
                                        decimalScale: 0
                                    })]
                                })]
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    marginBottom: 1
                                },
                                children: [(0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex"
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        variant: u.dL.H14,
                                        sx: {
                                            paddingBottom: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p("heading.withdrawamount.label").toUpperCase())
                                        }
                                    }), k && (0, A.jsx)(d.A, {
                                        "data-test-id": "funds-digital-payment-out-wallet-form-minmax-errors",
                                        variant: u.dL.H14,
                                        sx: {
                                            color: "common.red",
                                            marginLeft: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p(k))
                                        }
                                    }), q.amount && (0, A.jsx)(d.A, {
                                        "data-test-id": "funds-digital-payment-out-wallet-form-submit-amount-errors",
                                        variant: u.dL.H14,
                                        sx: {
                                            color: "common.red",
                                            marginLeft: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(p(q.amount))
                                        }
                                    })]
                                }), (0, A.jsx)(et.A, {
                                    sx: {
                                        "& .MuiOutlinedInput-root": {
                                            width: 1,
                                            height: 40,
                                            borderRadius: 2
                                        }
                                    },
                                    children: (0, A.jsx)(se.dD, {
                                        disabled: Y,
                                        name: "amountToSent",
                                        id: "funds-digital-payment-out-wallet-form-amount-to-sent",
                                        "data-test-id": "funds-digital-payment-out-wallet-form-amount-to-sent",
                                        allowNegative: !1,
                                        placeholder: `${t.min} - ${t.max}`,
                                        decimalScale: ne,
                                        onChange: B
                                    })
                                })]
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    marginBottom: 1
                                },
                                children: [(0, A.jsxs)(N.A, {
                                    sx: {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between"
                                    },
                                    children: [(0, A.jsx)(d.A, {
                                        variant: u.dL.H14,
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(`${p("withdrawal.equivalent.amount")} (${p(`ccy.label.${S}`)})`.toUpperCase())
                                        }
                                    }), (0, A.jsx)(tt.A, {
                                        "aria-label": "percentageChoice",
                                        "data-test-id": "funds-digital-payment-out-wallet-form-radio-group",
                                        name: "percentageChoiceRadioGroup",
                                        row: !0,
                                        sx: {
                                            marginLeft: 2
                                        },
                                        children: Object.entries(Nt).map((([t, n]) => {
                                            const a = 100 * n;
                                            return (0, A.jsx)(nt.A, {
                                                control: (0, A.jsx)(at.A, {
                                                    disabled: Y,
                                                    "data-test-id": `funds-digital-payment-out-wallet-form-radio-${a}%`,
                                                    sx: g.mixins.checkBox
                                                }),
                                                checked: $ === n,
                                                label: `${a}%`,
                                                onChange: z,
                                                value: t
                                            }, t)
                                        }))
                                    })]
                                }), (0, A.jsx)(et.A, {
                                    sx: {
                                        "& .MuiOutlinedInput-root": {
                                            width: 1,
                                            height: 40,
                                            borderRadius: 2
                                        }
                                    },
                                    children: (0, A.jsx)(se.dD, {
                                        disabled: Y,
                                        allowNegative: !1,
                                        "data-test-id": "funds-digital-payment-out-wallet-form-equivalent-amount",
                                        decimalScale: ae,
                                        id: "funds-digital-payment-out-wallet-form-equivalent-amount",
                                        name: "equivalentAmount",
                                        onChange: R
                                    })
                                })]
                            }), (t.feeAbs > 0 || t.feePer > 0) && (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    marginBottom: 1
                                },
                                children: [(0, A.jsx)(d.A, {
                                    variant: u.dL.H14,
                                    sx: {
                                        paddingBottom: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p("heading.totalFee.label").toUpperCase())
                                    }
                                }), (0, A.jsx)(et.A, {
                                    sx: {
                                        "& .MuiOutlinedInput-root": {
                                            width: 1,
                                            height: 40,
                                            borderRadius: 2
                                        }
                                    },
                                    children: (0, A.jsx)(se.dD, {
                                        allowNegative: !1,
                                        "data-test-id": "funds-digital-payment-out-wallet-form-total-fee",
                                        decimalScale: ne,
                                        disabled: !0,
                                        fixedDecimalScale: !0,
                                        id: "funds-digital-payment-out-wallet-form-total-fee",
                                        name: "totalFee"
                                    })
                                })]
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    marginBottom: 1
                                },
                                children: [(0, A.jsx)(d.A, {
                                    variant: u.dL.H14,
                                    sx: {
                                        paddingBottom: 1
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p("heading.totalamount.label").toUpperCase())
                                    }
                                }), (0, A.jsx)(et.A, {
                                    sx: {
                                        "& .MuiOutlinedInput-root": {
                                            width: 1,
                                            height: 40,
                                            borderRadius: 2
                                        }
                                    },
                                    children: (0, A.jsx)(se.dD, {
                                        allowNegative: !1,
                                        "data-test-id": "funds-digital-payment-out-wallet-form-amount",
                                        decimalScale: ne,
                                        disabled: !0,
                                        fixedDecimalScale: !0,
                                        id: "funds-digital-payment-out-wallet-form-amount",
                                        name: "amount"
                                    })
                                })]
                            }), q.general && (0, A.jsx)(N.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    marginTop: 2,
                                    marginBottom: 1
                                },
                                children: (0, A.jsx)(d.A, {
                                    "data-test-id": "funds-digital-payment-out-wallet-form-general-submit-errors",
                                    variant: u.dL.H14,
                                    sx: {
                                        color: "common.red"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(p(q.general))
                                    }
                                })
                            })]
                        })
                    })), E && (0, A.jsx)(Ht, {
                        amountLabel: "heading.totalamount.label",
                        bankMethod: "heading.wallet.withdraw.label",
                        onCancel: P,
                        onSubmit: G,
                        totalAmount: `${D.getValues("amount")} ${p("ccy.label."+n)}`
                    })]
                })
            }

            function wt({
                onDone: t
            }) {
                const n = (0, y.A)(),
                    {
                        t: a
                    } = (0, c.Bd)(),
                    i = (0, S.A)(n.breakpoints.down("md"));
                return (0, A.jsxs)(A.Fragment, {
                    children: [!i && (0, A.jsxs)(A.Fragment, {
                        children: [(0, A.jsx)(d.A, {
                            "data-test-id": "funds-payment-out-results-title",
                            variant: u.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(a("withdrawal.done.label"))
                            }
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, n.mixins.regularDivider)
                        })]
                    }), (0, A.jsxs)(N.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            flexDirection: "column"
                        },
                        children: [(0, A.jsx)(h.A, {
                            component: "img",
                            sx: {
                                width: 100,
                                maxHeight: 115,
                                margin: 3
                            },
                            src: "images/funds/done.svg"
                        }), (0, A.jsx)(d.A, {
                            sx: {
                                textAlign: "center"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(a("withdrawal.notification.received"))
                            }
                        }), (0, A.jsx)(X.A, {
                            onClick: t,
                            variant: "contained",
                            color: "primary",
                            sx: Object.assign({}, n.mixins.ConfirmButton, {
                                width: 115,
                                height: 44,
                                marginTop: 6
                            }),
                            "data-test-id": "results-done-button",
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(a("withdrawal.done.label"))
                                }
                            })
                        })]
                    })]
                })
            }

            function Mt({
                balanceData: t,
                currency: n,
                digitalCurrencyType: a,
                resetSelectedCcy: i,
                title: s,
                successPaymentOut: l,
                setSuccessPaymentOut: r
            }) {
                const o = (0, y.A)(),
                    {
                        t: x
                    } = (0, c.Bd)(),
                    f = (0, S.A)(o.breakpoints.down("md"));
                return (0, A.jsx)(C.A, {
                    "data-test-id": "funds-payment-out-digital-transfer",
                    sx: Object.assign({
                        padding: 0,
                        color: "grey.600"
                    }, o.mixins.pdaxTextColor),
                    children: (0, A.jsx)(N.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, f ? {
                            alignItems: "center"
                        } : {}),
                        children: l ? (0, A.jsx)(wt, {
                            onDone: i
                        }) : (0, A.jsxs)(A.Fragment, {
                            children: [!f && (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-digital-transfer-title",
                                variant: u.dL.H18_BOLD,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(x(s))
                                }
                            }), (0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, o.mixins.regularDivider)
                            }), (0, A.jsx)(ht, {
                                cryptoBalanceData: t
                            }), (0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, o.mixins.regularDivider)
                            }), f && (0, A.jsxs)(A.Fragment, {
                                children: [(0, A.jsxs)(N.A, {
                                    "data-test-id": `funds-payment-out-digital-transfer-${n.toLowerCase()}-flag`,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        pt: 2.5,
                                        pb: 1
                                    },
                                    children: [(0, A.jsx)(h.A, {
                                        component: "img",
                                        sx: {
                                            width: 65
                                        },
                                        image: `/images/currencies/crypto/${n}.svg`
                                    }), (0, A.jsx)(d.A, {
                                        variant: u.dL.H18_BOLD,
                                        sx: {
                                            textAlign: "center"
                                        },
                                        children: n
                                    })]
                                }), (0, A.jsx)(T.A, {
                                    sx: Object.assign({
                                        width: 1
                                    }, o.mixins.regularDivider)
                                }), (0, A.jsx)(d.A, {
                                    "data-test-id": "funds-payment-out-digital-transfer-title",
                                    variant: u.dL.H18_BOLD,
                                    sx: {
                                        mt: 2.5
                                    },
                                    children: s
                                })]
                            }), (0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, o.mixins.regularDivider)
                            }), (0, A.jsx)(It, {
                                balanceData: t,
                                currency: n,
                                digitalCurrencyType: a,
                                setSuccessPaymentOut: r
                            })]
                        })
                    })
                })
            }

            function Dt({
                currency: t,
                selectCurrency: n,
                successPaymentOut: a,
                setSuccessPaymentOut: r
            }) {
                const o = (0, s.GV)(l.EM),
                    d = (0, s.GV)(V.j$),
                    {
                        activeStep: u,
                        steps: m,
                        loadingStatus: x
                    } = function({
                        currency: t,
                        currencyStatic: n,
                        selectCurrency: a,
                        successPaymentOut: i,
                        setSuccessPaymentOut: r,
                        withdrawalMetaData: o
                    }) {
                        const {
                            search: d
                        } = (0, L.zy)(), {
                            t: u
                        } = (0, c.Bd)(), m = (0, s.jL)(), [x, f] = (0, _.useState)(null), [y, p] = (0, _.useState)(I.AA.METHODS_MENU), [g, h] = (0, _.useState)(null), b = (0, _.useCallback)((async () => {
                            await Promise.all([m((0, pt.ux)()), yt.y.getAllFees().then((t => {
                                const n = null == t ? void 0 : t.data[0];
                                n && f(n)
                            }))])
                        }), [m]), v = (0, Ae.N)(b), S = (0, _.useCallback)((t => {
                            p(I.AA.WALLET_FORM), h(t)
                        }), [p, h]), j = (0, _.useMemo)((() => {
                            var n, a;
                            return (null != (n = null == o || null == (a = o.coins[t]) ? void 0 : a.methods) ? n : []).map((t => {
                                var n;
                                return {
                                    method: t,
                                    title: null != o && o.methods ? null == (n = Object.values(o.methods).find((n => n.value === t))) ? void 0 : n.value : void 0
                                }
                            }))
                        }), [t, o]), C = (0, _.useMemo)((() => {
                            var a, i, s, l, r, d, c, m, f, y, p, g;
                            const h = null == o ? void 0 : o.cryptoStats[t],
                                b = null == n ? void 0 : n.currencies[t],
                                A = null == x ? void 0 : x.coinWithdrawal[t].CRYPTOCOIN,
                                v = null != (a = null == A ? void 0 : A.feePer) ? a : 0,
                                S = null != (i = null == A ? void 0 : A.feeAbs) ? i : 0,
                                j = null != (s = null == h ? void 0 : h.networkFee) ? s : 0;
                            let C = u("fees.charge.free");
                            var T;
                            if (S > 0 && v > 0) C = `${w.DW.currencySymbol("",S,null!=(T=null==b?void 0:b.decimals)?T:2)} + ${v}`;
                            else if (S > 0 && !v) {
                                var N;
                                C = w.DW.currencySymbol("", S, null != (N = null == b ? void 0 : b.decimals) ? N : 2)
                            } else !S && v > 0 && (C = v.toString());
                            const _ = Number(null == h ? void 0 : h.maxOriginal) * (1 - v) - S - j,
                                L = (null != (l = null == A ? void 0 : A.maxVerified) ? l : 0) * (1 - v) - S - j,
                                H = w.DW.ceilRoundFloor(Number(null == h ? void 0 : h.min) > _ ? L : _, null != (r = null == b ? void 0 : b.decimals) ? r : 2);
                            return {
                                balance: null != (d = null == h ? void 0 : h.balance) ? d : "",
                                fee: C,
                                limit: null != (c = null == h ? void 0 : h.limit) ? c : "",
                                max: w.DW.currencySymbol("", H > 0 ? H : 0, null != (m = null == b ? void 0 : b.decimals) ? m : 2),
                                min: null != (f = null == h ? void 0 : h.min) ? f : "",
                                networkFee: w.DW.currencySymbol("", null != (y = null == h ? void 0 : h.networkFee) ? y : 0, null != (p = null == b ? void 0 : b.decimals) ? p : 2),
                                utilised: null != (g = null == h ? void 0 : h.utilised) ? g : "",
                                feePer: v,
                                feeAbs: S
                            }
                        }), [x, t, n, u, o]), T = (0, _.useMemo)((() => {
                            var a;
                            return null == n || null == (a = n.currencies[t]) ? void 0 : a.digitalCurrencyType
                        }), [t, n]), N = (0, _.useMemo)((() => {
                            var n, s;
                            return {
                                [I.AA.METHODS_MENU]: (0, A.jsx)(bt, {
                                    balanceData: C,
                                    currency: t,
                                    onMethodSelect: S,
                                    withdrawalMethods: j
                                }),
                                [I.AA.WALLET_FORM]: (0, A.jsx)(Mt, {
                                    balanceData: C,
                                    currency: t,
                                    digitalCurrencyType: T,
                                    resetSelectedCcy: () => a(null),
                                    title: null != (n = "method." + (null == (s = j.find((({
                                        method: t
                                    }) => t === g))) || null == (s = s.title) ? void 0 : s.toUpperCase())) ? n : "",
                                    successPaymentOut: i,
                                    setSuccessPaymentOut: r
                                })
                            }
                        }), [C, t, T, g, S, a, r, i, j]);
                        return (0, _.useEffect)((() => {
                            p(new URLSearchParams(d).get("wallet") ? I.AA.WALLET_FORM : I.AA.METHODS_MENU), h(null)
                        }), [t, d]), (0, _.useEffect)((() => {
                            m((0, l.Sd)(!1))
                        })), {
                            activeStep: y,
                            steps: N,
                            loadingStatus: v
                        }
                    }({
                        currency: t,
                        currencyStatic: d,
                        selectCurrency: n,
                        successPaymentOut: a,
                        setSuccessPaymentOut: r,
                        withdrawalMetaData: o
                    });
                return (0, A.jsx)(i.qH, {
                    loadingStatus: x,
                    loadingProgressType: i.cV.CIRCULAR,
                    children: (0, A.jsx)(j.A, {
                        "data-test-id": "funds-payment-out-digital-card",
                        sx: {
                            width: "100%",
                            boxShadow: "none",
                            padding: 0
                        },
                        children: m[u]
                    })
                })
            }

            function Et({
                currency: t,
                onAllowedMethodSelected: n,
                withdrawalMetaData: a,
                currencyStatic: s,
                bankMetaData: l,
                isCcyFiatSelectionAvailable: r
            }) {
                const {
                    t: o
                } = (0, c.Bd)(), x = (0, y.A)(), f = (0, S.A)(x.breakpoints.down("md")), [p, g] = (0, _.useState)(!1), {
                    withdrawalMethods: b,
                    fiatBalance: v,
                    onPaymentMethodSelection: j
                } = function({
                    bankMetaData: t,
                    currency: n,
                    currencyStatic: a,
                    onAllowedMethodSelected: i,
                    withdrawalMetaData: s,
                    isCcyFiatSelectionAvailable: l,
                    openDisabledTipsModal: r
                }) {
                    var o, d, u, c, m, x;
                    const {
                        onOpenGatewayWindow: f
                    } = (0, J.Un)(I.Tn.CASH_OUT), y = (0, _.useMemo)((() => {
                        var a, i, l;
                        const r = null != (a = null == s || null == (i = s.fiats[n]) ? void 0 : i.methods) ? a : [];
                        return Object.keys(null != (l = null == t ? void 0 : t.methods) ? l : {}).includes(I.Tn.CASH_OUT) ? [...r, I.Tn.CASH_OUT] : r
                    }), [t, n, s]);
                    return {
                        fiatBalance: w.DW.currencySymbol(null != (o = null == a || null == (d = a.currencies) || null == (d = d[n]) ? void 0 : d.symbol) ? o : "", null != (u = Number(null == s || null == (c = s.fiatStats[n]) ? void 0 : c.balance)) ? u : 0, null != (m = null == a || null == (x = a.currencies) || null == (x = x[n]) ? void 0 : x.decimals) ? m : 2),
                        onPaymentMethodSelection: (0, _.useCallback)((t => {
                            l ? (i(t, t === I.Tn.CASH_OUT ? I.AA.METHODS_MENU : I.AA.BANK_ACCOUNTS_LIST), t === I.Tn.CASH_OUT && f()) : r()
                        }), [i, f, l, r]),
                        withdrawalMethods: y
                    }
                }({
                    bankMetaData: l,
                    currency: t,
                    currencyStatic: s,
                    onAllowedMethodSelected: n,
                    withdrawalMetaData: a,
                    isCcyFiatSelectionAvailable: r,
                    openDisabledTipsModal: () => g(!0)
                });
                return (0, A.jsxs)(N.A, {
                    "data-test-id": "funds-payment-out-fiat-methods-menu",
                    sx: Object.assign({
                        color: "grey.600"
                    }, x.mixins.pdaxTextColor),
                    children: [(0, A.jsxs)(N.A, {
                        sx: Object.assign({
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }, f ? {
                            alignItems: "center"
                        } : {}),
                        children: [!f && (0, A.jsx)(d.A, {
                            "data-test-id": "funds-payment-out-fiat-title",
                            variant: u.dL.H18_BOLD,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o("withdrawal.select.method"))
                            }
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, x.mixins.regularDivider)
                        }), (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                mx: "auto",
                                py: 1.25
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("label.withdraw.balance"))
                                }
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-fiat-balance",
                                variant: u.dL.H18_BOLD,
                                sx: {
                                    color: "common.brightGreen",
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(v)
                                }
                            })]
                        }), f && (0, A.jsxs)(A.Fragment, {
                            children: [(0, A.jsx)(T.A, {
                                sx: Object.assign({
                                    width: 1
                                }, x.mixins.regularDivider)
                            }), (0, A.jsxs)(N.A, {
                                "data-test-id": `funds-payment-out-fiat-methods-${t}-flag`,
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    pt: 2.5,
                                    pb: 1
                                },
                                children: [(0, A.jsx)(h.A, {
                                    component: "img",
                                    sx: {
                                        width: 65
                                    },
                                    image: `/images/currencies/fiat/${t}.svg`
                                }), (0, A.jsx)(d.A, {
                                    variant: u.dL.H18_BOLD,
                                    sx: {
                                        textAlign: "center"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(t)
                                    }
                                })]
                            })]
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, x.mixins.regularDivider)
                        }), f && (0, A.jsx)(d.A, {
                            "data-test-id": "funds-payment-out-fiat-title",
                            variant: u.dL.H18_BOLD,
                            sx: {
                                mt: 2.5
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(o("withdrawal.select.method"))
                            }
                        }), (0, A.jsx)(N.A, {
                            "data-test-id": "funds-payment-out-fiat-method-buttons-container",
                            sx: Object.assign({
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-around",
                                padding: "60px"
                            }, f ? {
                                width: "100%",
                                py: 2.5
                            } : {}),
                            children: null == b ? void 0 : b.map((t => (0, A.jsx)(ne, {
                                methodType: t,
                                onMethodClick: j
                            }, t)))
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, x.mixins.regularDivider)
                        })]
                    }), (0, A.jsx)(i.fd, {
                        isShowDialog: p,
                        closeDisabledTipsModal: () => g(!1),
                        title: o("v3.dashboard.withdraw.ban_title"),
                        desc: o("v3.dashboard.withdraw.ban_desc")
                    })]
                })
            }

            function Ot({
                id: t,
                alias: n,
                bankName: a,
                classProp: i,
                "data-test-id": s,
                onBankSelect: r
            }) {
                const o = (0, y.A)(),
                    {
                        t: d
                    } = (0, c.Bd)();
                return (0, A.jsx)(Ce.Ay, {
                    "data-test-id": s,
                    container: !0,
                    sx: {
                        borderRadius: "5px",
                        border: `1px solid ${o.palette.common.pageText}`,
                        borderLeft: `15px solid ${o.palette.common.red}`,
                        marginBottom: "15px",
                        transition: "0.25s",
                        "&:hover": {
                            boxShadow: `2px 2px 2px 2px ${o.palette.secondary.main}`,
                            cursor: "pointer"
                        }
                    },
                    onClick: () => {
                        r(t)
                    },
                    children: (0, A.jsxs)(Ce.Ay, {
                        item: !0,
                        sx: {
                            padding: "10px",
                            paddingLeft: "25px"
                        },
                        typography: u.dL.H14_BOLD,
                        container: !0,
                        flexDirection: "column",
                        children: [(0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            container: !0,
                            "data-test-id": "list-item-name",
                            children: [(0, A.jsx)(Ce.Ay, {
                                sm: 4,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(d("bankinfo.table.bank"))
                                }
                            }), (0, A.jsx)(Ce.Ay, {
                                sm: 8,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != a ? a : "")
                                }
                            })]
                        }), (0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            container: !0,
                            "data-test-id": "list-item-method",
                            children: [(0, A.jsx)(Ce.Ay, {
                                sm: 4,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(d("bankinfo.table.method"))
                                }
                            }), (0, A.jsx)(Ce.Ay, {
                                sm: 8,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(d(`method.${(0,l.OV)(i)}`))
                                }
                            })]
                        }), (0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            container: !0,
                            sx: {
                                marginTop: "10px",
                                color: "grey.600"
                            },
                            "data-test-id": "list-item-alias",
                            children: [(0, A.jsx)(Ce.Ay, {
                                sm: 4,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(d("bankinfo.table.alias"))
                                }
                            }), (0, A.jsx)(Ce.Ay, {
                                sm: 8,
                                item: !0,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(n)
                                }
                            })]
                        })]
                    })
                })
            }

            function kt({
                selectedCcy: t,
                onAddBankButtonClick: n,
                setActiveStep: a,
                setSelectedBank: i
            }) {
                const r = (0, s.jL)(),
                    {
                        t: o
                    } = (0, c.Bd)(),
                    x = (0, y.A)(),
                    f = (0, s.GV)(l.Ur),
                    p = (0, s.GV)(l.SJ),
                    g = (0, _.useCallback)((t => {
                        var n;
                        const s = null != (n = null == p ? void 0 : p.find((n => n.id === t))) ? n : null;
                        i(s), a(I.AA.BANK_ACCOUNT_DETAILS), r((0, l.dg)(s))
                    }), [r, p, a, i]);
                (0, _.useEffect)((() => {
                    window.scrollTo(0, 0)
                }), []);
                const b = (0, _.useMemo)((() => {
                    const n = null == p ? void 0 : p.filter((n => n.ccy === t));
                    return null != n && n.length ? (0, A.jsxs)(Ce.Ay, {
                        container: !0,
                        flexDirection: "column",
                        "data-test-id": "funds-banks-list",
                        sx: {
                            width: "100%"
                        },
                        children: [(0, A.jsx)(Ce.Ay, {
                            item: !0,
                            sm: 12,
                            sx: {
                                width: "100%"
                            },
                            children: (0, A.jsx)(d.A, {
                                "data-test-id": "funds-banks-list-label",
                                variant: u.dL.CAPTION_18_MEDIUM_CAP,
                                sx: {
                                    display: "block",
                                    color: "grey.600",
                                    paddingBottom: "10px",
                                    marginBottom: "20px",
                                    borderBottom: `1px solid ${x.palette.secondary.main}`
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("heading.bankaccounts.label"))
                                }
                            })
                        }), (0, A.jsx)(Ce.Ay, {
                            item: !0,
                            sm: 12,
                            sx: {
                                width: "100%"
                            },
                            children: n.sort(((t, n) => n.createDateTime - t.createDateTime)).map((({
                                bankName: t,
                                bankI18nKey: n,
                                institution: a,
                                id: i,
                                nameOfBank: s,
                                class: l,
                                alias: r
                            }, d) => (0, A.jsx)(Ot, {
                                "data-test-id": `funds-banks-list-item-${r}`,
                                id: i,
                                bankName: n ? o(n) : t || a || s,
                                alias: r,
                                classProp: null != l ? l : "",
                                onBankSelect: g
                            }, d)))
                        })]
                    }) : (0, A.jsxs)(Ce.Ay, {
                        container: !0,
                        flexDirection: "column",
                        "data-test-id": "add-bank-list-no-items-message",
                        children: [(0, A.jsx)(Ce.Ay, {
                            item: !0,
                            container: !0,
                            justifyContent: "center",
                            sm: 12,
                            children: (0, A.jsx)(h.A, {
                                component: "img",
                                sx: {
                                    width: 150,
                                    height: 150,
                                    marginBottom: "10px"
                                },
                                image: "/images/funds/add_bank_account.svg"
                            })
                        }), (0, A.jsxs)(Ce.Ay, {
                            item: !0,
                            sm: 12,
                            sx: {
                                pb: 3,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            },
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": "funds-no-bank-accounts",
                                variant: u.dL.H16_BOLD_UP,
                                sx: {
                                    color: "grey.600",
                                    textAlign: "center",
                                    display: "block"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("bankinfo.no_accounts_yet"))
                                }
                            }), !(null != f && f.payoutAddBankDisable) && (0, A.jsx)(d.A, {
                                "data-test-id": "funds-no-bank-accounts",
                                variant: u.dL.H16_BOLD_UP,
                                sx: {
                                    color: "grey.600",
                                    textAlign: "center",
                                    display: "block"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("bankinfo.no_accounts_yet_add_one"))
                                }
                            })]
                        })]
                    })
                }), [null == f ? void 0 : f.payoutAddBankDisable, p, g, t, o, x.palette.secondary.main]);
                return (0, A.jsxs)(Ce.Ay, {
                    container: !0,
                    sx: {
                        padding: x.spacing(1, 2)
                    },
                    children: [(0, A.jsx)(Ce.Ay, {
                        item: !0,
                        sm: 12,
                        sx: {
                            width: "100%"
                        },
                        children: b
                    }), !(null != f && f.payoutAddBankDisable) && (0, A.jsx)(Ce.Ay, {
                        sm: 12,
                        item: !0,
                        container: !0,
                        justifyContent: "center",
                        sx: {
                            marginTop: "15px",
                            padding: "15px 0"
                        },
                        children: (0, A.jsx)(X.A, {
                            "data-test-id": "add-bank-button",
                            sx: {
                                padding: "10px 15px",
                                width: "185px"
                            },
                            variant: "contained",
                            onClick: n,
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(o("button.addbank.label"))
                                }
                            })
                        })
                    })]
                })
            }
            var Bt = a(787),
                Rt = a(19528),
                zt = a(76320);

            function Ft({
                currency: t,
                onCancel: n,
                onSuccess: a
            }) {
                const {
                    t: i
                } = (0, c.Bd)(), o = (0, y.A)(), x = (0, s.GV)(l.xH), f = (0, s.GV)(r.T0), p = (0, s.GV)(l.vM), {
                    onSubmit: g,
                    form: h,
                    getFooterI18nString: b,
                    methodsAvailable: v,
                    formValues: S,
                    methodSelected: j,
                    isLoading: C,
                    isMethodWithDynamicFields: T,
                    generalError: N,
                    countrySelected: _,
                    isCountryFieldRequired: L,
                    countriesItems: H
                } = (0, Bt.Tv)({
                    currency: t,
                    userCurrentSubaccount: f,
                    bankMetaData: x,
                    onSuccess: a,
                    isBankWireIntermediaryExpanded: p
                });
                return (0, A.jsx)(Ce.Ay, {
                    container: !0,
                    flexDirection: "column",
                    "data-test-id": "add-bank-form",
                    children: (0, A.jsx)(ie.Op, Object.assign({}, h, {
                        children: j && (0, A.jsxs)(se.lV, {
                            controls: (0, A.jsx)(se.LT, {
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
                                primaryButtonLoading: C
                            }),
                            onSubmit: g,
                            children: [(0, A.jsx)(Ce.Ay, {
                                item: !0,
                                sm: 12,
                                children: (0, A.jsx)(d.A, {
                                    "data-test-id": "add-bank-form-label",
                                    variant: u.dL.H18_BOLD,
                                    sx: {
                                        color: o.palette.grey[600],
                                        borderBottom: `1px solid ${o.palette.grey[400]}`,
                                        paddingBottom: "10px",
                                        marginBottom: "20px",
                                        display: "block"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(i("button.addbank.label"))
                                    }
                                })
                            }), (0, A.jsx)(Ce.Ay, {
                                item: !0,
                                sm: 12,
                                children: b(j) && (0, A.jsx)(d.A, {
                                    "data-test-id": "add-bank-form-instructions",
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(i(`bankinfo.${b(j)}.footer.instructions`))
                                    }
                                })
                            }), (0, A.jsxs)(Ce.Ay, {
                                item: !0,
                                sm: 12,
                                container: !0,
                                flexDirection: "column",
                                children: [(0, A.jsx)(d.A, {
                                    "data-test-id": "form-methods-select-label",
                                    sx: {
                                        margin: "10px 0",
                                        color: o.palette.grey[900],
                                        display: "block"
                                    },
                                    variant: u.dL.BODY_14_LIGHT_UP,
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(i("heading.transfermethod.label"))
                                    }
                                }), (0, A.jsx)(se.FX, {
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    selectStyle: o.mixins.defaultSelectComponentStyle,
                                    "data-test-id": "form-methods-select",
                                    id: "form-methods-select",
                                    items: v,
                                    name: "method"
                                })]
                            }), L(j) && (0, A.jsxs)(Ce.Ay, {
                                item: !0,
                                sm: 12,
                                container: !0,
                                flexDirection: "column",
                                children: [(0, A.jsxs)(d.A, {
                                    "data-test-id": "form-country-select-label",
                                    sx: {
                                        margin: "10px 0",
                                        color: o.palette.grey[900],
                                        display: "block"
                                    },
                                    variant: u.dL.BODY_14_LIGHT_UP,
                                    component: "div",
                                    children: [m.NN.sanitizeHtml(i("heading.bank.generic.country.label")), (0, A.jsx)(d.A, {
                                        component: "span",
                                        sx: {
                                            color: "red",
                                            marginLeft: "4px"
                                        },
                                        variant: u.dL.BODY_14_LIGHT_UP,
                                        children: "*"
                                    })]
                                }), (0, A.jsx)(se.FX, {
                                    formControlStyles: {
                                        width: "100%"
                                    },
                                    selectStyle: o.mixins.defaultSelectComponentStyle,
                                    "data-test-id": "form-country-select",
                                    id: "form-country-select",
                                    disabled: !1,
                                    items: H,
                                    name: "country"
                                })]
                            }), T(j) ? Object.keys(S[j]).map((t => (0, A.jsx)(Ce.Ay, {
                                container: !0,
                                flexDirection: "column",
                                children: (0, A.jsx)(Ce.Ay, {
                                    sm: 12,
                                    item: !0,
                                    children: (0, A.jsx)(Rt.q, {
                                        fieldName: t,
                                        method: j
                                    })
                                })
                            }, t))) : (0, A.jsx)(zt.Q, {
                                selectedCurrency: t,
                                methodSelected: j,
                                countrySelected: _
                            }), N && (0, A.jsx)(Ce.Ay, {
                                item: !0,
                                sm: 12,
                                sx: {
                                    marginTop: "20px"
                                },
                                container: !0,
                                flexDirection: "column",
                                children: (0, A.jsx)(d.A, {
                                    variant: u.dL.BODY_14_MEDIUM,
                                    sx: {
                                        color: o.palette.error.main,
                                        fontFamily: "Lato"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(N)
                                    }
                                })
                            })]
                        })
                    }))
                })
            }
            let Pt = function(t) {
                return t.SELECT_BANK = "SELECT_BANK", t.ADD_BANK = "ADD_BANK", t
            }({});

            function Vt({
                ccy: t,
                setActiveStep: n,
                setSelectedBank: a
            }) {
                const o = (0, s.GV)(r.T0),
                    {
                        currentStep: d,
                        fundsBankSelectionSteps: u,
                        loadingStatus: c
                    } = function({
                        ccy: t,
                        setActiveStep: n,
                        setSelectedBank: a,
                        userCurrentSubaccount: i
                    }) {
                        const [r, o] = (0, _.useState)(Pt.SELECT_BANK), d = (0, s.jL)(), u = (0, _.useCallback)((async () => {
                            var t;
                            await d((0, l.nA)(null != (t = null == i ? void 0 : i.uuid) ? t : ""))
                        }), [d, i]), c = (0, Ae.N)(u, r);
                        return {
                            currentStep: r,
                            fundsBankSelectionSteps: (0, _.useMemo)((() => ({
                                [Pt.SELECT_BANK]: (0, A.jsx)(kt, {
                                    selectedCcy: t,
                                    onAddBankButtonClick: () => {
                                        o(Pt.ADD_BANK)
                                    },
                                    setActiveStep: n,
                                    setSelectedBank: a
                                }),
                                [Pt.ADD_BANK]: (0, A.jsx)(Ft, {
                                    currency: t,
                                    onCancel: () => {
                                        o(Pt.SELECT_BANK)
                                    },
                                    onSuccess: () => {
                                        o(Pt.SELECT_BANK)
                                    }
                                })
                            })), [t, n, a]),
                            loadingStatus: c
                        }
                    }({
                        ccy: t,
                        setActiveStep: n,
                        setSelectedBank: a,
                        userCurrentSubaccount: o
                    });
                return (0, A.jsx)(i.qH, {
                    loadingStatus: c,
                    loadingProgressType: i.cV.CIRCULAR,
                    children: u[d]
                })
            }
            const Ut = {
                25: 25,
                50: 50,
                75: 75,
                100: 100,
                max: 99
            };

            function Gt({
                bankId: t,
                currency: n,
                currencyStatic: a,
                setSuccessPaymentOut: i,
                withdrawalMetaData: o
            }) {
                var x, f, p, g;
                const {
                    t: h
                } = (0, c.Bd)(), b = (0, y.A)(), v = (0, S.A)(b.breakpoints.down("md")), j = (0, s.GV)(r.T0), {
                    amountErrorMessage: C,
                    amountErrorMessageParam: L,
                    bankMethod: H,
                    bankName: M,
                    bankTransferOutPlaceholder: D,
                    errorMessage: E,
                    formMethods: O,
                    isOpen: k,
                    onCancel: B,
                    onMaximumHandle: R,
                    onPaymentOutHandle: z,
                    onSubmit: F,
                    onTransferFormInputChange: P,
                    percentControls: V,
                    transferFormInputValue: U,
                    isBalanceNotEnoughToWithdraw: G
                } = function({
                    bankId: t,
                    currency: n,
                    currencyStatic: a,
                    setSuccessPaymentOut: i,
                    withdrawalMetaData: o,
                    userCurrentSubaccount: d
                }) {
                    const [u, m] = (0, _.useState)(!1), [x, f] = (0, _.useState)(""), [y, p] = (0, _.useState)(""), [g, h] = (0, _.useState)(""), {
                        t: b,
                        i18n: {
                            resolvedLanguage: A
                        }
                    } = (0, c.Bd)(), v = (0, s.GV)(r.$u), S = (null == v ? void 0 : v.accountClassification) === w.tM.PI, j = (0, _.useMemo)((() => {
                        var a;
                        return `${null==o||null==(a=o.banks[n])||null==(a=a[parseInt(t)])?void 0:a.methodAlias.split(".")[0]}`
                    }), [t, n, o]), {
                        getMinLimitAmount: C
                    } = (0, l.VS)(), T = C({
                        isPI: S,
                        actionType: "withdrawal",
                        transferType: j === I.Tn.BANK_WIRE ? "bankWire" : "bankTransfer",
                        ccy: n
                    }), N = (0, _.useMemo)((() => ({
                        bankTransferAmount: "",
                        bankTransferPercentControls: 0
                    })), []), L = (0, ie.mN)({
                        mode: "onChange",
                        defaultValues: N
                    }), H = (0, _.useMemo)((() => {
                        var a, i;
                        return Number(null == o ? void 0 : o.fiatStats[n].balance) < Number(null == o || null == (a = o.banks[n]) || null == (a = a[t]) ? void 0 : a.min) || Number(null == o || null == (i = o.banks[n]) || null == (i = i[t]) ? void 0 : i.maxOriginal) < 0
                    }), [t, n, null == o ? void 0 : o.banks, null == o ? void 0 : o.fiatStats]), M = (0, _.useCallback)((() => {
                        m(!1)
                    }), []), D = (0, _.useCallback)((() => {
                        m(!0)
                    }), [m]), E = L.watch("bankTransferPercentControls"), O = L.watch("bankTransferAmount"), k = (0, _.useMemo)((() => {
                        var a, i;
                        return null != (a = null == o || null == (i = o.banks[n]) || null == (i = i[parseInt(t)]) ? void 0 : i.limit) ? a : "0"
                    }), [n, t, o]), B = (0, _.useMemo)((() => {
                        var a, i;
                        return null != (a = null == o || null == (i = o.banks[n]) || null == (i = i[parseInt(t)]) ? void 0 : i.availableBalance) ? a : "0"
                    }), [n, t, o]), R = (0, _.useMemo)((() => {
                        var a, i;
                        return null != (a = null == o || null == (i = o.banks[n]) || null == (i = i[parseInt(t)]) ? void 0 : i.max) ? a : "0"
                    }), [n, t, o]), z = (0, _.useCallback)((() => {
                        var a, i;
                        L.setValue("bankTransferAmount", H ? "0" : null != (a = null == o || null == (i = o.banks[n]) || null == (i = i[parseInt(t)]) ? void 0 : i.max) ? a : "")
                    }), [t, n, L, H, null == o ? void 0 : o.banks]), F = (0, _.useCallback)((() => {
                        L.setValue("bankTransferPercentControls", 0)
                    }), [L]), P = String(b("placeholder.min.amount", {
                        param0: null != T ? T : 0
                    })), V = (0, _.useMemo)((() => `method.${j}`), [j]), U = (0, _.useMemo)((() => {
                        var a;
                        return null == o || null == (a = o.banks[n]) || null == (a = a[parseInt(t)]) ? void 0 : a.alias
                    }), [t, n, o]), {
                        requestWith2FA: G
                    } = (0, jt.rA)(W.p.submitCashWithdrawal, (t => {
                        var a, s, l;
                        i(!0), (0, J.KI)("withdraw_amount_cta", "withdraw", null != n ? n : "", null != A ? A : "", w.DW.convertFromLocalString(null != (a = null == t || null == (s = t.data) || null == (s = s.metaData) ? void 0 : s.utilized) ? a : "0"), null != (l = null == d ? void 0 : d.uuid) ? l : "")
                    }), (t => {
                        var n, a, i, s, l, r;
                        f(null != (n = null == (a = t.data) || null == (a = a.error) || null == (a = a.errors) || null == (a = a.amount) ? void 0 : a.i18n) ? n : ""), p(null != (i = null == (s = t.data) || null == (s = s.error) || null == (s = s.errors) || null == (s = s.amount) || null == (s = s.params) ? void 0 : s.param0) ? i : ""), h(null != (l = null == (r = t.data) || null == (r = r.error) ? void 0 : r.i18n) ? l : ""), M()
                    })), $ = (0, _.useCallback)((() => {
                        var a;
                        G({
                            accountGroupUuid: null != (a = null == d ? void 0 : d.uuid) ? a : "",
                            amount: Number(O),
                            ccy: n,
                            withdrawMethod: "bank",
                            withdrawMethodId: t
                        })
                    }), [t, n, G, O, null == d ? void 0 : d.uuid]);
                    return (0, _.useEffect)((() => {
                        "." === (null == O ? void 0 : O[0]) && L.setValue("bankTransferAmount", `0${O}`)
                    }), [L, O]), (0, _.useEffect)((() => {
                        if (E) {
                            let t;
                            99 === Number(E) ? (console.log("1. maxAvailable:" + R), t = Number(R), Number(R) > Number(k) && (console.log("2. maxAvailable limit:" + k), t = Number(k))) : (console.log("3. maxTransfer:" + B), t = Number(B) * (Number(E) / 100), t > Number(k) && (console.log("4. maxTransfer limit:" + k), t = Number(k), setTimeout((() => {
                                L.setValue("bankTransferPercentControls", 99)
                            }), 382))), L.setValue("bankTransferAmount", t.toString())
                        }
                    }), [L, B, R, E, k]), (0, _.useEffect)((() => {
                        L.reset({
                            bankTransferAmount: "",
                            bankTransferPercentControls: 0
                        })
                    }), [n, L]), (0, _.useEffect)((() => {
                        f(""), h("")
                    }), [O]), {
                        amountErrorMessage: x,
                        amountErrorMessageParam: y,
                        bankMethod: V,
                        bankName: U,
                        bankTransferOutPlaceholder: P,
                        errorMessage: g,
                        formMethods: L,
                        isOpen: u,
                        onCancel: M,
                        onMaximumHandle: z,
                        onPaymentOutHandle: D,
                        onSubmit: $,
                        onTransferFormInputChange: F,
                        percentControls: Ut,
                        transferFormInputValue: O,
                        isBalanceNotEnoughToWithdraw: H
                    }
                }({
                    bankId: t,
                    currency: n,
                    currencyStatic: a,
                    setSuccessPaymentOut: i,
                    withdrawalMetaData: o,
                    userCurrentSubaccount: j
                });
                return (0, A.jsx)(ie.Op, Object.assign({}, O, {
                    children: (0, A.jsxs)(se.lV, {
                        formStyles: {
                            width: "100%",
                            textTransform: "uppercase",
                            overflow: "unset"
                        },
                        "data-test-id": "payment-out-bank-transfer-form",
                        onSubmit: F,
                        controls: (0, A.jsx)(Ht, {
                            onCancel: B,
                            isOpen: k,
                            onSubmit: F,
                            submitButtonText: "nav.label.withdraw",
                            amountLabel: "heading.amount.label",
                            totalAmount: `${w.DW.currencySymbol(null!=(x=null==a?void 0:a.currencies[n].symbol)?x:"",Number(U),null!=(f=null==a?void 0:a.currencies[n].decimals)?f:2)} ${n}`,
                            bankMethod: H
                        }),
                        children: [(0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                width: 1,
                                py: 2.5
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: v ? u.dL.H14_BOLD_UP : u.dL.H16_BOLD_UP,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(`${h("heading.ccy.label.fiat")}`)
                                }
                            }), (0, A.jsxs)(N.A, {
                                sx: {
                                    display: "flex"
                                },
                                children: [(0, A.jsx)(se.bg, {
                                    "data-test-id": "funds-payment-out-bank-transfer-form-field-amount-error",
                                    errorData: C,
                                    transParams: {
                                        amount: L
                                    },
                                    fieldName: "bankTransferAmount",
                                    sx: Object.assign({
                                        mr: 3
                                    }, b.typography[u.dL.H16_BOLD], {
                                        textTransform: "none",
                                        color: "red"
                                    })
                                }), (0, A.jsx)(d.A, {
                                    variant: v ? u.dL.H14_BOLD_UP : u.dL.H16_BOLD_UP,
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(`${h("heading.amount.label")}`)
                                    }
                                })]
                            })]
                        }), (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                color: "common.brightGreen",
                                "& .MuiOutlinedInput-input": Object.assign({
                                    width: 1,
                                    height: "" + (v ? "35px" : "50px"),
                                    p: "5px 10px",
                                    textAlign: "end"
                                }, b.typography.H28BoldUp, {
                                    fontSize: {
                                        xs: 14,
                                        sm: 18,
                                        md: 28
                                    },
                                    color: "inherit",
                                    "&::placeholder": {
                                        color: "grey.700"
                                    }
                                }),
                                "& .MuiOutlinedInput-root": {
                                    width: 1,
                                    color: "inherit"
                                }
                            },
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-currency",
                                variant: v ? u.dL.H18_BOLD_UP : u.dL.H28_BOLD_UP,
                                sx: {
                                    color: "text.primary"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(h(`ccy.label.${n}`))
                                }
                            }), (0, A.jsx)(et.A, {
                                sx: Object.assign({
                                    width: "75%"
                                }, b.mixins.modalInputComponentStyle),
                                children: (0, A.jsx)(se.dD, {
                                    name: "bankTransferAmount",
                                    id: "funds-payment-out-bank-transfer-form-input",
                                    "data-test-id": "funds-payment-out-bank-transfer-form-input",
                                    prefix: null != (p = null == a ? void 0 : a.currencies[n].symbol) ? p : "",
                                    fixedDecimalScale: !0,
                                    allowNegative: !1,
                                    decimalScale: null != (g = null == a ? void 0 : a.currencies[n].decimals) ? g : 0,
                                    placeholder: D,
                                    disabled: G,
                                    sx: Object.assign({}, G ? {
                                        input: {
                                            cursor: "not-allowed"
                                        }
                                    } : {}),
                                    onChange: P
                                })
                            })]
                        }), (0, A.jsx)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-end",
                                width: 1,
                                pb: 2
                            },
                            children: (0, A.jsx)(ie.xI, {
                                render: ({
                                    field: t
                                }) => (0, A.jsx)(tt.A, Object.assign({
                                    row: !0
                                }, t, {
                                    "data-test-id": "funds-payment-out-bank-transfer-form-radio-group",
                                    children: Object.keys(V).map((t => (0, A.jsx)(nt.A, {
                                        value: V[t],
                                        control: (0, A.jsx)(at.A, {
                                            "data-test-id": `funds-payment-out-bank-transfer-form-radio-${t}%`,
                                            disabled: G,
                                            sx: b.mixins.checkBox
                                        }),
                                        label: "max" === t ? h("v3.funds.max.label") : t + "%"
                                    }, V[t])))
                                })),
                                name: "bankTransferPercentControls",
                                control: O.control
                            })
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, b.mixins.regularDivider)
                        }), (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                width: 1,
                                pt: 2
                            },
                            children: [(0, A.jsx)(d.A, {
                                variant: v ? u.dL.H14_BOLD_UP : u.dL.H16_BOLD_UP,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(`${h("heading.withdraw.method.label")}`)
                                }
                            }), (0, A.jsx)(d.A, {
                                variant: v ? u.dL.H14_BOLD_UP : u.dL.H16_BOLD_UP,
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(`${h("heading.bank.label")}`)
                                }
                            })]
                        }), (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                width: 1,
                                pt: 1,
                                pb: 2
                            },
                            children: [(0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-bank-method",
                                variant: v ? u.dL.H18_BOLD_UP : u.dL.H28_BOLD_UP,
                                sx: {
                                    color: "text.primary"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(h(H))
                                }
                            }), (0, A.jsx)(d.A, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-bank-name",
                                variant: v ? u.dL.H18_BOLD_UP : u.dL.H28_BOLD_UP,
                                sx: {
                                    color: "text.primary"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(null != M ? M : "")
                                }
                            })]
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, b.mixins.regularDivider)
                        }), (0, A.jsx)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                minHeight: 20,
                                py: 1.25
                            },
                            children: (0, A.jsx)(se.bg, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-field-error",
                                errorData: E,
                                fieldName: "bankTransferAmount",
                                sx: Object.assign({
                                    mr: 3
                                }, b.typography[u.dL.H16_BOLD], {
                                    textTransform: "none",
                                    color: "error.main"
                                })
                            })
                        }), (0, A.jsxs)(N.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                width: 1,
                                ".MuiButtonBase-root:disabled": {
                                    cursor: "not-allowed",
                                    pointerEvents: "auto"
                                }
                            },
                            children: [(0, A.jsx)(X.A, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-max-button",
                                sx: Object.assign({}, b.mixins.CancelButton, {
                                    height: 45,
                                    width: 285,
                                    marginRight: 2,
                                    padding: "10px 15px 10px 10px"
                                }),
                                color: "secondary",
                                variant: "contained",
                                onClick: R,
                                children: (0, A.jsx)(d.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(h("label.withdraw.max"))
                                    }
                                })
                            }), (0, A.jsx)(X.A, {
                                "data-test-id": "funds-payment-out-bank-transfer-form-payment-out-button",
                                color: "primary",
                                variant: "contained",
                                disabled: Number(U) <= 0 || !M || G,
                                sx: Object.assign({}, b.mixins.ConfirmButton, {
                                    height: 45,
                                    width: 285,
                                    padding: "10px 15px 10px 10px",
                                    borderRadius: 1
                                }),
                                onClick: z,
                                children: (0, A.jsx)(d.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: m.NN.sanitizeHtml(h("nav.label.withdraw"))
                                    }
                                })
                            })]
                        })]
                    })
                }))
            }

            function $t({
                balanceData: t,
                currency: n,
                currencyStatic: a,
                resetSelectedCcy: i,
                selectedBank: s,
                setSuccessPaymentOut: l,
                successPaymentOut: r,
                withdrawalMetaData: o
            }) {
                var d;
                const u = (0, y.A)(),
                    c = (0, _.useMemo)((() => {
                        var t, i, s;
                        const l = null == o ? void 0 : o.accountMaintenanceFee,
                            r = null == a ? void 0 : a.currencies[n];
                        return {
                            ccy: null == l ? void 0 : l.ccy,
                            fee: w.DW.currencySymbol(null != (t = null == r ? void 0 : r.symbol) ? t : "", null != (i = Number(null == l ? void 0 : l.fee)) ? i : 0, null != (s = null == r ? void 0 : r.decimals) ? s : 2)
                        }
                    }), [n, a, o]);
                return (0, A.jsx)(C.A, {
                    "data-test-id": "payment-out-bank-transfer",
                    sx: Object.assign({
                        p: 0,
                        pl: {
                            xs: 0,
                            md: 3
                        },
                        color: "grey.600"
                    }, u.mixins.pdaxTextColor),
                    children: r ? (0, A.jsx)(wt, {
                        onDone: i
                    }) : (0, A.jsxs)(A.Fragment, {
                        children: [(0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, u.mixins.regularDivider)
                        }), (0, A.jsx)(ht, {
                            fiatBalanceData: t,
                            amfData: c,
                            currency: n
                        }), (0, A.jsx)(T.A, {
                            sx: Object.assign({
                                width: 1
                            }, u.mixins.regularDivider)
                        }), (0, A.jsx)(Gt, {
                            bankId: null != (d = null == s ? void 0 : s.id) ? d : "",
                            currency: n,
                            currencyStatic: a,
                            setSuccessPaymentOut: l,
                            withdrawalMetaData: o
                        })]
                    })
                })
            }
            var Wt = a(95697);

            function Kt({
                keyProp: t,
                value: n
            }) {
                var a;
                const {
                    t: i
                } = (0, c.Bd)(), s = (0, y.A)();
                return (0, A.jsxs)(Ce.Ay, {
                    sx: {
                        borderBottom: `1px solid ${s.palette.secondary.main}`,
                        padding: "10px 5px",
                        "&:last-of-type": {
                            borderBottom: "none"
                        }
                    },
                    children: [(0, A.jsx)(Ce.Ay, {
                        sx: {
                            color: "grey.600"
                        },
                        children: i(t)
                    }), (0, A.jsx)(Ce.Ay, {
                        children: (0, A.jsx)(d.A, {
                            sx: {
                                fontWeight: "bolder"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(null != (a = null == n ? void 0 : n.toString()) ? a : "")
                            }
                        })
                    })]
                })
            }

            function Xt({
                accountBSB: t,
                accountName: n,
                accountNumber: a,
                accountType: i,
                alias: s,
                bankName: l,
                ccy: r,
                deleteBankAccount: o,
                isRedirectDisabled: x = !1,
                isSignetBank: f,
                optionalReference: p,
                setActiveStep: g,
                walletAddress: h
            }) {
                const {
                    t: b
                } = (0, c.Bd)(), v = (0, y.A)(), [S, j] = (0, _.useState)(!1);
                return (0, A.jsxs)(Ce.Ay, {
                    children: [(0, A.jsx)(Ce.Ay, {
                        sx: {
                            borderBottom: `1px solid ${v.palette.secondary.main}`,
                            paddingBottom: "10px"
                        },
                        children: (0, A.jsx)(d.A, {
                            sx: {
                                color: `${v.palette.secondary.main}`
                            },
                            variant: u.dL.CAPTION_18_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(b("heading.bankaccounts.label"))
                            }
                        })
                    }), (0, A.jsxs)(Ce.Ay, {
                        children: [!f && a && (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.account.no",
                            value: a
                        }), t && (0, A.jsx)(Kt, {
                            keyProp: "heading.bsb.label",
                            value: t
                        }), (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.bank",
                            value: l
                        }), f && (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.walletAddress.name",
                            value: h
                        }), (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.account.name",
                            value: n
                        }), i && (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.account.type",
                            value: i
                        }), (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.currency.name",
                            value: b(`ccy.label.${r}`)
                        }), p && (0, A.jsx)(Kt, {
                            keyProp: "heading.bank.wire.optionalreference.label",
                            value: p
                        }), (0, A.jsx)(Kt, {
                            keyProp: "bankinfo.table.alias",
                            value: s
                        })]
                    }), (0, A.jsxs)(Ce.Ay, {
                        container: !0,
                        flexDirection: "column",
                        sx: {
                            padding: "10px"
                        },
                        children: [(0, A.jsx)(X.A, {
                            disabled: x,
                            variant: "contained",
                            sx: {
                                marginBottom: "10px"
                            },
                            onClick: () => {
                                g(I.AA.BANK_TRANSFER_FORM)
                            },
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(b("register.label.resetPassword.redirectLink"))
                                }
                            })
                        }), (0, A.jsx)(X.A, {
                            sx: {
                                backgroundColor: `${v.palette.secondary.main}`
                            },
                            variant: "contained",
                            onClick: () => j(!0),
                            children: (0, A.jsx)(d.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(b("default.button.delete.label"))
                                }
                            })
                        }), (0, A.jsxs)(Fe.A, {
                            open: S,
                            onClose: () => j(!1),
                            children: [(0, A.jsx)(Pe.A, {
                                dangerouslySetInnerHTML: {
                                    __html: m.NN.sanitizeHtml(b("withdraw.delete.bank"))
                                }
                            }), (0, A.jsxs)(Wt.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0, A.jsx)(X.A, {
                                    variant: "contained",
                                    onClick: () => j(!1),
                                    sx: {
                                        width: "45%"
                                    },
                                    children: (0, A.jsx)(d.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(b("button.cancel.label"))
                                        }
                                    })
                                }), (0, A.jsx)(X.A, {
                                    sx: {
                                        backgroundColor: `${v.palette.secondary.main}`,
                                        width: "45%"
                                    },
                                    color: "primary",
                                    onClick: o,
                                    children: (0, A.jsx)(d.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: m.NN.sanitizeHtml(b("default.button.delete.label"))
                                        }
                                    })
                                })]
                            })]
                        })]
                    })]
                })
            }

            function qt({
                currency: t,
                selectCurrency: n,
                successPaymentOut: a,
                setSuccessPaymentOut: i,
                isCcyFiatSelectionAvailable: r
            }) {
                const o = (0, y.A)(),
                    d = (0, S.A)(o.breakpoints.down("md")),
                    u = (0, s.GV)(l.EM),
                    m = (0, s.GV)(V.j$),
                    x = (0, s.GV)(l.xH),
                    {
                        activeStep: f,
                        steps: p
                    } = function({
                        bankMetaData: t,
                        currency: n,
                        currencyStatic: a,
                        selectCurrency: i,
                        setSuccessPaymentOut: r,
                        successPaymentOut: o,
                        withdrawalMetaData: d,
                        isCcyFiatSelectionAvailable: u
                    }) {
                        const {
                            t: m
                        } = (0, c.Bd)(), x = (0, s.jL)(), [f, y] = (0, _.useState)(I.AA.METHODS_MENU), [p, g] = (0, _.useState)(null), [h, b] = (0, _.useState)(null), v = (0, _.useMemo)((() => {
                            var t, a;
                            return null != (t = Number(null == d || null == (a = d.fiatStats[n]) ? void 0 : a.balance)) ? t : 0
                        }), [n, d]), S = (0, _.useMemo)((() => {
                            var t, i, s, l, r, o, u, c, x, f, y, g, b, A, S, j, C, T, N, _, L, H, I, M, D;
                            const E = null != (t = null == p ? void 0 : p.id) ? t : "",
                                O = null == a ? void 0 : a.currencies[n],
                                k = null == d ? void 0 : d.banks[n],
                                B = null == d || null == (i = d.banks[n]) || null == (i = i[E]) ? void 0 : i.methodAlias.split(".")[0],
                                R = null != (s = Number(B && (null == h || null == (l = h.fiatWithdrawal[n][B]) ? void 0 : l.feeAbs))) ? s : 0,
                                z = null != (r = Number(B && (null == h || null == (o = h.fiatWithdrawal[n][B]) ? void 0 : o.feePer))) ? r : 0;
                            return {
                                balance: w.DW.currencySymbol(null != (u = null == O ? void 0 : O.symbol) ? u : "", null != (c = Number(v)) ? c : 0, null != (x = null == O ? void 0 : O.decimals) ? x : 2),
                                fee: R > 0 && z > 0 ? R + z : R > 0 && !z ? R : !R && z > 0 ? z : m("fees.charge.free"),
                                max: w.DW.currencySymbol(null != (f = null == O ? void 0 : O.symbol) ? f : "", null != (y = Number(null == k || null == (g = k[E]) ? void 0 : g.maxOriginal)) ? y : 0, null != (b = null == O ? void 0 : O.decimals) ? b : 2),
                                limit: w.DW.currencySymbol(null != (A = null == O ? void 0 : O.symbol) ? A : "", null != (S = Number(null == k || null == (j = k[E]) ? void 0 : j.limit)) ? S : 0, null != (C = null == O ? void 0 : O.decimals) ? C : 2),
                                utilised: w.DW.currencySymbol(null != (T = null == O ? void 0 : O.symbol) ? T : "", null != (N = Number(null == k || null == (_ = k[E]) ? void 0 : _.utilised)) ? N : 0, null != (L = null == O ? void 0 : O.decimals) ? L : 2),
                                availableBalance: w.DW.currencySymbol(null != (H = null == O ? void 0 : O.symbol) ? H : "", null != (I = Number(null == k || null == (M = k[E]) ? void 0 : M.availableBalance)) ? I : 0, null != (D = null == O ? void 0 : O.decimals) ? D : 2)
                            }
                        }), [h, n, a, p, m, v, d]);
                        (0, _.useEffect)((() => {
                            yt.y.getAllFees().then((t => {
                                const n = null == t ? void 0 : t.data[0];
                                n && b(n)
                            }))
                        }), []), (0, _.useEffect)((() => {
                            y(I.AA.METHODS_MENU), g(null), x((0, l.Sd)(!1)), x((0, l.wm)(null))
                        }), [n, x]);
                        const j = (0, _.useCallback)((() => i(null)), [i]),
                            C = (0, _.useCallback)((() => p ? W.p.removeBank({
                                id: p.id
                            }).then((t => {
                                "OK" === (null == t ? void 0 : t.status) && (x((0, l.JF)({
                                    id: p.id,
                                    ccy: n
                                })), y(I.AA.BANK_ACCOUNTS_LIST))
                            })).catch((t => {
                                console.error(t.data.error)
                            })) : null), [n, x, p]),
                            T = (0, _.useCallback)(((t, n) => {
                                y(n), x((0, l.wm)(t)), x((0, l.Sd)(!0))
                            }), [x, y]);
                        return {
                            activeStep: f,
                            steps: (0, _.useMemo)((() => {
                                var i, s;
                                return {
                                    [I.AA.METHODS_MENU]: (0, A.jsx)(Et, {
                                        bankMetaData: t,
                                        currency: n,
                                        currencyStatic: a,
                                        onAllowedMethodSelected: T,
                                        withdrawalMetaData: d,
                                        isCcyFiatSelectionAvailable: u
                                    }),
                                    [I.AA.BANK_ACCOUNTS_LIST]: (0, A.jsx)(Vt, {
                                        ccy: n,
                                        setActiveStep: y,
                                        setSelectedBank: g
                                    }),
                                    [I.AA.BANK_ACCOUNT_DETAILS]: p && (0, A.jsx)(Xt, {
                                        accountName: null != (i = p.accountName) ? i : p.beneficiaryName,
                                        accountNumber: p.accountNumber,
                                        alias: p.alias,
                                        bankName: (null != (s = p.nameOfBank) ? s : p.bankI18nKey) ? m(p.bankI18nKey) : p.bankName,
                                        ccy: n,
                                        deleteBankAccount: C,
                                        isRedirectDisabled: v <= 0,
                                        optionalReference: p.optionalReference,
                                        setActiveStep: y
                                    }),
                                    [I.AA.BANK_TRANSFER_FORM]: (0, A.jsx)($t, {
                                        balanceData: S,
                                        currency: n,
                                        currencyStatic: a,
                                        resetSelectedCcy: j,
                                        selectedBank: p,
                                        setSuccessPaymentOut: r,
                                        successPaymentOut: o,
                                        withdrawalMetaData: d
                                    })
                                }
                            }), [m, S, t, n, a, C, T, j, p, r, o, v, d, u])
                        }
                    }({
                        bankMetaData: x,
                        currency: t,
                        currencyStatic: m,
                        selectCurrency: n,
                        successPaymentOut: a,
                        setSuccessPaymentOut: i,
                        withdrawalMetaData: u,
                        isCcyFiatSelectionAvailable: r
                    });
                return (0, A.jsx)(j.A, {
                    "data-test-id": "funds-payment-out-fiat-card",
                    sx: {
                        boxShadow: "none",
                        overflow: "unset",
                        padding: d ? "0 8px" : 0
                    },
                    children: p[f]
                })
            }

            function Yt() {
                const t = function() {
                    var t;
                    const n = (0, s.jL)(),
                        [a, i] = (0, _.useState)(!1),
                        o = (0, s.GV)(U.e2),
                        d = (0, s.GV)(l.EM),
                        u = (0, s.GV)(V.j$),
                        c = (0, s.GV)(r.PV),
                        m = (0, s.GV)(P.mj),
                        x = (0, s.GV)(r.$u),
                        f = (0, s.GV)(l.Ur),
                        y = (0, s.GV)(P.wc),
                        p = (null == x ? void 0 : x.betaFeatures) && (null == x ? void 0 : x.betaFeatureList.includes("TRP_UI_WITHDRAWAL")),
                        g = (null == x ? void 0 : x.accountClassification) === w.tM.PI,
                        h = (0, s.GV)(l.zW),
                        b = (0, s.GV)(r.T0),
                        {
                            depositLimitConfigData: v,
                            getMinLimitAmount: S
                        } = (0, l.VS)(),
                        j = (0, _.useCallback)((async () => {
                            var t, a, i;
                            await Promise.all([n((0, l.p7)(null != (t = null == b ? void 0 : b.uuid) ? t : "")), n((0, l.Oy)(null != (a = null == b ? void 0 : b.uuid) ? a : "")), n((0, U.v$)({
                                filter: {
                                    type: z.eI.WITHDRAWAL,
                                    accountGroupUuid: null != (i = null == b ? void 0 : b.uuid) ? i : ""
                                }
                            }))])
                        }), [n, null == b ? void 0 : b.uuid]),
                        {
                            selectedCurrency: C,
                            setSelectedCurrency: T,
                            isVerificationMessageRequired: N,
                            loadingStatus: L,
                            isDigitalCoin: H
                        } = ve({
                            currencyStatic: u,
                            transactions: o,
                            requestsToLoad: j
                        });
                    (0, _.useEffect)((() => {
                        var t, i;
                        a && (n((0, l.p7)(null != (t = null == b ? void 0 : b.uuid) ? t : "")), n((0, U.v$)({
                            filter: {
                                type: z.eI.WITHDRAWAL,
                                accountGroupUuid: null != (i = null == b ? void 0 : b.uuid) ? i : ""
                            }
                        })))
                    }), [n, a, C, null == b ? void 0 : b.uuid]), (0, _.useEffect)((() => {
                        i(!1)
                    }), [C]);
                    const I = (0, _.useMemo)((() => {
                            var t;
                            return N || !d || null != b && null != (t = b.ownerProfile) && t.isCustodyOnly ? [] : Object.keys(d.fiats).filter((t => {
                                var n;
                                return (null == u || null == (n = u.currencies[t]) ? void 0 : n.engineSettings.withdrawalsEnabled) && (m && [Z.Ob._OSL_COM, Z.Ob._OSLSG_COM].includes(m) || parseFloat(d.fiatStats[t].balance) > 0 || t === c)
                            })).map((t => {
                                const n = null == u ? void 0 : u.currencies[t];
                                return {
                                    currencyName: t,
                                    currencyImg: n && w.zH.getCcyIconUrl(t, n)
                                }
                            }))
                        }), [N, d, null == b || null == (t = b.ownerProfile) ? void 0 : t.isCustodyOnly, null == u ? void 0 : u.currencies, m, c]),
                        M = (0, _.useMemo)((() => [F.$X.USD, F.$X.HKD].map((t => {
                            const n = null == u ? void 0 : u.currencies[t];
                            return {
                                currencyName: t,
                                currencyImg: n && w.zH.getCcyIconUrl(t, n)
                            }
                        }))), [null == u ? void 0 : u.currencies]),
                        D = (0, _.useMemo)((() => !N && d ? Object.keys(d.coins).filter((t => {
                            var n;
                            return (null == u || null == (n = u.currencies[t]) ? void 0 : n.engineSettings.withdrawalsEnabled) && (m && [Z.Ob._OSL_COM, Z.Ob._OSLSG_COM].includes(m) || parseFloat(d.cryptoStats[t].balance) > 0 || t === c)
                        })).map((t => {
                            const n = null == u ? void 0 : u.currencies[t];
                            return {
                                currencyName: t,
                                currencyImg: n && w.zH.getCcyIconUrl(t, n)
                            }
                        })) : []), [N, d, null == u ? void 0 : u.currencies, m, c]),
                        E = (0, _.useMemo)((() => C ? p || y ? (0, A.jsx)(G.A, {
                            componentName: "Withdrawal",
                            id: "withdrawal-id",
                            assetPath: "/travelrule",
                            configData: {
                                getMinLimitAmount: S,
                                isPI: g
                            },
                            context: C
                        }, "withdrawal-id") : (0, A.jsx)(Dt, {
                            currency: C,
                            selectCurrency: T,
                            successPaymentOut: a,
                            setSuccessPaymentOut: i
                        }) : null), [C, T, a, i, y, p, v]),
                        O = !(null == f || !f.isWithdrawalFiatEnabled || !(null != f && f.isVerified || (null == x ? void 0 : x.verificationState) === w.YC.DORMANT)),
                        k = (0, _.useMemo)((() => C && (0, A.jsx)(qt, {
                            currency: C,
                            selectCurrency: T,
                            successPaymentOut: a,
                            setSuccessPaymentOut: i,
                            isCcyFiatSelectionAvailable: O
                        })), [C, T, a, O]),
                        B = !!(null != f && f.isWithdrawalEnabled && null != f && f.isWithdrawalCryptoEnabled && (null != f && f.isVerified || (null == x ? void 0 : x.verificationState) === w.YC.DORMANT));
                    return {
                        coinList: D,
                        fiatList: I,
                        allFiatList: M,
                        isDigitalCoin: H,
                        isCcyFiatSelectionAvailable: O,
                        isCcyCryptoSelectionAvailable: B,
                        isVerificationMessageRequired: N,
                        setSelectedCurrency: T,
                        selectedCurrency: C,
                        successPaymentOut: a,
                        setSuccessPaymentOut: i,
                        loadingStatus: L,
                        fiatSteps: k,
                        cryptoSteps: E,
                        transactions: o,
                        showActionModalHint: h
                    }
                }();
                return (0, A.jsx)($e, {
                    fiatList: t.fiatList,
                    coinList: t.coinList,
                    header: "nav.label.withdrawmethods",
                    fundsActionType: I.v2.WITHDRAWAL,
                    transactions: t.transactions,
                    cryptoSteps: t.cryptoSteps,
                    fiatSteps: t.fiatSteps,
                    isVerificationMessageRequired: t.isVerificationMessageRequired,
                    verificationRequiredI18nKey: "kyc.warning.withdraw.text",
                    selectedCurrency: t.selectedCurrency,
                    setSelectedCurrency: t.setSelectedCurrency,
                    loadingStatus: t.loadingStatus,
                    isCcyFiatSelectionAvailable: !!t.isCcyFiatSelectionAvailable,
                    isCcyCryptoSelectionAvailable: !!t.isCcyCryptoSelectionAvailable,
                    isDigitalCoin: t.isDigitalCoin,
                    withScanner: !0,
                    hideActionModalHint: !t.showActionModalHint
                })
            }

            function Jt({
                children: t
            }) {
                const [n, a] = (0, _.useState)(null), [i, s] = (0, _.useState)(!1), l = (0, _.useCallback)((() => {
                    s((t => !t))
                }), []);
                return (0, A.jsx)(ze.Provider, {
                    value: {
                        scannedData: n,
                        setScannedData: a,
                        showScanner: i,
                        toggleScanner: l
                    },
                    children: t
                })
            }

            function Qt() {
                const {
                    t
                } = (0, c.Bd)(), n = (0, s.GV)(r.$u), a = (0, s.GV)(l.P5), f = (0, s.GV)(l.Ry), y = (0, s.GV)(r.T0), p = (0, s.GV)(r.p6), g = (0, _.useCallback)((t => {
                    switch (t) {
                        case I.v2.DEPOSIT:
                            return (0, A.jsx)(We, {});
                        case I.v2.WITHDRAWAL:
                            return (0, A.jsx)(Yt, {});
                        case I.v2.TRANSFER:
                            return (0, A.jsx)(ft, {});
                        default:
                            return (0, A.jsx)(N.A, {})
                    }
                }), []), {
                    loadingStatus: h,
                    themeConfig: b,
                    isWidgetsMenuDisplayed: S
                } = (0, x.z)(n, a, f, y), j = (null == y ? void 0 : y.depositRestricted) && (null == y ? void 0 : y.depositFiatRestricted) && (null == y ? void 0 : y.depositCryptoRestricted) && (null == y ? void 0 : y.transferFundRestricted) && (null == y ? void 0 : y.withdrawalFiatRestricted) && (null == y ? void 0 : y.withdrawalCryptoRestricted) && (null == y ? void 0 : y.withdrawalRestricted);
                return (0, A.jsxs)(i.mf, {
                    loadingStatus: h,
                    maxWidth: "xl",
                    sx: Object.assign({}, b.mixins.responsiveWidth, {
                        "&.MuiContainer-root": {
                            px: .5,
                            [b.breakpoints.down("md")]: {
                                p: 0
                            }
                        }
                    }),
                    theme: b,
                    children: [(0, A.jsxs)(o.A, {
                        sx: {
                            display: {
                                xs: "none",
                                md: "flex"
                            },
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 125,
                            paddingTop: 4,
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: [(0, A.jsx)(d.A, {
                            variant: u.dL.CAPTION_39_LIGHT_UP,
                            sx: {
                                color: "text.primary"
                            },
                            dangerouslySetInnerHTML: {
                                __html: m.NN.sanitizeHtml(t("nav.label.funds"))
                            }
                        }), p && (0, A.jsx)(i.iw, {})]
                    }), S ? (0, A.jsxs)(A.Fragment, {
                        children: [(0, A.jsx)(v, {}), (0, A.jsx)(E, {
                            restricted: j
                        })]
                    }) : (0, A.jsxs)(A.Fragment, {
                        children: [(0, A.jsx)(R, {}), (0, A.jsx)(Jt, {
                            children: f && g(f)
                        })]
                    })]
                })
            }
        },
        7334: (t, n, a) => {
            var i = a(94105);
            n.A = void 0;
            var s = i(a(33380)),
                l = a(69500),
                r = (0, s.default)((0, l.jsx)("path", {
                    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"
                }), "Help");
            n.A = r
        },
        32306: (t, n, a) => {
            var i = a(94105);
            n.A = void 0;
            var s = i(a(33380)),
                l = a(69500),
                r = (0, s.default)([(0, l.jsx)("circle", {
                    cx: "12",
                    cy: "12",
                    r: "3.2"
                }, "0"), (0, l.jsx)("path", {
                    d: "M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"
                }, "1")], "PhotoCamera");
            n.A = r
        }
    }
]);
//# sourceMappingURL=funds.ccb4d63d08b10056.js.map