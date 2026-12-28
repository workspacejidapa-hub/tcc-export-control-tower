    function Pc(e, t) {
      let a = 0;
      for (let n of t) {
        if (e.orders.some((s) => s.pi === n.pi)) continue;
        let o = e.master.customer.find((s) => xc(s.name) === xc(n.customer) || s.remitterAliases.some((l) => xc(l) === xc(n.customer)));
        if (!o) {
          let s = "CX" + String(e.master.customer.length + 1).padStart(3, "0");
          o = { id: s, code: s, name: n.customer.replace(/[.,\s]+$/, "").toUpperCase(), countryId: "", remitterAliases: [n.customer.toUpperCase()], active: true }, e.master.customer.push(o);
        }
        let i = { pi: n.pi, po: "", customerId: o.id, salespersonId: "", salesDate: n.notified, amountUSD: 0, amountPending: true, salesRate: 0, salesRateDate: "", paymentTermId: "", incotermId: "", status: "confirmed", record: "active" };
        e.orders.push(i), a++;
      }
      return a;
    }
    var kv = "\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27", gs = (e) => e ? `${e.slice(8, 10)}/${e.slice(5, 7)}/${e.slice(0, 4)}` : "", Nv = (e) => [e.pi, e.customer, e.ready ? gs(e.ready) : kv, gs(e.notified), gs(e.last || e.notified), e.files.join(", "), gs(e.firstSeen)], Sv = (e) => ({ pi: e[0], customer: e[1] || "", ready: ps(e[2] || "") || void 0, notified: ps(e[3] || "") || "", last: ps(e[4] || "") || void 0, files: (e[5] || "").split(/,\s*/).filter(Boolean), firstSeen: ps(e[6] || "") || "" }), hs = (e, t) => [e.ready ? gs(e.ready) : kv, gs(e.notified), e.customer, String(Math.max(0, Ce(t, e.notified)))];
    function Av(e) {
      let t = new Set((e.ready || []).filter((o) => o.files.length && o.files.every((i) => i === nf)).map((o) => o.pi));
      e.ready = (e.ready || []).filter((o) => !t.has(o.pi)).map((o) => ({ ...o, containers: void 0, last: o.last || o.notified })), e.readyUploads = (e.readyUploads || []).filter((o) => o.file !== nf);
      let a = new Set(e.bookings.flatMap((o) => o.pis));
      e.orders = e.orders.filter((o) => !(t.has(o.pi) && o.amountPending && !o.amountUSD && !o.salespersonId && !a.has(o.pi)));
      for (let o of e.bookings) o.factory && o.pis.some((i) => t.has(i)) && delete o.factory;
      let n = /* @__PURE__ */ new Set([...e.orders.map((o) => o.customerId), ...e.bookings.map((o) => o.customerId)]);
      e.master.customer = e.master.customer.filter((o) => n.has(o.id) || o.countryId !== "" || !/^CX\d{3}$/.test(o.id));
    }
    var KN = "0123456789A?BCDEFGHIJK?LMNOPQRSTU?VWXYZ";
    function jN(e) {
      let t = 0;
      for (let a = 0; a < 10; a++) t += KN.indexOf(e[a]) * Math.pow(2, a);
      return String(t % 11 % 10);
    }
    var QN = (e, t) => {
      let a = e + String(t).padStart(6, "0");
      return a + jN(a);
    }, XN = [{ ref: "3741", stage: "sailed", load: "2026-12-10", method: "manual", atd: "2026-12-12", owner: "YMLU" }, { ref: "3756", eta: "2026-12-25", stage: "loaded", load: "2026-12-12", method: "manual", real: [{ no: "TEMU0993844", seal: "YMAW757081", qty: 1750 }, { no: "BEAU2608450", seal: "YMAW757110", qty: 1750 }] }, { ref: "3742", stage: "loaded", load: "2026-12-15", method: "none", owner: "HMMU" }, { ref: "3798", stage: "loaded", load: "2026-12-16", method: "auto", owner: "HMMU" }, { ref: "3771", stage: "loaded", load: "2026-12-17", method: "none", owner: "MSCU" }, { ref: "3699", stage: "noCont" }, { ref: "3686", stage: "noCont" }, { ref: "3685", stage: "noCont" }, { ref: "3687", stage: "noCont" }];
    function rf(e) {
      let t = e.bookings.filter((o) => o.record !== "closed" && o.pis.every((i) => i.startsWith("PI-"))), a = new Set(t.flatMap((o) => o.pis));
      e.bookings = e.bookings.filter((o) => !t.includes(o)), e.orders = e.orders.filter((o) => !(a.has(o.pi) || o.pi.startsWith("PI-") && o.record === "active" && !e.bookings.some((i) => i.pis.includes(o.pi)))), e.receipts = e.receipts.filter((o) => !(o.allocations || []).some((i) => a.has(i.pi)));
      let n = 410230;
      for (let o of XN) {
        let i = (e.intake || []).find((g) => g.ref.toUpperCase() === o.ref && g.status !== "done");
        if (!i || e.bookings.some((g) => g.intakeKey === oa(i.pi, i.ref))) continue;
        let s = Oc(e.master.port, i.dest) || "USOAK", l = e.master.port.find((g) => g.id === s), c = Hc(e, i.customer);
        if (!c) {
          let g = Qa(i.customer).toUpperCase();
          c = "CX" + String(e.master.customer.length + 1).padStart(3, "0"), e.master.customer.push({ id: c, code: c, name: g, countryId: l.countryId, remitterAliases: [g], active: true });
        }
        e.orders.some((g) => g.pi === i.pi) || e.orders.push({ pi: i.pi, po: "", customerId: c, salespersonId: "", salesDate: "2026-12-01", amountUSD: 0, amountPending: true, salesRate: 0, salesRateDate: "", paymentTermId: "", incotermId: "", status: "booked", record: "active", ref: i.ref });
        let r = jt(i.etd), d = o.eta || jt(i.eta), { vessel: p, voyage: m } = Mc(i.vessel), h = Ic(i.qty).flatMap((g) => Array.from({ length: g.n }, () => g.typeId)).map((g, v) => {
          var k;
          let A = (k = o.real) == null ? void 0 : k[v], S = o.stage === "noCont" ? "" : A ? A.no : QN(o.owner || "TCKU", n += 37), C = o.stage === "sailed";
          return { id: "CN-" + i.ref + "-" + (v + 1), no: S, typeId: g, seal: S ? A ? A.seal : "TC" + String(n).slice(-6) : "", apiTracked: o.method === "auto" && !!S, status: C ? "inTransit" : S ? "gateIn" : "booked", lastEvent: C ? "Vessel departed POL" : S ? "Loaded at factory \xB7 gate-in POL" : "Booking confirmed", lastEventDate: C ? o.atd : o.load || "2026-12-17" };
        }), b = o.stage === "noCont" ? [] : h.map((g, v) => {
          var A, S, C, k;
          return { date: o.load, pi: i.pi, bookingNo: i.bookingNo, containerNo: g.no, size: g.typeId.startsWith("20") ? "20''" : "40''", seal: g.seal, qtyOrder: ((S = (A = o.real) == null ? void 0 : A[v]) == null ? void 0 : S.qty) || 1500, qtyLoaded: ((k = (C = o.real) == null ? void 0 : C[v]) == null ? void 0 : k.qty) || 1500, outTime: "16.30", agent: i.line, customer: Qa(i.customer), country: l.name };
        }), y = (e.ready || []).find((g) => g.pi === i.pi), f = { bookingNo: i.bookingNo.toUpperCase(), pis: [i.pi], customerId: c, shippingLineId: Uc(e, i.line), forwarderId: Lc(e, i.forwarder) || void 0, arrangedBy: i.forwarder ? "forwarder" : "company", vessel: p || "TBA", voyage: m || "TBA", polId: "THLCH", podId: s, createdDate: "2026-12-08", etd: r, eta: d, originalEta: d, atd: o.atd, trackingMethod: o.method || "none", containers: h, record: "active", intakeKey: oa(i.pi, i.ref), hbl: i.bl || void 0, motherVessel: i.mother ? i.mother.toUpperCase() : void 0, finalDest: i.dest, loadDate: o.load, loadLog: b, loadPlanLog: o.load ? [{ at: "2026-12-08 10:00", to: o.load, src: "sheet", rev: i.rev || "rev0" }] : void 0, factory: y ? { ready: y.ready, notified: y.notified, customer: y.customer, last: y.last } : void 0 };
        e.bookings.push(f), y && (e.ready = (e.ready || []).filter((g) => g !== y)), Object.assign(i, { status: "done", doneAt: "2026-12-08 10:00", doneBy: "U09", bookingRef: f.bookingNo });
      }
    }
    var ZN = ["MSC MAPUTO", "ONE CRANE", "MSC OSCAR", "BREMEN BELLE", "ONE MILLAU", "SSF TANIA", "EVER GIVEN", "CMA CGM RHONE", "HMM OSLO", "COSCO PRIDE", "YM WELLNESS", "MAERSK KOLKATA", "OOCL TOKYO", "WAN HAI 316", "KMTC SEOUL", "HAPAG BERLIN", "ZIM SAMMY", "EVER LUCID"], Tv = ["\u0E2A\u0E32\u0E22\u0E40\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E15\u0E32\u0E23\u0E32\u0E07\u0E40\u0E23\u0E37\u0E2D", "\u0E17\u0E48\u0E32\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E2D\u0E2D\u0E31\u0E14", "\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E27\u0E30\u0E17\u0E48\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E21", "\u0E2A\u0E20\u0E32\u0E1E\u0E2D\u0E32\u0E01\u0E32\u0E28", "\u0E42\u0E2B\u0E25\u0E14\u0E15\u0E39\u0E49\u0E44\u0E21\u0E48\u0E17\u0E31\u0E19", "\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23\u0E44\u0E21\u0E48\u0E1E\u0E23\u0E49\u0E2D\u0E21"], JN = { "R-ASIA": [6, 12], "R-EUR": [30, 38], "R-NAM": [28, 40], "R-MEA": [18, 24], "R-OCE": [14, 20] };
    function Dv(e) {
      var h, b;
      let t = 20261222, a = () => (t = (t * 1103515245 + 12345) % 2147483648, t / 2147483648), n = (y, f) => y + Math.floor(a() * (f - y + 1)), o = (y) => y[Math.floor(a() * y.length)], i = ne(), s = e.master.customer.filter((y) => y.active && e.master.port.some((f) => f.countryId === y.countryId && !f.id.startsWith("TH"))), l = e.master.shippingLine.filter((y) => y.active), c = e.master.forwarder.filter((y) => y.active), r = e.master.paymentTerm.filter((y) => y.active), d = e.users.filter((y) => y.role === "sales"), p = ["20GP", "40GP", "40HC"], m = [], u = [];
      for (let y = 0; y < 100; y++) {
        let f = s[y % s.length], g = ((h = e.master.country.find((R) => R.id === f.countryId)) == null ? void 0 : h.regionId) || "R-ASIA", v = e.master.port.filter((R) => R.countryId === f.countryId && !R.id.startsWith("TH")), [A, S] = JN[g] || [10, 20], C = $e(i, n(-60, 25)), k = $e(C, n(A, S)), E = "5199" + String(1e4 + y).slice(1), H = String(7e3 + y), x = a() < 0.6 ? 1 : n(2, 4), U = { bookingNo: "DEMO" + String(1e5 + y * 37), pis: [E], customerId: f.id, shippingLineId: o(l).id, forwarderId: o(c).id, arrangedBy: "company", vessel: o(ZN), voyage: n(100, 999) + o(["E", "W", "N", "S"]), polId: "THLCH", podId: (v.length ? o(v) : e.master.port[0]).id, createdDate: $e(C, -20), etd: C, eta: k, originalEta: k, trackingMethod: a() < 0.12 ? "auto" : "manual", record: "active", hbl: "DM" + n(1e6, 9999999), loadDate: $e(C, -n(3, 7)), containers: Array.from({ length: x }, (R, K) => ({ id: "DMC-" + y + "-" + K, no: "DEMU" + n(1e6, 9999999), typeId: o(p), seal: "S" + n(1e4, 99999), apiTracked: false, status: "", lastEvent: "", lastEventDate: "" })) };
        U.loadDate > i && U.containers.forEach((R) => {
          R.no = "";
        });
        let B = (R) => R <= i;
        if (U.trackingMethod !== "none" && B(C)) {
          if (a() < 0.55) {
            let ue = a() < 0.7 ? 0 : a() < 0.67 ? n(1, 3) : n(4, 9), z = $e(C, ue);
            B(z) && (U.atd = z, U.etaDep = k, ue && a() < 0.5 && (U.atdNote = o(Tv)));
          }
          let R = U.atd || C, K = $e(R, n(2, 6));
          B(K) && a() < 0.7 && (U.blDone = true, U.blDoneAt = K);
          let le = U.atd ? $e(U.atd, Math.max(0, Math.round((+new Date(k) - +new Date(C)) / 864e5))) : k;
          if (U.blDone && a() < 0.4) {
            let ue = $e(le, a() < 0.7 ? 0 : n(1, 6));
            B(ue) && (U.ata = ue, ue > k && a() < 0.5 && (U.ataNote = o(Tv)));
          }
        }
        m.push(U), u.push({ pi: E, po: "PO-" + n(1e4, 99999), customerId: f.id, salespersonId: (d.length ? o(d) : e.users[0]).id, salesDate: $e(C, -30), amountUSD: x * n(18e3, 32e3), salesRate: 35, salesRateDate: $e(C, -30), paymentTermId: o(r).id, incotermId: ((b = e.master.incoterm[0]) == null ? void 0 : b.id) || "FOB", status: "confirmed", record: "active", ref: H });
      }
      e.bookings = [...e.bookings.filter((y) => y.kind === "trading"), ...m], e.orders = u, e.receipts = [];
    }
    var Ml = ["etd", "atd", "afterAtd", "beforeEta", "portArrival", "creditDue", "paymentReceived"], bs = 5e-3, Te = (e, t) => e.master.customer.find((a) => a.id === t), Eo = (e, t) => {
      let a = Te(e, t);
      return a ? e.master.country.find((n) => n.id === a.countryId) : void 0;
    }, kt = (e, t) => {
      let a = Eo(e, t);
      return a ? e.master.region.find((n) => n.id === a.regionId) : void 0;
    }, Bo = (e, t) => e.master.port.find((a) => a.id === t), wo = (e, t) => e.master.bankAccount.find((a) => a.id === t), sn = (e, t) => e.users.find((a) => a.id === t), qc = (e, t) => e.master.paymentTerm.find((a) => a.id === t), df = (e, t) => e.master.shippingLine.find((a) => a.id === t), on = (e, t) => e.bookings.filter((a) => a.pis.includes(t)), _c = (e, t) => t.pis.map((a) => e.orders.find((n) => n.pi === a)).filter(Boolean);
    function st(e) {
      let t = e.splits || [], a = new Set(t.map((o) => o.id));
      return [{ id: "main", idx: 1, main: true, vessel: e.vessel, voyage: e.voyage, etd: e.etd, atd: e.atd, eta: e.eta, originalEta: e.originalEta, ata: e.ata, etaDep: e.etaDep, atdNote: e.atdNote, ataNote: e.ataNote, blDone: e.blDone, blDoneAt: e.blDoneAt, containers: e.containers.filter((o) => !o.legId || !a.has(o.legId)) }, ...t.map((o, i) => ({ ...o, idx: i + 2, main: false, containers: e.containers.filter((s) => s.legId === o.id) }))];
    }
    var Gc = (e) => {
      let t = st(e);
      return t.find((a) => a.id === (e.creditLegId || "main")) || t[0];
    };
    function WN(e, t) {
      let a = qc(e, t.paymentTermId);
      if (!a) return null;
      let n = on(e, t.pi)[0];
      if (a.basis === "advance") return n ? $e(n.etd, -a.creditDays) : $e(t.salesDate, 14);
      if (!n) return null;
      let o = Gc(n);
      return a.basis === "ata" || a.basis === "eta" ? $e(Oa(o), a.creditDays) : a.basis === "atd" ? $e(o.atd || o.etd, a.creditDays) : $e(o.etd, a.creditDays);
    }
    function Fc(e, t) {
      let a = qc(e, t.paymentTermId), n = on(e, t.pi)[0];
      if (!a || !n || a.basis === "advance" || a.basis === "etd") return false;
      let o = Gc(n);
      return a.basis === "atd" ? !o.atd : !o.ata;
    }
    function Ia(e, t, a = ne()) {
      let n = e.orders.find((y) => y.pi === t);
      if (!n) return null;
      let o = [];
      for (let y of e.receipts) for (let f of y.allocations) f.pi === t && o.push({ receipt: y, usd: f.usd });
      o.sort((y, f) => y.receipt.date.localeCompare(f.receipt.date));
      let i = o.reduce((y, f) => y + f.usd, 0), s = Math.max(0, Math.round((n.amountUSD - i) * 100) / 100), l = 0, c = 0, r = 0, d = 0, p = 0, m = false;
      for (let y of o) {
        let f = wo(e, y.receipt.bankAccountId);
        if ((f == null ? void 0 : f.type) !== "THB") {
          m = true;
          continue;
        }
        y.receipt.bankRate && (l += y.usd, c += y.usd * y.receipt.bankRate);
        let g = ys(y.receipt, y.usd);
        g != null && (r += y.usd, d += g, p += g - y.usd * n.salesRate);
      }
      let u = l > 0 ? c / l : null, h = WN(e, n), b = s <= bs ? "paid" : i > bs ? "partial" : "unpaid";
      return b !== "paid" && h && h < a && n.status !== "draft" && (b = "overdue"), { order: n, received: i, outstanding: s, status: b, due: h, bankRate: u, rateDiff: u != null ? u - n.salesRate : null, fxTHB: p, receivedTHB: d, hasFCD: m, hasTHB: r > 0 || l > 0, lines: o };
    }
    function Il(e, t, a = ne()) {
      if (t.status === "cancelled") return "cancelled";
      if (t.record === "closed") return "closed";
      let n = on(e, t.pi)[0];
      if (!n) return "awaitingBooking";
      let o = st(n);
      return o.every((i) => i.ata) ? "arrived" : o.some((i) => i.atd) ? "shipped" : "booked";
    }
    function uf(e, t = /* @__PURE__ */ new Date()) {
      var o;
      if (e.api.connected) return { active: false, hours: 0 };
      let a = new Date(e.api.lastSync.replace(" ", "T")), n = Math.max(0, (t.getTime() - a.getTime()) / 36e5);
      return { active: n >= ((o = e.api.unlockAfterHours) != null ? o : 2), hours: n };
    }
    var ys = (e, t) => e.receivedTHB != null && e.amountUSD ? e.receivedTHB * t / e.amountUSD : null;
    function Yc(e) {
      return e.allocations.reduce((t, a) => t + a.usd, 0);
    }
    function vs(e) {
      let t = Yc(e);
      return t <= bs ? e.quickNote ? "pendingPI" : "unallocated" : t < e.amountUSD - bs ? "partiallyAllocated" : "allocated";
    }
    function Ol(e, t = ne()) {
      let a = {};
      return e.etd || (a.etd = "validation.required"), e.eta ? e.etd && e.eta < e.etd && (a.eta = "validation.etaAfterEtd") : a.eta = "validation.required", e.atd && e.atd > t && (a.atd = "validation.notFuture"), e.ata && (e.atd ? e.ata < e.atd ? a.ata = "validation.ataAfterAtd" : e.ata > t && (a.ata = "validation.notFuture") : a.ata = "validation.ataNeedsAtd"), a;
    }
    var $N = 7, eS = (e, t = ne()) => !e.atd && !!e.etd && (!!e.blDone || Ce(t, e.etd) > $N), zt = (e, t = ne()) => e.atd || (eS(e, t) ? e.etd : void 0), tS = (e) => Math.max(0, Ce(e.etaDep || e.eta, e.etd));
    function Oa(e) {
      return e.ata ? e.ata : e.atd ? e.etaDep && e.eta !== e.etaDep ? e.eta : $e(e.atd, tS(e)) : e.eta;
    }
    function mf(e, t = ne()) {
      return e.ata ? "arrived" : zt(e, t) ? Oa(e) <= t ? "arrived" : "inTransit" : "awaiting";
    }
    function ln(e, t = ne()) {
      let a = st(e).map((n) => mf(n, t));
      return a.every((n) => n === "arrived") ? "arrived" : a.includes("delayed") ? "delayed" : a.some((n) => n === "inTransit" || n === "arrived") ? "inTransit" : "awaiting";
    }
    var Ro = (e) => e.etaDep || e.originalEta;
    function fi(e, t, a = e.alertSettings, n = ne()) {
      var d;
      let o = ((d = kt(e, t.customerId)) == null ? void 0 : d.id) || "R-ASIA", i = a[o];
      if (!i) return [];
      let s = [], l = (p, m, u = {}) => {
        let h = i[p];
        if (!(h != null && h.enabled) || !m) return;
        let b = $e(m, h.offset);
        s.push({ type: p, base: m, offset: h.offset, date: b, state: b < n ? "past" : b === n ? "today" : "upcoming", ...u });
      }, c = st(t), r = c.length > 1;
      for (let p of c) {
        let m = r ? { leg: p.idx } : {};
        l("etd", p.etd, m), l("atd", p.etd, { ...m, confirmed: !!p.atd }), l("afterAtd", p.atd, m), l("beforeEta", p.eta, { ...m, estimated: !p.ata }), l("portArrival", p.ata || p.eta, { ...m, estimated: !p.ata, confirmed: !!p.ata });
      }
      for (let p of t.pis) {
        let m = Ia(e, p, n);
        if (m) {
          m.due && m.status !== "paid" && l("creditDue", m.due, { ref: p, amount: m.outstanding });
          for (let u of m.lines) l("paymentReceived", u.receipt.date, { ref: p + " / " + u.receipt.id, amount: u.usd });
        }
      }
      return s.sort((p, m) => p.date.localeCompare(m.date));
    }
    function ks(e, t, a = ne()) {
      return t.record === "closed" ? null : fi(e, t, e.alertSettings, a).find((n) => n.date >= a && n.type !== "paymentReceived" && !(n.type === "atd" && n.confirmed) && !(n.type === "portArrival" && n.confirmed)) || null;
    }
    function Cv(e, t) {
      var n;
      let a = [];
      for (let o of e.receipts.filter((i) => i.date === t)) {
        let i = wo(e, o.bankAccountId), s = i.type === "THB";
        for (let c of o.allocations) {
          let r = e.orders.find((p) => p.pi === c.pi), d = Ia(e, c.pi);
          a.push({ receipt: o, pi: c.pi, customer: ((n = Te(e, r.customerId)) == null ? void 0 : n.name) || "", usd: c.usd, salesRate: r.salesRate, salesRateDate: r.salesRateDate, bankRate: s ? o.bankRate : void 0, bankRateDate: s ? o.bankRateDate : void 0, thb: s ? ys(o, c.usd) : null, status: d.status, accType: i.type, bank: i.bank, accountNo: i.accountNo });
        }
        if (!o.allocations.length && !o.amountUSD && o.receivedTHB) {
          a.push({ receipt: o, customer: o.remitter, usd: 0, bankRate: o.bankRate, bankRateDate: o.bankRateDate, thb: o.receivedTHB, status: "pendingPI", accType: i.type, bank: i.bank, accountNo: i.accountNo });
          continue;
        }
        let l = o.amountUSD - Yc(o);
        l > bs && a.push({ receipt: o, customer: o.remitter, usd: l, bankRate: s ? o.bankRate : void 0, bankRateDate: s ? o.bankRateDate : void 0, thb: s ? ys(o, l) : null, status: vs(o) === "pendingPI" ? "pendingPI" : "unallocated", accType: i.type, bank: i.bank, accountNo: i.accountNo });
      }
      return a;
    }
    function Ul(e, t) {
      return e.receipts.filter((a) => a.date === t).map((a) => {
        var n;
        return [a.id, a.amountUSD, a.bankAccountId, a.bankRate || "", (n = a.receivedTHB) != null ? n : "", a.allocations.map((o) => o.pi + ":" + o.usd).join("|")].join(",");
      }).sort().join(";");
    }
    function ff(e, t) {
      let a = e.reports.find((n) => n.date === t);
      return !a || !a.sentAt ? "notSent" : a.signature === Ul(e, t) ? "sent" : "revised";
    }
    var zc = (e) => e.containers.length;
    function Mo(e) {
      var a;
      return e.kind === "trading" ? e.loadDate || e.etd : !e.containers.length || !e.containers.every((n) => n.no) ? e.atd && !((a = e.loadLog) != null && a.length) ? e.atd : void 0 : (e.loadLog || []).map((n) => n.date).filter(Boolean).sort().pop() || e.loadDate || e.atd || void 0;
    }
    var cf = (e) => e.kind === "trading";
    function Ns(e, t = ne()) {
      let a = Ka(t), n = Jm(a), o = Co(t), i = fs(o), s = Bl(o), l = Bl(i), c = e.bookings.filter((_) => _.atd), r = (_) => e.bookings.filter(_).reduce((X, ke) => X + zc(ke), 0), d = (_) => Mo(_), p = (_) => (e.pickups || []).filter((X) => X.loadDate && _(Ka(X.loadDate))).reduce((X, ke) => X + (ke.qty || 0), 0), m = (_) => r((X) => !!d(X) && Ka(d(X)) === _) + p((X) => X === _), u = (_) => r((X) => !d(X) && X.record === "active" && Ka(X.loadDate || X.etd) === _), h = [], b = a, y = [];
      for (let _ = 0; _ < 7; _++) y.unshift(b), b = Jm(b);
      let f = (() => {
        let [_, X] = a.split("-").map(Number);
        return X === 12 ? `${_ + 1}-01` : `${_}-${String(X + 1).padStart(2, "0")}`;
      })();
      y.push(f);
      for (let _ of y) h.push({ month: _, actual: m(_), planned: u(_) });
      let g = (_) => !!d(_) && s.includes(Ka(d(_))), v = p((_) => s.includes(_)), A = r(g) + v, S = r((_) => g(_) && cf(_)), C = r((_) => !d(_) && _.record === "active" && s.includes(Ka(_.loadDate || _.etd)) && (_.loadDate || _.etd) >= t), k = r((_) => !d(_) && _.record === "active" && (_.loadDate || _.etd) < t), E = A + C + k, H = (e.settings.targets[o] || 0) * 3, x = r((_) => !!d(_) && l.includes(Ka(d(_)))) + p((_) => l.includes(_)), U = e.bookings.filter((_) => _.record === "active"), B = (_) => U.filter((X) => ln(X, t) === _), R = U.filter((_) => _.atd && !_.ata && Ce(_.eta, t) >= 0 && Ce(_.eta, t) <= 7), K = e.orders.filter((_) => _.status !== "draft" && _.status !== "cancelled").map((_) => Ia(e, _.pi, t)), le = K.filter((_) => s.includes(Ka(_.order.salesDate)) || _.order.record === "active"), ue = le.reduce((_, X) => _ + X.order.amountUSD, 0), z = le.reduce((_, X) => _ + X.received, 0), oe = K.reduce((_, X) => _ + X.outstanding, 0), L = K.filter((_) => _.status === "overdue").reduce((_, X) => _ + X.outstanding, 0), pe = (_) => K.filter((X) => X.outstanding > bs && X.due && X.due >= t && Ce(X.due, t) <= _).reduce((X, ke) => X + ke.outstanding, 0), P = 0, ce = 0, Ae = 0, T = 0, W = 0;
      for (let _ of e.receipts) {
        if (!s.includes(Ka(_.date))) continue;
        let X = wo(e, _.bankAccountId);
        if (!((X == null ? void 0 : X.type) !== "THB" || _.receivedTHB == null)) for (let ke of _.allocations) {
          let Ne = e.orders.find((Y) => Y.pi === ke.pi), He = ys(_, ke.usd);
          !Ne || He == null || (P += ke.usd, ce += ke.usd * Ne.salesRate, W += He - ke.usd * Ne.salesRate, _.bankRate && (Ae += ke.usd, T += ke.usd * _.bankRate));
        }
      }
      let q = P ? ce / P : 0, fe = Ae ? T / Ae : 0, Ie = $e(t, -91), Ee = e.master.region.map((_) => {
        let X = (me) => {
          var we;
          return ((we = kt(e, me)) == null ? void 0 : we.id) === _.id;
        }, ke = e.bookings.filter((me) => X(me.customerId)), Ne = ke.filter((me) => me.atd && s.includes(Ka(me.atd))).reduce((me, we) => me + zc(we), 0), He = ke.filter((me) => me.atd && l.includes(Ka(me.atd)) && me.atd <= Ie).reduce((me, we) => me + zc(we), 0), Y = le.filter((me) => X(me.order.customerId)), be = K.filter((me) => X(me.order.customerId));
        return { region: _, containers: Ne, prev: He, growth: He ? (Ne - He) / He : null, sales: Y.reduce((me, we) => me + we.order.amountUSD, 0), outstanding: be.reduce((me, we) => me + we.outstanding, 0), overdue: be.filter((me) => me.status === "overdue").reduce((me, we) => me + we.outstanding, 0), delayed: ke.filter((me) => me.record === "active" && An(me, t).some(Io)).reduce((me, we) => me + zc(we), 0) };
      });
      return { curM: a, prevM: n, q: o, pq: i, monthVol: m(a), prevMonthVol: m(n), trend: h, qActual: A, qActualTrading: S, qActualPickup: v, qPlanned: C, qDelayedUnsailed: k, forecast: E, target: H, pqActual: x, awaiting: B("awaiting"), inTransit: U.filter((_) => _.atd && !_.ata), arriving7: R, delayed: U.filter((_) => _.kind !== "trading" && An(_, t).length > 0), totalSales: ue, received: z, outstanding: oe, overdue: L, exp7: pe(7), exp30: pe(30), fins: K, salesRate: q, bankRate: fe, rateDiff: fe - q, fxTHB: W, fxUSD: P, regions: Ee, shippedCount: c.length };
    }
    var pf = { booking: ["booking"], shipping: ["shipping"], admin: ["admin"], exportManager: ["booking", "shipping", "admin"] }, aS = ["etd", "atd", "afterAtd", "beforeEta", "portArrival"];
    function Rv(e, t = ne(), a) {
      var p;
      let n = [], o = $e(t, -3), i = $e(t, 7);
      for (let m of e.bookings.filter((u) => u.record === "active")) {
        if (!cf(m)) for (let y of fi(e, m, e.alertSettings, t)) aS.includes(y.type) && ((y.type === "atd" || y.type === "portArrival") && y.confirmed || y.date < o || y.date > i || n.push({ kind: y.type, to: "shipping", date: y.date, bookingNo: m.bookingNo, customerId: m.customerId, offset: y.offset, base: y.base, leg: y.leg }));
        let u = st(m), h = u.length > 1;
        for (let y of cf(m) ? [] : u) {
          if (!y.atd || y.blDone) continue;
          let f = Ce(t, y.atd);
          f >= ((p = e.shipAlerts.blAfterAtdDays) != null ? p : 3) && n.push({ kind: "bl", to: "shipping", date: t, bookingNo: m.bookingNo, customerId: m.customerId, days: f, base: y.atd, leg: h ? y.idx : void 0 });
        }
        let b = m.containers.filter((y) => !y.no).length;
        b && !m.atd && Ce(m.etd, t) <= e.shipAlerts.containerNoDaysBeforeEtd && n.push({ kind: "containerNos", to: "shipping", date: t, bookingNo: m.bookingNo, customerId: m.customerId, n: b, days: Ce(m.etd, t) });
      }
      let s = new Set((e.ready || []).map((m) => m.pi));
      for (let m of e.orders.filter((u) => u.record === "active" && u.status !== "cancelled" && !s.has(u.pi) && !on(e, u.pi).length)) {
        let u = Ce(t, m.salesDate);
        u >= e.shipAlerts.awaitingBookingDays && n.push({ kind: "awaitingBooking", to: "booking", date: t, pi: m.pi, customerId: m.customerId, days: u });
      }
      for (let m of e.orders.filter((u) => u.status === "cancelled" && u.cancelledAt)) {
        let u = on(e, m.pi).find((b) => b.record === "active"), h = m.cancelledAt.slice(0, 10);
        u && h >= o && n.push({ kind: "cancelledPI", to: "shipping", date: h, pi: m.pi, bookingNo: u.bookingNo, customerId: m.customerId });
      }
      let l = (e.intake || []).filter((m) => m.status !== "done");
      l.length && n.push({ kind: "intake", to: "booking", date: t, n: l.length, days: l.filter((m) => m.status === "check" || m.status === "revised").length });
      for (let m of e.bookings.filter((u) => u.record === "active")) for (let u of m.loadLog || []) u.qtyLoaded < u.qtyOrder && u.date >= $e(t, -7) && n.push({ kind: "shortLoad", to: "shipping", date: u.date, bookingNo: m.bookingNo, customerId: m.customerId, n: u.qtyOrder - u.qtyLoaded, base: u.containerNo });
      let c = uf(e);
      if (c.active) {
        let m = e.bookings.filter((u) => u.record === "active" && u.trackingMethod === "auto").length;
        n.push({ kind: "apiDown", to: "admin", date: t, n: m, days: Math.floor(c.hours) });
      }
      let r = a ? pf[a] || [] : null, d = r ? n.filter((m) => r.includes(m.to)) : n;
      return d.sort((m, u) => m.date.localeCompare(u.date)), { today: d.filter((m) => m.date === t), upcoming: d.filter((m) => m.date > t), past: d.filter((m) => m.date < t) };
    }
    var pi = (e) => {
      var t;
      return e.record === "closed" && ((t = (e.misses || []).slice(-1)[0]) == null ? void 0 : t.reason) === "cancel";
    }, Io = (e) => e.kind === "lateDep" || e.kind === "lateArr";
    function An(e, t = ne()) {
      let a = st(e), n = [];
      for (let o of a) {
        let i = a.length > 1 ? o.idx : void 0;
        o.atd && o.etd && o.atd > o.etd && n.push({ kind: "lateDep", n: Ce(o.atd, o.etd), from: o.etd, to: o.atd, leg: i, note: o.atdNote }), o.ata && Ro(o) && o.ata > Ro(o) && n.push({ kind: "lateArr", n: Ce(o.ata, Ro(o)), from: Ro(o), to: o.ata, leg: i, note: o.ataNote });
      }
      return n;
    }
    function Xa(e, t = ne()) {
      return An(e, t).some(Io) ? "delayed" : ln(e, t);
    }
