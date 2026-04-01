try {
    ! function() {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            s = (new t.Error).stack;
        s && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[s] = "e279fe35-c691-4c75-80ca-5219b710987d", t._sentryDebugIdIdentifier = "sentry-dbid-e279fe35-c691-4c75-80ca-5219b710987d")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [17], {
        18291: (t, s, i) => {
            i.d(s, {
                m: () => a
            });
            var r = i(83417),
                n = i(47675),
                a = new class extends r.Q {
                    #t;
                    #e;
                    #s;
                    constructor() {
                        super(), this.#s = t => {
                            if (!n.S$ && window.addEventListener) {
                                const s = () => t();
                                return window.addEventListener("visibilitychange", s, !1), () => {
                                    window.removeEventListener("visibilitychange", s)
                                }
                            }
                        }
                    }
                    onSubscribe() {
                        this.#e || this.setEventListener(this.#s)
                    }
                    onUnsubscribe() {
                        this.hasListeners() || (this.#e?.(), this.#e = void 0)
                    }
                    setEventListener(t) {
                        this.#s = t, this.#e?.(), this.#e = t((t => {
                            "boolean" == typeof t ? this.setFocused(t) : this.onFocus()
                        }))
                    }
                    setFocused(t) {
                        this.#t !== t && (this.#t = t, this.onFocus())
                    }
                    onFocus() {
                        const t = this.isFocused();
                        this.listeners.forEach((s => {
                            s(t)
                        }))
                    }
                    isFocused() {
                        return "boolean" == typeof this.#t ? this.#t : "hidden" !== globalThis.document?.visibilityState
                    }
                }
        },
        39662: (t, s, i) => {
            i.d(s, {
                jG: () => n
            });
            var r = i(20054).Zq;
            var n = function() {
                let t = [],
                    s = 0,
                    i = t => {
                        t()
                    },
                    n = t => {
                        t()
                    },
                    a = r;
                const o = r => {
                    s ? t.push(r) : a((() => {
                        i(r)
                    }))
                };
                return {
                    batch: r => {
                        let o;
                        s++;
                        try {
                            o = r()
                        } finally {
                            s--, s || (() => {
                                const s = t;
                                t = [], s.length && a((() => {
                                    n((() => {
                                        s.forEach((t => {
                                            i(t)
                                        }))
                                    }))
                                }))
                            })()
                        }
                        return o
                    },
                    batchCalls: t => (...s) => {
                        o((() => {
                            t(...s)
                        }))
                    },
                    schedule: o,
                    setNotifyFunction: t => {
                        i = t
                    },
                    setBatchNotifyFunction: t => {
                        n = t
                    },
                    setScheduler: t => {
                        a = t
                    }
                }
            }()
        },
        93288: (t, s, i) => {
            i.d(s, {
                t: () => a
            });
            var r = i(83417),
                n = i(47675),
                a = new class extends r.Q {
                    #i = !0;
                    #e;
                    #s;
                    constructor() {
                        super(), this.#s = t => {
                            if (!n.S$ && window.addEventListener) {
                                const s = () => t(!0),
                                    i = () => t(!1);
                                return window.addEventListener("online", s, !1), window.addEventListener("offline", i, !1), () => {
                                    window.removeEventListener("online", s), window.removeEventListener("offline", i)
                                }
                            }
                        }
                    }
                    onSubscribe() {
                        this.#e || this.setEventListener(this.#s)
                    }
                    onUnsubscribe() {
                        this.hasListeners() || (this.#e?.(), this.#e = void 0)
                    }
                    setEventListener(t) {
                        this.#s = t, this.#e?.(), this.#e = t(this.setOnline.bind(this))
                    }
                    setOnline(t) {
                        this.#i !== t && (this.#i = t, this.listeners.forEach((s => {
                            s(t)
                        })))
                    }
                    isOnline() {
                        return this.#i
                    }
                }
        },
        57290: (t, s, i) => {
            i.d(s, {
                X: () => u,
                k: () => c
            });
            var r = i(47675),
                n = i(39662),
                a = i(74815),
                o = i(15127),
                u = class extends o.k {
                    #r;
                    #n;
                    #a;
                    #o;
                    #u;
                    #c;
                    #h;
                    constructor(t) {
                        super(), this.#h = !1, this.#c = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#o = t.client, this.#a = this.#o.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#r = h(this.options), this.state = t.state ?? this.#r, this.scheduleGc()
                    }
                    get meta() {
                        return this.options.meta
                    }
                    get promise() {
                        return this.#u?.promise
                    }
                    setOptions(t) {
                        if (this.options = {
                                ...this.#c,
                                ...t
                            }, this.updateGcTime(this.options.gcTime), this.state && void 0 === this.state.data) {
                            const t = h(this.options);
                            void 0 !== t.data && (this.setData(t.data, {
                                updatedAt: t.dataUpdatedAt,
                                manual: !0
                            }), this.#r = t)
                        }
                    }
                    optionalRemove() {
                        this.observers.length || "idle" !== this.state.fetchStatus || this.#a.remove(this)
                    }
                    setData(t, s) {
                        const i = (0, r.pl)(this.state.data, t, this.options);
                        return this.#l({
                            data: i,
                            type: "success",
                            dataUpdatedAt: s?.updatedAt,
                            manual: s?.manual
                        }), i
                    }
                    setState(t, s) {
                        this.#l({
                            type: "setState",
                            state: t,
                            setStateOptions: s
                        })
                    }
                    cancel(t) {
                        const s = this.#u?.promise;
                        return this.#u?.cancel(t), s ? s.then(r.lQ).catch(r.lQ) : Promise.resolve()
                    }
                    destroy() {
                        super.destroy(), this.cancel({
                            silent: !0
                        })
                    }
                    reset() {
                        this.destroy(), this.setState(this.#r)
                    }
                    isActive() {
                        return this.observers.some((t => !1 !== (0, r.Eh)(t.options.enabled, this)))
                    }
                    isDisabled() {
                        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === r.hT || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
                    }
                    isStatic() {
                        return this.getObserversCount() > 0 && this.observers.some((t => "static" === (0, r.d2)(t.options.staleTime, this)))
                    }
                    isStale() {
                        return this.getObserversCount() > 0 ? this.observers.some((t => t.getCurrentResult().isStale)) : void 0 === this.state.data || this.state.isInvalidated
                    }
                    isStaleByTime(t = 0) {
                        return void 0 === this.state.data || "static" !== t && (!!this.state.isInvalidated || !(0, r.j3)(this.state.dataUpdatedAt, t))
                    }
                    onFocus() {
                        const t = this.observers.find((t => t.shouldFetchOnWindowFocus()));
                        t?.refetch({
                            cancelRefetch: !1
                        }), this.#u?.continue()
                    }
                    onOnline() {
                        const t = this.observers.find((t => t.shouldFetchOnReconnect()));
                        t?.refetch({
                            cancelRefetch: !1
                        }), this.#u?.continue()
                    }
                    addObserver(t) {
                        this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), this.#a.notify({
                            type: "observerAdded",
                            query: this,
                            observer: t
                        }))
                    }
                    removeObserver(t) {
                        this.observers.includes(t) && (this.observers = this.observers.filter((s => s !== t)), this.observers.length || (this.#u && (this.#h ? this.#u.cancel({
                            revert: !0
                        }) : this.#u.cancelRetry()), this.scheduleGc()), this.#a.notify({
                            type: "observerRemoved",
                            query: this,
                            observer: t
                        }))
                    }
                    getObserversCount() {
                        return this.observers.length
                    }
                    invalidate() {
                        this.state.isInvalidated || this.#l({
                            type: "invalidate"
                        })
                    }
                    async fetch(t, s) {
                        if ("idle" !== this.state.fetchStatus && "rejected" !== this.#u?.status())
                            if (void 0 !== this.state.data && s?.cancelRefetch) this.cancel({
                                silent: !0
                            });
                            else if (this.#u) return this.#u.continueRetry(), this.#u.promise;
                        if (t && this.setOptions(t), !this.options.queryFn) {
                            const t = this.observers.find((t => t.options.queryFn));
                            t && this.setOptions(t.options)
                        }
                        const i = new AbortController,
                            n = t => {
                                Object.defineProperty(t, "signal", {
                                    enumerable: !0,
                                    get: () => (this.#h = !0, i.signal)
                                })
                            },
                            o = () => {
                                const t = (0, r.ZM)(this.options, s),
                                    i = (() => {
                                        const t = {
                                            client: this.#o,
                                            queryKey: this.queryKey,
                                            meta: this.meta
                                        };
                                        return n(t), t
                                    })();
                                return this.#h = !1, this.options.persister ? this.options.persister(t, i, this) : t(i)
                            },
                            u = (() => {
                                const t = {
                                    fetchOptions: s,
                                    options: this.options,
                                    queryKey: this.queryKey,
                                    client: this.#o,
                                    state: this.state,
                                    fetchFn: o
                                };
                                return n(t), t
                            })();
                        this.options.behavior?.onFetch(u, this), this.#n = this.state, "idle" !== this.state.fetchStatus && this.state.fetchMeta === u.fetchOptions?.meta || this.#l({
                            type: "fetch",
                            meta: u.fetchOptions?.meta
                        }), this.#u = (0, a.II)({
                            initialPromise: s?.initialPromise,
                            fn: u.fetchFn,
                            onCancel: t => {
                                t instanceof a.cc && t.revert && this.setState({
                                    ...this.#n,
                                    fetchStatus: "idle"
                                }), i.abort()
                            },
                            onFail: (t, s) => {
                                this.#l({
                                    type: "failed",
                                    failureCount: t,
                                    error: s
                                })
                            },
                            onPause: () => {
                                this.#l({
                                    type: "pause"
                                })
                            },
                            onContinue: () => {
                                this.#l({
                                    type: "continue"
                                })
                            },
                            retry: u.options.retry,
                            retryDelay: u.options.retryDelay,
                            networkMode: u.options.networkMode,
                            canRun: () => !0
                        });
                        try {
                            const t = await this.#u.start();
                            if (void 0 === t) throw new Error(`${this.queryHash} data is undefined`);
                            return this.setData(t), this.#a.config.onSuccess?.(t, this), this.#a.config.onSettled?.(t, this.state.error, this), t
                        } catch (c) {
                            if (c instanceof a.cc) {
                                if (c.silent) return this.#u.promise;
                                if (c.revert) {
                                    if (void 0 === this.state.data) throw c;
                                    return this.state.data
                                }
                            }
                            throw this.#l({
                                type: "error",
                                error: c
                            }), this.#a.config.onError?.(c, this), this.#a.config.onSettled?.(this.state.data, c, this), c
                        } finally {
                            this.scheduleGc()
                        }
                    }
                    #l(t) {
                        this.state = (s => {
                            switch (t.type) {
                                case "failed":
                                    return {
                                        ...s, fetchFailureCount: t.failureCount, fetchFailureReason: t.error
                                    };
                                case "pause":
                                    return {
                                        ...s, fetchStatus: "paused"
                                    };
                                case "continue":
                                    return {
                                        ...s, fetchStatus: "fetching"
                                    };
                                case "fetch":
                                    return {
                                        ...s, ...c(s.data, this.options), fetchMeta: t.meta ?? null
                                    };
                                case "success":
                                    const i = {
                                        ...s,
                                        data: t.data,
                                        dataUpdateCount: s.dataUpdateCount + 1,
                                        dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                                        error: null,
                                        isInvalidated: !1,
                                        status: "success",
                                        ...!t.manual && {
                                            fetchStatus: "idle",
                                            fetchFailureCount: 0,
                                            fetchFailureReason: null
                                        }
                                    };
                                    return this.#n = t.manual ? i : void 0, i;
                                case "error":
                                    const r = t.error;
                                    return {
                                        ...s, error: r, errorUpdateCount: s.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: s.fetchFailureCount + 1, fetchFailureReason: r, fetchStatus: "idle", status: "error"
                                    };
                                case "invalidate":
                                    return {
                                        ...s, isInvalidated: !0
                                    };
                                case "setState":
                                    return {
                                        ...s, ...t.state
                                    }
                            }
                        })(this.state), n.jG.batch((() => {
                            this.observers.forEach((t => {
                                t.onQueryUpdate()
                            })), this.#a.notify({
                                query: this,
                                type: "updated",
                                action: t
                            })
                        }))
                    }
                };

            function c(t, s) {
                return {
                    fetchFailureCount: 0,
                    fetchFailureReason: null,
                    fetchStatus: (0, a.v_)(s.networkMode) ? "fetching" : "paused",
                    ...void 0 === t && {
                        error: null,
                        status: "pending"
                    }
                }
            }

            function h(t) {
                const s = "function" == typeof t.initialData ? t.initialData() : t.initialData,
                    i = void 0 !== s,
                    r = i ? "function" == typeof t.initialDataUpdatedAt ? t.initialDataUpdatedAt() : t.initialDataUpdatedAt : 0;
                return {
                    data: s,
                    dataUpdateCount: 0,
                    dataUpdatedAt: i ? r ?? Date.now() : 0,
                    error: null,
                    errorUpdateCount: 0,
                    errorUpdatedAt: 0,
                    fetchFailureCount: 0,
                    fetchFailureReason: null,
                    fetchMeta: null,
                    isInvalidated: !1,
                    status: i ? "success" : "pending",
                    fetchStatus: "idle"
                }
            }
        },
        53008: (t, s, i) => {
            i.d(s, {
                E: () => g
            });
            var r = i(47675),
                n = i(57290),
                a = i(39662),
                o = i(83417),
                u = class extends o.Q {
                    constructor(t = {}) {
                        super(), this.config = t, this.#d = new Map
                    }
                    #d;
                    build(t, s, i) {
                        const a = s.queryKey,
                            o = s.queryHash ?? (0, r.F$)(a, s);
                        let u = this.get(o);
                        return u || (u = new n.X({
                            client: t,
                            queryKey: a,
                            queryHash: o,
                            options: t.defaultQueryOptions(s),
                            state: i,
                            defaultOptions: t.getQueryDefaults(a)
                        }), this.add(u)), u
                    }
                    add(t) {
                        this.#d.has(t.queryHash) || (this.#d.set(t.queryHash, t), this.notify({
                            type: "added",
                            query: t
                        }))
                    }
                    remove(t) {
                        const s = this.#d.get(t.queryHash);
                        s && (t.destroy(), s === t && this.#d.delete(t.queryHash), this.notify({
                            type: "removed",
                            query: t
                        }))
                    }
                    clear() {
                        a.jG.batch((() => {
                            this.getAll().forEach((t => {
                                this.remove(t)
                            }))
                        }))
                    }
                    get(t) {
                        return this.#d.get(t)
                    }
                    getAll() {
                        return [...this.#d.values()]
                    }
                    find(t) {
                        const s = {
                            exact: !0,
                            ...t
                        };
                        return this.getAll().find((t => (0, r.MK)(s, t)))
                    }
                    findAll(t = {}) {
                        const s = this.getAll();
                        return Object.keys(t).length > 0 ? s.filter((s => (0, r.MK)(t, s))) : s
                    }
                    notify(t) {
                        a.jG.batch((() => {
                            this.listeners.forEach((s => {
                                s(t)
                            }))
                        }))
                    }
                    onFocus() {
                        a.jG.batch((() => {
                            this.getAll().forEach((t => {
                                t.onFocus()
                            }))
                        }))
                    }
                    onOnline() {
                        a.jG.batch((() => {
                            this.getAll().forEach((t => {
                                t.onOnline()
                            }))
                        }))
                    }
                },
                c = i(15127),
                h = i(74815),
                l = class extends c.k {
                    #o;
                    #f;
                    #p;
                    #u;
                    constructor(t) {
                        super(), this.#o = t.client, this.mutationId = t.mutationId, this.#p = t.mutationCache, this.#f = [], this.state = t.state || {
                            context: void 0,
                            data: void 0,
                            error: null,
                            failureCount: 0,
                            failureReason: null,
                            isPaused: !1,
                            status: "idle",
                            variables: void 0,
                            submittedAt: 0
                        }, this.setOptions(t.options), this.scheduleGc()
                    }
                    setOptions(t) {
                        this.options = t, this.updateGcTime(this.options.gcTime)
                    }
                    get meta() {
                        return this.options.meta
                    }
                    addObserver(t) {
                        this.#f.includes(t) || (this.#f.push(t), this.clearGcTimeout(), this.#p.notify({
                            type: "observerAdded",
                            mutation: this,
                            observer: t
                        }))
                    }
                    removeObserver(t) {
                        this.#f = this.#f.filter((s => s !== t)), this.scheduleGc(), this.#p.notify({
                            type: "observerRemoved",
                            mutation: this,
                            observer: t
                        })
                    }
                    optionalRemove() {
                        this.#f.length || ("pending" === this.state.status ? this.scheduleGc() : this.#p.remove(this))
                    }
                    continue () {
                        return this.#u?.continue() ?? this.execute(this.state.variables)
                    }
                    async execute(t) {
                        const s = () => {
                                this.#l({
                                    type: "continue"
                                })
                            },
                            i = {
                                client: this.#o,
                                meta: this.options.meta,
                                mutationKey: this.options.mutationKey
                            };
                        this.#u = (0, h.II)({
                            fn: () => this.options.mutationFn ? this.options.mutationFn(t, i) : Promise.reject(new Error("No mutationFn found")),
                            onFail: (t, s) => {
                                this.#l({
                                    type: "failed",
                                    failureCount: t,
                                    error: s
                                })
                            },
                            onPause: () => {
                                this.#l({
                                    type: "pause"
                                })
                            },
                            onContinue: s,
                            retry: this.options.retry ?? 0,
                            retryDelay: this.options.retryDelay,
                            networkMode: this.options.networkMode,
                            canRun: () => this.#p.canRun(this)
                        });
                        const r = "pending" === this.state.status,
                            n = !this.#u.canStart();
                        try {
                            if (r) s();
                            else {
                                this.#l({
                                    type: "pending",
                                    variables: t,
                                    isPaused: n
                                }), await (this.#p.config.onMutate?.(t, this, i));
                                const s = await (this.options.onMutate?.(t, i));
                                s !== this.state.context && this.#l({
                                    type: "pending",
                                    context: s,
                                    variables: t,
                                    isPaused: n
                                })
                            }
                            const a = await this.#u.start();
                            return await (this.#p.config.onSuccess?.(a, t, this.state.context, this, i)), await (this.options.onSuccess?.(a, t, this.state.context, i)), await (this.#p.config.onSettled?.(a, null, this.state.variables, this.state.context, this, i)), await (this.options.onSettled?.(a, null, t, this.state.context, i)), this.#l({
                                type: "success",
                                data: a
                            }), a
                        } catch (a) {
                            try {
                                throw await (this.#p.config.onError?.(a, t, this.state.context, this, i)), await (this.options.onError?.(a, t, this.state.context, i)), await (this.#p.config.onSettled?.(void 0, a, this.state.variables, this.state.context, this, i)), await (this.options.onSettled?.(void 0, a, t, this.state.context, i)), a
                            } finally {
                                this.#l({
                                    type: "error",
                                    error: a
                                })
                            }
                        } finally {
                            this.#p.runNext(this)
                        }
                    }
                    #l(t) {
                        this.state = (s => {
                            switch (t.type) {
                                case "failed":
                                    return {
                                        ...s, failureCount: t.failureCount, failureReason: t.error
                                    };
                                case "pause":
                                    return {
                                        ...s, isPaused: !0
                                    };
                                case "continue":
                                    return {
                                        ...s, isPaused: !1
                                    };
                                case "pending":
                                    return {
                                        ...s, context: t.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: t.isPaused, status: "pending", variables: t.variables, submittedAt: Date.now()
                                    };
                                case "success":
                                    return {
                                        ...s, data: t.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: !1
                                    };
                                case "error":
                                    return {
                                        ...s, data: void 0, error: t.error, failureCount: s.failureCount + 1, failureReason: t.error, isPaused: !1, status: "error"
                                    }
                            }
                        })(this.state), a.jG.batch((() => {
                            this.#f.forEach((s => {
                                s.onMutationUpdate(t)
                            })), this.#p.notify({
                                mutation: this,
                                type: "updated",
                                action: t
                            })
                        }))
                    }
                };
            var d = class extends o.Q {
                constructor(t = {}) {
                    super(), this.config = t, this.#y = new Set, this.#m = new Map, this.#v = 0
                }
                #y;
                #m;
                #v;
                build(t, s, i) {
                    const r = new l({
                        client: t,
                        mutationCache: this,
                        mutationId: ++this.#v,
                        options: t.defaultMutationOptions(s),
                        state: i
                    });
                    return this.add(r), r
                }
                add(t) {
                    this.#y.add(t);
                    const s = f(t);
                    if ("string" == typeof s) {
                        const i = this.#m.get(s);
                        i ? i.push(t) : this.#m.set(s, [t])
                    }
                    this.notify({
                        type: "added",
                        mutation: t
                    })
                }
                remove(t) {
                    if (this.#y.delete(t)) {
                        const s = f(t);
                        if ("string" == typeof s) {
                            const i = this.#m.get(s);
                            if (i)
                                if (i.length > 1) {
                                    const s = i.indexOf(t); - 1 !== s && i.splice(s, 1)
                                } else i[0] === t && this.#m.delete(s)
                        }
                    }
                    this.notify({
                        type: "removed",
                        mutation: t
                    })
                }
                canRun(t) {
                    const s = f(t);
                    if ("string" == typeof s) {
                        const i = this.#m.get(s),
                            r = i?.find((t => "pending" === t.state.status));
                        return !r || r === t
                    }
                    return !0
                }
                runNext(t) {
                    const s = f(t);
                    if ("string" == typeof s) {
                        const i = this.#m.get(s)?.find((s => s !== t && s.state.isPaused));
                        return i?.continue() ?? Promise.resolve()
                    }
                    return Promise.resolve()
                }
                clear() {
                    a.jG.batch((() => {
                        this.#y.forEach((t => {
                            this.notify({
                                type: "removed",
                                mutation: t
                            })
                        })), this.#y.clear(), this.#m.clear()
                    }))
                }
                getAll() {
                    return Array.from(this.#y)
                }
                find(t) {
                    const s = {
                        exact: !0,
                        ...t
                    };
                    return this.getAll().find((t => (0, r.nJ)(s, t)))
                }
                findAll(t = {}) {
                    return this.getAll().filter((s => (0, r.nJ)(t, s)))
                }
                notify(t) {
                    a.jG.batch((() => {
                        this.listeners.forEach((s => {
                            s(t)
                        }))
                    }))
                }
                resumePausedMutations() {
                    const t = this.getAll().filter((t => t.state.isPaused));
                    return a.jG.batch((() => Promise.all(t.map((t => t.continue().catch(r.lQ))))))
                }
            };

            function f(t) {
                return t.options.scope?.id
            }
            var p = i(18291),
                y = i(93288);

            function m(t) {
                return {
                    onFetch: (s, i) => {
                        const n = s.options,
                            a = s.fetchOptions?.meta?.fetchMore?.direction,
                            o = s.state.data?.pages || [],
                            u = s.state.data?.pageParams || [];
                        let c = {
                                pages: [],
                                pageParams: []
                            },
                            h = 0;
                        const l = async () => {
                            let i = !1;
                            const l = (0, r.ZM)(s.options, s.fetchOptions),
                                d = async (t, n, a) => {
                                    if (i) return Promise.reject();
                                    if (null == n && t.pages.length) return Promise.resolve(t);
                                    const o = (() => {
                                            const t = {
                                                client: s.client,
                                                queryKey: s.queryKey,
                                                pageParam: n,
                                                direction: a ? "backward" : "forward",
                                                meta: s.options.meta
                                            };
                                            var r;
                                            return r = t, Object.defineProperty(r, "signal", {
                                                enumerable: !0,
                                                get: () => (s.signal.aborted ? i = !0 : s.signal.addEventListener("abort", (() => {
                                                    i = !0
                                                })), s.signal)
                                            }), t
                                        })(),
                                        u = await l(o),
                                        {
                                            maxPages: c
                                        } = s.options,
                                        h = a ? r.ZZ : r.y9;
                                    return {
                                        pages: h(t.pages, u, c),
                                        pageParams: h(t.pageParams, n, c)
                                    }
                                };
                            if (a && o.length) {
                                const t = "backward" === a,
                                    s = {
                                        pages: o,
                                        pageParams: u
                                    },
                                    i = (t ? b : v)(n, s);
                                c = await d(s, i, t)
                            } else {
                                const s = t ?? o.length;
                                do {
                                    const t = 0 === h ? u[0] ?? n.initialPageParam : v(n, c);
                                    if (h > 0 && null == t) break;
                                    c = await d(c, t), h++
                                } while (h < s)
                            }
                            return c
                        };
                        s.options.persister ? s.fetchFn = () => s.options.persister?.(l, {
                            client: s.client,
                            queryKey: s.queryKey,
                            meta: s.options.meta,
                            signal: s.signal
                        }, i) : s.fetchFn = l
                    }
                }
            }

            function v(t, {
                pages: s,
                pageParams: i
            }) {
                const r = s.length - 1;
                return s.length > 0 ? t.getNextPageParam(s[r], s, i[r], i) : void 0
            }

            function b(t, {
                pages: s,
                pageParams: i
            }) {
                return s.length > 0 ? t.getPreviousPageParam?.(s[0], s, i[0], i) : void 0
            }
            var g = class {
                #b;
                #p;
                #c;
                #g;
                #C;
                #O;
                #w;
                #R;
                constructor(t = {}) {
                    this.#b = t.queryCache || new u, this.#p = t.mutationCache || new d, this.#c = t.defaultOptions || {}, this.#g = new Map, this.#C = new Map, this.#O = 0
                }
                mount() {
                    this.#O++, 1 === this.#O && (this.#w = p.m.subscribe((async t => {
                        t && (await this.resumePausedMutations(), this.#b.onFocus())
                    })), this.#R = y.t.subscribe((async t => {
                        t && (await this.resumePausedMutations(), this.#b.onOnline())
                    })))
                }
                unmount() {
                    this.#O--, 0 === this.#O && (this.#w?.(), this.#w = void 0, this.#R?.(), this.#R = void 0)
                }
                isFetching(t) {
                    return this.#b.findAll({
                        ...t,
                        fetchStatus: "fetching"
                    }).length
                }
                isMutating(t) {
                    return this.#p.findAll({
                        ...t,
                        status: "pending"
                    }).length
                }
                getQueryData(t) {
                    const s = this.defaultQueryOptions({
                        queryKey: t
                    });
                    return this.#b.get(s.queryHash)?.state.data
                }
                ensureQueryData(t) {
                    const s = this.defaultQueryOptions(t),
                        i = this.#b.build(this, s),
                        n = i.state.data;
                    return void 0 === n ? this.fetchQuery(t) : (t.revalidateIfStale && i.isStaleByTime((0, r.d2)(s.staleTime, i)) && this.prefetchQuery(s), Promise.resolve(n))
                }
                getQueriesData(t) {
                    return this.#b.findAll(t).map((({
                        queryKey: t,
                        state: s
                    }) => [t, s.data]))
                }
                setQueryData(t, s, i) {
                    const n = this.defaultQueryOptions({
                            queryKey: t
                        }),
                        a = this.#b.get(n.queryHash),
                        o = a?.state.data,
                        u = (0, r.Zw)(s, o);
                    if (void 0 !== u) return this.#b.build(this, n).setData(u, {
                        ...i,
                        manual: !0
                    })
                }
                setQueriesData(t, s, i) {
                    return a.jG.batch((() => this.#b.findAll(t).map((({
                        queryKey: t
                    }) => [t, this.setQueryData(t, s, i)]))))
                }
                getQueryState(t) {
                    const s = this.defaultQueryOptions({
                        queryKey: t
                    });
                    return this.#b.get(s.queryHash)?.state
                }
                removeQueries(t) {
                    const s = this.#b;
                    a.jG.batch((() => {
                        s.findAll(t).forEach((t => {
                            s.remove(t)
                        }))
                    }))
                }
                resetQueries(t, s) {
                    const i = this.#b;
                    return a.jG.batch((() => (i.findAll(t).forEach((t => {
                        t.reset()
                    })), this.refetchQueries({
                        type: "active",
                        ...t
                    }, s))))
                }
                cancelQueries(t, s = {}) {
                    const i = {
                            revert: !0,
                            ...s
                        },
                        n = a.jG.batch((() => this.#b.findAll(t).map((t => t.cancel(i)))));
                    return Promise.all(n).then(r.lQ).catch(r.lQ)
                }
                invalidateQueries(t, s = {}) {
                    return a.jG.batch((() => (this.#b.findAll(t).forEach((t => {
                        t.invalidate()
                    })), "none" === t?.refetchType ? Promise.resolve() : this.refetchQueries({
                        ...t,
                        type: t?.refetchType ?? t?.type ?? "active"
                    }, s))))
                }
                refetchQueries(t, s = {}) {
                    const i = {
                            ...s,
                            cancelRefetch: s.cancelRefetch ?? !0
                        },
                        n = a.jG.batch((() => this.#b.findAll(t).filter((t => !t.isDisabled() && !t.isStatic())).map((t => {
                            let s = t.fetch(void 0, i);
                            return i.throwOnError || (s = s.catch(r.lQ)), "paused" === t.state.fetchStatus ? Promise.resolve() : s
                        }))));
                    return Promise.all(n).then(r.lQ)
                }
                fetchQuery(t) {
                    const s = this.defaultQueryOptions(t);
                    void 0 === s.retry && (s.retry = !1);
                    const i = this.#b.build(this, s);
                    return i.isStaleByTime((0, r.d2)(s.staleTime, i)) ? i.fetch(s) : Promise.resolve(i.state.data)
                }
                prefetchQuery(t) {
                    return this.fetchQuery(t).then(r.lQ).catch(r.lQ)
                }
                fetchInfiniteQuery(t) {
                    return t.behavior = m(t.pages), this.fetchQuery(t)
                }
                prefetchInfiniteQuery(t) {
                    return this.fetchInfiniteQuery(t).then(r.lQ).catch(r.lQ)
                }
                ensureInfiniteQueryData(t) {
                    return t.behavior = m(t.pages), this.ensureQueryData(t)
                }
                resumePausedMutations() {
                    return y.t.isOnline() ? this.#p.resumePausedMutations() : Promise.resolve()
                }
                getQueryCache() {
                    return this.#b
                }
                getMutationCache() {
                    return this.#p
                }
                getDefaultOptions() {
                    return this.#c
                }
                setDefaultOptions(t) {
                    this.#c = t
                }
                setQueryDefaults(t, s) {
                    this.#g.set((0, r.EN)(t), {
                        queryKey: t,
                        defaultOptions: s
                    })
                }
                getQueryDefaults(t) {
                    const s = [...this.#g.values()],
                        i = {};
                    return s.forEach((s => {
                        (0, r.Cp)(t, s.queryKey) && Object.assign(i, s.defaultOptions)
                    })), i
                }
                setMutationDefaults(t, s) {
                    this.#C.set((0, r.EN)(t), {
                        mutationKey: t,
                        defaultOptions: s
                    })
                }
                getMutationDefaults(t) {
                    const s = [...this.#C.values()],
                        i = {};
                    return s.forEach((s => {
                        (0, r.Cp)(t, s.mutationKey) && Object.assign(i, s.defaultOptions)
                    })), i
                }
                defaultQueryOptions(t) {
                    if (t._defaulted) return t;
                    const s = {
                        ...this.#c.queries,
                        ...this.getQueryDefaults(t.queryKey),
                        ...t,
                        _defaulted: !0
                    };
                    return s.queryHash || (s.queryHash = (0, r.F$)(s.queryKey, s)), void 0 === s.refetchOnReconnect && (s.refetchOnReconnect = "always" !== s.networkMode), void 0 === s.throwOnError && (s.throwOnError = !!s.suspense), !s.networkMode && s.persister && (s.networkMode = "offlineFirst"), s.queryFn === r.hT && (s.enabled = !1), s
                }
                defaultMutationOptions(t) {
                    return t?._defaulted ? t : {
                        ...this.#c.mutations,
                        ...t?.mutationKey && this.getMutationDefaults(t.mutationKey),
                        ...t,
                        _defaulted: !0
                    }
                }
                clear() {
                    this.#b.clear(), this.#p.clear()
                }
            }
        },
        15127: (t, s, i) => {
            i.d(s, {
                k: () => a
            });
            var r = i(20054),
                n = i(47675),
                a = class {
                    #Q;
                    destroy() {
                        this.clearGcTimeout()
                    }
                    scheduleGc() {
                        this.clearGcTimeout(), (0, n.gn)(this.gcTime) && (this.#Q = r.zs.setTimeout((() => {
                            this.optionalRemove()
                        }), this.gcTime))
                    }
                    updateGcTime(t) {
                        this.gcTime = Math.max(this.gcTime || 0, t ?? (n.S$ ? 1 / 0 : 3e5))
                    }
                    clearGcTimeout() {
                        this.#Q && (r.zs.clearTimeout(this.#Q), this.#Q = void 0)
                    }
                }
        },
        74815: (t, s, i) => {
            i.d(s, {
                II: () => l,
                cc: () => h,
                v_: () => c
            });
            var r = i(18291),
                n = i(93288),
                a = i(22719),
                o = i(47675);

            function u(t) {
                return Math.min(1e3 * 2 ** t, 3e4)
            }

            function c(t) {
                return "online" !== (t ?? "online") || n.t.isOnline()
            }
            var h = class extends Error {
                constructor(t) {
                    super("CancelledError"), this.revert = t?.revert, this.silent = t?.silent
                }
            };

            function l(t) {
                let s, i = !1,
                    l = 0;
                const d = (0, a.T)(),
                    f = () => "pending" !== d.status,
                    p = () => r.m.isFocused() && ("always" === t.networkMode || n.t.isOnline()) && t.canRun(),
                    y = () => c(t.networkMode) && t.canRun(),
                    m = t => {
                        f() || (s?.(), d.resolve(t))
                    },
                    v = t => {
                        f() || (s?.(), d.reject(t))
                    },
                    b = () => new Promise((i => {
                        s = t => {
                            (f() || p()) && i(t)
                        }, t.onPause?.()
                    })).then((() => {
                        s = void 0, f() || t.onContinue?.()
                    })),
                    g = () => {
                        if (f()) return;
                        let s;
                        const r = 0 === l ? t.initialPromise : void 0;
                        try {
                            s = r ?? t.fn()
                        } catch (n) {
                            s = Promise.reject(n)
                        }
                        Promise.resolve(s).then(m).catch((s => {
                            if (f()) return;
                            const r = t.retry ?? (o.S$ ? 0 : 3),
                                n = t.retryDelay ?? u,
                                a = "function" == typeof n ? n(l, s) : n,
                                c = !0 === r || "number" == typeof r && l < r || "function" == typeof r && r(l, s);
                            !i && c ? (l++, t.onFail?.(l, s), (0, o.yy)(a).then((() => p() ? void 0 : b())).then((() => {
                                i ? v(s) : g()
                            }))) : v(s)
                        }))
                    };
                return {
                    promise: d,
                    status: () => d.status,
                    cancel: s => {
                        if (!f()) {
                            const i = new h(s);
                            v(i), t.onCancel?.(i)
                        }
                    },
                    continue: () => (s?.(), d),
                    cancelRetry: () => {
                        i = !0
                    },
                    continueRetry: () => {
                        i = !1
                    },
                    canStart: y,
                    start: () => (y() ? g() : b().then(g), d)
                }
            }
        },
        83417: (t, s, i) => {
            i.d(s, {
                Q: () => r
            });
            var r = class {
                constructor() {
                    this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
                }
                subscribe(t) {
                    return this.listeners.add(t), this.onSubscribe(), () => {
                        this.listeners.delete(t), this.onUnsubscribe()
                    }
                }
                hasListeners() {
                    return this.listeners.size > 0
                }
                onSubscribe() {}
                onUnsubscribe() {}
            }
        },
        22719: (t, s, i) => {
            function r() {
                let t, s;
                const i = new Promise(((i, r) => {
                    t = i, s = r
                }));

                function r(t) {
                    Object.assign(i, t), delete i.resolve, delete i.reject
                }
                return i.status = "pending", i.catch((() => {})), i.resolve = s => {
                    r({
                        status: "fulfilled",
                        value: s
                    }), t(s)
                }, i.reject = t => {
                    r({
                        status: "rejected",
                        reason: t
                    }), s(t)
                }, i
            }
            i.d(s, {
                T: () => r
            })
        },
        20054: (t, s, i) => {
            i.d(s, {
                Zq: () => a,
                zs: () => n
            });
            var r = {
                    setTimeout: (t, s) => setTimeout(t, s),
                    clearTimeout: t => clearTimeout(t),
                    setInterval: (t, s) => setInterval(t, s),
                    clearInterval: t => clearInterval(t)
                },
                n = new class {
                    #S = r;
                    #q = !1;
                    setTimeoutProvider(t) {
                        this.#S = t
                    }
                    setTimeout(t, s) {
                        return this.#S.setTimeout(t, s)
                    }
                    clearTimeout(t) {
                        this.#S.clearTimeout(t)
                    }
                    setInterval(t, s) {
                        return this.#S.setInterval(t, s)
                    }
                    clearInterval(t) {
                        this.#S.clearInterval(t)
                    }
                };

            function a(t) {
                setTimeout(t, 0)
            }
        },
        47675: (t, s, i) => {
            i.d(s, {
                Cp: () => m,
                EN: () => y,
                Eh: () => l,
                F$: () => p,
                GU: () => P,
                MK: () => d,
                S$: () => n,
                ZM: () => T,
                ZZ: () => q,
                Zw: () => o,
                d2: () => h,
                f8: () => g,
                gn: () => u,
                hT: () => E,
                j3: () => c,
                lQ: () => a,
                nJ: () => f,
                pl: () => Q,
                y9: () => S,
                yy: () => R
            });
            var r = i(20054),
                n = "undefined" == typeof window || "Deno" in globalThis;

            function a() {}

            function o(t, s) {
                return "function" == typeof t ? t(s) : t
            }

            function u(t) {
                return "number" == typeof t && t >= 0 && t !== 1 / 0
            }

            function c(t, s) {
                return Math.max(t + (s || 0) - Date.now(), 0)
            }

            function h(t, s) {
                return "function" == typeof t ? t(s) : t
            }

            function l(t, s) {
                return "function" == typeof t ? t(s) : t
            }

            function d(t, s) {
                const {
                    type: i = "all",
                    exact: r,
                    fetchStatus: n,
                    predicate: a,
                    queryKey: o,
                    stale: u
                } = t;
                if (o)
                    if (r) {
                        if (s.queryHash !== p(o, s.options)) return !1
                    } else if (!m(s.queryKey, o)) return !1;
                if ("all" !== i) {
                    const t = s.isActive();
                    if ("active" === i && !t) return !1;
                    if ("inactive" === i && t) return !1
                }
                return ("boolean" != typeof u || s.isStale() === u) && ((!n || n === s.state.fetchStatus) && !(a && !a(s)))
            }

            function f(t, s) {
                const {
                    exact: i,
                    status: r,
                    predicate: n,
                    mutationKey: a
                } = t;
                if (a) {
                    if (!s.options.mutationKey) return !1;
                    if (i) {
                        if (y(s.options.mutationKey) !== y(a)) return !1
                    } else if (!m(s.options.mutationKey, a)) return !1
                }
                return (!r || s.state.status === r) && !(n && !n(s))
            }

            function p(t, s) {
                return (s?.queryKeyHashFn || y)(t)
            }

            function y(t) {
                return JSON.stringify(t, ((t, s) => O(s) ? Object.keys(s).sort().reduce(((t, i) => (t[i] = s[i], t)), {}) : s))
            }

            function m(t, s) {
                return t === s || typeof t == typeof s && (!(!t || !s || "object" != typeof t || "object" != typeof s) && Object.keys(s).every((i => m(t[i], s[i]))))
            }
            var v = Object.prototype.hasOwnProperty;

            function b(t, s) {
                if (t === s) return t;
                const i = C(t) && C(s);
                if (!(i || O(t) && O(s))) return s;
                const r = (i ? t : Object.keys(t)).length,
                    n = i ? s : Object.keys(s),
                    a = n.length,
                    o = i ? new Array(a) : {};
                let u = 0;
                for (let c = 0; c < a; c++) {
                    const a = i ? c : n[c],
                        h = t[a],
                        l = s[a];
                    if (h === l) {
                        o[a] = h, (i ? c < r : v.call(t, a)) && u++;
                        continue
                    }
                    if (null === h || null === l || "object" != typeof h || "object" != typeof l) {
                        o[a] = l;
                        continue
                    }
                    const d = b(h, l);
                    o[a] = d, d === h && u++
                }
                return r === a && u === r ? t : o
            }

            function g(t, s) {
                if (!s || Object.keys(t).length !== Object.keys(s).length) return !1;
                for (const i in t)
                    if (t[i] !== s[i]) return !1;
                return !0
            }

            function C(t) {
                return Array.isArray(t) && t.length === Object.keys(t).length
            }

            function O(t) {
                if (!w(t)) return !1;
                const s = t.constructor;
                if (void 0 === s) return !0;
                const i = s.prototype;
                return !!w(i) && (!!i.hasOwnProperty("isPrototypeOf") && Object.getPrototypeOf(t) === Object.prototype)
            }

            function w(t) {
                return "[object Object]" === Object.prototype.toString.call(t)
            }

            function R(t) {
                return new Promise((s => {
                    r.zs.setTimeout(s, t)
                }))
            }

            function Q(t, s, i) {
                return "function" == typeof i.structuralSharing ? i.structuralSharing(t, s) : !1 !== i.structuralSharing ? b(t, s) : s
            }

            function S(t, s, i = 0) {
                const r = [...t, s];
                return i && r.length > i ? r.slice(1) : r
            }

            function q(t, s, i = 0) {
                const r = [s, ...t];
                return i && r.length > i ? r.slice(0, -1) : r
            }
            var E = Symbol();

            function T(t, s) {
                return !t.queryFn && s?.initialPromise ? () => s.initialPromise : t.queryFn && t.queryFn !== E ? t.queryFn : () => Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`))
            }

            function P(t, s) {
                return "function" == typeof t ? t(...s) : !!t
            }
        },
        60480: (t, s, i) => {
            i.d(s, {
                Ht: () => u,
                jE: () => o
            });
            var r = i(7552),
                n = i(69500),
                a = r.createContext(void 0),
                o = t => {
                    const s = r.useContext(a);
                    if (t) return t;
                    if (!s) throw new Error("No QueryClient set, use QueryClientProvider to set one");
                    return s
                },
                u = ({
                    client: t,
                    children: s
                }) => (r.useEffect((() => (t.mount(), () => {
                    t.unmount()
                })), [t]), (0, n.jsx)(a.Provider, {
                    value: t,
                    children: s
                }))
        },
        42539: (t, s, i) => {
            i.d(s, {
                I: () => I
            });
            var r = i(18291),
                n = i(39662),
                a = i(57290),
                o = i(83417),
                u = i(22719),
                c = i(47675),
                h = i(20054),
                l = class extends o.Q {
                    constructor(t, s) {
                        super(), this.options = s, this.#o = t, this.#E = null, this.#T = (0, u.T)(), this.bindMethods(), this.setOptions(s)
                    }
                    #o;
                    #P = void 0;
                    #I = void 0;
                    #F = void 0;
                    #D;
                    #j;
                    #T;
                    #E;
                    #x;
                    #A;
                    #M;
                    #k;
                    #U;
                    #K;
                    #G = new Set;
                    bindMethods() {
                        this.refetch = this.refetch.bind(this)
                    }
                    onSubscribe() {
                        1 === this.listeners.size && (this.#P.addObserver(this), d(this.#P, this.options) ? this.#L() : this.updateResult(), this.#_())
                    }
                    onUnsubscribe() {
                        this.hasListeners() || this.destroy()
                    }
                    shouldFetchOnReconnect() {
                        return f(this.#P, this.options, this.options.refetchOnReconnect)
                    }
                    shouldFetchOnWindowFocus() {
                        return f(this.#P, this.options, this.options.refetchOnWindowFocus)
                    }
                    destroy() {
                        this.listeners = new Set, this.#H(), this.#$(), this.#P.removeObserver(this)
                    }
                    setOptions(t) {
                        const s = this.options,
                            i = this.#P;
                        if (this.options = this.#o.defaultQueryOptions(t), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled && "function" != typeof this.options.enabled && "boolean" != typeof(0, c.Eh)(this.options.enabled, this.#P)) throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
                        this.#N(), this.#P.setOptions(this.options), s._defaulted && !(0, c.f8)(this.options, s) && this.#o.getQueryCache().notify({
                            type: "observerOptionsUpdated",
                            query: this.#P,
                            observer: this
                        });
                        const r = this.hasListeners();
                        r && p(this.#P, i, this.options, s) && this.#L(), this.updateResult(), !r || this.#P === i && (0, c.Eh)(this.options.enabled, this.#P) === (0, c.Eh)(s.enabled, this.#P) && (0, c.d2)(this.options.staleTime, this.#P) === (0, c.d2)(s.staleTime, this.#P) || this.#z();
                        const n = this.#Z();
                        !r || this.#P === i && (0, c.Eh)(this.options.enabled, this.#P) === (0, c.Eh)(s.enabled, this.#P) && n === this.#K || this.#B(n)
                    }
                    getOptimisticResult(t) {
                        const s = this.#o.getQueryCache().build(this.#o, t),
                            i = this.createResult(s, t);
                        return function(t, s) {
                            if (!(0, c.f8)(t.getCurrentResult(), s)) return !0;
                            return !1
                        }(this, i) && (this.#F = i, this.#j = this.options, this.#D = this.#P.state), i
                    }
                    getCurrentResult() {
                        return this.#F
                    }
                    trackResult(t, s) {
                        return new Proxy(t, {
                            get: (t, i) => (this.trackProp(i), s?.(i), "promise" !== i || this.options.experimental_prefetchInRender || "pending" !== this.#T.status || this.#T.reject(new Error("experimental_prefetchInRender feature flag is not enabled")), Reflect.get(t, i))
                        })
                    }
                    trackProp(t) {
                        this.#G.add(t)
                    }
                    getCurrentQuery() {
                        return this.#P
                    }
                    refetch({
                        ...t
                    } = {}) {
                        return this.fetch({
                            ...t
                        })
                    }
                    fetchOptimistic(t) {
                        const s = this.#o.defaultQueryOptions(t),
                            i = this.#o.getQueryCache().build(this.#o, s);
                        return i.fetch().then((() => this.createResult(i, s)))
                    }
                    fetch(t) {
                        return this.#L({
                            ...t,
                            cancelRefetch: t.cancelRefetch ?? !0
                        }).then((() => (this.updateResult(), this.#F)))
                    }
                    #L(t) {
                        this.#N();
                        let s = this.#P.fetch(this.options, t);
                        return t?.throwOnError || (s = s.catch(c.lQ)), s
                    }
                    #z() {
                        this.#H();
                        const t = (0, c.d2)(this.options.staleTime, this.#P);
                        if (c.S$ || this.#F.isStale || !(0, c.gn)(t)) return;
                        const s = (0, c.j3)(this.#F.dataUpdatedAt, t) + 1;
                        this.#k = h.zs.setTimeout((() => {
                            this.#F.isStale || this.updateResult()
                        }), s)
                    }
                    #Z() {
                        return ("function" == typeof this.options.refetchInterval ? this.options.refetchInterval(this.#P) : this.options.refetchInterval) ?? !1
                    }
                    #B(t) {
                        this.#$(), this.#K = t, !c.S$ && !1 !== (0, c.Eh)(this.options.enabled, this.#P) && (0, c.gn)(this.#K) && 0 !== this.#K && (this.#U = h.zs.setInterval((() => {
                            (this.options.refetchIntervalInBackground || r.m.isFocused()) && this.#L()
                        }), this.#K))
                    }
                    #_() {
                        this.#z(), this.#B(this.#Z())
                    }
                    #H() {
                        this.#k && (h.zs.clearTimeout(this.#k), this.#k = void 0)
                    }
                    #$() {
                        this.#U && (h.zs.clearInterval(this.#U), this.#U = void 0)
                    }
                    createResult(t, s) {
                        const i = this.#P,
                            r = this.options,
                            n = this.#F,
                            o = this.#D,
                            h = this.#j,
                            l = t !== i ? t.state : this.#I,
                            {
                                state: f
                            } = t;
                        let m, v = {
                                ...f
                            },
                            b = !1;
                        if (s._optimisticResults) {
                            const n = this.hasListeners(),
                                o = !n && d(t, s),
                                u = n && p(t, i, s, r);
                            (o || u) && (v = {
                                ...v,
                                ...(0, a.k)(f.data, t.options)
                            }), "isRestoring" === s._optimisticResults && (v.fetchStatus = "idle")
                        }
                        let {
                            error: g,
                            errorUpdatedAt: C,
                            status: O
                        } = v;
                        m = v.data;
                        let w = !1;
                        if (void 0 !== s.placeholderData && void 0 === m && "pending" === O) {
                            let t;
                            n?.isPlaceholderData && s.placeholderData === h?.placeholderData ? (t = n.data, w = !0) : t = "function" == typeof s.placeholderData ? s.placeholderData(this.#M?.state.data, this.#M) : s.placeholderData, void 0 !== t && (O = "success", m = (0, c.pl)(n?.data, t, s), b = !0)
                        }
                        if (s.select && void 0 !== m && !w)
                            if (n && m === o?.data && s.select === this.#x) m = this.#A;
                            else try {
                                this.#x = s.select, m = s.select(m), m = (0, c.pl)(n?.data, m, s), this.#A = m, this.#E = null
                            } catch (P) {
                                this.#E = P
                            }
                        this.#E && (g = this.#E, m = this.#A, C = Date.now(), O = "error");
                        const R = "fetching" === v.fetchStatus,
                            Q = "pending" === O,
                            S = "error" === O,
                            q = Q && R,
                            E = void 0 !== m,
                            T = {
                                status: O,
                                fetchStatus: v.fetchStatus,
                                isPending: Q,
                                isSuccess: "success" === O,
                                isError: S,
                                isInitialLoading: q,
                                isLoading: q,
                                data: m,
                                dataUpdatedAt: v.dataUpdatedAt,
                                error: g,
                                errorUpdatedAt: C,
                                failureCount: v.fetchFailureCount,
                                failureReason: v.fetchFailureReason,
                                errorUpdateCount: v.errorUpdateCount,
                                isFetched: v.dataUpdateCount > 0 || v.errorUpdateCount > 0,
                                isFetchedAfterMount: v.dataUpdateCount > l.dataUpdateCount || v.errorUpdateCount > l.errorUpdateCount,
                                isFetching: R,
                                isRefetching: R && !Q,
                                isLoadingError: S && !E,
                                isPaused: "paused" === v.fetchStatus,
                                isPlaceholderData: b,
                                isRefetchError: S && E,
                                isStale: y(t, s),
                                refetch: this.refetch,
                                promise: this.#T,
                                isEnabled: !1 !== (0, c.Eh)(s.enabled, t)
                            };
                        if (this.options.experimental_prefetchInRender) {
                            const s = t => {
                                    "error" === T.status ? t.reject(T.error) : void 0 !== T.data && t.resolve(T.data)
                                },
                                r = () => {
                                    const t = this.#T = T.promise = (0, u.T)();
                                    s(t)
                                },
                                n = this.#T;
                            switch (n.status) {
                                case "pending":
                                    t.queryHash === i.queryHash && s(n);
                                    break;
                                case "fulfilled":
                                    "error" !== T.status && T.data === n.value || r();
                                    break;
                                case "rejected":
                                    "error" === T.status && T.error === n.reason || r()
                            }
                        }
                        return T
                    }
                    updateResult() {
                        const t = this.#F,
                            s = this.createResult(this.#P, this.options);
                        if (this.#D = this.#P.state, this.#j = this.options, void 0 !== this.#D.data && (this.#M = this.#P), (0, c.f8)(s, t)) return;
                        this.#F = s;
                        this.#W({
                            listeners: (() => {
                                if (!t) return !0;
                                const {
                                    notifyOnChangeProps: s
                                } = this.options, i = "function" == typeof s ? s() : s;
                                if ("all" === i || !i && !this.#G.size) return !0;
                                const r = new Set(i ?? this.#G);
                                return this.options.throwOnError && r.add("error"), Object.keys(this.#F).some((s => {
                                    const i = s;
                                    return this.#F[i] !== t[i] && r.has(i)
                                }))
                            })()
                        })
                    }
                    #N() {
                        const t = this.#o.getQueryCache().build(this.#o, this.options);
                        if (t === this.#P) return;
                        const s = this.#P;
                        this.#P = t, this.#I = t.state, this.hasListeners() && (s?.removeObserver(this), t.addObserver(this))
                    }
                    onQueryUpdate() {
                        this.updateResult(), this.hasListeners() && this.#_()
                    }
                    #W(t) {
                        n.jG.batch((() => {
                            t.listeners && this.listeners.forEach((t => {
                                t(this.#F)
                            })), this.#o.getQueryCache().notify({
                                query: this.#P,
                                type: "observerResultsUpdated"
                            })
                        }))
                    }
                };

            function d(t, s) {
                return function(t, s) {
                    return !1 !== (0, c.Eh)(s.enabled, t) && void 0 === t.state.data && !("error" === t.state.status && !1 === s.retryOnMount)
                }(t, s) || void 0 !== t.state.data && f(t, s, s.refetchOnMount)
            }

            function f(t, s, i) {
                if (!1 !== (0, c.Eh)(s.enabled, t) && "static" !== (0, c.d2)(s.staleTime, t)) {
                    const r = "function" == typeof i ? i(t) : i;
                    return "always" === r || !1 !== r && y(t, s)
                }
                return !1
            }

            function p(t, s, i, r) {
                return (t !== s || !1 === (0, c.Eh)(r.enabled, t)) && (!i.suspense || "error" !== t.state.status) && y(t, i)
            }

            function y(t, s) {
                return !1 !== (0, c.Eh)(s.enabled, t) && t.isStaleByTime((0, c.d2)(s.staleTime, t))
            }
            var m = i(7552),
                v = i(60480);
            i(69500);

            function b() {
                let t = !1;
                return {
                    clearReset: () => {
                        t = !1
                    },
                    reset: () => {
                        t = !0
                    },
                    isReset: () => t
                }
            }
            var g = m.createContext(b()),
                C = () => m.useContext(g),
                O = (t, s) => {
                    (t.suspense || t.throwOnError || t.experimental_prefetchInRender) && (s.isReset() || (t.retryOnMount = !1))
                },
                w = t => {
                    m.useEffect((() => {
                        t.clearReset()
                    }), [t])
                },
                R = ({
                    result: t,
                    errorResetBoundary: s,
                    throwOnError: i,
                    query: r,
                    suspense: n
                }) => t.isError && !s.isReset() && !t.isFetching && r && (n && void 0 === t.data || (0, c.GU)(i, [t.error, r])),
                Q = m.createContext(!1),
                S = () => m.useContext(Q),
                q = (Q.Provider, t => {
                    if (t.suspense) {
                        const s = 1e3,
                            i = t => "static" === t ? t : Math.max(t ?? s, s),
                            r = t.staleTime;
                        t.staleTime = "function" == typeof r ? (...t) => i(r(...t)) : i(r), "number" == typeof t.gcTime && (t.gcTime = Math.max(t.gcTime, s))
                    }
                }),
                E = (t, s) => t.isLoading && t.isFetching && !s,
                T = (t, s) => t?.suspense && s.isPending,
                P = (t, s, i) => s.fetchOptimistic(t).catch((() => {
                    i.clearReset()
                }));

            function I(t, s) {
                return function(t, s, i) {
                    const r = S(),
                        a = C(),
                        o = (0, v.jE)(i),
                        u = o.defaultQueryOptions(t);
                    o.getDefaultOptions().queries?._experimental_beforeQuery?.(u), u._optimisticResults = r ? "isRestoring" : "optimistic", q(u), O(u, a), w(a);
                    const h = !o.getQueryCache().get(u.queryHash),
                        [l] = m.useState((() => new s(o, u))),
                        d = l.getOptimisticResult(u),
                        f = !r && !1 !== t.subscribed;
                    if (m.useSyncExternalStore(m.useCallback((t => {
                            const s = f ? l.subscribe(n.jG.batchCalls(t)) : c.lQ;
                            return l.updateResult(), s
                        }), [l, f]), (() => l.getCurrentResult()), (() => l.getCurrentResult())), m.useEffect((() => {
                            l.setOptions(u)
                        }), [u, l]), T(u, d)) throw P(u, l, a);
                    if (R({
                            result: d,
                            errorResetBoundary: a,
                            throwOnError: u.throwOnError,
                            query: o.getQueryCache().get(u.queryHash),
                            suspense: u.suspense
                        })) throw d.error;
                    if (o.getDefaultOptions().queries?._experimental_afterQuery?.(u, d), u.experimental_prefetchInRender && !c.S$ && E(d, r)) {
                        const t = h ? P(u, l, a) : o.getQueryCache().get(u.queryHash)?.promise;
                        t?.catch(c.lQ).finally((() => {
                            l.updateResult()
                        }))
                    }
                    return u.notifyOnChangeProps ? d : l.trackResult(d)
                }(t, l, s)
            }
        }
    }
]);
//# sourceMappingURL=17.f805f98c07f307f2.js.map