try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            i = (new t.Error).stack;
        i && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[i] = "6b4616ef-d057-439b-8752-ac23d99fe7fe", t._sentryDebugIdIdentifier = "sentry-dbid-6b4616ef-d057-439b-8752-ac23d99fe7fe")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [472], {
        24387: (t, i, r) => {
            r.d(i, {
                A: () => w
            });
            var n = r(90024),
                a = r(89209),
                o = r(7552),
                l = r(45080),
                d = r(70799),
                c = r(18283),
                s = r(51148),
                h = r(31049),
                f = r(919),
                g = r(69500);
            const p = ["absolute", "children", "className", "component", "flexItem", "light", "orientation", "role", "textAlign", "variant"],
                b = (0, s.Ay)("div", {
                    name: "MuiDivider",
                    slot: "Root",
                    overridesResolver: (t, i) => {
                        const {
                            ownerState: r
                        } = t;
                        return [i.root, r.absolute && i.absolute, i[r.variant], r.light && i.light, "vertical" === r.orientation && i.vertical, r.flexItem && i.flexItem, r.children && i.withChildren, r.children && "vertical" === r.orientation && i.withChildrenVertical, "right" === r.textAlign && "vertical" !== r.orientation && i.textAlignRight, "left" === r.textAlign && "vertical" !== r.orientation && i.textAlignLeft]
                    }
                })((({
                    theme: t,
                    ownerState: i
                }) => (0, a.A)({
                    margin: 0,
                    flexShrink: 0,
                    borderWidth: 0,
                    borderStyle: "solid",
                    borderColor: (t.vars || t).palette.divider,
                    borderBottomWidth: "thin"
                }, i.absolute && {
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%"
                }, i.light && {
                    borderColor: t.vars ? `rgba(${t.vars.palette.dividerChannel} / 0.08)` : (0, c.X4)(t.palette.divider, .08)
                }, "inset" === i.variant && {
                    marginLeft: 72
                }, "middle" === i.variant && "horizontal" === i.orientation && {
                    marginLeft: t.spacing(2),
                    marginRight: t.spacing(2)
                }, "middle" === i.variant && "vertical" === i.orientation && {
                    marginTop: t.spacing(1),
                    marginBottom: t.spacing(1)
                }, "vertical" === i.orientation && {
                    height: "100%",
                    borderBottomWidth: 0,
                    borderRightWidth: "thin"
                }, i.flexItem && {
                    alignSelf: "stretch",
                    height: "auto"
                })), (({
                    theme: t,
                    ownerState: i
                }) => (0, a.A)({}, i.children && {
                    display: "flex",
                    whiteSpace: "nowrap",
                    textAlign: "center",
                    border: 0,
                    "&::before, &::after": {
                        position: "relative",
                        width: "100%",
                        borderTop: `thin solid ${(t.vars||t).palette.divider}`,
                        top: "50%",
                        content: '""',
                        transform: "translateY(50%)"
                    }
                })), (({
                    theme: t,
                    ownerState: i
                }) => (0, a.A)({}, i.children && "vertical" === i.orientation && {
                    flexDirection: "column",
                    "&::before, &::after": {
                        height: "100%",
                        top: "0%",
                        left: "50%",
                        borderTop: 0,
                        borderLeft: `thin solid ${(t.vars||t).palette.divider}`,
                        transform: "translateX(0%)"
                    }
                })), (({
                    ownerState: t
                }) => (0, a.A)({}, "right" === t.textAlign && "vertical" !== t.orientation && {
                    "&::before": {
                        width: "90%"
                    },
                    "&::after": {
                        width: "10%"
                    }
                }, "left" === t.textAlign && "vertical" !== t.orientation && {
                    "&::before": {
                        width: "10%"
                    },
                    "&::after": {
                        width: "90%"
                    }
                }))),
                v = (0, s.Ay)("span", {
                    name: "MuiDivider",
                    slot: "Wrapper",
                    overridesResolver: (t, i) => {
                        const {
                            ownerState: r
                        } = t;
                        return [i.wrapper, "vertical" === r.orientation && i.wrapperVertical]
                    }
                })((({
                    theme: t,
                    ownerState: i
                }) => (0, a.A)({
                    display: "inline-block",
                    paddingLeft: `calc(${t.spacing(1)} * 1.2)`,
                    paddingRight: `calc(${t.spacing(1)} * 1.2)`
                }, "vertical" === i.orientation && {
                    paddingTop: `calc(${t.spacing(1)} * 1.2)`,
                    paddingBottom: `calc(${t.spacing(1)} * 1.2)`
                }))),
                w = o.forwardRef((function(t, i) {
                    const r = (0, h.A)({
                            props: t,
                            name: "MuiDivider"
                        }),
                        {
                            absolute: o = !1,
                            children: c,
                            className: s,
                            component: w = (c ? "div" : "hr"),
                            flexItem: m = !1,
                            light: u = !1,
                            orientation: A = "horizontal",
                            role: x = ("hr" !== w ? "separator" : void 0),
                            textAlign: y = "center",
                            variant: S = "fullWidth"
                        } = r,
                        I = (0, n.A)(r, p),
                        R = (0, a.A)({}, r, {
                            absolute: o,
                            component: w,
                            flexItem: m,
                            light: u,
                            orientation: A,
                            role: x,
                            textAlign: y,
                            variant: S
                        }),
                        C = (t => {
                            const {
                                absolute: i,
                                children: r,
                                classes: n,
                                flexItem: a,
                                light: o,
                                orientation: l,
                                textAlign: c,
                                variant: s
                            } = t, h = {
                                root: ["root", i && "absolute", s, o && "light", "vertical" === l && "vertical", a && "flexItem", r && "withChildren", r && "vertical" === l && "withChildrenVertical", "right" === c && "vertical" !== l && "textAlignRight", "left" === c && "vertical" !== l && "textAlignLeft"],
                                wrapper: ["wrapper", "vertical" === l && "wrapperVertical"]
                            };
                            return (0, d.A)(h, f.K, n)
                        })(R);
                    return (0, g.jsx)(b, (0, a.A)({
                        as: w,
                        className: (0, l.A)(C.root, s),
                        role: x,
                        ref: i,
                        ownerState: R
                    }, I, {
                        children: c ? (0, g.jsx)(v, {
                            className: C.wrapper,
                            ownerState: R,
                            children: c
                        }) : null
                    }))
                }))
        }
    }
]);
//# sourceMappingURL=settings.94e0e1fb938dbd30.js.map