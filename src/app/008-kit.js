    var Q = ee(ve()), Se = (e, t = 2) => e == null || isNaN(e) ? "\u2014" : e.toLocaleString("en-US", { minimumFractionDigits: t, maximumFractionDigits: t });
    var Uo = (e) => e == null || !e ? "\u2014" : e.toFixed(2), xl = (e, t = 2) => e == null ? "\u2014" : (e > 0 ? "+" : e < 0 ? "\u2212" : "") + Math.abs(e).toLocaleString("en-US", { minimumFractionDigits: t, maximumFractionDigits: t });
    var Z = (...e) => e.filter(Boolean).join(" "), iS = { bkCancelled: "red", rebook: "amber", paid: "green", partial: "amber", unpaid: "gray", overdue: "red", awaiting: "blue", inTransit: "navy", delayed: "red", pastEtd: "amber", pastEta: "amber", arrived: "green", allocated: "green", partiallyAllocated: "amber", unallocated: "red", pendingPI: "amber", notSent: "gray", sent: "green", revised: "amber", active: "green", closed: "gray", inactive: "gray", draft: "gray", confirmed: "blue", booked: "navy", shipped: "navy", completed: "green", cancelled: "red", auto: "navy", manual: "gray", past: "gray", today: "amber", upcoming: "blue", connected: "green", failed: "red", success: "green", error: "red", warning: "amber", resolved: "gray" };
    function De({ status: e, label: t, tone: a, dot: n = true, onClick: o, title: i }) {
      let { t: s } = J(), l = a || iS[e || ""] || "gray", c = t != null ? t : s("status." + e);
      return (0, Q.jsxs)(o ? "button" : "span", { type: o ? "button" : void 0, className: Z("badge", "b-" + l, o && "clickable"), onClick: o, title: i, children: [n && (0, Q.jsx)("i", {}), c, o && (0, Q.jsx)(V, { name: "arrowRight", size: 11 })] });
    }
    function Lo({ label: e }) {
      let { t } = J();
      return (0, Q.jsx)("span", { className: "mock-tag", title: t("common.mockTip"), children: e || t("common.simulated") });
    }
    function Nt({ kind: e = "info", title: t, children: a }) {
      return (0, Q.jsxs)("div", { className: "banner bn-" + e, children: [(0, Q.jsx)(V, { name: e === "info" ? "info" : e === "err" ? "fail" : "alert", size: 16 }), (0, Q.jsxs)("div", { children: [t && (0, Q.jsx)("b", { children: t }), a && (0, Q.jsxs)("span", { children: [" ", a] })] })] });
    }
    function rn({ children: e }) {
      return (0, Q.jsxs)("span", { className: "pending-note", children: [(0, Q.jsx)(V, { name: "clock", size: 12 }), e] });
    }
    function ie({ icon: e, iconRight: t, children: a, kind: n = "default", size: o, ...i }) {
      let s = o === "sm" ? 14 : 16;
      return (0, Q.jsxs)("button", { type: "button", ...i, className: Z("btn", "btn-" + n, o === "sm" && "btn-sm", i.className), children: [e && (0, Q.jsx)(V, { name: e, size: s }), a, t && (0, Q.jsx)(V, { name: t, size: s })] });
    }
    function va({ to: e, onBack: t, current: a }) {
      let { t: n } = J();
      return (0, Q.jsxs)("div", { className: "backbar", children: [(0, Q.jsx)(ie, { size: "sm", icon: "arrowLeft", onClick: t, children: n("common.backTo", { page: e }) }), (0, Q.jsx)("span", { className: "crumb-sep", children: "/" }), (0, Q.jsx)("span", { className: "crumb-cur", children: a })] });
    }
    function St({ title: e, sub: t, actions: a, status: n }) {
      return (0, Q.jsxs)("div", { className: "page-head", children: [(0, Q.jsxs)("div", { children: [(0, Q.jsxs)("h1", { children: [e, n] }), t && (0, Q.jsx)("p", { className: "sub", children: t })] }), (0, Q.jsx)("div", { className: "actions", children: a })] });
    }
    function $({ label: e, children: t, hint: a, error: n, required: o, span: i }) {
      return (0, Q.jsxs)("label", { className: Z("field", n && "has-err"), style: i ? { gridColumn: `span ${i}` } : void 0, children: [(0, Q.jsxs)("span", { className: "lbl", children: [e, o && (0, Q.jsx)("em", { children: "*" })] }), t, n ? (0, Q.jsx)("small", { className: "err", children: n }) : a ? (0, Q.jsx)("small", { className: "hint", children: a }) : null] });
    }
    function _e({ label: e, value: t, mono: a, span: n }) {
      return (0, Q.jsxs)("div", { className: "field ro", style: n ? { gridColumn: `span ${n}` } : void 0, children: [(0, Q.jsx)("span", { className: "lbl", children: e }), (0, Q.jsx)("div", { className: Z("ro-val", a && "mono"), children: t != null ? t : "\u2014" })] });
    }
    function Lt({ value: e, onChange: t, placeholder: a, id: n }) {
      let { t: o } = J();
      return (0, Q.jsxs)("div", { className: "search", children: [(0, Q.jsx)(V, { name: "search", size: 15 }), (0, Q.jsx)("input", { id: n, value: e, onChange: (i) => t(i.target.value), placeholder: a || o("common.search") }), e && (0, Q.jsx)("button", { type: "button", onClick: () => t(""), "aria-label": o("common.clear"), children: (0, Q.jsx)(V, { name: "x", size: 14 }) })] });
    }
    function xe({ value: e, onChange: t, options: a, id: n, className: o, disabled: i }) {
      return (0, Q.jsx)("select", { id: n, className: o, value: e, onChange: (s) => t(s.target.value), disabled: i, children: a.map((s) => (0, Q.jsx)("option", { value: s.value, children: s.label }, s.value)) });
    }
    function Pl({ checked: e, onChange: t, label: a, disabled: n }) {
      return (0, Q.jsxs)("label", { className: Z("toggle", n && "dis"), children: [(0, Q.jsx)("input", { type: "checkbox", checked: e, disabled: n, onChange: (o) => t(o.target.checked) }), (0, Q.jsx)("span", { className: "track", children: (0, Q.jsx)("span", {}) }), a && (0, Q.jsx)("span", { className: "tl", children: a })] });
    }
    function ht({ value: e, onChange: t, id: a, disabled: n, placeholder: o }) {
      let { fmtDate: i, t: s } = J();
      return (0, Q.jsxs)("div", { className: Z("date-in", n && "dis"), children: [(0, Q.jsx)(V, { name: "calendar", size: 16 }), (0, Q.jsx)("span", { className: Z(!e && "ph"), children: e ? i(e) : o || s("common.pickDate") }), (0, Q.jsx)(V, { name: "chevronDown", size: 15, className: "dd" }), (0, Q.jsx)("input", { id: a, type: "date", value: e || "", onChange: t, disabled: n, "aria-label": e ? i(e) : s("common.pickDate") })] });
    }
    function jc({ tabs: e, value: t, onChange: a, small: n }) {
      return (0, Q.jsx)("div", { className: Z("tabs", n && "tabs-sm"), role: "tablist", children: e.map((o) => (0, Q.jsxs)("button", { type: "button", role: "tab", "aria-selected": t === o.id, className: t === o.id ? "on" : "", onClick: () => a(o.id), children: [o.label, o.count != null && (0, Q.jsx)("span", { className: "cnt", children: o.count })] }, o.id)) });
    }
    function Je({ cols: e, rows: t, rowKey: a, onRow: n, initialSort: o, empty: i, maxHeight: s, selected: l, footer: c, rowClass: r }) {
      let { t: d } = J(), [p, m] = (0, Oo.useState)(o || null), u = (0, Oo.useMemo)(() => {
        if (!p) return t;
        let h = e.find((b) => b.key === p.key);
        return h != null && h.sort ? [...t].sort((b, y) => {
          let f = h.sort(b), g = h.sort(y);
          return (f < g ? -1 : f > g ? 1 : 0) * p.dir;
        }) : t;
      }, [t, p, e]);
      return (0, Q.jsx)("div", { className: "tbl-wrap", style: s ? { maxHeight: s } : void 0, children: (0, Q.jsxs)("table", { className: "tbl", children: [(0, Q.jsx)("thead", { children: (0, Q.jsxs)("tr", { children: [e.map((h) => (0, Q.jsx)("th", { style: { width: h.width, textAlign: h.align }, className: Z(h.sort && "sortable", (p == null ? void 0 : p.key) === h.key && "sorted"), onClick: () => h.sort && m((b) => (b == null ? void 0 : b.key) === h.key ? { key: h.key, dir: b.dir * -1 } : { key: h.key, dir: 1 }), children: (0, Q.jsxs)("span", { className: "th-lbl", children: [h.label, h.sort && (0, Q.jsx)(V, { name: (p == null ? void 0 : p.key) === h.key ? p.dir === 1 ? "chevronUp" : "chevronDown" : "sort", size: 12, className: "sort-ic" })] }) }, h.key)), n && (0, Q.jsx)("th", { className: "go-col" })] }) }), (0, Q.jsxs)("tbody", { children: [u.length === 0 && (0, Q.jsx)("tr", { children: (0, Q.jsx)("td", { className: "empty", colSpan: e.length + (n ? 1 : 0), children: i || d("common.noRecords") }) }), u.map((h) => {
        let b = a(h);
        return (0, Q.jsxs)("tr", { onClick: n ? () => n(h) : void 0, className: Z(n && "click", l === b && "sel", r == null ? void 0 : r(h)), title: n ? d("common.clickToOpen") : void 0, children: [e.map((y, f) => (0, Q.jsx)("td", { "data-label": typeof y.label == "string" ? y.label : void 0, style: { textAlign: y.align }, className: Z(y.nowrap !== false && y.align === "right" && "num", f === 0 && "c1", y.className), children: y.render ? y.render(h) : h[y.key] }, y.key)), n && (0, Q.jsx)("td", { className: "go-col", children: (0, Q.jsx)(V, { name: "chevronRight", size: 15 }) })] }, b);
      })] }), c && (0, Q.jsxs)("tfoot", { children: [c, n && null] })] }) });
    }
    var Hl = [], sS = 0;
    function xv(e, t) {
      let a = (0, Oo.useRef)(t);
      a.current = t, (0, Oo.useEffect)(() => {
        if (!e) return;
        let n = ++sS;
        Hl.push(n);
        let o = (i) => {
          i.key === "Escape" && Hl[Hl.length - 1] === n && (i.stopImmediatePropagation(), a.current());
        };
        return addEventListener("keydown", o), () => {
          removeEventListener("keydown", o);
          let i = Hl.indexOf(n);
          i >= 0 && Hl.splice(i, 1);
        };
      }, [e]);
    }
    function rt({ open: e, title: t, onClose: a, children: n, footer: o, size: i = "md", sub: s }) {
      let { t: l } = J();
      return xv(e, a), e ? (0, Q.jsx)("div", { className: "overlay", onMouseDown: (c) => c.target === c.currentTarget && a(), children: (0, Q.jsxs)("div", { className: "modal m-" + i, role: "dialog", "aria-modal": "true", children: [(0, Q.jsxs)("div", { className: "m-head", children: [(0, Q.jsxs)("div", { children: [(0, Q.jsx)("h3", { children: t }), s && (0, Q.jsx)("div", { className: "m-sub", children: s })] }), (0, Q.jsxs)("button", { type: "button", className: "close-btn", onClick: a, title: l("common.closeEsc"), children: [(0, Q.jsx)(V, { name: "x", size: 16 }), l("common.close")] })] }), (0, Q.jsx)("div", { className: "m-body", children: n }), o && (0, Q.jsx)("div", { className: "m-foot", children: o })] }) }) : null;
    }
    function Ua({ open: e, title: t, message: a, onCancel: n, onOk: o, okLabel: i, danger: s }) {
      let { t: l } = J();
      return (0, Q.jsx)(rt, { open: e, title: t, onClose: n, size: "sm", footer: (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(ie, { icon: "x", onClick: n, children: l("common.cancel") }), (0, Q.jsx)(ie, { icon: "check", kind: s ? "danger" : "primary", onClick: o, children: i || l("common.confirm") })] }), children: (0, Q.jsx)("p", { className: "confirm-msg", children: a }) });
    }
    function Qc({ dirty: e, onSave: t, onDiscard: a, saveLabel: n, note: o }) {
      let { t: i } = J();
      return (0, Q.jsxs)("div", { className: Z("savebar", e && "dirty-bar"), children: [(0, Q.jsx)("span", { className: "sb-msg", children: e ? (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(V, { name: "info", size: 15 }), i("common.unsaved")] }) : o || (0, Q.jsx)("span", { className: "muted", children: i("common.noChanges") }) }), (0, Q.jsx)(ie, { icon: "reset", disabled: !e, onClick: a, children: i("common.discard") }), (0, Q.jsx)(ie, { kind: "primary", icon: "save", disabled: !e, onClick: t, children: n || i("common.save") })] });
    }
    function Ho({ open: e, title: t, sub: a, onClose: n, children: o, wide: i }) {
      let { t: s } = J();
      return xv(e, n), e ? (0, Q.jsx)("div", { className: "drawer-ov", onMouseDown: (l) => l.target === l.currentTarget && n(), children: (0, Q.jsxs)("aside", { className: Z("drawer", i && "wide"), role: "dialog", "aria-modal": "true", children: [(0, Q.jsxs)("div", { className: "m-head", children: [(0, Q.jsxs)("div", { children: [(0, Q.jsx)("h3", { children: t }), a && (0, Q.jsx)("div", { className: "m-sub", children: a })] }), (0, Q.jsxs)("button", { type: "button", className: "close-btn", onClick: n, title: s("common.closeEsc"), children: [(0, Q.jsx)(V, { name: "x", size: 16 }), s("common.close")] })] }), (0, Q.jsx)("div", { className: "drawer-body", children: o })] }) }) : null;
    }
    function Qe({ title: e, extra: t, children: a, className: n, id: o, note: i }) {
      return (0, Q.jsxs)("section", { className: Z("section", n), id: o, children: [(e || t) && (0, Q.jsxs)("div", { className: "sec-head", children: [(0, Q.jsxs)("h2", { children: [e, i] }), (0, Q.jsx)("div", { className: "sec-extra", children: t })] }), a] });
    }
    function zl({ label: e, value: t, sub: a, tone: n, onClick: o, icon: i }) {
      let s = o ? "button" : "div", { t: l } = J();
      return (0, Q.jsxs)(s, { type: o ? "button" : void 0, className: Z("stat", n && "t-" + n, o && "clickable"), onClick: o, title: o ? l("common.viewList") : void 0, children: [o && (0, Q.jsx)("span", { className: "st-go", children: (0, Q.jsx)(V, { name: "chevronRight", size: 14 }) }), (0, Q.jsxs)("span", { className: "st-lbl", children: [i && (0, Q.jsx)(V, { name: i, size: 14 }), e] }), (0, Q.jsx)("span", { className: "st-val", children: t }), a && (0, Q.jsx)("span", { className: "st-sub", children: a })] });
    }
