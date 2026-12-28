    var Rt = ee(tt());
    var mi = (e) => String(e).padStart(2, "0");
    function Zm(e) {
      return `${e.getFullYear()}-${mi(e.getMonth() + 1)}-${mi(e.getDate())}`;
    }
    function ne() {
      return Zm(/* @__PURE__ */ new Date());
    }
    function Cc(e) {
      let [t, a, n] = e.slice(0, 10).split("-").map(Number);
      return new Date(t, a - 1, n);
    }
    function $e(e, t) {
      let a = Cc(e);
      return a.setDate(a.getDate() + t), Zm(a);
    }
    function Ce(e, t) {
      return Math.round((Cc(e).getTime() - Cc(t).getTime()) / 864e5);
    }
    function Ka(e) {
      return e.slice(0, 7);
    }
    function Co(e) {
      let t = Cc(e);
      return `${t.getFullYear()}-Q${Math.floor(t.getMonth() / 3) + 1}`;
    }
    function Bl(e) {
      let [t, a] = e.split("-Q").map(Number);
      return [0, 1, 2].map((n) => `${t}-${mi((a - 1) * 3 + n + 1)}`);
    }
    function fs(e) {
      let [t, a] = e.split("-Q").map(Number);
      return a--, a < 1 && (a = 4, t--), `${t}-Q${a}`;
    }
    function Jm(e) {
      let [t, a] = e.split("-").map(Number);
      return a--, a < 1 && (a = 12, t--), `${t}-${mi(a)}`;
    }
    function Pe() {
      let e = /* @__PURE__ */ new Date();
      return `${Zm(e)}T${mi(e.getHours())}:${mi(e.getMinutes())}:${mi(e.getSeconds())}`;
    }
    function EN(e) {
      return () => {
        e |= 0, e = e + 1831565813 | 0;
        let t = Math.imul(e ^ e >>> 15, 1 | e);
        return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    var BN = () => ({ region: [{ id: "R-ASIA", code: "ASIA", name: "Asia", active: true }, { id: "R-EUR", code: "EUR", name: "Europe", active: true }, { id: "R-NAM", code: "NAM", name: "North America", active: true }, { id: "R-MEA", code: "MEA", name: "Middle East & Africa", active: true }, { id: "R-OCE", code: "OCE", name: "Oceania", active: true }], country: [["TH", "Thailand", "R-ASIA"], ["JP", "Japan", "R-ASIA"], ["KR", "South Korea", "R-ASIA"], ["SG", "Singapore", "R-ASIA"], ["PH", "Philippines", "R-ASIA"], ["DE", "Germany", "R-EUR"], ["NL", "Netherlands", "R-EUR"], ["GB", "United Kingdom", "R-EUR"], ["FR", "France", "R-EUR"], ["US", "United States", "R-NAM"], ["CA", "Canada", "R-NAM"], ["AE", "United Arab Emirates", "R-MEA"], ["SA", "Saudi Arabia", "R-MEA"], ["ZA", "South Africa", "R-MEA"], ["AU", "Australia", "R-OCE"], ["NZ", "New Zealand", "R-OCE"]].map(([e, t, a]) => ({ id: "CT-" + e, code: e, name: t, regionId: a, active: true })), customer: [["C001", "Sakura Foods Trading Co., Ltd.", "JP", ["SAKURA FOODS TRADING", "SAKURA FOODS"]], ["C002", "Hanbit Global Foods Inc.", "KR", ["HANBIT GLOBAL FOODS"]], ["C003", "Lion City Provisions Pte. Ltd.", "SG", ["LION CITY PROVISIONS", "LION CITY PROV"]], ["C004", "Nordsee Feinkost GmbH", "DE", ["NORDSEE FEINKOST"]], ["C005", "Tulip Harbour Imports B.V.", "NL", ["TULIP HARBOUR IMPORTS"]], ["C006", "Pacific Pantry Distributors LLC", "US", ["PACIFIC PANTRY DISTRIBUTORS", "PACIFIC PANTRY"]], ["C007", "Maple Grove Fine Foods Ltd.", "CA", ["MAPLE GROVE FINE FOODS"]], ["C008", "Gulf Star Foodstuff Trading LLC", "AE", ["GULF STAR FOODSTUFF"]], ["C009", "Southern Cross Grocers Pty Ltd", "AU", ["SOUTHERN CROSS GROCERS"]], ["C010", "Thames Valley Provisions Ltd", "GB", ["THAMES VALLEY PROVISIONS"]], ["C011", "Desert Rose Trading Est.", "SA", ["DESERT ROSE TRADING", "DESERT ROSE TRDG"]], ["C012", "Manila Bay Gourmet Corp.", "PH", ["MANILA BAY GOURMET"]], ["C013", "Kiwi Coast Foods Ltd", "NZ", ["KIWI COAST FOODS"]]].map(([e, t, a, n]) => ({ id: e, code: e, name: t, countryId: "CT-" + a, remitterAliases: n, active: e !== "C013" })), shippingLine: [["OBL", "Oceanic Blue Line", "OBLU"], ["SSS", "Siam Star Shipping", "SSSU"], ["MCL", "Meridian Container Lines", "MCLU"], ["HCL", "Harbor Crest Line", "HCLU"], ["EWM", "Eastwind Maritime", "EWMU"]].map(([e, t, a]) => ({ id: "SL-" + e, code: e, name: t, scac: a, active: true })), forwarder: [{ id: "FW-CPL", code: "CPL", name: "Chao Phraya Logistics Co., Ltd.", contact: "ops@cpl-demo.example", active: true }, { id: "FW-AFS", code: "AFS", name: "Andaman Freight Services", contact: "booking@afs-demo.example", active: true }, { id: "FW-GCP", code: "GCP", name: "Global Cargo Partners (customer nominated)", contact: "th@gcp-demo.example", active: true }], port: [["THLCH", "Laem Chabang", "TH", 13.08, 100.88], ["THBKK", "Bangkok (PAT)", "TH", 13.7, 100.57], ["JPTYO", "Tokyo", "JP", 35.62, 139.78], ["JPOSA", "Osaka", "JP", 34.65, 135.43], ["KRPUS", "Busan", "KR", 35.1, 129.04], ["SGSIN", "Singapore", "SG", 1.26, 103.84], ["PHMNL", "Manila", "PH", 14.6, 120.95], ["DEHAM", "Hamburg", "DE", 53.54, 9.98], ["NLRTM", "Rotterdam", "NL", 51.95, 4.14], ["GBFXT", "Felixstowe", "GB", 51.96, 1.33], ["USLAX", "Los Angeles", "US", 33.74, -118.27], ["USNYC", "New York", "US", 40.67, -74.04], ["CAVAN", "Vancouver", "CA", 49.29, -123.11], ["AEJEA", "Jebel Ali", "AE", 25.01, 55.06], ["SAJED", "Jeddah", "SA", 21.48, 39.17], ["AUSYD", "Sydney", "AU", -33.97, 151.2], ["AUMEL", "Melbourne", "AU", -37.84, 144.92], ["NZAKL", "Auckland", "NZ", -36.84, 174.78]].map(([e, t, a, n, o]) => ({ id: e, code: e, name: t, countryId: "CT-" + a, lat: n, lon: o, active: true })), containerType: [["20GP", "20' General Purpose"], ["40GP", "40' General Purpose"], ["40HC", "40' High Cube"], ["20RF", "20' Reefer"], ["40RF", "40' Reefer"]].map(([e, t]) => ({ id: e, code: e, name: t, active: true })), paymentTerm: [{ id: "TT-ADV", code: "T/T ADV", name: "T/T in advance (before ETD)", creditDays: 7, basis: "advance", active: true }, { id: "TT30", code: "T/T 30", name: "T/T 30 days after vessel arrival (ATA)", creditDays: 30, basis: "ata", active: true }, { id: "TT60", code: "T/T 60", name: "T/T 60 days after vessel arrival (ATA)", creditDays: 60, basis: "ata", active: true }, { id: "DP", code: "D/P", name: "D/P at sight", creditDays: 0, basis: "eta", active: true }, { id: "LC", code: "L/C", name: "L/C at sight", creditDays: 5, basis: "etd", active: true }], incoterm: [["FOB", "Free On Board"], ["CFR", "Cost and Freight"], ["CIF", "Cost, Insurance and Freight"], ["EXW", "Ex Works"], ["FCA", "Free Carrier"], ["CPT", "Carriage Paid To"], ["DAP", "Delivered At Place"]].map(([e, t]) => ({ id: e, code: e, name: t, active: true })), bankAccount: [{ id: "BA-SCB-THB", code: "SCB-THB", bank: "Siam Commerce Bank (Demo)", accountName: "TCC Current Account", accountNo: "xxx-x-x4567-8", type: "THB", currency: "THB", active: true }, { id: "BA-SCB-FCD", code: "SCB-FCD", bank: "Siam Commerce Bank (Demo)", accountName: "TCC FCD USD", accountNo: "xxx-x-x7654-3", type: "FCD", currency: "USD", active: true }, { id: "BA-BMB-THB", code: "BMB-THB", bank: "Bangkok Metro Bank (Demo)", accountName: "TCC Savings Account", accountNo: "xxx-x-x1223-4", type: "THB", currency: "THB", active: true }, { id: "BA-BMB-FCD", code: "BMB-FCD", bank: "Bangkok Metro Bank (Demo)", accountName: "TCC FCD USD", accountNo: "xxx-x-x9887-6", type: "FCD", currency: "USD", active: true }] }), wN = ["etd", "atd", "afterAtd", "beforeEta", "portArrival", "creditDue", "paymentReceived"];
    function MN() {
      var n;
      let e = { etd: -3, atd: 0, afterAtd: 2, beforeEta: -7, portArrival: 0, creditDue: -5, paymentReceived: 0 }, t = { "R-ASIA": { beforeEta: -3, afterAtd: 1 }, "R-EUR": { beforeEta: -10, creditDue: -7 }, "R-NAM": { beforeEta: -10 }, "R-MEA": { beforeEta: -7, creditDue: -7 }, "R-OCE": { beforeEta: -5 } }, a = {};
      for (let o of Object.keys(t)) {
        a[o] = {};
        for (let i of wN) a[o][i] = { offset: (n = t[o][i]) != null ? n : e[i], enabled: true };
      }
      return a["R-ASIA"].afterAtd.enabled = true, a;
    }
    var ov = ["OCEANIC HARMONY", "SIAM PEARL", "MERIDIAN STAR", "HARBOR CREST", "EASTWIND GLORY", "BLUE CORAL", "GOLDEN LOTUS", "NORTHERN TIDE", "ANDAMAN BREEZE", "PACIFIC DAWN"];
    function nn(e, t, a, n, o, i, s, l) {
      return Array.from({ length: t }, (c, r) => ({ id: "CN-" + Math.floor(n() * 1e9).toString(36) + r, no: e + String(Math.floor(1e6 + n() * 8999999)), typeId: a, seal: "TH" + String(Math.floor(1e5 + n() * 899999)), apiTracked: typeof o == "function" ? o(r) : o, status: i, lastEvent: s, lastEventDate: l }));
    }
    function iv() {
      let e = ne(), t = (C) => $e(e, C), a = EN(20261127), n = BN(), o = [], i = [], s = [], l = () => Math.round((32.6 + a() * 1.5) * 100) / 100, c = ["U02", "U06", "U01"], r = { C001: ["JPTYO", "JPOSA"], C002: ["KRPUS"], C003: ["SGSIN"], C004: ["DEHAM"], C005: ["NLRTM"], C006: ["USLAX", "USNYC"], C007: ["CAVAN"], C008: ["AEJEA"], C009: ["AUSYD", "AUMEL"], C010: ["GBFXT"], C011: ["SAJED"], C012: ["PHMNL"], C013: ["NZAKL"] }, d = { JPTYO: 10, JPOSA: 9, KRPUS: 9, SGSIN: 4, PHMNL: 6, DEHAM: 30, NLRTM: 28, GBFXT: 29, USLAX: 22, USNYC: 34, CAVAN: 20, AEJEA: 16, SAJED: 20, AUSYD: 18, AUMEL: 19, NZAKL: 21 }, p = n.shippingLine, m = 300, u = 5e3, h = n.customer.filter((C) => C.active).map((C) => C.id), b = h.filter((C) => ["C001", "C002", "C003", "C012"].includes(C));
      for (let C = -212; C <= -22; C += 2 + Math.floor(a() * 3)) {
        let k = C > -45 ? b : h, E = k[Math.floor(a() * k.length)], H = r[E][Math.floor(a() * r[E].length)], x = p[Math.floor(a() * p.length)], U = 2 + Math.floor(a() * 9), B = `PI-26-0${m++}`, R = l(), K = Math.round(U * (4800 + a() * 2600) / 10) * 10, le = t(C), ue = d[H], z = C > -75 ? a() > 0.5 ? "TT-ADV" : "DP" : ["TT30", "TT60", "TT-ADV", "DP"][Math.floor(a() * 4)];
        o.push({ pi: B, po: `PO-${E.slice(1)}-${1e3 + m}`, customerId: E, salespersonId: c[Math.floor(a() * 2)], salesDate: t(C - 21), amountUSD: K, salesRate: R, salesRateDate: t(C - 21), paymentTermId: z, incotermId: ["FOB", "CFR", "CIF"][Math.floor(a() * 3)], status: "completed", record: "closed" });
        let oe = a() > 0.7 ? "20GP" : "40HC";
        i.push({ bookingNo: x.code + "U26" + String(1e4 + m * 7).slice(-5), pis: [B], customerId: E, shippingLineId: x.id, arrangedBy: ["company", "customer", "forwarder"][Math.floor(a() * 3)], forwarderId: a() > 0.5 ? "FW-CPL" : void 0, vessel: ov[Math.floor(a() * ov.length)], voyage: String(100 + Math.floor(a() * 800)) + "E", polId: "THLCH", podId: H, createdDate: t(C - 14), etd: le, atd: t(C + (a() > 0.8 ? 1 : 0)), eta: t(C + ue), originalEta: t(C + ue), ata: t(C + ue + (a() > 0.85 ? 2 : 0)), trackingMethod: a() > 0.4 ? "auto" : "manual", containers: nn(x.scac, U, oe, a, true, "delivered", "Empty returned", t(C + ue + 6)), record: "closed" });
        let L = a() > 0.5 ? "BA-SCB-THB" : a() > 0.5 ? "BA-SCB-FCD" : "BA-BMB-THB", pe = L.endsWith("THB"), P = t(C + (z === "TT-ADV" ? -8 : z === "DP" ? ue : z === "TT30" ? 28 : 55)), ce = pe ? Math.round((R + (a() - 0.55) * 0.9) * 100) / 100 : void 0;
        s.push({ id: "RC-" + u++, date: P, bankAccountId: L, remitter: n.customer.find((Ae) => Ae.id === E).remitterAliases[0], amountUSD: K, bankRate: ce, bankRateDate: pe ? P : void 0, bankRef: "TT" + Math.floor(1e7 + a() * 89999999), allocations: [{ pi: B, usd: K }], quickNote: false, createdBy: "U04" });
      }
      let y = (C) => ({ po: "", salespersonId: "U02", salesDate: t(-40), salesRateDate: t(-40), incotermId: "CIF", status: "booked", record: "active", ...C });
      o.push(y({ pi: "PI-26-0402", po: "MG-2026-118", customerId: "C007", amountUSD: 36400, salesRate: 33.72, salesDate: t(-52), salesRateDate: t(-52), paymentTermId: "TT30", incotermId: "CFR", status: "shipped", note: "All module steps done; overall record kept Active until completion criteria are confirmed." }), y({ pi: "PI-26-0409", po: "TVP-55012", customerId: "C010", amountUSD: 44100, salesRate: 33.41, salesDate: t(-75), salesRateDate: t(-75), paymentTermId: "TT30", status: "completed", record: "closed" }), y({ pi: "PI-26-0412", po: "SF-7781", customerId: "C001", amountUSD: 48600, salesRate: 33.85, salesDate: t(-38), salesRateDate: t(-38), paymentTermId: "TT30", status: "shipped" }), y({ pi: "PI-26-0415", po: "HB-PO-3320", customerId: "C002", amountUSD: 31200, salesRate: 33.6, salesDate: t(-20), salesRateDate: t(-20), paymentTermId: "TT-ADV", incotermId: "FOB", salespersonId: "U06" }), y({ pi: "PI-26-0418", po: "NF-4410-A", customerId: "C004", amountUSD: 72e3, salesRate: 33.25, salesDate: t(-48), salesRateDate: t(-48), paymentTermId: "TT60", incotermId: "CFR", status: "shipped" }), y({ pi: "PI-26-0419", po: "NF-4410-B", customerId: "C004", amountUSD: 41500, salesRate: 33.25, salesDate: t(-48), salesRateDate: t(-48), paymentTermId: "TT60", incotermId: "CFR", status: "shipped" }), y({ pi: "PI-26-0421", po: "PPD-88231", customerId: "C006", amountUSD: 55800, salesRate: 34.05, salesDate: t(-60), salesRateDate: t(-60), paymentTermId: "TT30", incotermId: "CFR", status: "shipped", salespersonId: "U01" }), y({ pi: "PI-26-0424", po: "GS-1207", customerId: "C008", amountUSD: 26400, salesRate: 33.9, salesDate: t(-22), salesRateDate: t(-22), paymentTermId: "DP", incotermId: "CFR" }), y({ pi: "PI-26-0426", po: "SCG-7720", customerId: "C009", amountUSD: 38900, salesRate: 33.55, salesDate: t(-12), salesRateDate: t(-12), paymentTermId: "TT30" }), y({ pi: "PI-26-0428", po: "LCP-0931", customerId: "C003", amountUSD: 18750, salesRate: 33.48, salesDate: t(-9), salesRateDate: t(-9), paymentTermId: "TT-ADV", incotermId: "FOB", salespersonId: "U06" }), y({ pi: "PI-26-0430", po: "THI-2026-77", customerId: "C005", amountUSD: 62300, salesRate: 33.31, salesDate: t(-4), salesRateDate: t(-4), paymentTermId: "TT60", status: "confirmed" }), y({ pi: "PI-26-0431", po: "", customerId: "C012", amountUSD: 21600, salesRate: 33.3, salesDate: t(-1), salesRateDate: t(-1), paymentTermId: "LC", incotermId: "FOB", status: "confirmed" }), y({ pi: "PI-26-0427", po: "KC-118", customerId: "C008", amountUSD: 14800, salesRate: 33.5, salesDate: t(-15), salesRateDate: t(-15), paymentTermId: "TT30", incotermId: "CFR", status: "cancelled", cancelReason: "Customer postponed order to next season", cancelledAt: t(-8) + "T11:20:00", cancelledBy: "U02" }), y({ pi: "PI-26-0433", po: "SF-7802", customerId: "C001", amountUSD: 51200, salesRate: 33.44, salesDate: t(-6), salesRateDate: t(-6), paymentTermId: "TT30", status: "booked" }));
      let f = (C) => ({ arrangedBy: "company", vessel: "SIAM PEARL", voyage: "612E", polId: "THLCH", createdDate: $e(C.etd, -14), originalEta: C.eta, trackingMethod: "auto", containers: [], record: "active", ...C });
      i.push(f({ bookingNo: "HCLU2610377", pis: ["PI-26-0402"], customerId: "C007", shippingLineId: "SL-HCL", podId: "CAVAN", vessel: "HARBOR CREST", voyage: "587N", etd: t(-25), atd: t(-25), eta: t(-4), ata: t(-4), blDone: true, containers: nn("HCLU", 4, "40HC", a, true, "discharged", "Discharged at POD", t(-3)) }), f({ bookingNo: "SSSU2609981", pis: ["PI-26-0409"], customerId: "C010", shippingLineId: "SL-SSS", podId: "GBFXT", vessel: "GOLDEN LOTUS", voyage: "044W", etd: t(-58), atd: t(-57), eta: t(-28), ata: t(-27), blDone: true, arrangedBy: "forwarder", forwarderId: "FW-CPL", containers: nn("SSSU", 5, "40HC", a, true, "delivered", "Empty returned", t(-20)), record: "closed" }), f({ bookingNo: "OBLU2611203", pis: ["PI-26-0412"], customerId: "C001", shippingLineId: "SL-OBL", podId: "JPTYO", vessel: "OCEANIC HARMONY", voyage: "231N", etd: t(-8), atd: t(-7), eta: t(2), containers: nn("OBLU", 3, "40HC", a, true, "inTransit", "Vessel departed POL", t(-7)) }), f({ bookingNo: "GCPX2611455", pis: ["PI-26-0415"], customerId: "C002", shippingLineId: "SL-EWM", podId: "KRPUS", arrangedBy: "customer", forwarderId: "FW-GCP", vessel: "EASTWIND GLORY", voyage: "118N", etd: t(5), eta: t(14), trackingMethod: "manual", containers: nn("EWMU", 2, "20GP", a, false, "empty", "Empty released", t(-1)), remark: "Customer-arranged shipment: schedule updated manually from customer notice." }), f({ bookingNo: "MCLX2611518", pis: ["PI-26-0418", "PI-26-0419"], customerId: "C004", shippingLineId: "SL-MCL", podId: "DEHAM", arrangedBy: "forwarder", forwarderId: "FW-CPL", vessel: "MERIDIAN STAR", voyage: "077W", etd: t(-24), atd: t(-22), eta: t(12), originalEta: t(8), blDone: true, containers: nn("MCLU", 9, "40HC", a, (C) => C === 0, "inTransit", "Transshipment at Singapore", t(-16)), remark: "Only 1 of 9 containers selected for API tracking to save usage." }), f({ bookingNo: "OBLU2611290", pis: ["PI-26-0421"], customerId: "C006", shippingLineId: "SL-OBL", podId: "USLAX", vessel: "PACIFIC DAWN", voyage: "305E", etd: t(-58), atd: t(-58), eta: t(-38), ata: t(-37), blDone: true, containers: nn("OBLU", 2, "40HC", a, true, "discharged", "Discharged at POD", t(-36)) }), f({ bookingNo: "SSSU2611602", pis: ["PI-26-0424"], customerId: "C008", shippingLineId: "SL-SSS", podId: "AEJEA", vessel: "ANDAMAN BREEZE", voyage: "209W", etd: t(-2), eta: t(14), trackingMethod: "manual", containers: nn("SSSU", 2, "20GP", a, false, "gateIn", "Gate-in at POL", t(-4)), remark: "Vessel rolled at POL. New ETD awaiting carrier confirmation." }), f({ bookingNo: "EWMU2611744", pis: ["PI-26-0426"], customerId: "C009", shippingLineId: "SL-EWM", podId: "AUSYD", arrangedBy: "forwarder", forwarderId: "FW-AFS", vessel: "BLUE CORAL", voyage: "412S", etd: t(12), eta: t(30), containers: nn("EWMU", 2, "40GP", a, true, "booked", "Booking confirmed", t(-2)) }), f({ bookingNo: "GCPX2611760", pis: ["PI-26-0428"], customerId: "C003", shippingLineId: "SL-OBL", podId: "SGSIN", arrangedBy: "customer", forwarderId: "FW-GCP", vessel: "BLUE CORAL", voyage: "410S", etd: t(3), eta: t(7), trackingMethod: "manual", containers: nn("OBLU", 1, "20GP", a, false, "empty", "Empty released", t(-1)) }), f({ bookingNo: "HCLU2611812", pis: ["PI-26-0433"], customerId: "C001", shippingLineId: "SL-HCL", podId: "JPOSA", vessel: "NORTHERN TIDE", voyage: "233N", etd: t(19), eta: t(28), containers: nn("HCLU", 6, "40HC", a, (C) => C < 3, "booked", "Booking confirmed", t(-1)) }));
      {
        let C = i.find((k) => k.bookingNo === "MCLX2611518");
        C.splits = [{ id: "L2", vessel: "MERIDIAN BAY", voyage: "079W", etd: t(-17), atd: t(-16), eta: t(19), originalEta: t(19), createdAt: t(-18) + "T10:15:00", createdBy: "U03" }], C.containers.slice(6).forEach((k, E) => {
          k.legId = "L2", k.apiTracked = E === 0, k.lastEvent = "Loaded on MERIDIAN BAY", k.lastEventDate = t(-16);
        }), C.remark = "Carrier split notice: 3 of 9 containers moved to MERIDIAN BAY 079W (group 2). One container per group tracked by API.";
      }
      let g = (C) => ({ bankRef: "TT" + Math.floor(1e7 + a() * 89999999), allocations: [], quickNote: false, createdBy: "U04", ...C });
      s.push(g({ id: "RC-6101", date: t(-28), bankAccountId: "BA-SCB-FCD", remitter: "THAMES VALLEY PROVISIONS", amountUSD: 44100, allocations: [{ pi: "PI-26-0409", usd: 44100 }] }), g({ id: "RC-6102", date: t(-20), bankAccountId: "BA-SCB-THB", remitter: "PACIFIC PANTRY DISTRIBUTORS", amountUSD: 15e3, bankRate: 33.95, bankRateDate: t(-20), allocations: [{ pi: "PI-26-0421", usd: 15e3 }] }), g({ id: "RC-6103", date: t(-15), bankAccountId: "BA-BMB-THB", remitter: "MAPLE GROVE FINE FOODS", amountUSD: 36400, bankRate: 33.58, bankRateDate: t(-15), allocations: [{ pi: "PI-26-0402", usd: 36400 }] }), g({ id: "RC-6104", date: t(-6), bankAccountId: "BA-SCB-FCD", remitter: "HANBIT GLOBAL FOODS", amountUSD: 31200, allocations: [{ pi: "PI-26-0415", usd: 31200 }] }), g({ id: "RC-6105", date: t(-5), bankAccountId: "BA-BMB-FCD", remitter: "PACIFIC PANTRY", amountUSD: 1e4, allocations: [{ pi: "PI-26-0421", usd: 1e4 }], note: "Second instalment" }), g({ id: "RC-6106", date: t(-3), bankAccountId: "BA-SCB-THB", remitter: "NORDSEE FEINKOST", amountUSD: 6e4, bankRate: 33.4, bankRateDate: t(-3), allocations: [{ pi: "PI-26-0418", usd: 4e4 }, { pi: "PI-26-0419", usd: 2e4 }], note: "One remittance covering two PIs" }), g({ id: "RC-6107", date: t(-1), bankAccountId: "BA-SCB-THB", remitter: "SAKURA FOODS TRADING", amountUSD: 2e4, bankRate: 33.62, bankRateDate: t(-1), allocations: [{ pi: "PI-26-0412", usd: 2e4 }], note: "Partial payment" }), g({ id: "RC-6108", date: t(-1), bankAccountId: "BA-BMB-FCD", remitter: "DESERT ROSE TRDG", amountUSD: 3250, allocations: [], note: "Remitter identified; no open PI for this customer yet." }), g({ id: "RC-6109", date: t(-1), bankAccountId: "BA-SCB-THB", remitter: "LION CITY PROV", amountUSD: 0, reportedIn: "THB", receivedTHB: 629437.5, bankRate: 33.57, bankRateDate: t(-1), allocations: [], quickNote: true, note: "Bank SMS only, invoice ref not provided by remitter." }));
      let v = [{ id: "A-0003", ts: t(-1) + "T16:42:10", module: "payment", ref: "RC-6109", activity: "Quick Note created", userId: "U04", prev: null, next: { remitter: "LION CITY PROV", amountUSD: 18750, status: "Pending PI" } }, { id: "A-0002", ts: t(-1) + "T10:05:44", module: "payment", ref: "RC-6107", activity: "Payment recorded", userId: "U04", prev: null, next: { pi: "PI-26-0412", usd: 2e4, bankRate: 33.62 }, related: "PI-26-0412" }, { id: "A-0001", ts: t(-2) + "T09:12:03", module: "booking", ref: "MCLX2611518", activity: "ETA updated", userId: "U03", prev: { eta: t(8) }, next: { eta: t(12) }, related: "PI-26-0418" }], A = { version: 1, seededAt: e, master: n, orders: o, bookings: i, receipts: s, reports: [{ date: t(-3), sentAt: t(-3) + "T17:10:00", sentBy: "U04", signature: "" }, { date: t(-5), sentAt: t(-5) + "T17:02:00", sentBy: "U04", signature: "legacy-revised" }, { date: t(-6), sentAt: t(-6) + "T16:55:00", sentBy: "U04", signature: "" }], alertSettings: MN(), shipAlerts: { awaitingBookingDays: 3, containerNoDaysBeforeEtd: 5, blAfterAtdDays: 3 }, mig: { v2: true, v7: true, v8: true, v9: true }, users: [{ id: "U01", name: "Narin Sukjai", username: "narin.s", role: "exportManager", active: true, email: "narin.s@demo.example" }, { id: "U02", name: "Ploy Charoenwong", username: "ploy.c", role: "sales", active: true, email: "ploy.c@demo.example" }, { id: "U03", name: "Kittipong Rattana", username: "kittipong.r", role: "shipping", active: true, email: "kittipong.r@demo.example" }, { id: "U04", name: "Waraporn Thongdee", username: "waraporn.t", role: "finance", active: true, email: "waraporn.t@demo.example" }, { id: "U05", name: "Somchai Wattanakul", username: "somchai.w", role: "executive", active: true, email: "somchai.w@demo.example" }, { id: "U06", name: "Areeya Mekhin", username: "areeya.m", role: "sales", active: true, email: "areeya.m@demo.example" }, { id: "U07", name: "Thanawat Boonmee", username: "thanawat.b", role: "admin", active: true, email: "thanawat.b@demo.example" }, { id: "U09", name: "Anucha Prasert", username: "anucha.p", role: "booking", active: true, email: "anucha.p@demo.example" }, { id: "U08", name: "Pimchanok Saelee", username: "pimchanok.s", role: "shipping", active: false, email: "pimchanok.s@demo.example" }], audit: v, api: { connected: false, keyConfigured: true, lastSync: t(-1) + "T22:15:00", lastError: "HTTP 503 Service Unavailable \u2014 tracking provider did not respond within 30 s (simulated).", webhookActive: true, lastEvent: "container.transport.vessel_departed", lastEventAt: t(-1) + "T21:48:12", failedEvents: [{ id: "WH-9921", at: t(-1) + "T22:40:05", event: "shipment.estimated.arrival", ref: "MCLX2611518", error: "Signature verification failed (simulated)" }, { id: "WH-9917", at: t(-2) + "T03:11:47", event: "container.transport.transshipment_arrived", ref: "MCLX2611518", error: "Timeout while processing payload (simulated)" }], monthlyLimit: 100, usedThisMonth: 0, warnAt: 80, unlockAfterHours: 2 }, backups: [{ id: "BK-104", method: "db", at: t(-1) + "T23:00:00", status: "success", size: "18.4 MB", by: "Scheduler" }, { id: "BK-103", method: "sheets", at: t(-1) + "T23:30:00", status: "success", size: "12 sheets", by: "Scheduler" }, { id: "BK-102", method: "db", at: t(-2) + "T23:00:00", status: "success", size: "18.3 MB", by: "Scheduler" }, { id: "BK-101", method: "sheets", at: t(-2) + "T23:30:00", status: "failed", size: "\u2014", by: "Scheduler" }], errors: [{ id: "ERR-311", at: t(-1) + "T22:15:31", module: "API Integration", severity: "error", title: "Tracking provider unavailable", detail: "GET /v2/shipments?booking=MCLX2611518 -> 503 Service Unavailable after 30000 ms (simulated). Retries: 3/3. Next retry scheduled.", resolved: false }, { id: "ERR-305", at: t(-2) + "T23:31:02", module: "Backup", severity: "warning", title: "Google Sheets backup failed", detail: 'Sheets API quota exceeded for sheet "2026 / Payment" (simulated 429). Backup will retry in next cycle.', resolved: true }, { id: "ERR-298", at: t(-4) + "T08:02:19", module: "Webhook", severity: "warning", title: "Webhook signature mismatch", detail: "Event WH-9917 rejected: HMAC signature header missing (simulated).", resolved: false }], settings: { systemName: "TCC Global Export Control Tower", timezone: "Asia/Bangkok (UTC+07:00)", dateFormat: "DD MMM YYYY", company: { name: "Theppadungporn Coconut Co., Ltd.", nameTh: "\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17 \u0E40\u0E17\u0E1E\u0E1C\u0E14\u0E38\u0E07\u0E1E\u0E23\u0E21\u0E30\u0E1E\u0E23\u0E49\u0E32\u0E27 \u0E08\u0E33\u0E01\u0E31\u0E14", address: "Demo address \u2014 Bangkok, Thailand", taxId: "0-0000-00000-00-0 (demo)", phone: "+66 0 0000 0000 (demo)", website: "tcc-chaokoh.com" }, targets: {}, backup: { db: { enabled: true, schedule: "Daily 23:00" }, sheets: { enabled: true, schedule: "Daily 23:30" } } } };
      A.api.usedThisMonth = 64 + i.filter((C) => C.record === "active" && C.trackingMethod === "auto").reduce((C, k) => C + k.containers.filter((E) => E.apiTracked).length, 0);
      for (let C of A.orders) C.createdBy = C.createdBy || C.salespersonId;
      let S = A.bookings.find((C) => C.bookingNo === "GCPX2611760");
      S && S.containers.forEach((C) => {
        C.no = "", C.apiTracked = false;
      });
      for (let C of A.receipts) C.bankRate && C.receivedTHB == null && (C.receivedTHB = Math.round(C.amountUSD * C.bankRate * 100) / 100);
      return A;
    }
    var rv = "https://drive.google.com/file/d/", cv = [["510082379", "3742", "BESTT IMPEX", "HMM", "AMERICAN COMMERCIAL TRANSPORT (THAILAND) CO., LTD. (ACT)", "BKKM27110700", "HDMUBKKM27110700", "YM WELLNESS / 050E", "", "17/12/2026", "21/01/2027", "OAKLAND, CA, U.S.A.", "2x20'", "new", "best impex 82379 (3742) .pdf", "1Tt_duvAJsvghSPh66GgtYMjxWB3Pp2eJ", ["bestimpex-1"], ""], ["510081671", "3365", "HEUSCHEN & SCHROUFF ORIENTAL FOODS TRADING BV", "MSC", "DSV AIR & SEA LTD.", "EBKG19733755", "EDC2102449", "MSC TIGER III / HO650A", "MSC MIRJAM / GL650W", "25/12/2026", "01/02/2027", "ROTTERDAM, NETHERLANDS", "1x20'", "check", "HEUSCHEN 81671 (3365) .pdf", "1A4yWWWEVn3jlERP66YhbDsXKYfKb9L6Q", ["heuschen-1", "heuschen-2"], "ETA: \u0E43\u0E19\u0E43\u0E1A\u0E02\u0E31\u0E14\u0E01\u0E31\u0E19 \u0E15\u0E32\u0E23\u0E32\u0E07\u0E40\u0E23\u0E37\u0E2D\u0E1A\u0E2D\u0E01 01/02/2027 \u0E41\u0E15\u0E48\u0E0A\u0E48\u0E2D\u0E07\u0E14\u0E49\u0E32\u0E19\u0E1A\u0E19\u0E1A\u0E2D\u0E01 28/02/2027"], ["510082233", "3741", "JK FOODS (UK)", "YANG MING", "M+R FORWARDING (THAILAND) CO., LTD.", "N488075519", "", "EVER EXCEL / V.197W", "HMM OSLO / V.021W", "12/12/2026", "02/02/2027", "FELIXSTOWE, UNITED KINGDOM", "1x20'", "new", "JK 82233 (3741) .pdf", "1hzN-XX6I_E4Mo61N5jgpkkubw53l7Gn4", ["jk-1"], ""], ["510081833", "OM0340", "OM BRIS (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "OOCL", "", "2346918370", "", "OOCL BRISBANE / 255S", "", "29/12/2026", "16/01/2027", "BRISBANE, QUEENSLAND, AUSTRALIA", "1x20'", "check", "OM BRIS 81833 (om 0340) .pdf", "1d2oWbyzqi7F_gxzyVnC7QYj4NCOZRik9", ["ombris-1", "ombris-2"], "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32: \u0E43\u0E1A\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A \u0E43\u0E0A\u0E49\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E17\u0E35\u0E48\u0E40\u0E02\u0E35\u0E22\u0E19\u0E14\u0E49\u0E27\u0E22\u0E21\u0E37\u0E2D | REF: \u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E41\u0E1A\u0E1A\u0E43\u0E1A\u0E2D\u0E37\u0E48\u0E19"], ["510082214", "3686", "SOUTH (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "MSC", "INTERGLOBO (THAILAND) CO., LTD.", "EBKG19734854", "3373048P3453", "MSC HAMBURG / V.FV651N", "ROTTERDAM / V.88E", "24/12/2026", "17/02/2027", "TAMPA, FL, U.S.A.", "1x20'", "new", "SOUTH 82214-82209-82215 (3686-3685-3687) .pdf (\u0E2B\u0E19\u0E49\u0E32 1)", "1yq3QYZI9kCsp7JapwMcjsE6FLkLjfAWN", ["south-1"], ""], ["510082209", "3685", "SOUTH (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "MSC", "INTERGLOBO (THAILAND) CO., LTD.", "EBKG19734853", "3373046P3445", "MSC HAMBURG / V.FV651N", "ROTTERDAM / V.88E", "24/12/2026", "17/02/2027", "TAMPA, FL, U.S.A.", "1x20'", "new", "SOUTH 82214-82209-82215 (3686-3685-3687) .pdf (\u0E2B\u0E19\u0E49\u0E32 2)", "1yq3QYZI9kCsp7JapwMcjsE6FLkLjfAWN", ["south-2"], ""], ["510082215", "3687", "SOUTH (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "MSC", "INTERGLOBO (THAILAND) CO., LTD.", "EBKG19734855", "3373053P3463", "MSC HAMBURG / V.FV651N", "ROTTERDAM / V.88E", "24/12/2026", "17/02/2027", "TAMPA, FL, U.S.A.", "1x20'", "new", "SOUTH 82214-82209-82215 (3686-3685-3687) .pdf (\u0E2B\u0E19\u0E49\u0E32 3)", "1yq3QYZI9kCsp7JapwMcjsE6FLkLjfAWN", ["south-3"], ""], ["510081892", "3771", "SUNLEE (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "MSC", "HECTOR TRANSPORTATION (THAILAND) LTD.", "EBKG19774690", "", "MSC LENI / V.FV650N", "MSC ANTONELLA / V.GN652E", "20/12/2026", "02/02/2027", "HOUSTON, U.S.A.", "1x20'", "new", "SUNLEE 81892 (3771) .pdf", "1Kdm3SkFVqlu0z9FhXkvHwrt23hBqqTVe", ["sunlee-1"], "ETD: \u0E43\u0E1A\u0E40\u0E02\u0E35\u0E22\u0E19\u0E41\u0E04\u0E48 20 DEC \u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E35 | ETA: \u0E43\u0E1A\u0E40\u0E02\u0E35\u0E22\u0E19\u0E41\u0E04\u0E48 02 feb \u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E35"], ["570000010", "3699", "THAI TANA LTD", "OOCL", "SINO LOGISTICS CORPORATION PCL", "2346469810", "OOLU2346469810", "INCEDA / V.061S", "CMA CGM LOUIS BLERIOT / V.FL1040W19", "22/12/2026", "25/12/2026", "SOUTHAMPTON, UNITED KINGDOM", "1x20'", "check", "THAITANA 570000010 (3699) .pdf", "1X-C7z2_o3OYKD5u8sKre5Q5flbHNMzp6", ["thaitana-1"], "ETA: \u0E2B\u0E48\u0E32\u0E07\u0E08\u0E32\u0E01 ETD \u0E41\u0E04\u0E48 3 \u0E27\u0E31\u0E19 \u0E19\u0E48\u0E32\u0E08\u0E30\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E1C\u0E34\u0E14\u0E43\u0E19\u0E43\u0E1A | Invoice No.: \u0E40\u0E1B\u0E47\u0E19\u0E40\u0E25\u0E02\u0E0A\u0E38\u0E14 5700 \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 5100"], ["510082088", "3798", "T&T (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "HMM", "", "BKKM83112700", "", "ONE SPRINTER / 006E", "", "19/12/2026", "26/01/2027", "VANCOUVER, BC, CANADA", "1x40'HC REEFER", "new", "T_T 82088 (3798).pdf", "1Agyi0v0NZ6kCQbE98Vm6pIddB_dC9ou5", ["tt-1", "tt-2"], ""], ["510081903", "3722", "U.S. TRADING CO., LTD.", "HMM", "AMERICAN COMMERCIAL TRANSPORT (THAILAND) CO., LTD. (ACT)", "BKKM24440206", "HDMUBKKM24440206", "ONE FORTUNE / 010E", "", "25/12/2026", "30/01/2027", "OAKLAND, CA, U.S.A.", "1x20'", "new", "US TRADING 81903 (3722) .pdf", "1dFZNMxfyA3FMxjWzBpB1AbaEIBxcXro-", ["ustrading-1"], ""], ["510082321", "3756", "SHANGHAI WUSHEN", "YANG MING", "GLOBAL BANGKOK TRANSPORT CO., LTD.", "I488385913", "", "YM IMMENSE / V.413N", "", "17/12/2026", "25/12/2027", "HUANGPU, CHINA (\u0E25\u0E07\u0E17\u0E35\u0E48 HONG KONG)", "2x20'", "check", "WUSHEN 82321 (3756) .pdf", "1qYPdkmiPAfu_c2Qtzqu6GItSRwxMZLvb", ["wushen-1"], "ETA: \u0E43\u0E1A\u0E40\u0E02\u0E35\u0E22\u0E19\u0E1B\u0E35 2027 \u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 25/12/2026"], ["510082329", "3747", "YEONG YEOU (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "CNC", "SEA&AERO LOGISTICS CO., LTD.", "GTD1070830", "", "ZHU CHENG 01 / V.NT80F0N89", "", "29/12/2026", "06/01/2027", "KEELUNG, TAIWAN", "1x20'", "new", "YEOUNG YEOU 82329 (3747) .pdf", "1vLq1007ckwwo19k75hZcq4vlWzm0PuOU", ["yeoung-1"], "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32: \u0E0A\u0E37\u0E48\u0E2D\u0E44\u0E1F\u0E25\u0E4C\u0E40\u0E02\u0E35\u0E22\u0E19 YEOUNG YEOU \u0E41\u0E15\u0E48\u0E1A\u0E19\u0E43\u0E1A\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D\u0E27\u0E48\u0E32 YEONG YEOU"], ["510081977", "3844", "Y&Y (\u0E0A\u0E37\u0E48\u0E2D\u0E08\u0E32\u0E01\u0E40\u0E02\u0E35\u0E22\u0E19\u0E21\u0E37\u0E2D)", "OOCL", "", "2347444880", "", "OOCL AMERICA / 202N", "COSCO PIRAEUS / 083N", "01/01/2027", "30/01/2027", "PRINCE RUPERT, BC, CANADA", "1x20'", "new", "Y_Y 81977 (3844) .pdf", "1d30NxYCe6XCkw8zqp4i2ZeXKKROnfA5X", ["yy-1", "yy-2"], ""]], Nn = "1zW53nPkwFjPhDw2zRcug0Wh5ic3B9ltdl54IeLJnMgM", dv = "https://docs.google.com/spreadsheets/d/" + Nn + "/edit", IN = "16cTHlkJJCajUrOXHZNDm9RYfontyvfo0r_DCfiufuTA", Sn = (e) => e === "trading" ? IN : Nn, uv = (e) => "https://docs.google.com/spreadsheets/d/" + Sn(e) + "/edit", ja = (e) => e.src === "trading" ? "trading" : "main", ON = "https://drive.google.com/drive/folders/1HJu-ZZ6nMJHJ3kxlao4kS3QkPrg2J3bc", UN = "https://drive.google.com/drive/folders/1zDg611gHb0Uhi_KSzONrQ1nYcpU3vlah", Bc = (e) => e === "trading" ? UN : ON, LN = "2026-12-17T10:16:00", mv = { "VASINEE 82400 (3765) .pdf": ["1XL8lZJVa1nRWwxHWOaOkQpvGGb7gm3wF", ["vasinee-1"]], "T_T 81720 (3788) .pdf": ["1I9h1yjo1K7gnlKyiURvPOtzShbdHkPsV", ["tt2-1"]], "NA 81971 (3602) .pdf": ["1cCwgj5KHYIGtqDW42w3BwH0KtcmWP2tX", ["na-1"]], "VASINEE 82400 (3765) rev .pdf": ["1Kh1GUCCURLFT7ga09z58LNR8o_7503mI", ["vasinee-r1-1"]], "T_T 81720 (3788) rev1 .pdf": ["1Hc-MxwlYb_TQ85VpQ_cELPq_le5hZwse", ["tt2-r1-1"]], "NA 81971 (3602) rev .pdf": ["1jxfe-LwquFEu01sj0GpZJ6ZKAES-lDfP", ["na-r1-1"]], "\u0E21\u0E39\u0E19\u0E04\u0E34\u0E2A 1212020 .pdf": ["1GpBMocVVMDAmYMwKAkthtPewVPBLMQeX", ["tr-moonkiss-1"]], "\u0E1A\u0E32\u0E07\u0E01\u0E2D\u0E01\u0E1F\u0E39\u0E49\u0E14 1211987-1211986 .pdf": ["1NgWJ-m7FhdSPsFegqzVIeZAqGMGXXQMk", ["tr-bkf-1", "tr-bkf-2"]], "\u0E40\u0E1A\u0E2A\u0E17\u0E4C\u0E44\u0E17\u0E22 1212038 .pdf": ["1bos0iGsVIwSxU7PGZj67VRZD-uaO4n9J", ["tr-bestthai-1"]], "HOOHING 82130 (3664) .pdf": ["1PFoP0NrE9PA7tWRIvkTgTaSMdT5YB7ir", ["r-hoohing-1"]], "US IMPORT 82163-82091 (3580-3546) .pdf": ["1ZpXs_Q4Nr5MOBVEhp4KLECnLBezMDVyb", ["r-usimp2-1", "r-usimp2-2"]], "US IMPORT 82132 (3574).pdf": ["1oIKkzUBGfkH0dWDy4-eKpgl13LMcNeE2", ["r-usimp1-1"]], "SCHRIBER 81950 (3594)  .pdf": ["1ks83ZoCx4TC3zYhVsBLY6Jge8PFYP9bo", ["r-schr81950-1"]], "T_T 82087 (3675) .pdf": ["1Gu4JkD47Au4f_SR8XKPPLLcSsUlQElHJ", ["r-tt82087-1"]], "SOUTH 81701 (3599) .pdf": ["1TjOy-t5z3XW2-jDxOrmBodyERqVPBMCX", ["r-south81701-1"]], "SOUTH 82203 (3715) .pdf": ["1wakl_6jQbKjGFcuD9WhTvOxrNljMZ88e", ["r-south82203-1"]], "SOP 81794 (3591) .pdf": ["1qavNF__lorQI6RApFIApmpZI4u3SIhcz", ["r-sop-1"]], "schriber 81274 (3593) .pdf": ["1U5qWH6S87IelLBVlt_7eNcA7vTa0UviZ", ["r-schr81274-1"]], "RHEEBROS 82226 (3666) .pdf": ["1lB6b7dt68KKngm11I2tzp8WYrFiedvp2", ["r-rheebros-1"]], "OM EU 81933 (eu0102) .pdf": ["1Ri7-DgQ_k16PhGlzc4YR-TcZEf9dp4QY", ["r-omeu-1"]], "J_A 82227 (3654) .pdf": ["1ChBibhlzrSW_8FLCQKup6Suy60Dl15E8", ["r-ja-1"]], "JIRO 82128 (3578) .pdf": ["1jelqa63Y-CQaWVccNpx3t_xa7oopGzHF", ["r-jiro-1"]], "GIC 81784 (3589) .pdf": ["1rj71SUfSs77YFaWdYvNjkGm9uNnVbJQm", ["r-gic-1"]], "ASIAN FOOD 82122 (3576) .pdf": ["1k6krcFUPRRduOPkfRb56FdWOLnGJSuVi", ["r-asian-1"]], "US IMPORT 82091-82163 (3546-3580) rev .pdf": ["1ZjMZrKNda3CshqlZb4VwSD9W7ewzv7T1", ["r-usimp2-rev-1", "r-usimp2-rev-2"]], "SCHRIBER 81950 (3594) rev .pdf": ["1ZnhZUvVIxalBM-wo186zTQq_ehEZS46p", ["r-schr81950-rev-1"]], "schriber 81274 (3593) REV .pdf": ["1OXnt4H0cV6lA8fN70jBLwhrvQjww3nvA", ["r-schr81274-rev-1"]], "JIRO 82128 (3578) rev.pdf": ["1sjP6-7cwePEj96Cz6fjLFej2oacIBtOZ", ["r-jiro-rev-1"]], "HOOHING 82130 (3664) rev (1).pdf": ["1sZYL_0wxGgevjtjzdOyLE3e0q2zqokyV", ["r-hoohing-rev-1"]], "GIC 81784 (3589) rev .pdf": ["1kN88FSISSWSuq0WHhTSuj_O_7uYVw05a", ["r-gic-rev-1"]], "HOOHING 82130 (3664) rev (3).pdf": ["1BX_MBDhQzO1tqUlohj1CyKCT359YzQTO", ["r-hoohing-rev2-1", "r-hoohing-rev2-2"]], "JIRO 82128 (3578) rev 2 .pdf": ["12VLMFv9afPGaoNuukelVKXD2FbUqcaZI", ["r-jiro-rev2-1"]], "SCHRIBER 81851-81852 (3595-3596) .pdf": ["1jNWaK9yY2spuSF-NdwlOqCgkk-J1CT9e", ["r-schr81851-1", "r-schr81851-2"]], "TANGOLA 81913-81919 (3586-3587) .pdf": ["1uJrwbZBJ10DNZ0LLE11ODhsXHPC2UYyQ", ["r-tangola-1", "r-tangola-2"]], "SUMMIT 81866 (3575) .pdf": ["1pHs7LhOV8paGtzdCjy8iQUeaY9oNHRQC", ["r-summit-1"]], "\u0E15\u0E23\u0E35\u0E1A\u0E34\u0E25\u0E40\u0E25\u0E35\u0E48\u0E22\u0E19 1211991 .pdf": ["1q3VqxB-hTlK6Qx1PcUs3l6YVUO7sN1A8", ["tr-tribillion-1"]] };
    for (let e of cv) mv[e[14]] = [e[15], e[16]];
    var Ec = (e) => {
      let t = mv[e.trim()];
      return t ? { sourceUrl: t[0] ? rv + t[0] + "/view" : void 0, pages: t[1] } : {};
    }, oa = (e, t) => e.trim() + "|" + t.trim().toUpperCase(), Wm = (e) => (e || "").split("|").map((t) => {
      var a;
      return (a = t.trim().match(/^หมายเหตุ\s*:\s*(.+)$/)) == null ? void 0 : a[1];
    }).filter(Boolean).join(" \u0E41\u0E25\u0E30 ");
    function sv() {
      return cv.map(([e, t, a, n, o, i, s, l, c, r, d, p, m, u, h, b, y, f], g) => ({ id: "IN-" + String(g + 1).padStart(3, "0"), pi: e, ref: t, customer: a, line: n, forwarder: o, bookingNo: i, bl: s, vessel: l, mother: c, etd: r, eta: d, dest: p, qty: m, status: u, updated: "17/12/2026", editNote: "", source: h, sourceUrl: rv + b + "/view", pages: y, issues: f, rev: "rev0", sheet: { pi: e, ref: t, customer: a, line: n, forwarder: o, bookingNo: i, bl: s, vessel: l, mother: c, etd: r, eta: d, dest: p, qty: m } }));
    }
    var HN = [["USOAK", "Oakland", "US", 37.8, -122.32], ["USTPA", "Tampa", "US", 27.94, -82.45], ["USHOU", "Houston", "US", 29.73, -95.27], ["GBSOU", "Southampton", "GB", 50.9, -1.4], ["AUBNE", "Brisbane", "AU", -27.38, 153.17], ["CNHUA", "Huangpu", "CN", 23.09, 113.42], ["TWKEL", "Keelung", "TW", 25.15, 121.74], ["CAPRR", "Prince Rupert", "CA", 54.3, -130.35], ["USLGB", "Long Beach", "US", 33.75, -118.2], ["CNSHK", "Shekou", "CN", 22.47, 113.89], ["JPSDJ", "Sendai", "JP", 38.27, 141.02], ["USMIA", "Miami", "US", 25.77, -80.17], ["USORF", "Norfolk", "US", 36.9, -76.3], ["USBAL", "Baltimore", "US", 39.26, -76.58], ["USSEA", "Seattle", "US", 47.58, -122.35], ["USHNL", "Honolulu", "US", 21.31, -157.87], ["BEANR", "Antwerp", "BE", 51.26, 4.4], ["GBLGP", "London Gateway", "GB", 51.5, 0.47], ["COBUN", "Buenaventura", "CO", 3.88, -77.07]], xN = [["HMM", "HMM", "HDMU"], ["MSC", "MSC", "MEDU"], ["YML", "Yang Ming", "YMLU"], ["OOCL", "OOCL", "OOLU"], ["CNC", "CNC", ""], ["SJJ", "Shanghai Jinjiang Shipping", "JJCU"], ["EMC", "Evergreen Line", "EGLV"], ["MSK", "Maersk", "MAEU"], ["ZIM", "ZIM", "ZIMU"], ["ONE", "ONE", "ONEY"], ["HLC", "Hapag-Lloyd", "HLCU"]], PN = [["ACT", "American Commercial Transport (Thailand) Co., Ltd. (ACT)"], ["DSV", "DSV Air & Sea Ltd."], ["MRF", "M+R Forwarding (Thailand) Co., Ltd."], ["ITG", "Interglobo (Thailand) Co., Ltd."], ["HEC", "Hector Transportation (Thailand) Ltd."], ["SINO", "Sino Logistics Corporation PCL"], ["GBT", "Global Bangkok Transport Co., Ltd."], ["SEA", "Sea&Aero Logistics Co., Ltd."], ["ACU", "ACU-Transport Co., Ltd."], ["SUNO", "Sun-Ocean Global Supply Chain Co., Ltd."], ["PROL", "Pro-Logistic Co., Ltd."], ["RDC", "Rojana Distribution Center Co., Ltd."], ["TARA", "Tara Logistics Co., Ltd."], ["KLN", "K-Apex (Thailand) Co., Ltd. (KLN)"], ["T3EX", "T.H.I. Group (Bangkok) Co., Ltd. (T3EX)"], ["SAO", "S.A. Overseas Shipping Co., Ltd."], ["MFS", "Multi Freight System Co., Ltd."], ["TOPO", "Topocean (Thailand) Ltd."], ["SNTP", "Sintop International (Thailand) Co., Ltd."], ["PMEX", "Pro-Marine Express Co., Ltd."]];
    function $m(e) {
      let t = e.master;
      for (let a of e.intake || []) {
        let n = Ec(a.source);
        n.pages && (a.pages = n.pages, n.sourceUrl && (a.sourceUrl = n.sourceUrl));
      }
      t.region.some((a) => a.id === "R-LAM") || t.region.push({ id: "R-LAM", code: "LAM", name: "Latin America", active: true });
      for (let [a, n, o] of [["CN", "China", "R-ASIA"], ["TW", "Taiwan", "R-ASIA"], ["JP", "Japan", "R-ASIA"], ["BE", "Belgium", "R-EUR"], ["CO", "Colombia", "R-LAM"]]) t.country.some((i) => i.code === a) || t.country.push({ id: "CT-" + a, code: a, name: n, regionId: o, active: true });
      for (let [a, n, o, i, s] of HN) t.port.some((l) => l.id === a) || t.port.push({ id: a, code: a, name: n, countryId: "CT-" + o, lat: i, lon: s, active: true });
      for (let [a, n, o] of xN) t.shippingLine.some((i) => i.id === "SL-" + a) || t.shippingLine.push({ id: "SL-" + a, code: a, name: n, scac: o, active: true });
      for (let [a, n] of PN) t.forwarder.some((o) => o.id === "FW-" + a) || t.forwarder.push({ id: "FW-" + a, code: a, name: n, contact: "", active: true });
    }
    function wc(e) {
      if ($m(e), !e.intake) e.intake = sv(), e.intakeSync = LN;
      else {
        let t = sv();
        for (let a of e.intake) {
          let n = t.find((o) => o.id === a.id);
          !a.sheet && n && (a.sheet = n.sheet, a.rev = a.rev || "rev0"), !a.pages && n && (a.pages = n.pages, a.sourceUrl = n.sourceUrl);
        }
      }
      e.loads || (e.loads = []);
    }
    var jt = (e) => {
      let t = e.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      return t ? `${t[3]}-${t[2].padStart(2, "0")}-${t[1].padStart(2, "0")}` : "";
    }, wt = (e) => e ? `${e.slice(8, 10)}/${e.slice(5, 7)}/${e.slice(0, 4)}` : "", Qa = (e) => e.replace(/\(ชื่อจากเขียนมือ\)/g, "").trim(), Mc = (e) => {
      let [t, ...a] = e.split("/");
      return { vessel: (t || "").trim().toUpperCase(), voyage: a.join("/").trim() };
    };
    function Ic(e) {
      let t = [];
      for (let a of e.split(/[,+&]/)) {
        let n = a.toUpperCase().match(/(\d+)\s*[X×]\s*(20|40|45)\s*'?\s*(HC|HQ|GP|DC|DV|RF|RH|REEFER)?(\s*(HC|RF|REEFER))?/);
        if (!n) continue;
        let o = n[2], i = (n[3] || "") + " " + (n[5] || "") + " " + a.toUpperCase(), s = /RF|RH|REEFER/.test(i), l = /HC|HQ/.test(i), c = s ? o === "20" ? "20RF" : "40RF" : o === "20" ? "20GP" : l ? "40HC" : "40GP";
        t.push({ n: Math.min(99, Number(n[1])), typeId: c });
      }
      return t;
    }
    var zN = [[/OAKLAND/, "USOAK"], [/LONG BEACH/, "USLGB"], [/TAMPA/, "USTPA"], [/HOUSTON/, "USHOU"], [/LOS ANGELES/, "USLAX"], [/NEW YORK/, "USNYC"], [/ROTTERDAM/, "NLRTM"], [/FELIXSTOWE/, "GBFXT"], [/SOUTHAMPTON/, "GBSOU"], [/BRISBANE/, "AUBNE"], [/SYDNEY/, "AUSYD"], [/MELBOURNE/, "AUMEL"], [/HUANGPU/, "CNHUA"], [/KEELUNG/, "TWKEL"], [/PRINCE RUPERT/, "CAPRR"], [/VANCOUVER/, "CAVAN"], [/HAMBURG/, "DEHAM"], [/BUSAN/, "KRPUS"], [/TOKYO/, "JPTYO"], [/MIAMI/, "USMIA"], [/NORFOLK/, "USORF"], [/BALTIMORE/, "USBAL"], [/SEATTLE/, "USSEA"], [/HONOLULU/, "USHNL"], [/ANTWERP/, "BEANR"], [/LONDON GATEWAY/, "GBLGP"], [/BUENAVENTURA/, "COBUN"], [/OSAKA/, "JPOSA"], [/SINGAPORE/, "SGSIN"], [/MANILA/, "PHMNL"], [/JEBEL ALI|DUBAI/, "AEJEA"], [/JEDDAH/, "SAJED"], [/AUCKLAND/, "NZAKL"]];
    function Oc(e, t) {
      var n;
      let a = t.toUpperCase();
      for (let [o, i] of zN) if (o.test(a) && e.some((s) => s.id === i)) return i;
      return ((n = e.find((o) => !o.code.startsWith("TH") && a.includes(o.name.toUpperCase()))) == null ? void 0 : n.id) || "";
    }
    var kn = (e) => e.toUpperCase().replace(/[^A-Z0-9]/g, "");
    function Uc(e, t) {
      var o;
      let a = kn(t);
      if (!a) return "";
      let n = { SHANGHAIJINJIANG: "SL-SJJ", SHANGHAIJINJIANGSHIPPING: "SL-SJJ", YANGMING: "SL-YML", ORIENTOVERSEASCONTAINERLINE: "SL-OOCL", MEDITERRANEANSHIPPINGCOMPANY: "SL-MSC", HYUNDAI: "SL-HMM", EVERGREEN: "SL-EMC", MAERSK: "SL-MSK", ZIMINTEGRATED: "SL-ZIM", OCEANNETWORKEXPRESS: "SL-ONE", HAPAG: "SL-HLC" };
      for (let [i, s] of Object.entries(n)) if (a.includes(i)) return s;
      return ((o = e.master.shippingLine.find((i) => a === kn(i.name) || a === kn(i.code) || a.startsWith(kn(i.name)))) == null ? void 0 : o.id) || "";
    }
    function Lc(e, t) {
      var n;
      let a = kn(t);
      return a && ((n = e.master.forwarder.find((o) => kn(o.name).slice(0, 10) === a.slice(0, 10) || a.includes(kn(o.code) + "THAILAND"))) == null ? void 0 : n.id) || "";
    }
    function Hc(e, t) {
      var n;
      let a = kn(Qa(t));
      return a && ((n = e.master.customer.find((o) => kn(o.name) === a || o.remitterAliases.some((i) => kn(i) === a))) == null ? void 0 : n.id) || "";
    }
    function qN(e) {
      let t = [], a = [], n = "", o = false;
      for (let i = 0; i < e.length; i++) {
        let s = e[i];
        if (o) {
          s === '"' ? e[i + 1] === '"' ? (n += '"', i++) : o = false : n += s;
          continue;
        }
        s === '"' ? o = true : s === "," ? (a.push(n), n = "") : s === `
` || s === "\r" ? (s === "\r" && e[i + 1] === `
` && i++, a.push(n), t.push(a), a = [], n = "") : n += s;
      }
      return (n || a.length) && (a.push(n), t.push(a)), t.filter((i) => i.some((s) => s.trim()));
    }
    var fv = { new: "New", revised: "\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E23\u0E2D\u0E15\u0E23\u0E27\u0E08", check: "\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E27\u0E08", done: "\u0E15\u0E23\u0E27\u0E08\u0E41\u0E25\u0E49\u0E27" }, lv = { NEW: "new", "\u0E41\u0E01\u0E49\u0E44\u0E02 \u0E23\u0E2D\u0E15\u0E23\u0E27\u0E08": "revised", \u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E27\u0E08: "check", \u0E15\u0E23\u0E27\u0E08\u0E41\u0E25\u0E49\u0E27: "done" }, Rc = ["pi", "ref", "customer", "line", "forwarder", "bookingNo", "bl", "vessel", "mother", "etd", "eta", "dest", "qty", "loadDate"], pv = { pi: 0, ref: 1, customer: 2, line: 3, forwarder: 4, bookingNo: 5, bl: 6, vessel: 7, mother: 8, etd: 9, eta: 10, dest: 11, qty: 12, loadDate: 24 };
    function ef(e, t) {
      let a = (e || "").trim().match(/^(\d{1,2})\s*[\/.-]\s*(\d{1,2})(?:\s*[\/.-]\s*(\d{2,4}))?$/);
      if (!a) return "";
      let n = a[1].padStart(2, "0"), o = a[2].padStart(2, "0");
      if (Number(o) < 1 || Number(o) > 12 || Number(n) < 1 || Number(n) > 31) return "";
      let i;
      if (a[3]) i = Number(a[3]), i < 100 && (i += 2500), i > 2400 && (i -= 543);
      else {
        let s = Number((t || "").slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear();
        i = s, t && `${s}-${o}-${n}` > t && (i = s - 1);
      }
      return `${i}-${o}-${n}`;
    }
    var gv = (e) => tf(qN(e));
    function tf(e) {
      var o;
      let t = 0, a = e[0] && /invoice/i.test(e[0][0]) ? e.slice(1) : e, n = [];
      for (let i of a) {
        if (!i.some((c) => c.trim() && !/^(FALSE|TRUE)$/i.test(c.trim()))) continue;
        if (!((o = i[0]) != null && o.trim())) {
          t++;
          continue;
        }
        let s = (c) => (i[c] || "").trim(), l = lv[s(13).toUpperCase()] || lv[s(13)] || "new";
        n.push({ pi: s(0), ref: s(1), customer: s(2), line: s(3), forwarder: s(4), bookingNo: s(5), bl: s(6), vessel: s(7), mother: s(8), etd: s(9), eta: s(10), dest: s(11), qty: s(12), status: /^(TRUE|1|✓)$/i.test(s(16)) ? "done" : l, updated: s(14), editNote: s(15), source: s(17), issues: s(18), rev: s(19) || void 0, loadDate: s(24), factory: s(21) ? { ready: s(20) && !/พร้อม/.test(s(20)) && jt(s(20)) || void 0, notified: jt(s(21)), customer: s(22) } : void 0 });
      }
      return { rows: n, bad: t };
    }
    function af(e, t) {
      let a = e.map((i) => ({ ...i })), n = 0, o = 0;
      for (let i of t) {
        let s = oa(i.pi, i.ref), l = a.findIndex((u) => oa(u.pi, u.ref) === s);
        if (l < 0) {
          a.push({ ...i, ...Ec(i.source), sheet: Object.fromEntries(Rc.map((u) => [u, String(i[u] || "")])), id: "IN-" + String(a.length + 1).padStart(3, "0") + "-" + Math.random().toString(36).slice(2, 5) }), n++;
          continue;
        }
        let c = a[l], r = c.sheet || Object.fromEntries(Rc.map((u) => [u, String(c[u] || "")])), d = {};
        for (let u of Rc) r[u] !== void 0 && !(u === "loadDate" && !r[u]) && (r[u] || "") !== String(i[u] || "") && (d[u] = r[u]);
        let p = Object.fromEntries(Rc.map((u) => [u, String(i[u] || "")]));
        if (!Object.keys(d).length) {
          let u = Ec(i.source || c.source);
          a[l] = { ...c, source: i.source || c.source, pages: u.pages || c.pages, sourceUrl: u.sourceUrl || c.sourceUrl, sheet: p, rev: i.rev || c.rev, issues: i.issues, editNote: i.editNote || c.editNote, factory: i.factory || c.factory, loadDate: i.loadDate || c.loadDate };
          continue;
        }
        o++;
        let m = Ec(i.source);
        a[l] = { ...c, ...i, id: c.id, sheet: p, pages: m.pages || c.pages, sourceUrl: m.sourceUrl || c.sourceUrl, status: c.status === "done" ? "revised" : i.status, prev: { ...c.prev || {}, ...d }, doneAt: c.doneAt, doneBy: c.doneBy, bookingRef: c.bookingRef };
      }
      return { rows: a, added: n, changed: o };
    }
    var _N = [[/^(invoice( no\.?)?|pi)$/i, "pi"], [/^ref$/i, "ref"], [/^ลูกค้า|^customer/i, "customer"], [/^สายเรือ|^shipping line/i, "line"], [/^forwarder/i, "forwarder"], [/^booking( no\.?)?$/i, "bookingNo"], [/^(hbl|b\/l|hbl \/ b\/l)$/i, "bl"], [/^เรือแม่/i, "mother"], [/^เรือ|^vessel/i, "vessel"], [/^etd$/i, "etd"], [/^eta$/i, "eta"], [/^(ท่า)?ปลายทาง|^destination/i, "dest"], [/^วันโหลด|^load/i, "loadDate"], [/^จำนวนตู้|^containers?$/i, "qty"]];
    function hv(e) {
      var n;
      let t = {}, a = [];
      for (let o of e.split("|").map((i) => i.trim()).filter(Boolean)) {
        if (/^หมายเหตุ\s*:/.test(o)) continue;
        let i = o.match(/^([^:]{1,24}):\s*(.+)$/), s = i && ((n = _N.find(([l]) => l.test(i[1].trim()))) == null ? void 0 : n[1]);
        s ? t[s] = t[s] ? t[s] + ", " + i[2] : i[2] : /^rev\d+:/i.test(o) || a.push(o);
      }
      return { byField: t, other: a };
    }
    var wl = { pi: "Invoice No.", ref: "REF", customer: "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", line: "\u0E2A\u0E32\u0E22\u0E40\u0E23\u0E37\u0E2D", forwarder: "Forwarder", bookingNo: "Booking No.", bl: "HBL / B/L", vessel: "\u0E40\u0E23\u0E37\u0E2D / Voyage", mother: "\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E48 / Voyage", etd: "ETD", eta: "ETA", dest: "\u0E17\u0E48\u0E32\u0E1B\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07", qty: "\u0E08\u0E33\u0E19\u0E27\u0E19\u0E15\u0E39\u0E49", loadDate: "\u0E27\u0E31\u0E19\u0E42\u0E2B\u0E25\u0E14\u0E15\u0E39\u0E49" };
    var nf = "\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E2A\u0E48\u0E07_oct-nov_2026_12\u0E18\u0E0469.xlsx", bv = "Copy_of_\u0E08\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D_002.xlsx", GN = [["510082407", "TRUONG", 0, "2026-12-14", "", "daily"], ["510082378", "ASCO", 0, "2026-12-14", "2026-12-19", "daily"], ["510081977", "YOUNG&YOUNG", 0, "2026-12-14", "2026-12-21", "daily"], ["510082408", "TRUONG", 0, "2026-12-14", "2026-12-21", "daily"], ["510082440", "US IMPORT", 0, "2026-12-14", "2026-12-22", "daily"], ["510082465", "TALARD THAI", 0, "2026-12-14", "2026-12-25", "daily"], ["510082409", "TRUONG", 0, "2026-12-14", "2026-12-28", "daily"], ["510082425", "TRISTAR", 0, "2026-12-14", "2026-12-17", "daily"], ["510082426", "TRISTAR", 0, "2026-12-14", "2026-12-17", "daily"], ["510082374", "HOO HING", 0, "2026-12-14", "2026-12-21", "daily"], ["510082449", "WEI CHUAN", 0, "2026-12-14", "2026-12-21", "daily"], ["510082448", "WEI CHUAN", 0, "2026-12-14", "2026-12-21", "daily"], ["510082382", "GRAND", 0, "2026-12-14", "2026-12-22", "daily"], ["510082412", "EXCELLENCE", 0, "2026-12-14", "2026-12-24", "daily"], ["510082411", "EXCELLENCE", 0, "2026-12-14", "2026-12-24", "daily"]], of = 7, sf = 14;
    function lf(e) {
      e.ready || (e.ready = GN.map(([t, a, n, o, i, s]) => ({ pi: t, customer: a, containers: n || void 0, notified: o, ready: i || void 0, last: o, files: [s === "weekly" ? nf : bv], firstSeen: "2026-12-17" })), e.readyUploads = [{ file: bv, kind: "daily", at: "2026-12-17T12:35:00", rows: 15, by: "system" }], Pc(e, e.ready));
    }
    var FN = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/;
    function ps(e) {
      let t = e.trim().match(FN);
      if (!t) return "";
      let a = Number(t[3]);
      return a < 100 ? a += 2e3 : a > 2400 && (a -= 543), `${a}-${t[2].padStart(2, "0")}-${t[1].padStart(2, "0")}`;
    }
    var YN = (e) => {
      let t = Number(e);
      return !e.trim() || isNaN(t) || t < 3e4 || t > 8e4 ? "" : new Date(Date.UTC(1899, 11, 30) + t * 864e5).toISOString().slice(0, 10);
    }, VN = (e) => ps(e) || YN(e);
    function yv(e) {
      let t = (u, h) => {
        var b;
        return ((b = u == null ? void 0 : u[h]) != null ? b : "").toString().trim();
      }, a = e.findIndex((u) => u == null ? void 0 : u.some((h) => /^PI\.?$/i.test((h || "").trim())));
      if (a < 0) return { kind: "unknown", date: "", rows: [] };
      let n = e[a].map((u) => (u || "").trim()), o = (u) => n.findIndex((h) => u.test(h)), i = o(/^PI\.?$/i), s = o(/ชื่อลูกค้า/), l = o(/วันที่แจ้งจองเรือ/), c = o(/สินค้าพร้อม/), r = "";
      for (let u of e.slice(0, a)) for (let h of u || []) /แจ้งจองเรือวันที่/.test(h || "") && (r = ps(h));
      let d = l >= 0 ? "weekly" : r ? "daily" : "unknown";
      if (d !== "daily") return { kind: d === "weekly" ? "weekly" : "unknown", date: r, rows: [] };
      let p = [], m = "";
      for (let u of e.slice(a + 1)) {
        let h = t(u, s);
        h && !/^total/i.test(h) && (m = h);
        let b = t(u, i).replace(/\.0$/, "");
        if (!/^\d{9}$/.test(b)) continue;
        let y = r;
        if (!y) continue;
        let f = c >= 0 ? t(u, c) : "";
        p.push({ pi: b, customer: m, notified: y, ready: /พร้อม/.test(f) ? void 0 : VN(f) || void 0 });
      }
      return { kind: d, date: r, rows: p };
    }
    function vv(e, t, a, n) {
      let o = e.map((l) => ({ ...l, files: [...l.files] })), i = 0, s = 0;
      for (let l of t) {
        let c = o.find((d) => d.pi === l.pi);
        if (!c) {
          o.push({ pi: l.pi, customer: l.customer, notified: l.notified, ready: l.ready, last: l.notified, files: [a], firstSeen: n }), i++;
          continue;
        }
        let r = JSON.stringify(c);
        l.notified && (!c.notified || l.notified < c.notified) && (c.notified = l.notified), l.customer.length > c.customer.length && (c.customer = l.customer), (!c.last || l.notified >= c.last) && (c.ready = l.ready, c.last = l.notified), c.files.includes(a) || c.files.push(a), JSON.stringify(c) !== r && s++;
      }
      return { rows: o, added: i, updated: s };
    }
    var xc = (e) => e.toUpperCase().replace(/[^A-Z0-9]/g, "");
