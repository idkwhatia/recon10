try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new t.Error).stack;
        n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "04a25dfe-ae4e-4c5c-b905-304a088fa06b", t._sentryDebugIdIdentifier = "sentry-dbid-04a25dfe-ae4e-4c5c-b905-304a088fa06b")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [300], {
        7176: (t, n, s) => {
            s.r(n), s.d(n, {
                AnxStaticWalletVerification: () => u,
                default: () => p
            });
            var o = s(7552),
                i = s(66299),
                r = s(76338),
                a = s(53731),
                c = s(9524),
                d = s(45215);
            var l = s(69500);

            function u() {
                const {
                    themeConfig: t
                } = function() {
                    const {
                        parsedConfig: t
                    } = (0, c.Qp)(), n = (0, d.jL)(), s = (0, o.useCallback)((t => {
                        const s = {
                            environment: null == t ? void 0 : t.features.environment
                        };
                        n((0, d.ej)(s))
                    }), [n]), {
                        themeConfig: i
                    } = (0, c.bP)({
                        loadComponentConfig: s,
                        parsedConfig: t,
                        loadComponentInfo: () => Promise.resolve()
                    });
                    return {
                        themeConfig: i
                    }
                }(), [n, s] = (0, o.useState)(a.ON.SUCCESS);
                return (0, l.jsx)(r.mf, {
                    loadingStatus: n,
                    theme: t,
                    sx: {
                        minHeight: "calc(100vh - 260px)"
                    },
                    children: (0, l.jsx)(i.A, {
                        componentName: "WalletVerification",
                        id: "wallet-verification-id",
                        assetPath: "/travelrule",
                        onError: () => s(a.ON.ERROR)
                    })
                })
            }
            const p = u
        },
        66299: (t, n, s) => {
            s.d(n, {
                A: () => SharedMicroFrontend
            });
            var o = s(7552);
            const i = new Set,
                r = (t, n) => new Promise(((s, o) => {
                    if (i.has(t)) return s();
                    const r = document.createElement("div");
                    r.id = t, document.body.appendChild(r), fetch(`${n}/asset-manifest.json?v=${Date.now()}`).then((n => n.json().then((({
                        files: n
                    }) => {
                        const r = Object.keys(n).map((t => n[t])).filter((t => t.includes(".js")));
                        Promise.all(r.map((t => {
                            return n = t, new Promise(((t, s) => {
                                const o = document.createElement("script");
                                o.src = n, document.body.appendChild(o), o.addEventListener("load", (() => t())), o.addEventListener("error", (t => s(t)))
                            }));
                            var n
                        }))).then((() => {
                            i.add(t), s()
                        })).catch((t => o(t)))
                    })))).catch((t => o(t)))
                }));
            class PubSubImpl {
                constructor() {
                    this.subscribers = {}, this.lastEvents = {}
                }
                subscribe(t, n) {
                    let s;
                    if (!t || "string" != typeof t || "function" != typeof n) throw new Error("For subscription you need give parameter of topic and handler");
                    if (this.subscribers.hasOwnProperty(t)) {
                        const o = this.subscribers[t].length;
                        this.subscribers[t].push(n), s = {
                            key: t,
                            idx: o
                        }
                    }
                    return this.subscribers[t] = [n], s = {
                        key: t,
                        idx: 0
                    }, this.lastEvents.hasOwnProperty(t) && n(this.lastEvents[t]), s
                }
                publish(t, n) {
                    this.lastEvents[t] = n, this.subscribers.hasOwnProperty(t) && this.subscribers[t].forEach((t => t(n)))
                }
                unsubscribe(t) {
                    this.subscribers.hasOwnProperty(t.key) && (this.subscribers[t.key] = this.subscribers[t.key].filter(((n, s) => s !== t.idx)))
                }
            }
            const a = window.hasOwnProperty("PubSub") ? window.PubSub : window.PubSub = new PubSubImpl;
            var c = s(69500);
            class SharedMicroFrontend extends o.Component {
                constructor(t) {
                    super(t), this.wrapperRef = void 0, this.wrapperRef = (0, o.createRef)()
                }
                componentDidMount() {
                    const {
                        reactShellId: t = "react-shell",
                        assetPath: n,
                        onLoaded: s = () => {},
                        onError: o = () => {},
                        componentName: i,
                        id: c,
                        context: d,
                        configData: l
                    } = this.props, u = ((null == l ? void 0 : l.getMinLimitAmount) || (() => "0"))({
                        isPI: (null == l ? void 0 : l.isPI) || !1,
                        actionType: "withdrawal",
                        ccy: d,
                        transferType: "blockchain"
                    });
                    r(t, n).then((() => {
                        s(), a.publish("COMPONENT_MOUNT", {
                            componentName: i,
                            id: c,
                            context: d,
                            minAmount: u,
                            ref: this.wrapperRef.current
                        })
                    })).catch((t => o(t)))
                }
                componentWillUnmount() {
                    const {
                        id: t,
                        componentName: n,
                        storesToClearBeforeUnmount: s
                    } = this.props;
                    a.publish("COMPONENT_UNMOUNT", {
                        componentName: n,
                        id: t
                    }), s && a.publish("CLEAR_STORE", {
                        apis: s
                    })
                }
                shouldComponentUpdate(t) {
                    const {
                        context: n,
                        id: s,
                        componentName: o,
                        configData: i
                    } = this.props, r = (null == i ? void 0 : i.getMinLimitAmount) || (() => "0"), c = null == t ? void 0 : t.context, d = r({
                        isPI: (null == i ? void 0 : i.isPI) || !1,
                        actionType: "withdrawal",
                        ccy: c,
                        transferType: "blockchain"
                    });
                    return c && n !== c && a.publish("COMPONENT_CHANGE_CONTEXT", {
                        componentName: o,
                        id: s,
                        minAmount: d,
                        context: c
                    }), !1
                }
                render() {
                    return (0, c.jsx)("div", {
                        id: this.props.id,
                        ref: this.wrapperRef
                    })
                }
            }
        }
    }
]);
//# sourceMappingURL=wallet-verification.d8c2b8edcc1db434.js.map