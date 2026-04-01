try {
    ! function() {
        var r = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new r.Error).stack;
        n && (r._sentryDebugIds = r._sentryDebugIds || {}, r._sentryDebugIds[n] = "7191585b-62f3-423b-8b5d-92e2ed878acf", r._sentryDebugIdIdentifier = "sentry-dbid-7191585b-62f3-423b-8b5d-92e2ed878acf")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [421], {
        75663: (r, n, o) => {
            o.r(n), o.d(n, {
                default: () => C
            });
            var t = o(48231),
                l = o(94617),
                a = o(83611),
                i = o(24387),
                s = o(93099),
                d = o(89003),
                c = o(88440),
                u = o(84478),
                f = o(76784),
                p = o(99024),
                x = o(77875),
                m = o(53731),
                g = o(95637),
                y = o(7552),
                b = o(72450);
            var h = o(22411),
                A = o(51681),
                v = o(69500);

            function C() {
                const r = (0, t.A)(),
                    {
                        t: n
                    } = (0, p.Bd)(),
                    [o, C] = (0, y.useState)(!1),
                    {
                        referralData: j,
                        referralResponseErrorStatusCode: _,
                        copyToClipboard: w,
                        onDownloadQrCode: k
                    } = function() {
                        const [r, n] = (0, y.useState)(null), [o, t] = (0, y.useState)(null);
                        (0, y.useEffect)((() => {
                            l()
                        }), []);
                        const l = () => {
                            const r = localStorage.getItem(m.$x) || "";
                            b._.generateReferralCode({
                                auth_token: r
                            }).then((r => {
                                null != r && r.data ? n(r) : console.error("Failed to retrieve referral data from API")
                            })).catch((r => {
                                console.error("Error fetching referral data:", r), t(r.status)
                            }))
                        };
                        return {
                            referralData: r,
                            referralResponseErrorStatusCode: o,
                            copyToClipboard: () => {
                                var n, o;
                                if (void 0 === (null == r || null == (n = r.data) ? void 0 : n.referral_url)) return;
                                const t = document.createElement("textarea");
                                t.value = null == r || null == (o = r.data) ? void 0 : o.referral_url, t.style.position = "fixed", t.style.left = "-100%", t.style.top = "-100%", document.body.appendChild(t), t.focus(), t.select();
                                try {
                                    document.execCommand("copy")
                                } catch (l) {
                                    console.error("Unable to copy to clipboard", l)
                                }
                                document.body.removeChild(t)
                            },
                            onDownloadQrCode: () => {
                                var n;
                                if (void 0 === (null == r || null == (n = r.data) ? void 0 : n.referral_qr_code)) return;
                                const o = r.data.referral_qr_code,
                                    t = atob(o),
                                    l = new Uint8Array(t.length);
                                for (let r = 0; r < t.length; r++) l[r] = t.charCodeAt(r);
                                const a = new Blob([l], {
                                        type: "image/png"
                                    }),
                                    i = URL.createObjectURL(a),
                                    s = document.createElement("a");
                                s.href = i, s.style.display = "none", s.download = "referral_qr_code.png", document.body.appendChild(s), s.click(), document.body.removeChild(s), URL.revokeObjectURL(i)
                            }
                        }
                    }(),
                    L = (null == j ? void 0 : j.data.referral_url) || "",
                    S = null == j ? void 0 : j.data.referral_qr_code;
                return 401 === _ ? (0, v.jsxs)(l.A, {
                    maxWidth: "lg",
                    sx: Object.assign({
                        color: "common.pageText"
                    }, r.mixins.pageContainerWidthStyles, {
                        "& .MuiTableCell-root": {
                            border: "none"
                        }
                    }),
                    children: [(0, v.jsx)(a.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: (0, v.jsx)(h.y, {
                            title: n("referrals.page.title"),
                            description: n("referrals.page.description")
                        })
                    }), (0, v.jsx)(i.A, {
                        sx: {
                            my: 4
                        }
                    }), (0, v.jsx)(a.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: (0, v.jsx)(s.A, {
                            variant: g.UM.BODY_3,
                            sx: {
                                maxWidth: "100%",
                                color: "darks.20",
                                textAlign: "center"
                            },
                            children: n("referrals.page.not.eligible.text")
                        })
                    }), (0, v.jsx)(i.A, {
                        sx: {
                            my: 4
                        }
                    })]
                }) : L ? (0, v.jsxs)(l.A, {
                    maxWidth: "lg",
                    sx: Object.assign({
                        color: "common.pageText"
                    }, r.mixins.pageContainerWidthStyles, {
                        "& .MuiTableCell-root": {
                            border: "none"
                        }
                    }),
                    children: [(0, v.jsx)(a.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: (0, v.jsx)(h.y, {
                            title: n("referrals.page.title"),
                            description: n("referrals.page.description")
                        })
                    }), (0, v.jsx)(i.A, {
                        sx: {
                            my: 4
                        }
                    }), (0, v.jsx)(A.u, {
                        title: n("referrals.page.referral.link"),
                        description: n("referrals.page.referral.link.description"),
                        children: (0, v.jsxs)(a.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "row"
                            },
                            children: [(0, v.jsx)(s.A, {
                                variant: g.UM.LABEL_1,
                                sx: {
                                    color: "informational.30"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(L)
                                }
                            }), (0, v.jsx)(d.A, {
                                title: n("referrals.page.referral.copied"),
                                open: o,
                                onClose: () => {
                                    C(!1)
                                },
                                children: (0, v.jsx)(c.A, {
                                    component: "img",
                                    sx: {
                                        width: (0, m.ju)(16),
                                        cursor: "pointer",
                                        paddingLeft: (0, m.ju)(8)
                                    },
                                    image: "images/copy-to-clipboard.svg",
                                    onClick: () => {
                                        w(), C(!0)
                                    }
                                })
                            })]
                        })
                    }), (0, v.jsxs)(A.u, {
                        title: n("referrals.page.referral.link.qrcode"),
                        children: [(0, v.jsx)(c.A, {
                            component: "img",
                            src: `data:image/png;base64, ${S}`,
                            sx: {
                                width: 200,
                                height: 200
                            }
                        }), (0, v.jsx)(u.A, {
                            variant: "contained",
                            onClick: k,
                            sx: {
                                width: 200,
                                mb: (0, m.ju)(20),
                                height: 44,
                                " > p ": {
                                    fontWeight: 700
                                }
                            },
                            children: (0, v.jsx)(s.A, {
                                variant: g.UM.LABEL_1,
                                children: n("button.download.qrcode")
                            })
                        })]
                    }), (0, v.jsx)(A.u, {
                        title: n("referrals.page.referral.requirements"),
                        children: (0, v.jsx)(a.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column"
                            },
                            children: ["link/QR", "888", "individual", "online", "T&C"].map((r => "T&C" === r ? (0, v.jsxs)(s.A, {
                                variant: g.UM.LABEL_1,
                                children: [n(`referrals.page.referral.requirements.${r}`), (0, v.jsx)(f.A, {
                                    href: n("referrals.page.referral.requirements.T&C.url"),
                                    target: "_blank",
                                    rel: "noopener",
                                    children: n("referrals.page.referral.requirements.T&C.click")
                                }), "."]
                            }) : (0, v.jsx)(s.A, {
                                variant: g.UM.LABEL_1,
                                dangerouslySetInnerHTML: {
                                    __html: x.NN.sanitizeHtml(n(`referrals.page.referral.requirements.${r}`))
                                }
                            })))
                        })
                    }), (0, v.jsx)(i.A, {
                        sx: {
                            my: 4
                        }
                    })]
                }) : null
            }
        },
        72450: (r, n, o) => {
            o.d(n, {
                _: () => ReferralApi,
                z: () => u
            });
            var t = o(77875);
            const l = {
                generateReferralCode: "/referral/genCode"
            };
            class ReferralApi {
                static async generateReferralCode(r) {
                    return t.Qq.post(l.generateReferralCode, r)
                }
            }
            var a = o(15909),
                i = o(45281),
                s = o(9524),
                d = o(53731),
                c = o(50630);
            const u = () => {
                var r;
                const n = (0, c.GV)(a.$u),
                    {
                        parsedConfig: o
                    } = (0, s.Qp)();
                return (null == n ? void 0 : n.verificationState) !== d.YC.VERIFIED || "HKG" !== (null == n ? void 0 : n.country) || (null == o ? void 0 : o.site.enum) !== i.Ob._OSLLC_COM || (null == n ? void 0 : n.verifyAccountType) !== d.DS.PERSONAL || !(null != o && null != (r = o.features) && null != (r = r.referral) && null != (r = r.campaign) && r.enabled)
            }
        },
        76784: (r, n, o) => {
            o.d(n, {
                A: () => _
            });
            var t = o(90024),
                l = o(89209),
                a = o(7552),
                i = o(45080),
                s = o(70799),
                d = o(20605),
                c = o(18283),
                u = o(15622),
                f = o(51148),
                p = o(31049),
                x = o(21271),
                m = o(51584),
                g = o(93099),
                y = o(85693);

            function b(r) {
                return (0, y.Ay)("MuiLink", r)
            }
            const h = (0, o(33761).A)("MuiLink", ["root", "underlineNone", "underlineHover", "underlineAlways", "button", "focusVisible"]);
            var A = o(69500);
            const v = ["className", "color", "component", "onBlur", "onFocus", "TypographyClasses", "underline", "variant", "sx"],
                C = {
                    primary: "primary.main",
                    textPrimary: "text.primary",
                    secondary: "secondary.main",
                    textSecondary: "text.secondary",
                    error: "error.main"
                },
                j = (0, f.Ay)(g.A, {
                    name: "MuiLink",
                    slot: "Root",
                    overridesResolver: (r, n) => {
                        const {
                            ownerState: o
                        } = r;
                        return [n.root, n[`underline${(0,u.A)(o.underline)}`], "button" === o.component && n.button]
                    }
                })((({
                    theme: r,
                    ownerState: n
                }) => {
                    const o = (0, d.Y)(r, `palette.${(r=>C[r]||r)(n.color)}`) || n.color;
                    return (0, l.A)({}, "none" === n.underline && {
                        textDecoration: "none"
                    }, "hover" === n.underline && {
                        textDecoration: "none",
                        "&:hover": {
                            textDecoration: "underline"
                        }
                    }, "always" === n.underline && {
                        textDecoration: "underline",
                        textDecorationColor: "inherit" !== o ? (0, c.X4)(o, .4) : void 0,
                        "&:hover": {
                            textDecorationColor: "inherit"
                        }
                    }, "button" === n.component && {
                        position: "relative",
                        WebkitTapHighlightColor: "transparent",
                        backgroundColor: "transparent",
                        outline: 0,
                        border: 0,
                        margin: 0,
                        borderRadius: 0,
                        padding: 0,
                        cursor: "pointer",
                        userSelect: "none",
                        verticalAlign: "middle",
                        MozAppearance: "none",
                        WebkitAppearance: "none",
                        "&::-moz-focus-inner": {
                            borderStyle: "none"
                        },
                        [`&.${h.focusVisible}`]: {
                            outline: "auto"
                        }
                    })
                })),
                _ = a.forwardRef((function(r, n) {
                    const o = (0, p.A)({
                            props: r,
                            name: "MuiLink"
                        }),
                        {
                            className: d,
                            color: c = "primary",
                            component: f = "a",
                            onBlur: g,
                            onFocus: y,
                            TypographyClasses: h,
                            underline: _ = "always",
                            variant: w = "inherit",
                            sx: k
                        } = o,
                        L = (0, t.A)(o, v),
                        {
                            isFocusVisibleRef: S,
                            onBlur: D,
                            onFocus: R,
                            ref: T
                        } = (0, x.A)(),
                        [E, M] = a.useState(!1),
                        q = (0, m.A)(n, T),
                        B = (0, l.A)({}, o, {
                            color: c,
                            component: f,
                            focusVisible: E,
                            underline: _,
                            variant: w
                        }),
                        I = (r => {
                            const {
                                classes: n,
                                component: o,
                                focusVisible: t,
                                underline: l
                            } = r, a = {
                                root: ["root", `underline${(0,u.A)(l)}`, "button" === o && "button", t && "focusVisible"]
                            };
                            return (0, s.A)(a, b, n)
                        })(B);
                    return (0, A.jsx)(j, (0, l.A)({
                        color: c,
                        className: (0, i.A)(I.root, d),
                        classes: h,
                        component: f,
                        onBlur: r => {
                            D(r), !1 === S.current && M(!1), g && g(r)
                        },
                        onFocus: r => {
                            R(r), !0 === S.current && M(!0), y && y(r)
                        },
                        ref: q,
                        ownerState: B,
                        variant: w,
                        sx: [...Object.keys(C).includes(c) ? [] : [{
                            color: c
                        }], ...Array.isArray(k) ? k : [k]]
                    }, L))
                }))
        }
    }
]);
//# sourceMappingURL=referrals-page.f2c467a20bf37bef.js.map