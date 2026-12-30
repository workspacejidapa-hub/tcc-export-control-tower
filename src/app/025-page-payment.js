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
      return { inv: pyVals(a).filter((r) => r[0]).map(pyRowToInv), rc: pyVals(b).map(pyRowToRc).filter((x) => x.id), sent: pySentFromLog(pyVals(c)), edits: pyEditsFromLog(pyVals(c)) };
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
    var pyEditWord = "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19";
    function pyEditsFromLog(rows) {
      let m = {};
      for (let r of rows) r[2] === pyEditWord && r[1] && (m[r[1]] = [...m[r[1]] || [], { at: r[0], by: r[6], before: r[3] || "", after: r[4] || "" }]);
      return m;
    }
    function pyEditDiff(before, after) {
      let a = String(before).split(" | "), b = String(after).split(" | "), out = [], strip = (x) => String(x || "").replace(/^(rate|fee|acc|ref) /, "");
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (i >= a.length || i >= b.length) continue;
        let x = strip(a[i]), y = strip(b[i]);
        x !== y && out.push({ f: i, a: x, b: y });
      }
      return out;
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
        if (!v.main || v.main === "?") continue;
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
      let { data, user, toast } = de(), { t } = J(), demo = pyIsDemo(), [st, setSt] = (0, pyR.useState)({ loading: true, inv: [], rc: [], sent: {}, edits: {}, err: null }), today = ne(), ini = String((user == null ? void 0 : user.name) || "XX").split(/\s+/).map((w) => w[0] || "").join("").slice(0, 2).toUpperCase() || "XX";
      let load = (0, pyR.useCallback)(async () => {
        if (pyIsDemo()) {
          let d = pyDemoBuild(data);
          setSt((s) => ({ loading: false, err: null, sent: s.sent || {}, edits: s.edits || {}, ...d }));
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
        if (!rows.length) return;
        if (pyIsDemo()) {
          let ed = rows.filter((r) => r[2] === pyEditWord);
          ed.length && setSt((s) => {
            let m = { ...s.edits || {} };
            for (let r of ed) m[r[1]] = [...m[r[1]] || [], { at: r[0], by: r[6], before: r[3] || "", after: r[4] || "" }];
            return { ...s, edits: m };
          });
          return;
        }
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
          setSt((s) => ({ ...s, rc: all })), pyDemoSave(all), await log(logRows);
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
