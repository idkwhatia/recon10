try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            a = (new t.Error).stack;
        a && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[a] = "57f97ff8-b7a3-4043-8526-749e32d2f5e0", t._sentryDebugIdIdentifier = "sentry-dbid-57f97ff8-b7a3-4043-8526-749e32d2f5e0")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [472, 649], {
        37701: (t, a, n) => {
            n.r(a), n.d(a, {
                default: () => Y,
                useAnxStaticAddresses: () => v
            });
            var s = n(77875),
                i = n(45215),
                r = n(72281),
                d = n(55710),
                o = n(76338),
                l = n(48231),
                c = n(13475),
                u = n(65505),
                m = n(93099),
                p = n(83611),
                h = n(95637),
                x = n(99024),
                g = n(7552),
                b = n(39748),
                f = n(89598),
                A = n(9524);

            function v(t, a, n, s, r, l, c, u, m) {
                const p = (0, i.jL)(),
                    {
                        parsedConfig: h
                    } = (0, A.Qp)(),
                    {
                        search: x
                    } = (0, b.zy)(),
                    v = (0, g.useCallback)((() => {
                        p((0, d.Gn)(null)), p((0, d.YE)(!0))
                    }), [p]);
                (0, g.useEffect)((() => {
                    s || n || r || !t || c || x || p((0, d.Gn)((0, o.iY)(t)[0]))
                }), [t, x, p, c, r, s, n]), (0, g.useEffect)((() => {
                    if (n) {
                        let t;
                        p((0, d.T)()).then((a => {
                            if ("fulfilled" === a.meta.requestStatus && a.payload) {
                                const s = (0, o.iY)(a.payload);
                                t = s.find((t => t.uuid === n)) || s[0], p((0, d._R)(s))
                            }
                            p((0, d.Gn)(t || null)), p((0, d.YE)(!1)), p((0, d.op)(!1)), p((0, d.$3)(""))
                        }))
                    }
                }), [n, p]), (0, g.useEffect)((() => {
                    c ? (l || r ? (p((0, i.XM)(i.Q.INIT)), p((0, i.hC)(i.Q.CANCEL)), p((0, i.QQ)(i.Q.SAVE)), p((0, i.Kz)(i.Q.INIT))) : !s || l || r ? (p((0, i.XM)(null)), p((0, i.Kz)(i.Q.INIT)), p((0, i.QQ)(i.Q.ON_NEW_CONTACT_MODE))) : (p((0, i.XM)(i.Q.INIT)), p((0, i.Kz)(i.Q.INIT)), p((0, i.hC)(i.Q.BACK)), p((0, i.QQ)(i.Q.ON_EDIT_MODE))), u.processedAction === i.Q.ON_NEW_CONTACT_MODE && v()) : p((0, i.YM)())
                }), [p, l, c, r, v, u.processedAction, s]), (0, g.useEffect)((() => () => {
                    p((0, i.YM)()), p((0, d.YE)(!1)), p((0, d.op)(!1)), p((0, d.Gn)(null))
                }), [p]);
                const y = (0, g.useCallback)((async () => {
                        await Promise.all([p((0, d.T)())])
                    }), [p]),
                    C = (0, g.useCallback)((t => {
                        const n = {
                            ccyOptions: a && Object.keys(a).filter((t => a[t].type === f.ay.CRYPTO && a[t].engineSettings.displayEnabled)).map((t => Object.assign({}, a[t], {
                                name: t
                            }))),
                            hasContacts: t.features.contacts
                        };
                        p((0, d.bI)(n))
                    }), [a, p]),
                    {
                        loadingStatus: S,
                        themeConfig: j
                    } = (0, A.bP)({
                        loadComponentConfig: C,
                        loadComponentInfo: y,
                        parsedConfig: h,
                        isReduxDataReady: m
                    });
                return {
                    loadingStatus: S,
                    themeConfig: j,
                    onNewContactMode: v
                }
            }
            var y = n(84478),
                C = n(88440),
                S = n(24387),
                j = n(47125),
                M = n(80824),
                w = n(30611),
                I = n(70518),
                N = n(62048),
                _ = n(21325),
                T = n(65823),
                D = n(71279),
                L = n(53e3);
            const k = {
                    name: "",
                    uuid: (0, T.A)(),
                    coinAddresses: [{
                        label: "",
                        address: "",
                        destinationTag: "",
                        currency: "",
                        uuid: (0, T.A)()
                    }]
                },
                O = /^[0-9a-zA-Z ]+$/;
            var B = n(40985),
                E = n(95697),
                H = n(80736),
                z = n(69500);

            function V({
                uuid: t,
                name: a,
                address: n,
                addressIndex: i,
                isModalOpened: r,
                closeModal: d,
                removeCoinAddress: u,
                deleteContact: p
            }) {
                const {
                    t: b
                } = (0, x.Bd)(), f = (0, l.A)(), A = (0, c.A)(f.breakpoints.down("md")), v = (0, g.useCallback)((() => {
                    u && u(null != i ? i : 0), p && p(t), d()
                }), [i, d, p, u, t]);
                return (0, z.jsxs)(B.A, {
                    "data-test-id": u ? "address-delete-modal" : "contact-delete-modal",
                    sx: A ? f.mixins.mobileModalContact : f.mixins.modalContact,
                    TransitionComponent: A ? o.yG : o.eB,
                    open: r,
                    onClose: A ? d : void 0,
                    children: [(0, z.jsx)(m.A, {
                        variant: h.dL.H18_BOLD,
                        dangerouslySetInnerHTML: {
                            __html: s.NN.sanitizeHtml(b("contacts.delete.confirm"))
                        }
                    }), u && (0, z.jsx)(m.A, {
                        "data-test-id": "delete-modal-address-name",
                        variant: h.dL.H18_BOLD,
                        dangerouslySetInnerHTML: {
                            __html: s.NN.sanitizeHtml(n || b("contacts.empty.address.name"))
                        }
                    }), (0, z.jsx)(m.A, {
                        "data-test-id": "delete-modal-contact-name",
                        sx: u ? {
                            color: {
                                xs: "grey.300",
                                md: "grey.600"
                            }
                        } : {},
                        variant: h.dL.H18,
                        dangerouslySetInnerHTML: {
                            __html: s.NN.sanitizeHtml(u ? `${b("contacts.label.from")} ${a}` : a)
                        }
                    }), (0, z.jsxs)(E.A, {
                        sx: {
                            display: "flex",
                            flexDirection: {
                                xs: "column-reverse",
                                md: "row"
                            },
                            gap: 1.5,
                            width: {
                                xs: "65%",
                                md: 1
                            },
                            p: f.spacing(1, 0),
                            "& >:not(:first-of-type)": {
                                m: 0
                            }
                        },
                        children: [(0, z.jsx)(H.A, {
                            "data-test-id": "delete-modal-cancel-button",
                            onClick: d,
                            variant: "contained",
                            sx: f.mixins.addressModalCancelButton,
                            children: (0, z.jsx)(m.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: s.NN.sanitizeHtml(b("contacts.button.cancel"))
                                }
                            })
                        }), (0, z.jsx)(H.A, {
                            "data-test-id": u ? "delete-modal-address-button" : "delete-modal-contact-button",
                            onClick: v,
                            variant: "contained",
                            sx: f.mixins.addressModalDeleteButton,
                            children: (0, z.jsx)(m.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: s.NN.sanitizeHtml(b(u ? "contacts.button.delete.address" : "contacts.button.delete.contact"))
                                }
                            })
                        })]
                    })]
                })
            }
            var R = n(46816),
                $ = n(83219),
                Q = n(15909),
                G = n(54240);
            const P = /^[0-9a-zA-Z ]+$/;

            function W({
                newContactMode: t,
                editMode: a,
                currentFormState: n,
                index: r,
                removeCoinAddress: o,
                errors: c
            }) {
                var u, A, v;
                const {
                    t: C
                } = (0, x.Bd)(), S = (0, l.A)(), {
                    currencySelectItems: j,
                    transfer: M,
                    isAddressDeleteModalOpened: I,
                    openAddressDeleteModal: N,
                    closeAddressDeleteModal: _,
                    labelValidation: T,
                    addressValidation: D,
                    currencyValidation: k
                } = function() {
                    var t;
                    const a = (0, b.Zp)(),
                        n = (0, i.jL)(),
                        {
                            t: s
                        } = (0, x.Bd)(),
                        r = null == (t = (0, i.GV)(d.cn)) ? void 0 : t.ccyOptions,
                        o = (0, i.GV)(Q.T0),
                        [l, c] = (0, g.useState)(!1),
                        u = (0, g.useCallback)((() => {
                            c(!0)
                        }), []),
                        m = (0, g.useCallback)((() => {
                            c(!1)
                        }), []);
                    return {
                        currencySelectItems: (0, g.useMemo)((() => {
                            var t;
                            return [{
                                textKey: "contacts.placeholder.currency",
                                value: "",
                                disabled: !0,
                                iconSrc: ""
                            }, ...null != (t = null == r ? void 0 : r.map((t => ({
                                textKey: t.name,
                                value: t.name,
                                disabled: !1,
                                iconSrc: t.assetIcon
                            })))) ? t : []]
                        }), [r]),
                        transfer: (0, g.useCallback)((async (t, s) => {
                            var i;
                            await Promise.all([n((0, $.p7)(null != (i = null == o ? void 0 : o.uuid) ? i : "")), n((0, $.M9)(G.v2.WITHDRAWAL))]), a(`${L.GJ[L.pS.FUNDS].path}?ccy=${t.coinAddresses[s].currency}&wallet=${t.coinAddresses[s].address}`)
                        }), [n, a, null == o ? void 0 : o.uuid]),
                        isAddressDeleteModalOpened: l,
                        openAddressDeleteModal: u,
                        closeAddressDeleteModal: m,
                        labelValidation: (0, g.useMemo)((() => ({
                            required: s("contacts.error.input.address.label"),
                            pattern: {
                                value: P,
                                message: s("contacts.error.input.name.characters")
                            }
                        })), [s]),
                        addressValidation: (0, g.useMemo)((() => ({
                            required: s("contacts.error.input.address")
                        })), [s]),
                        currencyValidation: (0, g.useCallback)((t => !!t || "contacts.error.input.currency"), [])
                    }
                }();
                return (0, z.jsxs)(p.A, {
                    "data-test-id": `coinAddress-${r}`,
                    sx: {
                        boxSizing: "border-box",
                        p: 1,
                        width: {
                            xs: 1,
                            md: "50%"
                        },
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2.5
                    },
                    children: [(0, z.jsxs)(p.A, {
                        sx: S.mixins.addressFieldWrap,
                        children: [(0, z.jsx)(w.ZQ, {
                            "data-test-id": `address-label-${r}-input`,
                            id: "label",
                            name: `coinAddresses.${r}.label`,
                            variant: "standard",
                            disabled: !(t || a),
                            inputBaseProps: {
                                maxLength: 54
                            },
                            validate: T,
                            placeholder: C("contacts.placeholder.label"),
                            label: C("contacts.label.label"),
                            labelTypography: h.dL.BODY_14_MEDIUM,
                            labelStyle: {
                                color: "inherit"
                            }
                        }), (null == c || null == (u = c.label) ? void 0 : u.message) && (0, z.jsx)(w.bg, {
                            "data-test-id": `address-label-${r}-field-error`,
                            fieldName: `coinAddresses.${r}.label`,
                            errorData: c.label.message,
                            wrapperStyles: {
                                mt: 1
                            }
                        })]
                    }), (0, z.jsxs)(p.A, {
                        sx: S.mixins.addressFieldWrap,
                        children: [(0, z.jsx)(w.ZQ, {
                            "data-test-id": `address-address-${r}-input`,
                            id: "address",
                            name: `coinAddresses.${r}.address`,
                            variant: "standard",
                            disabled: !(t || a),
                            inputBaseProps: {
                                maxLength: 54
                            },
                            validate: D,
                            placeholder: C("contacts.placeholder.address"),
                            label: C("contacts.label.address"),
                            labelTypography: h.dL.BODY_14_MEDIUM,
                            labelStyle: {
                                color: "inherit"
                            }
                        }), (null == c || null == (A = c.address) ? void 0 : A.message) && (0, z.jsx)(w.bg, {
                            "data-test-id": `address-address-${r}-field-error`,
                            fieldName: `coinAddresses.${r}.address`,
                            errorData: c.address.message,
                            wrapperStyles: {
                                mt: 1
                            }
                        })]
                    }), n.coinAddresses[r].currency === f.$X.XRP && (0, z.jsx)(p.A, {
                        sx: S.mixins.addressFieldWrap,
                        children: (0, z.jsx)(w.ZQ, {
                            "data-test-id": `address-destinationTag-${r}-input`,
                            id: "destinationTag",
                            name: `coinAddresses.${r}.destinationTag`,
                            variant: "standard",
                            disabled: !(t || a),
                            inputBaseProps: {
                                maxLength: 54
                            },
                            placeholder: C("contacts.placeholder.destinationTag"),
                            label: C("contacts.label.destinationTag"),
                            labelTypography: h.dL.BODY_14_MEDIUM,
                            labelStyle: {
                                color: "inherit"
                            }
                        })
                    }), (0, z.jsxs)(p.A, {
                        sx: S.mixins.addressFieldWrap,
                        children: [(0, z.jsx)(w.FX, {
                            "data-test-id": `address-currency-${r}-select`,
                            id: "currency",
                            name: `coinAddresses.${r}.currency`,
                            variant: "standard",
                            disabled: !(t || a),
                            validate: k,
                            label: C("contacts.label.currency"),
                            labelTypography: h.dL.BODY_14_MEDIUM,
                            labelStyles: {
                                color: "inherit"
                            },
                            items: j,
                            sxMenuStyles: {
                                "& .MuiPopover-paper": {
                                    width: 300,
                                    height: 250
                                }
                            },
                            iconStyles: {
                                display: "inline-block",
                                width: 25,
                                height: 25,
                                m: S.spacing(.5, 1, .5, 0),
                                borderRadius: "50%"
                            },
                            selectStyle: {
                                "& .MuiSvgIcon-root": {
                                    display: a || t ? "block" : "none",
                                    color: "inherit"
                                },
                                "& .MuiSelect-select": {
                                    display: "flex",
                                    alignItems: "center"
                                }
                            }
                        }), (null == c || null == (v = c.currency) ? void 0 : v.message) && (0, z.jsx)(w.bg, {
                            "data-test-id": `address-currency-${r}-field-error`,
                            fieldName: `coinAddresses.${r}.currency`,
                            errorData: c.currency.message,
                            wrapperStyles: {
                                mt: 1
                            }
                        })]
                    }), (t || a) && n.coinAddresses.length > 1 && (0, z.jsx)(y.A, {
                        "data-test-id": "delete-address-button",
                        onClick: N,
                        sx: S.mixins.addressDeleteButton,
                        startIcon: (0, z.jsx)(R.A, {}),
                        children: (0, z.jsx)(m.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: s.NN.sanitizeHtml(C("contacts.button.delete.address"))
                            }
                        })
                    }), !t && !a && (0, z.jsx)(H.A, {
                        "data-test-id": "transfer-out-digital-assets",
                        onClick: () => M(n, r),
                        variant: "contained",
                        color: "primary",
                        sx: {
                            backgroundColor: "primary.main",
                            "&:hover": {
                                backgroundColor: "common.emailButtonText",
                                color: "primary.main"
                            }
                        },
                        children: (0, z.jsx)(m.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: s.NN.sanitizeHtml(C("contacts.button.send.coin"))
                            }
                        })
                    }), I && (0, z.jsx)(V, {
                        uuid: n.uuid,
                        name: n.name,
                        address: n.coinAddresses[r].address,
                        addressIndex: r,
                        isModalOpened: I,
                        closeModal: _,
                        removeCoinAddress: o
                    })]
                })
            }

            function F() {
                var t;
                const {
                    t: a
                } = (0, x.Bd)(), n = (0, l.A)(), r = (0, i.GV)(d.B6), c = (0, i.GV)(d.Pu), u = (0, i.GV)(d.vh), {
                    isContactDeleteModalOpened: f,
                    openContactDeleteModal: v,
                    closeContactDeleteModal: B,
                    onEditMode: E,
                    cancel: H,
                    save: R,
                    isFormChanged: $,
                    appendCoinAddress: Q,
                    removeCoinAddress: G,
                    deleteContact: P,
                    fields: F,
                    formMethods: Y,
                    currentFormState: K,
                    nameValidation: U,
                    isLoading: X
                } = function(t, a, n) {
                    const {
                        t: s
                    } = (0, x.Bd)(), r = (0, i.jL)(), l = (0, i.GV)(i.iV), c = (0, i.GV)(i.FK), {
                        search: u
                    } = (0, b.zy)(), m = (0, b.Zp)(), {
                        onOpenSnackbar: p
                    } = (0, A.JS)(o.$t), [h, f] = (0, g.useState)(!1), [v, y] = (0, g.useState)(!1), C = (0, g.useCallback)((() => {
                        y(!0)
                    }), []), S = (0, g.useCallback)((() => {
                        y(!1)
                    }), []), j = (0, M.mN)({
                        defaultValues: k
                    }), w = j.watch(), {
                        fields: I,
                        append: N,
                        remove: _
                    } = (0, M.jz)({
                        name: "coinAddresses",
                        control: j.control
                    }), B = (0, g.useCallback)((() => {
                        N(Object.assign({}, k.coinAddresses[0], {
                            uuid: (0, T.A)()
                        }))
                    }), [N]), E = (0, g.useCallback)((t => {
                        _(t)
                    }), [_]), H = (0, g.useCallback)((t => "coin.invalid" === (null == t ? void 0 : t.i18n)), []), z = (0, g.useCallback)((t => "duplicate.address" === (null == t ? void 0 : t.i18n)), []), V = (0, g.useCallback)((t => {
                        const a = w.coinAddresses.findIndex((a => {
                            var n;
                            return a.uuid === (null == t || null == (n = t.coinAddress) ? void 0 : n.uuid)
                        }));
                        j.setError(`coinAddresses.${a}.address`, {
                            type: "coinInvalid",
                            message: s("validation.error.coin.invalid")
                        }, {
                            shouldFocus: !0
                        })
                    }), [w, j, s]), R = (0, g.useCallback)((t => {
                        f(!0), D.z.createNewContact(t).then((t => {
                            t && (r((0, d.$3)(t.uuid)), p("contacts.create.success"))
                        })).catch((({
                            data: t
                        }) => {
                            H(t) ? V(t) : z(t) ? p("contacts.duplicate.address", o.i2.ERROR) : p("contacts.error.unavailable", o.i2.ERROR)
                        })).finally((() => f(!1)))
                    }), [r, V, z, H, p]), $ = (0, g.useCallback)(((t, a) => {
                        f(!0), D.z.editContact({
                            data: t,
                            selectedContact: a
                        }).then((t => {
                            t && (r((0, d.$3)(t.uuid)), p("contacts.update.success"))
                        })).catch((({
                            data: t
                        }) => {
                            H(t) ? V(t) : z(t) ? p("contacts.duplicate.address", o.i2.ERROR) : p("contacts.error.unavailable", o.i2.ERROR)
                        })).finally((() => f(!1)))
                    }), [r, V, z, H, p]), Q = (0, g.useCallback)((t => {
                        f(!0), D.z.deleteContact(t).then((t => {
                            t && (r((0, d.$3)(t.uuid)), p("contacts.delete.success"))
                        })).catch((() => {
                            p("contacts.error.unavailable", o.i2.ERROR)
                        })).finally((() => f(!1)))
                    }), [r, p]);
                    (0, g.useEffect)((() => {
                        const s = new URLSearchParams(u).get("address") || "",
                            i = new URLSearchParams(u).get("ccy") || "",
                            r = {
                                address: s,
                                currency: i,
                                destinationTag: new URLSearchParams(u).get("dt") || "",
                                uuid: (0, T.A)(),
                                label: ""
                            };
                        t && (s && i && n ? j.reset(Object.assign({}, t, {
                            coinAddresses: [...t.coinAddresses, r]
                        })) : j.reset(t)), a && j.reset({
                            name: "",
                            uuid: (0, T.A)(),
                            coinAddresses: [r]
                        })
                    }), [n, j, u, a, t]);
                    const G = (0, g.useCallback)((() => {
                            r((0, d.op)(!0))
                        }), [r]),
                        P = (0, g.useCallback)((() => {
                            u && (j.reset(), m(L.GJ[L.pS.ASSET_ADDRESS].path))
                        }), [j, u, m]),
                        W = (0, g.useCallback)((() => {
                            r((0, d.YE)(!1)), r((0, d.op)(!1)), P()
                        }), [P, r]),
                        F = (0, g.useCallback)((n => {
                            a ? R(n) : $(n, t), P()
                        }), [R, $, a, P, t]);
                    (0, g.useEffect)((() => {
                        l.processedAction === i.Q.BACK ? r((0, d.Gn)(null)) : l.processedAction === i.Q.CANCEL && (W(), r((0, i.XM)(i.Q.INIT)))
                    }), [W, r, l.processedAction]), (0, g.useEffect)((() => {
                        c.processedAction === i.Q.ON_EDIT_MODE ? G() : c.processedAction === i.Q.SAVE && (F(w), r((0, i.Kz)(i.Q.INIT)))
                    }), [w, r, j, G, c.processedAction, F]);
                    const Y = (0, g.useMemo)((() => ({
                        required: s("contacts.error.input.name"),
                        pattern: {
                            value: O,
                            message: s("contacts.error.input.alias.characters")
                        }
                    })), [s]);
                    return {
                        isContactDeleteModalOpened: v,
                        openContactDeleteModal: C,
                        closeContactDeleteModal: S,
                        onEditMode: G,
                        cancel: W,
                        save: F,
                        isFormChanged: j.formState.isDirty,
                        appendCoinAddress: B,
                        removeCoinAddress: E,
                        deleteContact: Q,
                        fields: I,
                        formMethods: j,
                        currentFormState: w,
                        nameValidation: Y,
                        isLoading: h
                    }
                }(r, u, c);
                return (0, z.jsxs)(z.Fragment, {
                    children: [(0, z.jsx)(o.bN, {
                        dialogContentText: "error.lose.unsaved.changes",
                        isBlocking: $
                    }), u && (0, z.jsx)(p.A, {
                        sx: n.mixins.addressNewContactLabel,
                        children: (0, z.jsx)(m.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: s.NN.sanitizeHtml(a("contacts.add.new.contact"))
                            }
                        })
                    }), (0, z.jsxs)(p.A, {
                        sx: {
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, z.jsxs)(p.A, {
                            "data-test-id": "contact-icon",
                            sx: Object.assign({}, n.mixins.addressNameCircle, {
                                backgroundColor: (0, o.Mo)((0, o.It)(K.name))
                            }),
                            children: [!c && !u && (0, z.jsx)(y.A, {
                                "data-test-id": "edit-button",
                                onClick: E,
                                sx: n.mixins.addressEditButton,
                                children: (0, z.jsx)(C.A, {
                                    component: "img",
                                    sx: {
                                        width: "60%",
                                        height: "60%"
                                    },
                                    image: "images/contacts/pen-icon.svg"
                                })
                            }), (0, z.jsx)(m.A, {
                                variant: h.dL.H36_BOLD,
                                sx: {
                                    width: 110,
                                    color: "common.white",
                                    textAlign: "center",
                                    letterSpacing: 4,
                                    ml: .5
                                },
                                dangerouslySetInnerHTML: {
                                    __html: s.NN.sanitizeHtml((0, o.It)(K.name))
                                }
                            })]
                        }), (0, z.jsx)(M.Op, Object.assign({}, Y, {
                            children: (0, z.jsxs)(w.lV, {
                                "data-test-id": "addresses-form",
                                formStyles: {
                                    width: "100%",
                                    alignItems: "center"
                                },
                                bodyWrapperStyles: {
                                    width: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center"
                                },
                                controls: (0, z.jsxs)(z.Fragment, {
                                    children: [(0, z.jsx)(S.A, {
                                        sx: {
                                            width: c || u ? 1 : 0,
                                            backgroundColor: "grey.200",
                                            mt: 3
                                        }
                                    }), (0, z.jsx)(w.LT, {
                                        wrapperStyles: {
                                            boxSizing: "border-box",
                                            width: "100%",
                                            display: c || u ? "flex" : "none",
                                            justifyContent: "center",
                                            p: 2.5,
                                            gap: 2.5
                                        },
                                        primaryButtonStyles: n.mixins.addressSaveButton,
                                        primaryButtonTextKey: "contacts.button.save",
                                        primaryButtonDataTestId: "save-button",
                                        primaryButtonLoading: X,
                                        secondaryButtonTextKey: "contacts.button.cancel",
                                        onSecondaryButtonClick: H,
                                        secondaryButtonDataTestId: "cancel-button",
                                        secondaryButtonStyles: n.mixins.addressCancelButton,
                                        children: (0, z.jsx)(y.A, {
                                            disabled: X,
                                            "data-test-id": "delete-contact-button",
                                            onClick: v,
                                            sx: Object.assign({}, n.mixins.addressDeleteButton, {
                                                display: u ? "none" : "flex"
                                            }),
                                            startIcon: (0, z.jsx)(_.A, {}),
                                            children: (0, z.jsx)(m.A, {
                                                sx: {
                                                    font: "inherit"
                                                },
                                                dangerouslySetInnerHTML: {
                                                    __html: s.NN.sanitizeHtml(a("contacts.button.delete.contact"))
                                                }
                                            })
                                        })
                                    })]
                                }),
                                onSubmit: R,
                                children: [c || u ? (0, z.jsxs)(p.A, {
                                    sx: n.mixins.addressNameInputWrap,
                                    children: [(0, z.jsx)(w.ZQ, {
                                        "data-test-id": "contact-name-input",
                                        id: "contact-name-input",
                                        name: "name",
                                        variant: "standard",
                                        inputProps: {
                                            startAdornment: (0, z.jsx)(j.A, {
                                                position: "start",
                                                children: (0, z.jsx)(N.A, {
                                                    sx: {
                                                        fontSize: 35,
                                                        mt: 1
                                                    }
                                                })
                                            })
                                        },
                                        inputBaseProps: {
                                            maxLength: 54
                                        },
                                        validate: U
                                    }), (null == Y || null == (t = Y.formState) || null == (t = t.errors) || null == (t = t.name) ? void 0 : t.message) && (0, z.jsx)(w.bg, {
                                        "data-test-id": "contact-name-field-error",
                                        fieldName: "name"
                                    })]
                                }) : (0, z.jsx)(m.A, {
                                    "data-test-id": "contact-name",
                                    sx: n.mixins.addressName,
                                    variant: h.dL.H20_BOLD_UP,
                                    dangerouslySetInnerHTML: {
                                        __html: s.NN.sanitizeHtml(K.name)
                                    }
                                }), (0, z.jsxs)(p.A, {
                                    sx: n.mixins.addressMiddleBar,
                                    children: [(0, z.jsx)(m.A, {
                                        variant: h.dL.H14_BOLD_UP,
                                        sx: {
                                            letterSpacing: 1
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: s.NN.sanitizeHtml(a("contacts.label.addresses"))
                                        }
                                    }), (c || u) && (0, z.jsxs)(y.A, {
                                        "data-test-id": "add-new-address-button",
                                        disabled: K.coinAddresses.length >= 6,
                                        onClick: Q,
                                        sx: {
                                            color: "common.accent",
                                            "&:hover": {
                                                backgroundColor: "grey.300"
                                            }
                                        },
                                        children: [(0, z.jsx)(I.A, {}), (0, z.jsx)(m.A, {
                                            sx: {
                                                lineHeight: 1,
                                                ml: 1,
                                                display: {
                                                    xs: "none",
                                                    md: "inline"
                                                }
                                            },
                                            variant: h.dL.BODY_14_MEDIUM,
                                            dangerouslySetInnerHTML: {
                                                __html: s.NN.sanitizeHtml(a("contacts.button.add.new.address"))
                                            }
                                        })]
                                    })]
                                }), (0, z.jsx)(p.A, {
                                    "data-test-id": "addresses-coin-address-container",
                                    sx: {
                                        width: 1,
                                        display: "flex",
                                        flexWrap: "wrap"
                                    },
                                    children: F.map(((t, a) => {
                                        var n;
                                        return (0, z.jsx)(W, {
                                            newContactMode: u,
                                            editMode: c,
                                            currentFormState: K,
                                            index: a,
                                            removeCoinAddress: G,
                                            errors: null == Y || null == (n = Y.formState) || null == (n = n.errors) || null == (n = n.coinAddresses) ? void 0 : n[a]
                                        }, t.id)
                                    }))
                                })]
                            })
                        })), f && (0, z.jsx)(V, {
                            uuid: K.uuid,
                            name: K.name,
                            isModalOpened: f,
                            closeModal: B,
                            deleteContact: P
                        })]
                    })]
                })
            }

            function Y() {
                return (0, z.jsx)(o.UK, {
                    children: (0, z.jsx)(K, {})
                })
            }

            function K() {
                var t;
                const {
                    t: a
                } = (0, x.Bd)(), n = (0, l.A)(), g = (0, c.A)(n.breakpoints.down("md")), b = null == (t = (0, i.GV)(r.j$)) ? void 0 : t.currencies, f = (0, i.GV)(d.B6), A = (0, i.GV)(d.vh), y = (0, i.GV)(d.Pu), C = (0, i.GV)(i.FK), S = (0, i.GV)(d.se), j = (0, i.GV)(d.Pz), M = (0, i.GV)(r.BX), w = (0, i.GV)(d.F5), {
                    message: I,
                    onCloseSnackbar: N,
                    onOpenSnackbar: _,
                    isSnackbarOpened: T,
                    type: D
                } = (0, o.dh)(), {
                    loadingStatus: L,
                    themeConfig: k,
                    onNewContactMode: O
                } = v(j, b, S, f, A, y, g, C, M);
                return (0, z.jsx)(o.$t.Provider, {
                    value: {
                        onOpenSnackbar: _
                    },
                    children: (0, z.jsxs)(o.mf, {
                        loadingStatus: L,
                        maxWidth: "xl",
                        sx: Object.assign({}, k.mixins.responsiveWidth, {
                            boxSizing: "border-box",
                            "&.MuiContainer-root": {
                                px: .5,
                                [k.breakpoints.down("md")]: {
                                    p: 0
                                }
                            }
                        }),
                        theme: k,
                        children: [(0, z.jsx)(u.A, {
                            sx: {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                },
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                height: 125,
                                boxShadow: "none"
                            },
                            position: "static",
                            color: "transparent",
                            "data-test-id": "digital-asset-header",
                            children: (0, z.jsx)(m.A, {
                                variant: h.dL.CAPTION_39_LIGHT_UP,
                                sx: {
                                    color: "text.primary"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: s.NN.sanitizeHtml(a("nav.label.contacts"))
                                }
                            })
                        }), (0, z.jsxs)(p.A, {
                            sx: {
                                display: "flex",
                                flexDirection: {
                                    xs: "column",
                                    md: "row"
                                },
                                justifyContent: "center",
                                alignItems: {
                                    xs: "center",
                                    md: "flex-start"
                                },
                                color: "primary.main"
                            },
                            children: [(0, z.jsx)(o.Nx, {
                                onNewContactMode: O,
                                contactsStatus: w
                            }), (0, z.jsx)(p.A, {
                                sx: n.mixins.addressCard,
                                "data-test-id": "digital-asset-contact-card",
                                children: (0, z.jsxs)(o.qH, {
                                    loadingStatus: w,
                                    loadingProgressType: o.cV.CIRCULAR,
                                    children: [!(null != j && j.length) && !A && (0, z.jsx)(o.XV, {
                                        onNewContactMode: O
                                    }), (f || A) && (0, z.jsx)(F, {})]
                                })
                            })]
                        }), (0, z.jsx)(o.qb, {
                            isSnackbarOpened: T,
                            onCloseSnackbar: N,
                            message: I,
                            type: D
                        })]
                    })
                })
            }
        },
        70518: (t, a, n) => {
            var s = n(94105);
            a.A = void 0;
            var i = s(n(33380)),
                r = n(69500),
                d = (0, i.default)((0, r.jsx)("path", {
                    d: "M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                }), "AddCircleOutline");
            a.A = d
        },
        46816: (t, a, n) => {
            var s = n(94105);
            a.A = void 0;
            var i = s(n(33380)),
                r = n(69500),
                d = (0, i.default)((0, r.jsx)("path", {
                    d: "M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z"
                }), "DeleteOutlined");
            a.A = d
        },
        21325: (t, a, n) => {
            var s = n(94105);
            a.A = void 0;
            var i = s(n(33380)),
                r = n(69500),
                d = (0, i.default)((0, r.jsx)("path", {
                    d: "m20 17.17-3.37-3.38c.64.22 1.23.48 1.77.76.97.51 1.58 1.52 1.6 2.62zm1.19 4.02-1.41 1.41-2.61-2.6H4v-2.78c0-1.12.61-2.15 1.61-2.66 1.29-.66 2.87-1.22 4.67-1.45L1.39 4.22 2.8 2.81l18.39 18.38zM15.17 18l-3-3H12c-2.37 0-4.29.73-5.48 1.34-.32.16-.52.5-.52.88V18h9.17zM12 6c1.1 0 2 .9 2 2 0 .86-.54 1.59-1.3 1.87l1.48 1.48C15.28 10.64 16 9.4 16 8c0-2.21-1.79-4-4-4-1.4 0-2.64.72-3.35 1.82l1.48 1.48C10.41 6.54 11.14 6 12 6z"
                }), "PersonOffOutlined");
            a.A = d
        },
        62048: (t, a, n) => {
            var s = n(94105);
            a.A = void 0;
            var i = s(n(33380)),
                r = n(69500),
                d = (0, i.default)((0, r.jsx)("path", {
                    d: "M12 5.9c1.16 0 2.1.94 2.1 2.1s-.94 2.1-2.1 2.1S9.9 9.16 9.9 8s.94-2.1 2.1-2.1m0 9c2.97 0 6.1 1.46 6.1 2.1v1.1H5.9V17c0-.64 3.13-2.1 6.1-2.1M12 4C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z"
                }), "PersonOutline");
            a.A = d
        },
        24387: (t, a, n) => {
            n.d(a, {
                A: () => b
            });
            var s = n(90024),
                i = n(89209),
                r = n(7552),
                d = n(45080),
                o = n(70799),
                l = n(18283),
                c = n(51148),
                u = n(31049),
                m = n(919),
                p = n(69500);
            const h = ["absolute", "children", "className", "component", "flexItem", "light", "orientation", "role", "textAlign", "variant"],
                x = (0, c.Ay)("div", {
                    name: "MuiDivider",
                    slot: "Root",
                    overridesResolver: (t, a) => {
                        const {
                            ownerState: n
                        } = t;
                        return [a.root, n.absolute && a.absolute, a[n.variant], n.light && a.light, "vertical" === n.orientation && a.vertical, n.flexItem && a.flexItem, n.children && a.withChildren, n.children && "vertical" === n.orientation && a.withChildrenVertical, "right" === n.textAlign && "vertical" !== n.orientation && a.textAlignRight, "left" === n.textAlign && "vertical" !== n.orientation && a.textAlignLeft]
                    }
                })((({
                    theme: t,
                    ownerState: a
                }) => (0, i.A)({
                    margin: 0,
                    flexShrink: 0,
                    borderWidth: 0,
                    borderStyle: "solid",
                    borderColor: (t.vars || t).palette.divider,
                    borderBottomWidth: "thin"
                }, a.absolute && {
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%"
                }, a.light && {
                    borderColor: t.vars ? `rgba(${t.vars.palette.dividerChannel} / 0.08)` : (0, l.X4)(t.palette.divider, .08)
                }, "inset" === a.variant && {
                    marginLeft: 72
                }, "middle" === a.variant && "horizontal" === a.orientation && {
                    marginLeft: t.spacing(2),
                    marginRight: t.spacing(2)
                }, "middle" === a.variant && "vertical" === a.orientation && {
                    marginTop: t.spacing(1),
                    marginBottom: t.spacing(1)
                }, "vertical" === a.orientation && {
                    height: "100%",
                    borderBottomWidth: 0,
                    borderRightWidth: "thin"
                }, a.flexItem && {
                    alignSelf: "stretch",
                    height: "auto"
                })), (({
                    theme: t,
                    ownerState: a
                }) => (0, i.A)({}, a.children && {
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
                    ownerState: a
                }) => (0, i.A)({}, a.children && "vertical" === a.orientation && {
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
                }) => (0, i.A)({}, "right" === t.textAlign && "vertical" !== t.orientation && {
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
                g = (0, c.Ay)("span", {
                    name: "MuiDivider",
                    slot: "Wrapper",
                    overridesResolver: (t, a) => {
                        const {
                            ownerState: n
                        } = t;
                        return [a.wrapper, "vertical" === n.orientation && a.wrapperVertical]
                    }
                })((({
                    theme: t,
                    ownerState: a
                }) => (0, i.A)({
                    display: "inline-block",
                    paddingLeft: `calc(${t.spacing(1)} * 1.2)`,
                    paddingRight: `calc(${t.spacing(1)} * 1.2)`
                }, "vertical" === a.orientation && {
                    paddingTop: `calc(${t.spacing(1)} * 1.2)`,
                    paddingBottom: `calc(${t.spacing(1)} * 1.2)`
                }))),
                b = r.forwardRef((function(t, a) {
                    const n = (0, u.A)({
                            props: t,
                            name: "MuiDivider"
                        }),
                        {
                            absolute: r = !1,
                            children: l,
                            className: c,
                            component: b = (l ? "div" : "hr"),
                            flexItem: f = !1,
                            light: A = !1,
                            orientation: v = "horizontal",
                            role: y = ("hr" !== b ? "separator" : void 0),
                            textAlign: C = "center",
                            variant: S = "fullWidth"
                        } = n,
                        j = (0, s.A)(n, h),
                        M = (0, i.A)({}, n, {
                            absolute: r,
                            component: b,
                            flexItem: f,
                            light: A,
                            orientation: v,
                            role: y,
                            textAlign: C,
                            variant: S
                        }),
                        w = (t => {
                            const {
                                absolute: a,
                                children: n,
                                classes: s,
                                flexItem: i,
                                light: r,
                                orientation: d,
                                textAlign: l,
                                variant: c
                            } = t, u = {
                                root: ["root", a && "absolute", c, r && "light", "vertical" === d && "vertical", i && "flexItem", n && "withChildren", n && "vertical" === d && "withChildrenVertical", "right" === l && "vertical" !== d && "textAlignRight", "left" === l && "vertical" !== d && "textAlignLeft"],
                                wrapper: ["wrapper", "vertical" === d && "wrapperVertical"]
                            };
                            return (0, o.A)(u, m.K, s)
                        })(M);
                    return (0, p.jsx)(x, (0, i.A)({
                        as: b,
                        className: (0, d.A)(w.root, c),
                        role: y,
                        ref: a,
                        ownerState: M
                    }, j, {
                        children: l ? (0, p.jsx)(g, {
                            className: w.wrapper,
                            ownerState: M,
                            children: l
                        }) : null
                    }))
                }))
        }
    }
]);
//# sourceMappingURL=addresses.347321aa0815da43.js.map