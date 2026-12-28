    var jl = ee(tt());
    var he = ee(ve()), cd = { "2026-01": [515, 13, 0], "2026-02": [546, 11, 0], "2026-03": [588, 11, 22], "2026-04": [573, 7, 25], "2026-05": [590, 9, 19], "2026-06": [584, 3, 20], "2026-07": [511, 0, 3], "2026-08": [405, 11, 14], "2026-09": [495, 1, 17], "2026-10": [491, 7, 14], "2026-11": [431, 10, 15] }, A0 = (e) => Qa(e).toUpperCase().replace(/,/g, " ").replace(/\b(CO|LTD|LIMITED|INC|CORP|CORPORATION|COMPANY|LLC|PTE|PTY|GMBH|BV|SA|THE)\b\.?/g, "").replace(/\s+/g, " ").trim() || Qa(e);
    function u2(e) {
      var a, n, o;
      let t = [];
      for (let i of e.bookings) {
        if (pi(i) || i.record === "rebook") continue;
        let s = ((a = Te(e, i.customerId)) == null ? void 0 : a.name) || "", c = { name: ((o = (n = i.factory) == null ? void 0 : n.customer) == null ? void 0 : o.trim()) || A0(s), full: s, pi: i.pis.join(", "), bookingNo: i.bookingNo };
        if (i.kind === "trading") {
          let u = i.loadDate || i.etd;
          u && t.push({ ...c, date: u, g: "tr", qty: i.containers.length });
          continue;
        }
        let r = (i.loadLog || []).filter((u) => u.date), d = /* @__PURE__ */ new Map();
        for (let u of r) d.set(u.date, (d.get(u.date) || 0) + 1);
        for (let [u, h] of d) t.push({ ...c, date: u, g: "bk", qty: h });
        let p = i.containers.length - r.length, m = i.loadDate || i.etd;
        p > 0 && m && t.push({ ...c, date: m, g: "bk", qty: p });
      }
      for (let i of e.pickups || []) i.loadDate && t.push({ date: i.loadDate, g: "pk", name: A0(i.customer), full: i.customer, pi: i.pi, bookingNo: "", qty: i.qty || 0 });
      return t;
    }
    var Xn = (e, t) => e.filter((a) => a.g === t).reduce((a, n) => a + n.qty, 0), T0 = (e, t) => {
      let [a, n] = e.split("-").map(Number), o = new Date(a, n - 1 + t, 1);
      return `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}`;
    };
    function jf() {
      let { data: e } = de(), { t, monthLabel: a, fmtDate: n, lang: o } = J(), i = (R) => new Date(Number(R.slice(0, 4)), Number(R.slice(5)) - 1, 1).toLocaleDateString(o === "th" ? "th-TH-u-ca-gregory" : "en-GB", { month: "long", year: "numeric" }), s = ne(), [l, c] = (0, jl.useState)(s.slice(0, 7)), [r, d] = (0, jl.useState)(null);
      _l();
      let p = (0, jl.useMemo)(() => u2(e), [e]), m = p.filter((R) => R.date.startsWith(l)), u = l.slice(0, 4), h = (R) => {
        let K = p.filter((le) => le.date.startsWith(R));
        return cd[R] && !K.length ? cd[R] : cd[R] || [Xn(K, "bk"), Xn(K, "pk"), Xn(K, "tr")];
      }, b = h(l), y = Math.max(1, ...Array.from({ length: 12 }, (R, K) => h(`${u}-${String(K + 1).padStart(2, "0")}`)[0])), f = Math.max(1, ...[...new Set(m.map((R) => R.date))].map((R) => m.filter((K) => K.date === R).reduce((K, le) => K + le.qty, 0))), [g, v] = l.split("-").map(Number), A = new Date(g, v - 1, 1), S = new Date(g, v, 0).getDate(), C = (A.getDay() + 6) % 7, k = [...Array(C).fill(null), ...Array.from({ length: S }, (R, K) => `${l}-${String(K + 1).padStart(2, "0")}`)];
      for (; k.length % 7; ) k.push(null);
      let E = (R) => {
        let K = m.filter((z) => z.date === R), le = /* @__PURE__ */ new Map();
        for (let z of K) {
          let oe = z.g + "|" + z.name, L = le.get(oe) || { g: z.g, name: z.name, full: z.full, qty: 0 };
          L.qty += z.qty, le.set(oe, L);
        }
        let ue = { bk: 0, pk: 1, tr: 2 };
        return { xs: K, rows: [...le.values()].sort((z, oe) => ue[z.g] - ue[oe.g] || oe.qty - z.qty || z.name.localeCompare(oe.name)) };
      }, H = (R, K, le) => [R ? String(R) : "", K ? `${t("loadcal.pk")} ${K}` : "", le ? `TRAD ${le}` : ""].filter(Boolean).join(" + ") || "\u2013", x = t("loadcal.weekdaysLong").split(","), U = a(l).split(" ")[0], B = r ? E(r) : null;
      return (0, he.jsxs)("div", { className: "page lc", children: [(0, he.jsx)(St, { title: t("nav.loadcal"), actions: (0, he.jsxs)("div", { className: "lc-nav", children: [(0, he.jsx)("button", { type: "button", className: "icon-btn", id: "lc-prev", "aria-label": "prev", onClick: () => c(T0(l, -1)), children: (0, he.jsx)(V, { name: "chevronLeft", size: 18 }) }), (0, he.jsx)("b", { id: "lc-month", children: i(l) }), (0, he.jsx)("button", { type: "button", className: "icon-btn", id: "lc-next", "aria-label": "next", onClick: () => c(T0(l, 1)), children: (0, he.jsx)(V, { name: "chevronRight", size: 18 }) }), l !== s.slice(0, 7) && (0, he.jsx)("button", { type: "button", className: "linkbtn", id: "lc-now", onClick: () => c(s.slice(0, 7)), children: t("period.month") })] }) }), (0, he.jsx)("div", { className: "lc-year", children: Array.from({ length: 12 }, (R, K) => `${u}-${String(K + 1).padStart(2, "0")}`).map((R) => {
        let [K, le, ue] = h(R);
        return (0, he.jsxs)("button", { type: "button", id: "lc-m-" + R, title: [`${K} ${t("loadcal.cont")}`, le ? `${t("loadcal.pk")} ${le}` : "", ue ? `TRAD ${ue}` : ""].filter(Boolean).join(", "), className: Z("lc-ym", R === l && "on", !(K || le || ue) && "nil"), onClick: () => c(R), children: [(0, he.jsx)("small", { children: a(R).split(" ")[0] }), (0, he.jsx)("b", { children: K || le || ue ? K : "\u2013" }), (0, he.jsx)("i", { style: { width: `${Math.round(100 * K / y)}%` } })] }, R);
      }) }), (0, he.jsxs)("div", { className: "lc-sum", children: [(0, he.jsx)("b", { children: i(l) }), (0, he.jsxs)("span", { className: "lc-big", children: [b[0], " ", t("loadcal.cont")] }), b[1] > 0 && (0, he.jsxs)("span", { className: "lc-g pk", children: [(0, he.jsx)(V, { name: "truck", size: 13 }), t("loadcal.pk"), " ", b[1]] }), b[2] > 0 && (0, he.jsxs)("span", { className: "lc-g tr", children: [(0, he.jsx)(V, { name: "building", size: 13 }), "TRAD ", b[2]] }), cd[l] && (0, he.jsx)("span", { className: "fine", children: t("loadcal.boardNote") }), (0, he.jsxs)("span", { className: "lc-legend", children: [(0, he.jsxs)("span", { children: [(0, he.jsx)(V, { name: "ok", size: 15, className: "c-done" }), t("loadcal.done")] }), (0, he.jsxs)("span", { children: [(0, he.jsx)(V, { name: "clock", size: 15, className: "c-plan" }), t("loadcal.plan")] }), (0, he.jsxs)("span", { children: [(0, he.jsx)(V, { name: "container", size: 15, className: "c-bk" }), "Booking"] }), (0, he.jsxs)("span", { children: [(0, he.jsx)(V, { name: "truck", size: 15, className: "c-pk" }), t("loadcal.pk")] }), (0, he.jsxs)("span", { children: [(0, he.jsx)(V, { name: "building", size: 15, className: "c-tr" }), "TRAD"] })] })] }), (0, he.jsxs)("div", { className: "lc-grid", children: [x.map((R, K) => (0, he.jsx)("div", { className: Z("lc-wd", K > 4 && "we"), children: R }, R)), k.map((R, K) => {
        if (!R) return (0, he.jsx)("div", { className: "lc-day empty" }, K);
        let { xs: le, rows: ue } = E(R), z = R < s, oe = Xn(le, "bk") + Xn(le, "pk") + Xn(le, "tr");
        return (0, he.jsxs)("div", { id: "lc-d-" + R, role: "button", tabIndex: 0, className: Z("lc-day", R === s && "lc-today", z ? "done" : "plan", !ue.length && "none"), onClick: () => ue.length && d(R), onKeyDown: (L) => L.key === "Enter" && ue.length && d(R), children: [(0, he.jsxs)("div", { className: "lc-dh", children: [(0, he.jsxs)("span", { className: "lc-dn", children: [Number(R.slice(8)), " ", U, R === s && (0, he.jsx)("em", { children: t("loadcal.today") }), (0, he.jsx)("small", { children: x[(new Date(R).getDay() + 6) % 7] })] }), ue.length > 0 && (0, he.jsxs)("span", { className: Z("lc-tot", z ? "done" : "plan"), title: t(z ? "loadcal.done" : "loadcal.plan"), children: [(0, he.jsx)(V, { name: z ? "ok" : "clock", size: 14 }), oe] })] }), ue.length > 0 && (0, he.jsx)("ul", { children: ue.map((L) => (0, he.jsxs)("li", { title: L.full, children: [(0, he.jsx)(V, { name: L.g === "bk" ? "container" : L.g === "pk" ? "truck" : "building", size: 14, className: "c-" + L.g }), (0, he.jsx)("span", { children: L.name }), (0, he.jsx)("b", { children: L.qty })] }, L.g + L.name)) }), ue.length > 0 && (0, he.jsx)("i", { className: "lc-vb", style: { width: `${Math.max(6, Math.round(100 * oe / f))}%` } })] }, R);
      })] }), (0, he.jsx)(rt, { open: !!B, title: r ? n(r) : "", sub: B ? H(Xn(B.xs, "bk"), Xn(B.xs, "pk"), Xn(B.xs, "tr")) + " " + t("loadcal.cont") : "", onClose: () => d(null), children: B && (0, he.jsxs)("table", { className: "lc-tbl", children: [(0, he.jsx)("thead", { children: (0, he.jsxs)("tr", { children: [(0, he.jsx)("th", { children: t("loadcal.group") }), (0, he.jsx)("th", { children: t("fields.customer") }), (0, he.jsx)("th", { children: "PI" }), (0, he.jsx)("th", { children: "Booking No." }), (0, he.jsx)("th", { className: "r", children: t("loadcal.cont") })] }) }), (0, he.jsx)("tbody", { children: [...B.xs].sort((R, K) => R.g.localeCompare(K.g) || R.name.localeCompare(K.name)).map((R, K) => (0, he.jsxs)("tr", { children: [(0, he.jsx)("td", { children: R.g === "bk" ? "Booking" : R.g === "pk" ? t("loadcal.pk") : "TRADING" }), (0, he.jsx)("td", { title: R.full, children: R.name }), (0, he.jsx)("td", { className: "mono", children: R.pi }), (0, he.jsx)("td", { className: "mono", children: R.bookingNo || "\u2013" }), (0, he.jsx)("td", { className: "r", children: R.qty })] }, K)) })] }) })] });
    }
