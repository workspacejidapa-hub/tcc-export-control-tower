    var G = ee(ve()), Ds = (e, t = "main") => (e.intake || []).filter((a) => a.status !== "done" && ja(a) === t), CS = (e) => /^\d+$/.test(e.ref.trim()) ? e.ref.trim().padStart(10, "0") : "z" + e.ref.trim().toUpperCase(), RS = 900 * 1e3;
    async function Hf(e, t, a, n, o, i, s, l, c = "main") {
      let r = Sn(c);
      try {
        let d = await Jc(r), p = Af(d, a, n);
        if (!p) throw { code: "not_found", message: "PI + REF not found in the Sheet" };
        let m = (d[p - 1] || []).slice();
        for (; m.length < 25; ) m.push("");
        for (let u of s.changes) m[pv[u.f]] = u.nw;
        if (l && !m[20] && !m[21] && hs({ ready: l.ready, notified: l.notified, customer: l.customer }, ne()).forEach((u, h) => {
          m[20 + h] = u;
        }), m[13] = fv.done, m[14] = wt(ne()), m[15] = [m[15], s.note].filter(Boolean).join(" | "), await Tf(p, m.map((u, h) => h === 16 ? true : u), r), await ql(s.changes.map((u) => [wt(ne()), a, n, o || m[19] || "rev0", wl[u.f] || u.f, u.old, u.nw, i, s.note]), r), l && c === "main") try {
          let u = await Wc(), h = u.filter((b) => b[0] !== a);
          h.length < u.length && await $c(h, u.length), e((b) => {
            b.ready = (b.ready || []).filter((y) => y.pi !== a);
          });
        } catch {
        }
        return e((u) => {
          let h = u.intake.find((b) => b.id === t);
          h && (h.sheetWrite = "ok", h.sheetPending = void 0, h.sheet = { ...h.sheet || {}, ...Object.fromEntries(s.changes.map((b) => [b.f, b.nw])) });
        }), null;
      } catch (d) {
        return e((p) => {
          let m = p.intake.find((u) => u.id === t);
          m && (m.sheetWrite = "failed", m.sheetPending = s);
        }), { code: (d == null ? void 0 : d.code) || "upstream_error", message: String((d == null ? void 0 : d.message) || "") };
      }
    }
    var n0 = {};
    function i0(e = "main") {
      let { data: t, update: a, toast: n } = de(), { t: o } = J(), i = (0, ta.useRef)(t);
      i.current = t;
      let [s, l] = (0, ta.useState)(false), [c, r] = (0, ta.useState)(null), d = async (p) => {
        l(true);
        try {
          let m = Sn(e), { rows: u } = tf(await Jc(m)), h = u.map((S) => e === "trading" ? { ...S, src: "trading" } : S), b = (i.current.intake || []).filter((S) => ja(S) !== e), y = af((i.current.intake || []).filter((S) => ja(S) === e), h), f = new Set(h.map((S) => oa(S.pi, S.ref))), g = y.rows.filter((S) => S.status === "done" || f.has(oa(S.pi, S.ref))), v = { ...y, rows: g.map((S) => e === "trading" ? { ...S, src: "trading" } : S) };
          if (v.rows.some((S) => S.status === "revised" && !S.prev)) try {
            let S = await Gv(m), C = Object.fromEntries(Object.entries(wl).map(([k, E]) => [E, k]));
            for (let k of v.rows.filter((E) => E.status === "revised" && !E.prev)) {
              let E = S.filter((H) => H[1] === k.pi && (H[2] || "").toUpperCase() === k.ref.toUpperCase() && H[3] === k.rev && C[H[4]]);
              E.length && (k.prev = Object.fromEntries(E.map((H) => [C[H[4]], H[5]])));
            }
          } catch {
          }
          let A = v.added + v.changed > 0;
          a((S) => {
            S.intake = [...b, ...v.rows], e === "trading" ? S.tradingSync = Pe() : S.intakeSync = Pe(), S.intakeLive = true;
            for (let C of v.rows) if (C.loadDate && C.status === "done") {
              let k = S.bookings.find((E) => E.intakeKey === oa(C.pi, C.ref));
              if (k) {
                let E = ef(C.loadDate, k.etd) || k.loadDate;
                E !== k.loadDate && (k.loadPlanLog = [...k.loadPlanLog || [], { at: Pe(), from: k.loadDate, to: E, src: "sheet", rev: C.rev }], k.loadDate = E);
              }
            }
            for (let C of v.rows) if (C.status === "done") {
              let k = Wm(C.issues), E = k && S.bookings.find((H) => H.intakeKey === oa(C.pi, C.ref));
              E && !E.remark && (E.remark = k);
            }
            for (let C of v.rows) if (C.factory) {
              let k = S.bookings.find((E) => E.intakeKey === oa(C.pi, C.ref) || !!C.bookingRef && E.bookingNo === C.bookingRef);
              k && (k.factory = C.factory);
            }
          }, A ? { module: "booking", ref: e === "trading" ? "TRADING Record" : "Booking Record", activity: "Booking Record pulled from Google Sheet", prev: null, next: { added: v.added, changed: v.changed } } : void 0), r(null), n0[e] = Date.now(), p && n(o("intake.pulled", { a: v.added, c: v.changed }), A ? "warn" : "ok");
          for (let S of v.rows.filter((C) => C.sheetPending)) await Hf(a, S.id, S.pi, S.ref, S.rev, S.source, S.sheetPending, (i.current.ready || []).find((C) => C.pi === S.pi), e);
        } catch (m) {
          r(m), a((u) => {
            u.intakeLive = false;
          }), p && n(o("intake.pullErr." + (["unavailable", "needs_reauth", "server_not_connected", "not_in_manifest", "approval_required"].includes(m == null ? void 0 : m.code) ? m.code : "other")), "err");
        }
        l(false);
      };
      return (0, ta.useEffect)(() => {
        Date.now() - (n0[e] || 0) > 120 * 1e3 && d(false);
        let p = setInterval(() => d(false), RS);
        return () => clearInterval(p);
      }, []), { busy: s, err: c, pull: d };
    }
    var xf = (e) => jt(e.loadDate || "") || jt(e.etd || "");
    function s0({ q: e, onOpen: t, src: a = "main", inRange: n, sync: o }) {
      let { data: i, update: s, toast: l } = de(), { t: c, fmtDateTime: r } = J(), [d, p] = (0, ta.useState)(false), [m, u] = (0, ta.useState)(false), h = (0, ta.useRef)(null), b = !!i.intakeLive && !o.err, y = (i.intake || []).filter((k) => ja(k) === a), f = ne(), g = y.filter((k) => {
        var E;
        return k.status === "done" && ((E = k.doneAt) == null ? void 0 : E.slice(0, 10)) === f;
      }), v = (k) => !e.trim() || [k.pi, k.ref, k.customer, k.bookingNo, k.vessel].some((E) => E.toLowerCase().includes(e.trim().toLowerCase())), A = (d ? g : y.filter((k) => k.status !== "done")).filter(v).filter((k) => !n || n(xf(k))), S = async (k) => {
        if (!k) return;
        let { rows: E, bad: H } = gv(await k.text());
        if (!E.length) {
          l(c("intake.csvNone"), "err");
          return;
        }
        let x = af(y, a === "trading" ? E.map((U) => ({ ...U, src: "trading" })) : E);
        s((U) => {
          U.intake = [...(U.intake || []).filter((B) => ja(B) !== a), ...x.rows], a === "trading" ? U.tradingSync = Pe() : U.intakeSync = Pe();
        }, { module: "booking", ref: "Booking Record", activity: "Booking Record refreshed from Google Sheet", prev: null, next: { file: k.name, added: x.added, changed: x.changed, skipped: H || void 0 } }), l(c("intake.csvDone", { a: x.added, c: x.changed }));
      }, C = o.err && "intake.pullErr." + (["unavailable", "needs_reauth", "server_not_connected", "not_in_manifest", "approval_required"].includes(o.err.code) ? o.err.code : "other");
      return (0, G.jsxs)(G.Fragment, { children: [(0, G.jsxs)("div", { className: "ib-line", children: [(0, G.jsx)("span", { className: b ? "live-dot" : "off-dot", children: c(b ? "intake.live" : "intake.offline") }), (0, G.jsx)("span", { className: "muted", children: c("intake.synced", { at: r(a === "trading" ? i.tradingSync : i.intakeSync) }) }), (0, G.jsx)("span", { className: "info-i", tabIndex: 0, title: c("intake.help"), "aria-label": c("intake.help"), children: (0, G.jsx)(V, { name: "info", size: 14 }) }), (0, G.jsx)("span", { className: "sp" }), (0, G.jsx)(ie, { size: "sm", kind: "primary", icon: "refresh", id: "in-pull", disabled: o.busy, onClick: () => o.pull(true), children: o.busy ? c("intake.pulling") : c("intake.pullNow") }), (0, G.jsxs)("div", { className: "ib-more", children: [(0, G.jsx)(ie, { size: "sm", kind: "ghost", id: "in-more", "aria-label": c("intake.more"), onClick: () => u((k) => !k), children: "\u22EF" }), m && (0, G.jsxs)("div", { className: "menu", onMouseLeave: () => u(false), children: [(0, G.jsxs)("a", { href: uv(a), target: "_blank", rel: "noreferrer", onClick: () => u(false), children: [(0, G.jsx)(V, { name: "external", size: 15 }), c("intake.openSheet")] }), (0, G.jsxs)("a", { href: Bc(a), target: "_blank", rel: "noreferrer", onClick: () => u(false), children: [(0, G.jsx)(V, { name: "folder", size: 15 }), c("intake.openFolder")] }), (0, G.jsxs)("button", { type: "button", id: "in-csv", onClick: () => {
        var k;
        u(false), (k = h.current) == null || k.click();
      }, children: [(0, G.jsx)(V, { name: "upload", size: 15 }), c("intake.refresh")] })] }), (0, G.jsx)("input", { ref: h, type: "file", accept: ".csv,text/csv", hidden: true, onChange: (k) => {
        var E;
        S((E = k.target.files) == null ? void 0 : E[0]), k.target.value = "";
      } })] })] }), C && (0, G.jsx)("p", { className: "err ib-err", children: c(C) }), d && (0, G.jsxs)("p", { className: "fine top0", children: [(0, G.jsx)("b", { children: c("intake.doneTodayTitle", { n: g.length }) }), ", ", (0, G.jsx)("button", { type: "button", className: "linkbtn", onClick: () => p(false), children: c("intake.backToOpen") })] }), (0, G.jsx)(Je, { rowKey: (k) => k.id, rows: A, onRow: (k) => t(k.id), initialSort: { key: a === "trading" ? "pi" : "ref", dir: 1 }, empty: c(d ? "intake.none" : "intake.allDone"), rowClass: (k) => k.status === "revised" ? "row-rev" : "", cols: [{ key: "pi", label: "PI", render: (k) => (0, G.jsxs)("span", { className: "pi-line", children: [(0, G.jsx)("span", { className: "link mono key-cell", children: k.pi }), (0, G.jsxs)("span", { className: "m-only mono key-cell", children: [" / ", k.ref] }), (0, G.jsxs)("span", { className: "m-only", children: [" ", (0, G.jsx)(o0, { r: k })] })] }), sort: (k) => k.pi }, ...a === "trading" ? [] : [{ key: "ref", label: "REF", className: "d-only", render: (k) => (0, G.jsx)("span", { className: "mono key-cell", children: k.ref }), sort: CS }], { key: "rev", label: "Rev", className: "d-only", render: (k) => (0, G.jsx)(o0, { r: k }), sort: (k) => k.rev || "rev0" }, { key: "cust", label: c("fields.customer"), className: "wrap", render: (k) => Qa(k.customer), sort: (k) => Qa(k.customer) }, { key: "bk", label: "Booking No.", className: "wrap", render: (k) => (0, G.jsxs)("div", { className: "two-line", children: [(0, G.jsx)("span", { className: "mono", children: k.bookingNo }), (0, G.jsxs)("small", { children: [k.line, k.forwarder ? ", " + k.forwarder.split(" (")[0] : ""] })] }), sort: (k) => k.bookingNo }, { key: "etd", label: "ETD \u2192 ETA", className: "nw", render: (k) => (0, G.jsx)(yi, { etd: jt(k.etd), eta: jt(k.eta) }), sort: (k) => jt(k.etd) }, { key: "dest", label: c("intake.dest"), className: "wrap", render: (k) => (0, G.jsxs)(G.Fragment, { children: [k.dest, (0, G.jsxs)("small", { className: "muted", children: [", ", k.qty] })] }) }] }), !d && g.length > 0 && (0, G.jsx)("p", { className: "fine", children: (0, G.jsx)("button", { type: "button", className: "linkbtn", id: "in-done", onClick: () => p(true), children: c("intake.seeDoneToday", { n: g.length }) }) })] });
    }
    function o0({ r: e }) {
      let t = e.rev || "rev0";
      return t !== "rev0" && e.status === "revised" ? (0, G.jsx)("span", { className: "rev-tag", children: t }) : (0, G.jsx)("span", { className: "rev-plain", children: t });
    }
    function ES(e, t) {
      var o;
      let a = Mc(t.vessel), n = e.orders.find((i) => i.pi === t.pi);
      return { pi: t.pi, ref: t.ref, customerName: Qa(t.customer), customerId: (n == null ? void 0 : n.customerId) || Hc(e, t.customer) || "", lineId: Uc(e, t.line), forwarderId: Lc(e, t.forwarder), bookingNo: t.bookingNo, bl: t.bl, vessel: a.vessel, voyage: a.voyage, mother: t.mother, etd: jt(t.etd), eta: jt(t.eta), podId: Oc(e.master.port, t.dest), dest: t.dest, qty: t.qty, termId: (n == null ? void 0 : n.paymentTermId) || "", loadDate: ef(t.loadDate || "", jt(t.etd)), remark: [(o = e.bookings.find((i) => i.intakeKey === oa(t.pi, t.ref))) == null ? void 0 : o.remark, Wm(t.issues)].filter((i, s, l) => i && l.indexOf(i) === s).join(", ") };
    }
    function l0({ row: e, onBack: t }) {
      var ke, Ne, He;
      let { data: a, update: n, toast: o, user: i } = de(), { t: s, fmtDate: l, fmtDateTime: c } = J(), [r] = (0, ta.useState)(() => ES(a, e)), [d, p] = (0, ta.useState)(r), [m, u] = (0, ta.useState)(false), [h, b] = (0, ta.useState)({}), [y, f] = (0, ta.useState)({}), [g, v] = (0, ta.useState)("form"), [A, S] = (0, ta.useState)(null), C = (Y, be) => p((me) => ({ ...me, [Y]: be })), k = a.orders.find((Y) => Y.pi === d.pi.trim()), E = a.bookings.find((Y) => Y.intakeKey === oa(d.pi, d.ref)) || (e.bookingRef ? a.bookings.find((Y) => Y.bookingNo === e.bookingRef) : void 0), H = Ic(d.qty), x = H.reduce((Y, be) => Y + be.n, 0), U = H.length ? H : [{ typeId: "20GP", n: 0 }], B = { "20GP": "20'", "40GP": "40'", "40HC": "40'HC", "20RF": "20' REEFER", "40RF": "40' REEFER" }, R = (Y) => C("qty", Y.map((be) => `${be.n}x${B[be.typeId] || be.typeId}`).join(", ")), K = e.status === "done", le = d.etd && d.eta ? Ce(d.eta, d.etd) : null, ue = le != null && (le < 7 || le > 120), z = (k == null ? void 0 : k.ref) && k.ref.toUpperCase() !== d.ref.trim().toUpperCase(), oe = Ds(a, ja(e)).filter((Y) => Y.id !== e.id), L = e.status === "revised" && e.prev ? Object.keys(e.prev) : [], pe = !!z || ue, P = K ? { byField: {}, other: [] } : hv(e.issues), ce = (Y) => P.byField[Y] ? (0, G.jsxs)("span", { className: "flag-note", children: [(0, G.jsx)(V, { name: "alert", size: 12 }), P.byField[Y]] }) : null, Ae = (Y) => P.byField[Y] ? "flag" : void 0, T = [{ value: "", label: s("intake.termLater") }, ...a.master.paymentTerm.filter((Y) => Y.active).map((Y) => ({ value: Y.id, label: `${Y.code} \u2014 ${Y.name}` }))], W = (Y) => {
        var be, me, we;
        return { ...Y, pi: d.pi.trim(), ref: d.ref.trim(), customer: d.customerId && ((be = Te(a, d.customerId)) == null ? void 0 : be.name) || d.customerName, line: ((me = a.master.shippingLine.find((Ft) => Ft.id === d.lineId)) == null ? void 0 : me.name) || Y.line, forwarder: ((we = a.master.forwarder.find((Ft) => Ft.id === d.forwarderId)) == null ? void 0 : we.name) || Y.forwarder, bookingNo: d.bookingNo.trim().toUpperCase(), bl: d.bl.trim(), vessel: [d.vessel, d.voyage].filter(Boolean).join(" / "), mother: d.mother.trim(), etd: wt(d.etd), eta: wt(d.eta), dest: d.dest, qty: d.qty, loadDate: wt(d.loadDate) };
      }, q = () => {
        let Y = { pi: "pi", ref: "ref", customer: "customerName", line: "lineId", forwarder: "forwarderId", bookingNo: "bookingNo", bl: "bl", vessel: "vessel", mother: "mother", etd: "etd", eta: "eta", dest: "podId", qty: "qty", loadDate: "loadDate" }, be = Object.keys(P.byField).filter((me) => Y[me] && d[Y[me]] === r[Y[me]]);
        be.length ? S(be.map((me) => wl[me] || me)) : fe();
      }, fe = () => {
        S(null);
        let Y = {};
        if (ja(e) === "trading") /^121\d+$/.test(d.pi.trim()) || (Y.pi = s("intake.errPITrading")), d.loadDate || (Y.loadDate = s("validation.required")), (!x || H.some((ge) => ge.n < 1)) && (Y.qty = s("intake.errQty"));
        else {
          if (/^\d{9}$/.test(d.pi.trim()) || (Y.pi = s("intake.errPI")), d.ref.trim() || (Y.ref = s("validation.required")), !d.bookingNo.trim()) Y.bookingNo = s("validation.required");
          else {
            let ge = a.bookings.find((bt) => bt.bookingNo === d.bookingNo.trim().toUpperCase() && bt !== E);
            ge && ge.customerId !== ((k == null ? void 0 : k.customerId) || d.customerId || "#") && (Y.bookingNo = s("validation.duplicate"));
          }
          d.lineId || (Y.lineId = s("validation.required")), d.podId || (Y.podId = s("validation.required")), !d.customerId && !d.customerName.trim() && (Y.customer = s("validation.required")), (!x || H.some((ge) => ge.n < 1) || H.length !== d.qty.split(",").filter((ge) => ge.trim()).length) && (Y.qty = s("intake.errQty"));
          for (let [ge, bt] of Object.entries(Ol({ etd: d.etd, eta: d.eta }))) Y[ge] = s(bt);
        }
        if (b(Y), Object.keys(Y).length) {
          o(s("validation.fixErrors"), "err");
          return;
        }
        let be = d.pi.trim(), me = d.ref.trim(), we = d.bookingNo.trim().toUpperCase() || "TR-" + be, Ft = oa(be, me), Rs = a.master.port.find((ge) => ge.id === d.podId) || { countryId: "" }, O = [], se = "";
        n((ge) => {
          var Wf, $f;
          O.length = 0;
          let bt = (k == null ? void 0 : k.customerId) || d.customerId;
          if (!bt) {
            let We = ge.master.customer.length + 1;
            bt = "CX" + String(We).padStart(3, "0"), se = d.customerName.trim().toUpperCase(), ge.master.customer.push({ id: bt, code: bt, name: se, countryId: Rs.countryId, remitterAliases: [se], active: true });
          }
          {
            let We = ge.master.customer.find((Xt) => Xt.id === bt);
            We && !We.countryId && (We.countryId = Rs.countryId);
          }
          let Tt = ge.orders.find((We) => We.pi === be);
          if (Tt) {
            let We = {}, Xt = {};
            Tt.ref !== me && (We.ref = Tt.ref || "\u2014", Xt.ref = me, Tt.ref && (Tt.refHistory = [...Tt.refHistory || [], Tt.ref]), Tt.ref = me), d.termId && Tt.paymentTermId !== d.termId && (We.paymentTerm = Tt.paymentTermId || "\u2014", Xt.paymentTerm = d.termId, Tt.paymentTermId = d.termId), Tt.status === "confirmed" && (Tt.status = "booked"), Object.keys(Xt).length && O.push({ module: "sales", ref: be, activity: "PI updated from Booking Record", prev: We, next: Xt });
          } else {
            let We = { pi: be, po: "", customerId: bt, salespersonId: "", salesDate: ne(), amountUSD: 0, amountPending: true, salesRate: 0, salesRateDate: "", paymentTermId: d.termId, incotermId: "", status: "booked", record: "active", ref: me, createdBy: i.id };
            ge.orders.push(We), Tt = We, O.push({ module: "sales", ref: be, activity: "PI opened from Booking Record \u2014 amount waiting for Finance", prev: null, next: { customer: se || ((Wf = Te(ge, bt)) == null ? void 0 : Wf.name), ref: me, paymentTerm: d.termId || void 0 } });
          }
          let aa = { remark: d.remark.trim() || void 0, bookingNo: we, shippingLineId: d.lineId, forwarderId: d.forwarderId || void 0, vessel: d.vessel || "TBA", voyage: d.voyage || "TBA", podId: d.podId, etd: d.etd, eta: d.eta, hbl: d.bl.trim() || void 0, motherVessel: d.mother.trim() || void 0, finalDest: d.dest, loadDate: d.loadDate || void 0 }, Ke = E && ge.bookings.find((We) => We.bookingNo === E.bookingNo);
          if (Ke || (Ke = ge.bookings.find((We) => We.bookingNo === we)), Ke && Ke.record === "rebook") {
            let We = Ke.bookingNo;
            (Ke.loadDate || "") !== (aa.loadDate || "") && (Ke.loadPlanLog = [...Ke.loadPlanLog || [], { at: Pe(), from: Ke.loadDate, to: aa.loadDate, src: "sheet", rev: e.rev }]), Object.assign(Ke, aa, { originalEta: d.eta, atd: void 0, ata: void 0, cutOff: void 0, manualOverride: void 0, loadLog: [], record: "active", containers: H.flatMap((Na) => Array.from({ length: Na.n }, () => bi(Na.typeId))) });
            let Xt = Ke.misses[Ke.misses.length - 1];
            Xt.rebookedAt = Pe(), Xt.newBookingNo = we;
            for (let Na of ge.intake || []) Na.bookingRef === We && (Na.bookingRef = we);
            O.push({ module: "booking", ref: we, activity: "Re-booked after missing the vessel (Booking Record)", prev: { bookingNo: We }, next: { bookingNo: we, vessel: d.vessel, etd: d.etd, containers: d.qty }, related: be });
          } else if (Ke) {
            let We = {}, Xt = {};
            aa.loadDate && (Ke.loadDate || "") !== aa.loadDate && (Ke.loadPlanLog = [...Ke.loadPlanLog || [], { at: Pe(), from: Ke.loadDate, to: aa.loadDate, src: "sheet", rev: e.rev }]);
            for (let [Yo, Vo] of Object.entries(aa)) Ke[Yo] !== Vo && Vo !== void 0 && (We[Yo] = Ke[Yo], Xt[Yo] = Vo, Ke[Yo] = Vo);
            Ke.pis.includes(be) || (Ke.pis.push(be), Xt.pis = Ke.pis.join(", ")), Ke.intakeKey || (Ke.intakeKey = Ft);
            let Na = x - Ke.containers.length;
            if (Na > 0) {
              let Yo = H[H.length - 1].typeId;
              for (let Vo = 0; Vo < Na; Vo++) Ke.containers.push(bi(Yo));
              Xt.containers = x;
            }
            O.push({ module: "booking", ref: Ke.bookingNo, activity: "Booking updated from Booking Record (checked)", prev: We, next: Xt, related: be });
          } else {
            let We = H.flatMap((Na) => Array.from({ length: Na.n }, () => bi(Na.typeId))), Xt = { ...aa, pis: [be], customerId: bt, arrangedBy: d.forwarderId ? "forwarder" : "company", polId: "THLCH", createdDate: ne(), originalEta: d.eta, trackingMethod: (($f = ge.master.customer.find((Na) => Na.id === bt)) == null ? void 0 : $f.trackDefault) || "manual", containers: We, record: e.src === "trading" ? "closed" : "active", intakeKey: Ft, kind: e.src === "trading" ? "trading" : void 0, loadPlanLog: aa.loadDate ? [{ at: Pe(), to: aa.loadDate, src: "sheet", rev: e.rev }] : void 0 };
            ge.bookings.push(Xt), Ke = Xt, O.push({ module: "booking", ref: we, activity: "Booking created from Booking Record (checked)", prev: null, next: { pis: be, ref: me, containers: d.qty, etd: d.etd, eta: d.eta, source: e.source }, related: be });
          }
          let $a = (ge.ready || []).find((We) => We.pi === be);
          $a && !Ke.factory && (Ke.factory = { ready: $a.ready, notified: $a.notified, customer: $a.customer, last: $a.last });
          let Jf = ge.intake.findIndex((We) => We.id === e.id);
          ge.intake[Jf] = { ...W(ge.intake[Jf]), status: "done", prev: void 0, doneAt: Pe(), doneBy: i.id, bookingRef: Ke.bookingNo, updated: wt(ne()), sheetWrite: "pending" };
        }, O), o(s("intake.confirmedLeft", { b: we, n: oe.length }));
        let Be = (ge) => {
          var bt, Tt, aa, Ke;
          return { pi: ge.pi.trim(), ref: ge.ref.trim(), customer: ge.customerId ? ((bt = Te(a, ge.customerId)) == null ? void 0 : bt.name) || ge.customerName : ge.customerName.trim(), line: ((Tt = a.master.shippingLine.find(($a) => $a.id === ge.lineId)) == null ? void 0 : Tt.name) || e.line, forwarder: ((aa = a.master.forwarder.find(($a) => $a.id === ge.forwarderId)) == null ? void 0 : aa.name) || (ge.forwarderId ? "" : e.forwarder), bookingNo: ge.bookingNo.trim().toUpperCase(), bl: ge.bl.trim(), vessel: [ge.vessel, ge.voyage].filter(Boolean).join(" / "), mother: ge.mother.trim(), etd: wt(ge.etd), eta: wt(ge.eta), dest: ge.podId === r.podId ? e.dest : (((Ke = a.master.port.find(($a) => $a.id === ge.podId)) == null ? void 0 : Ke.name) || "").toUpperCase(), qty: ge.qty.trim(), loadDate: ge.loadDate === r.loadDate ? e.loadDate || "" : wt(ge.loadDate) };
        }, Zn = Be(r), ki = Be(d), Fo = Object.keys(ki).filter((ge) => Zn[ge] !== ki[ge]).map((ge) => {
          var bt, Tt, aa;
          return { f: ge, old: (aa = (bt = e.sheet) == null ? void 0 : bt[ge]) != null ? aa : String((Tt = e[ge]) != null ? Tt : ""), nw: ki[ge] };
        }), Xf = i.name, Zf = Fo.length ? s("intake.noteFixed", { by: Xf, f: Fo.map((ge) => wl[ge.f] || ge.f).join(", ") }) : s("intake.noteChecked", { by: Xf });
        a.intakeLive ? Hf(n, e.id, be, me, e.rev, e.source, { changes: Fo, note: Zf }, (a.ready || []).find((ge) => ge.pi === be), ja(e)).then((ge) => ge && o(s("intake.wbFailed"), "warn")) : n((ge) => {
          let bt = ge.intake.find((Tt) => Tt.id === e.id);
          bt && (bt.sheetWrite = "failed", bt.sheetPending = { changes: Fo, note: Zf });
        }), t();
      }, Ie = (Y, be) => (Y === "etd" || Y === "eta" || Y === "loadDate") && jt(be) ? l(jt(be)) : be || "\u2014", Ee = (Y) => L.includes(Y) ? (0, G.jsx)("span", { className: "was", children: s("intake.was", { v: Ie(Y, String(e.prev[Y] || "")) }) }) : null, _ = (...Y) => Y.some((be) => L.includes(be)) ? "chg" : void 0, X = ja(e) === "trading";
      return (0, G.jsxs)("div", { className: "page", children: [(0, G.jsx)(va, { to: s("intake.queue"), onBack: t, current: (0, G.jsxs)("span", { className: "mono", children: [e.pi, e.ref ? " / " + e.ref : ""] }) }), (0, G.jsx)("div", { className: "pd-head", children: (0, G.jsxs)("div", { children: [(0, G.jsxs)("h1", { className: "mono", children: [e.pi, " ", e.ref && (0, G.jsxs)("span", { className: "muted", children: ["/ REF ", e.ref] }), " ", e.status === "revised" ? (0, G.jsx)("span", { className: "rev-tag lg", children: e.rev || "rev1" }) : null] }), (0, G.jsxs)("p", { className: "sub", children: [Qa(e.customer), ", ", (0, G.jsx)("a", { href: e.sourceUrl || Bc(e.src), target: "_blank", rel: "noreferrer", children: e.source })] }), !K && X && (0, G.jsxs)("p", { className: "rv-plan", children: [(0, G.jsx)(V, { name: "plus", size: 14 }), s("intake.willTrading")] }), !K && !X && (0, G.jsxs)("p", { className: "rv-plan", children: [(0, G.jsx)(V, { name: E ? "refresh" : "plus", size: 14 }), (E == null ? void 0 : E.record) === "rebook" ? s("intake.willRebook", { b: E.bookingNo }) : E ? s("intake.willUpdate", { b: E.bookingNo }) : s("intake.willCreate"), ", ", s(k ? "intake.piFoundShort" : "intake.piOpenPending")] }), P.other.length > 0 && (0, G.jsxs)("p", { className: "rv-other", children: [(0, G.jsx)(V, { name: "alert", size: 13 }), P.other.join(", ")] }), !K && e.status === "revised" && L.length > 0 && (0, G.jsx)("p", { className: "rv-revline", children: s("intake.revLine", { r: e.rev || "rev1", n: L.length }) })] }) }), K && (0, G.jsxs)(Nt, { kind: e.sheetWrite === "failed" ? "warn" : "info", title: s("intake.doneTitle"), children: [s("intake.doneText", { by: ((ke = a.users.find((Y) => Y.id === e.doneBy)) == null ? void 0 : ke.name) || "\u2014", at: c(e.doneAt), b: e.bookingRef || "\u2014" }), (0, G.jsx)("div", { className: "wb", children: e.sheetWrite === "ok" ? (0, G.jsxs)(G.Fragment, { children: [(0, G.jsx)(V, { name: "ok", size: 14 }), " ", s("intake.wbOk")] }) : e.sheetWrite === "failed" ? (0, G.jsxs)(G.Fragment, { children: [(0, G.jsx)(V, { name: "alert", size: 14 }), " ", s("intake.wbPending"), " ", (0, G.jsx)(ie, { size: "sm", icon: "refresh", id: "rv-wb", disabled: m, onClick: async () => {
        u(true);
        let Y = await Hf(n, e.id, e.pi, e.ref, e.rev, e.source, e.sheetPending, (a.ready || []).find((be) => be.pi === e.pi));
        u(false), o(s(Y ? "intake.wbFailed" : "intake.wbOk"), Y ? "warn" : "ok");
      }, children: s("intake.wbRetry") })] }) : null })] }), (0, G.jsx)("div", { className: "pane-sw", role: "tablist", children: ["form", "src"].map((Y) => (0, G.jsx)("button", { type: "button", role: "tab", "aria-selected": g === Y, className: Z(g === Y && "on"), id: "pane-" + Y, onClick: () => v(Y), children: s("intake.pane." + Y) }, Y)) }), (0, G.jsxs)("div", { className: Z("review", g === "src" && "show-src"), children: [(0, G.jsxs)("div", { className: "rv-form", children: [!K && pe && (0, G.jsx)(Qe, { title: s("intake.match"), children: (0, G.jsxs)("ul", { className: "match", children: [z && (0, G.jsxs)("li", { className: "warn", children: [(0, G.jsx)(V, { name: "alert", size: 15 }), s("intake.refDiff", { a: k.ref, b: d.ref })] }), ue && (0, G.jsxs)("li", { className: "warn", children: [(0, G.jsx)(V, { name: "alert", size: 15 }), s("intake.oddTransit", { n: le })] })] }) }), (0, G.jsxs)("fieldset", { disabled: K, className: "plain", children: [(0, G.jsx)(Qe, { title: s("intake.fields"), children: (0, G.jsxs)("div", { className: "form-grid g2", children: [(0, G.jsxs)($, { label: "Invoice No. (PI)", required: true, error: h.pi, children: [(0, G.jsx)("div", { className: Z(_("pi"), Ae("pi")), children: (0, G.jsx)("input", { id: "rv-pi", className: "mono", value: d.pi, onChange: (Y) => C("pi", Y.target.value) }) }), Ee("pi"), ce("pi")] }), !X && (0, G.jsxs)($, { label: "REF", required: !X, error: h.ref, hint: X ? s("intake.refTrading") : void 0, children: [(0, G.jsx)("div", { className: Z(_("ref"), Ae("ref")), children: (0, G.jsx)("input", { id: "rv-ref", className: "mono", value: d.ref, onChange: (Y) => C("ref", Y.target.value) }) }), Ee("ref"), ce("ref")] }), (0, G.jsxs)($, { label: s("fields.customer"), required: !X, error: h.customer, span: 2, children: [(0, G.jsx)("div", { className: Z(_("customer"), Ae("customer"), "cust-box"), children: k ? (0, G.jsx)("input", { id: "rv-cname", value: ((Ne = Te(a, k.customerId)) == null ? void 0 : Ne.name) || "", disabled: true }) : (0, G.jsxs)(G.Fragment, { children: [(0, G.jsx)("input", { id: "rv-cname", list: "rv-custs", value: d.customerName, placeholder: s("intake.custNamePh"), onChange: (Y) => {
        let be = Y.target.value, me = a.master.customer.find((we) => we.active && we.name.toUpperCase() === be.trim().toUpperCase());
        p((we) => ({ ...we, customerName: be, customerId: (me == null ? void 0 : me.id) || "" }));
      } }), (0, G.jsx)("datalist", { id: "rv-custs", children: a.master.customer.filter((Y) => Y.active).map((Y) => (0, G.jsx)("option", { value: Y.name }, Y.id)) }), !d.customerId && d.customerName.trim() && (0, G.jsx)("span", { className: "new-pill", children: s("intake.newPill") })] }) }), Ee("customer"), ce("customer")] }), (0, G.jsxs)($, { label: s("fields.shippingLine"), required: !X, error: h.lineId, children: [(0, G.jsx)("div", { className: Z(_("line"), Ae("line")), children: (0, G.jsx)(xe, { id: "rv-line", value: d.lineId, onChange: (Y) => C("lineId", Y), options: [{ value: "", label: e.line || s("common.select") }, ...a.master.shippingLine.map((Y) => ({ value: Y.id, label: Y.name }))] }) }), Ee("line"), ce("line")] }), (0, G.jsxs)($, { label: "Forwarder", children: [(0, G.jsx)("div", { className: Z(_("forwarder"), Ae("forwarder")), children: (0, G.jsx)(xe, { id: "rv-fw", value: d.forwarderId, onChange: (Y) => C("forwarderId", Y), options: [{ value: "", label: "\u2014" }, ...a.master.forwarder.map((Y) => ({ value: Y.id, label: Y.name }))] }) }), Ee("forwarder"), ce("forwarder")] }), (0, G.jsxs)($, { label: "Booking No.", required: !X, error: h.bookingNo, children: [(0, G.jsx)("div", { className: Z(_("bookingNo"), Ae("bookingNo")), children: (0, G.jsx)("input", { id: "rv-bk", className: "mono", value: d.bookingNo, onChange: (Y) => C("bookingNo", Y.target.value) }) }), Ee("bookingNo"), ce("bookingNo")] }), (0, G.jsxs)($, { label: "HBL / B/L", children: [(0, G.jsx)("div", { className: Z(_("bl"), Ae("bl")), children: (0, G.jsx)("input", { id: "rv-bl", className: "mono", value: d.bl, onChange: (Y) => C("bl", Y.target.value) }) }), Ee("bl"), ce("bl")] }), (0, G.jsxs)($, { label: s("intake.f.vessel"), children: [(0, G.jsx)("div", { className: Z(_("vessel"), Ae("vessel")), children: (0, G.jsx)("input", { id: "rv-vsl", value: d.vessel, onChange: (Y) => C("vessel", Y.target.value.toUpperCase()) }) }), Ee("vessel"), ce("vessel")] }), (0, G.jsx)($, { label: s("fields.voyage"), children: (0, G.jsx)("input", { id: "rv-voy", className: Z(_("vessel"), Ae("vessel")), value: d.voyage, onChange: (Y) => C("voyage", Y.target.value) }) }), (0, G.jsxs)($, { label: s("intake.f.mother"), span: 2, children: [(0, G.jsx)("div", { className: Z(_("mother"), Ae("mother")), children: (0, G.jsx)("input", { id: "rv-mv", value: d.mother, onChange: (Y) => C("mother", Y.target.value.toUpperCase()), placeholder: s("intake.noMother") }) }), Ee("mother"), ce("mother")] }), (0, G.jsxs)($, { label: "ETD", required: !X, error: h.etd, children: [(0, G.jsx)("div", { className: Z(_("etd"), Ae("etd")), children: (0, G.jsx)(ht, { id: "rv-etd", value: d.etd, onChange: (Y) => C("etd", Y.target.value) }) }), Ee("etd"), ce("etd")] }), (0, G.jsxs)($, { label: "ETA", required: !X, error: h.eta, hint: le != null ? s("intake.transit", { n: le }) : void 0, children: [(0, G.jsx)("div", { className: Z(_("eta"), Ae("eta")), children: (0, G.jsx)(ht, { id: "rv-eta", value: d.eta, onChange: (Y) => C("eta", Y.target.value) }) }), Ee("eta"), ce("eta")] }), (0, G.jsxs)($, { label: s("intake.loadDate"), required: X, error: h.loadDate, hint: s("intake.loadHint"), children: [(0, G.jsx)("div", { className: Z(_("loadDate"), Ae("loadDate")), children: (0, G.jsx)(ht, { id: "rv-load", value: d.loadDate, onChange: (Y) => C("loadDate", Y.target.value) }) }), Ee("loadDate"), ce("loadDate")] }), (0, G.jsxs)($, { label: s("intake.dest"), required: !X, error: h.podId, children: [(0, G.jsx)("div", { className: Z(_("dest"), Ae("dest")), children: (0, G.jsx)(xe, { id: "rv-pod", value: d.podId, onChange: (Y) => C("podId", Y), options: [{ value: "", label: s("common.select") }, ...a.master.port.filter((Y) => !Y.code.startsWith("TH")).map((Y) => ({ value: Y.id, label: `${Y.code}, ${Y.name}` }))] }) }), Ee("dest"), ce("dest")] }), (0, G.jsxs)("div", { className: "qty-rows", style: { gridColumn: "1 / -1" }, children: [U.map((Y, be) => (0, G.jsxs)("div", { className: "form-grid g2 qty-row", children: [(0, G.jsx)($, { label: s("intake.size"), required: true, children: (0, G.jsx)("div", { className: Z(_("qty"), Ae("qty")), children: (0, G.jsx)(xe, { id: "rv-size" + be, value: Y.typeId, onChange: (me) => R(U.map((we, Ft) => Ft === be ? { ...we, typeId: me } : we)), options: a.master.containerType.filter((me) => me.active).map((me) => ({ value: me.id, label: me.name })) }) }) }), (0, G.jsx)($, { label: s("intake.count"), required: true, error: be === 0 ? h.qty : null, children: (0, G.jsxs)("div", { className: Z("cnt-box", _("qty"), Ae("qty")), children: [(0, G.jsx)("input", { id: "rv-n" + be, type: "number", min: 1, max: 99, value: Y.n || "", onChange: (me) => R(U.map((we, Ft) => Ft === be ? { ...we, n: Math.max(0, Math.min(99, parseInt(me.target.value) || 0)) } : we)) }), U.length > 1 && (0, G.jsx)("button", { type: "button", className: "icon-btn", title: s("common.remove"), onClick: () => R(U.filter((me, we) => we !== be)), children: (0, G.jsx)(V, { name: "x", size: 14 }) })] }) })] }, be)), Ee("qty"), ce("qty"), (0, G.jsx)(ie, { size: "sm", kind: "ghost", icon: "plus", id: "rv-addsize", onClick: () => R([...U, { typeId: "40HC", n: 1 }]), children: s("intake.addSize") })] }), (0, G.jsx)($, { label: s("fields.remark"), span: 2, children: (0, G.jsx)("input", { id: "rv-rmk", value: d.remark, onChange: (Y) => C("remark", Y.target.value) }) })] }) }), (0, G.jsx)(Qe, { title: s("intake.credit"), children: (0, G.jsx)($, { label: s("fields.paymentTerms"), children: (0, G.jsx)(xe, { id: "rv-term", value: d.termId, onChange: (Y) => C("termId", Y), options: T }) }) })] }), !K && (0, G.jsxs)("div", { className: "rv-actions", children: [(0, G.jsx)("span", { className: "sp" }), (0, G.jsx)("span", { className: "fine", children: s("intake.left", { n: oe.length }) }), (0, G.jsx)(ie, { kind: "primary", icon: "check", id: "rv-ok", onClick: q, children: s("intake.confirm") })] })] }), (0, G.jsxs)("aside", { className: "rv-src", children: [(0, G.jsxs)("div", { className: "rv-src-h", children: [(0, G.jsx)("b", { children: s("intake.original") }), (0, G.jsxs)("a", { className: "btn btn-sm", href: e.sourceUrl || Bc(e.src), target: "_blank", rel: "noreferrer", children: [(0, G.jsx)(V, { name: "external", size: 14 }), s("intake.openDrive")] })] }), (e.pages || []).map((Y) => y[Y] === false ? null : (0, G.jsx)("a", { href: "intake/" + Y + ".jpg", target: "_blank", rel: "noreferrer", className: "rv-page", children: (0, G.jsx)("img", { src: "intake/" + Y + ".jpg", alt: e.source, loading: "lazy", onError: () => f((be) => ({ ...be, [Y]: false })) }) }, Y)), (!((He = e.pages) != null && He.length) || e.pages.every((Y) => y[Y] === false)) && (0, G.jsx)("p", { className: "muted rv-noimg", children: s("intake.noImage") })] })] }), (0, G.jsx)(Ua, { open: !!A, title: s("intake.redTitle"), message: s("intake.redMsg", { f: (A || []).join(", ") }), okLabel: s("intake.confirm"), onCancel: () => S(null), onOk: fe })] });
    }
    function BS(e) {
      let t = e.replace(/\s/g, "").toUpperCase();
      if (!/^[A-Z]{4}\d{7}$/.test(t)) return false;
      let a = {}, n = 10;
      for (let i of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") n % 11 === 0 && n++, a[i] = n++;
      let o = 0;
      for (let i = 0; i < 10; i++) o += (i < 4 ? a[t[i]] : Number(t[i])) * 2 ** i;
      return o % 11 % 10 === Number(t[10]);
    }
    function r0(e, t) {
      var o;
      let a = e.bookings.filter((i) => i.pis.includes(t.pi)), n = a.find((i) => i.bookingNo === t.bookingNo) || a[0];
      return n ? BS(t.containerNo) ? n.bookingNo !== t.bookingNo ? { r: t, booking: n, state: "bkDiff" } : n.containers.some((i) => i.no === t.containerNo) && ((o = n.loadLog) != null && o.some((i) => i.containerNo === t.containerNo)) ? { r: t, booking: n, state: "exists" } : t.qtyLoaded < t.qtyOrder ? { r: t, booking: n, state: "short" } : n.containers.some((i) => !i.no || i.no === t.containerNo) ? { r: t, booking: n, state: "ok" } : { r: t, booking: n, state: "full" } : { r: t, booking: n, state: "badNo" } : { r: t, state: "noPI" };
    }
    var Pf = (e, t) => /40/.test(e) ? t && t.startsWith("40") ? t : "40HC" : "20GP";
