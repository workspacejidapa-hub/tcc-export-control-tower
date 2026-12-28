    var rd = ee(tt());
    var dt = ee(ve());
    function S0() {
      var h;
      let { data: e, user: t, go: a } = de(), { t: n, fmtDate: o } = J(), [i, s] = (0, rd.useState)(false), l = ne(), c = (0, rd.useMemo)(() => Rv(e, l, t == null ? void 0 : t.role), [e, l, t == null ? void 0 : t.role]);
      if (!t || !pf[t.role]) return null;
      let r = c.today.length + c.past.length, d = (b) => {
        var f;
        let y = b.customerId && ((f = Te(e, b.customerId)) == null ? void 0 : f.name) || "";
        switch (b.kind) {
          case "awaitingBooking":
            return n("shipAlert.awaitingBooking", { days: b.days, cust: y });
          case "containerNos":
            return n("shipAlert.containerNos", { n: b.n, days: b.days, cust: y });
          case "apiDown":
            return n("shipAlert.apiDown", { h: b.days, n: b.n });
          case "bl":
            return n("shipAlert.bl", { cust: y, base: o(b.base), days: b.days });
          case "cancelledPI":
            return n("shipAlert.cancelledPI", { cust: y, bk: b.bookingNo });
          case "intake":
            return n("shipAlert.intake", { n: b.n, c: b.days });
          case "shortLoad":
            return n("shipAlert.shortLoad", { cust: y, n: b.n, c: b.base });
          default:
            return n("shipAlert." + b.kind, { cust: y, base: o(b.base) });
        }
      }, p = (b) => {
        var y;
        s(false), b.kind === "awaitingBooking" ? a("booking", { bookingTab: "intake" }) : b.kind === "intake" ? a("booking", { bookingTab: "intake" }) : b.kind === "apiDown" ? a("admin", { adminTab: "api" }) : b.kind === "containerNos" ? a(((y = e.bookings.find((f) => f.bookingNo === b.bookingNo)) == null ? void 0 : y.kind) === "trading" ? "trading" : "booking", { bookingEdit: b.bookingNo }) : b.kind === "atd" || b.kind === "bl" || b.kind === "portArrival" ? a("shipment", { shipBooking: b.bookingNo }) : a("tracking", { booking: b.bookingNo });
      }, m = { etd: "anchor", atd: "ship", afterAtd: "ship", beforeEta: "pin", portArrival: "pin", awaitingBooking: "fileText", containerNos: "container", apiDown: "plug", bl: "fileText", cancelledPI: "alert", intake: "inbox", shortLoad: "container" }, u = (b, y, f) => y.length > 0 && (0, dt.jsxs)("div", { className: "ab-group", children: [(0, dt.jsxs)("h4", { className: "ab-h ab-" + f, children: [b, " ", (0, dt.jsx)("span", { className: "cnt", children: y.length })] }), (0, dt.jsx)("ul", { className: "ab-list", children: y.map((g, v) => {
        let A = Ce(g.date, l);
        return (0, dt.jsx)("li", { children: (0, dt.jsxs)("button", { type: "button", onClick: () => p(g), children: [(0, dt.jsx)("span", { className: "ab-ic ab-" + f, children: (0, dt.jsx)(V, { name: m[g.kind], size: 16 }) }), (0, dt.jsxs)("span", { className: "ab-body", children: [(0, dt.jsxs)("b", { children: [n("shipAlert.title." + g.kind), g.leg ? n("shipAlert.groupSuffix", { n: g.leg }) : "", g.bookingNo && (0, dt.jsxs)("span", { className: "mono", children: [", ", g.bookingNo] }), g.pi && (0, dt.jsxs)("span", { className: "mono", children: [", ", g.pi] })] }), (0, dt.jsx)("small", { children: d(g) })] }), (0, dt.jsxs)("span", { className: "ab-when", children: [A === 0 ? n("common.todayShort") : A < 0 ? n("common.daysAgo", { n: -A }) : n("common.inDays", { n: A }), (0, dt.jsx)("small", { children: o(g.date) })] }), (0, dt.jsx)(V, { name: "chevronRight", size: 14 })] }) }, v);
      }) })] });
      return (0, dt.jsxs)(dt.Fragment, { children: [(0, dt.jsxs)("button", { type: "button", className: Z("bell", r > 0 && "has"), onClick: () => s(true), title: n("shipAlert.bellTitle"), "aria-label": n("shipAlert.bellTitle"), children: [(0, dt.jsx)(V, { name: "bell", size: 19 }), r > 0 && (0, dt.jsx)("span", { className: "bell-n", children: r })] }), (0, dt.jsxs)(Ho, { open: i, onClose: () => s(false), title: n("shipAlert.panelTitle"), sub: n("shipAlert.panelSub"), children: [c.today.length + c.past.length + c.upcoming.length === 0 && (0, dt.jsx)("p", { className: "muted", children: n("shipAlert.none") }), u(n("shipAlert.today"), c.today, "today"), u(n("shipAlert.past"), c.past, "past"), u(n("shipAlert.upcoming"), c.upcoming, "up"), (0, dt.jsx)("p", { className: "fine", children: n("shipAlert.footnote", { a: e.shipAlerts.awaitingBookingDays, c: e.shipAlerts.containerNoDaysBeforeEtd, b: (h = e.shipAlerts.blAfterAtdDays) != null ? h : 3 }) })] })] });
    }
