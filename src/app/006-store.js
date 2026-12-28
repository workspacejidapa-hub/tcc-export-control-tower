    var Lv = ee(ve()), Ll = "tcc-ect-demo-data-v1", gf = "tcc-ect-real-backup", Ev = "tcc-ect-demo-mode", hf = "tcc-ect-session", Vc = (e) => {
      try {
        return localStorage.getItem(e);
      } catch {
        return null;
      }
    }, Tn = (e, t) => {
      try {
        t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
      } catch {
      }
    };
    function bf(e) {
      e.orders = [], e.bookings = [], e.receipts = [], e.reports = [], e.audit = [], e.intake = [], e.ready = [], e.readyUploads = [], e.loads = [], e.pickups = [], e.readyPending = false, e.master.customer = [], e.settings.targets = {}, delete e.intakeSync, delete e.tradingSync, delete e.pickupSync, delete e.readySync, e.mig = { ...e.mig || {}, v2: true, v3: true, v4: true, v5: true, v6: true, v7: true, v8: true, v9: true, v10: true, v11: true, v12: true };
    }
    function wv() {
      let e = iv(), t = Co(ne()), a = Ns(e);
      e.settings.targets[t] = Math.ceil(a.forecast * 1.12 / 30) * 10, e.settings.targets[fs(t)] = Math.ceil(a.pqActual * 0.95 / 30) * 10;
      for (let n of e.reports) n.signature === "" && (n.signature = Ul(e, n.date));
      return wc(e), lf(e), rf(e), e;
    }
    function Mv() {
      let e = wv();
      return Vc("tcc-ect-demo") === "1" ? (e.mig = { v2: true, v3: true, v4: true, v5: true, v6: true, v7: true, v8: true, v9: true, v10: true, v11: true, v12: true, demo: true }, e) : (bf(e), e);
    }
    function nS() {
      var t, a, n, o, i, s, l, c, r, d, p, m, u;
      let e = Vc(Ll);
      if (e) try {
        let h = JSON.parse(e);
        if ((h == null ? void 0 : h.version) === 1) {
          h.api.unlockAfterHours == null && (h.api.unlockAfterHours = 2), h.shipAlerts || (h.shipAlerts = { awaitingBookingDays: 3, containerNoDaysBeforeEtd: 5 });
          for (let b of h.orders) b.status === "draft" && (b.status = "confirmed"), b.createdBy || (b.createdBy = b.salespersonId);
          for (let b of h.bookings) for (let y of b.containers) y.id || (y.id = "CN-" + (y.no || Math.random().toString(36).slice(2)));
          for (let b of h.receipts) b.bankRate && b.receivedTHB == null && (b.receivedTHB = Math.round(b.amountUSD * b.bankRate * 100) / 100);
          if (!((t = h.mig) != null && t.v2)) {
            h.shipAlerts.blAfterAtdDays == null && (h.shipAlerts.blAfterAtdDays = 3), h.users.some((b) => b.role === "booking") || h.users.push({ id: "U09", name: "Anucha Prasert", username: "anucha.p", role: "booking", active: true, email: "anucha.p@demo.example" });
            for (let b of h.master.paymentTerm) (b.id === "TT30" || b.id === "TT60") && b.basis === "atd" && (b.basis = "ata", b.name = b.name.replace("B/L date", "vessel arrival (ATA)"));
            h.mig = { ...h.mig || {}, v2: true };
          }
          if ((a = h.mig) != null && a.v3 || (wc(h), h.mig = { ...h.mig || {}, v3: true }), (n = h.mig) != null && n.v4 || (wc(h), h.mig = { ...h.mig || {}, v4: true }), (o = h.mig) != null && o.v5 || (lf(h), h.mig = { ...h.mig || {}, v5: true }), (i = h.mig) != null && i.v6 || (Av(h), h.mig = { ...h.mig || {}, v6: true }), !((s = h.mig) != null && s.v7)) {
            for (let b of Object.keys(h.settings.targets)) h.settings.targets[b] = Math.round(h.settings.targets[b] / 3);
            h.mig = { ...h.mig || {}, v7: true };
          }
          if ((l = h.mig) != null && l.v8 || (rf(h), h.mig = { ...h.mig || {}, v8: true }), !((c = h.mig) != null && c.v9)) {
            let b = h.bookings.find((y) => y.bookingNo === "I488385913");
            b && b.eta === "2027-12-25" && (b.eta = "2026-12-25", b.originalEta = "2026-12-25"), h.mig = { ...h.mig || {}, v9: true };
          }
          if ((r = h.mig) != null && r.v10 || bf(h), (d = h.mig) != null && d.v11 || bf(h), !((p = h.mig) != null && p.v12)) {
            for (let b of h.bookings) b.record === "active" && b.kind !== "trading" && b.trackingMethod === "none" && (b.trackingMethod = ((m = h.master.customer.find((y) => y.id === b.customerId)) == null ? void 0 : m.trackDefault) || "manual");
            h.mig = { ...h.mig || {}, v12: true };
          }
          for (let b of h.bookings) b.kind !== "trading" && b.trackingMethod === "none" && (b.trackingMethod = ((u = h.master.customer.find((y) => y.id === b.customerId)) == null ? void 0 : u.trackDefault) || "manual");
          return $m(h), h;
        }
      } catch {
      }
      return Mv();
    }
    var Iv = ["dashboard", "loadcal", "ready", "pickup", "trading", "booking", "shipment", "tracking", "payment", "users", "admin"], Kc = (e) => Iv, oS = (e) => e === "booking" ? "booking" : e === "shipping" ? "shipment" : Kc(e)[0], yf = (e) => true, Ov = (0, Rt.createContext)(null), de = () => (0, Rt.useContext)(Ov);
    function Bv() {
      let e = (location.hash || "").replace("#", "");
      return ["login", ...Iv].includes(e) ? e : "dashboard";
    }
    function Uv({ children: e }) {
      let [t, a] = (0, Rt.useState)(nS), [n, o] = (0, Rt.useState)(() => Vc(hf)), [i, s] = (0, Rt.useState)(Bv), [l, c] = (0, Rt.useState)({}), [r, d] = (0, Rt.useState)([]), p = (0, Rt.useRef)(1), [m, u] = (0, Rt.useState)(0), h = t.users.find((H) => H.id === n && H.active) || null;
      (0, Rt.useEffect)(() => {
        let H = setTimeout(() => Tn(Ll, JSON.stringify(t)), 250);
        return () => clearTimeout(H);
      }, [t]), (0, Rt.useEffect)(() => {
        let H = () => {
          s(Bv());
        };
        return addEventListener("hashchange", H), () => removeEventListener("hashchange", H);
      }, []);
      let b = (0, Rt.useCallback)((H, x = {}) => {
        var U, B;
        c({ ...x, key: Date.now() }), s(H), location.hash !== "#" + H && (location.hash = H), (B = (U = document.querySelector(".main")) == null ? void 0 : U.scrollTo) == null || B.call(U, 0, 0);
      }, []), y = (0, Rt.useCallback)((H, x = "ok") => {
        let U = p.current++;
        d([{ id: U, msg: H, kind: x }]), setTimeout(() => d((B) => B.filter((R) => R.id !== U)), 3800);
      }, []), f = (0, Rt.useCallback)((H, x) => {
        a((U) => {
          let B = JSON.parse(JSON.stringify(U));
          H(B);
          let R = x ? Array.isArray(x) ? x : [x] : [];
          for (let K of R) {
            let le = { id: "A-" + String(B.audit.length + 1).padStart(4, "0") + "-" + Math.floor(Math.random() * 900 + 100), ts: Pe(), userId: n || "system", ...K };
            B.audit.unshift(le);
          }
          return B;
        });
      }, [n]), g = (H) => {
        var U;
        Tn(hf, H), o(H);
        let x = (U = t.users.find((B) => B.id === H)) == null ? void 0 : U.role;
        b(oS(x), x === "booking" ? { bookingTab: "intake" } : void 0);
      }, v = () => {
        Tn(hf, null), o(null), b("login");
      }, A = () => {
        let H = Mv();
        a(H), Tn(Ll, JSON.stringify(H)), c({ key: Date.now() }), u((x) => x + 1);
      }, S = () => {
        if (t.demoMode) return;
        Tn(gf, JSON.stringify(t)), Tn(Ev, "1");
        let H = wv();
        Dv(H), H.demoMode = true, H.users = t.users, H.mig = { ...t.mig || {}, demo: true }, a(H), Tn(Ll, JSON.stringify(H)), c({ key: Date.now() }), u((x) => x + 1);
      }, C = () => {
        let H = Vc(gf);
        if (Tn(Ev, null), H) try {
          let x = JSON.parse(H);
          delete x.demoMode, a(x), Tn(Ll, H), Tn(gf, null);
        } catch {
        }
        c({ key: Date.now() }), u((x) => x + 1);
      }, k = Kc(h == null ? void 0 : h.role), E = (0, Rt.useMemo)(() => ({ data: t, user: h, page: h ? i === "login" || !k.includes(i) ? k[0] : i : "login", params: l, go: b, update: f, login: g, logout: v, reset: A, enterDemo: S, exitDemo: C, toast: y, toasts: r, rev: m }), [t, h, i, l, r, m]);
      return (0, Lv.jsx)(Ov.Provider, { value: E, children: e });
    }
