    var pyR = ee(tt());
    var pyJ = ee(ve());
    var pyX = (t, p, ...k) => (0, pyJ.jsx)(t, { ...p || {}, children: k.length <= 1 ? k[0] : k });
    var pyF = (...k) => pyX(pyJ.Fragment, null, ...k);
    var pyBOOK = "16VcXyRFuYdJcqhsXm8aT1PZPJNjt7Jg0HRpSTYluGq0", pyURL = "https://docs.google.com/spreadsheets/d/" + pyBOOK + "/edit", pyTabInv = "Invoice", pyTabRc = "\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyTabLog = "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E1B\u0E25\u0E07", pyEPS = 5e-3, pyDemoKey = "tcc-ect-pay-demo-v2";
    var pyIsDemo = () => {
      try {
        return localStorage.getItem("tcc-ect-demo-mode") === "1";
      } catch {
        return false;
      }
    };
    var pyR2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
    var pyNum = (s) => {
      let v = parseFloat(String(s == null ? "" : s).replace(/,/g, ""));
      return isNaN(v) ? 0 : v;
    };
    var pyMoney = (cur, n) => (cur || "USD") + " " + Se(n, 2);
    var pyVals = (r) => (Array.isArray(r == null ? void 0 : r.values) ? r.values : []).map((row) => (Array.isArray(row) ? row : []).map((c) => c == null ? "" : String(c).trim()));
    function pyRowToInv(r) {
      return { no: r[0], main: r[1] || r[0], type: r[2] || "Invoice", code: r[3], cust: r[4], date: r[5], ref: r[6], month: r[7], cur: r[8] || "USD", amt: pyNum(r[9]), rate: r[10] ? pyNum(r[10]) : null, rateDate: r[11], note: r[12], at: r[13] };
    }
    var pyInvToRow = (v) => [v.no, v.main, v.type, v.code, v.cust, v.date, v.ref || "", v.month || "", v.cur, v.amt, v.rate == null ? "" : v.rate, v.rateDate || "", v.note || "", v.at || ""];
    function pyParseAllocs(s) {
      return String(s || "").split(/[;\n]/).map((x) => x.trim()).filter(Boolean).map((x) => {
        let [pi, a] = x.split("=");
        return { pi: (pi || "").trim(), amt: pyNum(a) };
      }).filter((a) => a.pi && a.amt > 0);
    }
    function pyRowToRc(r, i) {
      return { row: i + 2, id: r[0], date: r[1], remitter: r[2], code: r[3], cur: r[4] || "USD", amount: pyNum(r[5]), rate: r[6] ? pyNum(r[6]) : null, hint: r[7], allocs: pyParseAllocs(r[8]), fee: pyNum(r[10]), by: r[12], note: r[13], at: r[14], cust: r[15], void: r[16] === "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", voidReason: r[17] || "", acc: r[18] || "", bankRef: r[19] || "" };
    }
    var pyRcToRow = (c, credit) => [c.id, c.date, c.remitter, c.code || "", c.cur, c.amount, c.rate == null ? "" : c.rate, c.hint || "", c.allocs.map((a) => a.pi + "=" + pyR2(a.amt)).join("; "), pyR2(c.allocs.reduce((s, a) => s + a.amt, 0)), c.fee || 0, pyR2(credit), c.by || "", c.note || "", c.at || "", c.cust || "", c.void ? "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01" : "", c.voidReason || "", c.acc || "", c.bankRef || ""];
    async function pyLoadSheets() {
      let [a, b, c] = await Promise.all([zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabInv}'!A2:N12000` }), zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A2:T5000` }), zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabLog}'!A2:H8000` })]);
      return { inv: pyVals(a).filter((r) => r[0]).map(pyRowToInv), rc: pyVals(b).map(pyRowToRc).filter((x) => x.id), sent: pySentFromLog(pyVals(c)) };
    }
    function pyDemoBuild(data) {
      let saved = null;
      try {
        saved = JSON.parse(localStorage.getItem(pyDemoKey) || "null");
      } catch {
      }
      let inv = [];
      for (let o of data.orders) {
        let b = on(data, o.pi)[0];
        if (!b) continue;
        let c = Te(data, o.customerId), amt = o.amountUSD > 0 ? o.amountUSD : 18e3 + o.pi.split("").reduce((s, ch) => s + ch.charCodeAt(0), 0) % 30 * 1e3;
        inv.push({ no: o.pi, main: o.pi, type: "Invoice", code: (c == null ? void 0 : c.id) || "C" + o.customerId, cust: (c == null ? void 0 : c.name) || "\u2014", date: b.etd, ref: o.ref || "", month: (b.etd || "").slice(5, 7), cur: "USD", amt, rate: 34.2, rateDate: b.etd, note: "", at: "" });
      }
      return { inv, rc: saved && Array.isArray(saved.rc) ? saved.rc : pyDemoSeed(inv) };
    }
    function pyDemoSeed(inv) {
      let today = ne(), yest = $e(today, -1), by = {};
      for (let v of inv) (by[v.code] = by[v.code] || []).push(v);
      let multi = Object.values(by).filter((a) => a.length >= 2).sort((a, b) => b.length - a.length), one = Object.values(by).filter((a) => a.length === 1), pick = (i) => multi[i] || one[i - multi.length] || multi[0], out = [], n = { [today]: 0, [yest]: 0 };
      let id = (d) => "RC" + d.replace(/-/g, "").slice(2) + "-" + String(++n[d]).padStart(2, "0"), mk = (d, bills, o) => ({ id: id(d), date: d, remitter: o.rem || bills[0].cust.toUpperCase().slice(0, 24), code: o.code === "" ? "" : bills[0].code, cust: o.code === "" ? "" : bills[0].cust, cur: "USD", amount: o.amount, rate: o.acc === "BA-SCB-FCD" ? null : o.rate, acc: o.acc, hint: o.hint || "", allocs: o.allocs || [], fee: o.fee || 0, by: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07", note: o.note || "", at: "" });
      if (!inv.length) return [];
      let a = pick(0), b = pick(1), c = pick(2), d = pick(3);
      out.push(mk(yest, c, { amount: pyR2(c[0].amt + c[1].amt + 500), rate: 34.05, acc: "BA-SCB-THB", allocs: [{ pi: c[0].no, amt: c[0].amt }, { pi: c[1].no, amt: c[1].amt }], note: "\u0E40\u0E07\u0E34\u0E19\u0E01\u0E49\u0E2D\u0E19\u0E08\u0E48\u0E32\u0E22 2 PI \u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E17\u0E1A 500" }));
      out.push(mk(yest, d, { amount: 3e3, rate: 34.1, acc: "BA-SCB-THB", note: "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E42\u0E2D\u0E19\u0E21\u0E32\u0E01\u0E48\u0E2D\u0E19 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38\u0E1A\u0E34\u0E25" }));
      out.push(mk(today, a, { amount: pyR2(a[0].amt - 15), rate: 33.85, acc: "BA-SCB-THB", hint: a[0].no, allocs: [{ pi: a[0].no, amt: a[0].amt }], fee: 15 }));
      out.push(mk(today, b, { amount: pyR2(Math.round(b[0].amt * 0.3)), acc: "BA-SCB-FCD", hint: b[0].ref, allocs: [{ pi: b[0].no, amt: pyR2(Math.round(b[0].amt * 0.3)) }], note: "\u0E21\u0E31\u0E14\u0E08\u0E33 30%" }));
      out.push(mk(today, a, { code: "", rem: "GLOBAL FOODS TRADING LTD", amount: 12500, rate: 33.9, acc: "BA-BMB-THB" }));
      return out;
    }
    var pyDemoSave = (rc) => {
      try {
        localStorage.setItem(pyDemoKey, JSON.stringify({ rc }));
      } catch {
      }
    };
    var pyRepKey = (d) => "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 " + d, pySentWord = "\u0E2A\u0E48\u0E07\u0E1D\u0E48\u0E32\u0E22\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E41\u0E25\u0E49\u0E27";
    function pySentFromLog(rows) {
      let m = {};
      for (let r of rows) {
        let k = String(r[1] || "");
        if (r[2] !== pySentWord || !k.startsWith(pyRepKey(""))) continue;
        m[k.slice(pyRepKey("").length)] = { at: r[0], by: r[6], sig: r[7] || "" };
      }
      return m;
    }
    var pyHash = (s) => {
      let h = 5381;
      for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
      return "s" + h.toString(36);
    };
    var pyNorm = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    function pyModel(data, inv, rc, today) {
      let pis = new Map();
      for (let v of inv) {
        let p = pis.get(v.main);
        p || (p = { pi: v.main, rows: [], net: 0, cur: v.cur, code: v.code, cust: v.cust, ref: "", date: v.date }, pis.set(v.main, p)), p.rows.push(v), p.net += v.amt, v.no === v.main && (p.cur = v.cur, p.ref = v.ref || p.ref, p.date = v.date || p.date, p.code = v.code || p.code, p.cust = v.cust || p.cust);
      }
      for (let p of pis.values()) {
        p.net = pyR2(p.net), p.cancelled = p.net <= pyEPS, p.paid = 0, p.lines = [];
        let order = data.orders.find((o) => o.pi === p.pi), bk = on(data, p.pi)[0];
        p.booking = bk, p.order = order, p.due = order && bk ? WN(data, order) : null, p.dueEst = !!(order && bk && Fc(data, order)), !p.ref && order && (p.ref = order.ref || "");
      }
      let byName = new Map();
      for (let p of pis.values()) p.code && byName.set(pyNorm(p.cust), p.code);
      let master = (data.master.customer || []).filter((m) => m.active !== false), alias = {};
      for (let m of master) {
        let k = byName.get(pyNorm(m.name));
        k && (alias[m.id] = k);
      }
      let credit = new Map(), pending = [];
      for (let c of [...rc].sort((x, y) => (x.date || "").localeCompare(y.date || "") || x.id.localeCompare(y.id))) {
        if (c.void) continue;
        c.code && alias[c.code] && (c.code = alias[c.code]);
        let used = 0;
        for (let a of c.allocs) {
          let p = pis.get(a.pi);
          if (!p) continue;
          if (p.cancelled) {
            p.lines.push({ rc: c, amt: a.amt, back: true });
            continue;
          }
          let cap = Math.max(0, pyR2(p.net - p.paid)), use = Math.min(a.amt, cap);
          use > pyEPS && (p.paid = pyR2(p.paid + use), used += use), p.lines.push({ rc: c, amt: use, over: a.amt - use > pyEPS ? pyR2(a.amt - use) : 0 });
        }
        c.left = pyR2(c.amount + (c.fee || 0) - used), c.left < pyEPS && (c.left = 0), c.code ? c.left > pyEPS && credit.set(c.code, [...credit.get(c.code) || [], c]) : pending.push(c);
      }
      let list = [...pis.values()];
      for (let p of list) {
        p.paid = pyR2(p.paid), p.out = p.cancelled ? 0 : Math.max(0, pyR2(p.net - p.paid));
        let st = p.cancelled ? "cancelled" : p.out <= pyEPS ? "paid" : p.paid > pyEPS ? "partial" : "unpaid";
        !p.cancelled && p.out > pyEPS && p.due && p.due < today && (st = "overdue"), p.status = st, p.days = p.due ? Ce(p.due, today) : null;
      }
      let custs = new Map();
      for (let p of list) custs.has(p.code) || custs.set(p.code, { code: p.code, name: p.cust });
      for (let m of master) alias[m.id] ? custs.has(alias[m.id]) && (custs.get(alias[m.id]).aliases = m.remitterAliases || []) : custs.has(m.id) || custs.set(m.id, { code: m.id, name: m.name, aliases: m.remitterAliases || [], masterOnly: true });
      for (let c of rc) !c.void && c.code && !custs.has(c.code) && custs.set(c.code, { code: c.code, name: c.cust || c.code });
      let open = list.filter((p) => p.out > pyEPS && p.booking), creditList = [...credit.entries()].map(([code, rcs]) => {
        var _a;
        return { code, name: ((_a = custs.get(code)) == null ? void 0 : _a.name) || code, cur: rcs[0].cur, amt: pyR2(rcs.reduce((s, c) => s + c.left, 0)), rcs };
      });
      return { pis, list, custs, open, overdue: open.filter((p) => p.status === "overdue"), due7: open.filter((p) => p.status !== "overdue" && p.days != null && p.days <= 7), later: open.filter((p) => p.status !== "overdue" && !(p.days != null && p.days <= 7)), noBooking: list.filter((p) => !p.booking && !p.cancelled && p.out > pyEPS), pending, credit: creditList, alias };
    }
    var pyCtx = (0, pyR.createContext)(null), pyUse = () => (0, pyR.useContext)(pyCtx);
    function pyProvider({ children: kids }) {
      let { data, user, toast } = de(), { t } = J(), demo = pyIsDemo(), [st, setSt] = (0, pyR.useState)({ loading: true, inv: [], rc: [], sent: {}, err: null }), today = ne(), ini = String((user == null ? void 0 : user.name) || "XX").split(/\s+/).map((w) => w[0] || "").join("").slice(0, 2).toUpperCase() || "XX";
      let load = (0, pyR.useCallback)(async () => {
        if (pyIsDemo()) {
          let d = pyDemoBuild(data);
          setSt((s) => ({ loading: false, err: null, sent: s.sent || {}, ...d }));
          return;
        }
        setSt((s) => ({ ...s, loading: true, err: null }));
        try {
          let d = await pyLoadSheets();
          setSt({ loading: false, err: null, ...d });
        } catch (e) {
          setSt((s) => ({ ...s, loading: false, err: Po(e).message }));
        }
      }, [data.orders.length, data.bookings.length]);
      (0, pyR.useEffect)(() => {
        load();
      }, [load]);
      let model = (0, pyR.useMemo)(() => pyModel(data, st.inv, st.rc, today), [data, st.inv, st.rc, today]);
      let log = async (rows) => {
        if (pyIsDemo() || !rows.length) return;
        try {
          await zo("append_values", { spreadsheetId: pyBOOK, range: `'${pyTabLog}'!A1`, values: rows });
        } catch {
        }
      };
      let saveRcs = async (changed, logRows) => {
        let all = st.rc.slice();
        for (let c of changed) {
          let i = all.findIndex((x) => x.id === c.id);
          i >= 0 ? all[i] = { ...all[i], ...c } : all.push(c);
        }
        pyModel(data, st.inv, all, today);
        let leftOf = (c) => {
          let x = all.find((y) => y.id === c.id);
          return c.void || !x ? 0 : x.left || 0;
        };
        if (pyIsDemo()) {
          setSt((s) => ({ ...s, rc: all })), pyDemoSave(all);
          return true;
        }
        try {
          let fresh = null;
          for (let c of changed) {
            let old = st.rc.find((x) => x.id === c.id);
            if (!(old && old.row)) {
              fresh || (fresh = new Set(pyVals(await zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A2:A5000` })).map((r) => r[0])));
              let oldId = c.id, m2 = c.id.match(/^(.*-)(\d+)$/), n2 = m2 ? Number(m2[2]) : 1;
              for (; fresh.has(c.id); ) n2++, c.id = (m2 ? m2[1] : c.id + "-") + String(n2).padStart(2, "0");
              fresh.add(c.id), oldId !== c.id && logRows.forEach((r) => r[1] === oldId && (r[1] = c.id));
            }
            let row = pyRcToRow({ ...c, at: Pe() }, leftOf(old ? c : { ...c, id: c.id }));
            old && old.row ? await zo("update_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A${old.row}:T${old.row}`, values: [row] }) : await zo("append_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A1`, values: [row] });
          }
          await log(logRows), await load();
          return true;
        } catch (e) {
          toast(t("pay.saveErr") + " " + Po(e).message, "err");
          return false;
        }
      };
      let saveInvoices = async (merged, logRows) => {
        if (pyIsDemo()) {
          setSt((s) => ({ ...s, inv: merged }));
          return true;
        }
        try {
          let rows = merged.map(pyInvToRow);
          for (let i = 0; i < rows.length; i += 1500) {
            let part = rows.slice(i, i + 1500);
            await zo("update_values", { spreadsheetId: pyBOOK, range: `'${pyTabInv}'!A${i + 2}:N${i + 1 + part.length}`, values: part });
          }
          await log(logRows), await load();
          return true;
        } catch (e) {
          toast(t("pay.saveErr") + " " + Po(e).message, "err");
          return false;
        }
      };
      let newId = (date, extra = []) => {
        let base = "RC" + date.replace(/-/g, "").slice(2) + "-" + ini + "-", used = new Set([...st.rc, ...extra].map((c) => c.id)), n = 1;
        for (; used.has(base + String(n).padStart(2, "0")); ) n++;
        return base + String(n).padStart(2, "0");
      };
      let markSent = async (d, sig, count) => {
        let v = { at: Pe(), by: user.name, sig };
        setSt((s) => ({ ...s, sent: { ...s.sent, [d]: v } }));
        await log([[v.at, pyRepKey(d), pySentWord, "", count + " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "", user.name, sig]]);
      };
      return pyX(pyCtx.Provider, { value: { ...st, model, load, saveRcs, saveInvoices, newId, markSent, demo, user, today, log, dataRef: data } }, kids);
    }
    function Yf() {
      return pyX(pyProvider, null, pyX(pyPage, null));
    }
    function pyPage() {
      let { params } = de(), { t } = J(), P = pyUse(), [cust, setCust] = (0, pyR.useState)(""), [modal, setModal] = (0, pyR.useState)(null), [imp, setImp] = (0, pyR.useState)(false), [rep, setRep] = (0, pyR.useState)(null);
      (0, pyR.useEffect)(() => {
        params.paymentTab === "report" && setRep({ date: P.today });
      }, [params.key]);
      (0, pyR.useEffect)(() => {
        if (!params.pi || P.loading) return;
        let p = P.model.pis.get(params.pi);
        p && setCust(p.code);
      }, [params.key, P.loading]);
      let openRc = (c) => c.code ? setCust(c.code) : setModal({ mode: "match", rc: c });
      let body = cust ? pyX(pyCustomer, { code: cust, onBack: () => setCust(""), onModal: setModal }) : pyF(pyX(St, { title: t("nav.payment"), actions: pyF(pyX(ie, { icon: "upload", kind: "ghost", id: "pay-imp", onClick: () => setImp(true) }, t("pay.import")), pyX(ie, { kind: "primary", icon: "plus", id: "pay-new", onClick: () => setModal({ mode: "new" }) }, t("pay.record"))) }), P.demo ? pyX(pyDemoTip, null) : P.err ? pyX(Nt, { kind: "err", title: t("pay.loadErr") }, P.err, " ", pyX("button", { type: "button", className: "linkbtn", onClick: P.load }, t("pay.retry"))) : null, pyX(pyOverview, { onPI: (p, open) => open ? setModal({ mode: "new", pi: p.pi }) : setCust(p.code) }), pyX(pyDay, { onOpenRc: openRc, onModal: setModal, onReport: (d) => setRep({ date: d }), onCust: setCust }), pyX(pySearch, { onCust: setCust, onOpenRc: openRc }));
      return pyX("div", { className: "page" }, body, modal && pyX(pyRecord, { ...modal, onClose: () => setModal(null) }), imp && pyX(pyImport, { onClose: () => setImp(false) }), rep && pyX(pyReport, { date0: rep.date, onClose: () => setRep(null) }));
    }
    function pyDemoTip() {
      let { t } = J(), { toast } = de(), P = pyUse(), M = P.model, tries = M.open.filter((p) => p.paid <= pyEPS).slice(0, 3);
      let reset = () => {
        try {
          localStorage.removeItem(pyDemoKey);
        } catch {
        }
        P.load(), toast(t("pay.demoReset"));
      };
      return pyX(Nt, { kind: "info", title: t("pay.demoT") }, t("pay.demoTry"), " ", tries.map((p, i) => pyX("b", { key: p.pi, className: "mono" }, (i ? ", " : "") + p.pi)), " ", pyX("button", { type: "button", className: "linkbtn", id: "pay-demo-reset", onClick: reset }, t("pay.demoResetBtn")));
    }
    function pyStatus({ p }) {
      let { t } = J();
      return p.status === "overdue" ? pyX(De, { status: "overdue", label: t("pay.lateN", { n: -p.days }) }) : pyX(De, { status: p.status, label: t("pay.st." + p.status) });
    }
    function pyBar({ p }) {
      let pct = p.net > pyEPS ? Math.max(0, Math.min(100, Math.round(p.paid / p.net * 100))) : 0;
      return pyX("div", { className: "py-bar", title: pct + "%" }, pyX("div", { className: "py-bar-t" }, pyX("i", { style: { width: pct + "%" }, className: pct >= 100 ? "full" : "" })), pyX("small", null, pct + "%"));
    }
    function pyDay({ onOpenRc, onModal, onReport, onCust }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), M = P.model, [d, setD] = (0, pyR.useState)(P.today), [showPend, setShowPend] = (0, pyR.useState)(false), [showCr, setShowCr] = (0, pyR.useState)(false), yest = $e(P.today, -1);
      let crTot = {};
      for (let c of M.credit) crTot[c.cur] = (crTot[c.cur] || 0) + c.amt;
      let dayRows = P.rc.filter((c) => !c.void && c.date === d).sort((a, b) => b.id.localeCompare(a.id)), oldPend = M.pending.filter((c) => c.date !== d), rows = showPend ? M.pending : dayRows;
      let thbNet = pyR2(dayRows.filter((c) => !pyIsFcd(data, c)).reduce((s, c) => s + c.amount * (c.cur === "USD" ? c.rate || 0 : 1), 0)), fcdUsd = pyR2(dayRows.filter((c) => pyIsFcd(data, c)).reduce((s, c) => s + c.amount, 0));
      let found = (c) => !c.code && c.hint && (M.pis.get(c.hint) || M.list.find((x) => x.ref && x.ref === c.hint));
      let matched = (c) => found(c) ? pyX("span", { className: "pos small" }, t("pay.piFound", { pi: found(c).pi })) : c.allocs.length ? pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi).join(", "), c.left > pyEPS && pyX("small", { className: "pos" }, " ", t("pay.carryN", { n: Se(c.left, 2) }))) : pyX("span", { className: "amber small" }, c.code ? t("pay.carryN", { n: Se(c.left || c.amount, 2) }) : t("pay.unknownWhose") + (c.hint ? " (" + c.hint + ")" : ""));
      let go = (n) => {
        setShowPend(false), setShowCr(false);
        let x = $e(d, n);
        x <= P.today && setD(x);
      };
      let pendTot = {};
      for (let c of M.pending) pendTot[c.cur] = (pendTot[c.cur] || 0) + (c.left || c.amount);
      let tot = (o) => Object.entries(o).map(([k, v]) => k + " " + Se(v, 2)).join(" + ");
      return pyX("section", { className: "py-sec-box" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, showPend ? t("pay.pendAll") : t("pay.dayH")), pyX("span", { className: "sp" }), !showPend && pyX("div", { className: "py-daynav" }, pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-prev", "aria-label": t("pay.prevDay"), onClick: () => go(-1) }, pyX(V, { name: "chevronLeft", size: 16 })), pyX(ht, { id: "day-date", value: d, onChange: (e) => {
        setShowPend(false), e.target.value && e.target.value <= P.today && setD(e.target.value);
      } }), d === P.today && pyX("span", { className: "muted small" }, t("pay.todayTag")), pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-next", "aria-label": t("pay.nextDay"), disabled: d >= P.today, onClick: () => go(1) }, pyX(V, { name: "chevronRight", size: 16 })))), !showPend && (M.pending.length > 0 || M.credit.length > 0) && pyX("div", { className: "py-queues" }, M.pending.length > 0 && pyX("button", { type: "button", className: "linkbtn", id: "day-pend", onClick: () => setShowPend(true) }, t("pay.pendLink", { n: M.pending.length, a: tot(pendTot) })), M.pending.length > 0 && M.credit.length > 0 && pyX("span", { className: "muted" }, "|"), M.credit.length > 0 && pyX("button", { type: "button", className: "linkbtn", id: "day-cr", "aria-expanded": showCr, onClick: () => setShowCr(!showCr) }, t("pay.crLink", { n: M.credit.length, a: tot(crTot) }))), !showPend && showCr && pyX(Je, { rowKey: (c) => c.code, rows: M.credit, onRow: (c) => onCust(c.code), cols: [{ key: "n", label: t("fields.customer"), className: "wrap", render: (c) => pyX("b", null, c.name) }, { key: "a", label: t("pay.col.credit"), align: "right", render: (c) => pyX("b", { className: "pos" }, Se(c.amt, 2) + " " + c.cur) }, { key: "f", label: t("pay.crFrom"), render: (c) => c.rcs.map((r) => fmtDate(r.date)).join(", ") }] }), pyX(Je, { rowKey: (c) => c.id, rows, onRow: onOpenRc, empty: P.loading ? t("pay.loading") : showPend ? t("pay.pendingEmpty") : t("pay.noMoneyDay"), cols: [...showPend ? [{ key: "d", label: t("payment.receivedDate"), render: (c) => fmtDate(c.date) }] : [], { key: "c", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || c.remitter), c.cust && pyX("small", { className: "d muted" }, c.remitter)) }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyX("b", null, pyMoney(c.cur, c.amount)) }, { key: "acc", label: t("pay.f.acc"), render: (c) => pyF(pyAccLbl(pyAcc(data, c.acc)), c.rate && !pyIsFcd(data, c) ? pyX("small", { className: "d muted" }, t("pay.f.rate") + " " + c.rate.toFixed(4)) : null) }, { key: "m", label: t("pay.cutBills"), className: "wrap", render: matched }, { key: "x", label: "", align: "right", render: (c) => pyX("button", { type: "button", className: "linkbtn", id: "day-act-" + c.id, onClick: (e) => {
        e.stopPropagation(), onModal(c.code ? { mode: "edit", rc: c } : { mode: "match", rc: c });
      } }, c.code ? t("common.edit") : t("pay.matchBtn")) }] }), !showPend && pyX("div", { className: "py-day-foot" }, pyX("span", null, t("pay.dayTotal"), ": ", pyX("b", null, "THB " + Se(thbNet, 2)), fcdUsd ? pyF(" \u00A0 ", t("pay.fcdIn"), " ", pyX("b", null, "USD " + Se(fcdUsd, 2))) : null), pyX("span", { className: "sp" }), pyX(ie, { icon: "printer", id: "day-rep", disabled: !dayRows.length, onClick: () => onReport(d) }, t("pay.printForAcc"))), showPend && pyX("button", { type: "button", className: "linkbtn", onClick: () => setShowPend(false) }, t("pay.backToDay")));
    }
    function pySearch({ onCust, onOpenRc }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), M = P.model, [q, setQ] = (0, pyR.useState)(""), qq = q.trim().toLowerCase(), num = pyNum(q);
      let custs = [], rcs = [];
      if (qq.length >= 2) {
        let hitCodes = new Set();
        for (let c of M.custs.values()) ((c.name || "").toLowerCase().includes(qq) || String(c.code).toLowerCase() === qq) && hitCodes.add(c.code);
        for (let p of M.list) (p.pi.includes(qq) || p.ref && p.ref.toLowerCase() === qq.padStart(4, "0")) && hitCodes.add(p.code);
        custs = [...hitCodes].slice(0, 20).map((code) => {
          let open = M.list.filter((p) => p.code === code && p.out > pyEPS && !p.cancelled), cr = M.credit.find((c) => c.code === code);
          return { code, name: (M.custs.get(code) || {}).name || code, n: open.length, out: open.reduce((s, p) => s + p.out, 0), cur: open[0] ? open[0].cur : "USD", credit: cr ? cr.amt : 0 };
        });
        rcs = P.rc.filter((c) => !c.void && ((c.remitter || "").toLowerCase().includes(qq) || c.id.toLowerCase().includes(qq) || num > 0 && Math.abs(c.amount - num) < 0.01)).slice(0, 20);
      }
      return pyX("section", { className: "py-sec-box" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, t("pay.searchH")), pyX("span", { className: "sp" }), pyX(Lt, { id: "pay-q", value: q, onChange: setQ, placeholder: t("pay.searchPh2") })), qq.length < 2 ? pyX("p", { className: "fine" }, t("pay.searchHelp")) : !custs.length && !rcs.length ? pyX("p", { className: "muted" }, t("pay.empty")) : pyF(custs.length > 0 && pyX(Je, { rowKey: (c) => c.code, rows: custs, onRow: (c) => onCust(c.code), cols: [{ key: "n", label: t("fields.customer"), className: "wrap", render: (c) => pyF(pyX("b", null, c.name), pyX("small", { className: "d muted mono" }, c.code)) }, { key: "o", label: t("pay.openBills"), align: "right", render: (c) => c.n ? t("pay.billsN", { n: c.n }) : pyX("span", { className: "muted" }, "\u2014") }, { key: "a", label: t("pay.col.out"), align: "right", render: (c) => c.out > pyEPS ? pyX("b", null, pyMoney(c.cur, c.out)) : pyX("span", { className: "muted" }, "0") }, { key: "cr", label: t("pay.carry"), align: "right", render: (c) => c.credit > pyEPS ? pyX("span", { className: "pos" }, Se(c.credit, 2)) : "" }] }), rcs.length > 0 && pyF(pyX("div", { className: "py-lb" }, t("pay.moneyFound")), pyX(Je, { rowKey: (c) => c.id, rows: rcs, onRow: onOpenRc, cols: [{ key: "d", label: t("payment.receivedDate"), render: (c) => fmtDate(c.date) }, { key: "r", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || c.remitter), c.cust && pyX("small", { className: "d muted" }, c.remitter)) }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyMoney(c.cur, c.amount) }, { key: "acc", label: t("pay.f.acc"), render: (c) => pyAccLbl(pyAcc(data, c.acc)) }] }))));
    }
    function pyCustomer({ code, onBack, onModal }) {
      let { t, fmtDate } = J(), { data, go } = de(), P = pyUse(), M = P.model, c = M.custs.get(code) || { code, name: code }, [openPI, setOpenPI] = (0, pyR.useState)(""), [cat, setCat] = (0, pyR.useState)("");
      let bills = M.list.filter((p) => p.code === code), open = bills.filter((p) => !p.cancelled && p.out > pyEPS).sort((a, b) => (a.due || a.date || "").localeCompare(b.due || b.date || "")), done = bills.filter((p) => p.cancelled || p.out <= pyEPS), rcs = P.rc.filter((r) => r.code === code && !r.void).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)), cr = M.credit.find((x) => x.code === code), outBy = {};
      for (let p of open) outBy[p.cur] = (outBy[p.cur] || 0) + p.out;
      let groups = { unpaid: [], partial: [], paid: [], cancelled: [] };
      for (let p of bills) groups[pyCat(p)].push(p);
      groups.paid.sort((a, b) => b.pi.localeCompare(a.pi)), groups.cancelled.sort((a, b) => b.pi.localeCompare(a.pi)), groups.unpaid = open.filter((p) => p.paid <= pyEPS), groups.partial = open.filter((p) => p.paid > pyEPS);
      let k0 = cat || ["unpaid", "partial", "paid", "cancelled"].find((k) => groups[k].length) || "unpaid", cur0 = (bills[0] || {}).cur || "USD";
      let gsum = (k) => pyR2(groups[k].reduce((s2, p) => s2 + (k === "paid" ? p.net : k === "cancelled" ? p.rows.filter((v) => v.amt > 0).reduce((a, v) => a + v.amt, 0) : p.out), 0));
      let tile = (k, amtKey, sign) => {
        let v = gsum(k);
        return pyX("button", { key: k, type: "button", id: "cu-t-" + k, className: Z("rd-card", "bc-" + k, k0 === k && "on"), "aria-pressed": k0 === k, onClick: () => {
          setCat(k), setOpenPI("");
        } }, pyX("span", { className: "rc-lbl" }, t("pay.ov." + k), k0 === k && pyX("span", { className: "rc-on" }, pyX(V, { name: "check", size: 12 }), t("booking.viewing"))), pyX("b", null, groups[k].length, pyX("small", { className: "py-pi-u" }, " PI")), pyX("small", { className: "py-tile-a" }, t("pay.ov." + amtKey), " ", pyX("b", { className: sign ? pySgnCls(sign * v) : "muted" }, sign ? pySgn(sign * v, cur0) : Se(v, 2) + " " + cur0)));
      };
      let lineRow = (p) => {
        let ag = pyAgr(p);
        return pyX("div", { className: "py-expand" }, p.rows.length > 1 && pyX("div", { className: "py-mini" }, p.rows.map((v) => pyX("div", { key: v.no }, pyX("span", { className: "mono" }, v.no), " ", pyX("span", { className: "muted" }, v.type), pyX("span", { className: "sp" }), pyMoney(v.cur, v.amt)))), ag && pyX("div", { className: "muted small" }, t("pay.r.agr"), " ", ag.toFixed(4)), p.lines.length === 0 ? pyX("div", { className: "muted small" }, t("tracking.noPayYet")) : p.lines.map((l) => {
          let dv = ag && l.rc.cur === "USD" && l.rc.rate && !pyIsFcd(data, l.rc) ? pyR2(l.amt * (l.rc.rate - ag)) : null;
          return pyX("div", { key: l.rc.id, className: "py-mini-row" }, pyX("span", null, fmtDate(l.rc.date)), pyX("span", { className: "muted" }, l.rc.remitter), pyX("span", { className: "sp" }), pyX("b", null, pyMoney(l.rc.cur, l.amt)), dv != null && pyX("small", { className: dv < 0 ? "neg" : "pos" }, " ", t("pay.diffBaht", { n: xl(dv, 2) })), l.back && pyX("small", { className: "amber" }, " ", t("pay.toCredit")), l.over > 0 && pyX("small", { className: "pos" }, " ", t("pay.overToCredit", { n: Se(l.over, 2) })));
        }), p.booking && pyX("button", { type: "button", className: "linkbtn small", onClick: () => go("tracking", { booking: p.booking.bookingNo }) }, t("shipment.viewTracking")));
      };
      let isOpen = k0 === "unpaid" || k0 === "partial";
      let billTable = (rows, id) => pyX("table", { className: "tbl py-ct", id }, pyX("thead", null, pyX("tr", null, pyX("th", null, "PI / REF"), pyX("th", null, t("pay.d.date")), pyX("th", { className: "r" }, t("pay.ov.colAmt")), k0 !== "unpaid" && k0 !== "cancelled" && pyX("th", { className: "r" }, t("pay.ov.colPaid")), isOpen && pyX("th", { className: "r" }, t("pay.col.out")), isOpen && pyX("th", null, t("pay.col.due")), isOpen && pyX("th", null))), pyX("tbody", null, rows.map((p) => pyX(pyJ.Fragment, { key: p.pi }, pyX("tr", { className: "clickable", onClick: () => setOpenPI(openPI === p.pi ? "" : p.pi) }, pyX("td", null, pyX(V, { name: openPI === p.pi ? "chevronDown" : "chevronRight", size: 14 }), " ", pyX("b", { className: "mono" }, p.pi), p.ref && pyX("small", { className: "muted mono" }, " / " + p.ref)), pyX("td", null, fmtDate(p.date)), pyX("td", { className: "r num" }, Se(k0 === "cancelled" ? p.rows.filter((v) => v.amt > 0).reduce((a, v) => a + v.amt, 0) : p.net, 2) + " " + p.cur, p.cnAmt < -pyEPS && k0 !== "cancelled" && pyX("small", { className: "d neg" }, t("pay.ov.cn", { n: pySgn(p.cnAmt) }))), k0 !== "unpaid" && k0 !== "cancelled" && pyX("td", { className: "r num pos" }, pySgn(p.paid, p.cur)), isOpen && pyX("td", { className: "r num" }, pyX("b", { className: "neg" }, pySgn(-p.out, p.cur))), isOpen && pyX("td", null, p.due ? pyF(fmtDate(p.due), pyX("small", { className: Z("d", p.days < 0 ? "neg" : p.days <= 7 ? "amber" : "muted") }, p.days < 0 ? t("pay.lateN", { n: -p.days }) : p.days === 0 ? t("pay.dueToday") : t("pay.inN", { n: p.days }))) : pyX("span", { className: "muted" }, "\u2014")), isOpen && pyX("td", { className: "r" }, pyX("button", { type: "button", className: "linkbtn", id: "cu-pay-" + p.pi, onClick: (e) => {
        e.stopPropagation(), onModal({ mode: "new", code, pi: p.pi });
      } }, t("pay.payThis")))), openPI === p.pi && pyX("tr", { className: "py-xrow" }, pyX("td", { colSpan: 7 }, lineRow(p)))))));
      return pyF(pyX("button", { type: "button", className: "linkbtn py-back", id: "cu-back", onClick: onBack }, pyX(V, { name: "arrowLeft", size: 15 }), " ", t("nav.payment")), pyX("div", { className: "py-cu-h" }, pyX("div", null, pyX("h2", null, c.name), pyX("span", { className: "muted mono" }, t("pay.code", { c: c.code }))), pyX("span", { className: "sp" }), pyX(ie, { kind: "primary", icon: "plus", id: "cu-rec", onClick: () => onModal({ mode: "new", code }) }, t("pay.record"))), pyX("div", { className: "rd-cards py-tiles has-on" }, tile("unpaid", "amtUnpaid", -1), tile("partial", "amtPartial", -1), tile("paid", "amtPaid", 1), tile("cancelled", "amtCancel", 0)), cr && pyX("div", { className: "py-queues py-cu-cr" }, pyX("span", null, t("pay.carry"), " ", pyX("b", { className: "pos" }, pySgn(cr.amt, cr.cur))), pyX("button", { type: "button", className: "linkbtn", id: "cu-usecr", onClick: () => onModal({ mode: "credit", code }) }, t("pay.useForBill"))), pyX("section", { className: "py-sec-box" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, t("pay.ov." + k0), " (" + groups[k0].length + ")")), groups[k0].length ? billTable(groups[k0], "cu-bills") : pyX("p", { className: "muted" }, t("pay.empty")), pyX("p", { className: "fine" }, t("pay.cuRowHelp"))), pyX("section", { className: "py-sec-box" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, t("pay.receivedFrom", { n: rcs.length }))), rcs.length ? pyX(Je, { rowKey: (r) => r.id, rows: rcs, onRow: (r) => onModal({ mode: "edit", rc: r }), cols: [{ key: "d", label: t("payment.receivedDate"), render: (r) => fmtDate(r.date) }, { key: "r", label: t("pay.f.remitter"), className: "wrap", render: (r) => r.remitter }, { key: "a", label: t("pay.col.amount"), align: "right", render: (r) => pyX("b", { className: "pos num" }, pySgn(r.amount, r.cur)) }, { key: "acc", label: t("pay.f.acc"), render: (r) => pyF(pyAccLbl(pyAcc(data, r.acc)), r.rate && !pyIsFcd(data, r) ? pyX("small", { className: "d muted" }, t("pay.f.rate") + " " + r.rate.toFixed(4)) : null) }, { key: "m", label: t("pay.cutBills"), className: "wrap", render: (r) => pyF(pyX("span", { className: "mono small" }, r.allocs.map((a2) => a2.pi + " (" + Se(a2.amt, 2) + ")").join(", ") || "\u2014"), r.left > pyEPS && pyX("small", { className: "d pos" }, t("pay.carryN", { n: Se(r.left, 2) }))) }, { key: "x", label: "", align: "right", render: (r) => pyX("button", { type: "button", className: "linkbtn", id: "cu-ed-" + r.id }, t("pay.viewEdit")) }] }) : pyX("p", { className: "muted" }, t("tracking.noPayYet"))));
    }
    function pySuggest(M, rc, text) {
      let s = String(text || "").toUpperCase().replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
      if (!s) return [];
      let score = new Map(), words = s.split(" ").filter((w) => w.length > 2 && !["LTD", "CO", "THE", "AND", "INC", "LLC", "CORP", "COMPANY", "LIMITED", "TRADING"].includes(w));
      for (let c of M.custs.values()) {
        let n = String(c.name || "").toUpperCase().replace(/[^A-Z0-9 ]/g, " ");
        if (!n.trim()) continue;
        let w = n.split(/\s+/).filter((x) => x.length > 2), hit = words.filter((x) => w.includes(x)).length, sc = n.includes(s) || s.includes(n.trim()) ? 1 : w.length ? hit / Math.max(2, Math.min(w.length, words.length || 1)) : 0;
        sc >= 0.5 && score.set(c.code, Math.max(score.get(c.code) || 0, sc));
      }
      let ns = pyNorm(s);
      for (let c of M.custs.values()) (c.aliases || []).some((a) => pyNorm(a) && (ns.includes(pyNorm(a)) || pyNorm(a).includes(ns))) && score.set(c.code, 1.2);
      for (let c of rc) !c.void && c.code && c.remitter && c.remitter.toUpperCase() === s && score.set(c.code, 1.1);
      return [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([code]) => M.custs.get(code)).filter(Boolean);
    }
