    var Cs = ee(tt());
    var At = ee(ve()), zf = /* @__PURE__ */ new Set(["noPI", "bkDiff", "full", "badNo"]);
    function c0() {
      let { data: e, update: t, toast: a, user: n } = de(), { t: o } = J(), [i, s] = (0, Cs.useState)(false), [l, c] = (0, Cs.useState)(null), r = (0, Cs.useRef)(null), d = async (u) => {
        if (u) {
          s(true);
          try {
            let h = qv(await Zc(u));
            if (!h.rows.length) {
              a(o("loading.noneFound"), "err"), s(false);
              return;
            }
            let b = h.rows.map((S) => r0(e, S)), y = b.filter((S) => S.state === "ok" || S.state === "short"), f = h.date || ne();
            t((S) => {
              let k = [...new Set(y.map((E) => E.booking.bookingNo))].map((E) => {
                let H = S.bookings.find((x) => x.bookingNo === E);
                return { bookingNo: E, containers: JSON.parse(JSON.stringify(H.containers)), loadLog: H.loadLog ? JSON.parse(JSON.stringify(H.loadLog)) : void 0 };
              });
              for (let E of y) {
                let H = S.bookings.find((B) => B.bookingNo === E.booking.bookingNo), x = H.containers.find((B) => B.no === E.r.containerNo) || H.containers.find((B) => !B.no && B.typeId === Pf(E.r.size, B.typeId)) || H.containers.find((B) => !B.no);
                x || (x = bi(Pf(E.r.size)), H.containers.push(x)), x.no = E.r.containerNo, x.seal = E.r.seal, x.apiTracked = H.trackingMethod === "auto", x.status = "Loaded", x.lastEvent = "Gate-out from factory", x.lastEventDate = f;
                let U = { date: f, pi: E.r.pi, bookingNo: E.r.bookingNo, containerNo: E.r.containerNo, size: E.r.size, seal: E.r.seal, qtyOrder: E.r.qtyOrder, qtyLoaded: E.r.qtyLoaded, outTime: E.r.outTime, agent: E.r.agent, customer: E.r.customer };
                H.loadLog = [...(H.loadLog || []).filter((B) => B.containerNo !== U.containerNo), U];
              }
              S.loads = [{ file: u.name, at: Pe(), by: n.id, rows: h.rows.length, matched: y.length, problems: b.filter((E) => zf.has(E.state)).length, undo: k }, ...S.loads || []].slice(0, 30);
            }, { module: "booking", ref: u.name, activity: "Daily loading sheet imported (auto-saved matching rows)", prev: null, next: { date: f, read: h.rows.length, saved: y.length, problems: b.filter((S) => zf.has(S.state)).length } });
            let g = b.filter((S) => zf.has(S.state)), v = { file: u.name, date: f, total: h.total, read: h.rows.length, saved: y.length, short: y.filter((S) => S.state === "short").length, problems: g };
            (g.length || h.total != null && h.total !== h.rows.length) && c(v);
            let A = g.filter((S) => S.state !== "noPI").length;
            a(o("loading.auto2", { n: v.saved, s: v.short, p: A, x: g.length - A }), A || v.short ? "warn" : "ok");
          } catch (h) {
            a(o("loading.readErr") + " " + ((h == null ? void 0 : h.message) || ""), "err");
          }
          s(false);
        }
      };
      return { button: (0, At.jsxs)(At.Fragment, { children: [(0, At.jsx)(ie, { kind: "primary", icon: "upload", id: "ld-file", disabled: i, onClick: () => {
        var u;
        return (u = r.current) == null ? void 0 : u.click();
      }, children: o(i ? "loading.reading" : "loading.uploadBtn") }), (0, At.jsx)("input", { ref: r, type: "file", accept: ".xlsx", hidden: true, onChange: (u) => {
        var h;
        d((h = u.target.files) == null ? void 0 : h[0]), u.target.value = "";
      } })] }), modal: l && (0, At.jsx)(wS, { res: l, onClose: () => c(null) }) };
    }
    function wS({ res: e, onClose: t }) {
      let { t: a, fmtDate: n } = J(), [o, i] = (0, Cs.useState)(false), s = e.problems.filter((r) => r.state !== "noPI"), l = e.problems.filter((r) => r.state === "noPI"), c = [{ key: "pi", label: "PI / Booking", className: "wrap", render: (r) => (0, At.jsxs)("div", { className: "two-line", children: [(0, At.jsxs)("span", { className: "mono", children: [r.r.pi, " ", (0, At.jsxs)("span", { className: "muted", children: ["/ ", r.r.bookingNo] })] }), (0, At.jsxs)("small", { children: [r.r.no, ". ", r.r.customer] })] }) }, { key: "c", label: a("loading.container"), render: (r) => (0, At.jsx)("span", { className: "mono", children: r.r.containerNo }) }, { key: "st", label: a("loading.result"), className: "wrap", render: (r) => {
        var d;
        return (0, At.jsxs)("div", { className: "two-line", children: [(0, At.jsx)(De, { tone: r.state === "noPI" ? "gray" : "red", label: a("loading.st." + r.state) }), (0, At.jsx)("small", { children: a("loading.fix." + r.state, { b: ((d = r.booking) == null ? void 0 : d.bookingNo) || "" }) })] });
      } }];
      return (0, At.jsxs)(rt, { open: true, size: "lg", title: s.length ? a("loading.probTitle", { n: s.length }) : a("loading.probNone"), sub: a("loading.probSub", { f: e.file, d: n(e.date), r: e.read, s: e.saved }), onClose: t, footer: (0, At.jsx)(ie, { kind: "primary", onClick: t, children: a("common.done") }), children: [e.total != null && e.total !== e.read && (0, At.jsx)("p", { className: "err", children: a("loading.totalDiff", { a: e.total, b: e.read }) }), s.length > 0 && (0, At.jsx)(Je, { rowKey: (r) => r.r.no + r.r.containerNo, rows: s, cols: c }), l.length > 0 && (0, At.jsxs)("div", { className: "np-box", children: [(0, At.jsx)("button", { type: "button", className: "linkbtn", id: "ld-nopi", onClick: () => i((r) => !r), children: a("loading.noPIsum", { n: l.length }) }), (0, At.jsxs)("small", { className: "muted", children: [" ", a("loading.noPIhint")] }), o && (0, At.jsx)(Je, { rowKey: (r) => r.r.no + r.r.containerNo, rows: l, cols: c })] })] });
    }
