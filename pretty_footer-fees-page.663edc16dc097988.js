try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "bf2d4144-ab34-4ccf-a764-2fc775015ffe", n._sentryDebugIdIdentifier = "sentry-dbid-bf2d4144-ab34-4ccf-a764-2fc775015ffe")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [44], {
        17456: (n, t, i) => {
            i.r(t), i.d(t, {
                default: () => S
            });
            var r = i(48231),
                l = i(93099),
                s = i(84478),
                a = i(83611),
                o = i(88440),
                d = i(64827),
                c = i(55547),
                m = i(95637),
                f = i(77875),
                u = i(76338),
                x = i(7552),
                g = i(45215),
                y = i(15909),
                p = i(72281),
                b = i(99024),
                h = i(53159),
                _ = i(69500);

            function j({
                item: n,
                handleSelectCurrency: t,
                selectedCurrency: i
            }) {
                const {
                    t: s
                } = (0, b.Bd)(), d = (0, r.A)(), {
                    currencyName: c,
                    currencyImg: u
                } = n, g = (0, x.useMemo)((() => i.some((({
                    currencyName: n
                }) => n === c))), [i, c]), y = g ? "grey.500" : "background.currencyItem";
                return (0, _.jsxs)(a.A, {
                    onClick: () => t(n),
                    sx: Object.assign({}, d.mixins.footerFeesCurrencyListItem, {
                        backgroundColor: y
                    }),
                    children: [(0, _.jsx)(o.A, {
                        component: "img",
                        image: u,
                        sx: {
                            display: "inline",
                            width: 20,
                            maxHeight: 20,
                            mr: 1
                        }
                    }), (0, _.jsx)(l.A, {
                        variant: m.dL.H14,
                        dangerouslySetInnerHTML: {
                            __html: f.NN.sanitizeHtml(`${s(`fees.currency.${c}`)} (${c})`)
                        }
                    }), g && (0, _.jsx)(l.A, {
                        variant: m.dL.H14,
                        sx: {
                            ml: "auto",
                            pr: 1
                        },
                        children: "\u2713"
                    })]
                })
            }
            var C = i(3363);

            function T({
                row: n
            }) {
                const t = (0, r.A)();
                return (0, _.jsx)(a.A, {
                    sx: {
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
                        gridTemplateRows: "auto",
                        gap: "0 0",
                        py: .5,
                        px: 0,
                        minHeight: 40,
                        textTransform: "capitalize",
                        borderBottom: "1px solid",
                        borderColor: "grey.400"
                    },
                    children: Object.entries(n).map(((n, i) => (0, _.jsx)(a.A, {
                        sx: Object.assign({}, t.mixins.footerFeesTableCellStyle, {
                            display: "flex",
                            alignItems: "center",
                            height: 40
                        }),
                        "data-my": "row",
                        dangerouslySetInnerHTML: {
                            __html: f.NN.sanitizeHtml(n[1])
                        }
                    }, i + n[1])))
                })
            }
            const A = ["label.currency", "label.depositvia", "title.fee", "label.mindepo", "label.maxdepo"],
                H = ["label.currency", "label.withdrawvia", "title.fee", "label.minwithdraw", "label.maxwithdraw"];

            function N({
                allFees: n,
                selectedCurrency: t,
                depositTable: i
            }) {
                const {
                    t: s
                } = (0, b.Bd)(), o = (0, r.A)(), d = (0, g.GV)(y.$u), c = (0, g.GV)(g.DL), {
                    depositUnverifiedFiat: u,
                    depositCoin: x,
                    depositVerifiedFiat: p,
                    withdrawalUnverifiedFiat: h,
                    withdrawalUnverifiedCoin: j,
                    withdrawalVerifiedFiat: N,
                    withdrawalVerifiedCoin: I
                } = (0, C.O)({
                    allFees: n,
                    selectedCurrency: t,
                    userInfo: d
                });
                return (0, _.jsxs)(_.Fragment, {
                    children: [(0, _.jsx)(a.A, {
                        sx: Object.assign({}, o.mixins.ActivitiesTableHeaderRow, {
                            display: "block"
                        }),
                        children: (0, _.jsxs)(a.A, {
                            sx: {
                                width: "100%",
                                minHeight: 40,
                                display: "grid",
                                gridTemplateColumns: {
                                    md: "1fr 1fr 1fr 1fr 1fr",
                                    lg: "1fr 1fr 1fr 1fr 1fr"
                                },
                                gridAutoFlow: "column",
                                gap: "0 0"
                            },
                            children: [i && A.map((n => (0, _.jsx)(a.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    p: 1
                                },
                                children: (0, _.jsx)(l.A, {
                                    variant: m.dL.CAPTION_14_MEDIUM_CAP,
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(s(`fees.${n}`))
                                    }
                                })
                            }, n))), !i && H.map((n => (0, _.jsx)(a.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    p: 1
                                },
                                children: (0, _.jsx)(l.A, {
                                    variant: m.dL.CAPTION_14_MEDIUM_CAP,
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(s(`fees.${n}`))
                                    }
                                })
                            }, n)))]
                        })
                    }), i && (0, _.jsxs)(_.Fragment, {
                        children: [!(null != c && c.isFeesTableHideUnverified) && (0, _.jsx)(l.A, {
                            sx: Object.assign({}, o.mixins.footerFeesTableCellStyle, {
                                borderBottom: "1px solid",
                                borderColor: "grey.400",
                                pl: 8
                            }),
                            variant: m.dL.CAPTION_14_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(s("fees.label.unverified"))
                            }
                        }), !(null != c && c.isFeesTableHideUnverified) && u.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency + n.payment))), !(null != c && c.isFeesTableHideUnverified) && x.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency))), (0, _.jsx)(l.A, {
                            sx: Object.assign({}, o.mixins.footerFeesTableCellStyle, {
                                borderBottom: "1px solid",
                                borderColor: "grey.400",
                                pl: 8
                            }),
                            variant: m.dL.CAPTION_14_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(s("fees.label.verified"))
                            }
                        }), p.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency + n.payment))), x.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency)))]
                    }), !i && (0, _.jsxs)(_.Fragment, {
                        children: [!(null != c && c.isFeesTableHideUnverified) && (0, _.jsx)(l.A, {
                            sx: Object.assign({}, o.mixins.footerFeesTableCellStyle, {
                                borderBottom: "1px solid",
                                borderColor: "grey.400",
                                pl: 8
                            }),
                            variant: m.dL.CAPTION_14_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(s("fees.label.unverified"))
                            }
                        }), !(null != c && c.isFeesTableHideUnverified) && h.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency + n.payment))), !(null != c && c.isFeesTableHideUnverified) && j.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency))), (0, _.jsx)(l.A, {
                            sx: Object.assign({}, o.mixins.footerFeesTableCellStyle, {
                                borderBottom: "1px solid",
                                borderColor: "grey.400",
                                pl: 8
                            }),
                            variant: m.dL.CAPTION_14_MEDIUM_CAP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(s("fees.label.verified"))
                            }
                        }), N.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency + n.payment + n.min))), I.map((n => (0, _.jsx)(T, {
                            row: n
                        }, n.currency)))]
                    })]
                })
            }
            var I = i(67108);

            function S() {
                const {
                    t: n
                } = (0, b.Bd)(), t = (0, r.A)(), i = (0, x.useRef)(null), C = (0, g.GV)(p.j$), T = (0, g.GV)(y.f2), {
                    allFees: A,
                    coin: H,
                    fiat: S,
                    filteredCurrency: v,
                    handleResetSelectedCurrency: w,
                    handleSearchChange: L,
                    handleSelectAllCoin: F,
                    handleSelectAllCurrency: M,
                    handleSelectAllFiat: O,
                    handleSelectCurrency: z,
                    isLoading: P,
                    isOpened: U,
                    onCloseSelector: k,
                    onShowSelector: E,
                    searchField: B,
                    selectedCoin: D,
                    selectedFiat: G
                } = (0, h.P)({
                    currencyStatic: C,
                    defaultFiat: T
                });
                return (0, _.jsxs)(I.X, {
                    children: [(0, _.jsx)(l.A, {
                        component: "div",
                        sx: Object.assign({}, t.mixins.footerFeesSubTitle, {
                            marginBottom: 4
                        }),
                        variant: m.dL.CAPTION_39_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: f.NN.sanitizeHtml(n("fees.title.fees"))
                        }
                    }), (0, _.jsx)(l.A, {
                        component: "div",
                        sx: Object.assign({}, t.mixins.footerFeesSubTitle, {
                            marginBottom: 2
                        }),
                        variant: m.dL.CAPTION_20_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: f.NN.sanitizeHtml(n("fees.title.tradingfee"))
                        }
                    }), (0, _.jsx)(l.A, {
                        component: "div",
                        sx: t.mixins.footerFeesTradingFeeTable,
                        dangerouslySetInnerHTML: {
                            __html: f.NN.sanitizeHtml(n("fees.label.notes"))
                        }
                    }), P ? (0, _.jsx)(u.y$, {}) : (0, _.jsxs)(_.Fragment, {
                        children: [(0, _.jsx)(s.A, {
                            disableElevation: !0,
                            disabled: P,
                            onClick: E,
                            ref: i,
                            variant: "contained",
                            sx: Object.assign({}, t.mixins.footerFeesMultiSelect, {
                                display: "flex",
                                flexWrap: "wrap"
                            }),
                            children: 0 === G.concat(D).length ? (0, _.jsx)(l.A, {
                                sx: {
                                    textTransform: "none"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: f.NN.sanitizeHtml(n("fees.multiSelect.nothingSelected"))
                                }
                            }) : G.concat(D).map(((n, t, i) => (0, _.jsxs)(a.A, {
                                sx: {
                                    display: "flex",
                                    alignItems: "center",
                                    pr: 1
                                },
                                children: [(0, _.jsx)(o.A, {
                                    component: "img",
                                    sx: {
                                        display: "inline",
                                        width: 20,
                                        maxHeight: 20,
                                        mr: .5
                                    },
                                    image: n.currencyImg
                                }), (0, _.jsx)(l.A, {
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(n.currencyName + (i.length - 1 === t ? "" : ","))
                                    }
                                }, n.currencyName)]
                            }, n.currencyName)))
                        }), (0, _.jsxs)(d.Ay, {
                            sx: {
                                "& .MuiPaper-root": {
                                    minWidth: 275,
                                    maxHeight: 400,
                                    borderRadius: "0",
                                    padding: t.spacing(1, 1)
                                }
                            },
                            anchorEl: i.current,
                            open: U,
                            onClose: k,
                            anchorOrigin: {
                                vertical: "bottom",
                                horizontal: "left"
                            },
                            transformOrigin: {
                                vertical: "top",
                                horizontal: "left"
                            },
                            children: [(0, _.jsx)(s.A, {
                                sx: {
                                    padding: t.spacing(.5, .5),
                                    margin: t.spacing(1, 0)
                                },
                                onClick: M,
                                children: (0, _.jsx)(l.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(n("fees.multiSelect.selectAll"))
                                    }
                                })
                            }), (0, _.jsx)(s.A, {
                                sx: {
                                    padding: t.spacing(.5, .5),
                                    margin: t.spacing(1, 1)
                                },
                                onClick: w,
                                children: (0, _.jsx)(l.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(n("fees.multiSelect.reset"))
                                    }
                                })
                            }), (0, _.jsx)(c.A, {
                                sx: {
                                    display: "block",
                                    pb: 1,
                                    mb: 1.5,
                                    borderBottom: "1px solid",
                                    borderColor: "grey.400"
                                },
                                size: "small",
                                fullWidth: !0,
                                placeholder: n("fees.multiSelect.search"),
                                onChange: L
                            }), !!B.length && v.map((n => (0, _.jsx)(j, {
                                item: n,
                                selectedCurrency: [...G, ...D],
                                handleSelectCurrency: z
                            }, n.currencyName))), !B.length && S && (0, _.jsxs)(_.Fragment, {
                                children: [(0, _.jsx)(l.A, {
                                    sx: {
                                        "&:hover": {
                                            cursor: "pointer"
                                        }
                                    },
                                    component: "div",
                                    onClick: O,
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(n("fees.multiSelect.fiatLabel"))
                                    }
                                }), S.map((n => (0, _.jsx)(j, {
                                    item: n,
                                    selectedCurrency: [...G, ...D],
                                    handleSelectCurrency: z
                                }, n.currencyName)))]
                            }), !B.length && H && (0, _.jsxs)(_.Fragment, {
                                children: [(0, _.jsx)(l.A, {
                                    sx: {
                                        "&:hover": {
                                            cursor: "pointer"
                                        }
                                    },
                                    component: "div",
                                    onClick: F,
                                    dangerouslySetInnerHTML: {
                                        __html: f.NN.sanitizeHtml(n("fees.multiSelect.cryptoLabel"))
                                    }
                                }), H.map((n => (0, _.jsx)(j, {
                                    item: n,
                                    selectedCurrency: [...G, ...D],
                                    handleSelectCurrency: z
                                }, n.currencyName)))]
                            })]
                        }), (0, _.jsx)(l.A, {
                            component: "div",
                            sx: Object.assign({}, t.mixins.footerFeesSubTitle, {
                                mt: 2,
                                mb: 1
                            }),
                            variant: m.dL.CAPTION_20_LIGHT_UP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(n("fees.label.depositfee"))
                            }
                        }), (0, _.jsx)(N, {
                            allFees: A,
                            depositTable: !0,
                            selectedCurrency: {
                                selectedFiat: G,
                                selectedCoin: D
                            }
                        }), (0, _.jsx)(l.A, {
                            component: "div",
                            sx: Object.assign({}, t.mixins.footerFeesSubTitle, {
                                mt: 2,
                                mb: 1
                            }),
                            variant: m.dL.CAPTION_20_LIGHT_UP,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(n("fees.label.withdrawalfee"))
                            }
                        }), (0, _.jsx)(N, {
                            allFees: A,
                            depositTable: !1,
                            selectedCurrency: {
                                selectedFiat: G,
                                selectedCoin: D
                            }
                        }), (0, _.jsx)(l.A, {
                            sx: Object.assign({}, t.mixins.footerFeesSubTitle, {
                                mt: 5
                            }),
                            component: "div",
                            variant: m.dL.H14,
                            dangerouslySetInnerHTML: {
                                __html: f.NN.sanitizeHtml(n("fees.labels.bankfees"))
                            }
                        })]
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=footer-fees-page.663edc16dc097988.js.map