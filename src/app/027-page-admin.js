    var et = ee(tt());
    var D = ee(ve());
    function Kf() {
      let { params: e } = de(), { t } = J(), [a, n] = (0, et.useState)(e.adminTab || "master");
      return (0, et.useEffect)(() => {
        e.adminTab && n(e.adminTab);
      }, [e.key]), (0, D.jsxs)("div", { className: "page", children: [(0, D.jsx)(St, { title: t("nav.admin"), sub: t("admin.sub") }), (0, D.jsx)(jc, { value: a, onChange: n, tabs: [{ id: "master", label: t("admin.tabMaster") }, { id: "alerts", label: t("admin.tabAlerts") }, { id: "api", label: t("admin.tabApi") }, { id: "audit", label: t("admin.tabAudit") }, { id: "system", label: t("admin.tabSystem") }] }), a === "master" && (0, D.jsx)(o2, {}), a === "alerts" && (0, D.jsx)(s2, {}), a === "api" && (0, D.jsx)(r2, {}), a === "audit" && (0, D.jsx)(c2, {}), a === "system" && (0, D.jsx)(d2, {})] });
    }
    var n2 = ["customer", "country", "region", "shippingLine", "forwarder", "port", "containerType", "paymentTerm", "incoterm", "bankAccount"], N0 = { customer: [{ k: "code", req: true }, { k: "name", req: true }, { k: "countryId", type: "select", req: true, opts: (e) => e.master.country.filter((t) => t.active).map((t) => ({ value: t.id, label: t.name })) }, { k: "remitterAliases", type: "tags", hideInTable: true }, { k: "contact", hideInTable: true }, { k: "trackDefault", type: "select", opts: () => [{ value: "manual", label: "Manual" }, { value: "auto", label: "API" }] }], country: [{ k: "code", req: true }, { k: "name", req: true }, { k: "regionId", type: "select", req: true, opts: (e) => e.master.region.map((t) => ({ value: t.id, label: t.name })) }], region: [{ k: "code", req: true }, { k: "name", req: true }], shippingLine: [{ k: "code", req: true }, { k: "name", req: true }, { k: "scac", req: true }], forwarder: [{ k: "code", req: true }, { k: "name", req: true }, { k: "contact" }], port: [{ k: "code", req: true }, { k: "name", req: true }, { k: "countryId", type: "select", req: true, opts: (e) => e.master.country.map((t) => ({ value: t.id, label: t.name })) }, { k: "lat", type: "number" }, { k: "lon", type: "number" }], containerType: [{ k: "code", req: true }, { k: "name", req: true }], paymentTerm: [{ k: "code", req: true }, { k: "name", req: true }, { k: "creditDays", type: "number", req: true }, { k: "basis", type: "select", req: true, opts: () => ["advance", "etd", "atd", "eta", "ata"].map((e) => ({ value: e, label: e.toUpperCase() })) }], incoterm: [{ k: "code", req: true }, { k: "name", req: true }], bankAccount: [{ k: "code", req: true }, { k: "bank", req: true }, { k: "accountName" }, { k: "accountNo", req: true }, { k: "type", type: "select", opts: () => [{ value: "THB", label: "THB" }, { value: "FCD", label: "FCD (USD)" }] }] };
    function o2() {
      let { data: e, update: t, toast: a } = de(), { t: n } = J(), [o, i] = (0, et.useState)("customer"), [s, l] = (0, et.useState)(""), [c, r] = (0, et.useState)("all"), [d, p] = (0, et.useState)(null), [m, u] = (0, et.useState)(null), h = e.master[o], b = N0[o], y = h.filter((A) => (c === "all" || c === "active" === A.active) && (!s.trim() || JSON.stringify(A).toLowerCase().includes(s.trim().toLowerCase()))), f = (A, S) => {
        var k, E;
        let C = S[A.k];
        return A.k === "countryId" ? (k = e.master.country.find((H) => H.id === C)) == null ? void 0 : k.name : A.k === "regionId" ? (E = e.master.region.find((H) => H.id === C)) == null ? void 0 : E.name : A.type === "tags" ? (C || []).join(", ") : C;
      }, g = b.filter((A) => !A.hideInTable).map((A) => ({ key: A.k, label: n("master.f." + A.k), render: (S) => A.k === "code" ? (0, D.jsx)("span", { className: "mono b", children: S.code }) : f(A, S), sort: (S) => {
        var C;
        return String((C = f(A, S)) != null ? C : "");
      } }));
      o === "customer" && g.splice(3, 0, { key: "region", label: n("fields.regionDerived"), render: (A) => {
        var S;
        return (0, D.jsx)("span", { className: "derived", children: (S = kt(e, A.id)) == null ? void 0 : S.name });
      } }), g.push({ key: "active", label: n("fields.status"), render: (A) => (0, D.jsx)(De, { status: A.active ? "active" : "inactive" }) });
      let v = () => {
        let A = m;
        u(null), t((S) => {
          let C = S.master[o].find((k) => k.id === A.id);
          C.active = !C.active;
        }, { module: "master", ref: `${n("master.cat." + o)}, ${A.code}`, activity: A.active ? "Record deactivated" : "Record activated", prev: { active: A.active }, next: { active: !A.active } }), a(n("common.savedDemo"));
      };
      return (0, D.jsxs)("div", { className: "md", children: [(0, D.jsx)(Nt, { kind: "pending", title: n("admin.masterPending"), children: n("admin.masterPendingText") }), (0, D.jsxs)("div", { className: "md-wrap", children: [(0, D.jsx)("nav", { className: "md-cats", children: n2.map((A) => (0, D.jsxs)("button", { type: "button", className: Z(o === A && "on"), onClick: () => {
        i(A), l("");
      }, children: [(0, D.jsx)("span", { children: n("master.cat." + A) }), (0, D.jsx)("span", { className: "cnt", children: e.master[A].length })] }, A)) }), (0, D.jsxs)("div", { className: "md-main", children: [(0, D.jsxs)("div", { className: "toolbar tight", children: [(0, D.jsx)("h3", { children: n("master.cat." + o) }), (0, D.jsx)(Lt, { id: "md-q", value: s, onChange: l }), (0, D.jsx)(xe, { id: "md-st", value: c, onChange: r, options: [{ value: "all", label: n("filters.allStatuses") }, { value: "active", label: n("status.active") }, { value: "inactive", label: n("status.inactive") }] }), (0, D.jsx)("span", { className: "sp" }), (0, D.jsx)(ie, { kind: "primary", size: "sm", icon: "plus", onClick: () => p({ rec: { id: "", active: true, ...o === "customer" ? { remitterAliases: [] } : {} }, isNew: true }), children: n("common.add") })] }), o === "customer" && (0, D.jsxs)("p", { className: "fine", children: [(0, D.jsx)(V, { name: "link", size: 12 }), " ", n("admin.custRelation")] }), (0, D.jsx)(Je, { rowKey: (A) => A.id, rows: y, cols: g, onRow: (A) => p({ rec: JSON.parse(JSON.stringify(A)), isNew: false }) })] })] }), d && (0, D.jsx)(i2, { cat: o, init: d.rec, isNew: d.isNew, onClose: () => p(null), onToggle: d.isNew ? void 0 : () => {
        u(d.rec), p(null);
      } }), (0, D.jsx)(Ua, { open: !!m, title: m != null && m.active ? n("users.deactivate") : n("users.activate"), message: n("admin.toggleMsg", { code: (m == null ? void 0 : m.code) || "" }), onCancel: () => u(null), onOk: v, danger: m == null ? void 0 : m.active })] });
    }
    function i2({ cat: e, init: t, isNew: a, onClose: n, onToggle: o }) {
      var y;
      let { data: i, update: s, toast: l } = de(), { t: c } = J(), [r, d] = (0, et.useState)(t), [p, m] = (0, et.useState)({}), u = N0[e], h = () => {
        var A;
        let f = {};
        for (let S of u) S.req && !String((A = r[S.k]) != null ? A : "").trim() ? f[S.k] = c("validation.required") : S.type === "number" && r[S.k] != null && r[S.k] !== "" && !isFinite(Number(r[S.k])) && (f[S.k] = c("validation.number"));
        let g = i.master[e];
        if (r.code && g.some((S) => {
          var C;
          return ((C = S.code) == null ? void 0 : C.toLowerCase()) === String(r.code).toLowerCase() && S.id !== r.id;
        }) && (f.code = c("validation.duplicate")), m(f), Object.keys(f).length) return;
        let v = { ...r, id: r.id || e.slice(0, 2).toUpperCase() + "-" + r.code };
        for (let S of u) S.type === "number" && (v[S.k] = v[S.k] === "" || v[S.k] == null ? void 0 : Number(v[S.k]));
        if (a) s((S) => {
          S.master[e].push(v);
        }, { module: "master", ref: `${c("master.cat." + e)}, ${v.code}`, activity: "Record created", prev: null, next: Object.fromEntries(u.map((S) => {
          var C;
          return [S.k, (C = v[S.k]) != null ? C : null];
        })) });
        else {
          let S = qo(t, v, u.map((C) => C.k));
          S.changed && s((C) => {
            let k = C.master[e];
            k[k.findIndex((E) => E.id === v.id)] = v;
          }, { module: "master", ref: `${c("master.cat." + e)}, ${v.code}`, activity: "Record updated", prev: S.prev, next: S.next });
        }
        l(c("common.savedDemo")), n();
      }, b = e === "customer" && r.countryId ? i.master.country.find((f) => f.id === r.countryId) : null;
      return (0, D.jsx)(rt, { open: true, title: `${c("master.cat." + e)}, ${a ? c("common.add") : t.code}`, onClose: n, size: "md", sub: (0, D.jsx)(rn, { children: c("admin.fieldsPending") }), footer: (0, D.jsxs)(D.Fragment, { children: [o && (0, D.jsx)(ie, { kind: "ghost", icon: "power", className: "foot-left", onClick: o, children: t.active ? c("users.deactivate") : c("users.activate") }), (0, D.jsx)(ie, { icon: "x", onClick: n, children: c("common.cancel") }), (0, D.jsx)(ie, { kind: "primary", icon: "save", onClick: h, children: c("common.save") })] }), children: (0, D.jsxs)("div", { className: "form-grid g2", children: [u.map((f) => {
        var g;
        return (0, D.jsx)($, { label: c("master.f." + f.k), required: f.req, error: p[f.k], span: f.type === "tags" || f.k === "name" ? 2 : void 0, hint: f.type === "tags" ? c("admin.tagsHint") : void 0, children: f.type === "select" ? (0, D.jsx)(xe, { id: "md-" + f.k, value: r[f.k] || "", onChange: (v) => d({ ...r, [f.k]: v }), options: [{ value: "", label: c("common.select") }, ...f.opts(i)] }) : f.type === "tags" ? (0, D.jsx)("input", { id: "md-" + f.k, value: (r[f.k] || []).join(", "), onChange: (v) => d({ ...r, [f.k]: v.target.value.split(",").map((A) => A.trim().toUpperCase()).filter(Boolean) }) }) : (0, D.jsx)("input", { id: "md-" + f.k, type: f.type === "number" ? "number" : "text", value: (g = r[f.k]) != null ? g : "", onChange: (v) => d({ ...r, [f.k]: v.target.value }) }) }, f.k);
      }), e === "customer" && (0, D.jsx)(_e, { label: c("fields.regionDerived"), value: b ? (y = i.master.region.find((f) => f.id === b.regionId)) == null ? void 0 : y.name : c("admin.selectCountry"), span: 2 })] }) });
    }
    function s2() {
      let { data: e, update: t, toast: a } = de(), { t: n, fmtDate: o } = J(), [i, s] = (0, et.useState)("R-ASIA"), [l, c] = (0, et.useState)(() => JSON.parse(JSON.stringify(e.alertSettings))), r = JSON.stringify(l[i]) !== JSON.stringify(e.alertSettings[i]), d = (b, y) => c((f) => ({ ...f, [i]: { ...f[i], [b]: { ...f[i][b], ...y } } })), p = ne(), m = e.bookings.filter((b) => {
        var y;
        return b.record === "active" && ((y = kt(e, b.customerId)) == null ? void 0 : y.id) === i;
      }), u = () => {
        var f;
        let b = {}, y = {};
        for (let g of Ml) {
          let v = e.alertSettings[i][g], A = l[i][g];
          (v.offset !== A.offset || v.enabled !== A.enabled) && (b[g] = `${v.offset}d ${v.enabled ? "on" : "off"}`, y[g] = `${A.offset}d ${A.enabled ? "on" : "off"}`);
        }
        t((g) => {
          g.alertSettings[i] = l[i];
        }, { module: "settings", ref: "Alert rules: " + ((f = e.master.region.find((g) => g.id === i)) == null ? void 0 : f.name), activity: "Global alert settings updated", prev: b, next: y }), a(n("admin.alertSaved", { n: m.length }));
      }, h = { etd: "ETD", atd: "ETD", afterAtd: "ATD", beforeEta: "ETA", portArrival: "ETA / ATA", creditDue: n("fields.dueDate"), paymentReceived: n("fields.receivedDate") };
      return (0, D.jsxs)("div", { children: [(0, D.jsx)(Nt, { kind: "info", children: n("admin.alertIntro") }), (0, D.jsxs)("div", { className: "two-col wide-l", children: [(0, D.jsxs)(Qe, { title: n("admin.alertRules"), extra: (0, D.jsxs)(D.Fragment, { children: [(0, D.jsx)(xe, { id: "al-region", value: i, onChange: s, options: e.master.region.map((b) => ({ value: b.id, label: b.name })) }), (0, D.jsx)(ie, { kind: "primary", icon: "save", disabled: !r, onClick: u, children: n("admin.saveSettings") })] }), children: [(0, D.jsxs)("table", { className: "tbl rules", children: [(0, D.jsx)("thead", { children: (0, D.jsxs)("tr", { children: [(0, D.jsx)("th", { children: n("admin.alertType") }), (0, D.jsx)("th", { children: n("admin.reference") }), (0, D.jsx)("th", { className: "r", children: n("admin.dayOffset") }), (0, D.jsx)("th", { children: n("admin.enabled") }), (0, D.jsx)("th", { children: n("admin.meaning") })] }) }), (0, D.jsx)("tbody", { children: Ml.map((b) => {
        let y = l[i][b], f = JSON.stringify(y) !== JSON.stringify(e.alertSettings[i][b]);
        return (0, D.jsxs)("tr", { className: Z(f && "changed", !y.enabled && "off"), children: [(0, D.jsx)("td", { children: (0, D.jsx)("b", { children: n("alerts." + b) }) }), (0, D.jsx)("td", { className: "muted", children: h[b] }), (0, D.jsx)("td", { className: "r", children: (0, D.jsx)("input", { id: "off-" + b, className: "num-in", type: "number", min: -60, max: 60, value: y.offset, onChange: (g) => d(b, { offset: parseInt(g.target.value) || 0 }) }) }), (0, D.jsx)("td", { children: (0, D.jsx)(Pl, { checked: y.enabled, onChange: (g) => d(b, { enabled: g }) }) }), (0, D.jsx)("td", { className: "muted small", children: y.offset === 0 ? n("admin.onDay", { b: h[b] }) : y.offset < 0 ? n("admin.daysBefore", { n: -y.offset, b: h[b] }) : n("admin.daysAfter", { n: y.offset, b: h[b] }) })] }, b);
      }) })] }), r && (0, D.jsxs)("div", { className: "dirty", children: [(0, D.jsx)(V, { name: "info", size: 14 }), n("common.unsaved"), " ", (0, D.jsx)(ie, { size: "sm", kind: "ghost", icon: "reset", onClick: () => c((b) => ({ ...b, [i]: JSON.parse(JSON.stringify(e.alertSettings[i])) })), children: n("common.discard") })] })] }), (0, D.jsx)(Qe, { title: n("admin.impact"), note: (0, D.jsx)("span", { className: "sec-note", children: n("admin.impactNote", { n: m.length }) }), children: m.length === 0 ? (0, D.jsx)("p", { className: "muted", children: n("common.noRecords") }) : (0, D.jsxs)("table", { className: "tbl", children: [(0, D.jsx)("thead", { children: (0, D.jsxs)("tr", { children: [(0, D.jsx)("th", { children: n("fields.bookingNo") }), (0, D.jsx)("th", { children: n("admin.currentNext") }), (0, D.jsx)("th", { children: n("admin.newNext") })] }) }), (0, D.jsx)("tbody", { children: m.map((b) => {
        let y = ks(e, b, p), f = fi(e, b, l, p).find((v) => v.date >= p && v.type !== "paymentReceived" && !(v.type === "atd" && v.confirmed) && !(v.type === "portArrival" && v.confirmed)), g = (y == null ? void 0 : y.type) + ((y == null ? void 0 : y.date) || "") !== (f == null ? void 0 : f.type) + ((f == null ? void 0 : f.date) || "");
        return (0, D.jsxs)("tr", { className: Z(g && "changed"), children: [(0, D.jsx)("td", { className: "mono", children: b.bookingNo }), (0, D.jsx)("td", { children: y ? `${n("alerts." + y.type)}, ${o(y.date)}` : "\u2014" }), (0, D.jsx)("td", { children: f ? (0, D.jsxs)("b", { children: [n("alerts." + f.type), ", ", o(f.date)] }) : "\u2014" })] }, b.bookingNo);
      }) })] }) })] }), (0, D.jsx)(l2, {}), (0, D.jsx)(Qe, { title: n("admin.overview"), children: (0, D.jsx)("div", { className: "tbl-wrap", children: (0, D.jsxs)("table", { className: "tbl overview", children: [(0, D.jsx)("thead", { children: (0, D.jsxs)("tr", { children: [(0, D.jsx)("th", { children: n("fields.region") }), Ml.map((b) => (0, D.jsx)("th", { className: "r", children: n("alerts." + b) }, b))] }) }), (0, D.jsx)("tbody", { children: e.master.region.map((b) => (0, D.jsxs)("tr", { className: Z(b.id === i && "sel"), onClick: () => s(b.id), children: [(0, D.jsx)("td", { children: (0, D.jsx)("b", { children: b.name }) }), Ml.map((y) => {
        var g;
        let f = (g = e.alertSettings[b.id]) == null ? void 0 : g[y];
        return (0, D.jsx)("td", { className: "num", children: f != null && f.enabled ? (f.offset > 0 ? "+" : "") + f.offset + n("admin.dShort") : (0, D.jsx)("span", { className: "muted", children: n("admin.off") }) }, y);
      })] }, b.id)) })] }) }) })] });
    }
    function l2() {
      var p, m;
      let { data: e, update: t, toast: a } = de(), { t: n } = J(), [o, i] = (0, et.useState)(e.shipAlerts.awaitingBookingDays), [s, l] = (0, et.useState)(e.shipAlerts.containerNoDaysBeforeEtd), [c, r] = (0, et.useState)((p = e.shipAlerts.blAfterAtdDays) != null ? p : 3), d = o !== e.shipAlerts.awaitingBookingDays || s !== e.shipAlerts.containerNoDaysBeforeEtd || c !== ((m = e.shipAlerts.blAfterAtdDays) != null ? m : 3);
      return (0, D.jsx)(Qe, { title: n("admin.shipTaskTitle"), note: (0, D.jsx)("span", { className: "sec-note", children: n("admin.shipTaskNote") }), extra: (0, D.jsx)(ie, { kind: "primary", icon: "save", disabled: !d, onClick: () => {
        t((u) => {
          u.shipAlerts = { awaitingBookingDays: o, containerNoDaysBeforeEtd: s, blAfterAtdDays: c };
        }, { module: "settings", ref: "Shipping task alerts", activity: "Shipping alert thresholds updated", prev: { ...e.shipAlerts }, next: { awaitingBookingDays: o, containerNoDaysBeforeEtd: s, blAfterAtdDays: c } }), a(n("common.savedDemo"));
      }, children: n("admin.saveSettings") }), children: (0, D.jsxs)("div", { className: "form-grid g3", children: [(0, D.jsx)($, { label: n("admin.awaitingDays"), hint: n("admin.awaitingDaysHint"), children: (0, D.jsx)("input", { id: "sa-await", className: "num-in", type: "number", min: 1, max: 30, value: o, onChange: (u) => i(parseInt(u.target.value) || 1) }) }), (0, D.jsx)($, { label: n("admin.contDays"), hint: n("admin.contDaysHint"), children: (0, D.jsx)("input", { id: "sa-cont", className: "num-in", type: "number", min: 1, max: 30, value: s, onChange: (u) => l(parseInt(u.target.value) || 1) }) }), (0, D.jsx)($, { label: n("admin.blDays"), hint: n("admin.blDaysHint"), children: (0, D.jsx)("input", { id: "sa-bl", className: "num-in", type: "number", min: 1, max: 30, value: c, onChange: (u) => r(parseInt(u.target.value) || 1) }) })] }) });
    }
    function r2() {
      var A;
      let { data: e, update: t, toast: a } = de(), { t: n, fmtDateTime: o } = J(), i = e.api, [s, l] = (0, et.useState)(false), [c, r] = (0, et.useState)("success"), [d, p] = (0, et.useState)(i.warnAt), m = e.bookings.filter((S) => S.record === "active"), u = m.reduce((S, C) => S + (C.trackingMethod === "auto" ? C.containers.filter((k) => k.apiTracked).length : 0), 0), h = m.reduce((S, C) => S + C.containers.length, 0) - u, b = i.usedThisMonth / i.monthlyLimit, y = e.bookings.filter((S) => S.trackingMethod === "auto" && S.manualOverride).length, [f, g] = (0, et.useState)((A = i.unlockAfterHours) != null ? A : 2), v = () => {
        l(true), setTimeout(() => {
          l(false);
          let S = c === "success";
          t((C) => {
            C.api.connected = S, S ? (C.api.lastSync = Pe(), C.errors.forEach((k) => {
              k.module === "API Integration" && (k.resolved = true);
            }), C.bookings.forEach((k) => {
              k.trackingMethod === "auto" && k.manualOverride && delete k.manualOverride;
            })) : (C.api.lastError = "HTTP 503 Service Unavailable (simulated test)", C.errors.unshift({ id: "ERR-" + (400 + C.errors.length), at: Pe(), module: "API Integration", severity: "error", title: "Test connection failed", detail: "GET /v2/ping -> 503 Service Unavailable (simulated test result).", resolved: false }));
          }, { module: "settings", ref: "Terminal49 API", activity: "Test connection: " + (S ? "success" : "failed"), prev: { connected: i.connected }, next: { connected: S } }), a(S ? y ? n("admin.apiOkResume", { n: y }) : n("admin.apiOk") : n("admin.apiFail"), S ? "ok" : "err");
        }, 1100);
      };
      return (0, D.jsxs)("div", { children: [(0, D.jsx)(Nt, { kind: "warn", title: n("admin.apiMockTitle"), children: n("admin.apiMockText") }), (0, D.jsxs)("div", { className: "stat-grid s4", children: [(0, D.jsx)(zl, { icon: "plug", label: n("admin.apiStatus"), value: (0, D.jsx)(De, { status: i.connected ? "connected" : "failed", label: i.connected ? n("admin.connected") : n("admin.disconnected") }), sub: i.connected ? n("admin.lastSync", { at: o(i.lastSync) }) : i.lastError, tone: i.connected ? "green" : "red" }), (0, D.jsx)(zl, { icon: "lock", label: n("admin.apiKey"), value: (0, D.jsx)(De, { status: i.keyConfigured ? "success" : "failed", label: i.keyConfigured ? n("admin.configured") : n("admin.notConfigured") }), sub: n("admin.keyNote") }), (0, D.jsx)(zl, { icon: "refresh", label: n("admin.lastSuccess"), value: (0, D.jsx)("span", { className: "mid", children: o(i.lastSync) }) }), (0, D.jsx)(zl, { icon: "activity", label: n("admin.webhook"), value: (0, D.jsx)(De, { status: i.webhookActive ? "connected" : "failed", label: i.webhookActive ? n("status.active") : n("status.inactive") }), sub: n("admin.lastEvent", { e: i.lastEvent, at: o(i.lastEventAt) }) })] }), (0, D.jsxs)("div", { className: "two-col", children: [(0, D.jsxs)(Qe, { title: n("admin.testConnection"), children: [(0, D.jsxs)("div", { className: "toolbar tight", children: [(0, D.jsx)($, { label: n("admin.simResponse"), children: (0, D.jsx)(xe, { id: "api-sim", value: c, onChange: r, options: [{ value: "success", label: n("admin.simSuccess") }, { value: "fail", label: n("admin.simFail") }] }) }), (0, D.jsx)(ie, { kind: "primary", icon: s ? "refresh" : "plug", disabled: s, onClick: v, className: s ? "spin" : "", children: n(s ? "admin.testing" : "admin.testConnection") }), (0, D.jsx)(Pl, { checked: i.webhookActive, onChange: (S) => t((C) => {
        C.api.webhookActive = S;
      }, { module: "settings", ref: "Webhook", activity: S ? "Webhook enabled" : "Webhook disabled", prev: { active: !S }, next: { active: S } }), label: n("admin.webhookToggle") })] }), (0, D.jsx)("p", { className: "fine", children: n("admin.noRealCalls") }), (0, D.jsxs)("div", { className: "fallback-box", children: [(0, D.jsx)("b", { children: n("admin.fallbackTitle") }), (0, D.jsx)("span", { className: "muted small", children: n("admin.fallbackDesc") }), (0, D.jsxs)("div", { className: "toolbar tight", children: [(0, D.jsx)($, { label: n("admin.unlockAfter"), children: (0, D.jsx)("input", { id: "api-unlock", className: "num-in", type: "number", min: 1, max: 72, value: f, onChange: (S) => g(parseInt(S.target.value) || 1) }) }), (0, D.jsx)(ie, { icon: "save", disabled: f === i.unlockAfterHours, onClick: () => {
        t((S) => {
          S.api.unlockAfterHours = f;
        }, { module: "settings", ref: "API fallback", activity: "Manual-entry fallback time updated", prev: { hours: i.unlockAfterHours }, next: { hours: f } }), a(n("common.savedDemo"));
      }, children: n("common.save") }), y > 0 && (0, D.jsx)(De, { tone: "amber", label: n("admin.overridesNow", { n: y }) })] })] })] }), (0, D.jsxs)(Qe, { title: n("admin.usage"), note: (0, D.jsx)(Lo, {}), children: [(0, D.jsxs)("div", { className: Z("meter big", b * 100 >= i.warnAt && "warn"), children: [(0, D.jsx)("i", { style: { width: Math.min(100, b * 100) + "%" } }), (0, D.jsxs)("span", { children: [i.usedThisMonth, " / ", i.monthlyLimit, " ", n("admin.containersMonth")] })] }), (0, D.jsxs)("div", { className: "usage-split", children: [(0, D.jsxs)("span", { children: [(0, D.jsx)("b", { children: u }), " ", n("admin.apiTrackedNow")] }), (0, D.jsxs)("span", { children: [(0, D.jsx)("b", { children: h }), " ", n("admin.manualNow")] })] }), (0, D.jsxs)("div", { className: "toolbar tight", children: [(0, D.jsx)($, { label: n("admin.warnAt"), children: (0, D.jsx)("input", { id: "api-warn", className: "num-in", type: "number", min: 10, max: 100, value: d, onChange: (S) => p(parseInt(S.target.value) || 0) }) }), (0, D.jsx)(ie, { icon: "save", disabled: d === i.warnAt, onClick: () => {
        t((S) => {
          S.api.warnAt = d;
        }, { module: "settings", ref: "API usage warning", activity: "Usage warning updated", prev: { warnAt: i.warnAt + "%" }, next: { warnAt: d + "%" } }), a(n("common.savedDemo"));
      }, children: n("common.save") }), b * 100 >= i.warnAt && (0, D.jsx)(De, { tone: "amber", label: n("admin.usageWarn") })] }), (0, D.jsx)(rn, { children: n("admin.subscriptionPending") })] })] }), (0, D.jsx)(Qe, { title: n("admin.failedEvents"), note: (0, D.jsx)("span", { className: "sec-note", children: i.failedEvents.filter((S) => !S.retried).length }), children: (0, D.jsx)(Je, { rowKey: (S) => S.id, rows: i.failedEvents, cols: [{ key: "at", label: n("fields.dateTime"), className: "wrap", render: (S) => o(S.at) }, { key: "ev", label: n("admin.event"), className: "wrap", render: (S) => (0, D.jsxs)("div", { className: "two-line", children: [(0, D.jsx)("span", { className: "mono brk", children: S.event }), (0, D.jsxs)("small", { className: "mono brk", children: [S.ref, ", ", S.id] })] }) }, { key: "err", label: n("admin.error"), className: "wrap", render: (S) => S.error }, { key: "s", label: n("fields.status"), render: (S) => (0, D.jsx)(De, { status: S.retried ? "success" : "failed", label: S.retried ? n("admin.reprocessed") : n("admin.failed") }) }, { key: "act", label: "", render: (S) => !S.retried && (0, D.jsx)(ie, { size: "sm", icon: "refresh", onClick: () => {
        t((C) => {
          C.api.failedEvents.find((k) => k.id === S.id).retried = true;
        }, { module: "settings", ref: S.id, activity: "Webhook event reprocessed (simulated)", prev: { status: "failed" }, next: { status: "reprocessed" } }), a(n("admin.reprocessedToast"));
      }, children: n("admin.retry") }) }] }) })] });
    }
    function c2() {
      var m, u;
      let { data: e } = de(), { t, fmtDateTime: a } = J(), [n, o] = (0, et.useState)(""), [i, s] = (0, et.useState)("all"), [l, c] = (0, et.useState)(null), r = [...new Set(e.audit.map((h) => h.module))], d = e.audit.filter((h) => {
        var b;
        return (i === "all" || h.module === i) && (!n.trim() || [h.ref, h.activity, (b = sn(e, h.userId)) == null ? void 0 : b.name, h.related].some((y) => y == null ? void 0 : y.toLowerCase().includes(n.trim().toLowerCase())));
      }), p = (h) => h == null || h === "" ? "\u2014" : typeof h == "object" ? JSON.stringify(h) : String(h);
      return (0, D.jsxs)("div", { children: [(0, D.jsx)(Nt, { kind: "info", children: t("admin.auditIntro") }), (0, D.jsxs)("div", { className: "toolbar", children: [(0, D.jsx)(Lt, { id: "au-q", value: n, onChange: o, placeholder: t("admin.auditSearch") }), (0, D.jsx)(xe, { id: "au-mod", value: i, onChange: s, options: [{ value: "all", label: t("admin.allModules") }, ...r.map((h) => ({ value: h, label: t("modules." + h) }))] }), (0, D.jsx)("span", { className: "count", children: t("common.records", { n: d.length }) })] }), (0, D.jsx)(Je, { rowKey: (h) => h.id, rows: d, onRow: c, initialSort: { key: "ts", dir: -1 }, cols: [{ key: "ts", label: t("fields.dateTime"), render: (h) => a(h.ts), sort: (h) => h.ts }, { key: "r", label: t("fields.reference"), className: "wrap", render: (h) => (0, D.jsxs)("div", { className: "two-line", children: [(0, D.jsx)("span", { className: "mono", children: h.ref }), (0, D.jsx)("small", { children: t("modules." + h.module) })] }), sort: (h) => h.ref }, { key: "a", label: t("fields.activity"), render: (h) => h.activity }, { key: "u", label: t("fields.updatedBy"), render: (h) => {
        var b;
        return ((b = sn(e, h.userId)) == null ? void 0 : b.name) || h.userId;
      }, sort: (h) => {
        var b;
        return ((b = sn(e, h.userId)) == null ? void 0 : b.name) || "";
      } }] }), (0, D.jsx)(rt, { open: !!l, onClose: () => c(null), title: t("admin.auditDetail"), sub: (0, D.jsxs)(D.Fragment, { children: [(0, D.jsx)(V, { name: "lock", size: 12 }), " ", t("admin.readOnly")] }), size: "md", children: l && (0, D.jsxs)(D.Fragment, { children: [(0, D.jsxs)("div", { className: "form-grid g2", children: [(0, D.jsx)(_e, { label: t("fields.dateTime"), value: a(l.ts) }), (0, D.jsx)(_e, { label: t("fields.module"), value: t("modules." + l.module) }), (0, D.jsx)(_e, { label: t("fields.reference"), value: l.ref, mono: true }), (0, D.jsx)(_e, { label: t("admin.actualUser"), value: `${((m = sn(e, l.userId)) == null ? void 0 : m.name) || l.userId} (${((u = sn(e, l.userId)) == null ? void 0 : u.username) || "-"})` }), (0, D.jsx)(_e, { label: t("fields.activity"), value: l.activity }), (0, D.jsx)(_e, { label: t("admin.related"), value: l.related, mono: true })] }), (0, D.jsxs)("table", { className: "tbl diff", children: [(0, D.jsx)("thead", { children: (0, D.jsxs)("tr", { children: [(0, D.jsx)("th", { children: t("admin.field") }), (0, D.jsx)("th", { children: t("admin.prevValue") }), (0, D.jsx)("th", { children: t("admin.newValue") })] }) }), (0, D.jsxs)("tbody", { children: [[.../* @__PURE__ */ new Set([...Object.keys(l.prev || {}), ...Object.keys(l.next || {})])].map((h) => {
        var b, y;
        return (0, D.jsxs)("tr", { children: [(0, D.jsx)("td", { className: "mono", children: h }), (0, D.jsx)("td", { className: "old", children: p((b = l.prev) == null ? void 0 : b[h]) }), (0, D.jsx)("td", { className: "new", children: p((y = l.next) == null ? void 0 : y[h]) })] }, h);
      }), !l.prev && !l.next && (0, D.jsx)("tr", { children: (0, D.jsx)("td", { colSpan: 3, className: "muted", children: "\u2014" }) })] })] })] }) })] });
    }
    function d2() {
      let { data: e, update: t, toast: a, user: n, reset: o, enterDemo: i, exitDemo: s } = de(), [l, c] = (0, et.useState)(false), { t: r, fmtDateTime: d, lang: p } = J(), m = Co(ne()), u = [fs(m), m, (() => {
        let [R, K] = m.split("-Q").map(Number);
        return K === 4 ? `${R + 1}-Q1` : `${R}-Q${K + 1}`;
      })()], [h, b] = (0, et.useState)(m), [y, f] = (0, et.useState)(e.settings.targets[m] || 0);
      (0, et.useEffect)(() => {
        f(e.settings.targets[h] || 0);
      }, [h]);
      let [g, v] = (0, et.useState)(null), [A, S] = (0, et.useState)(false), [C, k] = (0, et.useState)(null), E = (R) => e.backups.find((K) => K.method === R), H = (R) => {
        v(R), setTimeout(() => {
          v(null), t((K) => {
            K.backups.unshift({ id: "BK-" + (105 + K.backups.length), method: R, at: Pe(), status: "success", size: R === "db" ? (18.4 + Math.random() * 0.3).toFixed(1) + " MB" : "12 sheets", by: n.name });
          }, { module: "settings", ref: R === "db" ? "Database Backup" : "Google Sheets Backup", activity: "Manual backup run (simulated)", prev: null, next: { status: "success" } }), a(r("admin.backupDone"));
        }, 1300);
      }, x = async (R) => {
        try {
          await navigator.clipboard.writeText(R), a(r("admin.copied"));
        } catch {
          a(r("admin.copyFail"), "warn");
        }
      }, U = { orders: e.orders.length, bookings: e.bookings.length, receipts: e.receipts.length, audit: e.audit.length }, B = ["Sales & Order", "Booking", "Shipment Tracking", "Payment", "Master Data", "Audit Trail"];
      return (0, D.jsxs)("div", { className: "sys", children: [(0, D.jsx)(Qe, { title: r("admin.sample"), extra: e.demoMode ? (0, D.jsx)(ie, { icon: "reset", size: "sm", id: "sys-demo-off", onClick: s, children: r("admin.sampleOff") }) : (0, D.jsx)(ie, { icon: "eye", size: "sm", id: "sys-demo-on", onClick: i, children: r("admin.sampleOn") }), children: (0, D.jsx)("p", { className: "fine", style: { margin: 0 }, children: r("admin.sampleHint") }) }), (0, D.jsx)(Qe, { title: r("admin.demoData"), extra: (0, D.jsx)(ie, { icon: "reset", kind: "danger", size: "sm", id: "sys-reset", onClick: () => c(true), children: r("common.resetDemo") }), children: (0, D.jsx)("p", { className: "fine", style: { margin: 0 }, children: r("admin.demoDataHint") }) }), (0, D.jsx)(Ua, { open: l, title: r("common.resetDemo"), message: r("common.resetConfirm"), danger: true, okLabel: r("common.reset"), onCancel: () => c(false), onOk: () => {
        c(false), o(), a(r("common.resetDone"));
      } }), (0, D.jsxs)("div", { className: "two-col", children: [(0, D.jsx)(Qe, { title: r("admin.general"), children: (0, D.jsxs)("div", { className: "form-grid g2", children: [(0, D.jsx)(_e, { label: r("admin.systemName"), value: e.settings.systemName }), (0, D.jsx)(_e, { label: r("admin.timezone"), value: e.settings.timezone }), (0, D.jsx)(_e, { label: r("admin.defaultLang"), value: "English (EN)" }), (0, D.jsx)(_e, { label: r("admin.currentLang"), value: p === "th" ? "\u0E44\u0E17\u0E22 (TH)" : "English (EN)" })] }) }), (0, D.jsx)(Qe, { title: r("admin.company"), children: (0, D.jsxs)("div", { className: "form-grid g2", children: [(0, D.jsx)(_e, { label: r("admin.companyName"), value: e.settings.company.name, span: 2 }), (0, D.jsx)(_e, { label: r("admin.companyNameTh"), value: e.settings.company.nameTh, span: 2 }), (0, D.jsx)(_e, { label: r("admin.website"), value: e.settings.company.website }), (0, D.jsx)(_e, { label: r("admin.taxId"), value: e.settings.company.taxId })] }) })] }), (0, D.jsxs)("div", { className: "two-col", children: [(0, D.jsxs)(Qe, { title: r("admin.target"), note: (0, D.jsx)("span", { className: "sec-note", children: r("dash.unitContainers") }), children: [(0, D.jsxs)("div", { className: "toolbar tight", children: [(0, D.jsx)($, { label: r("admin.quarter"), children: (0, D.jsx)(xe, { id: "tg-q", value: h, onChange: b, options: u.map((R) => ({ value: R, label: R })) }) }), (0, D.jsx)($, { label: r("admin.targetContainers"), children: (0, D.jsx)("input", { id: "tg-v", className: "num-in", type: "number", min: 0, value: y, onChange: (R) => f(parseInt(R.target.value) || 0) }) }), (0, D.jsx)(ie, { kind: "primary", icon: "save", disabled: y === (e.settings.targets[h] || 0), onClick: () => {
        t((R) => {
          R.settings.targets[h] = y;
        }, { module: "settings", ref: "Export target " + h, activity: "Export performance target updated", prev: { target: e.settings.targets[h] || 0 }, next: { target: y } }), a(r("admin.targetSaved"));
      }, children: r("common.save") })] }), (0, D.jsxs)("p", { className: "fine", children: [(0, D.jsx)("b", { children: r("admin.targetQ", { n: y * 3 }) }), ", ", r("admin.targetNote")] })] }), (0, D.jsx)(Qe, { title: r("admin.sysInfo"), children: (0, D.jsxs)("div", { className: "form-grid g3", children: [(0, D.jsx)(_e, { label: r("admin.version"), value: "0.1.0-prototype" }), (0, D.jsx)(_e, { label: r("admin.environment"), value: (0, D.jsx)(De, { tone: "amber", label: r("common.prototype"), dot: false }) }), (0, D.jsx)(_e, { label: r("admin.storage"), value: r("admin.storageVal") }), (0, D.jsx)(_e, { label: r("admin.seeded"), value: e.seededAt }), (0, D.jsx)(_e, { label: r("admin.recordCounts"), value: `${U.orders} PI, ${U.bookings} BK, ${U.receipts} RC`, span: 2 })] }) })] }), (0, D.jsxs)(Qe, { title: r("admin.backup"), note: (0, D.jsx)(Lo, {}), extra: (0, D.jsx)(ie, { size: "sm", icon: "history", onClick: () => S(true), children: r("admin.restore") }), children: [(0, D.jsx)("div", { className: "backup-cards", children: ["db", "sheets"].map((R) => {
        let K = E(R), le = e.settings.backup[R];
        return (0, D.jsxs)("div", { className: "bcard", children: [(0, D.jsxs)("div", { className: "bc-h", children: [(0, D.jsx)(V, { name: R === "db" ? "database" : "sheet", size: 20 }), (0, D.jsx)("b", { children: r("admin.backup_" + R) }), (0, D.jsx)(De, { status: (K == null ? void 0 : K.status) || "failed", label: (K == null ? void 0 : K.status) === "success" ? r("admin.healthy") : r("admin.lastFailed") })] }), (0, D.jsxs)("div", { className: "form-grid g3", children: [(0, D.jsx)(_e, { label: r("admin.lastBackup"), value: d(K == null ? void 0 : K.at) }), (0, D.jsx)(_e, { label: r("admin.nextBackup"), value: `${d($e(ne(), 0) + (R === "db" ? "T23:00:00" : "T23:30:00"))}` }), (0, D.jsx)(_e, { label: r("admin.schedule"), value: le.schedule })] }), R === "sheets" && (0, D.jsxs)("div", { className: "tree", children: [(0, D.jsx)("small", { className: "muted", children: r("admin.sheetsStructure") }), (0, D.jsx)("ul", { children: (0, D.jsxs)("li", { children: [(0, D.jsx)(V, { name: "folder", size: 13 }), "TCC Export Control Tower \u2014 Backup", (0, D.jsxs)("ul", { children: [(0, D.jsxs)("li", { children: [(0, D.jsx)(V, { name: "folder", size: 13 }), ne().slice(0, 4), (0, D.jsx)("ul", { children: B.map((ue) => (0, D.jsxs)("li", { children: [(0, D.jsx)(V, { name: "sheet", size: 13 }), ue] }, ue)) })] }), (0, D.jsxs)("li", { className: "muted", children: [(0, D.jsx)(V, { name: "folder", size: 13 }), Number(ne().slice(0, 4)) - 1] })] })] }) }), (0, D.jsx)("small", { className: "muted", children: r("admin.sheetsRule") })] }), (0, D.jsx)(ie, { icon: g === R ? "refresh" : "save", className: g === R ? "spin" : "", disabled: !!g, onClick: () => H(R), children: r(g === R ? "admin.running" : "admin.backupNow") })] }, R);
      }) }), (0, D.jsx)("h4", { className: "mini-h", children: r("admin.backupHistory") }), (0, D.jsx)(Je, { rowKey: (R) => R.id, rows: e.backups, maxHeight: 220, cols: [{ key: "at", label: r("fields.dateTime"), render: (R) => d(R.at) }, { key: "m", label: r("admin.method"), render: (R) => r("admin.backup_" + R.method) }, { key: "s", label: r("fields.status"), render: (R) => (0, D.jsx)(De, { status: R.status }) }, { key: "z", label: r("admin.size"), render: (R) => R.size }, { key: "by", label: r("admin.by"), render: (R) => R.by }] }), (0, D.jsx)(rn, { children: r("admin.backupPending") })] }), (0, D.jsx)(Qe, { title: r("admin.health"), note: (0, D.jsx)(Lo, {}), children: (0, D.jsx)("ul", { className: "health", children: e.errors.map((R) => (0, D.jsxs)("li", { className: Z("h-" + R.severity, R.resolved && "resolved"), children: [(0, D.jsxs)("button", { type: "button", className: "h-row", onClick: () => k(C === R.id ? null : R.id), children: [(0, D.jsx)(V, { name: R.severity === "error" ? "fail" : "alert", size: 16 }), (0, D.jsx)("b", { children: R.title }), (0, D.jsx)("span", { className: "muted", children: R.module }), (0, D.jsx)("span", { className: "muted", children: d(R.at) }), (0, D.jsx)(De, { status: R.resolved ? "resolved" : R.severity, label: R.resolved ? r("admin.resolved") : r("admin.sev_" + R.severity) }), (0, D.jsx)(V, { name: C === R.id ? "chevronUp" : "chevronDown", size: 14 })] }), C === R.id && (0, D.jsxs)("div", { className: "h-detail", children: [(0, D.jsx)("pre", { children: `[${R.id}] ${R.at}
Module: ${R.module}
${R.title}
${R.detail}` }), (0, D.jsx)(ie, { size: "sm", icon: "copy", onClick: () => x(`[${R.id}] ${R.at}
Module: ${R.module}
${R.title}
${R.detail}`), children: r("admin.copyDetails") })] })] }, R.id)) }) }), (0, D.jsx)(Ua, { open: A, title: r("admin.restore"), message: r("admin.restoreMsg"), onCancel: () => S(false), onOk: () => {
        S(false), a(r("admin.restoreSim"), "warn");
      } })] });
    }
