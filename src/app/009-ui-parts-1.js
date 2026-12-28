    var Xc = ee(tt());
    var ze = ee(ve());
    function vf() {
      let { data: e, login: t, reset: a, toast: n } = de(), { t: o } = J(), [i, s] = (0, Xc.useState)(""), [l, c] = (0, Xc.useState)(""), [r, d] = (0, Xc.useState)(null), p = e.users.filter((u) => u.active).slice(0, 5), m = (u) => {
        if (u.preventDefault(), !i.trim() || !l) {
          d(o("login.errRequired"));
          return;
        }
        let h = e.users.find((b) => b.username.toLowerCase() === i.trim().toLowerCase());
        if (!h) {
          d(o("login.errUnknown"));
          return;
        }
        if (!h.active) {
          d(o("login.errInactive"));
          return;
        }
        if (l !== "demo1234") {
          d(o("login.errPassword"));
          return;
        }
        t(h.id);
      };
      return (0, ze.jsxs)("div", { className: "login", children: [(0, ze.jsx)("div", { className: "login-top", children: (0, ze.jsx)(kf, {}) }), (0, ze.jsxs)("div", { className: "login-card", children: [(0, ze.jsxs)("div", { className: "login-brand", children: [(0, ze.jsx)(Nf, {}), (0, ze.jsx)("h1", { children: o("login.title") }), (0, ze.jsx)("p", { children: e.settings.company.name }), (0, ze.jsxs)("ul", { className: "login-points", children: [(0, ze.jsxs)("li", { children: [(0, ze.jsx)(V, { name: "ship", size: 16 }), o("login.point1")] }), (0, ze.jsxs)("li", { children: [(0, ze.jsx)(V, { name: "wallet", size: 16 }), o("login.point2")] }), (0, ze.jsxs)("li", { children: [(0, ze.jsx)(V, { name: "dashboard", size: 16 }), o("login.point3")] })] }), (0, ze.jsx)("span", { className: "mock-tag light", children: o("common.prototypeTag") })] }), (0, ze.jsxs)("form", { className: "login-form", onSubmit: m, noValidate: true, children: [(0, ze.jsx)("h2", { children: o("login.signIn") }), (0, ze.jsx)("p", { className: "sub", children: o("login.subtitle") }), (0, ze.jsx)($, { label: o("login.username"), error: null, children: (0, ze.jsx)("input", { id: "login-user", autoComplete: "username", value: i, onChange: (u) => {
        s(u.target.value), d(null);
      } }) }), (0, ze.jsx)($, { label: o("login.password"), children: (0, ze.jsx)("input", { id: "login-pass", type: "password", autoComplete: "current-password", value: l, onChange: (u) => {
        c(u.target.value), d(null);
      } }) }), r && (0, ze.jsxs)("div", { className: "form-err", children: [(0, ze.jsx)(V, { name: "alert", size: 14 }), r] }), (0, ze.jsx)(ie, { kind: "primary", type: "submit", className: "w100", iconRight: "arrowRight", children: o("login.signIn") }), (0, ze.jsxs)("div", { className: "demo-acc", children: [(0, ze.jsxs)("div", { className: "da-h", children: [(0, ze.jsx)(V, { name: "info", size: 14 }), o("login.demoAccounts")] }), (0, ze.jsx)("div", { className: "da-list", children: p.map((u) => (0, ze.jsxs)("button", { type: "button", onClick: () => {
        s(u.username), c("demo1234"), d(null);
      }, children: [(0, ze.jsx)("b", { children: u.username }), (0, ze.jsx)("span", { children: o("roles." + u.role) })] }, u.id)) }), (0, ze.jsx)("small", { children: o("login.demoHint") })] }), (0, ze.jsxs)("button", { type: "button", className: "link-btn", onClick: () => {
        a(), n(o("common.resetDone"));
      }, children: [(0, ze.jsx)(V, { name: "reset", size: 13 }), o("common.resetDemo")] })] })] }), (0, ze.jsx)("p", { className: "login-foot", children: o("login.footer") })] });
    }
    var Gl = ee(tt());
    var zv = ee(tt());
    var Dn = ee(ve());
    function Pv(e, t, a, n = false) {
      return (e.leg ? t("delay.leg", { n: e.leg }) + " " : "") + t(`delay.${e.kind}${n ? "Short" : ""}`, { n: e.n, a: a(e.from), b: a(e.to) });
    }
    function xo({ b: e, short: t, className: a }) {
      let { t: n, fmtDate: o } = J(), i = An(e, ne());
      if (!i.length || e.record === "closed") return null;
      if (t) return (0, Dn.jsx)("span", { className: Z("dly-s", i.some(Io) ? "red" : "amb", a), children: i.map((c) => Pv(c, n, o, true)).join(" \u0E41\u0E25\u0E30 ") });
      let s = i.filter(Io), l = [];
      return s.length && l.push({ tone: "red", title: n("delay.cardLate"), rs: s }), (0, Dn.jsx)("div", { className: Z("dlyc", a), children: l.map((c, r) => (0, Dn.jsxs)("div", { className: Z("dlyc-c", c.tone), children: [(0, Dn.jsxs)("b", { children: [(0, Dn.jsx)(V, { name: c.tone === "red" ? "alert" : "clock", size: 16 }), c.title] }), c.rs.map((d, p) => (0, Dn.jsxs)(zv.default.Fragment, { children: [(0, Dn.jsx)("p", { children: Pv(d, n, o) }), d.note && (0, Dn.jsxs)("p", { className: "dlyc-n", children: [n("ship.noteLbl"), ": ", d.note] })] }, p))] }, r)) });
    }
    var gi = ee(tt());
    var ct = ee(ve());
    function hi(e) {
      return (e.loadLog || []).map((a) => a.date).filter(Boolean).sort().pop() || e.loadDate || e.etd || "";
    }
    var ca = (e, t) => !e.from && !e.to ? true : !!t && (!e.from || t.slice(0, 7) >= e.from) && (!e.to || t.slice(0, 7) <= e.to);
    function Za({ value: e, onChange: t, count: a, containers: n, total: o, id: i = "mr" }) {
      let { t: s, monthLabel: l } = J(), c = ne().slice(0, 7), [r, d] = (0, gi.useState)(false), [p, m] = (0, gi.useState)(Number((e.to || c).slice(0, 4))), [u, h] = (0, gi.useState)(null), b = gi.default.useRef(null);
      gi.default.useEffect(() => {
        if (!r) return;
        let S = (C) => {
          b.current && !b.current.contains(C.target) && (d(false), h(null));
        };
        return document.addEventListener("mousedown", S), () => document.removeEventListener("mousedown", S);
      }, [r]);
      let y = !e.from && !e.to, f = y ? s("period.allTime") : e.from === e.to ? l(e.from) : `${l(e.from)} \u2013 ${l(e.to)}`, g = (S) => {
        if (!u) {
          h(S), t({ from: S, to: S });
          return;
        }
        let [C, k] = u <= S ? [u, S] : [S, u];
        t({ from: C, to: k }), h(null), d(false);
      }, v = u || e.from, A = u || e.to;
      return (0, ct.jsxs)("div", { className: "per mr", ref: b, id: i, children: [(0, ct.jsxs)("button", { type: "button", className: Z("mr-box", r && "on"), id: i + "-box", onClick: () => {
        d((S) => !S), h(null);
      }, children: [(0, ct.jsx)(V, { name: "calendar", size: 16 }), (0, ct.jsx)("span", { children: f }), (0, ct.jsx)(V, { name: "chevronDown", size: 15 })] }), r && (0, ct.jsxs)("div", { className: "mr-pop", role: "dialog", children: [(0, ct.jsxs)("div", { className: "mr-yr", children: [(0, ct.jsx)("button", { type: "button", onClick: () => m((S) => S - 1), "aria-label": "prev", children: (0, ct.jsx)(V, { name: "chevronLeft", size: 16 }) }), (0, ct.jsx)("b", { children: p }), (0, ct.jsx)("button", { type: "button", onClick: () => m((S) => S + 1), "aria-label": "next", children: (0, ct.jsx)(V, { name: "chevronLeft", size: 16, className: "flip" }) })] }), (0, ct.jsx)("div", { className: "mr-grid", children: Array.from({ length: 12 }, (S, C) => {
        let k = `${p}-${String(C + 1).padStart(2, "0")}`, E = !y && v && A && k >= v && k <= A;
        return (0, ct.jsx)("button", { type: "button", id: i + "-" + k, className: Z(E && "in", (k === v || k === A) && !y && "end", k === c && "now"), onClick: () => g(k), children: l(k).split(" ")[0] }, k);
      }) }), (0, ct.jsx)("p", { className: "mr-hint", children: s(u ? "period.pickEnd" : "period.pickStart") }), (0, ct.jsxs)("div", { className: "mr-foot", children: [(0, ct.jsx)("button", { type: "button", className: "linkbtn", id: i + "-now", onClick: () => {
        t({ from: c, to: c }), d(false), h(null);
      }, children: s("period.month") }), (0, ct.jsx)("button", { type: "button", className: "linkbtn", id: i + "-all", onClick: () => {
        t({}), d(false), h(null);
      }, children: s("period.all") })] })] }), a < 0 ? null : o !== void 0 && !y ? (0, ct.jsxs)("span", { className: "per-sum mr-of", children: [s("period.of", { n: a, t: o }), o > a && (0, ct.jsxs)(ct.Fragment, { children: [", ", (0, ct.jsxs)("button", { type: "button", className: "linkbtn", id: i + "-clear", onClick: () => t({}), children: [(0, ct.jsx)(V, { name: "x", size: 12 }), " ", s("period.allMonths")] })] })] }) : (0, ct.jsx)("span", { className: "per-sum", children: n === void 0 ? s("common.records", { n: a }) : s("period.sum", { n: a, c: n }) })] });
    }
    var ka = ee(tt());
    async function lS(e) {
      let t = globalThis.DecompressionStream;
      if (!t) throw new Error("This browser cannot open .xlsx files (no DecompressionStream).");
      let a = new Blob([e]).stream().pipeThrough(new t("deflate-raw"));
      return new Uint8Array(await new Response(a).arrayBuffer());
    }
    async function rS(e, t) {
      let a = new DataView(e), n = new Uint8Array(e), o = {}, i = -1;
      for (let r = e.byteLength - 22; r >= Math.max(0, e.byteLength - 66e3); r--) if (a.getUint32(r, true) === 101010256) {
        i = r;
        break;
      }
      if (i < 0) throw new Error("Not an .xlsx file");
      let s = a.getUint16(i + 10, true), l = a.getUint32(i + 16, true), c = new TextDecoder();
      for (let r = 0; r < s && a.getUint32(l, true) === 33639248; r++) {
        let d = a.getUint16(l + 10, true), p = a.getUint32(l + 20, true), m = a.getUint16(l + 28, true), u = a.getUint16(l + 30, true), h = a.getUint16(l + 32, true), b = a.getUint32(l + 42, true), y = c.decode(n.subarray(l + 46, l + 46 + m));
        if (l += 46 + m + u + h, !t(y)) continue;
        let f = b + 30 + a.getUint16(b + 26, true) + a.getUint16(b + 28, true), g = n.subarray(f, f + p);
        o[y] = c.decode(d === 0 ? g : await lS(g));
      }
      return o;
    }
    var cS = (e) => {
      let t = 0;
      for (let a of e.replace(/\d+/g, "")) t = t * 26 + a.charCodeAt(0) - 64;
      return t - 1;
    };
    async function Zc(e) {
      let t = await rS(await e.arrayBuffer(), (s) => s === "xl/sharedStrings.xml" || /^xl\/worksheets\/sheet\d+\.xml$/.test(s)), a = Object.keys(t).filter((s) => s.startsWith("xl/worksheets/")).sort()[0];
      if (!a) throw new Error("No worksheet in file");
      let n = (s) => new DOMParser().parseFromString(s, "application/xml"), o = [];
      if (t["xl/sharedStrings.xml"]) for (let s of Array.from(n(t["xl/sharedStrings.xml"]).getElementsByTagName("si"))) o.push(Array.from(s.getElementsByTagName("t")).map((l) => l.textContent || "").join(""));
      let i = [];
      for (let s of Array.from(n(t[a]).getElementsByTagName("row"))) {
        let l = Number(s.getAttribute("r")) - 1, c = [];
        for (let r of Array.from(s.getElementsByTagName("c"))) {
          let d = r.getAttribute("t"), p = r.getElementsByTagName("v")[0], m = "";
          d === "s" ? m = o[Number(p == null ? void 0 : p.textContent)] || "" : d === "inlineStr" ? m = Array.from(r.getElementsByTagName("t")).map((u) => u.textContent || "").join("") : m = (p == null ? void 0 : p.textContent) || "", c[cS(r.getAttribute("r") || "A")] = m;
        }
        i[l] = Array.from(c, (r) => r != null ? r : "");
      }
      return Array.from(i, (s) => s != null ? s : []);
    }
    var dS = ["\u0E21\u0E01\u0E23\u0E32\u0E04\u0E21", "\u0E01\u0E38\u0E21\u0E20\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E4C", "\u0E21\u0E35\u0E19\u0E32\u0E04\u0E21", "\u0E40\u0E21\u0E29\u0E32\u0E22\u0E19", "\u0E1E\u0E24\u0E29\u0E20\u0E32\u0E04\u0E21", "\u0E21\u0E34\u0E16\u0E38\u0E19\u0E32\u0E22\u0E19", "\u0E01\u0E23\u0E01\u0E0E\u0E32\u0E04\u0E21", "\u0E2A\u0E34\u0E07\u0E2B\u0E32\u0E04\u0E21", "\u0E01\u0E31\u0E19\u0E22\u0E32\u0E22\u0E19", "\u0E15\u0E38\u0E25\u0E32\u0E04\u0E21", "\u0E1E\u0E24\u0E28\u0E08\u0E34\u0E01\u0E32\u0E22\u0E19", "\u0E18\u0E31\u0E19\u0E27\u0E32\u0E04\u0E21"], uS = (e) => {
      let t = e.trim();
      if (!t || t === "-") return "";
      let a = parseFloat(t.replace(":", "."));
      if (isNaN(a)) return t;
      let n = Math.floor(a), o = Math.round((a - n) * 100);
      return `${String(n).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
    };
    function qv(e) {
      var o, i, s;
      let t = "", a = null;
      for (let l of e.slice(0, 10)) for (let c of l) {
        if (!c || !/วันที่/.test(c)) continue;
        let r = (o = c.match(/วันที่\D*(\d{1,2})/)) == null ? void 0 : o[1], d = (i = c.match(/พ\.ศ\D*(\d{4})/)) == null ? void 0 : i[1], p = dS.findIndex((u) => c.includes(u));
        r && d && p >= 0 && (t = `${Number(d) - 543}-${String(p + 1).padStart(2, "0")}-${r.padStart(2, "0")}`);
        let m = (s = c.match(/ทั้งหมด\D*(\d+)/)) == null ? void 0 : s[1];
        m && (a = Number(m));
      }
      let n = [];
      for (let l = 0; l < e.length; l++) {
        let c = e[l] || [];
        if (!/^\d+$/.test((c[0] || "").trim()) || !(c[1] || "").trim()) continue;
        let r = e[l + 2] || [], d = e[l + 3] || [];
        n.push({ no: Number(c[0]), pi: c[1].trim().replace(/\.0$/, ""), customer: (c[2] || "").trim(), truck: (c[3] || "").trim(), containerNo: (c[4] || "").replace(/\s+/g, "").toUpperCase(), seal: (c[5] || "").trim(), bookingNo: (c[6] || "").trim().toUpperCase(), agent: (c[7] || "").trim(), qtyOrder: Number(c[8]) || 0, qtyLoaded: Number(c[9]) || 0, emptyDate: (c[10] || "").trim(), outTime: uS(c[14] || ""), country: (r[2] || "").trim(), size: (r[4] || "").replace(/'+/g, "'").trim(), tare: (d[2] || "").replace(/TARE/i, "").trim(), note: (c[16] || "").trim() });
      }
      return { date: t, total: a, rows: n };
    }
    var Rf = ee(tt());
    var mS = "Google Sheets", fS = "Booking!A1:Y1000", _v = "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E41\u0E01\u0E49\u0E44\u0E02", Sf = null;
    function pS() {
      if (!Sf) {
        let e = window.claude;
        Sf = e != null && e.use ? Promise.resolve(e.use("mcp")).catch(() => null) : Promise.resolve(null);
      }
      return Sf;
    }
    var Po = (e) => ({ code: (e == null ? void 0 : e.code) || "upstream_error", message: String((e == null ? void 0 : e.message) || e || ""), retryable: !!(e != null && e.retryable) });
    function gS(e) {
      var a;
      let t = e == null ? void 0 : e.payload;
      if (typeof t == "string") try {
        t = JSON.parse(t);
      } catch {
      }
      if ((t == null || typeof t != "object") && Array.isArray(e == null ? void 0 : e.content)) {
        let n = (a = e.content.find((o) => (o == null ? void 0 : o.type) === "text")) == null ? void 0 : a.text;
        try {
          t = JSON.parse(n);
        } catch {
        }
      }
      return t && typeof t == "object" && !Array.isArray(t.values) && t.content && typeof t.content == "object" && (t = t.content), t;
    }
    async function zo(e, t) {
      let a = false;
      try {
        a = localStorage.getItem("tcc-ect-demo-mode") === "1";
      } catch {
      }
      if (a) throw { code: "demo", message: "Sample data: not connected to Google Sheets" };
      let n = await pS();
      if (!n) throw { code: "unavailable", message: "Google Sheets connection is not available in this view" };
      return gS(await n.callTool(mS, e, t));
    }
    async function Jc(e = Nn) {
      try {
        let t = await zo("get_values", { spreadsheetId: e, range: fS });
        return (Array.isArray(t == null ? void 0 : t.values) ? t.values : []).map((n) => (Array.isArray(n) ? n : []).map((o) => o == null ? "" : String(o)));
      } catch (t) {
        throw Po(t);
      }
    }
    async function Gv(e = Nn) {
      try {
        let t = await zo("get_values", { spreadsheetId: e, range: `'${_v}'!A2:I2000` });
        return (Array.isArray(t == null ? void 0 : t.values) ? t.values : []).map((a) => (Array.isArray(a) ? a : []).map((n) => n == null ? "" : String(n).trim()));
      } catch (t) {
        throw Po(t);
      }
    }
    function Af(e, t, a) {
      let n = e.findIndex((o, i) => i > 0 && (o[0] || "").trim() === t.trim() && (o[1] || "").trim().toUpperCase() === a.trim().toUpperCase());
      return n < 0 ? 0 : n + 1;
    }
    async function Tf(e, t, a = Nn) {
      try {
        await zo("update_values", { spreadsheetId: a, range: `Booking!A${e}:Y${e}`, values: [t] });
      } catch (n) {
        throw Po(n);
      }
    }
    async function ql(e, t = Nn) {
      if (e.length) try {
        await zo("append_values", { spreadsheetId: t, range: `'${_v}'!A1`, values: e });
      } catch (a) {
        throw Po(a);
      }
    }
    var Fv = "\u0E23\u0E2D\u0E08\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D";
    async function Wc() {
      try {
        let e = await zo("get_values", { spreadsheetId: Nn, range: `'${Fv}'!A2:G1000` });
        return (Array.isArray(e == null ? void 0 : e.values) ? e.values : []).map((t) => (Array.isArray(t) ? t : []).map((a) => a == null ? "" : String(a).trim())).filter((t) => /^\d{9}$/.test(t[0] || ""));
      } catch (e) {
        throw Po(e);
      }
    }
    async function $c(e, t) {
      let a = Math.max(e.length, t), n = [...e];
      for (; n.length < a; ) n.push(["", "", "", "", "", "", ""]);
      if (a) try {
        await zo("update_values", { spreadsheetId: Nn, range: `'${Fv}'!A2:G${a + 1}`, values: n });
      } catch (o) {
        throw Po(o);
      }
    }
    async function As(e, t, a, n, o, i, s = Nn) {
      let l = await Jc(s), c = Af(l, e, t);
      if (!c) throw { code: "not_found", message: "PI + REF not found in the Sheet" };
      let r = (l[c - 1] || []).slice();
      for (; r.length < 25; ) r.push("");
      let d = {}, p = [];
      for (let [m, u] of Object.entries(a)) {
        let h = Number(m);
        d[h] = r[h] || "", d[h] !== u && (n[h] && p.push([i, e, t, r[19] || "rev0", n[h], d[h], u, "", o]), r[h] = u);
      }
      return !p.length && Object.keys(a).every((m) => (d[Number(m)] || "") === a[Number(m)]) || (await Tf(c, r.map((m) => m === "TRUE" ? true : m === "FALSE" ? false : m), s), await ql(p, s)), d;
    }
    var Df = "1MNmPDZ4TGkASDNax4ypN9kZRhvqd7AdfYpuizK7Depg", Yv = "https://docs.google.com/spreadsheets/d/" + Df + "/edit";
    async function Vv() {
      try {
        let e = await zo("get_values", { spreadsheetId: Df, range: "A2:H5000" });
        return (Array.isArray(e == null ? void 0 : e.values) ? e.values : []).map((t) => (Array.isArray(t) ? t : []).map((a) => a == null ? "" : String(a).trim()));
      } catch (e) {
        throw Po(e);
      }
    }
    async function Cf(e) {
      try {
        await zo("append_values", { spreadsheetId: Df, range: "A1", values: [e] });
      } catch (t) {
        throw Po(t);
      }
    }
