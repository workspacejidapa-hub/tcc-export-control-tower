    var ye = ee(ve()), Ts = (e, t = ne()) => Math.max(0, Ce(t, e.notified)), td = (e) => (e.ready || []).filter((t) => !on(e, t.pi).some((a) => a.record === "active")), jv = (e) => e.bookings.filter((t) => t.record === "rebook"), wf = (e, t = ne()) => {
      var a;
      return Math.max(0, Ce(t, (((a = Ja(e)) == null ? void 0 : a.at) || t).slice(0, 10)));
    }, ad = (e, t) => (e.intake || []).find((a) => a.status !== "done" && ja(a) === "main" && a.pi.trim() === t.trim()), Qv = (e) => td(e).length + jv(e).length, Bf = 0;
    function bS() {
      let { data: e, update: t, toast: a } = de(), { t: n } = J(), o = (0, ka.useRef)(e);
      o.current = e;
      let i = async (c) => {
        await $c(c.map(Nv), Bf), Bf = c.length;
      }, s = async () => {
        try {
          let c = o.current;
          c.readyPending && (await i(c.ready || []), t((m) => {
            m.readyPending = false;
          }));
          let r = await Wc();
          Bf = r.length;
          let d = r.map(Sv), p = d.filter((m) => on(o.current, m.pi).some((u) => u.record === "active"));
          p.length && (d = d.filter((m) => !p.includes(m)), await i(d)), t((m) => {
            m.ready = d, Pc(m, d), m.readyLive = true, m.readySync = Pe();
          });
        } catch {
          t((c) => {
            c.readyLive = false;
          });
        }
      };
      return (0, ka.useEffect)(() => {
        s();
      }, []), { save: async (c) => {
        try {
          return await i(c), t((r) => {
            r.readyPending = false, r.readyLive = true, r.readySync = Pe();
          }), true;
        } catch {
          return t((r) => {
            r.readyPending = true, r.readyLive = false;
          }), a(n("ready.saveErr"), "warn"), false;
        }
      } };
    }
    var ed = (e) => e >= sf ? "late" : e >= of ? "warn" : "ok";
    function Mf() {
      let { data: e, update: t, toast: a, user: n, params: o, go: i } = de(), { t: s, fmtDate: l, fmtDateTime: c } = J(), [r, d] = (0, ka.useState)(""), p = (T) => T === "ok" ? "new" : T && ["all", "new", "rebook", "warn", "late"].includes(T) ? T : "all", [m, u] = (0, ka.useState)(p(o.readyTab)), [h, b] = (0, ka.useState)({}), y = h[m] || {}, f = (T) => b((W) => ({ ...W, [m]: T }));
      (0, ka.useEffect)(() => {
        o.readyTab && u(p(o.readyTab));
      }, [o.key]);
      let [g, v] = (0, ka.useState)(false), A = (0, ka.useRef)(null), S = ne(), C = (0, ka.useMemo)(() => td(e), [e]), k = (e.readyUploads || [])[0], E = (0, ka.useMemo)(() => jv(e), [e]), H = S.slice(0, 7), x = e.bookings.flatMap((T) => T.misses || []).filter((T) => T.at.slice(0, 7) === H), U = x.filter((T) => T.reason !== "cancel").length, B = x.length - U, R = bS(), K = [...C.map((T) => {
        var W;
        return { key: "n" + T.pi, type: "new", pi: T.pi, customer: T.customer, since: T.notified, ready: T.ready || "", wait: Ts(T, S), sheet: (W = ad(e, T.pi)) == null ? void 0 : W.id };
      }), ...E.map((T) => {
        var W, q;
        return { key: "r" + T.bookingNo, type: "rebook", pi: T.pis.join(", "), customer: ((W = Te(e, T.customerId)) == null ? void 0 : W.name) || "\u2014", since: (((q = Ja(T)) == null ? void 0 : q.at) || "").slice(0, 10), wait: wf(T, S), b: T };
      })], le = (T, W) => W === "all" || (W === "rebook" ? T.type === "rebook" : T.type === "new" && ed(T.wait) === { new: "ok", warn: "warn", late: "late" }[W]), ue = (T) => K.filter((W) => le(W, T) && W.sheet).length, z = (T) => oe(T) ? [s("ready.sumMax", { n: L(T) }), ue(T) ? s("ready.sheetN", { n: ue(T) }) : ""].filter(Boolean).join(", ") : "\u2014", oe = (T) => K.filter((W) => le(W, T)).length, L = (T) => Math.max(0, ...K.filter((W) => le(W, T)).map((W) => W.wait)), pe = r.trim().toLowerCase(), P = K.filter((T) => {
        var W;
        return le(T, m) && (!pe || [T.pi, T.customer, ((W = T.b) == null ? void 0 : W.bookingNo) || ""].some((q) => q.toLowerCase().includes(pe)));
      }), ce = P.filter((T) => ca(y, T.since)), Ae = async (T) => {
        if (T) {
          v(true);
          try {
            let W = yv(await Zc(T));
            if (W.kind !== "daily" || !W.rows.length) {
              a(s(W.kind === "weekly" ? "ready.weeklyNo" : "ready.badFile"), "err"), v(false);
              return;
            }
            let q = (Ne) => on(e, Ne).find((He) => He.record === "active"), fe = W.rows.filter((Ne) => !q(Ne.pi)), Ie = W.rows.filter((Ne) => q(Ne.pi)), Ee = vv((e.ready || []).filter((Ne) => !q(Ne.pi)), fe, T.name, S), _ = [];
            for (let Ne of Ie) {
              let He = q(Ne.pi), Y = He.factory;
              Y != null && Y.notified ? (!Y.last || Ne.notified >= Y.last) && (Y.ready || "") !== (Ne.ready || "") && _.push({ b: He, old: Y, nf: { ...Y, ready: Ne.ready, last: Ne.notified } }) : _.push({ b: He, nf: { notified: Ne.notified, ready: Ne.ready, customer: Ne.customer, last: Ne.notified } });
            }
            let X = _.filter((Ne) => !Ne.old).length, ke = _.length - X;
            t((Ne) => {
              Ne.ready = Ee.rows, Pc(Ne, Ee.rows);
              for (let He of _) {
                let Y = Ne.bookings.find((Ft) => Ft.bookingNo === He.b.bookingNo);
                Y && (Y.factory = He.nf);
                let [be, me] = (He.b.intakeKey || "").split("|"), we = (Ne.intake || []).find((Ft) => Ft.pi === be && Ft.ref.toUpperCase() === me);
                we && (we.factory = He.nf);
              }
              Ne.readyUploads = [{ file: T.name, kind: W.kind, at: Pe(), rows: W.rows.length, by: n.id }, ...Ne.readyUploads || []].slice(0, 20);
            }, { module: "booking", ref: T.name, activity: "Factory ready-to-book file uploaded", prev: null, next: { rows: W.rows.length, added: Ee.added, filledBookings: X || void 0, readyChanged: ke || void 0 } }), R.save(Ee.rows), a(s("ready.uploaded2", { n: W.rows.length, a: Ee.added, f: X, c: ke }), ke ? "warn" : "ok");
            for (let Ne of _) {
              let [He, Y] = (Ne.b.intakeKey || "").split("|");
              if (!He) continue;
              let be = hs(Ne.nf, Ne.b.createdDate);
              As(He, Y, { 20: be[0], 21: be[1], 22: be[2], 23: be[3] }, Ne.old ? { 20: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E1E\u0E23\u0E49\u0E2D\u0E21" } : {}, s("ready.fromFile", { f: T.name }), wt(S)).catch(() => a(s("booking.sheetFail"), "warn"));
            }
          } catch (W) {
            a(s("ready.readErr") + " " + ((W == null ? void 0 : W.message) || ""), "err");
          }
          v(false);
        }
      };
      return (0, ye.jsxs)("div", { className: "page", children: [(0, ye.jsx)(St, { title: s("nav.ready"), actions: (0, ye.jsxs)(ye.Fragment, { children: [(0, ye.jsx)(ie, { kind: "primary", icon: "upload", id: "rd-up", disabled: g, onClick: () => {
        var T;
        return (T = A.current) == null ? void 0 : T.click();
      }, children: s(g ? "loading.reading" : "ready.upload") }), (0, ye.jsx)("input", { ref: A, type: "file", accept: ".xlsx", hidden: true, onChange: (T) => {
        var W;
        Ae((W = T.target.files) == null ? void 0 : W[0]), T.target.value = "";
      } })] }) }), (0, ye.jsx)("div", { className: "rd-cards bk-cards rd-cards5 has-on", children: [["all", s("ready.sumTotal"), oe("all"), z("all")], ["new", s("ready.tabNew"), oe("new"), z("new")], ["warn", s("ready.tabWarn", { n: of }), oe("warn"), z("warn")], ["late", s("ready.tabLate", { n: sf }), oe("late"), z("late")], ["rebook", s("ready.tabRebook"), oe("rebook"), s("ready.rb.cardSub", { n: U, c: B })]].map(([T, W, q, fe]) => (0, ye.jsxs)("button", { type: "button", id: "rd-c-" + T, className: Z("rd-card", "rc-" + T, m === T && "on"), onClick: () => u(m === T && T !== "all" ? "all" : T), "aria-pressed": m === T, children: [(0, ye.jsxs)("span", { className: "rc-lbl", children: [W, m === T && (0, ye.jsxs)("span", { className: "rc-on", children: [(0, ye.jsx)(V, { name: "check", size: 12 }), s("booking.viewing")] })] }), (0, ye.jsx)("b", { children: q }), fe && (0, ye.jsx)("small", { children: fe })] }, T)) }), (0, ye.jsxs)("div", { className: "toolbar bk-tb", children: [(0, ye.jsx)(Za, { id: "rd-pf", value: y, onChange: f, count: ce.length, total: P.length }), (0, ye.jsx)("span", { className: "sp" }), (0, ye.jsx)(Lt, { id: "rd-q", value: r, onChange: d, placeholder: s("ready.searchPh") })] }), (0, ye.jsxs)("p", { className: "ib-line rd-src", children: [(0, ye.jsx)("span", { className: e.readyLive ? "live-dot" : "off-dot", children: e.readyLive ? s("intake.live") : s("intake.offline") }), k && (0, ye.jsxs)(ye.Fragment, { children: [", ", s("ready.last", { f: k.file, at: c(k.at) })] }), " ", (0, ye.jsx)("a", { href: dv, target: "_blank", rel: "noreferrer", children: s("ready.openSheet") })] }), m === "rebook" ? (0, ye.jsx)(yS, { rows: ce.map((T) => T.b) }) : (0, ye.jsxs)(ye.Fragment, { children: [(0, ye.jsx)(Je, { rowKey: (T) => T.key, rows: ce, initialSort: { key: "wait", dir: -1 }, empty: s("ready.emptyTab"), rowClass: (T) => T.sheet ? "rd-row-sheet" : "rd-row-" + ed(T.wait), cols: [{ key: "pi", label: "PI", render: (T) => (0, ye.jsx)("span", { className: "mono key-cell", children: T.pi }), sort: (T) => T.pi }, { key: "cust", label: s("fields.customer"), className: "wrap", render: (T) => T.customer, sort: (T) => T.customer }, ...m === "new" ? [] : [{ key: "type", label: s("ready.type"), className: "nw", render: (T) => T.type === "rebook" ? (0, ye.jsx)(De, { tone: "amber", label: s("ready.tabRebook") }) : (0, ye.jsx)("span", { children: s("ready.typeNew") }), sort: (T) => T.type }], { key: "req", label: s("ready.since"), className: "nw", render: (T) => l(T.since), sort: (T) => T.since }, { key: "rdy", label: s("ready.goodsReady"), className: "nw", render: (T) => T.type === "rebook" ? (0, ye.jsx)("span", { className: "muted", children: "\u2014" }) : T.ready ? l(T.ready) : (0, ye.jsx)("span", { className: "muted", children: s("ready.readyNow") }), sort: (T) => T.ready || "" }, { key: "wait", label: s("ready.waiting"), className: "nw", render: (T) => (0, ye.jsx)("span", { className: "rd-tag rd-" + (T.sheet ? "ok" : ed(T.wait)), children: s("ready.days", { n: T.wait }) }), sort: (T) => T.wait }, { key: "st", label: s("fields.currentStatus"), className: "nw", render: (T) => T.sheet ? (0, ye.jsxs)("button", { type: "button", className: "rd-sheet", onClick: (W) => {
        W.stopPropagation(), i("booking", { reviewRow: T.sheet });
      }, children: [(0, ye.jsx)(V, { name: "fileText", size: 13 }), s("ready.sheetIn"), (0, ye.jsx)(V, { name: "arrowRight", size: 12 })] }) : (0, ye.jsx)("span", { className: "muted", children: s(T.type === "rebook" ? "ready.waitNew" : "ready.waitSheet") }), sort: (T) => T.sheet ? "0" : "1" }] }), C.length < (e.ready || []).length && (0, ye.jsxs)("p", { className: "fine", children: [(0, ye.jsx)(V, { name: "ok", size: 13 }), " ", s("ready.droppedOff", { n: (e.ready || []).length - C.length })] })] })] });
    }
    function yS({ rows: e }) {
      let { data: t } = de(), { t: a, fmtDate: n } = J(), o = ne(), i = o.slice(0, 7), s = /* @__PURE__ */ new Map();
      for (let m of e) {
        let u = Ja(m).reason;
        s.set(u, (s.get(u) || 0) + 1);
      }
      let l = t.bookings.flatMap((m) => (m.misses || []).map((u) => u)), c = l.filter((m) => m.at.slice(0, 7) === i && m.reason !== "cancel").length, r = l.filter((m) => m.at.slice(0, 7) === i && m.reason === "cancel").length, d = e.reduce((m, u) => {
        var h;
        return m + (((h = Ja(u)) == null ? void 0 : h.prev.containers) || u.containers.length);
      }, 0), p = (m) => m.pis.map((u) => {
        var h;
        return (h = t.orders.find((b) => b.pi === u)) == null ? void 0 : h.ref;
      }).filter(Boolean).join(", ") || "\u2014";
      return (0, ye.jsxs)(ye.Fragment, { children: [(0, ye.jsxs)("div", { className: "rb-sum", children: [(0, ye.jsxs)("div", { className: "rb-big", children: [(0, ye.jsx)("b", { children: e.length }), (0, ye.jsx)("small", { children: a("ready.rb.waiting", { c: d }) })] }), (0, ye.jsxs)("div", { className: "rb-chips", children: [[...s].sort((m, u) => u[1] - m[1]).map(([m, u]) => (0, ye.jsxs)("span", { className: "rb-chip", children: [a("booking.miss.r." + m), " ", (0, ye.jsx)("b", { children: u })] }, m)), !e.length && (0, ye.jsx)("span", { className: "muted", children: a("ready.rb.none") })] }), (0, ye.jsxs)("div", { className: "rb-month", children: [(0, ye.jsx)("small", { children: a("ready.rb.month") }), (0, ye.jsx)("span", { children: a("ready.rb.monthN", { n: c, c: r }) })] })] }), (0, ye.jsx)(Je, { rowKey: (m) => m.bookingNo, rows: e, initialSort: { key: "wait", dir: -1 }, empty: a("ready.rb.empty"), cols: [{ key: "pi", label: "PI", render: (m) => (0, ye.jsx)("span", { className: "mono key-cell", children: m.pis.join(", ") }), sort: (m) => m.pis[0] }, { key: "ref", label: "REF", render: (m) => (0, ye.jsx)("span", { className: "mono key-cell", children: p(m) }) }, { key: "cust", label: a("fields.customer"), className: "wrap", render: (m) => {
        var u;
        return (u = Te(t, m.customerId)) == null ? void 0 : u.name;
      }, sort: (m) => {
        var u;
        return ((u = Te(t, m.customerId)) == null ? void 0 : u.name) || "";
      } }, { key: "old", label: a("ready.rb.old"), className: "wrap", render: (m) => {
        let u = Ja(m);
        return (0, ye.jsxs)("div", { className: "two-line", children: [(0, ye.jsx)("span", { className: "mono", children: u.prev.bookingNo }), (0, ye.jsxs)("small", { children: [u.prev.vessel, ", ETD ", n(u.prev.etd), ", ", u.prev.containers, " ", a("dash.cont")] })] });
      } }, { key: "why", label: a("ready.rb.reason"), className: "wrap", render: (m) => {
        let u = Ja(m);
        return (0, ye.jsxs)("div", { className: "two-line", children: [(0, ye.jsx)("span", { children: a("booking.miss.r." + u.reason) }), u.note && (0, ye.jsx)("small", { children: u.note })] });
      }, sort: (m) => Ja(m).reason }, { key: "at", label: a("ready.rb.at"), render: (m) => n(Ja(m).at.slice(0, 10)), sort: (m) => Ja(m).at }, { key: "wait", label: a("ready.waiting"), render: (m) => {
        let u = wf(m, o);
        return (0, ye.jsx)("span", { className: "rd-tag rd-" + ed(u), children: a("ready.days", { n: u }) });
      }, sort: (m) => wf(m, o) }] })] });
    }
