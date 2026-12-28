    var Wa = ee(tt());
    var vi = ee(tt());
    var te = ee(ve()), h0 = (e) => e.containers.length > 0 && e.containers.every((t) => t.no);
    function Kn() {
      let { data: e, update: t, toast: a, user: n } = de(), { t: o, fmtDate: i } = J(), s = uf(e), l = (u) => u.record === "active" && (u.trackingMethod === "manual" || u.trackingMethod === "auto" && s.active), c = (u, h, b, y, f) => t((g) => {
        let v = g.bookings.find((A) => A.bookingNo === u.bookingNo);
        b(v);
      }, { module: "tracking", ref: u.bookingNo, activity: h, prev: y, next: f, related: u.pis.join(", ") }), r = (u, h) => {
        c(u, "Tracking method set", (b) => {
          let y = b.containers.some((f) => f.apiTracked);
          b.trackingMethod = h, b.containers = b.containers.map((f) => ({ ...f, apiTracked: h === "auto" && !!f.no && (y ? f.apiTracked : true) }));
        }, { trackingMethod: u.trackingMethod }, { trackingMethod: h }), a(o("ship.methodSaved", { m: o("booking." + h) }));
      }, d = (u, h, b, y, f = false) => {
        let g = (S) => (f || a(o(S), "err"), false);
        if (y && y > ne()) return g("validation.notFuture");
        let v = zt(h);
        if (b === "ata" && y && !v) return g("ship.errNoAtd");
        if (b === "ata" && y && v && y < v || b === "atd" && y && h.ata && h.ata < y) return g("ship.errAtaBefore");
        if (b === "atd" && !y && h.ata) return g("ship.errClearAtd");
        let A = u.trackingMethod === "auto";
        return c(u, (b === "atd" ? "ATD" : "ATA") + " entered by Shipping", (S) => {
          var C;
          if (h.main) S[b] = y || void 0, b === "atd" && (S.etaDep = y ? S.eta : void 0);
          else {
            let k = S.splits.find((E) => E.id === h.id);
            k[b] = y || void 0, b === "atd" && (k.etaDep = y ? k.eta : void 0);
          }
          if (A) {
            let k = new Set(((C = S.manualOverride) == null ? void 0 : C.fields) || []);
            k.add(b), S.manualOverride = { at: Pe(), by: n.id, fields: [...k] };
          }
          if (y) for (let k of S.containers) h.containers.some((E) => E.id === k.id) && (k.lastEvent = b === "atd" ? "Vessel departed POL" : "Vessel arrived POD", k.lastEventDate = y);
        }, { group: h.idx, [b]: h[b] || "\u2014" }, { group: h.idx, [b]: y || "\u2014" }), f || a(y ? o(b === "atd" ? "ship.atdSaved" : "ship.ataSaved", { d: i(y) }) : o("common.savedDemo")), true;
      };
      return { canDate: l, save: c, setMethod: r, setDate: d, setDates: (u, h, b) => {
        let y = 0, f = 0;
        for (let g of u) {
          let v = b(g.l);
          v && l(g.b) && d(g.b, g.l, h, v, true) ? y++ : f++;
        }
        y ? a(o(h === "atd" ? "ship.atdBatch" : "ship.ataBatch", { n: y }) + (f ? " \u0E41\u0E25\u0E30" + o("ship.batchSkipped", { n: f, d: h === "atd" ? "ETD" : "ETA" }) : "")) : a(o("ship.batchNone"), "err");
      }, setBl: (u, h, b, y) => {
        c(u, b ? "B/L documents done" : "B/L documents tick removed", (f) => {
          let g = h.main ? f : f.splits.find((v) => v.id === h.id);
          g.blDone = b || void 0, g.blDoneAt = b ? ne() : void 0;
        }, { group: h.idx, blDone: !b }, { group: h.idx, blDone: b, hbl: u.hbl }), a(o(b ? "ship.blConfirmed" : "tracking.blSaved"));
      }, fb: s };
    }
    function ld({ b: e, id: t }) {
      let { t: a } = J(), n = Kn();
      return (0, te.jsx)("div", { className: "seg", role: "radiogroup", children: ["auto", "manual"].map((o) => (0, te.jsx)("button", { type: "button", id: t + "-" + o, role: "radio", "aria-checked": e.trackingMethod === o, disabled: e.record !== "active", className: Z("seg-b", e.trackingMethod === o && "on"), onClick: () => e.trackingMethod !== o && n.setMethod(e, o), children: a("booking." + o) }, o)) });
    }
    function Vl({ b: e, l: t, k: a, id: n, field: o }) {
      let { t: i, fmtDate: s } = J(), l = Kn(), c = t[a];
      return e.trackingMethod === "none" && e.record === "active" ? (0, te.jsx)("span", { className: "muted small", children: i("ship.chooseFirst") }) : !l.canDate(e) || a === "ata" && !zt(t) ? c ? (0, te.jsx)("b", { className: "nw", children: s(c) }) : (0, te.jsx)("span", { className: "muted", children: "\u2014" }) : (0, te.jsxs)("span", { className: "in-date", onClick: (r) => r.stopPropagation(), onKeyDown: (r) => r.stopPropagation(), children: [(0, te.jsx)(ht, { id: n, value: c || "", placeholder: a.toUpperCase(), onChange: (r) => l.setDate(e, t, a, r.target.value) }), o && (0, te.jsx)(qS, { b: e, l: t, k: a, id: n + "-note", field: true })] });
    }
    function qS({ b: e, l: t, k: a, id: n, field: o }) {
      let { t: i } = J(), s = Kn(), l = a === "atd" ? "atdNote" : "ataNote", c = t[l] || "", [r, d] = (0, vi.useState)(false), [p, m] = (0, vi.useState)(c), u = (f) => {
        let g = f.trim();
        g !== c && s.save(e, (a === "atd" ? "ATD" : "ATA") + " note", (v) => {
          let A = t.main ? v : v.splits.find((S) => S.id === t.id);
          A[l] = g || void 0;
        }, { group: t.idx, [l]: c || null }, { group: t.idx, [l]: g || null });
      }, h = t[a], b = a === "atd" ? t.etd : Ro(t), y = h && b && h > b ? Ce(h, b) : 0;
      return o && !y && !c ? null : o ? (0, te.jsxs)("label", { className: "dnote-f", children: [y > 0 && (0, te.jsx)("span", { className: "dnote-hint", children: i("ship.lateHint", { d: a === "atd" ? "ETD" : "ETA", n: y }) }), (0, te.jsxs)("small", { children: [i("ship.noteLbl"), " ", (0, te.jsx)("span", { className: "muted", children: i("ship.noteOpt") })] }), (0, te.jsx)("input", { id: n, className: "input", value: p, maxLength: 120, placeholder: i("ship.notePh"), onChange: (f) => m(f.target.value), onBlur: () => u(p), onKeyDown: (f) => f.key === "Enter" && f.target.blur() })] }) : r ? (0, te.jsx)("span", { className: "dnote ed", children: (0, te.jsx)("input", { id: n, className: "input", autoFocus: true, value: p, maxLength: 120, placeholder: i("ship.notePh"), onChange: (f) => m(f.target.value), onBlur: () => {
        d(false), u(p);
      }, onKeyDown: (f) => {
        f.key === "Enter" && f.target.blur(), f.key === "Escape" && (m(c), d(false));
      } }) }) : c ? (0, te.jsxs)("button", { type: "button", id: n, className: "dnote has", onClick: () => {
        m(c), d(true);
      }, children: [i("ship.noteLbl"), ": ", c] }) : (0, te.jsxs)("button", { type: "button", id: n, className: "dnote add", onClick: () => {
        m(""), d(true);
      }, children: [(0, te.jsx)(V, { name: "plus", size: 12 }), i("ship.noteAdd")] });
    }
    function Gf({ b: e, l: t, id: a }) {
      let { t: n } = J(), o = Kn();
      return !t.atd && !(t.etd && t.etd <= ne()) ? (0, te.jsx)("span", { className: "muted", children: "\u2014" }) : (0, te.jsxs)("label", { className: Z("bl-tick", t.blDone && "on"), onClick: (i) => i.stopPropagation(), children: [(0, te.jsx)("input", { type: "checkbox", id: a, checked: !!t.blDone, disabled: e.record !== "active", onChange: (i) => o.setBl(e, t, i.target.checked) }), n("ship.blOk")] });
    }
    function sd({ state: e, label: t, value: a, note: n, children: o }) {
      let { t: i } = J(), [s, l] = (0, vi.useState)(false), c = e === "now" || e === "open" || e === "done" && s;
      return (0, te.jsxs)("li", { className: Z("tk", "tk-" + e), children: [(0, te.jsx)("span", { className: "tk-dot", children: e === "done" ? (0, te.jsx)(V, { name: "check", size: 12, strokeWidth: 3 }) : null }), (0, te.jsxs)("div", { className: "tk-main", children: [(0, te.jsxs)("div", { className: "tk-top", children: [(0, te.jsx)("b", { children: t }), e === "done" && !s && (0, te.jsx)("span", { className: "tk-val", children: a }), e === "later" && (0, te.jsx)("span", { className: "muted tk-val", children: n }), e === "done" && (0, te.jsx)("button", { type: "button", className: "linkbtn tk-chg", onClick: () => l((r) => !r), children: i(s ? "ship.doneEdit" : "ship.change") })] }), e !== "later" && n && e !== "done" && (0, te.jsx)("small", { className: Z("tk-note", e === "now" && "neg"), children: n }), c && (0, te.jsx)("div", { className: "tk-ed", children: o })] })] });
    }
    function b0({ b: e }) {
      var U;
      let { user: t, data: a } = de(), { t: n, fmtDate: o, fmtDateTime: i } = J(), s = Kn(), l = ne(), c = (U = a.shipAlerts.blAfterAtdDays) != null ? U : 3, [r, d] = (0, vi.useState)(false), p = st(e), m = p.length > 1, u = e.record !== "active", h = e.trackingMethod === "auto", b = e.trackingMethod === "none", y = (B, R) => s.save(e, "API containers changed", (K) => {
        let le = K.containers.find((ue) => ue.id === B);
        le.apiTracked = R;
      }, { container: B, api: !R }, { container: B, api: R }), f = (B) => s.save(e, "Container group merged back", (R) => {
        R.splits = (R.splits || []).filter((K) => K.id !== B.id), R.splits.length || delete R.splits, R.creditLegId === B.id && delete R.creditLegId, R.containers.forEach((K) => {
          K.legId === B.id && delete K.legId;
        });
      }, { group: B.idx }, { group: null }), g = (B) => m ? (0, te.jsxs)("span", { className: "tk-g", children: [n("booking.groupN", { n: B.idx }), ": ", B.vessel] }) : null, v = (B) => {
        let R = Ce(l, B);
        return R > 0 ? n("ship.agoLate", { n: R }) : R === 0 ? n("common.todayShort") : n("common.inDays", { n: -R });
      }, A = p.every((B) => zt(B, l)), S = p.every((B) => B.blDone), C = p.every((B) => B.ata), k = (B, R, K) => B ? "done" : R ? K ? "now" : "open" : "later", E = zt(p[0], l), H = !!E, x = H || e.etd <= l;
      return (0, te.jsxs)("div", { className: "tk-card", children: [(0, te.jsx)("h3", { className: "tk-h", children: n("ship.workTitle") }), h && s.fb.active && (t == null ? void 0 : t.role) === "admin" && (0, te.jsx)(Nt, { kind: "warn", title: n("booking.fallbackTitle", { h: Math.floor(s.fb.hours) }), children: n("booking.fallbackText", { x: a.api.unlockAfterHours }) }), (0, te.jsxs)("ul", { className: "tk-list", children: [(0, te.jsxs)(sd, { state: b ? "now" : "done", label: n("ship.s.method"), value: n("booking." + e.trackingMethod) + (h ? ", " + (e.containers.some((B) => B.apiTracked) ? n("ship.apiN", { n: e.containers.filter((B) => B.apiTracked).length }) : n("ship.apiNone")) : ""), note: b ? n("booking.trkNoneHint") : void 0, children: [(0, te.jsx)(ld, { b: e, id: "sp-tm" }), h && (0, te.jsx)("div", { className: "sf-chips", children: e.containers.map((B) => (0, te.jsxs)("label", { className: Z("chip", B.apiTracked && "on", !B.no && "dis"), children: [(0, te.jsx)("input", { type: "checkbox", id: "sp-api-" + B.id, checked: B.apiTracked, disabled: u || !B.no, onChange: (R) => y(B.id, R.target.checked) }), (0, te.jsx)("span", { className: "mono", children: B.no || n("booking.noYet") })] }, B.id)) })] }), (0, te.jsxs)(sd, { state: b || h && !s.fb.active && !A ? "later" : k(A, true, e.etd <= l), label: n("ship.s.atd"), value: p.map((B) => (0, te.jsxs)("span", { children: [g(B), " ", B.atd ? o(B.atd) : (0, te.jsxs)("span", { className: "est-d", children: [o(zt(B, l)), " ", (0, te.jsx)("small", { children: n("shipment.unconf") })] }), B.atdNote ? (0, te.jsxs)("span", { className: "tk-nv", children: [n("ship.noteLbl"), ": ", B.atdNote] }) : B.atd && B.atd > B.etd && (0, te.jsx)("span", { className: "tk-late", children: n("ship.lateDone", { d: "ETD", n: Ce(B.atd, B.etd) }) })] }, B.id)), note: b ? n("ship.afterMethod") : h && !s.fb.active ? n("ship.fromApi") : "ETD " + o(e.etd) + " (" + v(e.etd) + ")", children: [p.map((B) => (0, te.jsxs)("div", { className: "tk-sub", children: [g(B), (0, te.jsx)(Vl, { b: e, l: B, k: "atd", id: "sp-atd-" + B.idx, field: true }), !B.main && !u && !B.atd && (0, te.jsx)("button", { type: "button", className: "linkbtn", onClick: () => f(B), children: n("booking.unsplit") })] }, B.id)), h && H && !u && (0, te.jsxs)("button", { type: "button", className: "linkbtn sf-split", id: "sp-split", onClick: () => d(true), children: [(0, te.jsx)(V, { name: "split", size: 13 }), " ", n("ship.splitAsk")] })] }), (0, te.jsx)(sd, { state: k(S, x, x && Ce(l, E || e.etd) >= c), label: n("ship.s.bl"), value: (0, te.jsx)("span", { className: "pos", children: n("ship.blConfirmedOn", { d: o(p.map((B) => B.blDoneAt).filter(Boolean).sort().pop()) }) }), note: x ? n("ship.blSince", { n: Ce(l, E || e.etd) }) : n("ship.afterEtd"), children: p.filter((B) => B.atd || B.etd <= l).map((B) => (0, te.jsxs)("div", { className: "tk-sub", children: [g(B), (0, te.jsx)(Gf, { b: e, l: B, id: "sp-bl-" + B.idx })] }, B.id)) }), (0, te.jsxs)(sd, { state: H ? C ? "done" : h && !s.fb.active ? "later" : "open" : "later", label: n("ship.s.ataOpt"), value: p.map((B) => (0, te.jsxs)("span", { children: [g(B), " ", o(B.ata), B.ataNote ? (0, te.jsxs)("span", { className: "tk-nv", children: [n("ship.noteLbl"), ": ", B.ataNote] }) : B.ata && B.ata > Ro(B) && (0, te.jsx)("span", { className: "tk-late", children: n("ship.lateDone", { d: "ETA", n: Ce(B.ata, Ro(B)) }) })] }, B.id)), note: H ? h && !s.fb.active ? n("ship.fromApi") : n("ship.estArr", { d: o(Oa(p[0])) }) : n("ship.afterAtd"), children: [p.filter((B) => zt(B, l)).map((B) => (0, te.jsxs)("div", { className: "tk-sub", children: [g(B), (0, te.jsx)(Vl, { b: e, l: B, k: "ata", id: "sp-ata-" + B.idx, field: true })] }, B.id)), m && (0, te.jsxs)("div", { className: "tk-sub", children: [(0, te.jsx)("small", { className: "muted", children: n("booking.creditLeg") }), (0, te.jsx)(xe, { id: "sp-credit", value: e.creditLegId || "main", disabled: u, onChange: (B) => s.save(e, "Credit group changed", (R) => {
        R.creditLegId = B === "main" ? void 0 : B;
      }, { creditGroup: e.creditLegId || "main" }, { creditGroup: B }), options: p.map((B) => ({ value: B.id, label: `${n("booking.groupN", { n: B.idx })}, ${B.vessel} ${B.voyage}` })) })] })] })] }), e.manualOverride && h && (0, te.jsxs)("p", { className: "override-note", children: [(0, te.jsx)(V, { name: "pencil", size: 13 }), n("booking.overrideNoteShort", { f: e.manualOverride.fields.map((B) => B.toUpperCase()).join(", "), at: i(e.manualOverride.at) })] }), r && (0, te.jsx)(u0, { b: e, onClose: () => d(false), onAdd: (B, R, K) => {
        s.save(e, "Containers split to another vessel", (le) => {
          le.splits = [...le.splits || [], B], le.containers = le.containers.map((ue) => R.includes(ue.id) ? { ...ue, legId: B.id, apiTracked: ue.id === K } : ue);
        }, { groups: p.length }, { groups: p.length + 1, vessel: B.vessel }), d(false);
      } })] });
    }
    function y0({ b: e }) {
      var b, y, f, g;
      let { data: t, user: a, toast: n } = de(), { t: o, fmtDateTime: i } = J(), s = Kn(), [l, c] = (0, vi.useState)(false), [r, d] = (0, vi.useState)(e.hbl || ""), p = ((y = (b = (t.intake || []).find((v) => e.intakeKey && e.intakeKey === oa(v.pi, v.ref))) == null ? void 0 : b.bl) == null ? void 0 : y.trim().toUpperCase()) || "", m = (f = e.hblLog) == null ? void 0 : f[e.hblLog.length - 1], u = e.record === "active" && !!e.atd, h = () => {
        let v = r.trim().toUpperCase();
        v !== (e.hbl || "") && (s.save(e, "B/L number changed by Shipping", (A) => {
          A.hblLog = [...A.hblLog || [], { at: Pe(), by: a == null ? void 0 : a.id, from: A.hbl || "", to: v }], A.hbl = v || void 0;
        }, { hbl: e.hbl || "\u2014" }, { hbl: v || "\u2014" }), n(st(e).some((A) => A.blDone) ? o("ship.blChangedDocs") : o("ship.blChanged"), st(e).some((A) => A.blDone) ? "warn" : "ok")), c(false);
      };
      return l ? (0, te.jsxs)("div", { className: "bln-ed", children: [(0, te.jsx)("input", { id: "bln-in", className: "mono", autoFocus: true, value: r, placeholder: o("ship.hblPh"), onChange: (v) => d(v.target.value.toUpperCase()), onKeyDown: (v) => {
        v.key === "Enter" && h(), v.key === "Escape" && (d(e.hbl || ""), c(false));
      } }), (0, te.jsx)("button", { type: "button", className: "btn btn-sm btn-primary", id: "bln-save", onClick: h, children: o("common.save") }), (0, te.jsx)("button", { type: "button", className: "linkbtn", onClick: () => {
        d(e.hbl || ""), c(false);
      }, children: o("common.cancel") })] }) : (0, te.jsxs)(te.Fragment, { children: [(0, te.jsxs)("span", { className: "bln", children: [e.hbl ? (0, te.jsx)("span", { className: "mono", children: e.hbl }) : (0, te.jsx)("span", { className: "muted", children: "\u2014" }), u && (0, te.jsxs)("button", { type: "button", className: "linkbtn", id: "bln-edit", onClick: () => {
        d(e.hbl || ""), c(true);
      }, children: [(0, te.jsx)(V, { name: "pencil", size: 12 }), " ", o("common.edit")] })] }), m ? (0, te.jsxs)("small", { children: [o(m.from ? "ship.blEdited" : "ship.blAdded", { f: m.from, by: ((g = t.users.find((v) => v.id === m.by)) == null ? void 0 : g.name) || "\u2014" }), ", ", i(m.at)] }) : e.hbl && e.hbl === p ? (0, te.jsx)("small", { children: o("ship.blFromSheet") }) : e.hbl ? null : (0, te.jsx)("small", { children: o("ship.blNone") }), !u && e.record === "active" && (0, te.jsx)("small", { children: o("ship.blBeforeAtd") })] });
    }
