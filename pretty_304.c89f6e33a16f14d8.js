try {
    ! function() {
        var a = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            n = (new a.Error).stack;
        n && (a._sentryDebugIds = a._sentryDebugIds || {}, a._sentryDebugIds[n] = "13085f1f-9532-4497-946c-3d95945c0005", a._sentryDebugIdIdentifier = "sentry-dbid-13085f1f-9532-4497-946c-3d95945c0005")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [304], {
        15696: (a, n, t) => {
            t.d(n, {
                V: () => u
            });
            var r = t(7552),
                l = t(99024),
                i = t(45281),
                s = t(54240),
                o = t(83219),
                c = t(53731),
                d = t(45215);

            function u({
                currency: a,
                currencyStatic: n,
                depositMethod: t,
                depositNotification: u,
                siteEnum: p
            }) {
                const {
                    t: A
                } = (0, l.Bd)(), y = (0, d.jL)(), h = (0, r.useMemo)((() => {
                    const a = t === s.Tn.CAD_BANK_TRANSFER ? "method.CAD_BANK_TRANSFER.heading" : `method.label.${t}`;
                    return A(a) + " / " + A("method.GENERIC_BANK_TRANSFER")
                }), [t, A]), k = (0, r.useMemo)((() => {
                    var t, r, l;
                    const i = null == n ? void 0 : n.currencies[a];
                    return `${A("ccy.label."+(null==u?void 0:u.ccy.toString()))} ${c.DW.currencySymbol(null!=(t=null==i?void 0:i.symbol)?t:"",null!=(r=Number(null==u?void 0:u.amount))?r:0,null!=(l=null==i?void 0:i.decimals)?l:2)}`
                }), [A, a, n, u]), N = (0, r.useMemo)((() => {
                    switch (t) {
                        case s.Tn.BANK_WIRE:
                            return (p === i.Ob._OSL_COM ? s.JJ : s.BB).map((n => ({
                                label: b(n, s.wt[t]),
                                value: m(n, s.wt[t], a)
                            })));
                        case s.Tn.GENERIC_BANK_TRANSFER:
                        case s.Tn.SIGNET_BANK:
                            return s.DP.map((n => ({
                                label: b(n, s.wt[t]),
                                value: m(n, s.wt[t], a)
                            })));
                        case s.Tn.SILVERGATE_BANK_SEN:
                            return s.OL.map((n => ({
                                label: b(n, s.wt[t]),
                                value: m(n, s.wt[t], a)
                            })));
                        case s.Tn.JPY_ACH:
                            return s.L8.map((a => ({
                                label: b(a, "jpnbanktransfer"),
                                value: m(a, "jpnbanktransfer")
                            })));
                        case s.Tn.CHE_BANK_TRANSFER:
                            return s.Gt.map((a => ({
                                label: b(a, "swissdeposit"),
                                value: m(a, "swissdeposit")
                            })));
                        case s.Tn.AUS_BANK_TRANSFER:
                            return [{
                                label: "heading.bank.label",
                                value: "heading.bank.australiadeposit.bankname.value"
                            }, {
                                label: "heading.bsb.label",
                                value: "heading.bank.australiadeposit.bsb.value"
                            }, {
                                label: "heading.accountnumber.label",
                                value: "heading.bank.australiadeposit.accountnumber.value"
                            }, {
                                label: "heading.siteaccountname.label",
                                value: "heading.bank.australiadeposit.accountname.value"
                            }];
                        case s.Tn.PAN_BANK_TRANSFER:
                            return [{
                                label: "heading.bank.panamadeposit.bankname.label",
                                value: "heading.bank.panamadeposit.bankname.value"
                            }, {
                                label: "heading.siteaccountname.label",
                                value: "heading.bank.panamadeposit.accountname.value"
                            }, {
                                label: "heading.accounttype.label",
                                value: "bankinfo.financialtype.savings"
                            }, {
                                label: "heading.accountnumber.label",
                                value: "heading.bank.panamadeposit.accountnumber.value"
                            }];
                        case s.Tn.BANK_SEPA:
                            return s.VC.map((a => ({
                                label: b(a, "sepadeposit"),
                                value: m(a, "sepadeposit")
                            })));
                        case s.Tn.CAD_BANK_TRANSFER:
                        default:
                            return []
                    }
                }), [a, t, p]), g = (0, r.useMemo)((() => t && t === s.Tn.BANK_WIRE && p === i.Ob._OSLLC_COM ? s.JL.map((n => ({
                    label: b(n, s.wt[t]),
                    value: m(n, s.wt[t], a)
                }))) : []), [a, t, p]), v = (0, r.useMemo)((() => {
                    switch (t) {
                        case s.Tn.BANK_WIRE:
                        case s.Tn.AUS_BANK_TRANSFER:
                        case s.Tn.BANK_SEPA:
                        case s.Tn.CHE_BANK_TRANSFER:
                        case s.Tn.JPY_ACH:
                            return `depositcash.${null==u?void 0:u.ccy}_BANK_TRANSFER.reference`;
                        case s.Tn.PAN_BANK_TRANSFER:
                            return `depositcash.${t}.reference`;
                        case s.Tn.CAD_BANK_TRANSFER:
                            return `deposit.method.${t}.note`;
                        default:
                            return `depositcash.${t}.${null==u?void 0:u.ccy}.reference`
                    }
                }), [t, u]);
                return y((0, o.vG)(!1)), {
                    amount: k,
                    depositNoteI18nKey: v,
                    depositNotificationFields: N,
                    headerText: h,
                    depositFpsFields: g,
                    copyToClipboard: f
                }
            }

            function b(a, n) {
                return `heading.bank.${n}.${a}.label`
            }

            function m(a, n, t) {
                return `heading.bank.${n}.${a}${t?`.${t}`:""}.value`
            }
            const f = async a => {
                if (void 0 !== a && "" !== a) try {
                    await navigator.clipboard.writeText(a)
                } catch (n) {
                    console.error("Unable to copy to clipboard", n)
                }
            }
        },
        19528: (a, n, t) => {
            t.d(n, {
                q: () => A
            });
            var r = t(48231),
                l = t(79862),
                i = t(93099),
                s = t(30611),
                o = t(99024),
                c = t(95637),
                d = t(80824),
                u = t(54240),
                b = t(7552),
                m = t(77875),
                f = t(47779),
                p = t(69500);

            function A({
                fieldName: a,
                method: n,
                validate: t,
                customLabel: A,
                isMandatory: y,
                disabled: h,
                variant: k,
                labelRight: N
            }) {
                var g, v;
                const {
                    t: T
                } = (0, o.Bd)(), {
                    formState: R
                } = (0, d.xW)(), w = (0, r.A)(), _ = R.errors, B = (0, b.useCallback)((a => {
                    switch (a) {
                        case u.Tn.BANK_WIRE:
                            return "wire";
                        case u.Tn.SIGNET_BANK:
                            return "signet";
                        case u.Tn.GENERIC_BANK_TRANSFER:
                            return "generic";
                        default:
                            return ""
                    }
                }), []);
                return (0, p.jsxs)(p.Fragment, {
                    children: [(0, p.jsxs)(l.Ay, {
                        container: !0,
                        flexDirection: "column",
                        "data-test-id": `add-bank-field-${a}`,
                        children: [(0, p.jsxs)(f.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "flex-center"
                            },
                            children: [(0, p.jsxs)(i.A, {
                                sx: {
                                    margin: "10px 0",
                                    color: w.palette.grey[900],
                                    display: "block"
                                },
                                variant: k || c.dL.BODY_14_LIGHT_UP,
                                component: "div",
                                children: [m.NN.sanitizeHtml(null != A ? A : T(`heading.bank.${B(n)}.${a}.label`)), y && (0, p.jsx)(i.A, {
                                    component: "span",
                                    sx: {
                                        color: "red",
                                        marginLeft: "4px"
                                    },
                                    variant: k || c.dL.BODY_14_LIGHT_UP,
                                    children: "*"
                                })]
                            }), N ? (0, p.jsx)(f.A, {
                                sx: {
                                    margin: "auto 0"
                                },
                                children: N
                            }) : null]
                        }), (0, p.jsx)(s.ZQ, {
                            validate: t,
                            id: `add-bank-${a}`,
                            name: `${n}.${a}`,
                            disabled: h,
                            inputStyles: {
                                input: {
                                    borderRadius: "4px"
                                },
                                borderRadius: ""
                            }
                        })]
                    }), (0, p.jsx)(i.A, {
                        "data-test-id": `add-bank-field-error-${a}`,
                        sx: {
                            color: "common.red"
                        },
                        dangerouslySetInnerHTML: {
                            __html: m.NN.sanitizeHtml(null != (g = null == _ || null == (v = _[n]) || null == (v = v[a]) ? void 0 : v.message) ? g : "")
                        }
                    })]
                })
            }
        },
        76320: (a, n, t) => {
            t.d(n, {
                Q: () => R
            });
            var r = t(83611),
                l = t(7552),
                i = t(54240),
                s = t(99024);
            var o = t(19528),
                c = t(69500);

            function d({
                selectedCurrency: a,
                countrySelected: n,
                variant: t
            }) {
                const {
                    Fields: r,
                    getFieldHeaderI18n: d,
                    isMandatory: u,
                    disabled: b
                } = function(a, n) {
                    const {
                        t
                    } = (0, s.Bd)(), r = (0, l.useMemo)((() => {
                        let t = i.ac;
                        return "USA" !== n && (t = t.filter((a => "routingNumber" !== a))), "USD" === a && "USA" !== n || (t = t.filter((a => "intermediaryBankName" !== a && "intermediaryBankSwift" !== a && "intermediaryBankAccountNumber" !== a && "intermediaryBankAddress" !== a && "intermediaryBankOptionalReference" !== a))), t
                    }), [a, n]), o = (0, l.useCallback)((a => !("optionalReference" === a || "intermediaryBankOptionalReference" === a || "intermediaryBankAccountNumber" === a || "intermediaryBankAddress" === a)), []);
                    return {
                        Fields: r,
                        getFieldHeaderI18n: (0, l.useCallback)((a => {
                            switch (a) {
                                case "nameOfBank":
                                    return t("heading.bank.wire.bankname.label");
                                case "swift":
                                    return t("heading.bank.wire.swift.label");
                                case "routingNumber":
                                    return t("heading.bank.wire.routing.number.label");
                                case "accountNumber":
                                    return t("heading.bank.wire.branchaccountnumber.label");
                                case "nameOfBankBranch":
                                    return t("heading.bank.wire.branchname.label");
                                case "bankAddress":
                                    return t("heading.bank.wire.bankaddress.label");
                                case "beneficiaryName":
                                    return t("heading.bank.wire.beneficiary.label");
                                case "beneficiaryAddress":
                                    return t("heading.bank.wire.recipientaddress.label");
                                case "optionalReference":
                                    return t("heading.bank.wire.optionalreference.label");
                                case "intermediaryBankName":
                                    return t("heading.bank.wire.intermediarybank.bankname.label");
                                case "intermediaryBankSwift":
                                    return t("heading.bank.wire.intermediarybank.swift.label");
                                case "intermediaryBankAccountNumber":
                                    return t("heading.bank.wire.intermediarybank.branchaccount.label");
                                case "intermediaryBankAddress":
                                    return t("heading.bank.wire.intermediarybank.bankaddress.label");
                                case "intermediaryBankOptionalReference":
                                    return t("heading.bank.wire.intermediarybank.optionalreference.label");
                                case "alias":
                                    return t("heading.accountalias.label");
                                default:
                                    throw new Error(`Field ${a} is not supported in add bank wire form!`)
                            }
                        }), [t]),
                        isMandatory: o,
                        disabled: !1
                    }
                }(a, n);
                return (0, c.jsx)(c.Fragment, {
                    children: r.map((a => (0, c.jsx)(o.q, {
                        fieldName: a,
                        method: i.Tn.BANK_WIRE,
                        customLabel: d(a),
                        isMandatory: u(a),
                        disabled: b,
                        variant: t
                    }, a)))
                })
            }
            var u = t(45215),
                b = t(30611),
                m = t(48231),
                f = t(83219),
                p = t(95637),
                A = t(76338),
                y = t(80824);

            function h({
                variant: a
            }) {
                const n = (0, u.GV)(f.xH),
                    t = (0, m.A)(),
                    {
                        t: r
                    } = (0, s.Bd)(),
                    {
                        textInputFields: d,
                        banksList: h,
                        getFieldHeaderI18n: k
                    } = function(a) {
                        const {
                            t: n
                        } = (0, s.Bd)(), t = (0, y.xW)(), r = t.watch(), o = (0, l.useMemo)((() => i.N6.slice(1, i.N6.length)), []);
                        let c = (0, l.useMemo)((() => []), []);
                        (0, l.useEffect)((() => {
                            var a;
                            "" === (null == (a = r[`${i.Tn.HKG_BANK_TRANSFER}`]) ? void 0 : a.bankId) && c.length > 0 && t.setValue(`${i.Tn.HKG_BANK_TRANSFER}.bankId`, c[0].value)
                        }), [t, c, r]), null != a && a.banks && (c = null == a ? void 0 : a.banks.map((a => {
                            var t, r;
                            return {
                                textKey: null != (t = n(a.number) + " -- " + n(a.configTranslationKeyId)) ? t : "",
                                value: null != (r = a.id) ? r : "",
                                disabled: !1
                            }
                        })));
                        const d = (0, l.useCallback)((a => {
                            switch (a) {
                                case "accountNumber":
                                    return n("heading.accountnumber.label");
                                case "accountName":
                                    return n("heading.accountname.label");
                                case "alias":
                                    return n("heading.accountalias.label");
                                default:
                                    return ""
                            }
                        }), [n]);
                        return {
                            textInputFields: o,
                            banksList: c,
                            getFieldHeaderI18n: d
                        }
                    }(n);
                return (0, c.jsxs)(c.Fragment, {
                    children: [(0, c.jsx)(b.FX, {
                        label: r("heading.bank.label"),
                        labelStyles: {
                            margin: "10px 0",
                            color: t.palette.grey[900],
                            display: "block"
                        },
                        labelTypography: a || p.dL.BODY_14_LIGHT_UP,
                        formControlStyles: {
                            width: "100%"
                        },
                        selectStyle: t.mixins.defaultSelectComponentStyle,
                        "data-test-id": "add-bank-field-bankId",
                        id: "add-bank-field-bankId",
                        items: h,
                        name: `${i.Tn.HKG_BANK_TRANSFER}.bankId`
                    }), d.map((n => (0, c.jsx)(o.q, {
                        variant: a,
                        fieldName: n,
                        customLabel: k(n),
                        method: i.Tn.HKG_BANK_TRANSFER,
                        labelRight: "accountNumber" === n ? (0, c.jsx)(A.jK, {}) : null
                    }, n)))]
                })
            }

            function k() {
                const {
                    getFieldHeaderI18n: a
                } = function() {
                    const {
                        t: a
                    } = (0, s.Bd)();
                    return {
                        getFieldHeaderI18n: (0, l.useCallback)((n => {
                            switch (n) {
                                case "bankName":
                                    return a("bankinfo.client.banksepa.bankname.label");
                                case "beneficiaryName":
                                    return a("bankinfo.client.banksepa.beneficiaryname.label");
                                case "beneficiaryAddress":
                                    return a("bankinfo.client.banksepa.beneficiaryaddress.label");
                                case "accountNumber":
                                    return a("bankinfo.client.banksepa.IBAN.label");
                                case "optionalReference":
                                    return a("bankinfo.client.banksepa.optionalreference.label");
                                case "bankAddress":
                                    return a("bankinfo.client.banksepa.bankaddress.label");
                                case "swift":
                                    return a("bankinfo.client.banksepa.swift.label");
                                case "nameOfBankBranch":
                                    return a("bankinfo.client.banksepa.branchname.label");
                                case "alias":
                                    return a("bankinfo.client.banksepa.alias.label");
                                default:
                                    return ""
                            }
                        }), [a])
                    }
                }();
                return (0, c.jsx)(c.Fragment, {
                    children: i.CB.map((n => (0, c.jsx)(o.q, {
                        fieldName: n,
                        method: i.Tn.BANK_SEPA,
                        customLabel: a(n)
                    }, n)))
                })
            }

            function N() {
                const {
                    t: a
                } = (0, s.Bd)(), n = (0, m.A)(), t = function(a) {
                    const {
                        t: n
                    } = (0, s.Bd)(), t = (0, y.xW)(), r = t.watch(), o = (0, l.useMemo)((() => {
                        var t;
                        return null != (t = null == a ? void 0 : a.jpnAccountType.map((a => ({
                            textKey: n(`accounttype.label.${a}`),
                            value: a,
                            disabled: !1
                        })))) ? t : []
                    }), [null == a ? void 0 : a.jpnAccountType, n]);
                    return (0, l.useEffect)((() => {
                        var a;
                        "" === (null == (a = r[`${i.Tn.JPY_ACH}`]) ? void 0 : a.accountType) && o.length > 0 && t.setValue(`${i.Tn.JPY_ACH}.accountType`, o[0].value)
                    }), [t, o, r]), o
                }((0, u.GV)(f.xH));
                return (0, c.jsxs)(c.Fragment, {
                    children: [(0, c.jsx)(o.q, {
                        fieldName: "bankName",
                        customLabel: a("bankinfo.client.jpnbanktransfer.bankname.label"),
                        method: i.Tn.JPY_ACH
                    }, "bankName"), (0, c.jsx)(o.q, {
                        fieldName: "branchName",
                        customLabel: a("bankinfo.client.jpnbanktransfer.branchname.label"),
                        method: i.Tn.JPY_ACH
                    }, "branchName"), (0, c.jsx)(o.q, {
                        fieldName: "accountNumber",
                        customLabel: a("bankinfo.client.jpnbanktransfer.accountnumber.label"),
                        method: i.Tn.JPY_ACH
                    }, "accountNumber"), (0, c.jsx)(b.FX, {
                        label: a("bankinfo.client.jpnbanktransfer.accounttype.label"),
                        labelStyles: {
                            margin: "10px 0",
                            color: n.palette.grey[900],
                            display: "block"
                        },
                        labelTypography: p.dL.BODY_14_LIGHT_UP,
                        formControlStyles: {
                            width: "100%"
                        },
                        selectStyle: n.mixins.defaultSelectComponentStyle,
                        "data-test-id": "add-bank-field-account-type",
                        id: "add-bank-field-account-type",
                        items: t,
                        name: `${i.Tn.JPY_ACH}.accountType`
                    }), (0, c.jsx)(o.q, {
                        fieldName: "accountName",
                        customLabel: a("bankinfo.client.jpnbanktransfer.accountname.label"),
                        method: i.Tn.JPY_ACH
                    }, "accountName"), (0, c.jsx)(o.q, {
                        fieldName: "alias",
                        customLabel: a("heading.accountalias.label"),
                        method: i.Tn.JPY_ACH
                    }, "alias")]
                })
            }

            function g() {
                const a = (0, u.GV)(f.xH),
                    n = (0, m.A)(),
                    {
                        t
                    } = (0, s.Bd)(),
                    {
                        textInputFields: r,
                        banksList: d,
                        getFieldHeaderI18n: A
                    } = function(a) {
                        const {
                            t: n
                        } = (0, s.Bd)(), t = (0, y.xW)(), r = t.watch(), o = (0, l.useMemo)((() => i.yF.slice(1, i.yF.length)), []);
                        let c = (0, l.useMemo)((() => []), []);
                        null != a && a.banks && (c = null == a ? void 0 : a.banks.map((a => {
                            var t, r;
                            return {
                                textKey: null != (t = n(a.number) + " -- " + n(a.configTranslationKeyId)) ? t : "",
                                value: null != (r = a.id) ? r : "",
                                disabled: !1
                            }
                        }))), (0, l.useEffect)((() => {
                            var a;
                            "" === (null == (a = r[`${i.Tn.PAN_BANK_TRANSFER}`]) ? void 0 : a.bankId) && c.length > 0 && t.setValue(`${i.Tn.PAN_BANK_TRANSFER}.bankId`, c[0].value)
                        }), [t, c, r]);
                        const d = (0, l.useCallback)((a => {
                            switch (a) {
                                case "accountNumber":
                                    return n("heading.accountnumber.label");
                                case "accountType":
                                    return n("heading.accounttype.label");
                                case "accountName":
                                    return n("heading.accountname.label");
                                case "alias":
                                    return n("heading.accountalias.label");
                                default:
                                    return ""
                            }
                        }), [n]);
                        return {
                            textInputFields: o,
                            banksList: c,
                            getFieldHeaderI18n: d
                        }
                    }(a);
                return (0, c.jsxs)(c.Fragment, {
                    children: [(0, c.jsx)(b.FX, {
                        label: t("heading.bank.label"),
                        labelStyles: {
                            margin: "10px 0",
                            color: n.palette.grey[900],
                            display: "block"
                        },
                        labelTypography: p.dL.BODY_14_LIGHT_UP,
                        formControlStyles: {
                            width: "100%"
                        },
                        selectStyle: n.mixins.defaultSelectComponentStyle,
                        "data-test-id": "add-bank-field-bankId",
                        id: "add-bank-field-bankId",
                        items: d,
                        name: `${i.Tn.PAN_BANK_TRANSFER}.bankId`
                    }), r.map((a => (0, c.jsx)(o.q, {
                        fieldName: a,
                        customLabel: A(a),
                        method: i.Tn.PAN_BANK_TRANSFER
                    }, a)))]
                })
            }

            function v() {
                const a = function() {
                    const {
                        t: a
                    } = (0, s.Bd)();
                    return (0, l.useCallback)((n => {
                        switch (n) {
                            case "accountBSB":
                                return a("heading.bsb.label");
                            case "accountNumber":
                                return a("heading.accountnumber.label");
                            case "accountName":
                                return a("heading.accountname.label");
                            case "alias":
                                return a("heading.accountalias.label");
                            default:
                                return ""
                        }
                    }), [a])
                }();
                return (0, c.jsx)(c.Fragment, {
                    children: i.UK.map((n => (0, c.jsx)(o.q, {
                        fieldName: n,
                        customLabel: a(n),
                        method: i.Tn.AUS_BANK_TRANSFER
                    }, n)))
                })
            }

            function T() {
                const a = function() {
                    const {
                        t: a
                    } = (0, s.Bd)();
                    return (0, l.useCallback)((n => {
                        switch (n) {
                            case "bankName":
                                return a("bankinfo.client.chebanktransfer.bankname.label");
                            case "accountBankClearingNumber":
                                return a("bankinfo.client.chebanktransfer.bankclearingnumber.label");
                            case "bankAddress":
                                return a("bankinfo.client.chebanktransfer.bankaddress.label");
                            case "accountNumber":
                                return a("bankinfo.client.chebanktransfer.IBAN.label");
                            case "swiftCode":
                                return a("bankinfo.client.chebanktransfer.swiftcode.label");
                            case "accountName":
                                return a("bankinfo.client.chebanktransfer.accountname.label");
                            case "alias":
                                return a("heading.accountalias.label");
                            default:
                                return ""
                        }
                    }), [a])
                }();
                return (0, c.jsx)(c.Fragment, {
                    children: i.vb.map((n => (0, c.jsx)(o.q, {
                        fieldName: n,
                        customLabel: a(n),
                        method: i.Tn.CHE_BANK_TRANSFER
                    }, n)))
                })
            }

            function R({
                methodSelected: a,
                selectedCurrency: n,
                countrySelected: t,
                variant: s
            }) {
                var o;
                const u = function(a, n, t) {
                    return (0, l.useMemo)((() => ({
                        [i.Tn.BANK_WIRE]: (0, c.jsx)(d, {
                            selectedCurrency: a,
                            countrySelected: n,
                            variant: t
                        }),
                        [i.Tn.HKG_BANK_TRANSFER]: (0, c.jsx)(h, {
                            variant: t
                        }),
                        [i.Tn.BANK_SEPA]: (0, c.jsx)(k, {}),
                        [i.Tn.JPY_ACH]: (0, c.jsx)(N, {}),
                        [i.Tn.PAN_BANK_TRANSFER]: (0, c.jsx)(g, {}),
                        [i.Tn.AUS_BANK_TRANSFER]: (0, c.jsx)(v, {}),
                        [i.Tn.CHE_BANK_TRANSFER]: (0, c.jsx)(T, {})
                    })), [a, n, t])
                }(n, t, s);
                return null != (o = u[a]) ? o : (0, c.jsx)(r.A, {})
            }
        },
        787: (a, n, t) => {
            t.d(n, {
                Tv: () => f
            });
            var r = t(7552),
                l = t(53731),
                i = t(54240),
                s = t(83219),
                o = t(45215),
                c = t(15909),
                d = t(99024),
                u = t(80824),
                b = t(60858),
                m = t(73441);

            function f({
                currency: a,
                userCurrentSubaccount: n,
                bankMetaData: t,
                onSuccess: f,
                isBankWireIntermediaryExpanded: h
            }) {
                const k = (0, o.jL)(),
                    {
                        t: N
                    } = (0, d.Bd)(),
                    [g, v] = (0, r.useState)(!1),
                    [T, R] = (0, r.useState)(null),
                    w = (0, o.GV)(c.$u),
                    _ = (0, r.useCallback)((a => {
                        switch (a) {
                            case i.Tn.SIGNET_BANK:
                            case i.Tn.GENERIC_BANK_TRANSFER:
                                return !0;
                            default:
                                return !1
                        }
                    }), []),
                    B = (0, r.useCallback)((a => a !== i.Tn.HKG_BANK_TRANSFER), []),
                    S = (0, r.useMemo)((() => {
                        if (null == t || !t.methods) throw new Error("Cannot resolve methods: bankMetaData is null");
                        return Object.values(t.methods).filter((n => !!n.ccy.find((n => n.value === a)))).map((a => {
                            var n;
                            return {
                                textKey: null != (n = N(`method.${a.value}`)) ? n : a.i18n,
                                value: a.value,
                                disabled: !1
                            }
                        }))
                    }), [t, a, N]),
                    C = (0, r.useMemo)((() => (0, s.f4)(S[0].value)), [S]),
                    E = (0, u.mN)({
                        defaultValues: Object.assign({}, {
                            ccy: a,
                            method: C,
                            country: "USA"
                        }, y(t, _)),
                        mode: "onChange"
                    }),
                    x = E.watch(),
                    F = x.method,
                    K = x.country;
                (0, r.useEffect)((() => {
                    R(null)
                }), [F]);
                const j = (0, r.useCallback)((a => {
                        switch (a) {
                            case i.Tn.BANK_WIRE:
                                return "wire";
                            case i.Tn.SIGNET_BANK:
                                return "signet";
                            case i.Tn.JPY_ACH:
                                return null;
                            default:
                                return "localach"
                        }
                    }), []),
                    {
                        requestWith2FA: I
                    } = (0, m.rA)(b.p.postAddBankAccount, (() => {
                        var a, t, r;
                        v(!1), k((0, s.p7)(null != (a = null == n ? void 0 : n.uuid) ? a : "")), k((0, s.Oy)(null != (t = null == n ? void 0 : n.uuid) ? t : "")), k((0, s.nA)(null != (r = null == n ? void 0 : n.uuid) ? r : "")), f()
                    }), (a => {
                        A(a, E, N, R), v(!1)
                    }), (() => {
                        v(!1)
                    })),
                    H = E.watch("method");
                (0, r.useEffect)((() => {
                    const a = null == w ? void 0 : w.verifyAccountType,
                        n = E.watch()[H];
                    H === i.Tn.BANK_WIRE && "personal" === a && null != w && w.firstName && null != w && w.lastName && (n.beneficiaryName = `${w.firstName.trim()} ${w.lastName.trim()}`), H === i.Tn.HKG_BANK_TRANSFER && "personal" === a && null != w && w.firstName && null != w && w.lastName && (n.accountName = `${w.firstName.trim()} ${w.lastName.trim()}`), H === i.Tn.BANK_WIRE && "company" === a && null != w && w.companyName && (n.beneficiaryName = `${w.companyName.trim()}`), "USA" === K ? (n.intermediaryBankAccountNumber = "", n.intermediaryBankName = "", n.intermediaryBankAddress = "", n.intermediaryBankSwift = "", n.intermediaryBankOptionalReference = "") : n.routingNumber = "", E.setValue(H, n)
                }), [w, H, K]);
                const M = (0, r.useMemo)((() => {
                    var a;
                    return [...null != (a = null == l.HH ? void 0 : l.HH.sort(((a, n) => a.country.localeCompare(n.country))).map((a => ({
                        textKey: `country.name.${a.code.toLowerCase()}`,
                        value: a.code,
                        disabled: !1
                    })))) ? a : []]
                }), []);
                return {
                    preselectedMethod: C,
                    onSubmit: (0, r.useCallback)((() => {
                        const t = E.watch()[H],
                            r = Object.assign({}, t, {
                                ccy: a,
                                country: K
                            });
                        v(!0), p(r, t, F, h);
                        const l = E.watch("method");
                        var i;
                        l && I({
                            paymentType: l,
                            data: Object.assign({}, r, {
                                accountGroupUuid: null != (i = null == n ? void 0 : n.uuid) ? i : ""
                            })
                        })
                    }), [a, K, E, h, H, F, I, null == n ? void 0 : n.uuid]),
                    form: E,
                    getFooterI18nString: j,
                    methodsAvailable: S,
                    formValues: x,
                    methodSelected: F,
                    isLoading: g,
                    isMethodWithDynamicFields: _,
                    generalError: T,
                    countrySelected: K,
                    isCountryFieldRequired: B,
                    countriesItems: M
                }
            }
            const p = (a, n, t, r) => {
                    const l = {
                        intermediaryBankAccountNumber: !0,
                        intermediaryBankAddress: !0,
                        intermediaryBankName: !0,
                        intermediaryBankSwift: !0
                    };
                    if (t === i.Tn.BANK_WIRE)
                        for (const i in n) "" === a[i] && (l[i] && !r || !l[i]) && (a[i] = null);
                    else
                        for (const i in n) "" === a[i] && (a[i] = null)
                },
                A = (a, n, t, r) => {
                    const l = a.data.error.errors,
                        {
                            i18n: i,
                            params: s
                        } = a.data.error;
                    l && Object.entries(l).forEach((([a, r]) => {
                        n.setError(`${n.watch().method}.${a}`, {
                            message: String(t([r.i18n, "validation.error.default.invalid.validator.message"], r.params))
                        })
                    })), r(i && s ? String(t([i, "exception.MegaException"], s)) : null)
                },
                y = (a, n) => {
                    if (a) return Object.entries(a.methods).reduce(((a, [t, r]) => {
                        const l = (0, s.f4)(t);
                        var o;
                        if (l) return a[l] = (a => {
                            let n;
                            return n = "string" == typeof a ? JSON.parse(a) : a, n.reduce(((a, n) => (a[n] = "", a)), {})
                        })(n(l) ? null != (o = r.inputFields) ? o : [] : (0, i.io)(l)), a;
                        throw new Error(`${t} is not supported!`)
                    }), {});
                    throw new Error("BankMetaData is null during fields resolving, form fields cannot be calculated")
                }
        },
        99471: (a, n, t) => {
            t.d(n, {
                z: () => u
            });
            var r = t(9524),
                l = t(45215),
                i = t(83219),
                s = t(53731),
                o = t(7552),
                c = t(77875),
                d = t(79433);

            function u(a, n, t, u) {
                const b = (0, l.jL)(),
                    [m, f] = (0, o.useState)(!0),
                    {
                        getMarginTradeInfo: p
                    } = (0, r.KU)(),
                    {
                        parsedConfig: A
                    } = (0, r.Qp)();
                (0, o.useEffect)((() => () => {
                    b((0, i.M9)(!1))
                }), [b]);
                const y = (0, o.useCallback)((async t => {
                    var r, l, o;
                    const d = null != (r = null == u ? void 0 : u.ownerProfile) ? r : a,
                        m = !s.el.isBrokerageEnabled(t, d) && ((null == a ? void 0 : a.tradeRestricted) || (null == u ? void 0 : u.tradeRestricted)),
                        f = c.N1.isUserVerified(d),
                        A = {
                            allowUnverifiedUsers: null == t ? void 0 : t.features.funds.deposit.coins.allowUnverifiedUsers,
                            enforceKYC: null == t ? void 0 : t.site.enforceKYC,
                            jurisdiction: (null == n ? void 0 : n.jurisdiction) || !1,
                            isTransferFundsEnabled: ((null == (l = t.features) || null == (l = l.trade) ? void 0 : l.enabled) || s.el.isBrokerageEnabled(t, d)) && !m && !(null != a && a.transferFundRestricted) && !(null != u && u.transferFundRestricted),
                            isDepositEnabled: !(null != d && d.depositRestricted || null != a && a.depositRestricted || null != u && u.depositRestricted),
                            isDepositFiatEnabled: !(null != d && d.depositFiatRestricted || null != a && a.depositFiatRestricted || null != u && u.depositFiatRestricted),
                            isDepositCryptoEnabled: !(null != d && d.depositCryptoRestricted || null != a && a.depositCryptoRestricted || null != u && u.depositCryptoRestricted),
                            isWithdrawalFiatEnabled: !(null != d && d.withdrawalFiatRestricted || null != a && a.withdrawalFiatRestricted || null != u && u.withdrawalFiatRestricted),
                            isVerified: f,
                            isWithdrawalEnabled: !(null != d && d.withdrawalRestricted || null != a && a.withdrawalRestricted || null != u && u.withdrawalRestricted),
                            isWithdrawalCryptoEnabled: !(null != d && d.withdrawalCryptoRestricted || null != a && a.withdrawalCryptoRestricted || null != u && u.withdrawalCryptoRestricted),
                            isWithdrawalUtilizedDisplayed: !(null == t || !t.features.funds.withdrawal.balance.utilized.enabled),
                            payoutAddBankDisable: !!t.site.payoutAddBankDisable,
                            isAmfEnabled: null == t || null == (o = t.features) || null == (o = o.accountMaintenanceFee) ? void 0 : o.enabled
                        };
                    await Promise.all([p(), b((0, i.RZ)(A))])
                }), [n, b, p, u, a]);
                (0, o.useEffect)((() => {
                    if (t) {
                        const a = (0, i.rZ)(t);
                        f(!(t && (Array.isArray(a) ? d.HR.subaccountHasAnyOfPermissions(u, a) : d.HR.subaccountHasPermission(u, a))))
                    } else f(!0)
                }), [t, u, y]);
                const {
                    loadingStatus: h,
                    themeConfig: k
                } = (0, r.bP)({
                    loadComponentConfig: y,
                    parsedConfig: A
                });
                return {
                    loadingStatus: h,
                    themeConfig: k,
                    isWidgetsMenuDisplayed: m
                }
            }
        },
        35181: (a, n, t) => {
            var r = t(94105);
            n.A = void 0;
            var l = r(t(33380)),
                i = t(69500),
                s = (0, l.default)((0, i.jsx)("path", {
                    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                }), "CheckCircle");
            n.A = s
        },
        37360: (a, n, t) => {
            var r = t(94105);
            n.A = void 0;
            var l = r(t(33380)),
                i = t(69500),
                s = (0, l.default)((0, i.jsx)("path", {
                    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1zm1-8h-2V7h2v2z"
                }), "InfoRounded");
            n.A = s
        },
        6458: (a, n, t) => {
            t.d(n, {
                A: () => A
            });
            var r = t(89209),
                l = t(90024),
                i = t(7552),
                s = t(45080),
                o = t(70799),
                c = t(51148),
                d = t(31049),
                u = t(85693);

            function b(a) {
                return (0, u.Ay)("MuiCardContent", a)
            }(0, t(33761).A)("MuiCardContent", ["root"]);
            var m = t(69500);
            const f = ["className", "component"],
                p = (0, c.Ay)("div", {
                    name: "MuiCardContent",
                    slot: "Root",
                    overridesResolver: (a, n) => n.root
                })((() => ({
                    padding: 16,
                    "&:last-child": {
                        paddingBottom: 24
                    }
                }))),
                A = i.forwardRef((function(a, n) {
                    const t = (0, d.A)({
                            props: a,
                            name: "MuiCardContent"
                        }),
                        {
                            className: i,
                            component: c = "div"
                        } = t,
                        u = (0, l.A)(t, f),
                        A = (0, r.A)({}, t, {
                            component: c
                        }),
                        y = (a => {
                            const {
                                classes: n
                            } = a;
                            return (0, o.A)({
                                root: ["root"]
                            }, b, n)
                        })(A);
                    return (0, m.jsx)(p, (0, r.A)({
                        as: c,
                        className: (0, s.A)(y.root, i),
                        ownerState: A,
                        ref: n
                    }, u))
                }))
        },
        22122: (a, n, t) => {
            t.d(n, {
                A: () => h
            });
            var r = t(90024),
                l = t(89209),
                i = t(7552),
                s = t(45080),
                o = t(70799),
                c = t(15560),
                d = t(31049),
                u = t(51148),
                b = t(85693);

            function m(a) {
                return (0, b.Ay)("MuiTable", a)
            }(0, t(33761).A)("MuiTable", ["root", "stickyHeader"]);
            var f = t(69500);
            const p = ["className", "component", "padding", "size", "stickyHeader"],
                A = (0, u.Ay)("table", {
                    name: "MuiTable",
                    slot: "Root",
                    overridesResolver: (a, n) => {
                        const {
                            ownerState: t
                        } = a;
                        return [n.root, t.stickyHeader && n.stickyHeader]
                    }
                })((({
                    theme: a,
                    ownerState: n
                }) => (0, l.A)({
                    display: "table",
                    width: "100%",
                    borderCollapse: "collapse",
                    borderSpacing: 0,
                    "& caption": (0, l.A)({}, a.typography.body2, {
                        padding: a.spacing(2),
                        color: (a.vars || a).palette.text.secondary,
                        textAlign: "left",
                        captionSide: "bottom"
                    })
                }, n.stickyHeader && {
                    borderCollapse: "separate"
                }))),
                y = "table",
                h = i.forwardRef((function(a, n) {
                    const t = (0, d.A)({
                            props: a,
                            name: "MuiTable"
                        }),
                        {
                            className: u,
                            component: b = y,
                            padding: h = "normal",
                            size: k = "medium",
                            stickyHeader: N = !1
                        } = t,
                        g = (0, r.A)(t, p),
                        v = (0, l.A)({}, t, {
                            component: b,
                            padding: h,
                            size: k,
                            stickyHeader: N
                        }),
                        T = (a => {
                            const {
                                classes: n,
                                stickyHeader: t
                            } = a, r = {
                                root: ["root", t && "stickyHeader"]
                            };
                            return (0, o.A)(r, m, n)
                        })(v),
                        R = i.useMemo((() => ({
                            padding: h,
                            size: k,
                            stickyHeader: N
                        })), [h, k, N]);
                    return (0, f.jsx)(c.A.Provider, {
                        value: R,
                        children: (0, f.jsx)(A, (0, l.A)({
                            as: b,
                            role: b === y ? null : "table",
                            ref: n,
                            className: (0, s.A)(T.root, u),
                            ownerState: v
                        }, g))
                    })
                }))
        },
        4629: (a, n, t) => {
            t.d(n, {
                A: () => k
            });
            var r = t(89209),
                l = t(90024),
                i = t(7552),
                s = t(45080),
                o = t(70799),
                c = t(70156),
                d = t(31049),
                u = t(51148),
                b = t(85693);

            function m(a) {
                return (0, b.Ay)("MuiTableBody", a)
            }(0, t(33761).A)("MuiTableBody", ["root"]);
            var f = t(69500);
            const p = ["className", "component"],
                A = (0, u.Ay)("tbody", {
                    name: "MuiTableBody",
                    slot: "Root",
                    overridesResolver: (a, n) => n.root
                })({
                    display: "table-row-group"
                }),
                y = {
                    variant: "body"
                },
                h = "tbody",
                k = i.forwardRef((function(a, n) {
                    const t = (0, d.A)({
                            props: a,
                            name: "MuiTableBody"
                        }),
                        {
                            className: i,
                            component: u = h
                        } = t,
                        b = (0, l.A)(t, p),
                        k = (0, r.A)({}, t, {
                            component: u
                        }),
                        N = (a => {
                            const {
                                classes: n
                            } = a;
                            return (0, o.A)({
                                root: ["root"]
                            }, m, n)
                        })(k);
                    return (0, f.jsx)(c.A.Provider, {
                        value: y,
                        children: (0, f.jsx)(A, (0, r.A)({
                            className: (0, s.A)(N.root, i),
                            as: u,
                            ref: n,
                            role: u === h ? null : "rowgroup",
                            ownerState: k
                        }, b))
                    })
                }))
        },
        69927: (a, n, t) => {
            t.d(n, {
                A: () => A
            });
            var r = t(89209),
                l = t(90024),
                i = t(7552),
                s = t(45080),
                o = t(70799),
                c = t(31049),
                d = t(51148),
                u = t(85693);

            function b(a) {
                return (0, u.Ay)("MuiTableContainer", a)
            }(0, t(33761).A)("MuiTableContainer", ["root"]);
            var m = t(69500);
            const f = ["className", "component"],
                p = (0, d.Ay)("div", {
                    name: "MuiTableContainer",
                    slot: "Root",
                    overridesResolver: (a, n) => n.root
                })({
                    width: "100%",
                    overflowX: "auto"
                }),
                A = i.forwardRef((function(a, n) {
                    const t = (0, c.A)({
                            props: a,
                            name: "MuiTableContainer"
                        }),
                        {
                            className: i,
                            component: d = "div"
                        } = t,
                        u = (0, l.A)(t, f),
                        A = (0, r.A)({}, t, {
                            component: d
                        }),
                        y = (a => {
                            const {
                                classes: n
                            } = a;
                            return (0, o.A)({
                                root: ["root"]
                            }, b, n)
                        })(A);
                    return (0, m.jsx)(p, (0, r.A)({
                        ref: n,
                        as: d,
                        className: (0, s.A)(y.root, i),
                        ownerState: A
                    }, u))
                }))
        }
    }
]);
//# sourceMappingURL=304.c89f6e33a16f14d8.js.map