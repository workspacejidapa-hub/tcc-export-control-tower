    var pyR = ee(tt());
    var pyJ = ee(ve());
    var pyX = (t, p, ...k) => (0, pyJ.jsx)(t, { ...p || {}, children: k.length <= 1 ? k[0] : k });
    var pyF = (...k) => pyX(pyJ.Fragment, null, ...k);
    var pyBOOK = "16VcXyRFuYdJcqhsXm8aT1PZPJNjt7Jg0HRpSTYluGq0", pyURL = "https://docs.google.com/spreadsheets/d/" + pyBOOK + "/edit", pyTabInv = "Invoice", pyTabRc = "\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyTabLog = "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E1B\u0E25\u0E07", pyEPS = 5e-3, pyDemoKey = "tcc-ect-pay-demo";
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
      return { row: i + 2, id: r[0], date: r[1], remitter: r[2], code: r[3], cur: r[4] || "USD", amount: pyNum(r[5]), rate: r[6] ? pyNum(r[6]) : null, hint: r[7], allocs: pyParseAllocs(r[8]), fee: pyNum(r[10]), by: r[12], note: r[13], at: r[14], cust: r[15], void: r[16] === "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", voidReason: r[17] || "", acc: r[18] || "" };
    }
    var pyRcToRow = (c, credit) => [c.id, c.date, c.remitter, c.code || "", c.cur, c.amount, c.rate == null ? "" : c.rate, c.hint || "", c.allocs.map((a) => a.pi + "=" + pyR2(a.amt)).join("; "), pyR2(c.allocs.reduce((s, a) => s + a.amt, 0)), c.fee || 0, pyR2(credit), c.by || "", c.note || "", c.at || "", c.cust || "", c.void ? "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01" : "", c.voidReason || "", c.acc || ""];
    async function pyLoadSheets() {
      let [a, b] = await Promise.all([zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabInv}'!A2:N12000` }), zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A2:S5000` })]);
      return { inv: pyVals(a).filter((r) => r[0]).map(pyRowToInv), rc: pyVals(b).map(pyRowToRc).filter((c) => c.id) };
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
      return { inv, rc: (saved == null ? void 0 : saved.rc) || [] };
    }
    var pyDemoSave = (rc) => {
      try {
        localStorage.setItem(pyDemoKey, JSON.stringify({ rc }));
      } catch {
      }
    };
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
      let credit = new Map(), pending = [];
      for (let c of rc) {
        if (c.void) continue;
        let used = 0;
        for (let a of c.allocs) {
          let p = pis.get(a.pi);
          p && !p.cancelled ? (p.paid += a.amt, used += a.amt, p.lines.push({ rc: c, amt: a.amt })) : p && p.lines.push({ rc: c, amt: a.amt, back: true });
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
      for (let c of rc) !c.void && c.code && !custs.has(c.code) && custs.set(c.code, { code: c.code, name: c.cust || c.code });
      let open = list.filter((p) => p.out > pyEPS && p.booking), creditList = [...credit.entries()].map(([code, rcs]) => {
        var _a;
        return { code, name: ((_a = custs.get(code)) == null ? void 0 : _a.name) || code, cur: rcs[0].cur, amt: pyR2(rcs.reduce((s, c) => s + c.left, 0)), rcs };
      });
      return { pis, list, custs, open, overdue: open.filter((p) => p.status === "overdue"), due7: open.filter((p) => p.status !== "overdue" && p.days != null && p.days <= 7), later: open.filter((p) => p.status !== "overdue" && !(p.days != null && p.days <= 7)), noBooking: list.filter((p) => !p.booking && !p.cancelled && p.out > pyEPS), pending, credit: creditList };
    }
    var pyCtx = (0, pyR.createContext)(null), pyUse = () => (0, pyR.useContext)(pyCtx);
    function pyProvider({ children: kids }) {
      let { data, user, toast } = de(), { t } = J(), demo = pyIsDemo(), [st, setSt] = (0, pyR.useState)({ loading: true, inv: [], rc: [], err: null }), today = ne();
      let load = (0, pyR.useCallback)(async () => {
        if (pyIsDemo()) {
          let d = pyDemoBuild(data);
          setSt({ loading: false, err: null, ...d });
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
        let m = pyModel(data, st.inv, all, today), leftOf = (c) => {
          let u = 0;
          for (let a of c.allocs) {
            let p = m.pis.get(a.pi);
            p && !p.cancelled && (u += a.amt);
          }
          return c.void ? 0 : Math.max(0, pyR2(c.amount + (c.fee || 0) - u));
        };
        if (pyIsDemo()) {
          setSt((s) => ({ ...s, rc: all })), pyDemoSave(all);
          return true;
        }
        try {
          for (let c of changed) {
            let old = st.rc.find((x) => x.id === c.id), row = pyRcToRow({ ...c, at: Pe() }, leftOf(c));
            old && old.row ? await zo("update_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A${old.row}:S${old.row}`, values: [row] }) : await zo("append_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A1`, values: [row] });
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
        let base = "RC" + date.replace(/-/g, "").slice(2), n = [...st.rc, ...extra].filter((c) => c.id.startsWith(base)).length + 1;
        return base + "-" + String(n).padStart(2, "0");
      };
      return pyX(pyCtx.Provider, { value: { ...st, model, load, saveRcs, saveInvoices, newId, demo, user, today, log, dataRef: data } }, kids);
    }
    function Yf() {
      return pyX(pyProvider, null, pyX(pyPage, null));
    }
    function pyPage() {
      let { params } = de(), { t } = J(), P = pyUse(), [view, setView] = (0, pyR.useState)(params.paymentTab === "report" ? "report" : "list"), [modal, setModal] = (0, pyR.useState)(null), [open, setOpen] = (0, pyR.useState)(params.pi || ""), [imp, setImp] = (0, pyR.useState)(false);
      (0, pyR.useEffect)(() => {
        setView(params.paymentTab === "report" ? "report" : "list"), setOpen(params.pi || "");
      }, [params.key]);
      if (view === "report") return pyX("div", { className: "page" }, pyX(va, { to: t("nav.payment"), onBack: () => setView("list"), current: t("payment.tabReport") }), pyX(pyReport, null));
      return pyX("div", { className: "page" }, pyX(St, { title: t("nav.payment"), actions: pyF(pyX(ie, { icon: "printer", id: "pay-rep", onClick: () => setView("report") }, t("payment.tabReport")), pyX(ie, { icon: "upload", id: "pay-imp", onClick: () => setImp(true) }, t("pay.import")), pyX(ie, { kind: "primary", icon: "plus", id: "pay-new", onClick: () => setModal({ mode: "new" }) }, t("pay.record"))) }), P.demo ? null : P.err ? pyX(Nt, { kind: "err", title: t("pay.loadErr") }, P.err, " ", pyX("button", { type: "button", className: "linkbtn", onClick: P.load }, t("pay.retry"))) : null, pyX(pyList, { onOpen: setOpen, onModal: setModal }), open && pyX(pyDrawer, { pi: open, onClose: () => setOpen(""), onModal: setModal }), modal && pyX(pyRecord, { ...modal, onClose: () => setModal(null) }), imp && pyX(pyImport, { onClose: () => setImp(false) }));
    }
    function pyStatus({ p }) {
      let { t } = J();
      return p.status === "overdue" ? pyX(De, { status: "overdue", label: t("pay.lateN", { n: -p.days }) }) : pyX(De, { status: p.status, label: t("pay.st." + p.status) });
    }
    function pyDue({ p }) {
      let { t, fmtDate } = J();
      return p.due ? pyX("span", { className: Z("nw", p.status === "overdue" && "neg") }, fmtDate(p.due), p.dueEst && pyX("small", { className: "muted" }, " ", t("shipment.est"))) : pyX("span", { className: "muted small" }, p.booking ? "\u2014" : t("pay.noBooking"));
    }
    function pyList({ onOpen, onModal }) {
      let { t, fmtDate } = J(), P = pyUse(), M = P.model, [card, setCard] = (0, pyR.useState)(""), [q, setQ] = (0, pyR.useState)(""), [flt, setFlt] = (0, pyR.useState)("open");
      let [tab, setTab] = (0, pyR.useState)("inv"), [rcOpen, setRcOpen] = (0, pyR.useState)(""), sumBy = (arr, f2) => {
        let m = {};
        for (let x of arr) m[x.cur] = (m[x.cur] || 0) + f2(x);
        return Object.entries(m).filter(([, v]) => v > pyEPS).sort().map(([c, v]) => c + " " + Se(v, 0));
      }, cards = [{ k: "overdue", n: M.overdue.length, c: "rc-late", s: sumBy(M.overdue, (p) => p.out) }, { k: "due7", n: M.due7.length, c: "rc-warn", s: sumBy(M.due7, (p) => p.out) }, { k: "later", n: M.later.length, c: "rc-ok", s: sumBy(M.later, (p) => p.out) }, { k: "pending", n: M.pending.length, c: "pyc-pend", s: sumBy(M.pending, (c) => c.left || c.amount) }, { k: "credit", n: M.credit.length, c: "pyc-cred", s: sumBy(M.credit, (c) => c.amt) }];
      let qq = q.trim().toLowerCase(), hit = (p) => !qq || [p.pi, p.ref, p.cust, p.code].some((x) => x && String(x).toLowerCase().includes(qq));
      let rows = card === "overdue" || card === "due7" || card === "later" ? M[card] : flt === "open" ? M.open : flt === "nobk" ? M.noBooking : flt === "paid" ? M.list.filter((p) => p.status === "paid") : flt === "cancelled" ? M.list.filter((p) => p.status === "cancelled") : M.list;
      rows = rows.filter(hit);
      let head = pyX("div", { className: "rd-cards rd-cards5 bk-cards" }, cards.map((c) => pyX("button", { key: c.k, type: "button", id: "pay-c-" + c.k, className: Z("rd-card", c.c, card === c.k && "on"), "aria-pressed": card === c.k, onClick: () => setCard(card === c.k ? "" : c.k) }, pyX("span", { className: "rc-lbl" }, t("pay.k." + c.k)), pyX("b", null, P.loading ? "\u2026" : c.n), !P.loading && c.s.map((x) => pyX("small", { key: x, className: "py-camt" }, x)))));
      let rcDrawer = rcOpen && pyX(pyRcDrawer, { id: rcOpen, onClose: () => setRcOpen(""), onModal, onOpenPI: (pi) => {
        setRcOpen(""), onOpen(pi);
      } });
      if (card === "pending" || card === "credit") return pyF(head, card === "pending" ? pyX(pyPendingTable, { onModal }) : pyX(pyCreditTable, { onModal }), rcDrawer);
      let tabs = pyX(jc, { tabs: [{ id: "inv", label: t("pay.tab.inv") }, { id: "rc", label: t("pay.tab.rc"), count: P.rc.filter((c) => !c.void).length }], value: tab, onChange: setTab });
      if (tab === "rc") return pyF(head, tabs, pyX(pyRcList, { onOpenRc: setRcOpen }), rcDrawer);
      let rcHits = qq && rows.length === 0 ? P.rc.filter((c) => [c.id, c.remitter, c.cust, String(c.amount), ...c.allocs.map((a) => a.pi)].some((x) => x && String(x).toLowerCase().includes(qq))).length : 0;
      let tb = pyX("div", { className: "toolbar bk-tb" }, card ? pyX("h3", { className: "bk-lt" }, t("pay.k." + card)) : pyX(xe, { id: "pay-f", className: "wide-select", value: flt, onChange: setFlt, options: [{ value: "open", label: t("pay.f.open") + " (" + M.open.length + ")" }, { value: "paid", label: t("pay.f.paid") }, { value: "cancelled", label: t("pay.f.cancelled") }, { value: "nobk", label: t("pay.f.nobk") + " (" + M.noBooking.length + ")" }, { value: "all", label: t("pay.f.all") }] }), pyX("span", { className: "count" }, t("common.records", { n: rows.length })), pyX("span", { className: "sp" }), pyX(Lt, { id: "pay-q", value: q, onChange: setQ, placeholder: t("pay.searchPh") }));
      return pyF(head, card ? null : tabs, tb, rcHits > 0 && pyX("button", { type: "button", className: "notice", id: "pay-rc-hit", onClick: () => setTab("rc") }, pyX(V, { name: "info", size: 16 }), pyX("span", null, t("pay.rcHit", { n: rcHits })), pyX(V, { name: "arrowRight", size: 15 })), rcDrawer, pyX(Je, { rowKey: (p) => p.pi, rows: rows.slice(0, 400), onRow: (p) => onOpen(p.pi), initialSort: { key: "due", dir: 1 }, empty: P.loading ? t("pay.loading") : t("pay.empty"), cols: [{ key: "pi", label: "Invoice / PI", render: (p) => pyX("span", { className: "mono key-cell" }, p.pi), sort: (p) => p.pi }, { key: "ref", label: "REF", render: (p) => pyX("span", { className: "mono" }, p.ref || "\u2014"), sort: (p) => p.ref || "" }, { key: "c", label: t("fields.customer"), className: "wrap", render: (p) => p.cust, sort: (p) => p.cust || "" }, { key: "amt", label: t("pay.col.amt"), align: "right", render: (p) => pyMoney(p.cur, p.net), sort: (p) => p.net }, { key: "out", label: t("pay.col.out"), align: "right", render: (p) => p.out > pyEPS ? pyX("b", null, pyMoney(p.cur, p.out)) : pyX("span", { className: "muted" }, "0"), sort: (p) => p.out }, { key: "due", label: t("pay.col.due"), render: (p) => pyX(pyDue, { p }), sort: (p) => p.due || "9999" }, { key: "s", label: t("fields.status"), render: (p) => pyX(pyStatus, { p }), sort: (p) => p.status }] }), rows.length > 400 && pyX("p", { className: "fine" }, t("pay.more400", { n: rows.length })));
    }
    function pyRcList({ onOpenRc }) {
      let { t, fmtDate } = J(), P = pyUse(), [q, setQ] = (0, pyR.useState)(""), [st, setSt] = (0, pyR.useState)("active"), qq = q.trim().toLowerCase();
      let rows = P.rc.filter((c) => st === "all" || (st === "void" ? c.void : !c.void)).filter((c) => !qq || [c.id, c.remitter, c.cust, c.code, c.hint, String(c.amount), Se(c.amount, 2), ...c.allocs.map((a) => a.pi)].some((x) => x && String(x).toLowerCase().includes(qq)));
      let stOf = (c) => c.void ? pyX(De, { status: "cancelled", label: t("pay.rcSt.void") }) : !c.code ? pyX(De, { status: "pendingPI", label: t("pay.k.pending") }) : c.left > pyEPS ? pyX(De, { status: "partiallyAllocated", label: t("pay.rcSt.credit", { n: Se(c.left, 2) }) }) : pyX(De, { status: "allocated", label: t("pay.rcSt.done") });
      return pyF(pyX("div", { className: "toolbar bk-tb" }, pyX(xe, { id: "rc-st", className: "wide-select", value: st, onChange: setSt, options: [{ value: "active", label: t("pay.rcSt.active") }, { value: "void", label: t("pay.rcSt.void") }, { value: "all", label: t("pay.f.all") }] }), pyX("span", { className: "count" }, t("common.records", { n: rows.length })), pyX("span", { className: "sp" }), pyX(Lt, { id: "rc-q", value: q, onChange: setQ, placeholder: t("pay.rcSearchPh") })), pyX(Je, { rowKey: (c) => c.id, rows: rows.slice(0, 400), onRow: (c) => onOpenRc(c.id), initialSort: { key: "d", dir: -1 }, empty: P.loading ? t("pay.loading") : t("pay.empty"), rowClass: (c) => c.void ? "py-void" : "", cols: [{ key: "d", label: t("payment.receivedDate"), className: "nw", render: (c) => fmtDate(c.date), sort: (c) => c.date + c.id }, { key: "id", label: t("pay.col.rc"), render: (c) => pyX("span", { className: "mono" }, c.id), sort: (c) => c.id }, { key: "r", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || "\u2014"), pyX("small", { className: "d muted" }, c.remitter)), sort: (c) => c.cust || c.remitter }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyMoney(c.cur, c.amount), sort: (c) => c.amount }, { key: "acc", label: t("pay.f.acc"), render: (c) => pyAccLbl(pyAcc(P.dataRef, c.acc)) }, { key: "rt", label: t("pay.r.act"), align: "right", render: (c) => c.rate ? c.rate.toFixed(4) : pyX("span", { className: "muted" }, "\u2014") }, { key: "pi", label: t("pay.col.matched"), className: "wrap", render: (c) => pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi).join(", ") || "\u2014") }, { key: "s", label: t("fields.status"), render: stOf }] }));
    }
    function pyRcDrawer({ id, onClose, onModal, onOpenPI }) {
      let { t, fmtDate, fmtDateTime } = J(), { toast } = de(), P = pyUse(), c = P.rc.find((x) => x.id === id), [ask, setAsk] = (0, pyR.useState)(false), [why, setWhy] = (0, pyR.useState)(""), [err, setErr] = (0, pyR.useState)(""), [busy, setBusy] = (0, pyR.useState)(false);
      if (!c) return null;
      let doVoid = async () => {
        if (why.trim().length < 3) return setErr(t("pay.voidWhyReq"));
        setBusy(true);
        let ok = await P.saveRcs([{ ...c, void: true, voidReason: why.trim() }], [[Pe(), c.id, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(c), "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", "", P.user.name, why.trim()]]);
        setBusy(false), ok && (toast(t("pay.voided")), setAsk(false));
      };
      let row = (l, v) => pyX("div", { className: "py-kv" }, pyX("span", null, l), pyX("b", null, v));
      return pyX(Ho, { open: true, onClose, title: pyX("span", { className: "mono" }, c.id), sub: null }, pyX("div", { className: "py-cust" }, pyX("b", null, c.cust || t("pay.k.pending")), c.void && pyX(De, { status: "cancelled", label: t("pay.rcSt.void") })), c.void && pyX(Nt, { kind: "warn", title: t("pay.rcSt.void") }, c.voidReason), pyX("div", { className: "py-kvs" }, row(t("payment.receivedDate"), fmtDate(c.date)), row(t("fields.remitter"), c.remitter), row(t("pay.col.amount"), pyMoney(c.cur, c.amount)), row(t("pay.f.acc"), pyAccLbl(pyAcc(P.dataRef, c.acc))), row(t("pay.r.act"), c.rate ? c.rate.toFixed(4) : "\u2014"), row(t("pay.fee"), c.fee ? pyMoney(c.cur, c.fee) : "\u2014"), c.hint && row(t("pay.f.hint"), c.hint), c.note && row(t("fields.note"), c.note), row(t("pay.by"), (c.by || "\u2014") + (c.at ? ", " + fmtDateTime(c.at) : ""))), pyX("h4", { className: "mini-h" }, t("pay.col.matched")), c.allocs.length === 0 ? pyX("p", { className: "muted" }, t("pay.noAlloc")) : pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, "Invoice / REF"), pyX("th", { className: "r" }, t("pay.r.cut")))), pyX("tbody", null, c.allocs.map((a) => {
        var _a;
        return pyX("tr", { key: a.pi }, pyX("td", null, pyX("button", { type: "button", className: "linkbtn mono", onClick: () => onOpenPI(a.pi) }, a.pi), ((_a = P.model.pis.get(a.pi)) == null ? void 0 : _a.ref) && pyX("small", { className: "muted mono" }, " / " + P.model.pis.get(a.pi).ref)), pyX("td", { className: "r" }, pyMoney(c.cur, a.amt)));
      }))), !c.void && c.left > pyEPS && pyX("p", { className: "fine" }, t(c.code ? "pay.leftIsCredit" : "pay.leftIsPending", { n: pyMoney(c.cur, c.left) })), !c.void && pyX("div", { className: "py-acts" }, pyX(ie, { icon: "pencil", id: "rd-edit", onClick: () => {
        onClose(), onModal({ mode: "edit", rc: c });
      } }, t("common.edit")), !ask && pyX(ie, { icon: "x", kind: "ghost", id: "rd-void", onClick: () => setAsk(true) }, t("pay.void"))), ask && pyX("div", { className: "py-void-box" }, pyX($, { label: t("pay.voidWhy"), error: err }, pyX("input", { id: "rd-why", value: why, onChange: (e) => {
        setWhy(e.target.value), setErr("");
      }, placeholder: t("pay.voidWhyPh") })), pyX("p", { className: "fine" }, t("pay.voidHelp")), pyX("div", { className: "py-acts" }, pyX(ie, { onClick: () => setAsk(false) }, t("common.cancel")), pyX(ie, { kind: "danger", icon: "x", id: "rd-void-ok", disabled: busy, onClick: doVoid }, t("pay.voidOk")))));
    }
    function pyPendingTable({ onModal }) {
      let { t, fmtDate } = J(), M = pyUse().model;
      return pyF(pyX("p", { className: "fine" }, t("pay.pendingHelp")), pyX(Je, { rowKey: (c) => c.id, rows: M.pending, onRow: (c) => onModal({ mode: "match", rc: c }), empty: t("pay.pendingEmpty"), initialSort: { key: "d", dir: -1 }, cols: [{ key: "d", label: t("payment.receivedDate"), render: (c) => fmtDate(c.date), sort: (c) => c.date }, { key: "id", label: t("pay.col.rc"), render: (c) => pyX("span", { className: "mono" }, c.id) }, { key: "r", label: t("fields.remitter"), className: "wrap", render: (c) => pyX("b", null, c.remitter) }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyMoney(c.cur, c.amount), sort: (c) => c.amount }, { key: "h", label: t("pay.f.hint"), render: (c) => c.hint || pyX("span", { className: "muted" }, "\u2014") }] }));
    }
    function pyCreditTable({ onModal }) {
      let { t } = J(), M = pyUse().model;
      return pyF(pyX("p", { className: "fine" }, t("pay.creditHelp")), pyX(Je, { rowKey: (c) => c.code, rows: M.credit, onRow: (c) => onModal({ mode: "credit", code: c.code }), empty: t("pay.creditEmpty"), initialSort: { key: "a", dir: -1 }, cols: [{ key: "c", label: t("fields.customer"), className: "wrap", render: (c) => pyX("b", null, c.name), sort: (c) => c.name }, { key: "a", label: t("pay.col.credit"), align: "right", render: (c) => pyMoney(c.cur, c.amt), sort: (c) => c.amt }, { key: "n", label: t("pay.col.fromRc"), render: (c) => pyX("span", { className: "mono small" }, c.rcs.map((r) => r.id).join(", ")) }, { key: "o", label: t("pay.col.openInv"), align: "right", render: (c) => M.open.filter((p) => p.code === c.code).length }] }));
    }
    function pyDrawer({ pi, onClose, onModal }) {
      let { t, fmtDate } = J(), { go, toast } = de(), P = pyUse(), p = P.model.pis.get(pi), [mv, setMv] = (0, pyR.useState)(null), [busy, setBusy] = (0, pyR.useState)(false);
      if (!p) return P.loading ? null : pyX(Ho, { open: true, title: pi, onClose }, pyX("p", { className: "muted" }, t("pay.notInFile")));
      let targets = P.model.open.filter((x) => x.code === p.code && x.pi !== p.pi).concat(P.model.noBooking.filter((x) => x.code === p.code && x.pi !== p.pi));
      let doMove = async (line, to) => {
        setBusy(true);
        let c = line.rc, allocs = c.allocs.map((a) => ({ ...a })), i = allocs.findIndex((a) => a.pi === p.pi);
        if (i < 0) return setBusy(false);
        let amt = allocs[i].amt;
        allocs.splice(i, 1);
        let target = to ? P.model.pis.get(to) : null, put = target ? Math.min(amt, target.out) : 0;
        if (put > pyEPS) {
          let j = allocs.findIndex((a) => a.pi === to);
          j >= 0 ? allocs[j].amt = pyR2(allocs[j].amt + put) : allocs.push({ pi: to, amt: pyR2(put) });
        }
        let ok = await P.saveRcs([{ ...c, allocs }], [[Pe(), c.id, to ? "\u0E22\u0E49\u0E32\u0E22\u0E40\u0E07\u0E34\u0E19\u0E44\u0E1B PI \u0E2D\u0E37\u0E48\u0E19" : "\u0E04\u0E37\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E34\u0E19\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D", p.pi + "=" + amt, to ? to + "=" + pyR2(put) : "\u0E40\u0E07\u0E34\u0E19\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", "", P.user.name, ""]]);
        setBusy(false), setMv(null), ok && toast(t(to ? "pay.moved" : "pay.returned"));
      };
      let typeLbl = (v) => t("pay.type." + ({ Invoice: "inv", "\u0E25\u0E14\u0E2B\u0E19\u0E35\u0E49": "cn", "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2B\u0E19\u0E35\u0E49": "dn", "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 (CN)": "cancel", "\u0E2D\u0E2D\u0E01\u0E43\u0E2B\u0E21\u0E48 (IN)": "reissue" }[v.type] || "inv"));
      return pyX(Ho, { open: true, wide: true, onClose, title: pyF(pyX("span", { className: "mono" }, p.pi), p.ref ? pyX("span", { className: "mono" }, " / ", p.ref) : null), sub: p.cust }, pyX("div", { className: "py-cust" }, pyX("b", null, p.cust || "\u2014"), p.code && pyX("span", { className: "muted" }, t("pay.code", { c: p.code }))), pyX("div", { className: "pp-top" }, pyX(pyStatus, { p }), !p.cancelled && p.out > pyEPS && pyX(ie, { kind: "primary", icon: "plus", id: "pd-rec", onClick: () => onModal({ mode: "new", code: p.code, pi: p.pi }) }, t("pay.record"))), pyX("div", { className: "pp-nums" }, pyX("div", null, pyX("small", null, t("pay.col.amt")), pyX("b", null, pyMoney(p.cur, p.net))), pyX("div", null, pyX("small", null, t("pay.paid")), pyX("b", { className: "pos" }, pyMoney(p.cur, p.paid))), pyX("div", null, pyX("small", null, t("pay.col.out")), pyX("b", { className: p.status === "overdue" ? "neg" : "" }, pyMoney(p.cur, p.out))), pyX("div", null, pyX("small", null, t("pay.col.due")), pyX("b", null, pyX(pyDue, { p })), p.due && p.out > pyEPS && pyX("small", { className: Z("py-cd", p.days < 0 ? "neg" : p.days <= 7 ? "amber" : "") }, p.days < 0 ? t("pay.lateN", { n: -p.days }) : p.days === 0 ? t("pay.dueToday") : t("pay.inN", { n: p.days })))), p.booking && pyX("button", { type: "button", className: "linkbtn", id: "pd-trk", onClick: () => go("tracking", { booking: p.booking.bookingNo }) }, t("shipment.viewTracking"), " ", pyX(V, { name: "chevronRight", size: 13 })), pyX("h4", { className: "mini-h" }, t("pay.invRows")), pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.d.no")), pyX("th", null, t("pay.d.type")), pyX("th", null, t("pay.d.date")), pyX("th", { className: "r" }, t("pay.r.agr")), pyX("th", { className: "r" }, t("pay.d.amt")))), pyX("tbody", null, p.rows.map((v) => pyX("tr", { key: v.no }, pyX("td", null, pyX("span", { className: "mono" }, v.no), v.note && pyX("small", { className: "d muted" }, v.note)), pyX("td", null, typeLbl(v)), pyX("td", null, fmtDate(v.date)), pyX("td", { className: "r" }, v.rate ? pyF(v.rate.toFixed(4), pyX("small", { className: "d muted" }, fmtDate(v.rateDate || v.date))) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r" }, pyMoney(v.cur, v.amt)))))), pyX("h4", { className: "mini-h" }, t("pay.payments")), p.lines.length === 0 ? pyX("p", { className: "muted" }, t("tracking.noPayYet")) : pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.d.rdate")), pyX("th", null, t("pay.col.rc")), pyX("th", null, t("fields.remitter")), pyX("th", { className: "r" }, t("pay.r.act")), pyX("th", { className: "r" }, t("pay.r.cut")), pyX("th", { className: "r" }, t("pay.r.diff")), pyX("th", null))), pyX("tbody", null, p.lines.map((l) => pyX("tr", { key: l.rc.id }, pyX("td", { className: "nw" }, fmtDate(l.rc.date)), pyX("td", { className: "nw" }, pyX("span", { className: "mono" }, l.rc.id)), pyX("td", null, l.rc.remitter), pyX("td", { className: "r" }, pyIsFcd(P.dataRef, l.rc) ? pyX("span", { className: "tag-fcd" }, "FCD") : l.rc.cur === "USD" && l.rc.rate ? l.rc.rate.toFixed(4) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r" }, pyMoney(l.rc.cur, l.amt), l.back && pyX("small", { className: "d amber" }, " ", t("pay.toCredit"))), pyX("td", { className: "r" }, (() => {
        let ag = pyAgr(p);
        if (!ag || l.rc.cur !== "USD" || !l.rc.rate || pyIsFcd(P.dataRef, l.rc)) return pyX("span", { className: "muted" }, "\u2014");
        let dv = pyR2(l.amt * (l.rc.rate - ag));
        return pyX("b", { className: dv < 0 ? "neg" : dv > 0 ? "pos" : "" }, xl(dv, 2));
      })()), pyX("td", { className: "r" }, mv === l.rc.id ? pyX("span", { className: "py-mv" }, pyX("select", { id: "pd-mv-sel", disabled: busy, defaultValue: "", onChange: (e) => e.target.value && doMove(l, e.target.value === "__credit" ? "" : e.target.value) }, pyX("option", { value: "" }, t("pay.pickPI")), targets.map((x) => pyX("option", { key: x.pi, value: x.pi }, x.pi + (x.ref ? " / " + x.ref : "") + "  " + t("pay.owe", { n: Se(x.out, 2) }))), pyX("option", { value: "__credit" }, t("pay.toCreditOpt"))), pyX("button", { type: "button", className: "linkbtn", onClick: () => setMv(null) }, t("common.cancel"))) : pyF(pyX("button", { type: "button", className: "linkbtn", id: "pd-ed-" + l.rc.id, onClick: () => {
        onClose(), onModal({ mode: "edit", rc: l.rc });
      } }, t("common.edit")), " ", pyX("button", { type: "button", className: "linkbtn", id: "pd-mv-" + l.rc.id, onClick: () => setMv(l.rc.id) }, t("pay.move")))))))));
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
      for (let c of rc) !c.void && c.code && c.remitter && c.remitter.toUpperCase() === s && score.set(c.code, 1.1);
      return [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([code]) => M.custs.get(code)).filter(Boolean);
    }
