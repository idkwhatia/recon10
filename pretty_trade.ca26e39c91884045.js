try {
    ! function() {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "1fcc9865-d484-4fdc-913f-fd3099a798d8", n._sentryDebugIdIdentifier = "sentry-dbid-1fcc9865-d484-4fdc-913f-fd3099a798d8")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [907], {
        90883: (n, t, i) => {
            i.r(t), i.d(t, {
                default: () => f
            });
            var o = i(7552),
                I = i(76338),
                a = i(99024),
                M = i(77875),
                l = i(31966),
                d = i(53008),
                s = i(60480),
                c = i(42539),
                u = i(48231),
                g = i(13475),
                j = i(72190),
                r = i(9524);
            const D = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDIiIGhlaWdodD0iNDIiIHZpZXdCb3g9IjAgMCA0MiA0MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjEiIGN5PSIyMSIgcj0iMTUuNzUiIGZpbGw9IiNGRkFBMDAiIGZpbGwtb3BhY2l0eT0iMC4xMiIvPgo8Y2lyY2xlIGN4PSIyMSIgY3k9IjIxIiByPSIxMS41NSIgZmlsbD0iI0Y1QTMwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIxIDE1Ljk3MDlDMjEuNTIxOSAxNS45NzA5IDIxLjk0NSAxNi4zMjM1IDIxLjk0NSAxNi43NTg0VjIyLjA2NzNDMjEuOTQ1IDIyLjUwMjMgMjEuNTIxOSAyMi44NTQ4IDIxIDIyLjg1NDhDMjAuNDc4MSAyMi44NTQ4IDIwLjA1NSAyMi41MDIzIDIwLjA1NSAyMi4wNjczVjE2Ljc1ODRDMjAuMDU1IDE2LjMyMzUgMjAuNDc4MSAxNS45NzA5IDIxIDE1Ljk3MDlaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMjEuODYyNCAyNC40MzM2QzIxLjYyODUgMjQuMjMwNSAyMS4zNDU5IDI0LjEyOSAyMS4wMTQ1IDI0LjEyOUMyMC42NzM0IDI0LjEyOSAyMC4zODU5IDI0LjIzMDUgMjAuMTUyIDI0LjQzMzZDMTkuOTA4MyAyNC42MzY2IDE5Ljc4NjUgMjQuODc2MiAxOS43ODY1IDI1LjE1MjRDMTkuNzg2NSAyNS40MzY2IDE5LjkwODMgMjUuNjgwMyAyMC4xNTIgMjUuODgzM0MyMC4zOTU2IDI2LjA4NjQgMjAuNjgzMSAyNi4xODc5IDIxLjAxNDUgMjYuMTg3OUMyMS4zNDU5IDI2LjE4NzkgMjEuNjI4NSAyNi4wODY0IDIxLjg2MjQgMjUuODgzM0MyMi4wOTYzIDI1LjY4MDMgMjIuMjEzMyAyNS40MzY2IDIyLjIxMzMgMjUuMTUyNEMyMi4yMTMzIDI0Ljg3NjIgMjIuMDk2MyAyNC42MzY2IDIxLjg2MjQgMjQuNDMzNloiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=";
            var y = i(69500);
            const N = new d.E;

            function f() {
                return (0, y.jsx)(I.UK, {
                    children: (0, y.jsx)(s.Ht, {
                        client: N,
                        children: (0, y.jsx)(x, {})
                    })
                })
            }
            const S = "/tradeui/",
                A = `${S}?embedded=1&version=`;

            function x() {
                var n, t;
                const {
                    loadingStatus: i,
                    themeConfig: d,
                    MGUIVersion: s
                } = function() {
                    const {
                        parsedConfig: n
                    } = (0, r.Qp)(), [t, i] = (0, o.useState)("0"), I = (0, o.useCallback)((async () => {
                        await j.HK.getMGUIVersion().then((n => {
                            null != n && n.version && i(n.version)
                        }))
                    }), []), {
                        loadingStatus: a,
                        themeConfig: M
                    } = (0, r.bP)({
                        loadComponentConfig: () => {},
                        loadComponentInfo: I,
                        parsedConfig: n
                    });
                    return {
                        loadingStatus: a,
                        themeConfig: M,
                        MGUIVersion: t
                    }
                }(), [N, f] = (0, o.useState)(!1), x = (0, o.useRef)(!1), [w, h] = (0, o.useState)(!1), {
                    t: m,
                    i18n: {
                        language: b
                    }
                } = (0, a.Bd)(), p = (0, u.A)(), z = (0, g.A)(p.breakpoints.down("md")), {
                    data: L
                } = (0, c.I)({
                    queryKey: ["get-spot-status", b],
                    queryFn: async () => {
                        try {
                            const i = await M.jo.getSpotStatus({
                                language: b
                            });
                            if (null != i && i.data) {
                                var n, t;
                                const o = !(null == (n = null == i || null == (t = i.data) ? void 0 : t.isEnabled) || n);
                                o && !x.current && (h(!0), x.current = !0), o || (h(!1), x.current = !1)
                            }
                            return i
                        } catch (i) {
                            h(!1), x.current = !1
                        }
                    },
                    refetchInterval: 3e4,
                    refetchIntervalInBackground: !1,
                    refetchOnWindowFocus: !1
                });
                (0, o.useEffect)((() => {
                    const n = document.getElementById("MGUI");
                    if (n && n instanceof HTMLIFrameElement) {
                        var t;
                        (null == n || null == (t = n.contentWindow) || null == (t = t.location) ? void 0 : t.pathname) !== S && (window.location.href = "/portfolio")
                    }
                    f(!1)
                }), [N]);
                const T = null != (n = null == L || null == (t = L.data) ? void 0 : t.message) ? n : "";
                return (0, y.jsxs)(I.mf, {
                    maxWidth: !1,
                    loadingStatus: i,
                    sx: {
                        width: "100%",
                        height: "100%",
                        mb: 0,
                        "&.MuiContainer-root": {
                            width: "100vw",
                            p: 0,
                            m: 0,
                            height: "calc(100vh - 58px - 63px)"
                        }
                    },
                    theme: d,
                    children: [(0, y.jsx)("iframe", {
                        style: {
                            width: "100%",
                            height: "100%",
                            padding: 0,
                            margin: 0,
                            border: "none"
                        },
                        id: "MGUI",
                        title: "MGUI",
                        src: `${A}${s}`,
                        onLoad: () => {
                            f(!0)
                        }
                    }), (0, y.jsx)(l.lG, {
                        className: "spot-maintenance-dialog",
                        icon: z ? (0, y.jsx)("div", {
                            style: {
                                width: "100%",
                                textAlign: "center"
                            },
                            children: (0, y.jsx)("img", {
                                src: D,
                                alt: "icon"
                            })
                        }) : (0, y.jsx)("img", {
                            src: D,
                            alt: "icon"
                        }),
                        title: m("spot.dialog.maintenance_title"),
                        content: () => T,
                        open: w,
                        cancelTextNode: null,
                        confirmTextNode: m("spot.dialog.maintenance_confirm_btn"),
                        confirmNodeProps: z ? {
                            style: {
                                width: "100%"
                            }
                        } : {},
                        closeNode: (n, t) => z ? null : t,
                        onConfirm: () => {
                            h(!1)
                        },
                        onClose: () => {
                            h(!1)
                        },
                        onPointerDownOutside: () => {
                            z && h(!1)
                        }
                    })]
                })
            }
        }
    }
]);
//# sourceMappingURL=trade.ca26e39c91884045.js.map