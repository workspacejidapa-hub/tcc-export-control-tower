    function pyPage() {
      let { params } = de(), { t } = J(), P = pyUse(), [modal, setModal] = (0, pyR.useState)(null), [imp, setImp] = (0, pyR.useState)(false), [rep, setRep] = (0, pyR.useState)(null), [day, setDay] = (0, pyR.useState)(P.today);
      (0, pyR.useEffect)(() => {
        params.paymentTab === "report" && setRep({ date: P.today });
      }, [params.key]);
      (0, pyR.useEffect)(() => {
        if (!params.pi || P.loading) return;
        let p = P.model.pis.get(params.pi);
        p && !p.cancelled && p.out > pyEPS && setModal({ mode: "new", pi: p.pi });
      }, [params.key, P.loading]);
      let demoLine = P.demo ? pyX("div", { className: "pn-demo" }, pyX(V, { name: "info", size: 14 }), t("pay.n.demo"), " ", pyX("button", { type: "button", className: "linkbtn", id: "pay-demo-reset", onClick: () => {
        try {
          localStorage.removeItem(pyDemoKey);
        } catch {
        }
        P.load();
      } }, t("pay.demoResetBtn"))) : P.err ? pyX(Nt, { kind: "err", title: t("pay.loadErr") }, P.err, " ", pyX("button", { type: "button", className: "linkbtn", onClick: P.load }, t("pay.retry"))) : null;
      return pyX("div", { className: "page" }, pyX(St, { title: t("nav.payment"), actions: pyF(pyX(ie, { icon: "upload", kind: "ghost", id: "pay-imp", onClick: () => setImp(true) }, t("pay.import")), pyX(ie, { kind: "primary", icon: "plus", id: "pay-new", onClick: () => setModal({ mode: "new" }) }, t("pay.n.btn"))) }), demoLine, pyX(pyOverview, { onPI: (p) => setModal({ mode: "piview", pi: p.pi }), onRcView: (rc) => setModal({ mode: "view", rc }), day, dayEl: pyX(pyToday, { onModal: setModal, onReport: (d) => setRep({ date: d }), d: day, setD: setDay }) }), modal && (modal.mode === "piview" ? pyX(pyPIView, { pi: modal.pi, onClose: () => setModal(null), onPay: () => setModal({ mode: "new", pi: modal.pi }), onRc: (rc) => setModal({ mode: "view", rc }), onEditRc: (rc) => setModal({ mode: "edit", rc }) }) : modal.mode === "view" ? pyX(pyRcView, { rc: modal.rc, onClose: () => setModal(null), onEdit: () => setModal({ mode: "edit", rc: modal.rc }), onMatch: () => setModal({ mode: "match", rc: modal.rc }), onCredit: (code) => setModal({ mode: "credit", code }) }) : pyX(pyPay, { ...modal, onClose: () => setModal(null) })), imp && pyX(pyImport, { onClose: () => setImp(false) }), rep && pyX(pyReport, { date0: rep.date, onClose: () => setRep(null) }));
    }
    function pyToday({ onModal, onReport, d, setD }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), M = P.model, [view, setView] = (0, pyR.useState)("day");
      let dayRows = P.rc.filter((c) => !c.void && c.date === d).sort((a, b) => b.id.localeCompare(a.id));
      let thbNet = pyR2(dayRows.filter((c) => !pyIsFcd(data, c)).reduce((s, c) => s + c.amount * (c.cur === "USD" ? c.rate || 0 : 1), 0)), fcdUsd = pyR2(dayRows.filter((c) => pyIsFcd(data, c)).reduce((s, c) => s + c.amount, 0));
      let tot = (arr, f2) => {
        let o = {};
        for (let c of arr) o[c.cur] = (o[c.cur] || 0) + f2(c);
        return Object.entries(o).map(([k, v]) => k + " " + Se(v, 2)).join(" + ");
      };
      let go = (n) => {
        let x = $e(d, n);
        x <= P.today && (setD(x), setView("day"));
      };
      let cutTxt0 = (c) => c.void ? t("pay.rcSt.void") : !c.code ? pyX("span", { className: "amber" }, t("pay.n.waitSales")) : pyF(pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi + " (" + Se(a.amt, 2) + ")").join(", ") || "\u2014"), c.left > pyEPS && pyX("small", { className: "d pos" }, t("pay.carryN", { n: Se(c.left, 2) })));
      let cutTxt = (c) => pyF(cutTxt0(c), pyX(pyEditNote, { id: c.id }));
      let act = (c) => pyX("button", { type: "button", className: "linkbtn", id: "td-act-" + c.id, onClick: (e) => {
        e.stopPropagation(), onModal(c.code ? { mode: "edit", rc: c } : { mode: "match", rc: c });
      } }, c.code ? t("pay.viewEdit") : t("pay.matchBtn"));
      let open = (c) => onModal({ mode: "view", rc: c });
      let rcCols = (withDate) => [...withDate ? [{ key: "d", label: t("payment.receivedDate"), render: (c) => fmtDate(c.date) }] : [], { key: "r", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || c.remitter), c.cust && pyX("small", { className: "d muted" }, c.remitter)) }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyX("b", { className: "pos num" }, pySgn(c.amount, c.cur)) }, { key: "acc", label: t("pay.f.acc"), render: (c) => pyF(pyAccLbl(pyAcc(data, c.acc)), c.rate && !pyIsFcd(data, c) ? pyX("small", { className: "d muted" }, t("pay.rateSmall", { r: c.rate.toFixed(4) })) : null) }, { key: "m", label: t("pay.cutBills"), className: "wrap", render: cutTxt }];
      let body = view === "pend" ? pyX(Je, { rowKey: (c) => c.id, rows: M.pending, onRow: open, empty: t("pay.pendingEmpty"), cols: rcCols(true) }) : view === "adv" ? pyX(Je, { rowKey: (c) => c.code, rows: M.credit, onRow: (c) => onModal({ mode: "credit", code: c.code }), empty: t("pay.creditEmpty"), cols: [{ key: "n", label: t("fields.customer"), className: "wrap", render: (c) => pyX("b", null, c.name) }, { key: "a", label: t("pay.col.credit"), align: "right", render: (c) => pyX("b", { className: "pos num" }, pySgn(c.amt, c.cur)) }, { key: "f", label: t("pay.crFrom"), render: (c) => c.rcs.map((r) => fmtDate(r.date)).join(", ") }] }) : pyX(Je, { rowKey: (c) => c.id, rows: dayRows, onRow: open, empty: P.loading ? t("pay.loading") : t("pay.noMoneyDay"), cols: rcCols(false) });
      return pyX("div", { className: "pn-day" }, pyX("div", { className: "py-sec-h" }, view === "day" ? pyX("h3", null, t("pay.n.cDay")) : pyX("h3", null, view === "pend" ? t("pay.n.pendH") : t("pay.n.advH")), pyX("span", { className: "sp" }), view === "day" ? pyX("div", { className: "py-daynav" }, pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-prev", "aria-label": t("pay.prevDay"), onClick: () => go(-1) }, pyX(V, { name: "chevronLeft", size: 16 })), pyX(ht, { id: "day-date", value: d, onChange: (e) => e.target.value && e.target.value <= P.today && setD(e.target.value) }), d === P.today && pyX("span", { className: "muted small" }, t("pay.todayTag")), pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-next", "aria-label": t("pay.nextDay"), disabled: d >= P.today, onClick: () => go(1) }, pyX(V, { name: "chevronRight", size: 16 }))) : pyX("button", { type: "button", className: "linkbtn", id: "day-back", onClick: () => setView("day") }, t("pay.backToDay"))), body, view === "day" && pyX("div", { className: "py-day-foot pn-dfoot" }, pyX("div", { className: "pn-dsum" }, pyX("span", { className: "muted small" }, t("pay.n.sumThb")), pyX("b", null, Se(thbNet, 2), pyX("small", null, " " + t("pay.baht")))), fcdUsd ? pyX("div", { className: "pn-dsum" }, pyX("span", { className: "muted small" }, t("pay.n.sumFcd")), pyX("b", null, Se(fcdUsd, 2), pyX("small", null, " USD"))) : null, pyX("div", { className: "pn-dsum" }, pyX("span", { className: "muted small" }, t("pay.n.sumN")), pyX("b", null, dayRows.length, pyX("small", null, " " + t("pay.n.items")))), pyX("span", { className: "sp" }), pyX(ie, { icon: "printer", id: "day-rep", disabled: !dayRows.length, onClick: () => onReport(d) }, t("pay.printForAcc"))));
    }
    function pyEditNote({ id }) {
      let { t, fmtDateTime, fmtDate } = J(), P = pyUse(), list = (P.edits || {})[id];
      if (!list || !list.length) return null;
      let last = list[list.length - 1], ch = pyEditDiff(last.before, last.after);
      if (!ch.length) return null;
      return pyX("small", { className: "d pn-edit" }, t("pay.n.edited", { at: fmtDateTime(last.at), by: last.by || "\u2014" }), " ", ch.map((c) => t("pay.n.ef." + c.f) + " " + pyEdFmt(c.f, c.a, fmtDate) + " \u2192 " + pyEdFmt(c.f, c.b, fmtDate)).join(", "), list.length > 1 ? " (" + t("pay.n.editedN", { n: list.length }) + ")" : "");
    }
    function pyEdFmt(f, v, fmtDate) {
      if (v == null || v === "" || v === "-") return "\u2014";
      if (f === 0) return fmtDate(v);
      if (f === 2) {
        let m = String(v).match(/^(\w+)\s+([\d.\-]+)$/);
        return m ? Se(Number(m[2]), 2) + " " + m[1] : v;
      }
      if (f === 3) return isNaN(Number(v)) ? v : Number(v).toFixed(4);
      if (f === 4) return isNaN(Number(v)) ? v : Se(Number(v), 2);
      if (f === 5) return String(v).split("; ").map((x) => {
        let [a, b] = x.split("=");
        return b ? a + " (" + Se(Number(b), 2) + ")" : x;
      }).join(", ");
      return v;
    }
    function pySumRow(sym, lbl, val, cls) {
      return pyX("div", { className: Z("py-rrow", cls) }, pyX("span", null, sym || ""), pyX("span", null, lbl), pyX("span", { className: "num" }, val));
    }
    function pySumBox({ h1, r1, state, h2, r2, note }) {
      let m = (r) => r.filter(Boolean).map((x, i) => pyX(pyR.Fragment, { key: i }, pySumRow(...x)));
      return pyX("div", { className: "pv-sum" }, pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, h1), m(r1), state), (r2 && r2.length || note) ? pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, h2), r2 && r2.length ? m(r2) : null, note && pyX("div", { className: "muted small" }, note)) : pyX("div", null));
    }
    function pyFeeShare(rc, amt) {
      let s = rc.allocs.reduce((x, a) => x + a.amt, 0);
      return rc.fee && s > pyEPS ? pyR2(rc.fee * amt / s) : 0;
    }
    function pyRcView({ rc, onClose, onEdit, onMatch, onCredit }) {
      let { t, fmtDate, fmtDateTime } = J(), { data } = de(), P = pyUse(), M = P.model, c = P.rc.find((x) => x.id === rc.id) || rc, acc = pyAcc(data, c.acc), fcd = pyIsFcd(data, c), edits = (P.edits || {})[c.id] || [];
      let f = (lbl, val) => pyX("div", { className: "pv-f" }, pyX("span", { className: "muted small" }, lbl), pyX("b", null, val || "\u2014"));
      let lines = c.allocs.map((a) => ({ a, p: M.pis.get(a.pi) }));
      let B = t("pay.baht"), cut = pyR2(c.allocs.reduce((s2, a) => s2 + a.amt, 0)), fee = c.fee || 0, left = c.code ? pyR2(Math.max(0, c.left || 0)) : 0, wait = !c.code ? pyR2(c.left || c.amount) : 0;
      let thbOn = c.cur === "USD" && c.rate > 0 && !fcd, agrOk = lines.length > 0 && lines.every((x) => x.p && pyAgr(x.p)), tAgr = agrOk ? pyR2(lines.reduce((s2, x) => s2 + x.a.amt * pyAgr(x.p), 0)) : 0, tAct = pyR2(cut * (c.rate || 0)), fx = pyR2(tAct - tAgr), feeT = pyR2(fee * (c.rate || 0)), advT = pyR2((left + wait) * (c.rate || 0)), net = pyR2(c.amount * (c.rate || 0)), tot = pyR2(fx - feeT);
      let sum = pySumBox({ h1: t("pay.n.recH"), r1: [["", "\u2460 " + t("pay.bankSaid"), pyF2(c.amount) + " " + c.cur, wait > pyEPS ? "tot" : ""], fee > 0 && ["+", t("pay.fee"), pyF2(fee) + " " + c.cur], wait <= pyEPS && ["=", t("pay.sumCut"), pyF2(cut) + " " + c.cur, "tot"], left > pyEPS && ["", t("pay.n.advLeft"), pyF2(left) + " " + c.cur]], state: null, h2: t("pay.toThb"), r2: !thbOn ? [] : agrOk ? [["", t("pay.thbAgr"), pyF2(tAgr) + " " + B], ["", t("pay.thbAct", { r: pyF4(c.rate) }), pyF2(tAct) + " " + B], ["", t("pay.rateDiff"), pySgn(fx, B), pySgnCls(fx)], fee > 0 && ["", t("pay.feeIn", { n: pyF2(fee) + " USD" }), pySgn(-feeT, B)], advT > pyEPS && c.code && ["", left > pyEPS ? t("pay.n.advThb", { n: pyF2(left) + " USD" }) : t("pay.n.waitThb", { n: pyF2(wait) + " USD" }), pySgn(advT, B)], ["", t("pay.thbNetPlain"), pyF2(net) + " " + B, "tot"], fee > 0 && ["", t("pay.totalDiff"), pySgn(tot, B), pySgnCls(tot)]] : [["", t("pay.thbNet", { r: pyF4(c.rate) }), pyF2(net) + " " + B, "tot"]], note: fcd ? t("pay.n.fcdNote", { n: pyF2(c.amount) + " " + c.cur }) : !thbOn && c.cur === "USD" ? t("pay.noRate") : "" });
      let foot = pyF(pyX("span", { className: "sp" }), !c.code ? pyX(ie, { kind: "primary", icon: "check", id: "pv-match", onClick: onMatch }, t("pay.matchBtn")) : pyX(ie, { icon: "pencil", id: "pv-edit", onClick: onEdit }, t("common.edit")));
      return pyX(rt, { open: true, size: "lg", onClose, title: t("pay.n.viewTitle", { id: c.id }), footer: foot }, pyX("div", { className: "pv-grid" }, f(t("pay.n.colStatus"), c.void ? pyX("span", { className: "muted" }, t("pay.ov.cancelled")) : !c.code ? pyX("span", { className: "amber" }, t("pay.k.pending")) : left > pyEPS ? pyX("span", { className: "amber" }, t("pay.n.stAdv")) : pyX("span", { className: "pos" }, t("pay.n.stApplied"))), f(t("payment.receivedDate"), fmtDate(c.date)), f(t("pay.f.remitter"), c.remitter), f(t("pay.f.rate"), fcd ? t("pay.accFcd") : c.rate ? c.rate.toFixed(4) : ""), f(t("pay.f.acc"), acc ? pyAccLbl(acc) : c.acc), f(t("pay.f.bankRef"), c.bankRef), f(t("fields.note"), c.note), f(t("pay.by"), c.by)), sum, !c.code ? null : pyX("div", { className: "py-lb" }, t("pay.cutBills")), !c.code ? null : pyX("table", { className: "tbl pv-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null, "PI / REF"), pyX("th", null, t("fields.customer")), pyX("th", { className: "r" }, t("pay.r.cut")))), pyX("tbody", null, lines.map(({ a, p }) => pyX("tr", { key: a.pi }, pyX("td", { className: "mono" }, a.pi, p && p.ref ? pyX("span", { className: "muted" }, " / " + p.ref) : ""), pyX("td", null, p ? p.cust : c.cust), pyX("td", { className: "r num" }, Se(a.amt, 2) + " " + c.cur))))), edits.length > 0 && pyX("div", { className: "pv-hist" }, pyX("div", { className: "py-lb" }, t("pay.n.history")), edits.slice().reverse().map((e, i) => pyX("div", { key: i, className: "pn-edit" }, t("pay.n.edited", { at: fmtDateTime(e.at), by: e.by || "\u2014" }), " ", pyEditDiff(e.before, e.after).map((x) => t("pay.n.ef." + x.f) + " " + pyEdFmt(x.f, x.a, fmtDate) + " \u2192 " + pyEdFmt(x.f, x.b, fmtDate)).join(", ")))));
    }
    function pyPIView({ pi, onClose, onPay, onRc, onEditRc }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), p = P.model.pis.get(pi), [ed, setEd] = (0, pyR.useState)(false);
      if (!p) return null;
      let k = pyCat(p), r = p.cur === "THB" ? 1 : pyAgr(p), m = p.rows.find((v) => v.no === p.pi) || p.rows[0], rateDate = m && m.rateDate ? String(m.rateDate).slice(0, 10) : "";
      let cns = p.rows.filter((v) => v.amt < 0), gross = pyR2(p.rows.filter((v) => v.amt > 0).reduce((s2, v) => s2 + v.amt, 0));
      let hist = p.lines.filter((l) => !l.back && l.amt > pyEPS).map((l) => {
        let fx = p.cur === "USD" && r && l.rc.rate && !pyIsFcd(data, l.rc), a = r ? pyR2(l.amt * r) : null, b = fx ? pyR2(l.amt * l.rc.rate) : null;
        return { key: l.rc.id, rc: l.rc, amt: l.amt, a, b, d: fx ? pyR2(b - a) : null };
      }).sort((x, y) => x.rc.date.localeCompare(y.rc.date));
      let tot = (f2) => pyR2(hist.reduce((s2, h) => s2 + (h[f2] || 0), 0)), hasFx = hist.some((h) => h.d != null);
      hist.forEach((h) => { let fs = pyFeeShare(h.rc, h.amt); h.fee = fs; h.feeT = h.d != null ? pyR2(fs * h.rc.rate) : 0; h.fcd = p.cur === "USD" && pyIsFcd(data, h.rc); });
      let B = t("pay.baht"), cnSum = pyR2(cns.reduce((s2, v) => s2 + v.amt, 0)), net0 = pyR2(gross + cnSum), feeAll = tot("fee"), fcdAmt = pyR2(hist.filter((h) => h.fcd).reduce((s2, h) => s2 + h.amt, 0)), fxH = hist.filter((h) => h.d != null), sumOf = (arr, f2) => pyR2(arr.reduce((s2, h) => s2 + (h[f2] || 0), 0));
      let sumBox = pySumBox({ h1: t("pay.n.piSumH"), r1: [["", t("pay.n.piAmt"), pyF2(gross) + " " + p.cur], cns.length > 0 && ["\u2212", t("pay.n.cnLess", { n: cns.length }), pyF2(-cnSum) + " " + p.cur], ["\u2212", t("pay.n.paidN", { n: hist.length }), pyF2(p.paid) + " " + p.cur], feeAll > pyEPS && ["", t("pay.n.feeIncl"), pyF2(feeAll) + " " + p.cur, "muted"], ["=", t("pay.col.out"), pyF2(Math.max(0, p.out)) + " " + p.cur, "tot"]], state: null, h2: t("pay.toThb"), r2: p.cur !== "USD" || !r || !fxH.length ? [] : [["", t("pay.n.piThb", { r: pyF4(r) }), pyF2(net0 * r) + " " + B], Math.abs(sumOf(fxH, "a") - pyR2(net0 * r)) > pyEPS && ["", t("pay.n.rcAgr"), pyF2(sumOf(fxH, "a")) + " " + B], fxH.length > 0 && ["", t("pay.n.rcAct"), pyF2(sumOf(fxH, "b")) + " " + B], fxH.length > 0 && ["", t("pay.rateDiff"), pySgn(sumOf(fxH, "d"), B), pySgnCls(sumOf(fxH, "d"))], sumOf(fxH, "feeT") > pyEPS && ["", t("pay.n.feeThb"), pySgn(-sumOf(fxH, "feeT"), B)], sumOf(fxH, "feeT") > pyEPS && ["", t("pay.totalDiff"), pySgn(pyR2(sumOf(fxH, "d") - sumOf(fxH, "feeT")), B), Z(pySgnCls(pyR2(sumOf(fxH, "d") - sumOf(fxH, "feeT"))), "tot")]], note: p.cur === "THB" ? t("pay.n.thbPi") : !r ? t("pay.noRate") : fcdAmt > pyEPS ? t("pay.n.fcdNote", { n: pyF2(fcdAmt) + " USD" }) : "" });
      let st = { unpaid: ["amber", t("pay.ov.unpaid")], partial: ["amber", t("pay.n.cPartial")], paid: ["pos", t("pay.ov.paid")], cancelled: ["muted", t("pay.ov.cancelled")] }[k];
      let f = (lbl, val) => pyX("div", { className: "pv-f" }, pyX("span", { className: "muted small" }, lbl), pyX("b", null, val || "\u2014"));
      let open = k === "unpaid" || k === "partial";
      let foot = pyF(pyX("span", { className: "sp" }), hist.length > 0 && pyX(ie, { icon: ed ? "x" : "pencil", id: "piv-edit", onClick: () => hist.length === 1 && !ed ? onEditRc(hist[0].rc) : setEd(!ed) }, ed ? t("pay.n.stopEdit") : t("common.edit")), open && pyX(ie, { kind: "primary", icon: "plus", id: "piv-pay", onClick: onPay }, t("pay.n.btn")));
      return pyX(rt, { open: true, size: "lg", onClose, title: "PI " + p.pi + (p.ref ? " / " + p.ref : ""), footer: foot }, pyX("div", { className: "pv-grid" }, f(t("fields.customer"), (p.cust || "") + (p.code ? " (" + p.code + ")" : "")), f(t("pay.n.colStatus"), pyX("span", { className: st[0] }, st[1])), f(t("pay.n.invDate"), p.date ? fmtDate(p.date) : ""), f(t("pay.f.rate"), p.cur === "THB" ? "" : r ? pyF(r.toFixed(4), rateDate ? pyX("small", { className: "muted", style: { fontWeight: 400, display: "block", fontSize: 12 } }, t("pay.rateDateTxt", { d: fmtDate(rateDate) })) : null) : t("pay.noRate")), f(t("pay.col.due"), p.due ? fmtDate(p.due) : ""), !hist.length && f(t("pay.ov.colAmt"), pyF2(net0) + " " + p.cur), !hist.length && p.cur === "USD" && r && f(t("pay.n.piThbF"), pyF2(net0 * r) + " " + B)), hist.length > 0 && sumBox, cns.length > 0 && pyF(pyX("div", { className: "py-lb" }, t("pay.n.cnH")), pyX("div", { className: "pv-cn" }, cns.map((v, i) => pyX("div", { key: i }, pyX("span", { className: "mono" }, v.no), " ", pyX("b", { className: "neg" }, pySgn(v.amt, p.cur)), v.date ? pyX("span", { className: "muted small" }, " " + fmtDate(v.date)) : null)))), hist.length > 0 && pyX("div", { className: "py-lb" }, t("pay.n.payHist")), hist.length ? pyX("table", { className: "tbl pv-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.ov.fxColRc")), pyX("th", { className: "r" }, t("pay.r.cut")), hasFx && pyX("th", { className: "r" }, t("pay.r.gAgr")), hasFx && pyX("th", { className: "r" }, t("pay.r.gAct")), hasFx && pyX("th", { className: "r" }, t("pay.r.diff")), feeAll > pyEPS && pyX("th", { className: "r" }, t("pay.fee")), ed && pyX("th", null))), pyX("tbody", null, hist.map((h) => pyX("tr", { key: h.key, className: "clickable", onClick: () => ed ? onEditRc(h.rc) : onRc(h.rc) }, pyX("td", null, fmtDate(h.rc.date), pyX("small", { className: "d muted mono" }, h.rc.id + "  " + h.rc.remitter)), pyX("td", { className: "r num" }, Se(h.amt, 2) + " " + p.cur), hasFx && pyX("td", { className: "r num" }, h.a == null ? "\u2014" : Se(h.a, 2), h.a != null && pyX("small", { className: "d muted" }, r.toFixed(4))), hasFx && pyX("td", { className: "r num" }, h.b == null ? "\u2014" : Se(h.b, 2), h.b != null && pyX("small", { className: "d muted" }, h.rc.rate.toFixed(4) + " " + t("pay.r.at") + " " + fmtDate(h.rc.date))), hasFx && pyX("td", { className: Z("r num", h.d != null && pySgnCls(h.d)) }, h.d == null ? (h.fcd ? pyX("small", { className: "muted" }, "FCD") : "\u2014") : pySgn(h.d)), feeAll > pyEPS && pyX("td", { className: "r num neg" }, h.fee > pyEPS ? pySgn(-h.fee, p.cur) : "\u2014"), ed && pyX("td", { className: "r" }, pyX("span", { className: "linkbtn" }, t("pay.n.editThis"))))), hist.length > 1 && pyX("tr", { className: "pv-tot" }, pyX("td", null, pyX("b", null, t("common.total") + " (" + hist.length + ")")), pyX("td", { className: "r num" }, pyX("b", null, Se(tot("amt"), 2) + " " + p.cur)), hasFx && pyX("td", { className: "r num" }, pyX("b", null, Se(tot("a"), 2))), hasFx && pyX("td", { className: "r num" }, pyX("b", null, Se(tot("b"), 2))), hasFx && pyX("td", { className: Z("r num", pySgnCls(tot("d"))) }, pyX("b", null, pySgn(tot("d")))), feeAll > pyEPS && pyX("td", { className: "r num neg" }, pyX("b", null, pySgn(-feeAll, p.cur))), ed && pyX("td", null)))) : null, hist.length > 0 && pyX("p", { className: "fine" }, ed ? t("pay.n.pickToEdit") : t("pay.n.rowOpens")));
    }
