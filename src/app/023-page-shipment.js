    var F = ee(ve());
    function Ff() {
      let { params: e } = de(), [n, o] = (0, Wa.useState)(e.shipBooking || "");
      return (0, Wa.useEffect)(() => {
        o(e.shipBooking || "");
      }, [e.key]), n ? (0, F.jsx)(KS, { no: n, onBack: () => o("") }) : (0, F.jsx)(FS, { onOpen: o });
    }
    var v0 = (e) => e.record === "active" && e.kind !== "trading" && (h0(e) || !!e.atd), _S = 3;
    function GS() {
      var o;
      let { data: e } = de(), t = ne(), a = (o = e.shipAlerts.blAfterAtdDays) != null ? o : 3, n = $e(t, _S);
      return (0, Wa.useMemo)(() => {
        let i = [];
        for (let s of e.bookings.filter(v0)) {
          let l = st(s), c = l.length > 1;
          for (let r of l) {
            let d = zt(r, t);
            !d && !r.blDone ? i.push({ kind: "atd", b: s, l: r, due: r.etd, multi: c, soon: r.etd <= n }) : r.blDone ? i.push({ kind: "done", b: s, l: r, due: Oa(r), multi: c, soon: false }) : i.push({ kind: "bl", b: s, l: r, due: d, multi: c, soon: Ce(t, d) >= a });
          }
        }
        return i.sort((s, l) => s.due.localeCompare(l.due));
      }, [e, t]);
    }
    function FS({ onOpen: e }) {
      let { data: t, params: a, go: gT } = de(), { t: n, fmtDate: o } = J(), i = ne(), s = GS(), sk = Kn(), [l, c] = (0, Wa.useState)("all"), r = (P) => {
        var ce;
        return ((ce = kt(t, P.customerId)) == null ? void 0 : ce.id) || "";
      }, d = (P) => l === "all" || r(P) === l, p = s.filter((P) => d(P.b)), m = t.master.region.map((P) => ({ id: P.id, name: P.name, n: s.filter((ce) => r(ce.b) === P.id).length })).filter((P) => P.n), u = ["atd", "bl", "done"], h = (P) => p.filter((ce) => ce.kind === P).length, [b, y] = (0, Wa.useState)(() => a.shipTab || (p.some((P) => P.kind === "atd") ? "atd" : "bl")), [f, g] = (0, Wa.useState)(""), [v, A] = (0, Wa.useState)({}), S = v[b] || {}, C = (P) => A((ce) => ({ ...ce, [b]: P })), k = (P) => P.pis.map((ce) => {
        var Ae;
        return (Ae = t.orders.find((T) => T.pi === ce)) == null ? void 0 : Ae.ref;
      }).filter(Boolean).join(", "), E = (P, ce, Ae) => {
        let T = k(P);
        return (0, F.jsxs)("span", { className: "pi-line", children: [(0, F.jsx)("button", { type: "button", className: "linkbtn link mono key-cell", title: n("shipment.viewTracking"), onClick: (W) => {
          W.stopPropagation(), gT("tracking", { booking: P.bookingNo });
        }, children: P.pis.join(", ") }), T && (0, F.jsxs)("span", { className: "mono key-cell", children: [" / ", T] }), Ae && ce && (0, F.jsxs)("small", { className: "muted", children: [", ", n("booking.groupN", { n: ce.idx })] })] });
      }, H = (P) => {
        var ce;
        return (ce = Te(t, P.customerId)) == null ? void 0 : ce.name;
      }, x = f.trim().toLowerCase(), U = (P) => !x || [P.bookingNo, ...P.pis, k(P), H(P), P.vessel, P.hbl].some((ce) => ce == null ? void 0 : ce.toLowerCase().includes(x)), B = (P) => {
        let ce = Ce(i, P);
        return (0, F.jsx)("span", { className: ce > 0 ? "neg" : ce < 0 ? "muted" : "b", children: ce > 0 ? n("shipment.after", { n: ce }) : ce < 0 ? n("shipment.before", { n: -ce }) : n("common.todayShort") });
      }, R = b === "all" ? [] : p.filter((P) => P.kind === b && U(P.b)), K = R.filter((P) => ca(S, hi(P.b))), le = t.bookings.filter(v0).filter(d).filter(U), ue = le.filter((P) => ca(S, hi(P))), z = b === "all" ? ue : K.map((P) => P.b), oe = b === "all" ? le.length : R.length, L = (P) => [...P.loadLog || []].map((ce) => ce.date).sort().pop(), pe = (P) => {
        let ce = [{ key: "pi", label: "PI / REF", render: (T) => E(T.b, T.l, T.multi), sort: (T) => T.b.pis[0] || "" }, { key: "c", label: n("fields.customer"), className: "wrap", render: (T) => (0, F.jsxs)(F.Fragment, { children: [H(T.b), T.b.trackingMethod === "auto" && (0, F.jsx)("span", { className: "api-pill", children: "API" })] }), sort: (T) => H(T.b) || "" }];
        if (P === "method") return [...ce, { key: "d", label: "ETD \u2192 ETA", className: "nw", render: (T) => (0, F.jsx)(yi, { etd: T.b.etd, eta: T.b.eta }), sort: (T) => T.b.etd }, { key: "ld", label: n("shipment.col.loaded"), className: "nw", render: (T) => o(L(T.b)) }, { key: "do", label: n("fields.trackingMethod"), render: (T) => (0, F.jsx)("span", { onClick: (W) => W.stopPropagation(), children: (0, F.jsx)(ld, { b: T.b, id: "shm-" + T.b.bookingNo }) }) }];
        if (P === "done") return [...ce, { key: "a", label: n("shipment.col.dep"), className: "nw", render: (T) => (0, F.jsx)(Kl, { d: zt(T.l, i), real: !!T.l.atd, k: "unconf" }) }, { key: "d", label: n("shipment.col.arr"), className: "nw", render: (T) => (0, F.jsx)(Kl, { d: T.due, real: !!T.l.ata, k: "est" }), sort: (T) => T.due }, { key: "st", label: n("fields.currentStatus"), render: (T) => (0, F.jsxs)(F.Fragment, { children: [(0, F.jsx)(De, { status: Xa(T.b) }), " ", (0, F.jsx)(xo, { b: T.b, short: true })] }) }];
        let Ae = P === "atd" ? "ETD" : n("shipment.col.dep");
        return [...ce, { key: "d", label: Ae, className: "nw", render: (T) => P === "bl" ? (0, F.jsx)(Kl, { d: T.due, real: !!T.l.atd, k: "unconf" }) : o(T.due), sort: (T) => T.due }, { key: "n", label: n("shipment.col.from", { d: Ae }), className: "nw", render: (T) => B(T.due), sort: (T) => T.due }, { key: "do", label: P === "bl" ? "B/L" : P.toUpperCase(), render: (T) => P === "bl" ? (0, F.jsx)(Gf, { b: T.b, l: T.l, id: "shb-" + T.b.bookingNo + "-" + T.l.idx }) : T.b.trackingMethod === "auto" && !sk.canDate(T.b) ? (0, F.jsx)("span", { className: "muted small", children: n("shipment.byApi") }) : (0, F.jsxs)("span", { className: "sh-do", children: [(0, F.jsx)(Vl, { b: T.b, l: T.l, k: P, id: "sh" + P + "-" + T.b.bookingNo + "-" + T.l.idx }), T.due <= i && (0, F.jsx)(YS, { k: "atd", items: [T], label: n("shipment.asEtdShort") })] }) }];
      };
      return (0, F.jsxs)("div", { className: "page", children: [(0, F.jsx)(St, { title: n("nav.shipment") }), (0, F.jsx)("div", { className: Z("rd-cards bk-cards sh-cards", b !== "all" && "has-on"), children: u.map((P) => (0, F.jsxs)("button", { type: "button", id: "sh-c-" + P, className: Z("rd-card", "shc-" + P, b === P && "on"), onClick: () => y(b === P ? "all" : P), "aria-pressed": b === P, children: [(0, F.jsx)("span", { className: "rc-lbl", children: n("shipment.k." + P) }), (0, F.jsx)("b", { children: h(P) })] }, P)) }), m.length > 1 && (0, F.jsx)("div", { className: "sh-rg", role: "group", "aria-label": n("shipment.region"), children: [{ id: "all", name: n("shipment.rgAll"), n: s.length }, ...m].map((P) => (0, F.jsxs)("button", { type: "button", id: "sh-rg-" + P.id, className: Z("chip", l === P.id && "on"), "aria-pressed": l === P.id, onClick: () => c(P.id), children: [P.name, " ", (0, F.jsxs)("small", { children: ["(", P.n, ")"] })] }, P.id)) }), (0, F.jsxs)("div", { className: "toolbar bk-tb", children: [b === "all" && (0, F.jsx)("h3", { className: "bk-lt", id: "sh-lt", children: n("shipment.listAll") }), (0, F.jsx)(Za, { id: "sh-pf", value: S, onChange: C, count: z.length, total: oe, containers: z.reduce((P, ce) => P + ce.containers.length, 0) }), (0, F.jsx)("span", { className: "sp" }), (0, F.jsx)(Lt, { id: "sh-q", value: f, onChange: g, placeholder: n("booking.searchPh") })] }), b !== "all" ? (0, F.jsx)(Je, { rowKey: (P) => P.kind + P.b.bookingNo + P.l.id, rows: K, onRow: (P) => e(P.b.bookingNo), initialSort: { key: "d", dir: b === "done" ? -1 : 1 }, rowClass: (P) => P.soon && b !== "method" ? "row-due" : "", cols: pe(b), empty: n("shipment.todoEmpty") }) : (0, F.jsx)(Je, { rowKey: (P) => P.bookingNo, rows: ue, onRow: (P) => e(P.bookingNo), initialSort: { key: "etd", dir: 1 }, cols: [{ key: "pi", label: "PI / REF", render: (P) => E(P), sort: (P) => P.pis[0] || "" }, { key: "c", label: n("fields.customer"), className: "wrap", render: (P) => H(P), sort: (P) => H(P) || "" }, { key: "etd", label: "ETD \u2192 ETA", className: "nw", render: (P) => (0, F.jsx)(yi, { etd: P.etd, eta: P.eta }), sort: (P) => P.etd }, { key: "m", label: n("fields.trackingMethod"), render: (P) => (0, F.jsx)("span", { className: P.trackingMethod === "none" ? "tm-none" : void 0, children: n("booking." + P.trackingMethod) }) }, { key: "atd", label: "ATD", className: "nw", render: (P) => (0, F.jsx)(Kl, { d: zt(st(P)[0], i), real: !!P.atd, k: "unconf" }), sort: (P) => P.atd || "" }, { key: "ata", label: "ATA", className: "nw", render: (P) => zt(st(P)[0], i) || P.ata ? (0, F.jsx)(Kl, { d: Oa(st(P)[0]), real: !!P.ata, k: "est" }) : (0, F.jsx)("span", { className: "muted", children: "\u2014" }), sort: (P) => P.ata || "" }, { key: "bl", label: "B/L", render: (P) => zt(st(P)[0], i) ? st(P).every((ce) => ce.blDone) ? (0, F.jsx)("span", { className: "pos", children: n("tracking.blIsDone") }) : (0, F.jsx)("span", { className: "amber", children: n("tracking.blNotYet") }) : (0, F.jsx)("span", { className: "muted", children: "\u2014" }) }, { key: "st", label: n("fields.currentStatus"), render: (P) => (0, F.jsx)(De, { status: Xa(P) }), sort: (P) => ln(P) }] })] });
    }
    function Kl({ d: e, real: t, k: a }) {
      let { t: n, fmtDate: o } = J();
      return e ? t ? (0, F.jsx)(F.Fragment, { children: o(e) }) : (0, F.jsxs)("span", { className: "est-d", children: [o(e), " ", (0, F.jsx)("small", { children: n("shipment." + a) })] }) : (0, F.jsx)("span", { className: "muted", children: "\u2014" });
    }
    function YS({ k: e, items: t, label: a, primary: n }) {
      let o = Kn();
      return (0, F.jsx)("button", { type: "button", className: Z("btn btn-sm", n ? "btn-primary vg-go" : "btn-default"), onClick: (i) => {
        i.stopPropagation(), o.setDates(t, e, (s) => e === "atd" ? s.etd : s.eta);
      }, children: a });
    }
    function KS({ no: e, onBack: t }) {
      var u, h, b, y, f;
      let { data: a, go: n } = de(), { t: o, fmtDate: i } = J(), s = a.bookings.find((g) => g.bookingNo === e);
      if (!s) return (0, F.jsxs)("div", { className: "page", children: [(0, F.jsx)(va, { to: o("nav.shipment"), onBack: t, current: e }), (0, F.jsx)("p", { children: o("common.noRecords") })] });
      let l = s.pis.map((g) => {
        var v;
        return (v = a.orders.find((A) => A.pi === g)) == null ? void 0 : v.ref;
      }).filter(Boolean).join(", "), c = (g) => a.master.port.find((v) => v.id === g), r = (u = a.master.shippingLine.find((g) => g.id === s.shippingLineId)) == null ? void 0 : u.name, d = (h = a.master.forwarder.find((g) => g.id === s.forwarderId)) == null ? void 0 : h.name, p = [...s.loadLog || []].map((g) => g.date).sort().pop(), m = [...s.containers.reduce((g, v) => g.set(v.typeId, (g.get(v.typeId) || 0) + 1), /* @__PURE__ */ new Map())].map(([g, v]) => `${v} \xD7 ${g}`).join(", ");
      return (0, F.jsxs)("div", { className: "page", children: [(0, F.jsx)(va, { to: o("nav.shipment"), onBack: t, current: (0, F.jsx)("span", { className: "mono", children: s.pis.join(", ") }) }), (0, F.jsxs)("div", { className: "ws-head", children: [(0, F.jsx)("div", { children: (0, F.jsxs)("h2", { className: "ws-key", children: [(0, F.jsx)("span", { className: "mono", children: s.pis.join(", ") }), l && (0, F.jsxs)(F.Fragment, { children: [(0, F.jsx)("span", { className: "dot", children: "/" }), (0, F.jsx)("span", { className: "mono", children: l })] }), (0, F.jsx)("span", { className: "dot", children: "/" }), (0, F.jsx)("span", { className: "ws-cust", children: (b = Te(a, s.customerId)) == null ? void 0 : b.name })] }) }), (0, F.jsx)("div", { className: "actions", children: (0, F.jsxs)("button", { type: "button", className: "linkbtn", id: "sh-view", onClick: () => n("tracking", { booking: s.bookingNo }), children: [o("shipment.viewTracking"), " ", (0, F.jsx)(V, { name: "arrowRight", size: 13 })] }) })] }), (0, F.jsxs)("div", { className: "sf-grid", children: [(0, F.jsxs)("div", { className: "sf-info", children: [(0, F.jsx)("h3", { className: "tk-h", children: o("shipment.fromBookingTitle") }), (0, F.jsxs)("dl", { children: [(0, F.jsx)("dt", { children: "Booking No." }), (0, F.jsxs)("dd", { children: [(0, F.jsx)("span", { className: "mono", children: s.bookingNo }), (0, F.jsx)("small", { children: [r, d].filter(Boolean).join(", ") })] }), (0, F.jsx)("dt", { children: o("fields.vessel") }), (0, F.jsxs)("dd", { children: [s.vessel, " ", s.voyage, s.motherVessel && (0, F.jsxs)("small", { children: [o("intake.f.mother"), ": ", s.motherVessel] })] }), (0, F.jsx)("dt", { children: "POL \u2192 POD" }), (0, F.jsxs)("dd", { children: [(y = c(s.polId)) == null ? void 0 : y.name, " \u2192 ", (f = c(s.podId)) == null ? void 0 : f.name, s.finalDest && (0, F.jsx)("small", { children: s.finalDest })] }), (0, F.jsx)("dt", { children: "ETD \u2192 ETA" }), (0, F.jsxs)("dd", { children: [i(s.etd), " \u2192 ", i(s.eta)] }), (0, F.jsx)("dt", { children: "B/L" }), (0, F.jsx)("dd", { children: (0, F.jsx)(y0, { b: s }) }), (0, F.jsx)("dt", { children: o("booking.colCont") }), (0, F.jsxs)("dd", { children: [m, p && (0, F.jsx)("small", { children: o("shipment.loadedOn", { d: i(p) }) })] })] }), (0, F.jsx)("div", { className: "sf-conts", children: s.containers.map((g) => (0, F.jsx)("span", { className: "mono", children: g.no || o("booking.noYet") }, g.id)) }), s.remark && (0, F.jsxs)("div", { className: "sf-rmk", children: [(0, F.jsx)(V, { name: "note", size: 14 }), (0, F.jsxs)("div", { children: [(0, F.jsx)("small", { children: o("fields.remark") }), (0, F.jsx)("p", { children: s.remark })] })] })] }), (0, F.jsx)(b0, { b: s }, s.bookingNo)] })] });
    }
