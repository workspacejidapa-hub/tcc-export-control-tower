    var ia = ee(tt());
    function qo(e, t, a) {
      var i, s;
      let n = {}, o = {};
      for (let l of a || [.../* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(t || {})])]) JSON.stringify(e == null ? void 0 : e[l]) !== JSON.stringify(t == null ? void 0 : t[l]) && (n[l] = (i = e == null ? void 0 : e[l]) != null ? i : null, o[l] = (s = t == null ? void 0 : t[l]) != null ? s : null);
      return { prev: n, next: o, changed: Object.keys(o).length > 0 };
    }
    var Ue = ee(ve());
    function _o(e) {
      return null;
    }
    function Jv({ pis: e, compact: t }) {
      let { data: a } = de(), { t: n, fmtDate: o } = J(), i = (s) => s == null || s === "" ? (0, Ue.jsx)("span", { className: "muted", children: n("salesPanel.notYet") }) : s;
      return (0, Ue.jsxs)("div", { className: "sales-panel", children: [(0, Ue.jsxs)("div", { className: "sp-head", children: [(0, Ue.jsx)("b", { children: n("salesPanel.title") }), (0, Ue.jsx)(_o, { who: "finance" }), (0, Ue.jsxs)("span", { className: "sp-lock", children: [(0, Ue.jsx)(V, { name: "lock", size: 12 }), n("salesPanel.readonly")] })] }), e.map((s) => {
        var r, d, p, m;
        let l = a.orders.find((u) => u.pi === s);
        if (!l) return null;
        let c = kt(a, l.customerId);
        return (0, Ue.jsxs)("div", { className: "sp-grid", children: [(0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: "PI" }), (0, Ue.jsx)("b", { className: "mono", children: l.pi })] }), (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: "REF" }), (0, Ue.jsxs)("span", { className: "mono", children: [i(l.ref), (r = l.refHistory) != null && r.length ? (0, Ue.jsxs)("small", { className: "muted", children: [", ", n("intake.oldRef", { r: l.refHistory.join(", ") })] }) : null] })] }), (0, Ue.jsxs)("div", { className: "w2", children: [(0, Ue.jsx)("small", { children: n("fields.customer") }), (0, Ue.jsx)("span", { children: i((d = Te(a, l.customerId)) == null ? void 0 : d.name) })] }), (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.country") }), (0, Ue.jsxs)("span", { children: [i((p = Eo(a, l.customerId)) == null ? void 0 : p.name), c && (0, Ue.jsxs)("small", { className: "muted", children: [", ", c.code] })] })] }), (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.salesDate") }), (0, Ue.jsx)("span", { children: i(l.salesDate && o(l.salesDate)) })] }), (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.incoterms") }), (0, Ue.jsx)("span", { children: i(l.incotermId) })] }), (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.paymentTerms") }), (0, Ue.jsx)("span", { children: i((m = qc(a, l.paymentTermId)) == null ? void 0 : m.code) })] }), !t && (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.salesUSD") }), (0, Ue.jsx)("span", { children: l.amountPending ? (0, Ue.jsx)("span", { className: "pend", children: n("intake.amountPendingShort") }) : i(l.amountUSD ? Se(l.amountUSD, 0) : "") })] }), !t && (0, Ue.jsxs)("div", { children: [(0, Ue.jsx)("small", { children: n("fields.salesRate") }), (0, Ue.jsx)("span", { children: i(l.salesRate ? Uo(l.salesRate) : "") })] }), l.note && (0, Ue.jsxs)("div", { className: "w4", children: [(0, Ue.jsx)("small", { children: n("fields.note") }), (0, Ue.jsx)("span", { children: l.note })] })] }, s);
      })] });
    }
