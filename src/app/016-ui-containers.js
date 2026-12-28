    var qt = ee(tt());
    var Lf = ee(tt());
    var Me = ee(ve()), bi = (e = "40HC", t = "", a = false) => ({ id: "CN-" + Math.random().toString(36).slice(2, 10), no: t, typeId: e, seal: "", apiTracked: a && !!t, status: "booked", lastEvent: "Booking confirmed", lastEventDate: ne() });
    function $v(e, t, a, n) {
      let o = {}, i = new Set(e.bookings.filter((l) => l.bookingNo !== a).flatMap((l) => l.containers.map((c) => c.no)).filter(Boolean)), s = /* @__PURE__ */ new Set();
      for (let l of t) l.no && (/^[A-Z]{4}\d{7}$/.test(l.no) ? (s.has(l.no) || i.has(l.no)) && (o[l.id] = n("booking.errContDup")) : o[l.id] = n("booking.errContFormat"), s.add(l.no));
      return o;
    }
    function e0({ containers: e, onChange: t, errs: a = {}, ro: n, auto: o, showEvents: i = true }) {
      var h;
      let { data: s } = de(), { t: l, fmtDate: c } = J(), [r, d] = (0, Lf.useState)(false), p = (b, y) => t(e.map((f) => {
        if (f.id !== b) return f;
        let g = { ...f, ...y };
        return y.no !== void 0 && (g.no = y.no.toUpperCase().replace(/\s/g, ""), !f.no && g.no && o && (g.apiTracked = true), g.no || (g.apiTracked = false)), g;
      })), m = ((h = e[0]) == null ? void 0 : h.typeId) || "40HC", u = e.filter((b) => !b.no).length;
      return (0, Me.jsxs)("div", { className: "cont-ed", children: [(0, Me.jsx)("div", { className: "ce-bar", children: (0, Me.jsxs)("span", { className: "muted small", children: [l("booking.contCount", { n: e.length }), u > 0 && (0, Me.jsxs)("span", { className: "amber", children: [", ", l("booking.missingNos", { n: u })] })] }) }), (0, Me.jsxs)("table", { className: "cont-tbl", children: [(0, Me.jsx)("thead", { children: (0, Me.jsxs)("tr", { children: [(0, Me.jsx)("th", { className: "n", children: "#" }), (0, Me.jsx)("th", { children: l("fields.containerNo") }), (0, Me.jsx)("th", { children: l("fields.containerType") }), (0, Me.jsx)("th", { children: l("fields.seal") }), i && (0, Me.jsx)("th", { children: l("fields.lastEvent") }), (0, Me.jsx)("th", {})] }) }), (0, Me.jsxs)("tbody", { children: [e.length === 0 && (0, Me.jsx)("tr", { children: (0, Me.jsx)("td", { colSpan: 6, className: "muted", style: { textAlign: "center", padding: 16 }, children: l("booking.errNoCont") }) }), e.map((b, y) => (0, Me.jsxs)("tr", { children: [(0, Me.jsx)("td", { className: "n", children: y + 1 }), (0, Me.jsxs)("td", { children: [(0, Me.jsx)("input", { id: "cn-" + y, disabled: n, className: Z("mono cn-in", a[b.id] && "bad"), value: b.no, placeholder: l("booking.noYetPh"), maxLength: 11, onChange: (f) => p(b.id, { no: f.target.value }) }), a[b.id] && (0, Me.jsx)("small", { className: "err", children: a[b.id] })] }), (0, Me.jsx)("td", { children: (0, Me.jsx)(xe, { id: "ct-" + y, disabled: n, value: b.typeId, onChange: (f) => p(b.id, { typeId: f }), options: s.master.containerType.map((f) => ({ value: f.id, label: f.code })) }) }), (0, Me.jsx)("td", { children: (0, Me.jsx)("input", { id: "cs-" + y, disabled: n, className: "mono", value: b.seal === "\u2014" ? "" : b.seal, onChange: (f) => p(b.id, { seal: f.target.value.toUpperCase() }) }) }), i && (0, Me.jsx)("td", { className: "ev", children: (0, Me.jsxs)("div", { className: "two-line", children: [(0, Me.jsx)("span", { children: b.lastEvent }), (0, Me.jsx)("small", { children: c(b.lastEventDate) })] }) }), (0, Me.jsx)("td", { children: !n && (0, Me.jsx)("button", { type: "button", className: "icon-btn", title: l("common.remove"), onClick: () => t(e.filter((f) => f.id !== b.id)), children: (0, Me.jsx)(V, { name: "x", size: 16 }) }) })] }, b.id))] })] }), (0, Me.jsx)("p", { className: "fine", children: l("booking.contFormat") }), r && (0, Me.jsx)(DS, { onClose: () => d(false), onApply: (b) => {
        let y = [...e], f = 0;
        for (let g = 0; g < y.length && f < b.length; g++) y[g].no || (y[g] = { ...y[g], no: b[f++], apiTracked: o });
        for (; f < b.length; ) y.push(bi(m, b[f++], o));
        t(y), d(false);
      } })] });
    }
    function DS({ onClose: e, onApply: t }) {
      let { t: a } = J(), [n, o] = (0, Lf.useState)(""), i = n.toUpperCase().split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
      return (0, Me.jsxs)(rt, { open: true, size: "sm", title: a("booking.pasteNos"), onClose: e, footer: (0, Me.jsxs)(Me.Fragment, { children: [(0, Me.jsx)(ie, { icon: "x", onClick: e, children: a("common.cancel") }), (0, Me.jsx)(ie, { kind: "primary", icon: "check", disabled: !i.length, onClick: () => t(i), children: a("booking.pasteApply", { n: i.length }) })] }), children: [(0, Me.jsx)("p", { className: "fine top0", children: a("booking.pasteHelp") }), (0, Me.jsx)("textarea", { id: "paste-nos", rows: 8, className: "mono", value: n, onChange: (s) => o(s.target.value), placeholder: `MCLU1234567
MCLU2345678` })] });
    }
    var Fl = ee(tt());
    var ua = ee(ve()), t0 = (e) => (e.intakeKey || "").split("|");
    function a0({ b: e, onClose: t, onSaved: a }) {
      let { update: n, toast: o, user: i, data: s } = de(), { t: l } = J(), c = e.factory || { notified: "", customer: "" }, [r, d] = (0, Fl.useState)(c.notified), [p, m] = (0, Fl.useState)(c.ready || ""), [u, h] = (0, Fl.useState)(!c.ready), [b, y] = (0, Fl.useState)(false), f = r ? !u && !p ? l("validation.required") : "" : l("validation.required"), g = async () => {
        if (f) return;
        let v = { ...c, notified: r, ready: u ? void 0 : p };
        y(true), n((C) => {
          let k = C.bookings.find((U) => U.bookingNo === e.bookingNo);
          k && (k.factory = v);
          let [E, H] = t0(e), x = (C.intake || []).find((U) => U.pi === E && U.ref.toUpperCase() === H);
          x && (x.factory = v);
        }, { module: "booking", ref: e.bookingNo, activity: "Factory info edited", prev: { ready: c.ready || "ready", requested: c.notified }, next: { ready: v.ready || "ready", requested: v.notified }, related: e.pis.join(", ") }), a(v);
        let [A, S] = t0(e);
        if (A && s.intakeLive !== false) {
          let C = hs(v, e.createdDate);
          try {
            await As(A, S, { 20: C[0], 21: C[1], 23: C[3] }, { 20: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E1E\u0E23\u0E49\u0E2D\u0E21", 21: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07\u0E08\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D", 23: "\u0E23\u0E2D\u0E08\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D (\u0E27\u0E31\u0E19)" }, l("booking.editNote", { by: i.name }), wt(ne()), Sn(e.kind)), o(l("booking.factorySaved"));
          } catch {
            o(l("booking.sheetFail"), "warn");
          }
        } else o(l("booking.factorySaved"));
        y(false), t();
      };
      return (0, ua.jsx)(rt, { open: true, size: "sm", title: l("booking.factoryEdit"), onClose: t, footer: (0, ua.jsxs)(ua.Fragment, { children: [(0, ua.jsx)(ie, { kind: "ghost", onClick: t, children: l("common.cancel") }), (0, ua.jsx)(ie, { kind: "primary", icon: "check", id: "fe-save", disabled: !!f || b, onClick: g, children: l("common.save") })] }), children: (0, ua.jsxs)("div", { className: "form-grid g1", children: [(0, ua.jsx)($, { label: l("ready.requested"), required: true, error: r ? "" : f, children: (0, ua.jsx)(ht, { id: "fe-req", value: r, onChange: (v) => d(v.target.value) }) }), (0, ua.jsx)($, { label: l("ready.goodsReady"), required: true, error: !u && !p ? f : "", children: (0, ua.jsx)(ht, { id: "fe-ready", value: u ? "" : p, disabled: u, onChange: (v) => m(v.target.value) }) }), (0, ua.jsxs)("label", { className: "chk", children: [(0, ua.jsx)("input", { type: "checkbox", id: "fe-now", checked: u, onChange: (v) => h(v.target.checked) }), " ", l("ready.readyNow")] })] }) });
    }
    var Yl = ee(ve());
    function yi({ etd: e, eta: t }) {
      let { fmtDate: a } = J();
      return (0, Yl.jsxs)("div", { className: "two-line", children: [(0, Yl.jsx)("span", { children: a(e) }), (0, Yl.jsxs)("small", { children: ["\u2192 ", a(t)] })] });
    }
    var ta = ee(tt());
