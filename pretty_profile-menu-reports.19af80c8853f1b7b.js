try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "59567ff1-dee8-4870-81e5-53f74cb85078", t._sentryDebugIdIdentifier = "sentry-dbid-59567ff1-dee8-4870-81e5-53f74cb85078")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [788], {
        28991: (t, n, l) => {
            l.r(n), l.d(n, {
                default: () => I
            });
            var a = l(48231),
                o = l(94617),
                r = l(83611),
                i = l(93099),
                s = l(99024),
                d = l(77875),
                c = l(45215),
                y = l(10435),
                m = l(95637),
                u = l(29589),
                p = l(15909),
                h = l(45281),
                b = l(80824),
                f = l(13475),
                g = l(30611),
                x = l(7552),
                S = l(89598),
                T = l(53731);
            var A = l(69500);
            const L = (t, n) => ({
                textKey: n(t),
                value: "",
                disabled: !1
            });

            function j() {
                const {
                    t
                } = (0, s.Bd)(), {
                    isDatePeriodSelected: n,
                    onSubmit: l,
                    methods: o,
                    logs: j,
                    watchedYear: _
                } = function() {
                    const t = (0, c.GV)(y.mj),
                        n = (0, b.mN)({
                            defaultValues: {
                                month: "",
                                year: "",
                                ccy: S.$X.ALL
                            },
                            mode: "onChange"
                        }),
                        l = (0, c.jL)(),
                        a = (0, c.GV)(p.gx),
                        o = (0, x.useCallback)((async n => {
                            var l;
                            const o = await u.iR.checkStatement({
                                month: n.month,
                                year: n.year
                            });
                            var r, i;
                            null != o && null != (l = o.data) && l.check ? await u.iR.downloadStatement({
                                month: n.month,
                                year: n.year
                            }) : u.iR.getPdfMonthlyReport({
                                month: a.monthlyReportsLog.data[0][n.year][n.month],
                                token: t === h.Ob._DBS_COM ? null != (r = sessionStorage.getItem(T.$x)) ? r : "" : null != (i = localStorage.getItem(T.$x)) ? i : ""
                            })
                        }), [t, a]),
                        r = n.watch("year"),
                        i = (0, x.useMemo)((() => a.monthlyReportsLog.data[0]), [a]),
                        s = (0, x.useMemo)((() => ({
                            yearsLog: Object.keys(null != i ? i : {}),
                            monthsLog: Object.keys(i && i[r] ? i[r] : {})
                        })), [i, r]);
                    (0, x.useEffect)((() => {
                        l((0, p.gX)())
                    }), [l]);
                    const {
                        year: d,
                        month: m
                    } = n.watch();
                    return {
                        isDatePeriodSelected: (0, x.useMemo)((() => m && d), [m, d]),
                        reportLog: i,
                        methods: n,
                        onSubmit: o,
                        watchedYear: r,
                        logs: s
                    }
                }(), w = (0, a.A)(), C = (0, f.A)(w.breakpoints.down("md"));
                return (0, A.jsxs)(r.A, {
                    sx: {
                        display: "flex",
                        flexDirection: "column",
                        maxWidth: 800,
                        borderBottom: `1px solid ${w.palette.grey[300]}`,
                        padding: C ? 1 : "initial"
                    },
                    children: [(0, A.jsx)(i.A, {
                        sx: {
                            mb: 1.5
                        },
                        variant: m.dL.CAPTION_23_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("heading.monthlyStatement.label"))
                        }
                    }), (0, A.jsx)(i.A, {
                        variant: m.dL.BODY_14_MEDIUM,
                        sx: {
                            pt: .5,
                            pb: .5
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("reports.export.period"))
                        }
                    }), (0, A.jsx)(i.A, {
                        variant: m.dL.BODY_14_MEDIUM,
                        sx: {
                            pt: .5,
                            pb: .5,
                            mb: 1
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("reports.monthlyStatement.date"))
                        }
                    }), (0, A.jsx)(b.Op, Object.assign({}, o, {
                        children: (0, A.jsxs)(g.lV, {
                            bodyWrapperStyles: {
                                display: "flex",
                                flexDirection: "row",
                                pt: 0
                            },
                            onSubmit: l,
                            controls: (0, A.jsx)(g.LT, {
                                wrapperStyles: {
                                    flexGrow: 1,
                                    justifyContent: C ? "flex-start" : "flex-end",
                                    alignItems: "flex-end",
                                    pt: 0
                                },
                                primaryButtonTextKey: t("button.exportPdf.label"),
                                primaryButtonDisabled: !n
                            }),
                            formStyles: {
                                flexDirection: C ? "column" : "row"
                            },
                            children: [(0, A.jsx)(g.FX, {
                                id: "monthly-reports-month-list",
                                items: _ ? [L("select.datepicker.month.label", t)].concat(j.monthsLog.map((t => ({
                                    textKey: t,
                                    value: t,
                                    disabled: !1
                                })))) : [L("select.datepicker.month.label", t)],
                                name: "month",
                                selectStyle: {
                                    width: 185,
                                    "& div.MuiFormControl-root": {
                                        backgroundColor: "white"
                                    }
                                },
                                formControlStyles: {
                                    width: C ? "100%" : "fit-content",
                                    mr: 1
                                },
                                disabled: !!_ && !j.monthsLog.length
                            }), (0, A.jsx)(g.FX, {
                                id: "monthly-reports-year-list",
                                items: j.yearsLog.length ? [L("select.datepicker.year.label", t)].concat(j.yearsLog.map((t => ({
                                    textKey: t,
                                    value: t,
                                    disabled: !1
                                })))) : [L("select.datepicker.year.label", t)],
                                name: "year",
                                selectStyle: {
                                    width: C ? "100%" : 185
                                },
                                formControlStyles: {
                                    width: C ? "100%" : "fit-content"
                                },
                                disabled: !j.yearsLog.length
                            })]
                        })
                    }))]
                })
            }
            var _ = l(72281);
            const w = ([t, n]) => ({
                    textKey: t,
                    value: t,
                    disabled: !1
                }),
                C = ([t, n]) => n.type === S.ay.CRYPTO && n.engineSettings.displayEnabled,
                v = ([t, n]) => n.type === S.ay.FIAT && n.engineSettings.displayEnabled;

            function D({
                headerTKey: t,
                type: n,
                category: l,
                visibility: o
            }) {
                const y = (0, c.GV)(p.T0),
                    {
                        isDatePeriodSelected: h,
                        methods: L,
                        onSubmit: j,
                        selectList: D,
                        reportError: N
                    } = function({
                        type: t,
                        category: n,
                        userCurrentSubaccount: l
                    }) {
                        const a = (0, c.GV)(_.j$),
                            {
                                t: o
                            } = (0, s.Bd)(),
                            [r, i] = (0, x.useState)(null),
                            d = (0, b.mN)({
                                defaultValues: {
                                    from: null,
                                    to: null,
                                    ccy: ""
                                },
                                mode: "onChange"
                            }),
                            y = (0, x.useCallback)((a => {
                                var s;
                                a.ccy && u.iR.getUserReport({
                                    reportType: t,
                                    payload: {
                                        accountGroupUuid: null != (s = null == l ? void 0 : l.uuid) ? s : "",
                                        ccyEnum: a.ccy,
                                        startDate: (0, T.sH)(a.from),
                                        endDate: (0, T.sH)(a.to),
                                        typeCategory: n
                                    }
                                }).then((t => {
                                    !r || null != t && t.data.i18nMessage ? null != t && t.data.i18nMessage && i(o("report.noreports.label")) : i(null)
                                })).catch((() => {
                                    i(o("report.noreports.label"))
                                }))
                            }), [t, null == l ? void 0 : l.uuid, n, r, o]),
                            m = (0, x.useMemo)((() => {
                                if (null != a && a.currencies) {
                                    const n = Object.entries(null == a ? void 0 : a.currencies),
                                        l = o("ccy.label.cryptogroup");
                                    return t === u.Jc.TRANSACTIONS || t === u.Jc.FUND_TRANSFERS ? [{
                                        textKey: o("report.selectallccy.label"),
                                        value: "ALL",
                                        disabled: !1
                                    }, {
                                        textKey: o("ccy.label.fiatgroup"),
                                        value: "",
                                        disabled: !0
                                    }, ...n.filter(v).map(w), {
                                        textKey: l,
                                        value: "",
                                        disabled: !0
                                    }, ...n.filter(C).map(w)] : t === u.Jc.RFQ || t === u.Jc.TRADES || t === u.Jc.ETRADE ? [{
                                        textKey: o("report.selectallcrypto.label"),
                                        value: "ALL",
                                        disabled: !1
                                    }, {
                                        textKey: l,
                                        value: "",
                                        disabled: !0
                                    }, ...n.filter((([t, n]) => n.type === S.ay.CRYPTO)).map(w)] : []
                                }
                                return []
                            }), [t, a, o]);
                        (0, x.useEffect)((() => {
                            m.length && d.setValue("ccy", "ALL")
                        }), [m, d]);
                        const {
                            from: p,
                            to: h
                        } = d.watch();
                        return {
                            isDatePeriodSelected: (0, x.useMemo)((() => p && h), [p, h]),
                            methods: d,
                            onSubmit: y,
                            selectList: m,
                            reportError: r
                        }
                    }({
                        type: n,
                        category: l,
                        userCurrentSubaccount: y
                    }),
                    {
                        t: E
                    } = (0, s.Bd)(),
                    I = (0, a.A)(),
                    R = (0, f.A)(I.breakpoints.down("md"));
                return (0, A.jsxs)(r.A, {
                    sx: {
                        mt: 3,
                        "&:not(:last-child)": {
                            borderBottom: `1px solid ${I.palette.grey[300]}`
                        },
                        maxWidth: 800,
                        padding: R ? 1 : "initial",
                        visibility: o || "visible"
                    },
                    "data-test-id": `reports-container-${n}`,
                    children: [(0, A.jsx)(i.A, {
                        component: "div",
                        sx: {
                            mb: 1.5
                        },
                        variant: m.dL.CAPTION_23_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(E(t))
                        }
                    }), (0, A.jsx)(i.A, {
                        component: "div",
                        variant: m.dL.BODY_18_MEDIUM,
                        sx: {
                            pt: .5,
                            pb: .5
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(E("reports.export.period"))
                        }
                    }), (0, A.jsx)(b.Op, Object.assign({}, L, {
                        children: (0, A.jsxs)(g.lV, {
                            formStyles: {
                                display: "flex",
                                flexDirection: R ? "column" : "row"
                            },
                            onSubmit: j,
                            controls: (0, A.jsx)(g.LT, {
                                wrapperStyles: {
                                    flexGrow: 1,
                                    justifyContent: R ? "flex-start" : "flex-end",
                                    alignItems: "flex-end"
                                },
                                primaryButtonTextKey: E("button.export.label"),
                                primaryButtonDisabled: !h
                            }),
                            children: [(0, A.jsxs)(r.A, {
                                sx: Object.assign({
                                    display: "flex"
                                }, R ? {
                                    justifyContent: "space-between",
                                    width: "100%"
                                } : {
                                    justifyContent: "initial",
                                    width: "fit-content"
                                }),
                                children: [(0, A.jsx)(r.A, {
                                    children: (0, A.jsx)(g.eb, {
                                        inputStyle: {
                                            maxWidth: R ? "100%" : 200,
                                            mr: 1,
                                            width: R ? "100%" : "initial"
                                        },
                                        name: "from",
                                        label: E("reports.date.beg")
                                    })
                                }), (0, A.jsx)(r.A, {
                                    children: (0, A.jsx)(g.eb, {
                                        inputStyle: {
                                            maxWidth: R ? "100%" : 200,
                                            width: R ? "100%" : "initial"
                                        },
                                        name: "to",
                                        label: E("reports.date.end")
                                    })
                                })]
                            }), (0, A.jsx)(g.FX, {
                                selectStyle: {
                                    mt: 2,
                                    maxWidth: R ? "100%" : 408,
                                    width: R ? "100%" : "initial"
                                },
                                formControlStyles: {
                                    width: R ? "100%" : "initial"
                                },
                                id: `monthly-reports-${t}`,
                                items: D,
                                name: "ccy",
                                sxMenuStyles: {
                                    maxHeight: 400
                                },
                                hiddenItemStyles: {
                                    display: "block"
                                }
                            })]
                        })
                    })), N && (0, A.jsx)(i.A, {
                        sx: {
                            padding: 1,
                            width: 1,
                            color: "common.red",
                            textAlign: "center"
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(N)
                        }
                    })]
                })
            }
            var N = l(9524);
            const E = [{
                headerTKey: "heading.transactions.label",
                type: u.Jc.TRANSACTIONS,
                category: u.CU.TRANSACTION
            }, {
                headerTKey: "heading.trades.label",
                type: u.Jc.TRADES,
                category: u.CU.TRADE
            }, {
                headerTKey: "heading.fundTransfers.label",
                type: u.Jc.FUND_TRANSFERS,
                category: u.CU.FUND_TRANSFER
            }, {
                headerTKey: "heading.rfq.label",
                type: u.Jc.ETRADE,
                category: u.CU.ETRADE
            }];

            function I() {
                const t = (0, a.A)(),
                    {
                        t: n
                    } = (0, s.Bd)(),
                    {
                        monthlyReportEnabled: l
                    } = (0, c.GV)(p.As);
                ! function() {
                    const t = (0, c.jL)(),
                        {
                            parsedConfig: n
                        } = (0, N.Qp)(),
                        l = (0, x.useCallback)((n => {
                            var l, a;
                            t((0, p.ET)({
                                monthlyReportEnabled: null != (l = n.features.monthlyStatement.enabled && (null == (a = n.features.reports) ? void 0 : a.monthlyStatement.enabled)) && l
                            }))
                        }), [t]);
                    (0, N.bP)({
                        loadComponentConfig: l,
                        parsedConfig: n
                    })
                }();
                const u = (0, c.GV)(y.mj);
                return (0, A.jsx)(o.A, {
                    maxWidth: "lg",
                    sx: Object.assign({
                        color: "common.pageText"
                    }, t.mixins.pageContainerWidthStyles),
                    children: (0, A.jsxs)(r.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, A.jsx)(i.A, {
                            component: "div",
                            variant: m.dL.CAPTION_35_LIGHT_UP,
                            sx: {
                                margin: t.spacing(4, 0, 3)
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(n("nav.label.reports"))
                            }
                        }), l && (0, A.jsx)(j, {}), E.map((({
                            type: t,
                            headerTKey: n,
                            category: l
                        }) => (0, A.jsx)(D, {
                            headerTKey: n,
                            type: t,
                            category: l,
                            visibility: u === h.Ob._OSLLC_COM || u === h.Ob._OSLSG_COM ? "hidden" : "visible"
                        }, n)))]
                    })
                })
            }
        }
    }
]);
//# sourceMappingURL=profile-menu-reports.19af80c8853f1b7b.js.map