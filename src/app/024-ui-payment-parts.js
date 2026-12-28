    var Ht = ee(tt());
    var jn = ee(tt());
    var Gt = ee(ve());
    function k0({ options: e, value: t, onPick: a, placeholder: n, id: o, keepOpenAfterPick: i }) {
      let { t: s } = J(), [l, c] = (0, jn.useState)(""), [r, d] = (0, jn.useState)(false), [p, m] = (0, jn.useState)(0), u = (0, jn.useRef)(null), h = (0, jn.useMemo)(() => {
        let g = l.trim().toLowerCase();
        return (g ? e.filter((A) => A.pi.toLowerCase().includes(g) || A.customer.toLowerCase().includes(g)) : e).slice(0, 8);
      }, [l, e]), b = (0, jn.useMemo)(() => {
        let g = l.trim().toLowerCase();
        return g ? e.filter((v) => v.pi.toLowerCase().includes(g) || v.customer.toLowerCase().includes(g)).length : e.length;
      }, [l, e]), y = (g) => {
        a(g), c(""), m(0), i || d(false);
      }, f = t ? e.find((g) => g.pi === t) : void 0;
      return t && !i ? (0, Gt.jsxs)("div", { className: "pis-chosen", children: [(0, Gt.jsx)(V, { name: "fileText", size: 16 }), (0, Gt.jsx)("b", { className: "mono", children: t }), (0, Gt.jsx)("span", { className: "muted", children: f == null ? void 0 : f.customer }), (f == null ? void 0 : f.right) && (0, Gt.jsx)("span", { className: "pis-right", children: f.right }), (0, Gt.jsx)("button", { type: "button", className: "icon-btn", onClick: () => a(""), title: s("pis.change"), children: (0, Gt.jsx)(V, { name: "x", size: 15 }) })] }) : (0, Gt.jsxs)("div", { className: "pis", ref: u, onBlur: (g) => {
        var v;
        (v = u.current) != null && v.contains(g.relatedTarget) || d(false);
      }, children: [(0, Gt.jsx)(V, { name: "search", size: 15, className: "pis-ic" }), (0, Gt.jsx)("input", { id: o, value: l, placeholder: n || s("pis.ph"), autoComplete: "off", onFocus: () => d(true), onChange: (g) => {
        c(g.target.value), d(true), m(0);
      }, onKeyDown: (g) => {
        g.key === "ArrowDown" ? (g.preventDefault(), m((v) => Math.min(h.length - 1, v + 1))) : g.key === "ArrowUp" ? (g.preventDefault(), m((v) => Math.max(0, v - 1))) : g.key === "Enter" && h[p] ? (g.preventDefault(), y(h[p].pi)) : g.key === "Escape" && r && (g.stopPropagation(), d(false));
      } }), r && (0, Gt.jsxs)("div", { className: "pis-list", role: "listbox", children: [h.length === 0 && (0, Gt.jsx)("div", { className: "pis-empty", children: s("pis.none") }), h.map((g, v) => (0, Gt.jsxs)("button", { type: "button", role: "option", "aria-selected": v === p, className: Z("pis-opt", v === p && "hi"), onMouseEnter: () => m(v), onMouseDown: (A) => A.preventDefault(), onClick: () => y(g.pi), children: [(0, Gt.jsx)("b", { className: "mono", children: g.pi }), (0, Gt.jsx)("span", { children: g.customer }), g.right && (0, Gt.jsx)("small", { children: g.right })] }, g.pi)), b > h.length && (0, Gt.jsx)("div", { className: "pis-more", children: s("pis.more", { n: b - h.length }) })] })] });
    }
