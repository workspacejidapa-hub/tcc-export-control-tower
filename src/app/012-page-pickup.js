    var cn = ee(tt());
    var qe = ee(ve()), nd = (e) => `${e.pi.trim()}|${e.ref.trim().toUpperCase()}|${e.loadDate}`, Zv = (e, t) => [e.at.replace("T", " ").slice(0, 16), e.customer, e.pi, e.ref, wt(e.loadDate), e.transport, String(e.qty), t], Xv = 0;
    function _l() {
      let { data: e, update: t } = de(), a = (0, cn.useRef)(e);
      a.current = e;
      let n = (o) => {
        var i;
        return ((i = a.current.users.find((s) => s.id === o)) == null ? void 0 : i.name) || o;
      };
      (0, cn.useEffect)(() => {
        let o = false;
        if (!(Date.now() - Xv < 30 * 1e3)) return Xv = Date.now(), (async () => {
          try {
            let i = await Vv();
            if (o) return;
            let s = i.filter((r) => r[2]).map((r, d) => ({ id: "pk-s" + d + "-" + r[2], at: (r[0] || "").replace(" ", "T"), by: r[7] || "", customer: r[1] || "", pi: r[2], ref: r[3] || "", loadDate: jt(r[4] || "") || r[4] || "", transport: r[5] || "", qty: Number(r[6]) || 0 })), l = new Set(s.map(nd)), c = (a.current.pickups || []).filter((r) => r.pending && !l.has(nd(r)));
            for (let r of c) try {
              await Cf(Zv(r, n(r.by))), r.pending = false;
            } catch {
            }
            t((r) => {
              r.pickups = [...s, ...c.map((d) => ({ ...d }))], r.pickupSync = Pe();
            });
          } catch {
          }
        })(), () => {
          o = true;
        };
      }, []);
    }
    function If() {
      let { data: e, toast: t, user: a } = de(), { t: n, fmtDate: o } = J(), [i, s] = (0, cn.useState)(""), [l, c] = (0, cn.useState)({}), [r, d] = (0, cn.useState)(false), p = (f) => {
        var g;
        return ((g = e.users.find((v) => v.id === f)) == null ? void 0 : g.name) || f;
      };
      _l();
      let m = e.pickups || [], u = i.trim().toLowerCase(), h = (f) => !u || [f.customer, f.pi, f.ref, f.transport].some((g) => g.toLowerCase().includes(u)), b = m.filter(h), y = b.filter((f) => ca(l, f.loadDate));
      return (0, qe.jsxs)("div", { className: "page", children: [(0, qe.jsx)(St, { title: n("nav.pickup"), actions: (0, qe.jsxs)(qe.Fragment, { children: [(0, qe.jsxs)("a", { className: "btn", href: Yv, target: "_blank", rel: "noreferrer", id: "pk-sheet", children: [(0, qe.jsx)(V, { name: "sheet", size: 16 }), n("pickup.openSheet")] }), (0, qe.jsx)(ie, { kind: "primary", icon: "plus", id: "pk-add", onClick: () => d(true), children: n("pickup.add") })] }) }), (0, qe.jsxs)("div", { className: "toolbar bk-tb", children: [(0, qe.jsx)(Za, { id: "pk-pf", value: l, onChange: c, count: y.length, total: b.length, containers: y.reduce((f, g) => f + (g.qty || 0), 0) }), (0, qe.jsx)("span", { className: "sp" }), (0, qe.jsx)(Lt, { id: "pk-q", value: i, onChange: s, placeholder: n("booking.searchPh") })] }), (0, qe.jsx)(Je, { rowKey: (f) => f.id, rows: y, initialSort: { key: "ld", dir: -1 }, cols: [{ key: "pi", label: "PI", render: (f) => (0, qe.jsx)("span", { className: "mono key-cell", children: f.pi }), sort: (f) => f.pi }, { key: "ref", label: "REF", render: (f) => (0, qe.jsx)("span", { className: "mono key-cell", children: f.ref || "\u2014" }), sort: (f) => f.ref }, { key: "c", label: n("pickup.customer"), className: "wrap", render: (f) => f.customer, sort: (f) => f.customer }, { key: "ld", label: n("pickup.loadDate"), className: "nw", render: (f) => o(f.loadDate), sort: (f) => f.loadDate }, { key: "tr", label: n("pickup.transport"), className: "wrap", render: (f) => f.transport || "\u2014" }, { key: "n", label: n("pickup.qty"), className: "nw", render: (f) => (0, qe.jsx)("b", { children: f.qty }), sort: (f) => f.qty }, { key: "by", label: n("pickup.by"), className: "nw", render: (f) => (0, qe.jsxs)("span", { className: "muted", children: [p(f.by), f.pending && (0, qe.jsxs)("small", { className: "amber", children: [", ", n("pickup.pending")] })] }) }] }), r && (0, qe.jsx)(vS, { onClose: () => d(false), onSaved: (f, g) => {
        t(n(g ? "pickup.saved" : "pickup.savedLocal", { pi: f.pi, n: f.qty }), g ? void 0 : "warn");
      }, userId: a.id, userName: a.name })] });
    }
    function vS({ onClose: e, onSaved: t, userId: a, userName: n }) {
      let { data: o, update: i } = de(), { t: s } = J(), [l, c] = (0, cn.useState)({ customer: "", pi: "", ref: "", loadDate: ne(), transport: "", qty: "" }), [r, d] = (0, cn.useState)({}), [p, m] = (0, cn.useState)(false), u = (b) => (y) => c((f) => ({ ...f, [b]: y.target.value })), h = async () => {
        let b = {};
        l.customer.trim() || (b.customer = s("validation.required")), l.pi.trim() ? /^\d+$/.test(l.pi.trim()) || (b.pi = s("pickup.errPI")) : b.pi = s("validation.required"), l.loadDate || (b.loadDate = s("validation.required")), Number(l.qty) >= 1 || (b.qty = s("pickup.errQty"));
        let y = { id: "pk-" + Date.now(), at: Pe(), by: a, customer: l.customer.trim().toUpperCase(), pi: l.pi.trim(), ref: l.ref.trim().toUpperCase(), loadDate: l.loadDate, transport: l.transport.trim().toUpperCase(), qty: Math.floor(Number(l.qty)) };
        if (!b.pi && (o.pickups || []).some((g) => nd(g) === nd(y)) && (b.pi = s("pickup.dup", { pi: y.pi, ref: y.ref || "\u2014" })), d(b), Object.keys(b).length) return;
        m(true);
        let f = true;
        try {
          await Cf(Zv(y, n));
        } catch {
          f = false;
        }
        i((g) => {
          g.pickups = [...g.pickups || [], { ...y, pending: !f }];
        }, { module: "booking", ref: y.pi, activity: "Customer Pickup saved", prev: null, next: { customer: y.customer, ref: y.ref, loadDate: y.loadDate, transport: y.transport, containers: y.qty } }), m(false), t(y, f), e();
      };
      return (0, qe.jsx)(rt, { open: true, size: "md", title: s("pickup.title"), sub: s("pickup.note"), onClose: e, footer: (0, qe.jsxs)(qe.Fragment, { children: [(0, qe.jsx)(ie, { kind: "ghost", onClick: e, children: s("common.cancel") }), (0, qe.jsx)(ie, { kind: "primary", icon: "check", id: "pk-save", disabled: p, onClick: h, children: s("pickup.save") })] }), children: (0, qe.jsxs)("div", { className: "form-grid g2", children: [(0, qe.jsx)($, { label: s("pickup.customer"), required: true, error: r.customer, span: 2, children: (0, qe.jsx)("input", { id: "pk-customer", value: l.customer, onChange: u("customer") }) }), (0, qe.jsx)($, { label: "PI", required: true, error: r.pi, children: (0, qe.jsx)("input", { id: "pk-pi", className: "mono", inputMode: "numeric", value: l.pi, onChange: u("pi") }) }), (0, qe.jsx)($, { label: "REF", children: (0, qe.jsx)("input", { id: "pk-ref", className: "mono", value: l.ref, onChange: u("ref") }) }), (0, qe.jsx)($, { label: s("pickup.loadDate"), required: true, error: r.loadDate, children: (0, qe.jsx)(ht, { id: "pk-ld", value: l.loadDate, onChange: u("loadDate") }) }), (0, qe.jsx)($, { label: s("pickup.qty"), required: true, error: r.qty, children: (0, qe.jsx)("input", { id: "pk-qty", type: "number", min: 1, step: 1, value: l.qty, onChange: u("qty") }) }), (0, qe.jsx)($, { label: s("pickup.transport"), span: 2, children: (0, qe.jsx)("input", { id: "pk-tr", value: l.transport, placeholder: s("pickup.transportPh"), onChange: u("transport") }) })] }) });
    }
