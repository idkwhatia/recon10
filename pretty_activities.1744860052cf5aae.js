try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            i = (new t.Error).stack;
        i && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[i] = "841748db-dfc7-4a62-98d5-bbd3edd39303", t._sentryDebugIdIdentifier = "sentry-dbid-841748db-dfc7-4a62-98d5-bbd3edd39303")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [952], {
        35479: (t, i, a) => {
            a.r(i), a.d(i, {
                default: () => Me
            });
            var s = a(7552),
                n = a(45215),
                r = a(57973),
                l = a(76338),
                o = a(93099),
                c = a(48231),
                d = a(13475),
                u = a(38097),
                m = a(95637),
                x = a(77875),
                g = a(99024),
                p = a(65505),
                y = a(83611),
                h = a(84478),
                j = a(88440),
                b = a(49237),
                f = a(19668),
                v = a(80736),
                A = a(53731);

            function C({
                transactionFiltersStatus: t
            }) {
                const i = (0, n.jL)(),
                    [a, l] = (0, s.useState)(!1),
                    [o, c] = (0, s.useState)(!1),
                    d = (0, s.useCallback)((() => l(!0)), []),
                    u = (0, s.useCallback)((() => l(!1)), []),
                    m = (0, s.useCallback)((() => c(!0)), []),
                    x = (0, s.useCallback)((() => c(!1)), []),
                    g = (0, s.useMemo)((() => o && t === A.BS.PENDING), [o, t]),
                    p = (0, s.useMemo)((() => a && t === A.BS.PENDING), [a, t]);
                return (0, s.useEffect)((() => {
                    o && i((0, r.U$)())
                }), [i, o]), (0, s.useEffect)((() => {
                    a && i((0, r.U$)())
                }), [i, a]), (0, s.useEffect)((() => () => {
                    i((0, r.R6)(r.Bd.filter))
                }), [i]), {
                    isFilterDataLoading: g,
                    isReportDataLoading: p,
                    isFilterOpened: o,
                    isReportOpened: a,
                    onCloseFilterDialog: x,
                    onCloseReportDialog: u,
                    onOpenFilterDialog: m,
                    onOpenReportDialog: d
                }
            }
            var S = a(80824),
                _ = a(40985),
                M = a(30611),
                I = a(94634),
                T = a(99026),
                N = a(54641),
                D = a(50585),
                L = a(45280),
                w = a(85397);
            const E = (t, i, a) => {
                var s;
                return [{
                    textKey: i,
                    value: "",
                    disabled: !a
                }, ...null != (s = null == t ? void 0 : t.map((({
                    textKey: t,
                    value: i
                }) => ({
                    textKey: t,
                    value: i,
                    disabled: !1
                })))) ? s : []]
            };

            function O({
                methods: t,
                fromDay: i,
                fromMonth: a,
                fromYear: n,
                toDay: r,
                toMonth: l,
                toYear: o,
                showDefaultValue: c = !0
            }) {
                (0, s.useEffect)((() => {
                    const s = new Date(Number(n), Number(a) - 1),
                        r = (0, L.A)(s);
                    Number(i) > r && t.setValue("fromDay", r)
                }), [t, i, a, n]), (0, s.useEffect)((() => {
                    const i = new Date(Number(o), Number(l) - 1),
                        a = (0, L.A)(i);
                    Number(r) > a && t.setValue("toDay", a)
                }), [t, r, l, o]);
                return {
                    dayFromItems: (0, s.useMemo)((() => {
                        const t = [],
                            i = new Date,
                            s = new Date(Number(n), Number(a) - 1),
                            r = (0, L.A)(s);
                        for (let a = 1; a <= r; a++) {
                            const s = (0, w.A)(new Date(i.getFullYear(), i.getMonth(), a), "dd");
                            t.push({
                                textKey: s,
                                value: a
                            })
                        }
                        return E(t, "v3.activity.form.day.placeholder", c)
                    }), [n, a, c]),
                    dayToItems: (0, s.useMemo)((() => {
                        const t = [],
                            i = new Date,
                            a = new Date(Number(o), Number(l) - 1),
                            s = (0, L.A)(a);
                        for (let n = 1; n <= s; n++) {
                            const a = (0, w.A)(new Date(i.getFullYear(), i.getMonth(), n), "dd");
                            t.push({
                                textKey: a,
                                value: n
                            })
                        }
                        return E(t, "v3.activity.form.day.placeholder", c)
                    }), [o, l, c]),
                    monthItems: (0, s.useMemo)((() => {
                        const t = [];
                        for (let i = 0; i < 12; i++) {
                            const a = (0, w.A)(new Date(0, i), "MMMM");
                            t.push({
                                textKey: a,
                                value: i + 1
                            })
                        }
                        return E(t, "v3.activity.form.month.placeholder", c)
                    }), [c]),
                    yearItems: (0, s.useMemo)((() => {
                        const t = [],
                            i = (new Date).getFullYear();
                        for (let a = i; a >= i - 10; a--) t.push({
                            textKey: a.toString(),
                            value: a
                        });
                        return E(t, "v3.activity.form.year.placeholder", c)
                    }), [c])
                }
            }
            const k = (t, i) => {
                var a;
                return [{
                    textKey: "v3.activity.form.all.placeholder",
                    value: "",
                    disabled: !0
                }, ...null != (a = null == t ? void 0 : t.map((t => ({
                    textKey: `${i}${t}`,
                    value: t,
                    disabled: !1
                })))) ? a : []]
            };

            function H({
                availableFilterFields: {
                    currencies: t,
                    statuses: i,
                    types: a
                },
                defaultValues: l,
                onClose: o,
                resetPagination: c,
                useV3Design: d = !1
            }) {
                const u = (0, n.jL)(),
                    m = (0, S.mN)({
                        defaultValues: l
                    }),
                    [x, g] = (0, s.useState)(null),
                    p = (0, s.useMemo)((() => k(a, "activity.filter.type.")), [a]),
                    y = (0, s.useMemo)((() => {
                        const t = p.filter((t => "" !== t.value));
                        return t.length > 0 ? t[0].value : D.eI.TRANSACTION
                    }), [p]);
                (0, s.useEffect)((() => {
                    m.getValues("type") || !y || l.type || m.setValue("type", y)
                }), [m, y, l.type]);
                const h = (0, s.useMemo)((() => k(t, "ccy.label.")), [t]),
                    j = (0, s.useMemo)((() => k(i, "status.account.")), [i]),
                    b = m.watch("fromDay"),
                    f = m.watch("fromMonth"),
                    v = m.watch("fromYear"),
                    A = m.watch("toDay"),
                    C = m.watch("toMonth"),
                    _ = m.watch("toYear"),
                    {
                        dayFromItems: M,
                        dayToItems: L,
                        monthItems: w,
                        yearItems: E
                    } = O({
                        methods: m,
                        fromDay: b,
                        fromMonth: f,
                        fromYear: v,
                        toDay: A,
                        toMonth: C,
                        toYear: _
                    }),
                    H = (0, s.useCallback)(((t, i) => {
                        const a = new Date,
                            s = i(a, t),
                            n = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()),
                            r = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59);
                        d ? (m.setValue("fromDay", s.getDate()), m.setValue("fromMonth", s.getMonth() + 1), m.setValue("fromYear", s.getFullYear()), m.setValue("toDay", a.getDate()), m.setValue("toMonth", a.getMonth() + 1), m.setValue("toYear", a.getFullYear())) : (m.setValue("timeLow", n, {
                            shouldValidate: !0
                        }), m.setValue("timeHigh", r, {
                            shouldValidate: !0
                        }))
                    }), [m, d]);
                (0, s.useEffect)((() => {
                    H(-7, I.A)
                }), [H]);
                const R = (0, s.useMemo)((() => [{
                        title: "24H",
                        onClick: () => H(-1, I.A)
                    }, {
                        title: "7D",
                        onClick: () => H(-7, I.A)
                    }, {
                        title: "1M",
                        onClick: () => H(-1, T.A)
                    }, {
                        title: "3M",
                        onClick: () => H(-3, T.A)
                    }, {
                        title: "1Y",
                        onClick: () => H(-1, N.A)
                    }]), [H]),
                    B = (0, s.useCallback)((t => {
                        var i, a;
                        c();
                        let s = null != (i = t.timeLow) ? i : null,
                            n = null != (a = t.timeHigh) ? a : null;
                        if (d && Number(b)) s = Date.UTC(t.fromYear, t.fromMonth - 1, t.fromDay, 0, 0, 0), n = Date.UTC(t.toYear, t.toMonth - 1, t.toDay, 23, 59, 59);
                        else {
                            const i = null != t.timeLow ? new Date(t.timeLow) : null;
                            i && (s = Date.UTC(i.getFullYear(), i.getMonth(), i.getDate(), 0, 0, 0));
                            const a = null != t.timeHigh ? new Date(t.timeHigh) : null;
                            a && (n = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59))
                        }
                        u((0, r.R6)(Object.assign({}, t, {
                            type: t.type === D.eI.TRANSACTION ? "" : t.type,
                            timeLow: s,
                            timeHigh: n
                        }))), o()
                    }), [u, o, c, d, b]),
                    U = (0, s.useCallback)((() => {
                        m.reset({
                            type: y || "",
                            status: "",
                            currency: "",
                            timeHigh: null,
                            timeLow: null,
                            amountHigh: null,
                            amountLow: null,
                            fromDay: "",
                            fromMonth: "",
                            fromYear: "",
                            toDay: "",
                            toMonth: "",
                            toYear: ""
                        })
                    }), [m, y]),
                    F = (0, s.useCallback)((() => {
                        o(), m.reset(l)
                    }), [o, m, l]),
                    z = m.watch("timeHigh"),
                    P = (0, s.useCallback)((t => !z || (t < z || "v3.activity.form.error.endDateLessThanStartDate.label")), [z]),
                    G = m.watch("amountLow"),
                    V = (0, s.useMemo)((() => ({
                        validate: t => !G || !t || (Number(t) >= Number(G) || "v3.activity.form.error.endAmountLessThanStartAmount.label")
                    })), [G]);
                return (0, s.useEffect)((() => {
                    if (d) {
                        const t = Number(b),
                            i = Number(f),
                            a = Number(v),
                            s = Number(A),
                            n = Number(C),
                            r = Number(_);
                        if (t || i || a || s || n || r) {
                            if (!(t && i && a && s && n && r)) return void g("v3.activity.error.dateNotFilled.label");
                            "v3.activity.error.dateNotFilled.label" === x && g(null);
                            const l = Date.UTC(a, i - 1, t),
                                o = Date.UTC(r, n - 1, s, 23, 59, 59);
                            l > o ? g("v3.activity.form.error.endDateLessThanStartDate.label") : o >= l && "v3.activity.form.error.endDateLessThanStartDate.label" === x && g(null)
                        } else g(null)
                    }
                }), [d, x, b, f, v, A, C, _]), {
                    timeLowValidate: P,
                    amountHighValidate: V,
                    currenciesItems: h,
                    dayFromItems: M,
                    dayToItems: L,
                    monthItems: w,
                    yearItems: E,
                    formMethods: m,
                    onReset: U,
                    onCloseModal: F,
                    onSubmit: B,
                    presetDateItems: R,
                    statusesItems: j,
                    typesItems: p,
                    filterError: x
                }
            }
            var R = a(69500);

            function B({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.oQ),
                    u = (0, n.GV)(r.ZN),
                    {
                        formMethods: p,
                        typesItems: b,
                        currenciesItems: f,
                        statusesItems: v,
                        dayFromItems: C,
                        dayToItems: I,
                        monthItems: T,
                        yearItems: N,
                        presetDateItems: D,
                        filterError: L,
                        onReset: w,
                        onCloseModal: E,
                        onSubmit: O
                    } = H({
                        availableFilterFields: d,
                        defaultValues: u,
                        onClose: i,
                        resetPagination: a,
                        useV3Design: !0
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-trade-filter-dialog",
                    onClose: E,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(400),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.20",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, p, {
                        children: (0, R.jsxs)(M.lV, {
                            "data-test-id": "activities-trade-filter-form",
                            formStyles: {
                                padding: 0
                            },
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activities-trade-filter-title",
                                styles: {
                                    width: "auto",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    margin: 0,
                                    padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`,
                                    backgroundColor: "lights.10",
                                    boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                                },
                                title: l("v3.activity.filter.title"),
                                variant: m.UM.HEADING_5_BOLD,
                                headerStyles: {
                                    color: "darks.40"
                                },
                                children: (0, R.jsx)(j.A, {
                                    "data-test-id": "activities-trade-filter-close-icon",
                                    component: "img",
                                    onClick: E,
                                    sx: {
                                        width: (0, A.ju)(24),
                                        height: (0, A.ju)(24),
                                        cursor: "pointer"
                                    },
                                    image: "images/activity/close.svg"
                                })
                            }),
                            bodyWrapperStyles: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, A.ju)(32),
                                padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`
                            },
                            onSubmit: O,
                            children: [(0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-type",
                                    items: b,
                                    name: "type",
                                    label: l("v3.activity.table.type.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-asset",
                                    items: f,
                                    name: "currency",
                                    label: l("v3.activity.table.asset.label"),
                                    disabled: f.length < 2,
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    selectStyle: {
                                        "& .Mui-disabled": {
                                            cursor: "not-allowed"
                                        }
                                    },
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-status",
                                    items: v,
                                    name: "status",
                                    label: l("activity.table.status.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, A.ju)(16)
                                },
                                children: [(0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.from.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-month",
                                            items: T,
                                            name: "fromMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-day",
                                            items: C,
                                            name: "fromDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-year",
                                            items: N,
                                            name: "fromYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.to.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-month",
                                            items: T,
                                            name: "toMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-day",
                                            items: I,
                                            name: "toDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-year",
                                            items: N,
                                            name: "toYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.period.label"))
                                        }
                                    }), (0, R.jsx)(y.A, {
                                        "data-test-id": "pre-set-period",
                                        sx: {
                                            display: "flex",
                                            justifyContent: "center",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: D.map((({
                                            title: t,
                                            onClick: i
                                        }) => (0, R.jsx)(h.A, {
                                            "data-test-id": `pre-set-period-${t}-button`,
                                            onClick: i,
                                            sx: {
                                                color: "lights.10",
                                                backgroundColor: "v3primary.30",
                                                "&:hover": {
                                                    backgroundColor: "v3primary.50"
                                                }
                                            },
                                            children: (0, R.jsx)(o.A, {
                                                variant: m.UM.LABEL_1_MEDIUM,
                                                dangerouslySetInnerHTML: {
                                                    __html: x.NN.sanitizeHtml(t)
                                                }
                                            })
                                        }, t)))
                                    })]
                                }), L && (0, R.jsx)(y.A, {
                                    children: (0, R.jsx)(M.bg, {
                                        "data-test-id": "activities-trade-filter-error",
                                        fieldName: "filterReports",
                                        errorData: L,
                                        sx: Object.assign({
                                            width: 1,
                                            color: "negatives.30",
                                            textAlign: "center"
                                        }, s.typography[m.UM.LABEL_1])
                                    })
                                })]
                            }), (0, R.jsx)(M.LT, {
                                wrapperStyles: {
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    margin: 0,
                                    padding: 0,
                                    gap: (0, A.ju)(24)
                                },
                                primaryButtonTextKey: "v3.activity.filter.button",
                                primaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                primaryButtonDisabled: null !== L,
                                primaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "lights.10",
                                    backgroundColor: "v3primary.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonTextKey: "v3.activity.reset.button",
                                secondaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                secondaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "negatives.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonVariant: "text",
                                onSecondaryButtonClick: w
                            })]
                        })
                    }))
                })
            }
            var U = a(72281),
                F = a(83219),
                z = a(15909),
                P = a(89598),
                G = a(39200);
            const V = new Map([
                [D.eI.TRANSACTION, "/getTransReport"],
                [D.eI.DEPOSIT, "/getDepositReport"],
                [D.eI.TRADE, "/getTradeReport"],
                [D.eI.RFQ, "/getRfqReport"],
                [D.eI.OTC, "/getOtcReport"],
                [D.eI.ETRADE, "/getRfsReport"],
                [D.eI.RFS, "/getRfsReport"],
                [D.eI.STAKING, "/getStakingReport"],
                [D.eI.WITHDRAWAL, "/getWithdrawalReport"],
                [D.eI.REWARDS, "/getRewardsReport"]
            ]);

            function Y({
                onClose: t,
                depositMetaData: i = null,
                currencyStatic: a = null,
                userCurrentSubaccount: l,
                useV3Design: o = !1,
                typesItems: c = []
            }) {
                const [d, u] = (0, s.useState)(null), [m, x] = (0, s.useState)(!1), [g, p] = (0, s.useState)(!1), y = (0, s.useMemo)((() => {
                    const t = c.filter((t => "" !== t.value));
                    return t.length > 0 ? t[0].value : D.eI.TRANSACTION
                }), [c]), h = (0, s.useMemo)((() => {
                    const t = new Date,
                        i = (0, I.A)(t, -7);
                    return o ? {
                        typeCategory: y,
                        ccyEnum: P.$X.ALL,
                        fromDay: i.getDate(),
                        fromMonth: i.getMonth() + 1,
                        fromYear: i.getFullYear(),
                        toDay: t.getDate(),
                        toMonth: t.getMonth() + 1,
                        toYear: t.getFullYear()
                    } : {
                        typeCategory: y,
                        ccyEnum: P.$X.ALL,
                        startDate: i.getTime(),
                        endDate: t.getTime()
                    }
                }), [o, y]), j = (0, S.mN)({
                    defaultValues: h,
                    mode: "onChange"
                });
                (0, s.useEffect)((() => {
                    j.reset(h);
                    !j.getValues("typeCategory") && y && j.setValue("typeCategory", y)
                }), [j, h, y]);
                const b = j.watch("typeCategory"),
                    f = j.watch("startDate"),
                    v = j.watch("endDate"),
                    A = (0, n.jL)(),
                    C = (0, s.useCallback)((() => {
                        t(), p(!1), u(null), j.reset(h)
                    }), [t, j, h]);
                (0, s.useEffect)((() => {
                    var t;
                    A((0, F.ij)({
                        accountGroupUuid: null != (t = null == l ? void 0 : l.uuid) ? t : ""
                    }))
                }), [A, null == l ? void 0 : l.uuid]);
                const _ = (0, s.useMemo)((() => {
                        const t = [];
                        switch (b) {
                            case D.eI.TRANSACTION:
                                return null == i ? void 0 : i.coinStrings.concat(null == i ? void 0 : i.fiatStrings).filter((t => {
                                    var i, s;
                                    return (null == a || null == (i = a.currencies[t]) || null == (i = i.engineSettings) ? void 0 : i.displayEnabled) || (null == a || null == (s = a.currencies[P.$X.USDT]) || null == (s = s.engineSettings) ? void 0 : s.displayEnabled)
                                })).map((t => t === P.$X.USDT_ERC20 ? P.$X.USDT : t));
                            case D.eI.TRADE:
                            case D.eI.RFQ:
                            case D.eI.OTC:
                            case D.eI.RFS:
                            case D.eI.ETRADE:
                            case D.eI.STAKING:
                            case D.eI.WITHDRAWAL:
                            case D.eI.DEPOSIT:
                                for (const i in null == a ? void 0 : a.currencyPairs) {
                                    var s, n;
                                    if (null != a && null != (s = a.currencyPairs[i]) && null != (s = s.engineSettings) && s.displayEnabled) t.push(null == a || null == (n = a.currencyPairs[i]) ? void 0 : n.tradedCcy)
                                }
                                return [...new Set(t)];
                            default:
                                return []
                        }
                    }), [b, i, a]),
                    M = (0, s.useMemo)((() => {
                        var t;
                        return [{
                            disabled: !1,
                            textKey: "report.allccy.label",
                            value: P.$X.ALL
                        }, ...null != (t = null == _ ? void 0 : _.map((t => ({
                            textKey: `ccy.label.${t}`,
                            value: t,
                            disabled: !1
                        })))) ? t : []]
                    }), [_]),
                    T = (0, n.GV)(r.wu),
                    N = j.watch("fromDay"),
                    L = j.watch("fromMonth"),
                    E = j.watch("fromYear"),
                    k = j.watch("toDay"),
                    H = j.watch("toMonth"),
                    R = j.watch("toYear"),
                    {
                        dayFromItems: B,
                        dayToItems: U,
                        monthItems: z,
                        yearItems: Y
                    } = O({
                        methods: j,
                        fromDay: N,
                        fromMonth: L,
                        fromYear: E,
                        toDay: k,
                        toMonth: H,
                        toYear: R,
                        showDefaultValue: !1
                    }),
                    W = (0, s.useCallback)((t => {
                        let i, a;
                        x(!0), o && (i = new Date(t.fromYear, t.fromMonth - 1, t.fromDay), a = new Date(t.toYear, t.toMonth - 1, t.toDay), delete t.fromDay, delete t.fromMonth, delete t.fromYear, delete t.toDay, delete t.toMonth, delete t.toYear);
                        const s = Object.assign({}, t, {
                            accountGroupUuid: null == l ? void 0 : l.uuid,
                            startDate: (0, w.A)(o ? i : t.startDate, "yyyy-MM-dd"),
                            endDate: (0, w.A)(o ? a : t.endDate, "yyyy-MM-dd"),
                            routePath: String(V.get("staking" === T ? D.eI.STAKING : t.typeCategory) || "")
                        });
                        G.i.getHistoricalReport(s).then((t => {
                            var i;
                            null != t && null != (i = t.data) && i.i18nMessage ? u(t.data.i18nMessage) : C()
                        })).finally((() => {
                            x(!1)
                        }))
                    }), [C, o, null == l ? void 0 : l.uuid, T]);
                return (0, s.useEffect)((() => {
                    if (o) {
                        const t = new Date,
                            i = (0, I.A)(t, -7),
                            a = new Date(null != E ? E : i.getFullYear(), L ? L - 1 : i.getMonth(), null != N ? N : i.getDate() - 7),
                            s = new Date(null != R ? R : t.getFullYear(), H ? H - 1 : t.getMonth(), null != k ? k : t.getDate());
                        a > s ? (p(!0), u("v3.activity.form.error.endDateLessThanStartDate.label")) : s >= a && "v3.activity.form.error.endDateLessThanStartDate.label" === d && (p(!1), u(null))
                    } else f && v && f > v ? (p(!0), u("activity.reports.enddate.less.than.startdate.label")) : f && v && v >= f && "activity.reports.enddate.less.than.startdate.label" === d && (p(!1), u(null))
                }), [N, L, E, k, H, R, v, d, f, o]), {
                    currencyCategoryItems: M,
                    dayFromItems: B,
                    dayToItems: U,
                    monthItems: z,
                    yearItems: Y,
                    formMethods: j,
                    isDateError: g,
                    historicalReportsError: d,
                    isReportLoading: m,
                    onCancel: C,
                    onSubmit: W
                }
            }

            function W({
                isOpen: t,
                onClose: i
            }) {
                const a = (0, c.A)(),
                    {
                        t: s
                    } = (0, g.Bd)(),
                    l = (0, n.GV)(F.P5),
                    d = (0, n.GV)(U.j$),
                    u = (0, n.GV)(z.T0),
                    p = (0, n.GV)(r.oQ),
                    h = (0, n.GV)(r.ZN),
                    {
                        typesItems: b
                    } = H({
                        availableFilterFields: p,
                        defaultValues: h,
                        onClose: () => {},
                        resetPagination: () => {},
                        useV3Design: !0
                    }),
                    {
                        currencyCategoryItems: f,
                        dayFromItems: v,
                        dayToItems: C,
                        monthItems: I,
                        yearItems: T,
                        formMethods: N,
                        isDateError: D,
                        historicalReportsError: L,
                        isReportLoading: w,
                        onCancel: E,
                        onSubmit: O
                    } = Y({
                        currencyStatic: d,
                        depositMetaData: l,
                        onClose: i,
                        userCurrentSubaccount: u,
                        useV3Design: !0,
                        typesItems: b
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-trade-report-dialog",
                    onClose: E,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(400),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.20",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, N, {
                        children: (0, R.jsxs)(M.lV, {
                            "data-test-id": "activities-trade-report-form",
                            formStyles: {
                                padding: 0
                            },
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activities-trade-report-title",
                                styles: {
                                    width: "auto",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    margin: 0,
                                    padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`,
                                    backgroundColor: "lights.10",
                                    boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                                },
                                title: s("v3.activity.report.title"),
                                variant: m.UM.HEADING_5_BOLD,
                                headerStyles: {
                                    color: "darks.40"
                                },
                                children: (0, R.jsx)(j.A, {
                                    "data-test-id": "activities-trade-report-close-icon",
                                    component: "img",
                                    onClick: E,
                                    sx: {
                                        width: (0, A.ju)(24),
                                        height: (0, A.ju)(24),
                                        cursor: "pointer"
                                    },
                                    image: "images/activity/close.svg"
                                })
                            }),
                            bodyWrapperStyles: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, A.ju)(32),
                                padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`
                            },
                            onSubmit: O,
                            children: [(0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-report-types",
                                    items: b,
                                    name: "typeCategory",
                                    label: s("v3.activity.table.type.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-report-assets",
                                    items: f,
                                    name: "ccyEnum",
                                    label: s("v3.activity.table.asset.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, A.ju)(16)
                                },
                                children: [(0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(s("v3.activity.form.from.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-report-from-month",
                                            items: I,
                                            name: "fromMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-report-from-day",
                                            items: v,
                                            name: "fromDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-report-from-year",
                                            items: T,
                                            name: "fromYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(s("v3.activity.form.to.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-report-report-to-month",
                                            items: I,
                                            name: "toMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-repor-to-day",
                                            items: C,
                                            name: "toDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-report-to-year",
                                            items: T,
                                            name: "toYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, a.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), L && (0, R.jsx)(y.A, {
                                    children: (0, R.jsx)(M.bg, {
                                        "data-test-id": "activity-historical-report-error",
                                        fieldName: "historicalReports",
                                        errorData: L,
                                        sx: Object.assign({
                                            width: 1,
                                            color: "negatives.30",
                                            textAlign: "center"
                                        }, a.typography[m.UM.LABEL_1])
                                    })
                                })]
                            }), (0, R.jsx)(M.LT, {
                                wrapperStyles: {
                                    display: "flex",
                                    justifyContent: "center",
                                    margin: 0,
                                    padding: 0
                                },
                                primaryButtonTextKey: "v3.activity.report.button",
                                primaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                primaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "lights.10",
                                    backgroundColor: "v3primary.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                primaryButtonLoading: w,
                                primaryButtonDisabled: D
                            })]
                        })
                    }))
                })
            }

            function $({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, d.A)(a.breakpoints.down("md")), l = (0, n.GV)(r.TH), u = (0, n.GV)(r.bu), {
                    isFilterDataLoading: S,
                    isReportDataLoading: _,
                    isFilterOpened: M,
                    isReportOpened: I,
                    onCloseFilterDialog: T,
                    onCloseReportDialog: N,
                    onOpenFilterDialog: D,
                    onOpenReportDialog: L
                } = C({
                    transactionFiltersStatus: l
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(p.A, {
                        "data-test-id": "activities-trade-appbar",
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginTop: (0, A.ju)(16),
                            marginBottom: (0, A.ju)(s ? 32 : 16),
                            paddingX: (0, A.ju)(s ? 24 : 0),
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: [(0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                gap: (0, A.ju)(32)
                            },
                            children: (null == u ? void 0 : u.showFilter) && !s && (0, R.jsxs)(h.A, {
                                "data-test-id": "activities-trade-filter-button",
                                onClick: D,
                                sx: Object.assign({}, a.mixins.v3RoutingLinkStyles, {
                                    display: "flex",
                                    alignItems: "center",
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    gap: (0, A.ju)(8),
                                    border: "1px solid",
                                    borderColor: "lights.20",
                                    borderRadius: (0, A.ju)(100)
                                }),
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_1,
                                    sx: {
                                        color: "darks.40",
                                        fontSize: 14
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("v3.activity.filter.button"))
                                    }
                                }), (0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, A.ju)(7.5),
                                        height: (0, A.ju)(3.5)
                                    },
                                    image: "images/arrow-down.svg"
                                })]
                            })
                        }), (null == u ? void 0 : u.reportsEnabled) && !u.tradingAs && (0, R.jsx)(v.A, {
                            "data-test-id": "activities-historical-reports-button",
                            onClick: L,
                            loading: _,
                            sx: Object.assign({}, a.mixins.v3RoutingLinkStyles, {
                                display: "flex",
                                alignItems: "center",
                                padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                gap: (0, A.ju)(8),
                                border: "1px solid",
                                borderColor: "lights.20",
                                borderRadius: (0, A.ju)(100)
                            }),
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_1,
                                sx: {
                                    color: "darks.40",
                                    fontSize: 14
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(i("v3.activity.reports.button"))
                                }
                            })
                        })]
                    }), (null == u ? void 0 : u.showFilter) && (0, R.jsx)(b.A, {
                        "data-test-id": "activities-trade-filter-icon-button",
                        sx: Object.assign({
                            position: "fixed",
                            left: 20,
                            bottom: 50,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: D,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(B, {
                        isOpened: M && !S,
                        onClose: T,
                        resetPagination: t
                    }), (0, R.jsx)(W, {
                        isOpen: I && !_,
                        onClose: N
                    })]
                })
            }
            var K = a(5882);

            function X({
                isOpen: t,
                onClose: i
            }) {
                const a = (0, c.A)(),
                    {
                        t: s
                    } = (0, g.Bd)(),
                    l = (0, n.GV)(F.P5),
                    o = (0, n.GV)(U.j$),
                    d = (0, n.GV)(z.T0),
                    u = (0, n.GV)(r.oQ),
                    m = (0, n.GV)(r.ZN),
                    {
                        typesItems: x
                    } = H({
                        availableFilterFields: u,
                        defaultValues: m,
                        onClose: () => {},
                        resetPagination: () => {}
                    }),
                    {
                        currencyCategoryItems: p,
                        formMethods: h,
                        historicalReportsError: j,
                        isReportLoading: b,
                        onCancel: f,
                        onSubmit: v
                    } = Y({
                        currencyStatic: o,
                        depositMetaData: l,
                        onClose: i,
                        userCurrentSubaccount: d,
                        typesItems: x
                    });
                return (0, R.jsx)(_.A, {
                    open: t,
                    onClose: f,
                    "aria-labelledby": "activities-report-dialog",
                    children: (0, R.jsx)(S.Op, Object.assign({}, h, {
                        children: (0, R.jsxs)(M.lV, {
                            controls: (0, R.jsx)(M.LT, {
                                onSecondaryButtonClick: f,
                                primaryButtonLoading: b
                            }),
                            "data-test-id": "modal-historical-reports-form",
                            onSubmit: v,
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "modal-historical-reports-form-title",
                                title: s("activity.reports.label")
                            }),
                            children: [(0, R.jsx)(y.A, {
                                sx: a.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    "data-test-id": "category-type-menu",
                                    id: "report-type-select",
                                    items: x,
                                    label: s("activity.filter.type"),
                                    name: "typeCategory"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: a.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    "data-test-id": "currency-menu",
                                    id: "report-currency-select",
                                    items: p,
                                    label: s("activity.table.ccy.label"),
                                    name: "ccyEnum"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: a.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    label: s("activity.description.from.text"),
                                    name: "startDate"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: a.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    label: s("activity.description.to.text"),
                                    name: "endDate",
                                    disableFuture: !1
                                })
                            }), (0, R.jsx)(M.bg, {
                                "data-test-id": "activity-historical-report-error",
                                fieldName: "historicalReports",
                                errorData: j,
                                sx: {
                                    width: 1,
                                    textAlign: "center"
                                }
                            })]
                        })
                    }))
                })
            }
            var J = a(6698);

            function Q({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.oQ),
                    u = (0, n.GV)(r.ZN),
                    {
                        timeLowValidate: p,
                        amountHighValidate: j,
                        currenciesItems: b,
                        formMethods: f,
                        onCloseModal: v,
                        onSubmit: A,
                        presetDateItems: C,
                        statusesItems: I,
                        typesItems: T
                    } = H({
                        availableFilterFields: d,
                        defaultValues: u,
                        onClose: i,
                        resetPagination: a
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-filter-dialog",
                    onClose: v,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 430,
                            padding: 3
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, f, {
                        children: (0, R.jsxs)(M.lV, {
                            controls: (0, R.jsx)(M.LT, {
                                onSecondaryButtonClick: v
                            }),
                            "data-test-id": "modal-filter-form",
                            onSubmit: A,
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activity-filter-dialog-title",
                                title: l("activity.filter.button.label"),
                                children: (0, R.jsx)(M.si, {
                                    "data-test-id": "modal-filter-form-reset",
                                    defaultValues: r.Bd.filter
                                })
                            }),
                            children: [(0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-type",
                                    items: T,
                                    label: l("activity.filter.type"),
                                    name: "type"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-currency",
                                    items: b,
                                    label: l("activity.table.ccy.label"),
                                    name: "currency",
                                    disabled: b.length < 2
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-status",
                                    items: I,
                                    label: l("activity.table.status.label"),
                                    name: "status"
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: [(0, R.jsx)(o.A, {
                                    sx: {
                                        width: "calc(1/3*100%)",
                                        marginLeft: 2,
                                        padding: 0
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(l("heading.amount.label"))
                                    }
                                }), (0, R.jsxs)(J.A, {
                                    fullWidth: !0,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        width: "calc(2/3*100%)"
                                    },
                                    children: [(0, R.jsx)(M.ZQ, {
                                        name: "amountLow",
                                        id: "activities-filter-amountLow",
                                        type: "number",
                                        placeholder: l("activity.description.from.text")
                                    }), (0, R.jsx)(M.ZQ, {
                                        name: "amountHigh",
                                        id: "activities-filter-amountHigh",
                                        type: "number",
                                        placeholder: l("activity.description.to.text"),
                                        validate: j
                                    })]
                                })]
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeLow",
                                    label: l("activity.description.from.text"),
                                    validate: p
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeHigh",
                                    label: l("activity.description.to.text"),
                                    disableFuture: !1
                                })
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "amountHigh"
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "timeLow"
                            }), (0, R.jsx)(o.A, {
                                sx: {
                                    marginLeft: 2,
                                    padding: 0
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(l("activity.filter.report.period.label"))
                                }
                            }), (0, R.jsx)(y.A, {
                                "data-test-id": "pre-set-period",
                                sx: Object.assign({}, s.mixins.modalRowStyle, {
                                    display: "flex",
                                    justifyContent: "center"
                                }),
                                children: C.map((({
                                    title: t,
                                    onClick: i
                                }) => (0, R.jsx)(h.A, {
                                    "data-test-id": `pre-set-period-${t}-button`,
                                    color: "secondary",
                                    onClick: i,
                                    sx: Object.assign({}, s.mixins.ConfirmButton, {
                                        width: 47,
                                        ml: 1
                                    }),
                                    variant: "contained",
                                    children: (0, R.jsx)(o.A, {
                                        variant: m.dL.H12_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(t)
                                        }
                                    })
                                }, t)))
                            })]
                        })
                    }))
                })
            }

            function Z({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, n.GV)(r.TH), l = (0, n.GV)(r.bu), d = (0, n.GV)(r.wu), {
                    isFilterDataLoading: u,
                    isReportDataLoading: m,
                    isFilterOpened: y,
                    isReportOpened: h,
                    onCloseFilterDialog: j,
                    onCloseReportDialog: A,
                    onOpenFilterDialog: S,
                    onOpenReportDialog: _
                } = C({
                    transactionFiltersStatus: s
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(p.A, {
                        sx: {
                            display: {
                                xs: "none",
                                md: "flex"
                            },
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 76,
                            paddingTop: 1,
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: (0, R.jsxs)("div", {
                            style: {
                                textAlign: "right",
                                width: "100%"
                            },
                            children: [(null == l ? void 0 : l.reportsEnabled) && !l.tradingAs && (0, R.jsxs)(v.A, {
                                "data-test-id": "button-historical-reports",
                                sx: Object.assign({}, a.mixins.ActivitiesReportButton, {
                                    height: 45,
                                    marginRight: 2,
                                    padding: "10px 15px 10px 10px"
                                }),
                                color: "secondary",
                                variant: "contained",
                                onClick: _,
                                loading: m,
                                children: [(0, R.jsx)(K.A, {
                                    sx: {
                                        marginRight: 1,
                                        fontSize: 26
                                    }
                                }), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("activity.reports.label"))
                                    }
                                })]
                            }), (null == l ? void 0 : l.showFilter) && "general" === d && (0, R.jsxs)(v.A, {
                                "data-test-id": "button-activity-filter",
                                color: "primary",
                                variant: "contained",
                                onClick: S,
                                loading: u,
                                sx: Object.assign({}, a.mixins.ActivitiesFilterButton, {
                                    height: 45,
                                    padding: "10px 15px 10px 10px",
                                    borderRadius: 1
                                }),
                                children: [(0, R.jsx)(f.A, {
                                    sx: {
                                        marginRight: 1,
                                        fontSize: 26
                                    }
                                }), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("activity.filter.button.label"))
                                    }
                                })]
                            })]
                        })
                    }), (null == l ? void 0 : l.showFilter) && (0, R.jsx)(b.A, {
                        sx: Object.assign({
                            position: "fixed",
                            right: 20,
                            bottom: 90,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: S,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(X, {
                        isOpen: h && !m,
                        onClose: A
                    }), (0, R.jsx)(Q, {
                        isOpened: y && !u,
                        onClose: j,
                        resetPagination: t
                    })]
                })
            }

            function q({
                defaultValues: t,
                onClose: i,
                resetPagination: a,
                useV3Design: l = !1
            }) {
                const o = (0, n.jL)(),
                    c = (0, S.mN)({
                        defaultValues: t
                    }),
                    [d, u] = (0, s.useState)(null),
                    [m, x] = (0, s.useState)([]),
                    g = c.watch("fromDay"),
                    p = c.watch("fromMonth"),
                    y = c.watch("fromYear"),
                    h = c.watch("toDay"),
                    j = c.watch("toMonth"),
                    b = c.watch("toYear"),
                    {
                        dayFromItems: f,
                        dayToItems: v,
                        monthItems: A,
                        yearItems: C
                    } = O({
                        methods: c,
                        fromDay: g,
                        fromMonth: p,
                        fromYear: y,
                        toDay: h,
                        toMonth: j,
                        toYear: b
                    }),
                    _ = (0, s.useCallback)(((t, i) => {
                        const a = new Date,
                            s = i(a, t),
                            n = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()),
                            r = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59);
                        l ? (c.setValue("fromDay", s.getDate()), c.setValue("fromMonth", s.getMonth() + 1), c.setValue("fromYear", s.getFullYear()), c.setValue("toDay", a.getDate()), c.setValue("toMonth", a.getMonth() + 1), c.setValue("toYear", a.getFullYear())) : (c.setValue("timeLow", n, {
                            shouldValidate: !0
                        }), c.setValue("timeHigh", r, {
                            shouldValidate: !0
                        }))
                    }), [c, l]);
                (0, s.useEffect)((() => {
                    _(-7, I.A)
                }), [_]), (0, s.useEffect)((() => {
                    (async () => {
                        try {
                            const t = await G.i.getStakingTransactionCcys();
                            if (null != t && t.data) {
                                const i = t.data.map((t => ({
                                    textKey: t,
                                    value: t,
                                    disabled: !1
                                })));
                                x(i)
                            }
                        } catch (t) {
                            console.error("Failed to fetch staking transaction currencies:", t), x([{
                                textKey: "ccy.label.ETH",
                                value: "ETH",
                                disabled: !1
                            }, {
                                textKey: "ccy.label.SOL",
                                value: "SOL",
                                disabled: !1
                            }])
                        }
                    })()
                }), []);
                const M = (0, s.useMemo)((() => [{
                        title: "24H",
                        onClick: () => _(-1, I.A)
                    }, {
                        title: "7D",
                        onClick: () => _(-7, I.A)
                    }, {
                        title: "1M",
                        onClick: () => _(-1, T.A)
                    }, {
                        title: "3M",
                        onClick: () => _(-3, T.A)
                    }, {
                        title: "1Y",
                        onClick: () => _(-1, N.A)
                    }]), [_]),
                    D = (0, s.useCallback)((t => {
                        var s, n;
                        a();
                        let c = null != (s = t.timeLow) ? s : null,
                            d = null != (n = t.timeHigh) ? n : null;
                        if (l && Number(g)) c = Date.UTC(t.fromYear, t.fromMonth - 1, t.fromDay, 0, 0, 0), d = Date.UTC(t.toYear, t.toMonth - 1, t.toDay, 23, 59, 59);
                        else {
                            const i = null != t.timeLow ? new Date(t.timeLow) : null;
                            i && (c = Date.UTC(i.getFullYear(), i.getMonth(), i.getDate(), 0, 0, 0));
                            const a = null != t.timeHigh ? new Date(t.timeHigh) : null;
                            a && (d = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59))
                        }
                        o((0, r.U_)(Object.assign({}, t, {
                            timeLow: c,
                            timeHigh: d
                        }))), i()
                    }), [o, i, a, l, g]),
                    L = (0, s.useCallback)((() => {
                        c.reset({
                            type: "",
                            status: "",
                            currency: "",
                            timeHigh: null,
                            timeLow: null,
                            amountHigh: null,
                            amountLow: null,
                            fromDay: "",
                            fromMonth: "",
                            fromYear: "",
                            toDay: "",
                            toMonth: "",
                            toYear: ""
                        })
                    }), [c]),
                    w = (0, s.useCallback)((() => {
                        i(), c.reset(t)
                    }), [i, c, t]),
                    E = c.watch("timeHigh"),
                    k = (0, s.useCallback)((t => !E || (t < E || "v3.activity.form.error.endDateLessThanStartDate.label")), [E]),
                    H = c.watch("amountLow"),
                    R = (0, s.useMemo)((() => ({
                        validate: t => !H || !t || (Number(t) >= Number(H) || "v3.activity.form.error.endAmountLessThanStartAmount.label")
                    })), [H]);
                return (0, s.useEffect)((() => {
                    if (l) {
                        const t = Number(g),
                            i = Number(p),
                            a = Number(y),
                            s = Number(h),
                            n = Number(j),
                            r = Number(b);
                        if (t || i || a || s || n || r) {
                            if (!(t && i && a && s && n && r)) return void u("v3.activity.error.dateNotFilled.label");
                            "v3.activity.error.dateNotFilled.label" === d && u(null);
                            const l = Date.UTC(a, i - 1, t),
                                o = Date.UTC(r, n - 1, s, 23, 59, 59);
                            l > o ? u("v3.activity.form.error.endDateLessThanStartDate.label") : o >= l && "v3.activity.form.error.endDateLessThanStartDate.label" === d && u(null)
                        } else u(null)
                    }
                }), [l, d, g, p, y, h, j, b]), {
                    timeLowValidate: k,
                    amountHighValidate: R,
                    dayFromItems: f,
                    dayToItems: v,
                    monthItems: A,
                    yearItems: C,
                    formMethods: c,
                    onReset: L,
                    onCloseModal: w,
                    onSubmit: D,
                    presetDateItems: M,
                    filterError: d,
                    currenciesItems: m
                }
            }

            function tt({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.cC),
                    {
                        timeLowValidate: u,
                        amountHighValidate: p,
                        formMethods: j,
                        onCloseModal: b,
                        onSubmit: f,
                        presetDateItems: v,
                        currenciesItems: A
                    } = q({
                        defaultValues: d,
                        onClose: i,
                        resetPagination: a
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-filter-dialog",
                    onClose: b,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 430,
                            padding: 3
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, j, {
                        children: (0, R.jsxs)(M.lV, {
                            controls: (0, R.jsx)(M.LT, {
                                onSecondaryButtonClick: b
                            }),
                            "data-test-id": "modal-filter-form",
                            onSubmit: f,
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activity-filter-dialog-title",
                                title: l("activity.filter.button.label"),
                                children: (0, R.jsx)(M.si, {
                                    "data-test-id": "modal-filter-form-reset",
                                    defaultValues: r.Bd.stakingFilter
                                })
                            }),
                            children: [(0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-type",
                                    items: [{
                                        textKey: "activity.filter.type.Staking",
                                        disabled: !1,
                                        value: "STAKE_DEPOSIT"
                                    }, {
                                        textKey: "activity.filter.type.Unstaking",
                                        value: "UNSTAKE_WITHDRAWAL",
                                        disabled: !1
                                    }, {
                                        textKey: "activity.filter.type.Rewards",
                                        value: "REWARDS",
                                        disabled: !1
                                    }],
                                    label: l("activity.filter.type"),
                                    name: "type"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-currency",
                                    items: A,
                                    label: l("activity.table.ccy.label"),
                                    name: "currency"
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: [(0, R.jsx)(o.A, {
                                    sx: {
                                        width: "calc(1/3*100%)",
                                        marginLeft: 2,
                                        padding: 0
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(l("heading.amount.label"))
                                    }
                                }), (0, R.jsxs)(J.A, {
                                    fullWidth: !0,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        width: "calc(2/3*100%)"
                                    },
                                    children: [(0, R.jsx)(M.ZQ, {
                                        name: "amountLow",
                                        id: "activities-filter-amountLow",
                                        type: "number",
                                        placeholder: l("activity.description.from.text")
                                    }), (0, R.jsx)(M.ZQ, {
                                        name: "amountHigh",
                                        id: "activities-filter-amountHigh",
                                        type: "number",
                                        placeholder: l("activity.description.to.text"),
                                        validate: p
                                    })]
                                })]
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeLow",
                                    label: l("activity.description.from.text"),
                                    validate: u
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeHigh",
                                    label: l("activity.description.to.text"),
                                    disableFuture: !1
                                })
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "amountHigh"
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "timeLow"
                            }), (0, R.jsx)(o.A, {
                                sx: {
                                    marginLeft: 2,
                                    padding: 0
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(l("activity.filter.report.period.label"))
                                }
                            }), (0, R.jsx)(y.A, {
                                "data-test-id": "pre-set-period",
                                sx: Object.assign({}, s.mixins.modalRowStyle, {
                                    display: "flex",
                                    justifyContent: "center"
                                }),
                                children: v.map((({
                                    title: t,
                                    onClick: i
                                }) => (0, R.jsx)(h.A, {
                                    "data-test-id": `pre-set-period-${t}-button`,
                                    color: "secondary",
                                    onClick: i,
                                    sx: Object.assign({}, s.mixins.ConfirmButton, {
                                        width: 47,
                                        ml: 1
                                    }),
                                    variant: "contained",
                                    children: (0, R.jsx)(o.A, {
                                        variant: m.dL.H12_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(t)
                                        }
                                    })
                                }, t)))
                            })]
                        })
                    }))
                })
            }

            function et({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, n.GV)(r.TH), l = (0, n.GV)(r.bu), d = (0, n.GV)(r.wu), {
                    isFilterDataLoading: u,
                    isReportDataLoading: m,
                    isFilterOpened: y,
                    isReportOpened: h,
                    onCloseFilterDialog: j,
                    onCloseReportDialog: A,
                    onOpenFilterDialog: S
                } = C({
                    transactionFiltersStatus: s
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(p.A, {
                        sx: {
                            display: {
                                xs: "none",
                                md: "flex"
                            },
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 76,
                            paddingTop: 1,
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: (0, R.jsx)("div", {
                            style: {
                                textAlign: "right",
                                width: "100%"
                            },
                            children: (0, R.jsxs)(v.A, {
                                "data-test-id": "button-activity-filter",
                                color: "primary",
                                variant: "contained",
                                onClick: S,
                                loading: u,
                                sx: Object.assign({}, a.mixins.ActivitiesFilterButton, {
                                    height: 45,
                                    padding: "10px 15px 10px 10px",
                                    borderRadius: 1
                                }),
                                children: [(0, R.jsx)(f.A, {
                                    sx: {
                                        marginRight: 1,
                                        fontSize: 26
                                    }
                                }), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("activity.filter.button.label"))
                                    }
                                })]
                            })
                        })
                    }), (null == l ? void 0 : l.showFilter) && "staking" === d && (0, R.jsx)(b.A, {
                        sx: Object.assign({
                            position: "fixed",
                            right: 20,
                            bottom: 90,
                            zIndex: 900,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: S,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(X, {
                        isOpen: h && !m,
                        onClose: A
                    }), (0, R.jsx)(tt, {
                        isOpened: y && !u,
                        onClose: j,
                        resetPagination: t
                    })]
                })
            }
            let it = function(t) {
                    return t.TRANSFER_METHOD = "transfer_method", t.TRADE = "trade", t.AMOUNT = "amount", t.CCY = "ccy", t.ASSET = "asset", t.GROUP = "group", t.EXECUTED_PRICE = "executed_price", t.GROUP_OWNER = "group_owner", t.PAYMENT = "payment", t.FEE = "fee", t.DESCRIPTION = "description", t.STATUS_ICON = "status_icon", t.STATUS = "status", t.INITIATED = "initiated", t.TIMESTAMP = "timestamp", t.INITIATED_BY = "initiated_by", t.ACTION = "action", t.TRANSACTION_HASH = "transaction_hash", t
                }({}),
                at = function(t) {
                    return t.TRANSFER_METHOD = "transfer_method", t.TRADE = "trade", t.AMOUNT = "amount", t.CCY = "ccy", t.ASSET = "asset", t.GROUP = "group", t.EXECUTED_PRICE = "executed_price", t.GROUP_OWNER = "group_owner", t.PAYMENT = "payment", t.FEE = "fee", t.DESCRIPTION = "description", t.STATUS_ICON = "status_icon", t.STATUS = "status", t.INITIATED = "initiated", t.TIMESTAMP = "timestamp", t
                }({}),
                st = function(t) {
                    return t.TXTYPE = "txType", t.AMOUNT = "amount", t.CCY = "ccy", t.FEE = "fee", t.DESCRIPTION = "description", t.STATUS = "txStatus", t.TIMESTAMP = "createTime", t
                }({}),
                nt = function(t) {
                    return t.CLIENT_LOCK = "MIRROREX_CLIENT_LOCK", t.CLIENT_LOCK_REVERSAL = "MIRROREX_LOCK_REVERSAL", t.UNLOCK = "MIRROREX_UNLOCK", t.OPS_UNLOCK = "MIRROREX_OPS_UNLOCK", t.EXCHANGE_RELEASE = "MIRROREX_EXCHANGE_RELEASE", t
                }({}),
                rt = function(t) {
                    return t.CLIENT_LOCK = "MIRROREX_CLIENT_LOCK_DESCRIPTION", t.CLIENT_LOCK_REVERSAL = "MIRROREX_LOCK_REVERSAL_DESCRIPTION", t.UNLOCK = "MIRROREX_UNLOCK_DESCRIPTION", t.OPS_UNLOCK = "MIRROREX_OPS_UNLOCK_DESCRIPTION", t.EXCHANGE_RELEASE = "MIRROREX_EXCHANGE_RELEASE_DESCRIPTION", t
                }({}),
                lt = function(t) {
                    return t.LOCK_PLATFORM_LOCKING = "PROCESSING", t.LOCK_PLATFORM_LOCKED = "PROCESSING", t.LOCK_PLATFORM_TIMEOUT = "PROCESSING", t.LOCK_EXCHANGE_LOCKING = "PROCESSING", t.LOCK_EXCHANGE_SUBMITTED = "PROCESSING", t.LOCK_EXCHANGE_TIMEOUT = "PROCESSING", t.CLIENT_UNLOCKING = "PROCESSING", t.CLIENT_UNLOCKCLIENT_EXCHANGE_UNLOCK_SUBMITTEDING = "PROCESSING", t.CLIENT_EXCHANGE_UNLOCKED = "PROCESSING", t.CLIENT_UNLOCK_TIMEOUT = "PROCESSING", t.CLIENT_EXCHANGE_UNLOCK_TIMEOUT = "PROCESSING", t.EXCHANGE_WITHDRAW_REQUESTED = "PROCESSING", t.EXCHANGE_WITHDRAW_SUBMITTED = "PROCESSING", t.CLIENT_EXCHANGE_UNLOCK_SUBMITTED = "PROCESSING", t.LOCK_REVERSING_PENDING = "REVERSING", t.LOCK_PLATFORM_FAILED = "REVERSING", t.LOCK_EXCHANGE_FAILED = "REVERSING", t.LOCK_REVERSED = "FAILED", t.CLIENT_UNLOCK_FAILED = "FAILED", t.CLIENT_EXCHANGE_UNLOCK_REJECTED = "FAILED", t.UNLOCK_REVERSED = "FAILED", t.LOCK_EXCHANGE_LOCKED = "SUCCESS", t.CLIENT_UNLOCKED = "SUCCESS", t.EXCHANGE_WITHDRAW_SETTLED = "SUCCESS", t
                }({});

            function ot({
                defaultValues: t,
                onClose: i,
                resetPagination: a,
                useV3Design: l = !1
            }) {
                const o = (0, n.jL)(),
                    c = (0, S.mN)({
                        defaultValues: t
                    }),
                    [d, u] = (0, s.useState)(null),
                    [m, x] = (0, s.useState)([]),
                    [g, p] = (0, s.useState)([]),
                    y = c.watch("fromDay"),
                    h = c.watch("fromMonth"),
                    j = c.watch("fromYear"),
                    b = c.watch("toDay"),
                    f = c.watch("toMonth"),
                    v = c.watch("toYear"),
                    {
                        dayFromItems: A,
                        dayToItems: C,
                        monthItems: _,
                        yearItems: M
                    } = O({
                        methods: c,
                        fromDay: y,
                        fromMonth: h,
                        fromYear: j,
                        toDay: b,
                        toMonth: f,
                        toYear: v
                    }),
                    D = (0, s.useCallback)(((t, i) => {
                        const a = new Date,
                            s = i(a, t),
                            n = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()),
                            r = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59);
                        l ? (c.setValue("fromDay", s.getDate()), c.setValue("fromMonth", s.getMonth() + 1), c.setValue("fromYear", s.getFullYear()), c.setValue("toDay", a.getDate()), c.setValue("toMonth", a.getMonth() + 1), c.setValue("toYear", a.getFullYear())) : (c.setValue("timeLow", n, {
                            shouldValidate: !0
                        }), c.setValue("timeHigh", r, {
                            shouldValidate: !0
                        }))
                    }), [c, l]);
                (0, s.useEffect)((() => {
                    D(-7, I.A)
                }), [D]), (0, s.useEffect)((() => {
                    (async () => {
                        try {
                            const t = await G.i.getMirrorexCcys();
                            if (null != t && t.data) {
                                const i = t.data.map((t => ({
                                    textKey: `ccy.label.${t}`,
                                    value: t,
                                    disabled: !1
                                })));
                                x(i)
                            }
                        } catch (t) {
                            console.error("Failed to fetch currencies:", t)
                        }
                    })(), (async () => {
                        try {
                            const t = await G.i.getMirrorexTxTypes();
                            if (null != t && t.data) {
                                const i = t.data.map((t => ({
                                    textKey: nt[t],
                                    value: t,
                                    disabled: !1
                                })));
                                p(i)
                            }
                        } catch (t) {
                            console.error("Failed to fetch currencies:", t)
                        }
                    })()
                }), []);
                const L = (0, s.useMemo)((() => [{
                        title: "24H",
                        onClick: () => D(-1, I.A)
                    }, {
                        title: "7D",
                        onClick: () => D(-7, I.A)
                    }, {
                        title: "1M",
                        onClick: () => D(-1, T.A)
                    }, {
                        title: "3M",
                        onClick: () => D(-3, T.A)
                    }, {
                        title: "1Y",
                        onClick: () => D(-1, N.A)
                    }]), [D]),
                    w = (0, s.useCallback)((t => {
                        var s, n;
                        a();
                        let c = null != (s = t.timeLow) ? s : null,
                            d = null != (n = t.timeHigh) ? n : null;
                        if (l && Number(y)) c = Date.UTC(t.fromYear, t.fromMonth - 1, t.fromDay, 0, 0, 0), d = Date.UTC(t.toYear, t.toMonth - 1, t.toDay, 23, 59, 59);
                        else {
                            const i = null != t.timeLow ? new Date(t.timeLow) : null;
                            i && (c = Date.UTC(i.getFullYear(), i.getMonth(), i.getDate(), 0, 0, 0));
                            const a = null != t.timeHigh ? new Date(t.timeHigh) : null;
                            a && (d = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59))
                        }
                        o((0, r.tt)(Object.assign({}, t, {
                            timeLow: c,
                            timeHigh: d
                        }))), i()
                    }), [o, i, a, l, y]),
                    E = (0, s.useCallback)((() => {
                        c.reset({
                            type: "",
                            status: "",
                            currency: "",
                            timeHigh: null,
                            timeLow: null,
                            amountHigh: null,
                            amountLow: null,
                            fromDay: "",
                            fromMonth: "",
                            fromYear: "",
                            toDay: "",
                            toMonth: "",
                            toYear: ""
                        })
                    }), [c]),
                    k = (0, s.useCallback)((() => {
                        i(), c.reset(t)
                    }), [i, c, t]),
                    H = c.watch("timeHigh"),
                    R = (0, s.useCallback)((t => !H || (t < H || "v3.activity.form.error.endDateLessThanStartDate.label")), [H]),
                    B = c.watch("amountLow"),
                    U = (0, s.useMemo)((() => ({
                        validate: t => !B || !t || (Number(t) >= Number(B) || "v3.activity.form.error.endAmountLessThanStartAmount.label")
                    })), [B]);
                return (0, s.useEffect)((() => {
                    if (l) {
                        const t = Number(y),
                            i = Number(h),
                            a = Number(j),
                            s = Number(b),
                            n = Number(f),
                            r = Number(v);
                        if (t || i || a || s || n || r) {
                            if (!(t && i && a && s && n && r)) return void u("v3.activity.error.dateNotFilled.label");
                            "v3.activity.error.dateNotFilled.label" === d && u(null);
                            const l = Date.UTC(a, i - 1, t),
                                o = Date.UTC(r, n - 1, s, 23, 59, 59);
                            l > o ? u("v3.activity.form.error.endDateLessThanStartDate.label") : o >= l && "v3.activity.form.error.endDateLessThanStartDate.label" === d && u(null)
                        } else u(null)
                    }
                }), [l, d, y, h, j, b, f, v]), {
                    timeLowValidate: R,
                    amountHighValidate: U,
                    dayFromItems: A,
                    dayToItems: C,
                    monthItems: _,
                    yearItems: M,
                    formMethods: c,
                    onReset: E,
                    onCloseModal: k,
                    onSubmit: w,
                    presetDateItems: L,
                    filterError: d,
                    currenciesItems: m,
                    typeItems: g
                }
            }

            function ct({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.Pz),
                    {
                        timeLowValidate: u,
                        amountHighValidate: p,
                        formMethods: j,
                        onCloseModal: b,
                        onSubmit: f,
                        presetDateItems: v,
                        currenciesItems: A,
                        typeItems: C
                    } = ot({
                        defaultValues: d,
                        onClose: i,
                        resetPagination: a
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-filter-dialog",
                    onClose: b,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 430,
                            padding: 3
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, j, {
                        children: (0, R.jsxs)(M.lV, {
                            controls: (0, R.jsx)(M.LT, {
                                onSecondaryButtonClick: b
                            }),
                            "data-test-id": "modal-filter-form",
                            onSubmit: f,
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activity-filter-dialog-title",
                                title: l("activity.filter.button.label"),
                                children: (0, R.jsx)(M.si, {
                                    "data-test-id": "modal-filter-form-reset",
                                    defaultValues: r.Bd.stakingFilter
                                })
                            }),
                            children: [(0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-currency",
                                    items: C,
                                    label: l("activity.filter.type"),
                                    name: "type"
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-filter-currency",
                                    items: A,
                                    label: l("activity.table.ccy.label"),
                                    name: "currency"
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: [(0, R.jsx)(o.A, {
                                    sx: {
                                        width: "calc(1/3*100%)",
                                        marginLeft: 2,
                                        padding: 0
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(l("heading.amount.label"))
                                    }
                                }), (0, R.jsxs)(J.A, {
                                    fullWidth: !0,
                                    sx: {
                                        display: "flex",
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        width: "calc(2/3*100%)"
                                    },
                                    children: [(0, R.jsx)(M.ZQ, {
                                        name: "amountLow",
                                        id: "activities-filter-amountLow",
                                        type: "number",
                                        placeholder: l("activity.description.from.text")
                                    }), (0, R.jsx)(M.ZQ, {
                                        name: "amountHigh",
                                        id: "activities-filter-amountHigh",
                                        type: "number",
                                        placeholder: l("activity.description.to.text"),
                                        validate: p
                                    })]
                                })]
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeLow",
                                    label: l("activity.description.from.text"),
                                    validate: u
                                })
                            }), (0, R.jsx)(y.A, {
                                sx: s.mixins.modalRowStyle,
                                children: (0, R.jsx)(M.eb, {
                                    name: "timeHigh",
                                    label: l("activity.description.to.text"),
                                    disableFuture: !1
                                })
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "amountHigh"
                            }), (0, R.jsx)(M.Z9, {
                                fieldName: "timeLow"
                            }), (0, R.jsx)(o.A, {
                                sx: {
                                    marginLeft: 2,
                                    padding: 0
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(l("activity.filter.report.period.label"))
                                }
                            }), (0, R.jsx)(y.A, {
                                "data-test-id": "pre-set-period",
                                sx: Object.assign({}, s.mixins.modalRowStyle, {
                                    display: "flex",
                                    justifyContent: "center"
                                }),
                                children: v.map((({
                                    title: t,
                                    onClick: i
                                }) => (0, R.jsx)(h.A, {
                                    "data-test-id": `pre-set-period-${t}-button`,
                                    color: "secondary",
                                    onClick: i,
                                    sx: Object.assign({}, s.mixins.ConfirmButton, {
                                        width: 47,
                                        ml: 1
                                    }),
                                    variant: "contained",
                                    children: (0, R.jsx)(o.A, {
                                        variant: m.dL.H12_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(t)
                                        }
                                    })
                                }, t)))
                            })]
                        })
                    }))
                })
            }

            function dt({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, n.GV)(r.TH), l = (0, n.GV)(r.bu), d = (0, n.GV)(r.wu), {
                    isFilterDataLoading: u,
                    isReportDataLoading: m,
                    isFilterOpened: y,
                    isReportOpened: h,
                    onCloseFilterDialog: j,
                    onCloseReportDialog: A,
                    onOpenFilterDialog: S
                } = C({
                    transactionFiltersStatus: s
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(p.A, {
                        sx: {
                            display: {
                                xs: "none",
                                md: "flex"
                            },
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            height: 76,
                            paddingTop: 1,
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: (0, R.jsx)("div", {
                            style: {
                                textAlign: "right",
                                width: "100%"
                            },
                            children: (0, R.jsxs)(v.A, {
                                "data-test-id": "button-activity-filter",
                                color: "primary",
                                variant: "contained",
                                onClick: S,
                                loading: u,
                                sx: Object.assign({}, a.mixins.ActivitiesFilterButton, {
                                    height: 45,
                                    padding: "10px 15px 10px 10px",
                                    borderRadius: 1
                                }),
                                children: [(0, R.jsx)(f.A, {
                                    sx: {
                                        marginRight: 1,
                                        fontSize: 26
                                    }
                                }), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("activity.filter.button.label"))
                                    }
                                })]
                            })
                        })
                    }), (null == l ? void 0 : l.showFilter) && "mirrorEx" === d && (0, R.jsx)(b.A, {
                        sx: Object.assign({
                            position: "fixed",
                            right: 20,
                            bottom: 90,
                            zIndex: 1e3,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: S,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(X, {
                        isOpen: h && !m,
                        onClose: A
                    }), (0, R.jsx)(ct, {
                        isOpened: y && !u,
                        onClose: j,
                        resetPagination: t
                    })]
                })
            }

            function ut({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.ZN),
                    {
                        formMethods: u,
                        dayFromItems: p,
                        dayToItems: b,
                        monthItems: f,
                        yearItems: v,
                        presetDateItems: C,
                        filterError: I,
                        onReset: T,
                        onCloseModal: N,
                        onSubmit: D,
                        currenciesItems: L
                    } = q({
                        defaultValues: d,
                        onClose: i,
                        resetPagination: a,
                        useV3Design: !0
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-trade-filter-dialog",
                    onClose: N,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(400),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.20",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, u, {
                        children: (0, R.jsxs)(M.lV, {
                            "data-test-id": "activities-trade-filter-form",
                            formStyles: {
                                padding: 0
                            },
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activities-trade-filter-title",
                                styles: {
                                    width: "auto",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    margin: 0,
                                    padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`,
                                    backgroundColor: "lights.10",
                                    boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                                },
                                title: l("v3.activity.filter.title"),
                                variant: m.UM.HEADING_5_BOLD,
                                headerStyles: {
                                    color: "darks.40"
                                },
                                children: (0, R.jsx)(j.A, {
                                    "data-test-id": "activities-trade-filter-close-icon",
                                    component: "img",
                                    onClick: N,
                                    sx: {
                                        width: (0, A.ju)(24),
                                        height: (0, A.ju)(24),
                                        cursor: "pointer"
                                    },
                                    image: "images/activity/close.svg"
                                })
                            }),
                            bodyWrapperStyles: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, A.ju)(32),
                                padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`
                            },
                            onSubmit: D,
                            children: [(0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-type",
                                    items: [{
                                        textKey: "activity.filter.type.Staking",
                                        disabled: !1,
                                        value: "STAKE_DEPOSIT"
                                    }, {
                                        textKey: "activity.filter.type.Unstaking",
                                        value: "UNSTAKE_WITHDRAWAL",
                                        disabled: !1
                                    }, {
                                        textKey: "activity.filter.type.Rewards",
                                        value: "REWARDS",
                                        disabled: !1
                                    }],
                                    name: "type",
                                    label: l("v3.activity.table.type.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-asset",
                                    items: L,
                                    name: "currency",
                                    label: l("v3.activity.table.asset.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    selectStyle: {
                                        "& .Mui-disabled": {
                                            cursor: "not-allowed"
                                        }
                                    },
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, A.ju)(16)
                                },
                                children: [(0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.from.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-month",
                                            items: f,
                                            name: "fromMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-day",
                                            items: p,
                                            name: "fromDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-year",
                                            items: v,
                                            name: "fromYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.to.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-month",
                                            items: f,
                                            name: "toMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-day",
                                            items: b,
                                            name: "toDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-year",
                                            items: v,
                                            name: "toYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.period.label"))
                                        }
                                    }), (0, R.jsx)(y.A, {
                                        "data-test-id": "pre-set-period",
                                        sx: {
                                            display: "flex",
                                            justifyContent: "center",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: C.map((({
                                            title: t,
                                            onClick: i
                                        }) => (0, R.jsx)(h.A, {
                                            "data-test-id": `pre-set-period-${t}-button`,
                                            onClick: i,
                                            sx: {
                                                color: "lights.10",
                                                backgroundColor: "v3primary.30",
                                                "&:hover": {
                                                    backgroundColor: "v3primary.50"
                                                }
                                            },
                                            children: (0, R.jsx)(o.A, {
                                                variant: m.UM.LABEL_1_MEDIUM,
                                                dangerouslySetInnerHTML: {
                                                    __html: x.NN.sanitizeHtml(t)
                                                }
                                            })
                                        }, t)))
                                    })]
                                }), I && (0, R.jsx)(y.A, {
                                    children: (0, R.jsx)(M.bg, {
                                        "data-test-id": "activities-trade-filter-error",
                                        fieldName: "filterReports",
                                        errorData: I,
                                        sx: Object.assign({
                                            width: 1,
                                            color: "negatives.30",
                                            textAlign: "center"
                                        }, s.typography[m.UM.LABEL_1])
                                    })
                                })]
                            }), (0, R.jsx)(M.LT, {
                                wrapperStyles: {
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    margin: 0,
                                    padding: 0,
                                    gap: (0, A.ju)(24)
                                },
                                primaryButtonTextKey: "v3.activity.filter.button",
                                primaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                primaryButtonDisabled: null !== I,
                                primaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "lights.10",
                                    backgroundColor: "v3primary.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonTextKey: "v3.activity.reset.button",
                                secondaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                secondaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "negatives.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonVariant: "text",
                                onSecondaryButtonClick: T
                            })]
                        })
                    }))
                })
            }

            function mt({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, d.A)(a.breakpoints.down("md")), l = (0, n.GV)(r.TH), u = (0, n.GV)(r.bu), {
                    isFilterDataLoading: v,
                    isReportDataLoading: S,
                    isFilterOpened: _,
                    isReportOpened: M,
                    onCloseFilterDialog: I,
                    onCloseReportDialog: T,
                    onOpenFilterDialog: N
                } = C({
                    transactionFiltersStatus: l
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(p.A, {
                        "data-test-id": "activities-trade-appbar",
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "right",
                            alignItems: "center",
                            marginTop: (0, A.ju)(16),
                            marginBottom: (0, A.ju)(s ? 32 : 16),
                            paddingX: (0, A.ju)(s ? 24 : 0),
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                gap: (0, A.ju)(32)
                            },
                            children: (null == u ? void 0 : u.showFilter) && !s && (0, R.jsxs)(h.A, {
                                "data-test-id": "activities-trade-filter-button",
                                onClick: N,
                                sx: Object.assign({}, a.mixins.v3RoutingLinkStyles, {
                                    display: "flex",
                                    alignItems: "center",
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    gap: (0, A.ju)(8),
                                    border: "1px solid",
                                    borderColor: "lights.20",
                                    borderRadius: (0, A.ju)(100)
                                }),
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_1,
                                    sx: {
                                        color: "darks.40",
                                        fontSize: 14
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("v3.activity.filter.button"))
                                    }
                                }), (0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, A.ju)(7.5),
                                        height: (0, A.ju)(3.5)
                                    },
                                    image: "images/arrow-down.svg"
                                })]
                            })
                        })
                    }), (null == u ? void 0 : u.showFilter) && (0, R.jsx)(b.A, {
                        "data-test-id": "activities-trade-filter-icon-button",
                        sx: Object.assign({
                            position: "fixed",
                            left: 20,
                            bottom: 50,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: N,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(ut, {
                        isOpened: _ && !v,
                        onClose: I,
                        resetPagination: t
                    }), (0, R.jsx)(W, {
                        isOpen: M && !S,
                        onClose: T
                    })]
                })
            }

            function xt({
                isOpened: t,
                onClose: i,
                resetPagination: a
            }) {
                const s = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(r.ZN),
                    {
                        formMethods: u,
                        dayFromItems: p,
                        dayToItems: b,
                        monthItems: f,
                        yearItems: v,
                        presetDateItems: C,
                        filterError: I,
                        onReset: T,
                        onCloseModal: N,
                        onSubmit: D,
                        currenciesItems: L,
                        typeItems: w
                    } = ot({
                        defaultValues: d,
                        onClose: i,
                        resetPagination: a,
                        useV3Design: !0
                    });
                return (0, R.jsx)(_.A, {
                    "aria-labelledby": "activities-trade-filter-dialog",
                    onClose: N,
                    open: t,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(400),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.20",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: (0, R.jsx)(S.Op, Object.assign({}, u, {
                        children: (0, R.jsxs)(M.lV, {
                            "data-test-id": "activities-trade-filter-form",
                            formStyles: {
                                padding: 0
                            },
                            header: (0, R.jsx)(M.Mo, {
                                "data-test-id": "activities-trade-filter-title",
                                styles: {
                                    width: "auto",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    margin: 0,
                                    padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`,
                                    backgroundColor: "lights.10",
                                    boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                                },
                                title: l("v3.activity.filter.title"),
                                variant: m.UM.HEADING_5_BOLD,
                                headerStyles: {
                                    color: "darks.40"
                                },
                                children: (0, R.jsx)(j.A, {
                                    "data-test-id": "activities-trade-filter-close-icon",
                                    component: "img",
                                    onClick: N,
                                    sx: {
                                        width: (0, A.ju)(24),
                                        height: (0, A.ju)(24),
                                        cursor: "pointer"
                                    },
                                    image: "images/activity/close.svg"
                                })
                            }),
                            bodyWrapperStyles: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, A.ju)(32),
                                padding: `${(0,A.ju)(24)} ${(0,A.ju)(40)}`
                            },
                            onSubmit: D,
                            children: [(0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-type",
                                    items: w,
                                    name: "type",
                                    label: l("activity.filter.type"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    selectStyle: {
                                        "& .Mui-disabled": {
                                            cursor: "not-allowed"
                                        }
                                    },
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsx)(y.A, {
                                children: (0, R.jsx)(M.FX, {
                                    id: "activities-trade-filter-asset",
                                    items: L,
                                    name: "currency",
                                    label: l("v3.activity.table.asset.label"),
                                    formControlStyles: {
                                        width: 1,
                                        mt: (0, A.ju)(8),
                                        backgroundColor: "lights.5"
                                    },
                                    labelStyles: {
                                        margin: 0,
                                        padding: 0,
                                        width: "100%",
                                        color: "darks.20"
                                    },
                                    labelTypography: m.UM.LABEL_1_MEDIUM,
                                    iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                        sx: {
                                            marginRight: (0, A.ju)(14),
                                            transform: "translateY(-20%)"
                                        }
                                    }, t, {
                                        children: (0, R.jsx)(M.TK, {})
                                    })),
                                    selectStyle: {
                                        "& .Mui-disabled": {
                                            cursor: "not-allowed"
                                        }
                                    },
                                    sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                        "& .MuiPopover-paper": {
                                            backgroundColor: "lights.5",
                                            color: "darks.20"
                                        },
                                        color: "lights.30"
                                    }),
                                    visibleItemsStyles: {
                                        color: "darks.20",
                                        backgroundColor: "lights.5",
                                        fontFamily: "Bai Jamjuree",
                                        fontSize: (0, A.ju)(12.25),
                                        fontWeight: 400,
                                        lineHeight: 1.45
                                    }
                                })
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: (0, A.ju)(16)
                                },
                                children: [(0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.from.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-month",
                                            items: f,
                                            name: "fromMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-day",
                                            items: p,
                                            name: "fromDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-from-year",
                                            items: v,
                                            name: "fromYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.to.label"))
                                        }
                                    }), (0, R.jsxs)(y.A, {
                                        sx: {
                                            display: "flex",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: [(0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-month",
                                            items: f,
                                            name: "toMonth",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-day",
                                            items: b,
                                            name: "toDay",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        }), (0, R.jsx)(M.FX, {
                                            id: "activities-trade-filter-to-year",
                                            items: v,
                                            name: "toYear",
                                            formControlStyles: {
                                                width: 1,
                                                backgroundColor: "lights.5"
                                            },
                                            iconComponent: t => (0, R.jsx)(y.A, Object.assign({
                                                sx: {
                                                    marginRight: (0, A.ju)(14),
                                                    transform: "translateY(-20%)"
                                                }
                                            }, t, {
                                                children: (0, R.jsx)(M.TK, {})
                                            })),
                                            sxMenuStyles: Object.assign({}, s.mixins.registrationFormSelectMenu, {
                                                "& .MuiPopover-paper": {
                                                    backgroundColor: "lights.5",
                                                    color: "darks.20"
                                                },
                                                color: "lights.30"
                                            }),
                                            visibleItemsStyles: {
                                                color: "darks.20",
                                                backgroundColor: "lights.5",
                                                fontFamily: "Bai Jamjuree",
                                                fontSize: (0, A.ju)(12.25),
                                                fontWeight: 400,
                                                lineHeight: 1.45
                                            }
                                        })]
                                    })]
                                }), (0, R.jsxs)(y.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: (0, A.ju)(6)
                                    },
                                    children: [(0, R.jsx)(o.A, {
                                        variant: m.UM.LABEL_1_MEDIUM,
                                        sx: {
                                            color: "darks.20"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: x.NN.sanitizeHtml(l("v3.activity.form.period.label"))
                                        }
                                    }), (0, R.jsx)(y.A, {
                                        "data-test-id": "pre-set-period",
                                        sx: {
                                            display: "flex",
                                            justifyContent: "center",
                                            gap: (0, A.ju)(8)
                                        },
                                        children: C.map((({
                                            title: t,
                                            onClick: i
                                        }) => (0, R.jsx)(h.A, {
                                            "data-test-id": `pre-set-period-${t}-button`,
                                            onClick: i,
                                            sx: {
                                                color: "lights.10",
                                                backgroundColor: "v3primary.30",
                                                "&:hover": {
                                                    backgroundColor: "v3primary.50"
                                                }
                                            },
                                            children: (0, R.jsx)(o.A, {
                                                variant: m.UM.LABEL_1_MEDIUM,
                                                dangerouslySetInnerHTML: {
                                                    __html: x.NN.sanitizeHtml(t)
                                                }
                                            })
                                        }, t)))
                                    })]
                                }), I && (0, R.jsx)(y.A, {
                                    children: (0, R.jsx)(M.bg, {
                                        "data-test-id": "activities-trade-filter-error",
                                        fieldName: "filterReports",
                                        errorData: I,
                                        sx: Object.assign({
                                            width: 1,
                                            color: "negatives.30",
                                            textAlign: "center"
                                        }, s.typography[m.UM.LABEL_1])
                                    })
                                })]
                            }), (0, R.jsx)(M.LT, {
                                wrapperStyles: {
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    margin: 0,
                                    padding: 0,
                                    gap: (0, A.ju)(24)
                                },
                                primaryButtonTextKey: "v3.activity.filter.button",
                                primaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                primaryButtonDisabled: null !== I,
                                primaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "lights.10",
                                    backgroundColor: "v3primary.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonTextKey: "v3.activity.reset.button",
                                secondaryButtonTypography: m.UM.LABEL_1_MEDIUM,
                                secondaryButtonStyles: {
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    color: "negatives.30",
                                    borderRadius: (0, A.ju)(100)
                                },
                                secondaryButtonVariant: "text",
                                onSecondaryButtonClick: T
                            })]
                        })
                    }))
                })
            }

            function gt({
                resetPagination: t
            }) {
                const {
                    t: i
                } = (0, g.Bd)(), a = (0, c.A)(), s = (0, d.A)(a.breakpoints.down("md")), l = (0, n.GV)(r.TH), u = (0, n.GV)(r.bu), {
                    isFilterDataLoading: v,
                    isReportDataLoading: S,
                    isFilterOpened: _,
                    isReportOpened: M,
                    onCloseFilterDialog: I,
                    onCloseReportDialog: T,
                    onOpenFilterDialog: N
                } = C({
                    transactionFiltersStatus: l
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(p.A, {
                        "data-test-id": "activities-trade-appbar",
                        sx: {
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "right",
                            alignItems: "center",
                            marginTop: (0, A.ju)(16),
                            marginBottom: (0, A.ju)(s ? 32 : 16),
                            paddingX: (0, A.ju)(s ? 24 : 0),
                            boxShadow: "none"
                        },
                        position: "static",
                        color: "transparent",
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                gap: (0, A.ju)(32)
                            },
                            children: (null == u ? void 0 : u.showFilter) && !s && (0, R.jsxs)(h.A, {
                                "data-test-id": "activities-trade-filter-button",
                                onClick: N,
                                sx: Object.assign({}, a.mixins.v3RoutingLinkStyles, {
                                    display: "flex",
                                    alignItems: "center",
                                    padding: `${(0,A.ju)(8)} ${(0,A.ju)(16)}`,
                                    gap: (0, A.ju)(8),
                                    border: "1px solid",
                                    borderColor: "lights.20",
                                    borderRadius: (0, A.ju)(100)
                                }),
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_1,
                                    sx: {
                                        color: "darks.40",
                                        fontSize: 14
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(i("v3.activity.filter.button"))
                                    }
                                }), (0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, A.ju)(7.5),
                                        height: (0, A.ju)(3.5)
                                    },
                                    image: "images/arrow-down.svg"
                                })]
                            })
                        })
                    }), (null == u ? void 0 : u.showFilter) && (0, R.jsx)(b.A, {
                        "data-test-id": "activities-trade-filter-icon-button",
                        sx: Object.assign({
                            position: "fixed",
                            left: 20,
                            bottom: 50,
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            width: 35,
                            height: 35,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }
                        }, a.mixins.ConfirmButton),
                        onClick: N,
                        children: (0, R.jsx)(f.A, {
                            sx: {
                                fontSize: 26
                            }
                        })
                    }), (0, R.jsx)(xt, {
                        isOpened: _ && !v,
                        onClose: I,
                        resetPagination: t
                    }), (0, R.jsx)(W, {
                        isOpen: M && !S,
                        onClose: T
                    })]
                })
            }
            var pt = a(48792),
                yt = a(45879),
                ht = a(10202),
                jt = a(55710),
                bt = a(70632),
                ft = a.n(bt);
            const vt = t => {
                switch (t) {
                    case P.$X.BAND:
                        return "/images/currencies/crypto/v3/BAND.svg";
                    case P.$X.BAT:
                        return "/images/currencies/crypto/v3/BAT.svg";
                    case P.$X.BCH:
                        return "/images/currencies/crypto/v3/BCH.svg";
                    case P.$X.BTC:
                        return "/images/currencies/crypto/v3/BTC.svg";
                    case P.$X.COMP:
                        return "/images/currencies/crypto/v3/COMP.svg";
                    case P.$X.DAI:
                        return "/images/currencies/crypto/v3/DAI.svg";
                    case P.$X.ENJ:
                        return "/images/currencies/crypto/v3/ENJ.svg";
                    case P.$X.ETH:
                        return "/images/currencies/crypto/v3/ETH.svg";
                    case P.$X.LINK:
                        return "/images/currencies/crypto/v3/LINK.svg";
                    case P.$X.LTC:
                        return "/images/currencies/crypto/v3/LTC.svg";
                    case P.$X.USDT:
                        return "/images/currencies/crypto/v3/USDT.svg";
                    case P.$X.YFI:
                        return "/images/currencies/crypto/v3/YFI.svg";
                    default:
                        return
                }
            };

            function At({
                isUserWithMultipleSubaccounts: t,
                filterValue: i,
                contacts: a,
                currencyStatic: n,
                transactionList: l,
                useV3Design: o = !1,
                useV3Columns: c = !1
            }) {
                const {
                    t: d,
                    i18n: {
                        resolvedLanguage: u
                    }
                } = (0, g.Bd)(), m = (0, s.useMemo)((() => {
                    var t;
                    return null != (t = null == n ? void 0 : n.currencies) ? t : {}
                }), [null == n ? void 0 : n.currencies]), x = (0, s.useMemo)((() => ({
                    [it.TRANSFER_METHOD]: {
                        title: "heading.transaction.label",
                        isDisplayed: !c
                    },
                    [it.TRADE]: {
                        title: "v3.activity.table.trade.label",
                        isDisplayed: c
                    },
                    [it.AMOUNT]: {
                        title: "activity.table.amount.label",
                        isDisplayed: !0
                    },
                    [it.CCY]: {
                        title: "activity.table.ccy.label",
                        isDisplayed: !o
                    },
                    [it.ASSET]: {
                        title: "v3.activity.table.asset.label",
                        isDisplayed: o
                    },
                    [it.GROUP]: {
                        title: "account.group.label",
                        isDisplayed: !o && t
                    },
                    [it.EXECUTED_PRICE]: {
                        title: "v3.activity.table.executedPrice.label",
                        isDisplayed: c
                    },
                    [it.GROUP_OWNER]: {
                        title: "account.group.owner.label",
                        isDisplayed: !o && t
                    },
                    [it.PAYMENT]: {
                        title: "v3.activity.table.payment.label",
                        isDisplayed: c
                    },
                    [it.FEE]: {
                        title: "heading.fee.label",
                        isDisplayed: !0
                    },
                    [it.TRANSACTION_HASH]: {
                        title: "nav.label.transaction.hash",
                        isDisplayed: !0
                    },
                    [it.DESCRIPTION]: {
                        title: "nav.label.transaction.description",
                        isDisplayed: !c
                    },
                    [it.STATUS_ICON]: {
                        title: "",
                        isDisplayed: !o
                    },
                    [it.STATUS]: {
                        title: "activity.table.status.label",
                        isDisplayed: !0
                    },
                    [it.INITIATED]: {
                        title: "heading.initiated.label",
                        isDisplayed: !o
                    },
                    [it.TIMESTAMP]: {
                        title: "v3.activity.table.timestamp.label",
                        isDisplayed: o
                    },
                    [it.INITIATED_BY]: {
                        title: "heading.initiated.by.label",
                        isDisplayed: !o && t
                    },
                    [it.ACTION]: {
                        title: "v3.activity.table.action.label",
                        isDisplayed: c,
                        isEnabled: o && !c,
                        alignRight: !0
                    }
                })), [o, c, t]), p = (0, s.useCallback)((t => {
                    var i, s;
                    let n, r, l, c, x, g, p = "";
                    switch (t.typeDescription) {
                        case P.Nx.MARGIN_RFQ:
                        case P.Nx.MARGIN_INTEREST:
                        case P.Nx.MARGIN_LOAN:
                        case P.Nx.MARGIN_LIQ:
                            p = d(t.typeDescription);
                            break;
                        case P.Nx.FILL:
                        case P.Nx.RFQ:
                        case P.Nx.RFS:
                        case P.Nx.OTC:
                        case P.Nx.ETRADE:
                            p = (0, D.Jg)(t, d);
                            break;
                        case P.Nx.COIN:
                            t.coinAddress && (({
                                addressName: l,
                                addressContactName: c
                            } = (0, D.Kx)(t.coinAddress, a)), x = !c, r = t.coinTransactionId ? `TXID: ${t.coinTransactionId.substring(0,15)}...` : "", n = t.coinTransactionId), p = (0, D.GE)(t, d, x, c, l, !0);
                            break;
                        case P.Nx.COUPON_EMAIL_SEND:
                            p = (0, D.lj)(t, d);
                            break;
                        case P.Nx.COUPON_INVOICE:
                            p = null != (i = null == (s = t.invoice) ? void 0 : s.comment) ? i : "";
                            break;
                        case P.Nx.APC_MASTERCARD:
                            p = (0, D.ZL)(t, d);
                            break;
                        case P.Nx.NONCUSTODIAL_DEPOSIT:
                            p = d("activity.description.non.custodial.deposit");
                            break;
                        case P.Nx.NONCUSTODIAL_WITHDRAWAL:
                            p = d("activity.description.non.custodial.withdrawal");
                            break;
                        default:
                            p = (0, D.Q2)(t, d)
                    }
                    switch (t.status) {
                        case "status.account.PROCESSED":
                            g = "positives.40";
                            break;
                        case "status.account.SUBMITTED":
                        case "status.account.PENDING":
                            g = "v3warning.40";
                            break;
                        case "status.account.SUSPENDED":
                        case "status.account.CANCELLED":
                        case "status.account.REVERSED":
                            g = "negatives.30";
                            break;
                        default:
                            g = "v3primary.10"
                    }
                    const y = {
                            en_US: "en-US",
                            zh_CN: "zh-CN",
                            zh_HK: "zh-HK"
                        },
                        h = new Date(t.processedDateTime),
                        j = t.processedDateTime ? h.toLocaleString(u && y[u] ? y[u] : y.en_US, {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                        }) : "-",
                        b = t.processedDateTime ? h.toLocaleString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                            hour12: !1
                        }) : "",
                        f = "status.account.PENDING";
                    return {
                        id: t.id,
                        accountGroup: t.accountGroup,
                        accountGroupOwner: t.accountGroupOwner,
                        addContact: x,
                        amount: A.DW.convertToFormattedNumber(Number(t.amount)),
                        settlementCcyAmount: t.settlementCcy ? `${t.amountNeg?"+":"-"}${t.settlementCcyAmount&&t.settlementCcyAmount.trim().length>0?A.DW.currencySymbolAndCode(m[t.settlementCcy]&&m[t.settlementCcy].symbol||"",t.settlementCcy,Math.abs(Number(t.settlementCcyAmount))):A.DW.currencySymbolAndCode(m[t.settlementCcy]&&m[t.settlementCcy].symbol||"",t.settlementCcy,Math.abs(Number(t.amount)*Number(t.price)))}` : void 0,
                        amountNeg: t.amountNeg,
                        ccy: t.ccy,
                        coinAddress: t.coinAddress,
                        currencyI18n: t.currencyI18n,
                        currencyIcon: t.currencyIcon,
                        currencyType: t.currencyType,
                        description: p,
                        descriptionTxnId: r,
                        fee: t.fee,
                        hiddenTxnId: n,
                        methodIconPath: t.methodIconPath,
                        price: t.settlementCcy ? A.DW.currencySymbol(m[t.settlementCcy] && m[t.settlementCcy].symbol || "", Number(t.price)) : void 0,
                        date: j,
                        time: b,
                        processedDateTime: t.processedDateTime,
                        proxyUser: t.proxyUser,
                        settlementCcyI18n: t.settlementCcyI18n,
                        status: t.status === f ? `v3.activity.${f}.label` : t.status,
                        statusColor: o ? g : void 0,
                        typeDescription: t.typeDescription,
                        coinTransactionId: t.coinTransactionId
                    }
                }), [d, u, a, m, o]), y = (0, s.useMemo)((() => {
                    var t;
                    return null != (t = null == l ? void 0 : l.filter((t => !c || t.settlementCcy)).map(((t, i) => {
                        var a, s, r, l, c;
                        const d = [P.Nx.MARGIN_RFQ, P.Nx.MARGIN_INTEREST, P.Nx.MARGIN_LOAN, P.Nx.MARGIN_LIQ].includes(t.typeDescription),
                            u = parseFloat(t.amount) < 0,
                            m = null == n || null == (a = n.currencies) ? void 0 : a[t.ccy],
                            x = null != m && m.assetIcon || (null == m ? void 0 : m.type) !== P.ay.FIAT ? null != (s = null == m ? void 0 : m.assetIcon) ? s : "/images/currencies/default.svg" : `/images/currencies/fiat/${t.ccy}.svg`,
                            g = null != (r = vt(t.ccy)) ? r : x,
                            p = `/images/activity/${t.paymentMethod&&u?"WITHDRAWAL":o?(t=>{switch(t){case P.Nx.FILL:return"exchange-trade";case P.Nx.RFQ:case P.Nx.MARGIN_RFQ:case P.Nx.MARGIN_LIQ:case P.Nx.MARGIN_LOAN:case P.Nx.MARGIN_INTEREST:return"rfq-trade";case P.Nx.ETRADE:case P.Nx.RFS:case P.Nx.ACT_REWARDS:return"rfs-trade";case P.Nx.COIN:case P.Nx.OTC:case P.Nx.ACCOUNT_MAINTENANCE:return"digital-asset-transfer";default:return"fiat-transfer"}})(t.typeDescription):null!=(l=null==(c=t.typeDescription)?void 0:c.split(".")[1])?l:""}.svg`,
                            y = t.settlementCcy && `ccy.label.${t.settlementCcy}`;
                        return Object.assign({}, t, {
                            id: `${t.ccy}_${t.amount}_${i}`,
                            amountNeg: u,
                            currencyI18n: `ccy.label.${t.ccy}`,
                            currencyIcon: o ? g : x,
                            currencyType: null == m ? void 0 : m.type,
                            methodIconPath: d ? "" : p,
                            settlementCcyI18n: y
                        })
                    })).map(p)) ? t : []
                }), [n, l, p, o, c]);
                return {
                    isFilterEnabled: (0, s.useMemo)((() => !ft()(i, r.Bd.filter)), [i]),
                    tableData: y,
                    columnsConfig: x
                }
            }
            var Ct = a(89003),
                St = a(16730),
                _t = a(9524);

            function Mt({
                row: t
            }) {
                const i = (0, n.jL)(),
                    {
                        t: a
                    } = (0, g.Bd)(),
                    {
                        onOpenSnackbar: o
                    } = (0, _t.JS)(l.$t),
                    [c, d] = (0, s.useState)(t.methodIconPath),
                    [u, m] = (0, s.useState)(!1),
                    [x, p] = (0, s.useState)(!1),
                    y = (0, s.useCallback)((() => {
                        var a;
                        i((0, r.Lh)({
                            address: null != (a = t.coinAddress) ? a : "",
                            currency: t.ccy.toUpperCase()
                        }))
                    }), [i, t.coinAddress, t.ccy]),
                    h = (0, s.useCallback)((() => {
                        y(), m(!0)
                    }), [y]),
                    j = (0, s.useCallback)((() => {
                        p(!x)
                    }), [x]),
                    b = (0, s.useCallback)((() => {
                        var i;
                        const a = null != (i = t.hiddenTxnId) ? i : "";
                        if (navigator.clipboard) navigator.clipboard.writeText(a).then((function() {
                            o("publicSaleDashboard.contributionAddresses.addressCopied.label")
                        }));
                        else {
                            const t = document.createElement("textarea");
                            t.textContent = a, t.readOnly = !0, t.select(), document.execCommand("copy"), o("publicSaleDashboard.contributionAddresses.addressCopied.label")
                        }
                        j()
                    }), [t.hiddenTxnId, j, o]),
                    f = (0, s.useMemo)((() => "UNSTAKE_WITHDRAWAL" === t.transactionType ? a("activity.filter.type.Unstaking_desc") : "STAKE_DEPOSIT" === t.transactionType ? a("activity.filter.type.Staking_desc") : "REWARDS" === t.transactionType ? a("activity.filter.type.Rewards_desc") : ""), [t.transactionType, a]);
                return {
                    isFullDate: x,
                    methodIcon: c,
                    onClickDescription: b,
                    onCloseContactDialog: () => m(!1),
                    onOpenContactDialog: h,
                    openContactDialog: u,
                    setMethodIcon: d,
                    showFullDescription: j,
                    stakingDesc: f
                }
            }
            var It = a(62383),
                Tt = a(95697),
                Nt = a(24387),
                Dt = a(55184),
                Lt = a(53e3);
            var wt = a(43163),
                Et = a(8404);

            function Ot({
                isOpen: t,
                onClose: i,
                activitiesContactInfo: a,
                addToExisting: s
            }) {
                const {
                    t: r
                } = (0, g.Bd)(), d = (0, n.GV)(jt.Pz), u = (0, n.GV)(jt.F5), p = (0, c.A)();
                return (0, R.jsx)(_.A, {
                    sx: {
                        ".MuiPaper-root": {
                            p: 0,
                            fontFamily: p.typography.fontFamily
                        }
                    },
                    open: t,
                    onClose: i,
                    children: (0, R.jsxs)(y.A, {
                        "data-test-id": "add-to-existing-contact-dialog",
                        children: [(0, R.jsx)(wt.A, {
                            sx: {
                                textAlign: "center",
                                color: "primary.main",
                                p: 0
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.dL.CAPTION_18_MEDIUM_CAP,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(r("contacts.add.to.existing.contact"))
                                }
                            })
                        }), (0, R.jsxs)(Et.A, {
                            sx: {
                                p: p.spacing(0, 1),
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "column"
                            },
                            children: [(0, R.jsx)(l.Nx, {
                                addToExisting: s,
                                activitiesContactInfo: a,
                                contactsStatus: u
                            }), !(null != d && d.length) && (0, R.jsx)(l.XV, {
                                navigateTo: `${Lt.GJ[Lt.pS.ASSET_ADDRESS].path}?ccy=${a.currency}&address=${a.address}`
                            })]
                        }), (0, R.jsx)(Tt.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                width: "100%",
                                m: p.spacing(0, "auto"),
                                p: p.spacing(1, 0, 3, 0)
                            },
                            children: (0, R.jsx)(h.A, {
                                "data-test-id": "cancel-button",
                                onClick: i,
                                variant: "contained",
                                color: "secondary",
                                sx: {
                                    minWidth: 153,
                                    height: 44,
                                    color: "primary.main"
                                },
                                children: (0, R.jsx)(o.A, {
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(r("button.cancel.label"))
                                    }
                                })
                            })
                        })]
                    })
                })
            }

            function kt({
                isOpen: t,
                onClose: i
            }) {
                const a = (0, c.A)(),
                    {
                        t: u
                    } = (0, g.Bd)(),
                    m = (0, n.GV)(r.Tx),
                    p = (0, d.A)(a.breakpoints.down("md")),
                    {
                        openExistContactDialog: y,
                        handleCloseExistContactDialog: j,
                        handleOpenExistContactDialog: b,
                        createNewContact: f,
                        addToExisting: v
                    } = function() {
                        const t = (0, n.jL)(),
                            [i, a] = (0, s.useState)(!1);
                        return {
                            openExistContactDialog: i,
                            handleOpenExistContactDialog: (0, s.useCallback)((() => a(!0)), []),
                            handleCloseExistContactDialog: (0, s.useCallback)((() => a(!1)), []),
                            createNewContact: (0, s.useCallback)((() => {
                                t((0, jt.YE)(!0))
                            }), [t]),
                            addToExisting: (0, s.useCallback)((i => {
                                t((0, jt.Gn)(i)), t((0, jt.op)(!0))
                            }), [t])
                        }
                    }();
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(_.A, {
                        sx: p ? a.mixins.mobileModalContact : {
                            ".MuiPaper-root": {
                                width: 250,
                                p: 0,
                                backgroundColor: "background.box"
                            }
                        },
                        TransitionComponent: p ? l.yG : l.eB,
                        open: t,
                        onClose: i,
                        children: (0, R.jsxs)(Tt.A, {
                            "data-test-id": "activities-add-to-contact",
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                width: {
                                    xs: "65%",
                                    md: "100%"
                                },
                                p: {
                                    xs: a.spacing(3, 0),
                                    md: 0
                                },
                                "& >:not(:first-of-type)": {
                                    margin: 0
                                }
                            },
                            children: [(0, R.jsxs)(h.A, {
                                "data-test-id": "create-new-contact",
                                component: It.k2,
                                variant: "contained",
                                onClick: f,
                                sx: p ? a.mixins.activitiesMobileModalContactButton : a.mixins.activitiesModalContactButton,
                                to: `${Lt.GJ[Lt.pS.ASSET_ADDRESS].path}?ccy=${m.currency}&address=${m.address}`,
                                children: [!p && (0, R.jsx)(St.A, {}), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(u("contacts.create.new.contact"))
                                    }
                                })]
                            }), !p && (0, R.jsx)(Nt.A, {
                                sx: {
                                    width: "100%"
                                }
                            }), p ? (0, R.jsx)(h.A, {
                                component: It.k2,
                                variant: "contained",
                                sx: a.mixins.activitiesMobileModalContactButton,
                                to: `${Lt.GJ[Lt.pS.ASSET_ADDRESS].path}?ccy=${m.currency}&address=${m.address}`,
                                children: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(u("contacts.add.to.existing.contact"))
                                    }
                                })
                            }) : (0, R.jsxs)(h.A, {
                                "data-test-id": "add-to-existing-contact",
                                onClick: b,
                                variant: "contained",
                                sx: a.mixins.activitiesModalContactButton,
                                children: [(0, R.jsx)(Dt.A, {}), (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(u("contacts.add.to.existing.contact"))
                                    }
                                })]
                            })]
                        })
                    }), (0, R.jsx)(Ot, {
                        isOpen: y,
                        onClose: j,
                        activitiesContactInfo: m,
                        addToExisting: v
                    })]
                })
            }

            function Ht({
                columnsConfig: t,
                activitiesConfig: i,
                row: a
            }) {
                var s, r, l, u, m;
                const p = (0, c.A)(),
                    b = (0, d.A)(p.breakpoints.down("md")),
                    {
                        t: f
                    } = (0, g.Bd)(),
                    v = (0, n.GV)(z.p6),
                    {
                        isFullDate: A,
                        methodIcon: C,
                        onClickDescription: S,
                        onCloseContactDialog: _,
                        onOpenContactDialog: M,
                        openContactDialog: I,
                        setMethodIcon: T,
                        showFullDescription: N
                    } = Mt({
                        row: a
                    });
                return (0, R.jsxs)(y.A, {
                    "data-test-id": "transaction-list-row",
                    sx: {
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr 7fr 9fr",
                            md: v ? "110px 70px 85px 1fr 1.5fr 100px 1fr 30px 80px 100px 1fr" : "170px 120px 85px 100px 1fr 30px 80px 150px",
                            lg: v ? "110px 100px 85px 60px 140px 100px 120px 150px 60px 100px 90px" : "170px 120px 85px 100px 130px 1fr 30px 80px 150px"
                        },
                        gridTemplateRows: "auto",
                        gap: "0 0",
                        gridTemplateAreas: {
                            xs: '"methodIcon method amount"\n                  "methodIcon initiated status"\n                  "methodIcon description statusIcon"',
                            md: v ? '"method amount currency accountGroup groupOwner fee description statusIcon status initiated initiatedBy"' : '"method amount currency fee description statusIcon status initiated"',
                            lg: v ? '"method amount currency accountGroup groupOwner fee coinTransactionId description statusIcon status initiated initiatedBy"' : '"method amount currency fee coinTransactionId description statusIcon status initiated"'
                        },
                        py: .5,
                        px: {
                            md: 0,
                            xs: 1
                        },
                        minHeight: 50,
                        textTransform: "capitalize"
                    },
                    children: [(0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "methodIcon",
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            alignItems: {
                                xs: "flex-start",
                                md: "center"
                            },
                            mr: .5,
                            px: 0
                        }),
                        children: (0, R.jsx)(j.A, {
                            component: "img",
                            sx: {
                                width: 20,
                                maxHeight: 20,
                                m: {
                                    xs: .5,
                                    md: p.spacing(0, 1, 0, 0)
                                }
                            },
                            src: C,
                            onError: () => {
                                T("/images/activity/COIN.svg")
                            }
                        })
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "method",
                            fontSize: {
                                xs: 17,
                                md: 14
                            },
                            fontWeight: {
                                xs: 700,
                                md: 400
                            },
                            minWidth: 110
                        }),
                        "data-test-id": "transaction-list-row-method",
                        children: [(0, R.jsx)(y.A, {
                            sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                },
                                mr: .5,
                                px: 0
                            }),
                            children: (0, R.jsx)(Ct.A, {
                                title: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(f(a.typeDescription))
                                    }
                                }),
                                children: (0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 20,
                                        maxHeight: 20,
                                        mr: 1
                                    },
                                    image: C,
                                    onError: () => {
                                        T("/images/activity/COIN.svg")
                                    }
                                })
                            })
                        }), (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(f(a.typeDescription))
                            }
                        })]
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "amount",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-amount",
                        children: [(0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.amount)
                                }
                            }),
                            children: (0, R.jsx)(y.A, {
                                sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                    color: a.amountNeg ? "common.red" : "common.green",
                                    maxWidth: {
                                        xs: 75,
                                        sm: 1
                                    },
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }),
                                children: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a.amount)
                                    }
                                })
                            })
                        }), (0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(f(a.currencyI18n).toUpperCase())
                                }
                            }),
                            children: (0, R.jsx)(y.A, {
                                sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                    display: {
                                        xs: "flex",
                                        md: "none"
                                    },
                                    ml: 1,
                                    color: "common.green",
                                    maxWidth: {
                                        xs: 75,
                                        sm: 1
                                    },
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }),
                                children: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(f(a.currencyI18n).toUpperCase())
                                    }
                                })
                            })
                        })]
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "currency",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-currency",
                        children: [(0, R.jsx)(y.A, {
                            sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                mr: .5,
                                px: 0
                            }),
                            children: (0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    mr: 1
                                },
                                image: a.currencyIcon
                            })
                        }), (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(f(a.currencyI18n).toUpperCase())
                            }
                        })]
                    }), t[it.GROUP].isDisplayed && (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "accountGroup",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-accountGroup",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(f(a.accountGroup))
                            }
                        })
                    }), t[it.GROUP_OWNER].isDisplayed && (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "groupOwner",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-groupOwner",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(a.accountGroupOwner)
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "fee",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-fee",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(a.fee)
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "description",
                            display: "block",
                            padding: {
                                xs: 0
                            }
                        }),
                        "data-test-id": "transaction-list-row-description",
                        children: a.descriptionTxnId ? (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsx)(o.A, {
                                sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                    display: {
                                        xs: "none",
                                        md: "flex"
                                    },
                                    height: "50%",
                                    px: {
                                        xs: 0,
                                        md: 1
                                    },
                                    cursor: "pointer",
                                    wordBreak: "break-all"
                                }),
                                onClick: N,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(null != (s = A ? a.coinAddress : a.description) ? s : "")
                                }
                            }), (0, R.jsx)(o.A, {
                                "data-test-id": "activities-wallet-address",
                                sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                    height: "50%",
                                    px: {
                                        xs: 0,
                                        md: 1
                                    },
                                    textTransform: "none",
                                    cursor: "pointer",
                                    wordBreak: "break-all"
                                }),
                                onClick: S,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(null != (r = A ? b ? a.descriptionTxnId : a.hiddenTxnId : a.descriptionTxnId) ? r : "")
                                }
                            })]
                        }) : (0, R.jsx)(o.A, {
                            sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                }
                            }),
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (l = a.description) ? l : "")
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "coinTransactionId",
                            display: {
                                xs: "none",
                                md: "none",
                                lg: "flex"
                            },
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-coinTransactionId",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                justifyContent: {
                                    xs: "flex-end",
                                    md: "flex-start"
                                },
                                cursor: "pointer",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (u = a.coinTransactionId) ? u : "-")
                            }
                        })
                    }), (null == i ? void 0 : i.hasContacts) && a.addContact && a.coinAddress && a.description && (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsx)(y.A, {
                            sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                gridArea: "statusIcon",
                                display: {
                                    xs: "none",
                                    md: "flex"
                                }
                            }),
                            "data-test-id": "transaction-list-row-statusIcon",
                            children: (0, R.jsx)(Ct.A, {
                                title: "Add to Contact",
                                placement: "top",
                                children: (0, R.jsx)(h.A, {
                                    startIcon: (0, R.jsx)(St.A, {}),
                                    onClick: M,
                                    sx: {
                                        color: "primary.main",
                                        minWidth: 0,
                                        p: 0,
                                        "& .MuiButton-startIcon": {
                                            margin: 0
                                        }
                                    }
                                })
                            })
                        }), (0, R.jsx)(y.A, {
                            sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                                gridArea: "statusIcon",
                                display: {
                                    xs: "flex",
                                    md: "none"
                                },
                                justifyContent: "flex-end"
                            }),
                            "data-test-id": "transaction-list-row-statusIcon",
                            children: (0, R.jsx)(h.A, {
                                startIcon: (0, R.jsx)(St.A, {}),
                                onClick: M,
                                sx: {
                                    color: "primary.main",
                                    minWidth: 0,
                                    p: 0,
                                    "& .MuiButton-startIcon": {
                                        margin: 0
                                    }
                                }
                            })
                        }), (0, R.jsx)(kt, {
                            isOpen: I,
                            onClose: _
                        })]
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "status",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-status",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(f(a.status))
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "initiated"
                        }),
                        "data-test-id": "transaction-list-row-initiated",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (m = a.processedDateTime) ? m : "-")
                            }
                        })
                    }), t[it.INITIATED_BY].isDisplayed && (0, R.jsx)(y.A, {
                        sx: Object.assign({}, p.mixins.activityTableCellStyle, {
                            gridArea: "initiatedBy",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-initiatedBy",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(a.proxyUser)
                            }
                        })
                    })]
                })
            }

            function Rt({
                columnsConfig: t,
                activitiesConfig: i,
                tableData: a
            }) {
                const r = (0, c.A)(),
                    {
                        t: l
                    } = (0, g.Bd)(),
                    d = (0, n.GV)(z.p6),
                    u = (0, s.useMemo)((() => Object.values(t).filter((t => t.isDisplayed))), [t]);
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(y.A, {
                        sx: r.mixins.ActivitiesTableHeaderRow,
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                width: 1,
                                minHeight: 40,
                                height: "fit-content",
                                display: "grid",
                                gridTemplateColumns: {
                                    md: d ? "110px 70px 85px 1fr 1.5fr 100px 1fr 30px 80px 100px 1fr" : "170px 120px 85px 100px 1fr 30px 80px 150px",
                                    lg: d ? "110px 100px 85px 60px 140px 100px 120px 150px 60px 100px 90px 1fr" : "170px 120px 85px 100px 130px 1fr 30px 80px 150px"
                                },
                                gap: "0 0"
                            },
                            children: u.map((({
                                title: t
                            }) => (0, R.jsx)(y.A, {
                                "data-test-id": `transaction-list-header-${t}`,
                                sx: {
                                    display: {
                                        xs: "flex",
                                        lg: "flex",
                                        md: "" + ("nav.label.transaction.hash" === t ? "none" : "flex")
                                    },
                                    alignItems: "center",
                                    p: 1
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.dL.CAPTION_14_MEDIUM_CAP,
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(l(t))
                                    }
                                })
                            }, t)))
                        })
                    }), (0, R.jsx)(y.A, {
                        children: (0, R.jsx)(y.A, {
                            sx: r.mixins.ActivitiesTableBody,
                            children: a.map((a => (0, R.jsx)(Ht, {
                                columnsConfig: t,
                                activitiesConfig: i,
                                row: a
                            }, a.id)))
                        })
                    })]
                })
            }

            function Bt({
                isFilterEnabled: t,
                tradeEnabled: i
            }) {
                const {
                    t: a
                } = (0, g.Bd)();
                let s = "images/activity/no-activities.svg",
                    n = a(i ? "activity.transactions.tip.text" : "activity.transactions.tip.text.no.trade");
                return t && (s = "images/activity/searchResult-empty.svg", n = a("activity.description.filter.no.result")), (0, R.jsxs)(y.A, {
                    sx: {
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                        height: 240,
                        justifyContent: "center"
                    },
                    children: [(0, R.jsx)(j.A, {
                        component: "img",
                        sx: {
                            width: 110,
                            maxHeight: 110
                        },
                        image: s
                    }), (0, R.jsx)(o.A, {
                        sx: {
                            marginTop: 2
                        },
                        dangerouslySetInnerHTML: {
                            __html: x.NN.sanitizeHtml(n)
                        }
                    })]
                })
            }

            function Ut({
                isLoading: t,
                currentPage: i,
                onChangeCurrentPage: a
            }) {
                const s = (0, c.A)(),
                    {
                        maxPages: l
                    } = (0, n.GV)(r.MX),
                    {
                        currencyStatic: o,
                        transactionList: d
                    } = (0, n.GV)(r.wD),
                    u = (0, n.GV)(jt.Pz),
                    m = (0, n.GV)(r.ZN),
                    x = (0, n.GV)(r.bu),
                    g = (0, n.GV)(z.p6),
                    {
                        isFilterEnabled: p,
                        tableData: h,
                        columnsConfig: j
                    } = At({
                        isUserWithMultipleSubaccounts: g,
                        filterValue: m,
                        contacts: u,
                        currencyStatic: o,
                        transactionList: d
                    });
                return (0, R.jsx)(y.A, {
                    "data-test-id": "transaction-list",
                    sx: {
                        mb: 1,
                        p: 1,
                        [s.breakpoints.down("md")]: {
                            minHeight: "calc(100vh - 192px)",
                            p: 0,
                            mb: 12
                        },
                        backgroundColor: "background.box"
                    },
                    component: pt.A,
                    children: t ? (0, R.jsx)(y.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height: 120
                        },
                        children: (0, R.jsx)(yt.A, {
                            color: "inherit"
                        })
                    }) : h.length ? (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsx)(Rt, {
                            tableData: h,
                            activitiesConfig: x,
                            columnsConfig: j
                        }), (0, R.jsx)(ht.A, {
                            "data-test-id": "transaction-list-pagination",
                            count: l,
                            page: i,
                            onChange: a,
                            sx: s.mixins.activitiesPagination
                        })]
                    }) : (0, R.jsx)(Bt, {
                        isFilterEnabled: p,
                        tradeEnabled: !(null == x || !x.tradeEnabled)
                    })
                })
            }
            const Ft = t => {
                switch (t) {
                    case P.$X.BTC:
                        return "/images/currencies/crypto/v3/BTC.svg";
                    case P.$X.ETH:
                        return "/images/currencies/crypto/v3/ETH.svg";
                    default:
                        return
                }
            };

            function zt({
                filterValue: t,
                contacts: i,
                currencyStatic: a,
                transactionList: n,
                useV3Design: l = !1,
                useV3Columns: o = !1
            }) {
                const {
                    t: c
                } = (0, g.Bd)(), d = (0, s.useMemo)((() => {
                    var t;
                    return null != (t = null == a ? void 0 : a.currencies) ? t : {}
                }), [null == a ? void 0 : a.currencies]), u = (0, s.useMemo)((() => ({
                    [at.TRANSFER_METHOD]: {
                        title: "heading.transaction.label",
                        isDisplayed: !o
                    },
                    [at.TRADE]: {
                        title: "v3.activity.table.trade.label",
                        isDisplayed: o
                    },
                    [at.AMOUNT]: {
                        title: "activity.table.amount.label",
                        isDisplayed: !0
                    },
                    [at.CCY]: {
                        title: "activity.table.ccy.label",
                        isDisplayed: !l
                    },
                    [at.ASSET]: {
                        title: "v3.activity.table.asset.label",
                        isDisplayed: l
                    },
                    [at.GROUP]: {
                        title: "account.group.label",
                        isDisplayed: !1
                    },
                    [at.EXECUTED_PRICE]: {
                        title: "v3.activity.table.executedPrice.label",
                        isDisplayed: o
                    },
                    [at.GROUP_OWNER]: {
                        title: "account.group.owner.label",
                        isDisplayed: !1
                    },
                    [at.PAYMENT]: {
                        title: "v3.activity.table.payment.label",
                        isDisplayed: o
                    },
                    [at.FEE]: {
                        title: "heading.fee.label",
                        isDisplayed: !0
                    },
                    [at.DESCRIPTION]: {
                        title: "nav.label.transaction.description",
                        isDisplayed: !o
                    },
                    [at.STATUS_ICON]: {
                        title: "",
                        isDisplayed: !1
                    },
                    [at.STATUS]: {
                        title: "activity.table.status.label",
                        isDisplayed: !0
                    },
                    [at.INITIATED]: {
                        title: "heading.initiated.label",
                        isDisplayed: l
                    },
                    [at.TIMESTAMP]: {
                        title: "v3.activity.table.timestamp.label",
                        isDisplayed: !l
                    }
                })), [l, o]), m = (0, s.useCallback)((t => {
                    var a, s;
                    let n, r, l, o, u, m, x = "";
                    switch (t.typeDescription) {
                        case P.Nx.MARGIN_RFQ:
                        case P.Nx.MARGIN_INTEREST:
                        case P.Nx.MARGIN_LOAN:
                        case P.Nx.MARGIN_LIQ:
                            x = c(t.typeDescription);
                            break;
                        case P.Nx.FILL:
                        case P.Nx.RFQ:
                        case P.Nx.RFS:
                        case P.Nx.OTC:
                        case P.Nx.ETRADE:
                            x = (0, D.Jg)(t, c);
                            break;
                        case P.Nx.COIN:
                            t.coinAddress && (({
                                addressName: l,
                                addressContactName: o
                            } = (0, D.Kx)(t.coinAddress, i)), u = !o, r = t.coinTransactionId ? `TXID: ${t.coinTransactionId.substring(0,15)}...` : "", n = t.coinTransactionId), x = (0, D.GE)(t, c, u, o, l, !0);
                            break;
                        case P.Nx.COUPON_EMAIL_SEND:
                            x = (0, D.lj)(t, c);
                            break;
                        case P.Nx.COUPON_INVOICE:
                            x = null != (a = null == (s = t.invoice) ? void 0 : s.comment) ? a : "";
                            break;
                        case P.Nx.APC_MASTERCARD:
                            x = (0, D.ZL)(t, c);
                            break;
                        case P.Nx.NONCUSTODIAL_DEPOSIT:
                            x = c("activity.description.non.custodial.deposit");
                            break;
                        case P.Nx.NONCUSTODIAL_WITHDRAWAL:
                            x = c("activity.description.non.custodial.withdrawal");
                            break;
                        default:
                            x = (0, D.Q2)(t, c)
                    }
                    switch (t.status) {
                        case "status.account.PROCESSED":
                            m = "positives.40";
                            break;
                        case "status.account.SUBMITTED":
                        case "status.account.PENDING":
                            m = "v3warning.40";
                            break;
                        case "status.account.SUSPENDED":
                        case "status.account.CANCELLED":
                        case "status.account.REVERSED":
                            m = "negatives.30";
                            break;
                        default:
                            m = "v3primary.10"
                    }
                    switch (t.status) {
                        case "SUCCESS":
                            t.status = c("activity.status.type.success");
                            break;
                        case "PENDING":
                            t.status = c("activity.status.type.pending");
                            break;
                        case "CONFIRMING":
                            t.status = c("activity.status.type.confirming");
                            break;
                        case "FAILED":
                            t.status = c("activity.status.type.failed")
                    }
                    return {
                        id: t.id,
                        accountGroup: t.accountGroup,
                        accountGroupOwner: t.accountGroupOwner,
                        addContact: u,
                        amount: A.DW.convertToFormattedNumber(Number(t.amount)),
                        settlementCcyAmount: t.settlementCcy ? `${t.amountNeg?"+":"-"}${t.settlementCcyAmount&&t.settlementCcyAmount.trim().length>0?A.DW.currencySymbolAndCode(d[t.settlementCcy]&&d[t.settlementCcy].symbol||"",t.settlementCcy,Math.abs(Number(t.settlementCcyAmount))):A.DW.currencySymbolAndCode(d[t.settlementCcy]&&d[t.settlementCcy].symbol||"",t.settlementCcy,Math.abs(Number(t.amount)*Number(t.price)))}` : void 0,
                        amountNeg: t.amountNeg,
                        ccy: t.ccy,
                        coinAddress: t.coinAddress,
                        currencyI18n: t.currencyI18n,
                        currencyIcon: t.currencyIcon,
                        currencyType: t.currencyType,
                        description: x,
                        descriptionTxnId: r,
                        fee: t.fee,
                        hiddenTxnId: n,
                        methodIconPath: t.methodIconPath,
                        price: t.settlementCcy ? A.DW.currencySymbol(d[t.settlementCcy] && d[t.settlementCcy].symbol || "", Number(t.price)) : void 0,
                        proxyUser: t.proxyUser,
                        settlementCcyI18n: t.settlementCcyI18n,
                        status: t.status,
                        typeDescription: t.typeDescription,
                        coinTransactionId: t.coinTransactionId,
                        transactionTypeTx: t.transactionTypeTx,
                        transactionType: t.transactionType,
                        processedTime: t.processedTime
                    }
                }), [c, i, d]), x = (0, s.useMemo)((() => {
                    var t;
                    return null != (t = null == n ? void 0 : n.filter((t => !o || t.settlementCcy)).map(((t, i) => {
                        var s, n, r, o, d;
                        const u = [P.Nx.MARGIN_RFQ, P.Nx.MARGIN_INTEREST, P.Nx.MARGIN_LOAN, P.Nx.MARGIN_LIQ].includes(t.typeDescription);
                        let m = !1;
                        "STAKE_DEPOSIT" === t.transactionType ? (m = !1, t.transactionTypeTx = c("activity.filter.type.Staking")) : "REWARDS" === t.transactionType ? (m = !1, t.transactionTypeTx = c("activity.filter.type.Rewards")) : "UNSTAKE_WITHDRAWAL" === t.transactionType && (m = !0, t.transactionTypeTx = c("activity.filter.type.Unstaking"));
                        const x = null == a || null == (s = a.currencies) ? void 0 : s[t.ccy],
                            g = null != x && x.assetIcon || (null == x ? void 0 : x.type) !== P.ay.FIAT ? null != (n = null == x ? void 0 : x.assetIcon) ? n : "/images/currencies/default.svg" : `/images/currencies/fiat/${t.ccy}.svg`,
                            p = null != (r = Ft(t.ccy)) ? r : g,
                            y = `/images/activity/${t.paymentMethod&&m?"WITHDRAWAL":l?(t=>{switch(t){case P.Nx.FILL:return"exchange-trade";case P.Nx.RFQ:case P.Nx.MARGIN_RFQ:case P.Nx.MARGIN_LIQ:case P.Nx.MARGIN_LOAN:case P.Nx.MARGIN_INTEREST:return"rfq-trade";case P.Nx.ETRADE:case P.Nx.RFS:return"rfs-trade";case P.Nx.COIN:case P.Nx.OTC:case P.Nx.ACCOUNT_MAINTENANCE:return"digital-asset-transfer";default:return"fiat-transfer"}})(t.typeDescription):null!=(o=null==(d=t.typeDescription)?void 0:d.split(".")[1])?o:""}.svg`,
                            h = t.settlementCcy && `ccy.label.${t.settlementCcy}`;
                        return Object.assign({}, t, {
                            id: `${t.ccy}_${t.amount}_${i}`,
                            amountNeg: m,
                            amount: `${m?"-":""}${t.amount}`,
                            currencyI18n: `ccy.label.${t.ccy}`,
                            currencyIcon: l ? p : g,
                            currencyType: null == x ? void 0 : x.type,
                            methodIconPath: u ? "" : y,
                            settlementCcyI18n: h
                        })
                    })).map(m)) ? t : []
                }), [a, n, m, l, o]);
                return {
                    isFilterEnabled: (0, s.useMemo)((() => !ft()(t, r.Bd.filter)), [t]),
                    tableData: x,
                    columnsConfig: u
                }
            }

            function Pt({
                row: t
            }) {
                var i;
                const a = (0, c.A)(),
                    {
                        t: s
                    } = (0, g.Bd)(),
                    {
                        stakingDesc: n
                    } = Mt({
                        row: t
                    });
                return (0, R.jsxs)(y.A, {
                    "data-test-id": "transaction-list-row",
                    sx: {
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr 7fr 9fr",
                            md: "180px 120px 120px 100px 1fr 80px 180px",
                            lg: "180px 120px 120px 100px 1fr 120px 240px"
                        },
                        gridTemplateRows: "auto",
                        gap: "0 0",
                        gridTemplateAreas: {
                            xs: '"methodIcon method amount"\n                  "methodIcon initiated status"\n                  "methodIcon description statusIcon"',
                            md: "'method amount currency fee description status initiated'",
                            lg: "'method amount currency fee description status initiated'"
                        },
                        py: .5,
                        px: {
                            md: 0,
                            xs: 1
                        },
                        minHeight: 50,
                        textTransform: "capitalize"
                    },
                    children: [(0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "method",
                            fontSize: {
                                xs: 17,
                                md: 14
                            },
                            fontWeight: {
                                xs: 700,
                                md: 400
                            },
                            minWidth: 110
                        }),
                        "data-test-id": "transaction-list-row-method",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                "word-break": "break-word"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.transactionTypeTx)
                            }
                        })
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "amount",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-amount",
                        children: [(0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.amount)
                                }
                            }),
                            children: (0, R.jsx)(y.A, {
                                sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                    color: t.amountNeg ? "common.red" : "common.green",
                                    maxWidth: {
                                        xs: 75,
                                        sm: 1
                                    },
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }),
                                children: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(t.amount)
                                    }
                                })
                            })
                        }), (0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s(t.currencyI18n).toUpperCase())
                                }
                            }),
                            children: (0, R.jsx)(y.A, {
                                sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                    display: {
                                        xs: "flex",
                                        md: "none"
                                    },
                                    ml: 1,
                                    color: "common.green",
                                    maxWidth: {
                                        xs: 75,
                                        sm: 1
                                    },
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }),
                                children: (0, R.jsx)(o.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s(t.currencyI18n).toUpperCase())
                                    }
                                })
                            })
                        })]
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "currency",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-currency",
                        children: [(0, R.jsx)(y.A, {
                            sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                mr: .5,
                                px: 0
                            }),
                            children: (0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    mr: 1
                                },
                                image: t.currencyIcon
                            })
                        }), (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: (null == (i = s(t.currencyI18n)) || null == (i = i.toUpperCase()) ? void 0 : i.length) > 5 ? "break-word !important" : "keep-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(s(t.currencyI18n).toUpperCase())
                            }
                        })]
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "fee",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-fee",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(parseFloat(t.fee) > 0 ? t.fee : "0")
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "description",
                            display: "block",
                            padding: {
                                xs: 0
                            }
                        }),
                        "data-test-id": "transaction-list-row-description",
                        children: (0, R.jsx)(o.A, {
                            sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                }
                            }),
                            dangerouslySetInnerHTML: {
                                __html: n
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "status",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-status",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.status)
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "initiated"
                        }),
                        "data-test-id": "transaction-list-row-initiated",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.processedTime)
                            }
                        })
                    })]
                })
            }

            function Gt({
                columnsConfig: t,
                activitiesConfig: i,
                tableData: a
            }) {
                const n = (0, c.A)(),
                    {
                        t: r
                    } = (0, g.Bd)(),
                    l = (0, s.useMemo)((() => Object.values(t).filter((t => t.isDisplayed))), [t]);
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(y.A, {
                        sx: n.mixins.ActivitiesTableHeaderRow,
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                width: 1,
                                minHeight: 40,
                                height: "fit-content",
                                display: "grid",
                                gridTemplateColumns: {
                                    md: "180px 120px 120px 100px 1fr 80px 180px",
                                    lg: "180px 120px 120px 100px 1fr 120px 240px"
                                },
                                gap: "0 0"
                            },
                            children: l.map((({
                                title: t
                            }) => (0, R.jsx)(y.A, {
                                "data-test-id": `transaction-list-header-${t}`,
                                sx: {
                                    display: {
                                        xs: "flex",
                                        lg: "flex",
                                        md: "" + ("nav.label.transaction.hash" === t ? "none" : "flex")
                                    },
                                    alignItems: "center",
                                    p: 1
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.dL.CAPTION_14_MEDIUM_CAP,
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(r(t))
                                    }
                                })
                            }, t)))
                        })
                    }), (0, R.jsx)(y.A, {
                        children: (0, R.jsx)(y.A, {
                            sx: n.mixins.ActivitiesTableBody,
                            children: a.map((a => (0, R.jsx)(Pt, {
                                columnsConfig: t,
                                activitiesConfig: i,
                                row: a
                            }, a.id)))
                        })
                    })]
                })
            }

            function Vt() {
                const [t, i] = (0, s.useState)(!1), [a, l] = (0, s.useState)(1), [o, d] = (0, s.useState)([]), [u, m] = (0, s.useState)(1), x = (0, c.A)(), {
                    currencyStatic: g
                } = (0, n.GV)(r.wD), p = (0, n.GV)(jt.Pz), h = (0, n.GV)(r.cC), j = (0, n.GV)(r.bu), b = (0, n.GV)(z.p6), f = (0, n.GV)(z.T0), {
                    isFilterEnabled: v,
                    tableData: A,
                    columnsConfig: C
                } = zt({
                    isUserWithMultipleSubaccounts: b,
                    filterValue: h,
                    contacts: p,
                    currencyStatic: g,
                    transactionList: o
                }), S = (0, s.useCallback)((t => {
                    var a;
                    i(!0), G.i.getStakingTransactionHistory({
                        page: t,
                        filter: Object.assign({}, h, {
                            types: h.type ? [h.type] : []
                        }),
                        accountGroupUuid: null != (a = null == f ? void 0 : f.uuid) ? a : ""
                    }).then((t => {
                        var i;
                        d((null == t ? void 0 : t.list) || []), m(Math.max(1, Math.ceil((null != (i = Number(null == t ? void 0 : t.total)) ? i : 0) / 20)))
                    })).finally((() => {
                        i(!1)
                    }))
                }), [h, null == f ? void 0 : f.uuid]);
                return (0, s.useEffect)((() => {
                    S(a)
                }), [a]), (0, s.useEffect)((() => {
                    1 !== a ? l(1) : S(1)
                }), [h]), (0, R.jsx)(y.A, {
                    "data-test-id": "transaction-list",
                    sx: {
                        mb: 1,
                        p: 1,
                        [x.breakpoints.down("md")]: {
                            minHeight: "calc(100vh - 192px)",
                            p: 0,
                            mb: 12
                        },
                        backgroundColor: "background.box"
                    },
                    component: pt.A,
                    children: A.length ? (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsxs)("div", {
                            style: {
                                position: "relative"
                            },
                            children: [(0, R.jsx)(Gt, {
                                tableData: A || [],
                                activitiesConfig: j,
                                columnsConfig: C
                            }), t && (0, R.jsx)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    position: "absolute",
                                    background: "rgba(196, 195, 195, 0.3)",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0
                                },
                                children: (0, R.jsx)(yt.A, {
                                    color: "inherit"
                                })
                            })]
                        }), (0, R.jsx)(ht.A, {
                            "data-test-id": "transaction-list-pagination",
                            count: u,
                            page: a,
                            onChange: (t, i) => l(i),
                            sx: x.mixins.activitiesPagination
                        })]
                    }) : (0, R.jsx)(Bt, {
                        isFilterEnabled: v,
                        tradeEnabled: !(null == j || !j.tradeEnabled)
                    })
                })
            }
            var Yt = a(22981),
                Wt = a.n(Yt);
            const $t = t => {
                switch (t) {
                    case P.$X.BTC:
                        return "/images/currencies/crypto/v3/BTC.svg";
                    case P.$X.ETH:
                        return "/images/currencies/crypto/v3/ETH.svg";
                    default:
                        return
                }
            };

            function Kt({
                filterValue: t,
                currencyStatic: i,
                transactionList: a,
                useV3Design: n = !1
            }) {
                const l = (0, s.useMemo)((() => ({
                        [st.TXTYPE]: {
                            title: "heading.transaction.label",
                            isDisplayed: !0
                        },
                        [st.AMOUNT]: {
                            title: "activity.table.amount.label",
                            isDisplayed: !0
                        },
                        [st.CCY]: {
                            title: "activity.table.ccy.label",
                            isDisplayed: !0
                        },
                        [st.FEE]: {
                            title: "heading.fee.label",
                            isDisplayed: !0
                        },
                        [st.DESCRIPTION]: {
                            title: "nav.label.transaction.description",
                            isDisplayed: !0
                        },
                        [st.STATUS]: {
                            title: "activity.table.status.label",
                            isDisplayed: !0
                        },
                        [st.TIMESTAMP]: {
                            title: "v3.activity.table.timestamp.label",
                            isDisplayed: !0
                        }
                    })), []),
                    o = (0, s.useMemo)((() => {
                        var t;
                        return null != (t = null == a ? void 0 : a.map(((t, a) => {
                            var s, r, l;
                            const o = null == i || null == (s = i.currencies) ? void 0 : s[t.ccy],
                                c = null != o && o.assetIcon || (null == o ? void 0 : o.type) !== P.ay.FIAT ? null != (r = null == o ? void 0 : o.assetIcon) ? r : "/images/currencies/default.svg" : `/images/currencies/fiat/${t.ccy}.svg`,
                                d = null != (l = $t(t.ccy)) ? l : c;
                            return Object.assign({}, t, {
                                description: rt[t.txType],
                                txType: nt[t.txType],
                                txStatus: lt[t.txStatus],
                                id: `${t.ccy}_${t.amount}_${a}`,
                                currencyI18n: `ccy.label.${t.ccy}`,
                                currencyIcon: n ? d : c,
                                currencyType: null == o ? void 0 : o.type,
                                createTime: Wt()(Number(t.createTime)).format("YYYY-MM-DD HH:mm:ss")
                            })
                        }))) ? t : []
                    }), [a, null == i ? void 0 : i.currencies, n]);
                return {
                    isFilterEnabled: (0, s.useMemo)((() => !ft()(t, r.Bd.filter)), [t]),
                    tableData: o,
                    columnsConfig: l
                }
            }

            function Xt({
                row: t
            }) {
                var i;
                const a = (0, c.A)(),
                    {
                        t: s
                    } = (0, g.Bd)();
                return (0, R.jsxs)(y.A, {
                    "data-test-id": "transaction-list-row",
                    sx: {
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr 7fr 9fr",
                            md: "180px 120px 120px 100px 1fr 120px 180px",
                            lg: "180px 120px 120px 100px 1fr 240px 240px"
                        },
                        gridTemplateRows: "auto",
                        gap: "0 0",
                        gridTemplateAreas: {
                            xs: '"methodIcon method amount"\n                  "methodIcon initiated status"\n                  "methodIcon description statusIcon"',
                            md: "'method amount currency fee description status initiated'",
                            lg: "'method amount currency fee description status initiated'"
                        },
                        py: .5,
                        px: {
                            md: 0,
                            xs: 1
                        },
                        minHeight: 50,
                        textTransform: "capitalize"
                    },
                    children: [(0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "method",
                            fontSize: {
                                xs: 17,
                                md: 14
                            },
                            fontWeight: {
                                xs: 700,
                                md: 400
                            },
                            minWidth: 110
                        }),
                        "data-test-id": "transaction-list-row-method",
                        children: (0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s(t.txUuid))
                                }
                            }),
                            children: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit",
                                    "word-break": "break-word"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s(t.txType))
                                }
                            })
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "amount",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-amount",
                        children: (0, R.jsx)(y.A, {
                            sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                color: t.amountNeg ? "common.red" : "common.green",
                                maxWidth: {
                                    xs: 75,
                                    sm: 1
                                },
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            }),
                            children: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.amount)
                                }
                            })
                        })
                    }), (0, R.jsxs)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "currency",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-currency",
                        children: [(0, R.jsx)(y.A, {
                            sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                mr: .5,
                                px: 0
                            }),
                            children: (0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    mr: 1
                                },
                                image: t.currencyIcon
                            })
                        }), (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit",
                                wordBreak: (null == (i = s(t.currencyI18n)) || null == (i = i.toUpperCase()) ? void 0 : i.length) > 5 ? "break-word !important" : "keep-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(s(t.currencyI18n).toUpperCase())
                            }
                        })]
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "fee",
                            display: {
                                xs: "none",
                                md: "flex"
                            }
                        }),
                        "data-test-id": "transaction-list-row-fee",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(parseFloat(t.fee) > 0 ? t.fee : "0")
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "description",
                            display: "block",
                            padding: {
                                xs: 0
                            }
                        }),
                        "data-test-id": "transaction-list-row-description",
                        children: (0, R.jsx)(o.A, {
                            sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                }
                            }),
                            dangerouslySetInnerHTML: {
                                __html: s(t.description, {
                                    accountID: t.mirrorexAccountUuid,
                                    accountNote: t.accountName
                                }) || "--"
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "status",
                            justifyContent: {
                                xs: "flex-end",
                                md: "flex-start"
                            }
                        }),
                        "data-test-id": "transaction-list-row-status",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(s(`MIRROREX_STATUS_${t.txStatus}`) || "")
                            }
                        })
                    }), (0, R.jsx)(y.A, {
                        sx: Object.assign({}, a.mixins.activityTableCellStyle, {
                            gridArea: "initiated"
                        }),
                        "data-test-id": "transaction-list-row-initiated",
                        children: (0, R.jsx)(o.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.createTime || "")
                            }
                        })
                    })]
                })
            }

            function Jt({
                columnsConfig: t,
                tableData: i
            }) {
                const a = (0, c.A)(),
                    {
                        t: n
                    } = (0, g.Bd)(),
                    r = (0, s.useMemo)((() => Object.values(t).filter((t => t.isDisplayed))), [t]);
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(y.A, {
                        sx: a.mixins.ActivitiesTableHeaderRow,
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                width: 1,
                                minHeight: 40,
                                height: "fit-content",
                                display: "grid",
                                gridTemplateColumns: {
                                    md: "180px 120px 120px 100px 1fr 120px 180px",
                                    lg: "180px 120px 120px 100px 1fr 240px 240px"
                                },
                                gap: "0 0"
                            },
                            children: r.map((({
                                title: t
                            }) => (0, R.jsx)(y.A, {
                                "data-test-id": `transaction-list-header-${t}`,
                                sx: {
                                    display: {
                                        xs: "flex",
                                        lg: "flex",
                                        md: "" + ("nav.label.transaction.hash" === t ? "none" : "flex")
                                    },
                                    alignItems: "center",
                                    p: 1
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.dL.CAPTION_14_MEDIUM_CAP,
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n(t))
                                    }
                                })
                            }, t)))
                        })
                    }), (0, R.jsx)(y.A, {
                        children: (0, R.jsx)(y.A, {
                            sx: a.mixins.ActivitiesTableBody,
                            children: i.map((t => (0, R.jsx)(Xt, {
                                row: t
                            }, t.id)))
                        })
                    })]
                })
            }

            function Qt() {
                const [t, i] = (0, s.useState)(!1), [a, l] = (0, s.useState)(1), [o, d] = (0, s.useState)([]), [u, m] = (0, s.useState)(1), x = (0, c.A)(), {
                    currencyStatic: g
                } = (0, n.GV)(r.wD), p = (0, n.GV)(jt.Pz), h = (0, n.GV)(r.Pz), j = (0, n.GV)(r.bu), b = (0, n.GV)(z.T0), {
                    isFilterEnabled: f,
                    tableData: v,
                    columnsConfig: A
                } = Kt({
                    filterValue: h,
                    contacts: p,
                    currencyStatic: g,
                    transactionList: o
                }), C = (0, s.useCallback)((t => {
                    var a;
                    i(!0), G.i.getMirrorExTransactionHistory({
                        page: t,
                        filter: Object.assign({}, h, {
                            types: h.type ? [h.type] : []
                        }),
                        accountGroupUuid: null != (a = null == b ? void 0 : b.uuid) ? a : ""
                    }).then((t => {
                        var i;
                        d((null == t ? void 0 : t.list) || []), m(Math.max(1, Math.ceil((null != (i = Number(null == t ? void 0 : t.total)) ? i : 0) / 20)))
                    })).finally((() => {
                        i(!1)
                    }))
                }), [h, null == b ? void 0 : b.uuid]);
                return (0, s.useEffect)((() => {
                    C(a)
                }), [a]), (0, s.useEffect)((() => {
                    1 !== a ? l(1) : C(1)
                }), [h, null == b ? void 0 : b.uuid]), (0, R.jsx)(y.A, {
                    "data-test-id": "transaction-list",
                    sx: {
                        mb: 1,
                        p: 1,
                        [x.breakpoints.down("md")]: {
                            minHeight: "calc(100vh - 192px)",
                            p: 0,
                            mb: 12
                        },
                        backgroundColor: "background.box"
                    },
                    component: pt.A,
                    children: v.length ? (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsxs)("div", {
                            style: {
                                position: "relative"
                            },
                            children: [(0, R.jsx)(Jt, {
                                tableData: v || [],
                                columnsConfig: A
                            }), t && (0, R.jsx)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    position: "absolute",
                                    background: "rgba(196, 195, 195, 0.3)",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0
                                },
                                children: (0, R.jsx)(yt.A, {
                                    color: "inherit"
                                })
                            })]
                        }), (0, R.jsx)(ht.A, {
                            "data-test-id": "transaction-list-pagination",
                            count: u,
                            page: a,
                            onChange: (t, i) => l(i),
                            sx: x.mixins.activitiesPagination
                        })]
                    }) : (0, R.jsx)(Bt, {
                        isFilterEnabled: f,
                        tradeEnabled: !(null == j || !j.tradeEnabled)
                    })
                })
            }
            var Zt = a(69927),
                qt = a(22122),
                te = a(97293),
                ee = a(82210),
                ie = a(74556),
                ae = a(4629);

            function se({
                row: t,
                columnsConfig: i,
                handleSelectRow: a
            }) {
                var s, n, r, l, u, p, b, f, v, C, S, _, M, I, T, N, D, L, w;
                const E = (0, c.A)(),
                    O = (0, d.A)(E.breakpoints.down("md")),
                    {
                        t: k
                    } = (0, g.Bd)(),
                    {
                        isFullDate: H,
                        onClickDescription: B,
                        showFullDescription: U
                    } = Mt({
                        row: t
                    });
                return (0, R.jsxs)(ee.A, {
                    "data-test-id": `activities-trade-table-row-${t.id}`,
                    sx: Object.assign({}, E.mixins.tableRowStyle, {
                        boxShadow: "0px -1px 0px 0px #E1E6E8 inset",
                        "& .MuiTableCell-root": {
                            border: "none"
                        }
                    }),
                    hover: !0,
                    onClick: null != (s = i[it.ACTION]) && s.isEnabled ? () => a(t) : void 0,
                    children: [(null == (n = i[it.TRADE]) ? void 0 : n.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-trade",
                        sx: {
                            width: "auto",
                            p: E.spacing(2, 1)
                        },
                        children: (0, R.jsx)(h.A, {
                            sx: {
                                padding: `${(0,A.ju)(4)} ${(0,A.ju)(16)}`,
                                backgroundColor: t.amountNeg ? "negatives.10" : "positives.10",
                                borderRadius: (0, A.ju)(100)
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    color: t.amountNeg ? "negatives.50" : "positives.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(k(t.amountNeg ? "v3.activity.table.trade.sell" : "v3.activity.table.trade.buy"))
                                }
                            })
                        })
                    }), (null == (r = i[it.TRANSFER_METHOD]) ? void 0 : r.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-transfer-method",
                        sx: {
                            width: "auto",
                            p: E.spacing(2, 1)
                        },
                        children: (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20
                                },
                                image: t.methodIconPath
                            }), (0, R.jsx)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    whiteSpace: "nowrap",
                                    [E.breakpoints.down("lg")]: {
                                        whiteSpace: "wrap"
                                    }
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.30"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(k(t.typeDescription))
                                    }
                                })
                            })]
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-amount",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.amount)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-asset",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 80
                        },
                        children: (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-start",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    objectFit: "contain"
                                },
                                image: t.currencyIcon
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(k(t.currencyI18n).toUpperCase())
                                }
                            })]
                        })
                    }), (null == (l = i[it.EXECUTED_PRICE]) ? void 0 : l.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-executed-price",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (u = t.price) ? u : "-")
                            }
                        })
                    }), (null == (p = i[it.GROUP]) ? void 0 : p.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.accountGroup)
                            }
                        })
                    }), (null == (b = i[it.PAYMENT]) ? void 0 : b.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-payment",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: t.amountNeg ? "positives.40" : "negatives.40"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (f = t.settlementCcyAmount) ? f : "-")
                            }
                        })
                    }), (null == (v = i[it.GROUP_OWNER]) ? void 0 : v.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group-owner",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.accountGroupOwner)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-fee",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.fee)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-coinTransactionId",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110,
                            maxWidth: 400
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30",
                                wordBreak: "break-word"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (C = t.coinTransactionId) ? C : "-")
                            }
                        })
                    }), (null == (S = i[it.DESCRIPTION]) ? void 0 : S.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group-owner",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: t.descriptionTxnId ? (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: Object.assign({}, E.mixins.activityTableCellStyle, {
                                    display: "flex",
                                    height: "50%",
                                    px: 1,
                                    color: "darks.30",
                                    cursor: "pointer",
                                    wordBreak: "break-all"
                                }),
                                onClick: U,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(null != (_ = H ? t.coinAddress : t.description) ? _ : "")
                                }
                            }), (0, R.jsx)(o.A, {
                                "data-test-id": "activities-wallet-address",
                                variant: m.UM.BODY_2,
                                sx: Object.assign({}, E.mixins.activityTableCellStyle, {
                                    height: "50%",
                                    px: 1,
                                    color: "darks.30",
                                    textTransform: "none",
                                    cursor: "pointer",
                                    wordBreak: "break-all"
                                }),
                                onClick: B,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(null != (M = H ? O ? t.descriptionTxnId : t.hiddenTxnId : t.descriptionTxnId) ? M : "")
                                }
                            })]
                        }) : (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                display: "flex",
                                color: "darks.30",
                                wordBreak: "break-all",
                                [E.breakpoints.down("lg")]: {
                                    whiteSpace: "wrap"
                                }
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (I = t.description) ? I : "")
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-status",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 82,
                            [E.breakpoints.down("lg")]: {
                                minWidth: "0"
                            }
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "inline-block",
                                padding: `${(0,A.ju)(4)} ${(0,A.ju)(8)}`,
                                color: t.statusColor,
                                border: "1px solid",
                                borderColor: t.statusColor,
                                borderRadius: (0, A.ju)(100)
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    fontSize: 10
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(k(t.status))
                                }
                            })
                        })
                    }), (null == (T = i[it.INITIATED]) ? void 0 : T.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-initiated",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (N = t.processedDateTime) && N.trim() ? t.processedDateTime : "-")
                            }
                        })
                    }), (null == (D = i[it.TIMESTAMP]) ? void 0 : D.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-timestamp",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                gap: {
                                    xl: (0, A.ju)(16),
                                    lg: (0, A.ju)(8)
                                }
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks: 30",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.date)
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks: 30",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.time)
                                }
                            })]
                        })
                    }), (null == (L = i[it.INITIATED_BY]) ? void 0 : L.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-initiated_by",
                        sx: {
                            p: E.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.proxyUser)
                            }
                        })
                    }), (null == (w = i[it.ACTION]) ? void 0 : w.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-action",
                        sx: {
                            p: E.spacing(2, 1)
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-end"
                            },
                            children: (0, R.jsx)(j.A, {
                                component: "img",
                                onClick: () => a(t),
                                sx: {
                                    width: (0, A.ju)(4),
                                    height: (0, A.ju)(16),
                                    cursor: "pointer"
                                },
                                image: "images/activity/action.svg"
                            })
                        })
                    })]
                })
            }

            function ne({
                row: t,
                columnsConfig: i
            }) {
                var a, s, n, r, l, d, u, p, b, f;
                const v = (0, c.A)(),
                    {
                        t: C
                    } = (0, g.Bd)(),
                    {
                        stakingDesc: S
                    } = Mt({
                        row: t
                    });
                return (0, R.jsxs)(ee.A, {
                    "data-test-id": `activities-trade-table-row-${t.id}`,
                    sx: Object.assign({}, v.mixins.tableRowStyle, {
                        boxShadow: "0px -1px 0px 0px #E1E6E8 inset",
                        "& .MuiTableCell-root": {
                            border: "none"
                        }
                    }),
                    hover: !0,
                    children: [(null == (a = i[at.TRADE]) ? void 0 : a.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-trade",
                        sx: {
                            width: "auto",
                            p: v.spacing(2, 1)
                        },
                        children: (0, R.jsx)(h.A, {
                            sx: {
                                padding: `${(0,A.ju)(4)} ${(0,A.ju)(16)}`,
                                backgroundColor: t.amountNeg ? "negatives.10" : "positives.10",
                                borderRadius: (0, A.ju)(100)
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    color: t.amountNeg ? "negatives.50" : "positives.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(C(t.amountNeg ? "v3.activity.table.trade.sell" : "v3.activity.table.trade.buy"))
                                }
                            })
                        })
                    }), (null == (s = i[at.TRANSFER_METHOD]) ? void 0 : s.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-transfer-method",
                        sx: {
                            width: "auto",
                            p: v.spacing(2, 1)
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, A.ju)(8)
                            },
                            children: (0, R.jsx)(y.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    whiteSpace: "nowrap",
                                    [v.breakpoints.down("lg")]: {
                                        whiteSpace: "wrap"
                                    }
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.30"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(t.transactionTypeTx)
                                    }
                                })
                            })
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-amount",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.amount)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-asset",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 80
                        },
                        children: (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-start",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    objectFit: "contain"
                                },
                                image: t.currencyIcon
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(C(t.currencyI18n).toUpperCase())
                                }
                            })]
                        })
                    }), (null == (n = i[at.EXECUTED_PRICE]) ? void 0 : n.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-executed-price",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (r = t.price) ? r : "-")
                            }
                        })
                    }), (null == (l = i[at.GROUP]) ? void 0 : l.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.accountGroup)
                            }
                        })
                    }), (null == (d = i[at.PAYMENT]) ? void 0 : d.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-payment",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: t.amountNeg ? "positives.40" : "negatives.40"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(null != (u = t.settlementCcyAmount) ? u : "-")
                            }
                        })
                    }), (null == (p = i[at.GROUP_OWNER]) ? void 0 : p.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group-owner",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.accountGroupOwner)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-fee",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.fee)
                            }
                        })
                    }), (null == (b = i[at.DESCRIPTION]) ? void 0 : b.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group-owner",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                display: "flex",
                                color: "darks.30",
                                wordBreak: "break-all",
                                [v.breakpoints.down("lg")]: {
                                    whiteSpace: "wrap"
                                }
                            },
                            dangerouslySetInnerHTML: {
                                __html: S
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-status",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 82,
                            [v.breakpoints.down("lg")]: {
                                minWidth: "0"
                            }
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "inline-block",
                                padding: `${(0,A.ju)(4)} ${(0,A.ju)(8)}`,
                                color: t.statusColor,
                                border: "1px solid",
                                borderColor: t.statusColor,
                                borderRadius: (0, A.ju)(100)
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    fontSize: 10
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(C(t.status))
                                }
                            })
                        })
                    }), (null == (f = i[at.INITIATED]) ? void 0 : f.isDisplayed) && (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-initiated",
                        sx: {
                            p: v.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.processedTime)
                            }
                        })
                    })]
                })
            }

            function re({
                row: t
            }) {
                const i = (0, c.A)(),
                    {
                        t: a
                    } = (0, g.Bd)();
                return (0, R.jsxs)(ee.A, {
                    "data-test-id": `activities-trade-table-row-${t.id}`,
                    sx: Object.assign({}, i.mixins.tableRowStyle, {
                        boxShadow: "0px -1px 0px 0px #E1E6E8 inset",
                        "& .MuiTableCell-root": {
                            border: "none"
                        }
                    }),
                    hover: !0,
                    children: [(0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-amount",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(Ct.A, {
                            title: (0, R.jsx)(o.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a(t.txUuid))
                                }
                            }),
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a(t.txType) || "")
                                }
                            })
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-amount",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.amount)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-asset",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 80
                        },
                        children: (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-start",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 20,
                                    maxHeight: 20,
                                    objectFit: "contain"
                                },
                                image: t.currencyIcon
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a(t.currencyI18n).toUpperCase())
                                }
                            })]
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-fee",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                color: "darks.30"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(t.fee)
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-account-group-owner",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2,
                            sx: {
                                display: "flex",
                                color: "darks.30",
                                wordBreak: "break-all",
                                [i.breakpoints.down("lg")]: {
                                    whiteSpace: "wrap"
                                }
                            },
                            dangerouslySetInnerHTML: {
                                __html: a(t.description, {
                                    accountID: t.mirrorexAccountUuid,
                                    accountNote: t.accountName
                                }) || "--"
                            }
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-status",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 82,
                            [i.breakpoints.down("lg")]: {
                                minWidth: "0"
                            }
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "inline-block",
                                padding: `${(0,A.ju)(4)} ${(0,A.ju)(8)}`,
                                color: t.statusColor,
                                border: "1px solid",
                                borderColor: t.statusColor,
                                borderRadius: (0, A.ju)(100)
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    fontSize: 10
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a(`MIRROREX_STATUS_${t.txStatus}`) || "")
                                }
                            })
                        })
                    }), (0, R.jsx)(ie.A, {
                        "data-test-id": "activities-trade-table-row-timestamp",
                        sx: {
                            p: i.spacing(2, 2),
                            minWidth: 110
                        },
                        children: (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                gap: {
                                    xl: (0, A.ju)(16),
                                    lg: (0, A.ju)(8)
                                }
                            },
                            children: (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks: 30",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.createTime || "")
                                }
                            })
                        })
                    })]
                })
            }

            function le({
                isOpened: t,
                onClose: i,
                row: a,
                isUserWithMultipleSubaccounts: s
            }) {
                const {
                    t: n
                } = (0, g.Bd)();
                return (0, R.jsxs)(_.A, {
                    "aria-labelledby": "activities-trade-details-dialog",
                    open: t,
                    onClose: i,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(456),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.10",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: [(0, R.jsx)(M.Mo, {
                        "data-test-id": "activities-trade-details-title",
                        styles: {
                            width: "auto",
                            display: "flex",
                            justifyContent: "space-between",
                            margin: 0,
                            padding: `${(0,A.ju)(20)} ${(0,A.ju)(40)}`,
                            backgroundColor: "lights.10",
                            boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                        },
                        title: n("v3.activity.transaction.details.title"),
                        variant: m.UM.HEADING_5_BOLD,
                        headerStyles: {
                            color: "darks.40"
                        },
                        children: (0, R.jsx)(j.A, {
                            component: "img",
                            onClick: i,
                            sx: {
                                width: (0, A.ju)(24),
                                height: (0, A.ju)(24),
                                cursor: "pointer"
                            },
                            image: "images/activity/close.svg"
                        })
                    }), (0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, A.ju)(16),
                            padding: (0, A.ju)(40)
                        },
                        children: [(0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.trade.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n(a.amountNeg ? "v3.activity.table.trade.sell" : "v3.activity.table.trade.buy"))
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.amount.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.amount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.asset.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    gap: (0, A.ju)(8)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 20,
                                        maxHeight: 20,
                                        objectFit: "contain"
                                    },
                                    image: a.currencyIcon
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n(a.currencyI18n).toUpperCase())
                                    }
                                })]
                            })]
                        }), a.price && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.executedPrice.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.price)
                                }
                            })]
                        }), a.settlementCcyAmount && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.payment.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: a.amountNeg ? "positives.30" : "negatives.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.settlementCcyAmount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.fee.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.fee)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.status.label"))
                                }
                            }), (0, R.jsx)(y.A, {
                                sx: {
                                    padding: `${(0,A.ju)(4)} ${(0,A.ju)(8)}`,
                                    color: a.statusColor,
                                    border: "1px solid",
                                    borderColor: a.statusColor,
                                    borderRadius: (0, A.ju)(100)
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_3_BOLD,
                                    sx: {
                                        fontSize: 10
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n(a.status))
                                    }
                                })
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n("v3.activity.details.timestamp.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50 "
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(`${a.date} ${a.time}`)
                                }
                            })]
                        }), s && (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n("v3.activity.details.accountGroup.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n(a.accountGroup))
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n("v3.activity.details.owner.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a.accountGroupOwner)
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(n("v3.activity.details.executedBy.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a.proxyUser)
                                    }
                                })]
                            })]
                        })]
                    })]
                })
            }

            function oe({
                isOpened: t,
                onClose: i,
                row: a,
                isUserWithMultipleSubaccounts: s
            }) {
                var l;
                const {
                    t: c
                } = (0, g.Bd)(), d = (0, n.GV)(r.wu), {
                    stakingDesc: u
                } = Mt({
                    row: a
                });
                return (0, R.jsxs)(_.A, {
                    "aria-labelledby": "activities-trade-details-dialog",
                    open: t,
                    onClose: i,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: (0, A.ju)(456),
                            padding: 0,
                            margin: 0,
                            border: "1px solid",
                            borderColor: "lights.10",
                            boxShadow: "0px 10px 15px -3px rgba(0, 0, 0, 0.10)"
                        }
                    },
                    children: [(0, R.jsx)(M.Mo, {
                        "data-test-id": "activities-trade-details-title",
                        styles: {
                            width: "auto",
                            display: "flex",
                            justifyContent: "space-between",
                            margin: 0,
                            padding: `${(0,A.ju)(20)} ${(0,A.ju)(40)}`,
                            backgroundColor: "lights.10",
                            boxShadow: "0px -2px 0px 0px #E1E6E8 inset"
                        },
                        title: c("v3.activity.transactionLegal.details.title"),
                        variant: m.UM.HEADING_5_BOLD,
                        headerStyles: {
                            color: "darks.40"
                        },
                        children: (0, R.jsx)(j.A, {
                            component: "img",
                            onClick: i,
                            sx: {
                                width: (0, A.ju)(24),
                                height: (0, A.ju)(24),
                                cursor: "pointer"
                            },
                            image: "images/activity/close.svg"
                        })
                    }), (0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, A.ju)(16),
                            padding: (0, A.ju)(40)
                        },
                        children: [(0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.transaction.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, A.ju)(8)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 20,
                                        maxHeight: 20
                                    },
                                    image: a.methodIconPath
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.30"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c(a.typeDescription))
                                    }
                                })]
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.amount.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.amount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.asset.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    gap: (0, A.ju)(8)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 20,
                                        maxHeight: 20,
                                        objectFit: "contain"
                                    },
                                    image: a.currencyIcon
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c(a.currencyI18n).toUpperCase())
                                    }
                                })]
                            })]
                        }), a.price && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.price.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.price)
                                }
                            })]
                        }), a.settlementCcyAmount && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.total.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.settlementCcyAmount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.fee.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a.fee + " " + c(a.currencyI18n).toUpperCase())
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.status.label"))
                                }
                            }), (0, R.jsx)(y.A, {
                                sx: {
                                    padding: `${(0,A.ju)(4)} ${(0,A.ju)(8)}`,
                                    color: a.statusColor,
                                    border: "1px solid",
                                    borderColor: a.statusColor,
                                    borderRadius: (0, A.ju)(100)
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_3_BOLD,
                                    sx: {
                                        fontSize: 10
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c(a.status))
                                    }
                                })
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("v3.activity.details.timestamp.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50 "
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(`${a.date} ${a.time}`)
                                }
                            })]
                        }), s && (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c("v3.activity.details.accountGroup.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c(a.accountGroup))
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c("v3.activity.details.owner.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a.accountGroupOwner)
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c("v3.activity.details.executedBy.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.BODY_2,
                                    sx: {
                                        color: "darks.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a.proxyUser)
                                    }
                                })]
                            })]
                        }), "general" === d ? (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("nav.label.transaction.hash") + ":")
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50 ",
                                    maxWidth: 180,
                                    wordBreak: "break-word"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(null != (l = a.coinTransactionId) ? l : "-")
                                }
                            })]
                        }) : null, (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(c("nav.label.transaction.description") + ":")
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.BODY_2,
                                sx: {
                                    color: "darks.50 ",
                                    maxWidth: 180,
                                    wordBreak: "break-all"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: u
                                }
                            })]
                        })]
                    })]
                })
            }

            function ce({
                columnsConfig: t,
                tableData: i,
                useV3Columns: a,
                isUserWithMultipleSubaccounts: l
            }) {
                const {
                    t: c
                } = (0, g.Bd)(), [d, u] = (0, s.useState)(), p = t => {
                    u(t)
                }, y = (0, n.GV)(r.wu), h = (0, s.useMemo)((() => Object.values(t).filter((t => t.isDisplayed))), [t]);
                return (0, R.jsxs)(qt.A, {
                    "data-test-id": "activites-trade-table",
                    "aria-label": "activites-trade-table",
                    sx: {
                        borderCollapse: "separate"
                    },
                    children: [(0, R.jsx)(te.A, {
                        "data-test-id": "activites-trade-table-head",
                        sx: {
                            cursor: "default",
                            backgroundColor: "lights.10",
                            boxShadow: "inset 0px -1px 0px #E1E6E8"
                        },
                        children: (0, R.jsx)(ee.A, {
                            children: h.map((({
                                title: t,
                                alignRight: i
                            }, a) => (0, R.jsx)(ie.A, {
                                "data-test-id": `activites-trade-table-header-${t}`,
                                sx: {
                                    width: "1px",
                                    textAlign: i ? "right" : "left",
                                    border: "none",
                                    borderRadius: "0px"
                                },
                                children: (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_1_BOLD,
                                    sx: {
                                        color: "lights.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(c(t))
                                    }
                                })
                            }, a)))
                        })
                    }), (0, R.jsx)(ae.A, {
                        "data-test-id": "activites-trade-table-body",
                        children: i.map((i => "staking" === y ? (0, R.jsx)(ne, {
                            row: i,
                            columnsConfig: t
                        }, i.id) : "mirrorEx" === y ? (0, R.jsx)(re, {
                            row: i,
                            columnsConfig: t
                        }, i.id) : (0, R.jsx)(se, {
                            row: i,
                            columnsConfig: t,
                            handleSelectRow: p
                        }, i.id)))
                    }), d && (a ? (0, R.jsx)(le, {
                        isOpened: !0,
                        onClose: () => u(null),
                        row: d,
                        isUserWithMultipleSubaccounts: l
                    }) : (0, R.jsx)(oe, {
                        isOpened: !0,
                        onClose: () => u(null),
                        row: d,
                        isUserWithMultipleSubaccounts: l
                    }))]
                })
            }

            function de() {
                const [t, i] = (0, s.useState)(!1), [a, o] = (0, s.useState)(1), [c, d] = (0, s.useState)([]), [u, m] = (0, s.useState)(1), {
                    currencyStatic: x
                } = (0, n.GV)(r.wD), g = (0, n.GV)(jt.Pz), p = (0, n.GV)(r.cC), h = (0, n.GV)(r.bu), j = (0, n.GV)(z.p6), b = (0, n.GV)(z.T0), f = !1, {
                    isFilterEnabled: v,
                    tableData: A,
                    columnsConfig: C
                } = zt({
                    isUserWithMultipleSubaccounts: j,
                    filterValue: p,
                    contacts: g,
                    currencyStatic: x,
                    transactionList: c,
                    useV3Design: !0,
                    useV3Columns: f
                }), S = (0, s.useCallback)((t => {
                    var a;
                    i(!0), G.i.getStakingTransactionHistory({
                        page: t,
                        filter: Object.assign({}, p, {
                            types: p.type ? [p.type] : []
                        }),
                        accountGroupUuid: null != (a = null == b ? void 0 : b.uuid) ? a : ""
                    }).then((t => {
                        var i;
                        d((null == t ? void 0 : t.list) || []), m(Math.max(1, Math.ceil((null != (i = Number(null == t ? void 0 : t.total)) ? i : 0) / 20)))
                    })).finally((() => {
                        i(!1)
                    }))
                }), [p, null == b ? void 0 : b.uuid]);
                return (0, s.useEffect)((() => {
                    S(a)
                }), [a]), (0, s.useEffect)((() => {
                    1 !== a ? o(1) : S(1)
                }), [p]), (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(Zt.A, {
                        component: pt.A,
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "none",
                            position: "relative"
                        },
                        children: [t && (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "absolute",
                                background: "rgba(196, 195, 195, 0.3)",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0
                            },
                            children: (0, R.jsx)(yt.A, {
                                color: "inherit"
                            })
                        }), A.length ? (0, R.jsx)(ce, {
                            tableData: A,
                            columnsConfig: C,
                            useV3Columns: f,
                            isUserWithMultipleSubaccounts: j
                        }) : (0, R.jsx)(Bt, {
                            isFilterEnabled: v,
                            tradeEnabled: !(null == h || !h.tradeEnabled)
                        })]
                    }), (0, R.jsx)(l.ku, {
                        count: u,
                        page: a,
                        onChange: (t, i) => o(i)
                    })]
                })
            }

            function ue() {
                const [t, i] = (0, s.useState)(!1), [a, o] = (0, s.useState)(1), [c, d] = (0, s.useState)([]), [u, m] = (0, s.useState)(1), {
                    currencyStatic: x
                } = (0, n.GV)(r.wD), g = (0, n.GV)(jt.Pz), p = (0, n.GV)(r.Pz), h = (0, n.GV)(r.bu), j = (0, n.GV)(z.p6), b = (0, n.GV)(z.T0), {
                    isFilterEnabled: f,
                    tableData: v,
                    columnsConfig: A
                } = Kt({
                    filterValue: p,
                    contacts: g,
                    currencyStatic: x,
                    transactionList: c,
                    useV3Design: !0
                }), C = (0, s.useCallback)((t => {
                    var a;
                    i(!0), G.i.getMirrorExTransactionHistory({
                        page: t,
                        filter: Object.assign({}, p, {
                            types: p.type ? [p.type] : []
                        }),
                        accountGroupUuid: null != (a = null == b ? void 0 : b.uuid) ? a : ""
                    }).then((t => {
                        var i;
                        d((null == t ? void 0 : t.list) || []), m(Math.max(1, Math.ceil((null != (i = Number(null == t ? void 0 : t.total)) ? i : 0) / 20)))
                    })).finally((() => {
                        i(!1)
                    }))
                }), [p, null == b ? void 0 : b.uuid]);
                return (0, s.useEffect)((() => {
                    C(a)
                }), [a]), (0, s.useEffect)((() => {
                    1 !== a ? o(1) : C(1)
                }), [p, null == b ? void 0 : b.uuid]), (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(Zt.A, {
                        component: pt.A,
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "none",
                            position: "relative"
                        },
                        children: [t && (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "absolute",
                                background: "rgba(196, 195, 195, 0.3)",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0
                            },
                            children: (0, R.jsx)(yt.A, {
                                color: "inherit"
                            })
                        }), v.length ? (0, R.jsx)(ce, {
                            tableData: v,
                            columnsConfig: A,
                            useV3Columns: !1,
                            isUserWithMultipleSubaccounts: j
                        }) : (0, R.jsx)(Bt, {
                            isFilterEnabled: f,
                            tradeEnabled: !(null == h || !h.tradeEnabled)
                        })]
                    }), (0, R.jsx)(l.ku, {
                        count: u,
                        page: a,
                        onChange: (t, i) => o(i)
                    })]
                })
            }
            var me = a(11030);
            const xe = 7e3,
                ge = 1;

            function pe(t, i) {
                var a;
                const l = (0, n.jL)(),
                    {
                        parsedConfig: o
                    } = (0, _t.Qp)(),
                    [c, d] = (0, s.useState)(ge),
                    [u, m] = (0, s.useState)(null),
                    x = (0, n.GV)(r.ZN),
                    g = (0, n.GV)(r.GF),
                    p = (0, s.useMemo)((() => g === A.BS.PENDING), [g]),
                    y = (0, s.useCallback)((async () => {
                        var t;
                        await Promise.all([l((0, r.v$)({
                            accountGroupUuid: null != (t = null == i ? void 0 : i.uuid) ? t : ""
                        })), l((0, jt.T)())])
                    }), [l, null == i ? void 0 : i.uuid]),
                    h = (0, s.useCallback)((i => {
                        var a, s, n, o, c, d, u;
                        const {
                            features: m
                        } = i;
                        l((0, r.Si)({
                            hasContacts: m.contacts,
                            reportsEnabled: null != (a = null == (s = m.reports) ? void 0 : s.enabled) && a,
                            showFilter: m.activity.filter.enabled,
                            simpleTradeEnabled: null == (n = m.simpleTrade) ? void 0 : n.enabled,
                            tradeEnabled: null == (o = m.trade) ? void 0 : o.enabled,
                            otcTradeEnabled: null == (c = m.otcTrade) ? void 0 : c.enabled,
                            rfsEnabled: null == (d = m.rfs) ? void 0 : d.enabled,
                            tradingAs: null != (u = null == t ? void 0 : t.isTradingAs) && u
                        }))
                    }), [l, t]),
                    {
                        loadingStatus: j,
                        themeConfig: b
                    } = (0, _t.bP)({
                        loadComponentConfig: h,
                        loadComponentInfo: y,
                        parsedConfig: o,
                        isReduxDataReady: (0, n.GV)(U.BX)
                    });
                (0, me.A)({
                    request: G.i.getTransactionHistory,
                    requestParams: {
                        page: c,
                        filter: x,
                        accountGroupUuid: null != (a = null == i ? void 0 : i.uuid) ? a : ""
                    },
                    interval: xe,
                    onCacheUpdate: t => {
                        var i;
                        l((0, r.f8)(null != (i = null == t ? void 0 : t.transactionList) ? i : null))
                    }
                }), (0, s.useEffect)((() => {
                    var t;
                    l((0, r.v$)({
                        filter: x,
                        page: c,
                        accountGroupUuid: null != (t = null == i ? void 0 : i.uuid) ? t : ""
                    }))
                }), [l, x, c, null == i ? void 0 : i.uuid]);
                const f = (0, s.useCallback)(((t, i) => d(i)), [d]);
                return {
                    isTableDataLoading: p,
                    loadingStatus: j,
                    currentPage: c,
                    resetPagination: () => d(ge),
                    onChangeCurrentPage: f,
                    themeConfig: b,
                    selectedRow: u,
                    handleSelectRow: t => {
                        m(t)
                    }
                }
            }

            function ye({
                row: t,
                handleSelectRow: i
            }) {
                const {
                    t: a
                } = (0, g.Bd)();
                return (0, R.jsxs)(y.A, {
                    "data-test-id": `activities-trade-list-row-${t.id}`,
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        gap: (0, A.ju)(4)
                    },
                    onClick: () => i(t),
                    children: [(0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        },
                        children: [(0, R.jsxs)(y.A, {
                            "data-test-id": "activities-trade-list-row-transfer-method",
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, A.ju)(4)
                            },
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: 13,
                                    maxHeight: 15
                                },
                                image: t.methodIconPath
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "v3primary.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(a(t.typeDescription))
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.10"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.amount)
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, A.ju)(2)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 12,
                                        maxHeight: 12,
                                        objectFit: "contain"
                                    },
                                    image: t.currencyIcon
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "v3primary.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(a(t.currencyI18n).toUpperCase())
                                    }
                                })]
                            })]
                        })]
                    }), (0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        },
                        children: [(0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                gap: (0, A.ju)(8)
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.10",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.date)
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.10",
                                    whiteSpace: "nowrap"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.time)
                                }
                            })]
                        }), (0, R.jsx)(o.A, {
                            variant: m.UM.LABEL_3_BOLD,
                            sx: {
                                color: t.statusColor,
                                fontSize: 10
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(a(t.status))
                            }
                        })]
                    })]
                })
            }

            function he({
                isLoading: t,
                currentPage: i,
                onChangeCurrentPage: a,
                handleSelectRow: s
            }) {
                const {
                    maxPages: o
                } = (0, n.GV)(r.MX), {
                    currencyStatic: c,
                    transactionList: d
                } = (0, n.GV)(r.wD), u = (0, n.GV)(jt.Pz), m = (0, n.GV)(r.ZN), x = (0, n.GV)(r.bu), g = (0, n.GV)(z.p6), {
                    isFilterEnabled: p,
                    tableData: h
                } = At({
                    isUserWithMultipleSubaccounts: g,
                    filterValue: m,
                    contacts: u,
                    currencyStatic: c,
                    transactionList: d,
                    useV3Design: !0,
                    useV3Columns: !1
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(y.A, {
                        sx: {
                            padding: `${(0,A.ju)(0)} ${(0,A.ju)(24)} ${(0,A.ju)(70)} ${(0,A.ju)(24)}`
                        },
                        children: t ? (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: 120
                            },
                            children: (0, R.jsx)(yt.A, {
                                color: "inherit"
                            })
                        }) : h.length ? (0, R.jsx)(y.A, {
                            "data-test-id": "activites-trade-list",
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                gap: (0, A.ju)(20)
                            },
                            children: h.map((t => (0, R.jsx)(ye, {
                                row: t,
                                handleSelectRow: s
                            }, t.id)))
                        }) : (0, R.jsx)(Bt, {
                            isFilterEnabled: p,
                            tradeEnabled: !(null == x || !x.tradeEnabled)
                        })
                    }), (0, R.jsx)(l.ku, {
                        count: o,
                        page: i,
                        onChange: a
                    })]
                })
            }

            function je({
                row: t,
                onBackClick: i
            }) {
                var a;
                const {
                    t: s
                } = (0, g.Bd)(), r = (0, n.GV)(z.p6);
                return (0, R.jsxs)(y.A, {
                    "aria-labelledby": "activities-trade-details",
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        padding: (0, A.ju)(24),
                        paddingBottom: 0,
                        gap: (0, A.ju)(24)
                    },
                    children: [(0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: (0, A.ju)(4),
                            cursor: "pointer"
                        },
                        children: [(0, R.jsx)(o.A, {
                            variant: m.UM.BODY_2_BOLD,
                            sx: {
                                color: "v3primary.50"
                            },
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(s("v3.activity.mobile.transaction.details.title"))
                            }
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: (0, A.ju)(4),
                                cursor: "pointer"
                            },
                            onClick: i,
                            children: [(0, R.jsx)(j.A, {
                                component: "img",
                                sx: {
                                    width: (0, A.ju)(13.75),
                                    height: (0, A.ju)(12.25)
                                },
                                image: "images/arrow-left.svg"
                            }), (0, R.jsx)(o.A, {
                                sx: {
                                    color: "informational.30"
                                },
                                variant: m.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.transaction.details.back.label"))
                                }
                            })]
                        })]
                    }), (0, R.jsxs)(y.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            gap: (0, A.ju)(16)
                        },
                        children: [(0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.transaction.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, A.ju)(4)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 13,
                                        maxHeight: 15
                                    },
                                    image: t.methodIconPath
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "v3primary.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s(t.typeDescription))
                                    }
                                })]
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.amount.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.amount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.asset.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, A.ju)(2)
                                },
                                children: [(0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: 12,
                                        maxHeight: 12,
                                        objectFit: "contain"
                                    },
                                    image: t.currencyIcon
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "v3primary.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s(t.currencyI18n).toUpperCase())
                                    }
                                })]
                            })]
                        }), t.price && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.price.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.price)
                                }
                            })]
                        }), t.settlementCcyAmount && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.total.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "v3primary.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.settlementCcyAmount)
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.fee.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.50"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(t.fee + " " + s(t.currencyI18n).toUpperCase())
                                }
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.status.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_3_BOLD,
                                sx: {
                                    color: t.statusColor,
                                    fontSize: 10
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s(t.status))
                                }
                            })]
                        }), (0, R.jsx)(y.A, {
                            sx: {
                                paddingY: (0, A.ju)(8)
                            },
                            children: (0, R.jsx)(Nt.A, {
                                sx: {
                                    color: "lights.20"
                                }
                            })
                        }), t.descriptionTxnId || t.hiddenTxnId && (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.txId.label"))
                                }
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: (0, A.ju)(4)
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2,
                                    sx: {
                                        color: "v3primary.50"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(t.descriptionTxnId ? t.descriptionTxnId : null != (a = t.hiddenTxnId) ? a : "")
                                    }
                                }), (0, R.jsx)(j.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, A.ju)(12),
                                        height: (0, A.ju)(12),
                                        cursor: "pointer"
                                    },
                                    image: "images/activity/copy.svg"
                                })]
                            })]
                        }), (0, R.jsxs)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            },
                            children: [(0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2_BOLD,
                                sx: {
                                    color: "darks.20"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(s("v3.activity.details.timestamp.label"))
                                }
                            }), (0, R.jsx)(o.A, {
                                variant: m.UM.LABEL_2,
                                sx: {
                                    color: "v3primary.50 "
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(`${t.date} ${t.time}`)
                                }
                            })]
                        }), r && (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s("v3.activity.details.accountGroup.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2,
                                    sx: {
                                        color: "v3primary.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s(t.accountGroup))
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s("v3.activity.details.owner.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2,
                                    sx: {
                                        color: "v3primary.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(t.accountGroupOwner)
                                    }
                                })]
                            }), (0, R.jsxs)(y.A, {
                                sx: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2_BOLD,
                                    sx: {
                                        color: "darks.20"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(s("v3.activity.details.executedBy.label"))
                                    }
                                }), (0, R.jsx)(o.A, {
                                    variant: m.UM.LABEL_2,
                                    sx: {
                                        color: "v3primary.50 "
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: x.NN.sanitizeHtml(t.proxyUser)
                                    }
                                })]
                            })]
                        })]
                    })]
                })
            }

            function be({
                isLoading: t,
                currentPage: i,
                onChangeCurrentPage: a
            }) {
                const {
                    maxPages: s
                } = (0, n.GV)(r.MX), {
                    currencyStatic: o,
                    transactionList: c
                } = (0, n.GV)(r.wD), d = (0, n.GV)(jt.Pz), u = (0, n.GV)(r.ZN), m = (0, n.GV)(r.bu), x = (0, n.GV)(z.p6), g = !1, {
                    isFilterEnabled: p,
                    tableData: h,
                    columnsConfig: j
                } = At({
                    isUserWithMultipleSubaccounts: x,
                    filterValue: u,
                    contacts: d,
                    currencyStatic: o,
                    transactionList: c,
                    useV3Design: !0,
                    useV3Columns: g
                });
                return (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(Zt.A, {
                        component: pt.A,
                        sx: {
                            border: "1px solid",
                            borderColor: "lights.20",
                            borderRadius: "0.571rem 0.571rem 0 0",
                            boxShadow: "none",
                            position: "relative"
                        },
                        children: [t && (0, R.jsx)(y.A, {
                            sx: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "absolute",
                                background: "rgba(196, 195, 195, 0.3)",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0
                            },
                            children: (0, R.jsx)(yt.A, {
                                color: "inherit"
                            })
                        }), h.length ? (0, R.jsx)(ce, {
                            tableData: h,
                            columnsConfig: j,
                            useV3Columns: g,
                            isUserWithMultipleSubaccounts: x
                        }) : (0, R.jsx)(Bt, {
                            isFilterEnabled: p,
                            tradeEnabled: !(null == m || !m.tradeEnabled)
                        })]
                    }), (0, R.jsx)(l.ku, {
                        count: s,
                        page: i,
                        onChange: a
                    })]
                })
            }

            function fe() {
                const [t, i] = (0, s.useState)(!1), [a, r] = (0, s.useState)(!1), [l, o] = (0, s.useState)("general"), c = (0, n.GV)(z.$u), d = (0, n.GV)(z.T0), u = (0, s.useCallback)((async () => {
                    try {
                        var t, i;
                        const a = await G.i.getMirrorexAccountStatus({
                            accountGroupUuid: null != (t = null == d ? void 0 : d.uuid) ? t : ""
                        });
                        r(null != (i = null == a ? void 0 : a.data) && i)
                    } catch (a) {
                        console.error("Failed to get MirrorEx account status:", a), r(!1)
                    }
                }), [null == d ? void 0 : d.uuid]);
                return (0, s.useEffect)((() => {
                    c && i(!0 === c.stakingEnabled)
                }), [c]), (0, s.useEffect)((() => {
                    u()
                }), [u]), {
                    isGray: t,
                    isMirrorExEnable: a,
                    tabType: l,
                    setTabType: o,
                    userInfo: c,
                    userCurrentSubaccount: d
                }
            }

            function ve({
                isActive: t,
                children: i
            }) {
                return (0, R.jsx)("div", {
                    style: {
                        height: t ? "auto" : 0,
                        overflow: "hidden"
                    },
                    children: i
                })
            }
            var Ae = a(78538),
                Ce = a(5567);

            function Se({
                tabType: t,
                isGray: i,
                isMirrorExEnable: a,
                onTabChange: s
            }) {
                const {
                    t: n
                } = (0, g.Bd)();
                return (0, R.jsx)(y.A, {
                    sx: {
                        borderBottom: 1,
                        borderColor: "divider"
                    },
                    children: (0, R.jsxs)(Ce.A, {
                        value: t,
                        onChange: s,
                        children: [(0, R.jsx)(Ae.A, {
                            label: n("nav.label.generala"),
                            value: "general"
                        }), i && (0, R.jsx)(Ae.A, {
                            label: n("nav.label.staking"),
                            value: "staking"
                        }), a && (0, R.jsx)(Ae.A, {
                            label: "MirrorEx",
                            value: "mirrorEx"
                        })]
                    })
                })
            }

            function _e({
                isMobileView: t,
                selectedRow: i,
                onBackClick: a,
                children: s,
                transactionDetailsComponent: n
            }) {
                return t && i ? (0, R.jsx)(n, {
                    row: i,
                    onBackClick: a
                }) : (0, R.jsx)(R.Fragment, {
                    children: s
                })
            }

            function Me({
                enableV3Design: t = !1
            }) {
                return (0, R.jsx)(l.UK, {
                    children: t ? (0, R.jsx)(Te, {}) : (0, R.jsx)(Ie, {})
                })
            }

            function Ie() {
                const {
                    message: t,
                    onCloseSnackbar: i,
                    onOpenSnackbar: a,
                    isSnackbarOpened: c
                } = (0, l.dh)(), {
                    t: d
                } = (0, g.Bd)(), p = (0, n.jL)(), {
                    isGray: y,
                    isMirrorExEnable: h,
                    tabType: j,
                    setTabType: b,
                    userInfo: f,
                    userCurrentSubaccount: v
                } = fe(), {
                    isTableDataLoading: A,
                    loadingStatus: C,
                    currentPage: S,
                    resetPagination: _,
                    onChangeCurrentPage: M,
                    themeConfig: I
                } = pe(f, v), T = (t, i) => {
                    p((0, r.Wh)(i)), b(i)
                };
                return (0, s.useEffect)((() => {
                    !y && h || T(0, "general")
                }), [y, h]), (0, R.jsx)(l.$t.Provider, {
                    value: {
                        onOpenSnackbar: a
                    },
                    children: (0, R.jsxs)(l.mf, {
                        loadingStatus: C,
                        maxWidth: "xl",
                        sx: Object.assign({}, I.mixins.responsiveWidth, {
                            "&.MuiContainer-root": {
                                px: .5,
                                [I.breakpoints.down("md")]: {
                                    p: 0
                                }
                            }
                        }),
                        theme: I,
                        children: [(0, R.jsx)(o.A, {
                            variant: m.dL.CAPTION_35_LIGHT_UP,
                            sx: {
                                color: "text.primary",
                                marginBottom: "16px"
                            },
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(d("nav.label.activity1").toUpperCase())
                            }
                        }), (0, R.jsxs)(u.Ay, {
                            value: j,
                            children: [(0, R.jsx)(Se, {
                                tabType: j,
                                isGray: y,
                                isMirrorExEnable: h,
                                onTabChange: T
                            }), (0, R.jsxs)(ve, {
                                isActive: "general" === j,
                                children: [(0, R.jsx)(Z, {
                                    resetPagination: _
                                }), (0, R.jsx)(Ut, {
                                    isLoading: A,
                                    currentPage: S,
                                    onChangeCurrentPage: M
                                })]
                            }), y && (0, R.jsxs)(ve, {
                                isActive: "staking" === j,
                                children: [(0, R.jsx)(et, {
                                    resetPagination: _
                                }), (0, R.jsx)(Vt, {})]
                            }), h && (0, R.jsxs)(ve, {
                                isActive: "mirrorEx" === j,
                                children: [(0, R.jsx)(dt, {
                                    resetPagination: _
                                }), (0, R.jsx)(Qt, {})]
                            })]
                        }), (0, R.jsx)(l.qb, {
                            isSnackbarOpened: c,
                            onCloseSnackbar: i,
                            message: t
                        })]
                    })
                })
            }

            function Te() {
                const t = (0, c.A)(),
                    {
                        message: i,
                        onCloseSnackbar: a,
                        onOpenSnackbar: p,
                        isSnackbarOpened: y
                    } = (0, l.dh)(),
                    {
                        t: h
                    } = (0, g.Bd)(),
                    j = (0, n.jL)(),
                    b = (0, d.A)(t.breakpoints.down("md")),
                    {
                        isGray: f,
                        isMirrorExEnable: v,
                        tabType: A,
                        setTabType: C,
                        userInfo: S,
                        userCurrentSubaccount: _
                    } = fe(),
                    {
                        isTableDataLoading: M,
                        loadingStatus: I,
                        currentPage: T,
                        resetPagination: N,
                        onChangeCurrentPage: D,
                        themeConfig: L,
                        selectedRow: w,
                        handleSelectRow: E
                    } = pe(S, _),
                    O = (t, i) => {
                        j((0, r.Wh)(i)), C(i)
                    };
                return (0, s.useEffect)((() => {
                    !f && v || O(0, "general")
                }), [f, v]), (0, R.jsx)(l.$t.Provider, {
                    value: {
                        onOpenSnackbar: p
                    },
                    children: (0, R.jsxs)(l.mf, {
                        loadingStatus: I,
                        maxWidth: "xl",
                        sx: Object.assign({}, L.mixins.responsiveWidth, {
                            "&.MuiContainer-root": {
                                [L.breakpoints.down("lg")]: {
                                    p: 0
                                }
                            }
                        }),
                        theme: L,
                        children: [(0, R.jsx)(o.A, {
                            "data-test-id": "activities-trade-title",
                            variant: b ? m.UM.BODY_2_BOLD : m.UM.HEADING_5_BOLD,
                            sx: {
                                color: b ? "v3primary.50" : "darks.40",
                                marginBottom: "16px",
                                marginTop: "32px"
                            },
                            component: "div",
                            dangerouslySetInnerHTML: {
                                __html: x.NN.sanitizeHtml(h("v3.activity.title"))
                            }
                        }), (0, R.jsxs)(u.Ay, {
                            value: A,
                            children: [(0, R.jsx)(Se, {
                                tabType: A,
                                isGray: f,
                                isMirrorExEnable: v,
                                onTabChange: O
                            }), (0, R.jsx)(ve, {
                                isActive: "general" === A,
                                children: (0, R.jsxs)(_e, {
                                    isMobileView: b,
                                    selectedRow: w,
                                    onBackClick: () => E(null),
                                    transactionDetailsComponent: je,
                                    children: [(0, R.jsx)($, {
                                        resetPagination: N
                                    }), b ? (0, R.jsx)(he, {
                                        isLoading: M,
                                        currentPage: T,
                                        onChangeCurrentPage: D,
                                        handleSelectRow: E
                                    }) : (0, R.jsx)(be, {
                                        isLoading: M,
                                        currentPage: T,
                                        onChangeCurrentPage: D
                                    })]
                                })
                            }), f && (0, R.jsx)(ve, {
                                isActive: "staking" === A,
                                children: (0, R.jsxs)(_e, {
                                    isMobileView: b,
                                    selectedRow: w,
                                    onBackClick: () => E(null),
                                    transactionDetailsComponent: je,
                                    children: [(0, R.jsx)(mt, {
                                        resetPagination: N
                                    }), (0, R.jsx)(de, {})]
                                })
                            }), v && (0, R.jsx)(ve, {
                                isActive: "mirrorEx" === A,
                                children: (0, R.jsxs)(_e, {
                                    isMobileView: b,
                                    selectedRow: w,
                                    onBackClick: () => E(null),
                                    transactionDetailsComponent: je,
                                    children: [(0, R.jsx)(gt, {
                                        resetPagination: N
                                    }), (0, R.jsx)(ue, {})]
                                })
                            })]
                        }), (0, R.jsx)(l.qb, {
                            isSnackbarOpened: y,
                            onCloseSnackbar: a,
                            message: i
                        })]
                    })
                })
            }
        },
        11030: (t, i, a) => {
            a.d(i, {
                N: () => r,
                A: () => c
            });
            var s = a(7552),
                n = a(53731);

            function r(t, i) {
                const [a, r] = (0, s.useState)(n.BS.IDLE);
                return (0, s.useEffect)((() => {
                    r(n.BS.PENDING), t().then((() => {
                        r(n.BS.FULFILLED)
                    })).catch((t => {
                        console.error(t), r(n.BS.REJECTED)
                    }))
                }), [t, i]), a
            }
            var l = a(70632),
                o = a.n(l);

            function c({
                request: t,
                requestParams: i,
                onCacheUpdate: a,
                interval: n,
                isNotificationPollingDisabled: r = !1
            }) {
                const [l, c] = (0, s.useState)(null);
                (0, s.useEffect)((() => {
                    const s = setInterval((async () => {
                        const s = await t(i);
                        l ? o()(l, s) || (c(s), a(s)) : c(s)
                    }), n);
                    return r && clearInterval(s), () => clearInterval(s)
                }), [t, i, a, n, l, r])
            }
        }
    }
]);
//# sourceMappingURL=activities.1744860052cf5aae.js.map