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
      return { row: i + 2, id: r[0], date: r[1], remitter: r[2], code: r[3], cur: r[4] || "USD", amount: pyNum(r[5]), rate: r[6] ? pyNum(r[6]) : null, hint: r[7], allocs: pyParseAllocs(r[8]), fee: pyNum(r[10]), by: r[12], note: r[13], at: r[14], cust: r[15], void: r[16] === "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", voidReason: r[17] || "" };
    }
    var pyRcToRow = (c, credit) => [c.id, c.date, c.remitter, c.code || "", c.cur, c.amount, c.rate == null ? "" : c.rate, c.hint || "", c.allocs.map((a) => a.pi + "=" + pyR2(a.amt)).join("; "), pyR2(c.allocs.reduce((s, a) => s + a.amt, 0)), c.fee || 0, pyR2(credit), c.by || "", c.note || "", c.at || "", c.cust || "", c.void ? "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01" : "", c.voidReason || ""];
    async function pyLoadSheets() {
      let [a, b] = await Promise.all([zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabInv}'!A2:N12000` }), zo("get_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A2:R5000` })]);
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
            old && old.row ? await zo("update_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A${old.row}:R${old.row}`, values: [row] }) : await zo("append_values", { spreadsheetId: pyBOOK, range: `'${pyTabRc}'!A1`, values: [row] });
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
      return pyX(pyCtx.Provider, { value: { ...st, model, load, saveRcs, saveInvoices, newId, demo, user, today, log } }, kids);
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
      return pyF(pyX("div", { className: "toolbar bk-tb" }, pyX(xe, { id: "rc-st", className: "wide-select", value: st, onChange: setSt, options: [{ value: "active", label: t("pay.rcSt.active") }, { value: "void", label: t("pay.rcSt.void") }, { value: "all", label: t("pay.f.all") }] }), pyX("span", { className: "count" }, t("common.records", { n: rows.length })), pyX("span", { className: "sp" }), pyX(Lt, { id: "rc-q", value: q, onChange: setQ, placeholder: t("pay.rcSearchPh") })), pyX(Je, { rowKey: (c) => c.id, rows: rows.slice(0, 400), onRow: (c) => onOpenRc(c.id), initialSort: { key: "d", dir: -1 }, empty: P.loading ? t("pay.loading") : t("pay.empty"), rowClass: (c) => c.void ? "py-void" : "", cols: [{ key: "d", label: t("payment.receivedDate"), className: "nw", render: (c) => fmtDate(c.date), sort: (c) => c.date + c.id }, { key: "id", label: t("pay.col.rc"), render: (c) => pyX("span", { className: "mono" }, c.id), sort: (c) => c.id }, { key: "r", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || "\u2014"), pyX("small", { className: "d muted" }, c.remitter)), sort: (c) => c.cust || c.remitter }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyMoney(c.cur, c.amount), sort: (c) => c.amount }, { key: "rt", label: t("pay.r.act"), align: "right", render: (c) => c.rate ? c.rate.toFixed(4) : pyX("span", { className: "muted" }, "\u2014") }, { key: "pi", label: t("pay.col.matched"), className: "wrap", render: (c) => pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi).join(", ") || "\u2014") }, { key: "s", label: t("fields.status"), render: stOf }] }));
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
      return pyX(Ho, { open: true, onClose, title: pyX("span", { className: "mono" }, c.id), sub: null }, pyX("div", { className: "py-cust" }, pyX("b", null, c.cust || t("pay.k.pending")), c.void && pyX(De, { status: "cancelled", label: t("pay.rcSt.void") })), c.void && pyX(Nt, { kind: "warn", title: t("pay.rcSt.void") }, c.voidReason), pyX("div", { className: "py-kvs" }, row(t("payment.receivedDate"), fmtDate(c.date)), row(t("fields.remitter"), c.remitter), row(t("pay.col.amount"), pyMoney(c.cur, c.amount)), row(t("pay.r.act"), c.rate ? c.rate.toFixed(4) : "\u2014"), row(t("pay.fee"), c.fee ? pyMoney(c.cur, c.fee) : "\u2014"), c.hint && row(t("pay.f.hint"), c.hint), c.note && row(t("fields.note"), c.note), row(t("pay.by"), (c.by || "\u2014") + (c.at ? ", " + fmtDateTime(c.at) : ""))), pyX("h4", { className: "mini-h" }, t("pay.col.matched")), c.allocs.length === 0 ? pyX("p", { className: "muted" }, t("pay.noAlloc")) : pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, "Invoice / REF"), pyX("th", { className: "r" }, t("pay.r.cut")))), pyX("tbody", null, c.allocs.map((a) => {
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
      return pyX(Ho, { open: true, wide: true, onClose, title: pyF(pyX("span", { className: "mono" }, p.pi), p.ref ? pyX("span", { className: "mono" }, " / ", p.ref) : null), sub: p.cust }, pyX("div", { className: "py-cust" }, pyX("b", null, p.cust || "\u2014"), p.code && pyX("span", { className: "muted" }, t("pay.code", { c: p.code }))), pyX("div", { className: "pp-top" }, pyX(pyStatus, { p }), !p.cancelled && p.out > pyEPS && pyX(ie, { kind: "primary", icon: "plus", id: "pd-rec", onClick: () => onModal({ mode: "new", code: p.code, pi: p.pi }) }, t("pay.record"))), pyX("div", { className: "pp-nums" }, pyX("div", null, pyX("small", null, t("pay.col.amt")), pyX("b", null, pyMoney(p.cur, p.net))), pyX("div", null, pyX("small", null, t("pay.paid")), pyX("b", { className: "pos" }, pyMoney(p.cur, p.paid))), pyX("div", null, pyX("small", null, t("pay.col.out")), pyX("b", { className: p.status === "overdue" ? "neg" : "" }, pyMoney(p.cur, p.out))), pyX("div", null, pyX("small", null, t("pay.col.due")), pyX("b", null, pyX(pyDue, { p })), p.due && p.out > pyEPS && pyX("small", { className: Z("py-cd", p.days < 0 ? "neg" : p.days <= 7 ? "amber" : "") }, p.days < 0 ? t("pay.lateN", { n: -p.days }) : p.days === 0 ? t("pay.dueToday") : t("pay.inN", { n: p.days })))), p.booking && pyX("button", { type: "button", className: "linkbtn", id: "pd-trk", onClick: () => go("tracking", { booking: p.booking.bookingNo }) }, t("shipment.viewTracking"), " ", pyX(V, { name: "chevronRight", size: 13 })), pyX("h4", { className: "mini-h" }, t("pay.invRows")), pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.d.no")), pyX("th", null, t("pay.d.type")), pyX("th", null, t("pay.d.date")), pyX("th", { className: "r" }, t("pay.r.agr")), pyX("th", { className: "r" }, t("pay.d.amt")))), pyX("tbody", null, p.rows.map((v) => pyX("tr", { key: v.no }, pyX("td", null, pyX("span", { className: "mono" }, v.no), v.note && pyX("small", { className: "d muted" }, v.note)), pyX("td", null, typeLbl(v)), pyX("td", null, fmtDate(v.date)), pyX("td", { className: "r" }, v.rate ? pyF(v.rate.toFixed(4), pyX("small", { className: "d muted" }, fmtDate(v.rateDate || v.date))) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r" }, pyMoney(v.cur, v.amt)))))), pyX("h4", { className: "mini-h" }, t("pay.payments")), p.lines.length === 0 ? pyX("p", { className: "muted" }, t("tracking.noPayYet")) : pyX("table", { className: "cmp-tbl py-dt" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.d.rdate")), pyX("th", null, t("pay.col.rc")), pyX("th", null, t("fields.remitter")), pyX("th", { className: "r" }, t("pay.r.act")), pyX("th", { className: "r" }, t("pay.r.cut")), pyX("th", { className: "r" }, t("pay.r.diff")), pyX("th", null))), pyX("tbody", null, p.lines.map((l) => pyX("tr", { key: l.rc.id }, pyX("td", { className: "nw" }, fmtDate(l.rc.date)), pyX("td", { className: "nw" }, pyX("span", { className: "mono" }, l.rc.id)), pyX("td", null, l.rc.remitter), pyX("td", { className: "r" }, l.rc.cur === "USD" && l.rc.rate ? l.rc.rate.toFixed(4) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r" }, pyMoney(l.rc.cur, l.amt), l.back && pyX("small", { className: "d amber" }, " ", t("pay.toCredit"))), pyX("td", { className: "r" }, (() => {
        let ag = pyAgr(p);
        if (!ag || l.rc.cur !== "USD" || !l.rc.rate) return pyX("span", { className: "muted" }, "\u2014");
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
    var pyAgr = (p) => {
      let m = p.rows.find((v) => v.no === p.pi) || p.rows[0];
      return p.cur === "USD" && m && m.rate ? m.rate : null;
    };
    var pyRcSummary = (c) => [c.date, c.remitter, c.cur + " " + c.amount, "rate " + (c.rate || "-"), "fee " + (c.fee || 0), c.allocs.map((a) => a.pi + "=" + a.amt).join("; ")].join(" | ");
    function pyRecord({ mode, rc, code: code0, pi: pi0, onClose }) {
      let { t, fmtDate } = J(), { toast, data } = de(), P = pyUse(), isEdit = mode === "edit", M2 = (0, pyR.useMemo)(() => isEdit ? pyModel(data, P.inv, P.rc.filter((x) => x.id !== rc.id), P.today) : null, [isEdit, data, P.inv, P.rc]), M = M2 || P.model, [dupAsk, setDupAsk] = (0, pyR.useState)(null);
      let lockedMoney = mode === "match" || mode === "credit", [f, setF] = (0, pyR.useState)(() => rc ? { date: rc.date, remitter: rc.remitter, cur: rc.cur, amount: rc.amount, rate: rc.rate == null ? "" : rc.rate, hint: rc.hint || "", note: rc.note || "" } : { date: P.today, remitter: "", cur: "USD", amount: "", rate: "", hint: pi0 || "", note: "" }), [code, setCode] = (0, pyR.useState)(code0 || (rc == null ? void 0 : rc.code) || ""), [sel, setSel] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, true])) : pi0 ? { [pi0]: true } : {}), [amts, setAmts] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, a.amt])) : {}), [fee, setFee] = (0, pyR.useState)(isEdit && rc.fee ? rc.fee : null), [useCredit, setUseCredit] = (0, pyR.useState)(true), [err, setErr] = (0, pyR.useState)({}), [busy, setBusy] = (0, pyR.useState)(false), [custQ, setCustQ] = (0, pyR.useState)("");
      let cust = code ? M.custs.get(code) : null, cur = mode === "credit" ? (M.credit.find((c) => c.code === code) || {}).cur || "USD" : f.cur;
      let openInv = code ? [...M.open, ...M.noBooking].filter((p) => p.code === code).sort((a, b) => (a.due || a.date || "").localeCompare(b.due || b.date || "")) : [];
      let creditRcs = code ? (M.credit.find((c) => c.code === code) || { rcs: [] }).rcs.filter((c) => !rc || c.id !== rc.id) : [], creditAmt = pyR2(creditRcs.reduce((s, c) => s + c.left, 0)), useCr = mode === "credit" || useCredit && creditAmt > pyEPS && mode === "new";
      let money = mode === "credit" ? 0 : mode === "match" ? rc.left || 0 : pyNum(f.amount), pool = pyR2(money + (useCr ? creditAmt : 0));
      let chosen = openInv.filter((p) => sel[p.pi]), fullOut = pyR2(chosen.reduce((s2, p) => s2 + p.out, 0)), feeCap = Math.max(50, money * 0.01), capIt = pool > pyEPS && fullOut - pool > feeCap, defs = {}, remP = pool;
      for (let p of chosen) amts[p.pi] != null ? remP -= pyNum(amts[p.pi]) : (defs[p.pi] = capIt ? Math.max(0, pyR2(Math.min(p.out, remP))) : p.out, remP -= defs[p.pi]);
      let amtOf = (p) => amts[p.pi] != null ? pyNum(amts[p.pi]) : defs[p.pi], total = pyR2(chosen.reduce((s, p) => s + amtOf(p), 0)), gap = pyR2(total - pool), feeV = mode === "credit" ? 0 : fee != null ? pyNum(fee) : gap > pyEPS && gap <= feeCap ? gap : 0, left = pyR2(pool + feeV - total);
      (0, pyR.useEffect)(() => {
        let h = f.hint.trim();
        if (!h || mode === "credit") return;
        let p = M.pis.get(h) || M.list.find((x) => x.ref && (x.ref === h || x.ref === h.padStart(4, "0")));
        p && !p.cancelled && (setCode(p.code), setSel((s) => ({ ...s, [p.pi]: true })));
      }, [f.hint]);
      let sug = !code && mode !== "credit" ? pySuggest(M, P.rc, f.remitter) : [], custOpts = custQ.trim().length >= 2 ? [...M.custs.values()].filter((c) => (c.name || "").toLowerCase().includes(custQ.trim().toLowerCase()) || String(c.code).includes(custQ.trim())).slice(0, 8) : [];
      let set = (k) => (e) => setF({ ...f, [k]: e.target ? e.target.value : e }), actRate = pyNum(f.rate), rateWarn = cur === "USD" && actRate > 0 ? chosen.map((p) => ({ p, agr: pyAgr(p) })).filter((x) => x.agr && Math.abs(actRate - x.agr) / x.agr > 0.05) : [];
      let save = async (keep, dupOk) => {
        let e = {};
        mode !== "credit" && f.remitter.trim().length < 2 && (e.remitter = t("validation.required")), (mode === "new" || isEdit) && f.date > P.today && (e.date = t("pay.errFuture")), mode !== "credit" && f.cur === "USD" && !(pyNum(f.rate) > 0) && (e.rate = t("pay.errRate")), mode !== "credit" && !(money > 0) && (e.amount = t("validation.positive")), !keep && !chosen.length && (e.inv = t("pay.errPick")), !keep && left < -pyEPS && (e.alloc = t("pay.errOver", { n: Se(-left, 2) })), chosen.forEach((p) => {
          amtOf(p) > p.out + pyEPS && (e["a" + p.pi] = t("pay.errExceeds", { n: Se(p.out, 2) })), amtOf(p) <= 0 && (e["a" + p.pi] = t("validation.positive"));
        }), setErr(e);
        if (Object.keys(e).length) return;
        if (mode === "new" && !dupOk) {
          let rem = f.remitter.trim().toUpperCase(), dup = P.rc.find((x) => !x.void && x.date === f.date && x.cur === f.cur && Math.abs(x.amount - money) < 0.01 && (code && x.code === code || x.remitter === rem));
          if (dup) return setDupAsk({ dup, keep });
        }
        setBusy(true);
        let changed = [], need = keep ? [] : chosen.map((p) => ({ pi: p.pi, amt: pyR2(amtOf(p)) })), src = useCr && !keep ? creditRcs.map((c) => ({ ...c, allocs: c.allocs.map((a) => ({ ...a })), cap: c.left })) : [], main = null;
        if (mode === "new") main = { id: P.newId(f.date), date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur: f.cur, amount: pyR2(money), rate: f.rate === "" ? null : pyNum(f.rate), hint: f.hint.trim(), allocs: [], fee: pyR2(feeV), by: P.user.name, note: f.note.trim() };
        else if (isEdit) main = { ...rc, date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur: f.cur, amount: pyR2(money), rate: f.rate === "" ? null : pyNum(f.rate), allocs: [], fee: pyR2(feeV), note: f.note.trim() };
        else if (mode === "match") main = { ...rc, code, cust: (cust == null ? void 0 : cust.name) || "", allocs: rc.allocs.map((a) => ({ ...a })), fee: pyR2((rc.fee || 0) + feeV), note: f.note.trim(), rate: f.rate === "" ? null : pyNum(f.rate) };
        let take = (target, n) => {
          for (let a of need) {
            if (n <= pyEPS) break;
            if (a.amt <= pyEPS) continue;
            let x = Math.min(a.amt, n), j = target.allocs.findIndex((y) => y.pi === a.pi);
            j >= 0 ? target.allocs[j].amt = pyR2(target.allocs[j].amt + x) : target.allocs.push({ pi: a.pi, amt: pyR2(x) }), a.amt = pyR2(a.amt - x), n = pyR2(n - x);
          }
        };
        for (let c of src) {
          let before = c.allocs.length + "|" + c.allocs.reduce((s, a) => s + a.amt, 0);
          take(c, c.cap), before !== c.allocs.length + "|" + c.allocs.reduce((s, a) => s + a.amt, 0) && changed.push(c);
        }
        main && (take(main, pyR2(main.amount + (main.fee || 0) - main.allocs.reduce((s, a) => s + a.amt, 0))), changed.push(main));
        let logs = isEdit ? [[Pe(), rc.id, "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), pyRcSummary(main), "", P.user.name, ""]] : changed.map((c) => [Pe(), c.id, mode === "new" ? "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E07\u0E34\u0E19\u0E40\u0E02\u0E49\u0E32" : mode === "match" ? "\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 Invoice" : "\u0E43\u0E0A\u0E49\u0E40\u0E07\u0E34\u0E19\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D", "", c.allocs.map((a) => a.pi + "=" + a.amt).join("; ") || "\u0E23\u0E2D\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48", "", P.user.name, c.fee ? "\u0E04\u0E48\u0E32\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21 " + c.fee : ""]);
        let ok = await P.saveRcs(changed.map(({ cap, left: _l, row, ...c }) => c), logs);
        setBusy(false), ok && (toast(isEdit ? t("pay.edited") : keep ? code ? t("pay.savedCredit") : t("pay.savedPending") : t("pay.saved")), onClose());
      };
      let title = isEdit ? t("pay.editTitle", { id: rc.id }) : mode === "match" ? t("pay.matchTitle", { id: rc.id }) : mode === "credit" ? t("pay.creditTitle") : t("pay.record");
      let foot = pyF(pyX(ie, { icon: "x", onClick: onClose }, t("common.cancel")), mode !== "credit" && pyX(ie, { id: "pf-keep", disabled: busy, onClick: () => save(true) }, t(code ? "pay.keepCredit" : "pay.keep")), pyX(ie, { kind: "primary", icon: "save", id: "pf-save", disabled: busy, onClick: () => save(false) }, busy ? t("pay.saving") : t("common.save")));
      return pyX(rt, { open: true, size: "lg", onClose, title, sub: mode === "credit" ? cust == null ? void 0 : cust.name : t("pay.recordSub"), footer: foot }, pyX("div", { className: "pf" }, mode === "credit" ? pyX("div", { className: "pf-summary" }, pyX("div", null, pyX("small", null, t("pay.col.credit")), pyX("b", null, pyMoney(cur, creditAmt)))) : pyX("div", { className: "pf-grid py-g2" }, pyX($, { label: t("pay.f.remitter"), error: err.remitter, hint: t("payment.remitterHint") }, pyX("input", { id: "pf-rem", value: f.remitter, disabled: mode === "match", onChange: set("remitter") })), pyX($, { label: t("payment.receivedDate"), error: err.date }, mode === "match" ? pyX("div", { className: "ro-val" }, fmtDate(f.date)) : pyX(ht, { id: "pf-date", value: f.date, onChange: set("date") })), pyX($, { label: t("pay.col.amount"), error: err.amount }, pyX("div", { className: "py-amt" }, pyX("select", { id: "pf-cur", value: f.cur, disabled: lockedMoney, onChange: set("cur") }, pyX("option", { value: "USD" }, "USD"), pyX("option", { value: "THB" }, "THB")), pyX("input", { id: "pf-amt", type: "number", step: "0.01", value: f.amount, disabled: lockedMoney, onChange: set("amount") }))), pyX($, { label: t("pay.f.rate"), hint: f.cur === "USD" ? t("pay.f.rateReq") : t("pay.f.rateHint"), error: err.rate, required: f.cur === "USD" }, pyX("input", { id: "pf-rate", type: "number", step: "0.0001", value: f.rate, onChange: set("rate") })), mode === "new" && pyX($, { label: t("pay.f.hint"), hint: t("pay.f.hintHelp"), span: 2 }, pyX("input", { id: "pf-hint", value: f.hint, onChange: set("hint"), placeholder: t("pay.f.hintPh") }))), mode !== "credit" && pyX("div", { className: "pf-block" }, pyX("div", { className: "pfb-h" }, pyX("b", null, t("fields.customer"))), cust ? pyX("div", { className: "pis-chosen" }, pyX(V, { name: "user", size: 16 }), pyX("b", null, cust.name), pyX("span", { className: "muted mono" }, cust.code), mode !== "credit" && pyX("button", { type: "button", className: "icon-btn", id: "pf-cust-x", onClick: () => {
        setCode(""), setSel({});
      } }, pyX(V, { name: "x", size: 15 }))) : pyF(sug.length > 0 && pyX("div", { className: "py-sug" }, pyX("small", { className: "muted" }, t("pay.sugFrom")), sug.map((c) => pyX("button", { key: c.code, type: "button", className: "pi-chip", onClick: () => setCode(c.code) }, pyX(V, { name: "plus", size: 12 }), c.name))), pyX("div", { className: "py-cs" }, pyX("input", { id: "pf-cust", value: custQ, placeholder: t("pay.custPh"), onChange: (e) => setCustQ(e.target.value) }), custOpts.length > 0 && pyX("div", { className: "pis-list" }, custOpts.map((c) => pyX("button", { key: c.code, type: "button", className: "pis-opt", onClick: () => {
        setCode(c.code), setCustQ("");
      } }, pyX("b", null, c.name), pyX("small", null, c.code))))))), code && pyX("div", { className: "pf-block" }, pyX("div", { className: "pfb-h" }, pyX("b", null, t("pay.openOf")), pyX("span", { className: "muted small" }, t("pay.tickMany"))), err.inv && pyX("div", { className: "form-err" }, pyX(V, { name: "alert", size: 14 }), err.inv), openInv.length === 0 ? pyX("p", { className: "muted" }, t("pay.noOpen")) : pyX("table", { className: "alloc-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null), pyX("th", null, "Invoice / REF"), pyX("th", null, t("pay.col.due")), pyX("th", { className: "r" }, t("pay.col.out")), pyX("th", { className: "r" }, t("pay.thisTime")))), pyX("tbody", null, openInv.map((p) => pyX("tr", { key: p.pi, className: sel[p.pi] ? "on" : "" }, pyX("td", null, pyX("input", { type: "checkbox", id: "pf-ck-" + p.pi, checked: !!sel[p.pi], onChange: (e) => setSel({ ...sel, [p.pi]: e.target.checked }) })), pyX("td", null, pyX("b", { className: "mono" }, p.pi), p.ref && pyX("small", { className: "muted mono" }, " / " + p.ref)), pyX("td", null, pyX(pyDue, { p })), pyX("td", { className: "r" }, pyMoney(p.cur, p.out)), pyX("td", { className: "r" }, sel[p.pi] ? pyF(pyX("input", { id: "pf-a-" + p.pi, className: Z("alloc-in", err["a" + p.pi] && "bad"), type: "number", step: "0.01", value: amts[p.pi] != null ? amts[p.pi] : defs[p.pi], onChange: (e) => setAmts({ ...amts, [p.pi]: e.target.value }) }), err["a" + p.pi] && pyX("small", { className: "err" }, err["a" + p.pi])) : null))))), mode !== "credit" && creditAmt > pyEPS && mode !== "match" && pyX("label", { className: "py-cr" }, pyX("input", { type: "checkbox", id: "pf-usecr", checked: useCredit, onChange: (e) => setUseCredit(e.target.checked) }), t("pay.useCredit", { n: pyMoney(cur, creditAmt) })), chosen.length > 0 && pyX("div", { className: "alloc-totals" }, pyX("div", null, pyX("span", null, t("pay.sumInv")), pyX("b", null, pyMoney(cur, total))), pyX("div", null, pyX("span", null, t("pay.sumMoney")), pyX("b", null, pyMoney(cur, pool))), mode !== "credit" && pyX("div", null, pyX("span", null, t("pay.fee")), pyX("input", { id: "pf-fee", className: "alloc-in", type: "number", step: "0.01", value: fee != null ? fee : feeV || "", placeholder: "0", onChange: (e) => setFee(e.target.value) })), pyX("div", null, pyX("span", null, left >= -pyEPS ? t("pay.leftCredit") : t("pay.short")), pyX("b", { className: left < -pyEPS ? "neg" : left > pyEPS ? "pos" : "" }, pyMoney(cur, Math.abs(left))))), err.alloc && pyX("div", { className: "form-err" }, pyX(V, { name: "alert", size: 14 }), err.alloc)), rateWarn.length > 0 && pyX(Nt, { kind: "warn", title: t("pay.rateWarnT") }, rateWarn.map((x) => t("pay.rateWarn", { pi: x.p.pi, a: x.agr.toFixed(4), b: actRate.toFixed(4), n: Math.round(Math.abs(actRate - x.agr) / x.agr * 100) })).join(" ")), pyX(Ua, { open: !!dupAsk, title: t("pay.dupT"), message: dupAsk ? t("pay.dupMsg", { id: dupAsk.dup.id, r: dupAsk.dup.remitter, a: pyMoney(dupAsk.dup.cur, dupAsk.dup.amount), by: dupAsk.dup.by || "\u2014" }) : "", okLabel: t("pay.dupOk"), onCancel: () => setDupAsk(null), onOk: () => {
        let k = dupAsk.keep;
        setDupAsk(null), save(k, true);
      } }), mode !== "credit" && pyX($, { label: t("fields.note") + " (" + t("common.optional") + ")" }, pyX("input", { id: "pf-note", value: f.note, onChange: set("note") }))));
    }
    function pyImport({ onClose }) {
      let { t, fmtDate } = J(), { toast } = de(), P = pyUse(), ref = (0, pyR.useRef)(null), [prev, setPrev] = (0, pyR.useState)(null), [busy, setBusy] = (0, pyR.useState)(false), [err, setErr] = (0, pyR.useState)("");
      let pick = async (file) => {
        setErr(""), setBusy(true);
        try {
          let rows = /\.csv$/i.test(file.name) ? (await file.text()).split(/\r?\n/).map((l) => l.split(",")) : await Zc(file), res = pyParseInvoiceFile(rows);
          if (!res.items.length) throw new Error(t("pay.impNone"));
          let byNo = new Map(P.inv.map((v) => [v.no, v])), add = [], chg = [], same = 0, stamp = ne();
          for (let v of res.items) {
            let o = byNo.get(v.no);
            o ? o.amt !== v.amt || o.main !== v.main || o.code !== v.code ? chg.push({ o, v }) : same++ : add.push(v);
          }
          let fileNos = new Set(res.items.map((v) => v.no)), short = !res.from || Ce(res.to, res.from) < 20, missing = short ? [] : P.inv.filter((v) => v.date >= res.from && v.date <= res.to && !fileNos.has(v.no));
          setPrev({ name: file.name, ...res, add, chg, same, missing, short, stamp });
        } catch (e) {
          setErr(String((e == null ? void 0 : e.message) || e));
        }
        setBusy(false);
      };
      let confirm = async () => {
        setBusy(true);
        let map = new Map(P.inv.map((v) => [v.no, v]));
        for (let v of prev.add) map.set(v.no, { ...v, at: prev.stamp });
        for (let { o, v } of prev.chg) map.set(v.no, { ...v, at: prev.stamp });
        let merged = [...map.values()].sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.no.localeCompare(b.no)), logs = [[Pe(), "\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C Invoice", "\u0E40\u0E1E\u0E34\u0E48\u0E21 " + prev.add.length + " \u0E41\u0E01\u0E49 " + prev.chg.length, "", "", prev.name, P.user.name, prev.missing.length ? "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E43\u0E19\u0E44\u0E1F\u0E25\u0E4C\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14: " + prev.missing.map((v) => v.no).slice(0, 50).join(", ") : ""], ...prev.chg.map(({ o, v }) => [Pe(), v.no, "\u0E22\u0E2D\u0E14\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19", o.amt, v.amt, prev.name, P.user.name, ""])];
        let ok = await P.saveInvoices(merged, logs);
        setBusy(false), ok && (toast(t("pay.impDone", { a: prev.add.length, c: prev.chg.length })), onClose());
      };
      let foot = pyF(pyX(ie, { icon: "x", onClick: onClose }, t("common.cancel")), prev && pyX(ie, { kind: "primary", icon: "check", id: "imp-ok", disabled: busy || !prev.add.length && !prev.chg.length, onClick: confirm }, busy ? t("pay.saving") : t("pay.impConfirm")));
      return pyX(rt, { open: true, size: "lg", onClose, title: t("pay.import"), sub: t("pay.impSub"), footer: foot }, pyX("input", { ref, type: "file", accept: ".xlsx,.csv", style: { display: "none" }, id: "imp-file", onChange: (e) => {
        var _a;
        return ((_a = e.target.files) == null ? void 0 : _a[0]) && pick(e.target.files[0]);
      } }), !prev ? pyX("div", { className: "py-drop" }, pyX(ie, { icon: "upload", id: "imp-pick", disabled: busy, onClick: () => {
        var _a;
        return (_a = ref.current) == null ? void 0 : _a.click();
      } }, busy ? t("loading.reading") : t("pay.impPick")), pyX("p", { className: "fine" }, t("pay.impHelp")), err && pyX(Nt, { kind: "err" }, err)) : pyX("div", { className: "py-prev" }, pyX("p", null, pyX("b", null, prev.name), " ", pyX("span", { className: "muted" }, t("pay.impRange", { a: fmtDate(prev.from), b: fmtDate(prev.to), n: prev.items.length }))), pyX("div", { className: "pp-nums" }, pyX("div", null, pyX("small", null, t("pay.impAdd")), pyX("b", { className: "pos" }, prev.add.length)), pyX("div", null, pyX("small", null, t("pay.impChg")), pyX("b", { className: prev.chg.length ? "amber" : "" }, prev.chg.length)), pyX("div", null, pyX("small", null, t("pay.impSame")), pyX("b", null, prev.same)), pyX("div", null, pyX("small", null, t("pay.impMissing")), pyX("b", { className: prev.missing.length ? "neg" : "" }, prev.missing.length))), prev.chg.length > 0 && pyF(pyX("h4", { className: "mini-h" }, t("pay.impChg")), pyX("table", { className: "cmp-tbl" }, pyX("tbody", null, prev.chg.slice(0, 30).map(({ o, v }) => pyX("tr", { key: v.no }, pyX("td", { className: "mono" }, v.no), pyX("td", null, v.cust), pyX("td", { className: "r" }, pyMoney(o.cur, o.amt), " \u2192 ", pyX("b", null, pyMoney(v.cur, v.amt)))))))), prev.short && pyX("p", { className: "fine" }, t("pay.impShort")), prev.missing.length > 0 && pyF(pyX("h4", { className: "mini-h" }, t("pay.impMissing")), pyX("p", { className: "fine" }, t("pay.impMissingHelp")), pyX("table", { className: "cmp-tbl" }, pyX("tbody", null, prev.missing.slice(0, 30).map((v) => pyX("tr", { key: v.no }, pyX("td", { className: "mono" }, v.no), pyX("td", null, v.cust), pyX("td", null, fmtDate(v.date)), pyX("td", { className: "r" }, pyMoney(v.cur, v.amt))))))), pyX("p", { className: "fine" }, t("pay.impKeep")), pyX("button", { type: "button", className: "linkbtn", onClick: () => setPrev(null) }, t("pay.impOther"))));
    }
    function pyDate(x) {
      let s = String(x == null ? "" : x).trim();
      if (!s) return "";
      if (/^\d{4,5}(\.\d+)?$/.test(s)) {
        let d = new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(s)) * 864e5);
        return d.toISOString().slice(0, 10);
      }
      let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (m) return m[0];
      m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);
      if (m) {
        let y = Number(m[3]);
        return y < 100 && (y += 2e3), y > 2400 && (y -= 543), `${y}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
      }
      let mo = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
      m = s.toUpperCase().match(/^(\d{1,2})-([A-Z]{3})-(\d{2,4})/);
      if (m && mo[m[2]]) {
        let y = Number(m[3]);
        return y < 100 && (y += 2e3), `${y}-${String(mo[m[2]]).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
      }
      return s.slice(0, 10);
    }
    function pyParseInvoiceFile(rows) {
      let hi = rows.findIndex((r) => (r || []).some((c) => /TRX_NUMBER/i.test(String(c))));
      if (hi < 0) throw new Error("TRX_NUMBER");
      let H = rows[hi].map((c) => String(c || "").trim().toUpperCase()), col = (re) => H.findIndex((h) => re.test(h)), cA = col(/^ACCOUNT_NUMBER/), cN = col(/^ACCOUNT_NAME/), cT = col(/^TRX_NUMBER/), cD = col(/^TRX_DATE/), cC = col(/^COMMENTS/), cG = col(/^GLOBAL_ATTRIBUTE1/), cM = col(/^AMOUNT/), cR = col(/^EXCHANGE_RATE/), cE = col(/^EXCHANGE_DATE/), items = [], seen = new Set();
      for (let r of rows.slice(hi + 1)) {
        if (!r) continue;
        let no = String(r[cT] == null ? "" : r[cT]).trim().replace(/\.0$/, "");
        if (!no || seen.has(no)) continue;
        seen.add(no);
        let g = String(r[cG] == null ? "" : r[cG]).trim(), comm = String(r[cC] == null ? "" : r[cC]).trim(), rate = r[cR] != null && String(r[cR]).trim() !== "" ? pyNum(r[cR]) : null, main = no, type = "Invoice", ref = "", month = "", m;
        if (m = no.match(/^(\d{6,})(CN|IN)$/i)) main = m[1], type = m[2].toUpperCase() === "CN" ? "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 (CN)" : "\u0E2D\u0E2D\u0E01\u0E43\u0E2B\u0E21\u0E48 (IN)";
        else if (/^53/.test(no)) main = (g.match(/\d{9}/) || [no])[0], type = "\u0E25\u0E14\u0E2B\u0E19\u0E35\u0E49";
        else if (/^59/.test(no)) main = (comm.match(/5\d{8}/) || [no])[0], type = "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2B\u0E19\u0E35\u0E49";
        else {
          let gm = g.match(/^\s*(\w+)\s*\/\s*(\d{1,2})/);
          gm ? (ref = gm[1], month = gm[2].padStart(2, "0")) : ref = g;
        }
        items.push({ no, main, type, code: String(r[cA] == null ? "" : r[cA]).trim().replace(/\.0$/, ""), cust: String(r[cN] == null ? "" : r[cN]).trim(), date: pyDate(r[cD]), ref, month, cur: rate ? "USD" : "THB", amt: pyR2(pyNum(r[cM])), rate, rateDate: pyDate(r[cE]), note: comm, at: "" });
      }
      let cur = new Map();
      for (let v of items) v.no === v.main && cur.set(v.main, v.cur);
      for (let v of items) cur.has(v.main) && (v.cur = cur.get(v.main));
      let ds = items.map((v) => v.date).filter(Boolean).sort();
      return { items, from: ds[0] || "", to: ds[ds.length - 1] || "" };
    }
    function pyRepRows(P, d) {
      let M = P.model, out = [];
      for (let c of P.rc.filter((x) => x.date === d && !x.void).sort((a, b) => a.id.localeCompare(b.id))) {
        let usd = c.cur === "USD", act = usd ? c.rate : null, first = true, push = (o) => {
          out.push({ rc: c, fee: first ? c.fee || 0 : 0, first, ...o }), first = false;
        };
        for (let a of c.allocs) {
          let p = M.pis.get(a.pi), main = p ? p.rows.find((v) => v.no === p.pi) || p.rows[0] : null, agr = usd && main ? main.rate : null;
          push({ pi: a.pi, ref: p == null ? void 0 : p.ref, amt: a.amt, agr, agrDate: agr ? main.rateDate || main.date : "", act, thbAgr: usd ? agr ? a.amt * agr : null : a.amt, thbAct: usd ? act ? a.amt * act : null : a.amt });
        }
        let left = c.left || 0;
        (left > pyEPS || !c.allocs.length) && push({ pi: "", kind: c.code ? "credit" : "pending", amt: left || c.amount, agr: null, act, thbAgr: null, thbAct: usd ? act ? (left || c.amount) * act : null : left || c.amount });
      }
      return out;
    }
    function pyReport() {
      let { t, fmtDate, fmtDateTime } = J(), { data, update, toast, user } = de(), P = pyUse(), dates = [...new Set(P.rc.filter((c) => !c.void).map((c) => c.date))].filter((d) => d <= P.today).sort().reverse(), [d, setD] = (0, pyR.useState)(dates[0] || P.today), [pv, setPv] = (0, pyR.useState)(false), [ask, setAsk] = (0, pyR.useState)(false);
      let rcs = P.rc.filter((c) => c.date === d && !c.void), rows = pyRepRows(P, d), sig = rcs.map((c) => [c.id, c.amount, c.cur, c.rate, c.fee, c.allocs.map((a) => a.pi + a.amt).join("")].join("|")).sort().join(";"), rep = (data.reports || []).find((r) => r.date === "pay:" + d), status = !rep || !rep.sentAt ? "notSent" : rep.signature === sig ? "sent" : "revised";
      let sum = (k) => pyR2(rows.reduce((a, r) => a + (r[k] || 0), 0)), sumCur = (cur) => pyR2(rows.filter((r) => r.rc.cur === cur).reduce((a, r) => a + r.amt, 0)), feeThb = pyR2(rcs.reduce((a, c) => a + (c.fee || 0) * (c.cur === "USD" ? c.rate || 0 : 1), 0)), noRate = rcs.some((c) => c.cur === "USD" && !c.rate), agrRows = rows.filter((r) => r.thbAgr != null && r.thbAct != null), diff = pyR2(agrRows.reduce((a, r) => a + r.thbAct - r.thbAgr, 0)), netThb = pyR2(rcs.reduce((a, c) => a + c.amount * (c.cur === "USD" ? c.rate || 0 : 1), 0));
      let mark = () => {
        update((D) => {
          D.reports = D.reports || [];
          let r = D.reports.find((x) => x.date === "pay:" + d), v = { date: "pay:" + d, sentAt: Pe(), sentBy: user.id, signature: sig };
          r ? Object.assign(r, v) : D.reports.push(v);
        }, { module: "payment", ref: "Daily Report " + d, activity: "Report marked as sent to Accounting", prev: { status }, next: { status: "sent", receipts: rcs.length } }), P.log([[Pe(), "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 " + d, "\u0E2A\u0E48\u0E07\u0E1D\u0E48\u0E32\u0E22\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E41\u0E25\u0E49\u0E27", "", rcs.length + " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "", user.name, ""]]), setAsk(false), toast(t("payment.markedSent"));
      };
      let rate = (v, dt) => v ? pyF(v.toFixed(4), pyX("small", { className: "d" }, fmtDate(dt))) : pyX("span", { className: "muted" }, "\u2014"), thb = (v) => v == null ? pyX("span", { className: "amber" }, t("pay.noRate")) : Se(v, 2), dcell = (r) => r.thbAgr != null && r.thbAct != null && r.agr ? pyX("b", { className: r.thbAct - r.thbAgr < 0 ? "neg" : r.thbAct - r.thbAgr > 0 ? "pos" : "" }, xl(r.thbAct - r.thbAgr, 2)) : pyX("span", { className: "muted" }, "\u2014");
      let table = pyX("div", { className: "tbl-wrap" }, pyX("table", { className: "tbl rep py-rep" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.col.rc")), pyX("th", null, t("pay.r.cust")), pyX("th", null, "Invoice / REF"), pyX("th", { className: "r" }, t("pay.r.cut")), pyX("th", { className: "r" }, t("pay.r.agr")), pyX("th", { className: "r" }, t("pay.r.act")), pyX("th", { className: "r" }, t("pay.r.thbAgr")), pyX("th", { className: "r" }, t("pay.r.thbAct")), pyX("th", { className: "r" }, t("pay.r.diff")), pyX("th", { className: "r" }, t("pay.fee")))), pyX("tbody", null, rows.map((r, i) => pyX("tr", { key: i, className: r.first ? "py-first" : "" }, pyX("td", { className: "mono" }, r.first ? r.rc.id : ""), pyX("td", null, r.first ? pyF(r.rc.cust || pyX("span", { className: "amber" }, t("pay.k.pending")), pyX("small", { className: "d" }, t("pay.r.from", { n: r.rc.remitter }))) : ""), pyX("td", null, r.pi ? pyF(pyX("span", { className: "mono" }, r.pi), r.ref && pyX("small", { className: "d mono" }, r.ref)) : pyX("span", { className: r.kind === "pending" ? "amber" : "pos" }, t("pay.k." + r.kind))), pyX("td", { className: "num" }, pyMoney(r.rc.cur, r.amt)), pyX("td", { className: "num" }, rate(r.agr, r.agrDate)), pyX("td", { className: "num" }, r.rc.cur === "USD" ? rate(r.act, r.rc.date) : pyX("span", { className: "muted" }, "THB")), pyX("td", { className: "num" }, r.thbAgr == null ? pyX("span", { className: "muted" }, "\u2014") : Se(r.thbAgr, 2)), pyX("td", { className: "num" }, thb(r.thbAct)), pyX("td", { className: "num" }, dcell(r)), pyX("td", { className: "num" }, r.fee ? Se(r.fee, 2) : "")))), pyX("tfoot", null, pyX("tr", null, pyX("td", { colSpan: 3 }, t("common.total")), pyX("td", { className: "num" }, sumCur("USD") ? pyX("div", null, "USD " + Se(sumCur("USD"), 2)) : null, sumCur("THB") ? pyX("div", null, "THB " + Se(sumCur("THB"), 2)) : null), pyX("td", null), pyX("td", null), pyX("td", { className: "num" }, Se(sum("thbAgr"), 2)), pyX("td", { className: "num" }, Se(sum("thbAct"), 2)), pyX("td", { className: "num" }, pyX("b", { className: diff < 0 ? "neg" : diff > 0 ? "pos" : "" }, xl(diff, 2))), pyX("td", { className: "num" }, Se(pyR2(rcs.reduce((a, c) => a + (c.fee || 0), 0)), 2))))));
      let net = pyX("div", { className: "py-net" }, pyX("div", null, pyX("span", null, t("pay.r.sumAct")), pyX("b", null, "THB " + Se(sum("thbAct"), 2))), pyX("div", null, pyX("span", null, t("pay.r.feeThb")), pyX("b", null, "\u2212 THB " + Se(feeThb, 2))), pyX("div", { className: "tot" }, pyX("span", null, t("pay.r.net")), pyX("b", null, "THB " + Se(netThb, 2))));
      return pyF(pyX(St, { title: t("payment.tabReport"), sub: t("pay.repSub") }), pyX("div", { className: "toolbar" }, pyX($, { label: t("payment.receivedDate") }, pyX(ht, { id: "rep-date", value: d, onChange: (e) => setD(e.target.value) })), pyX("div", { className: "date-chips" }, dates.slice(0, 7).map((x) => pyX("button", { key: x, type: "button", className: Z("dchip", x === d && "on"), onClick: () => setD(x) }, fmtDate(x)))), pyX("span", { className: "sp" }), pyX("div", { className: "sub-status" }, pyX("span", { className: "lbl" }, t("payment.submission")), pyX(De, { status }), (rep == null ? void 0 : rep.sentAt) && pyX("small", { className: "muted" }, " ", fmtDateTime(rep.sentAt))), pyX(ie, { icon: "printer", id: "rep-print", onClick: () => setPv(true), disabled: !rows.length }, t("payment.printPreview")), pyX(ie, { kind: "green", icon: "send", id: "rep-sent", onClick: () => setAsk(true), disabled: !rows.length || status === "sent" }, t("payment.markSent"))), status === "revised" && pyX(Nt, { kind: "warn", title: t("status.revised") }, t("payment.revisedText")), noRate && pyX(Nt, { kind: "warn" }, t("pay.noRateWarn")), rows.length ? pyF(table, net, pyX("p", { className: "fine" }, t("pay.r.note"))) : pyX("div", { className: "empty-box" }, t("payment.noReceiptsDate", { d: fmtDate(d) })), pyX(Ua, { open: ask, title: t("payment.markSent"), message: t("payment.markSentMsg", { d: fmtDate(d) }), onCancel: () => setAsk(false), onOk: mark }), pyX(rt, { open: pv, size: "xl", onClose: () => setPv(false), title: t("payment.printPreview"), footer: pyF(pyX(ie, { icon: "x", onClick: () => setPv(false) }, t("common.close")), pyX(ie, { kind: "primary", icon: "printer", id: "rep-do-print", onClick: () => {
        try {
          window.print();
        } catch {
        }
      } }, t("payment.print"))) }, pyX(pyFit, null, pyX("div", { className: "a4 print-area py-a4" }, pyX("div", { className: "a4-head" }, pyX("div", null, pyX("b", null, data.settings.company.name), pyX("span", null, data.settings.company.nameTh)), pyX("div", { className: "a4-title" }, pyX("h2", null, t("payment.reportTitle")), pyX("span", null, t("payment.receivedDate"), ": ", pyX("b", null, fmtDate(d)))), pyX("div", { className: "a4-meta" }, pyX("span", null, t("payment.printedBy", { by: user.name })), pyX("span", null, fmtDateTime(Pe())))), table, net, pyX("div", { className: "a4-sign" }, ["prepared", "checked", "accounting"].map((k) => pyX("div", { key: k }, pyX("span", null), pyX("small", null, t("payment.sign." + k)))))))));
    }
    function pyFit({ children: kids }) {
      let box = (0, pyR.useRef)(null), inner = (0, pyR.useRef)(null), [sc, setSc] = (0, pyR.useState)(1), [h, setH] = (0, pyR.useState)(void 0);
      (0, pyR.useLayoutEffect)(() => {
        let f = () => {
          let w = box.current ? box.current.clientWidth - 36 : 1123, s2 = Math.min(1, w / 1123);
          setSc(s2), inner.current && setH(inner.current.offsetHeight * s2);
        };
        f(), addEventListener("resize", f);
        return () => removeEventListener("resize", f);
      }, []);
      return pyX("div", { className: "a4-stage py-stage", ref: box }, pyX("div", { style: { height: h, width: 1123 * sc, margin: "0 auto" } }, pyX("div", { className: "py-scale", ref: inner, style: { transform: "scale(" + sc + ")" } }, kids)));
    }
