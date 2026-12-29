    function pyPage() {
      let { params } = de(), { t } = J(), P = pyUse(), [modal, setModal] = (0, pyR.useState)(null), [imp, setImp] = (0, pyR.useState)(false), [rep, setRep] = (0, pyR.useState)(null);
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
      return pyX("div", { className: "page" }, pyX(St, { title: t("nav.payment"), actions: pyF(pyX(ie, { icon: "upload", kind: "ghost", id: "pay-imp", onClick: () => setImp(true) }, t("pay.import")), pyX(ie, { kind: "primary", icon: "plus", id: "pay-new", onClick: () => setModal({ mode: "new" }) }, t("pay.n.btn"))) }), demoLine, pyX(pyToday, { onModal: setModal, onReport: (d) => setRep({ date: d }) }), pyX(pyOverview, { onPI: (p, open) => open && setModal({ mode: "new", pi: p.pi }) }), modal && pyX(pyPay, { ...modal, onClose: () => setModal(null) }), imp && pyX(pyImport, { onClose: () => setImp(false) }), rep && pyX(pyReport, { date0: rep.date, onClose: () => setRep(null) }));
    }
    function pyToday({ onModal, onReport }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), M = P.model, [d, setD] = (0, pyR.useState)(P.today), [view, setView] = (0, pyR.useState)("day");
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
      let cutTxt = (c) => c.void ? t("pay.rcSt.void") : !c.code ? pyX("span", { className: "amber" }, t("pay.n.waitSales")) : pyF(pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi + " (" + Se(a.amt, 2) + ")").join(", ") || "\u2014"), c.left > pyEPS && pyX("small", { className: "d pos" }, t("pay.carryN", { n: Se(c.left, 2) })));
      let act = (c) => pyX("button", { type: "button", className: "linkbtn", id: "td-act-" + c.id, onClick: (e) => {
        e.stopPropagation(), onModal(c.code ? { mode: "edit", rc: c } : { mode: "match", rc: c });
      } }, c.code ? t("pay.viewEdit") : t("pay.matchBtn"));
      let open = (c) => onModal(c.code ? { mode: "edit", rc: c } : { mode: "match", rc: c });
      let rcCols = (withDate) => [...withDate ? [{ key: "d", label: t("payment.receivedDate"), render: (c) => fmtDate(c.date) }] : [], { key: "r", label: t("pay.r.cust"), className: "wrap", render: (c) => pyF(pyX("b", null, c.cust || c.remitter), c.cust && pyX("small", { className: "d muted" }, c.remitter)) }, { key: "a", label: t("pay.col.amount"), align: "right", render: (c) => pyX("b", { className: "pos num" }, pySgn(c.amount, c.cur)) }, { key: "acc", label: t("pay.f.acc"), render: (c) => pyF(pyAccLbl(pyAcc(data, c.acc)), c.rate && !pyIsFcd(data, c) ? pyX("small", { className: "d muted" }, t("pay.rateTxt", { r: c.rate.toFixed(4) })) : null) }, { key: "m", label: t("pay.cutBills"), className: "wrap", render: cutTxt }, { key: "x", label: "", align: "right", render: act }];
      let body = view === "pend" ? pyX(Je, { rowKey: (c) => c.id, rows: M.pending, onRow: open, empty: t("pay.pendingEmpty"), cols: rcCols(true) }) : view === "adv" ? pyX(Je, { rowKey: (c) => c.code, rows: M.credit, onRow: (c) => onModal({ mode: "credit", code: c.code }), empty: t("pay.creditEmpty"), cols: [{ key: "n", label: t("fields.customer"), className: "wrap", render: (c) => pyX("b", null, c.name) }, { key: "a", label: t("pay.col.credit"), align: "right", render: (c) => pyX("b", { className: "pos num" }, pySgn(c.amt, c.cur)) }, { key: "f", label: t("pay.crFrom"), render: (c) => c.rcs.map((r) => fmtDate(r.date)).join(", ") }, { key: "x", label: "", align: "right", render: () => pyX("span", { className: "linkbtn" }, t("pay.useForBill")) }] }) : pyX(Je, { rowKey: (c) => c.id, rows: dayRows, onRow: open, empty: P.loading ? t("pay.loading") : t("pay.noMoneyDay"), cols: rcCols(false) });
      return pyX("section", { className: "py-sec-box" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, view === "pend" ? t("pay.n.pendH") : view === "adv" ? t("pay.n.advH") : t("pay.dayH")), pyX("span", { className: "sp" }), view === "day" ? pyX("div", { className: "py-daynav" }, pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-prev", "aria-label": t("pay.prevDay"), onClick: () => go(-1) }, pyX(V, { name: "chevronLeft", size: 16 })), pyX(ht, { id: "day-date", value: d, onChange: (e) => e.target.value && e.target.value <= P.today && setD(e.target.value) }), d === P.today && pyX("span", { className: "muted small" }, t("pay.todayTag")), pyX("button", { type: "button", className: "btn btn-ghost btn-icon", id: "day-next", "aria-label": t("pay.nextDay"), disabled: d >= P.today, onClick: () => go(1) }, pyX(V, { name: "chevronRight", size: 16 }))) : pyX("button", { type: "button", className: "linkbtn", id: "day-back", onClick: () => setView("day") }, t("pay.backToDay"))), view === "day" && (M.pending.length > 0 || M.credit.length > 0) && pyX("div", { className: "py-queues" }, M.pending.length > 0 && pyX("button", { type: "button", className: "linkbtn amber", id: "day-pend", onClick: () => setView("pend") }, t("pay.n.pendLink", { n: M.pending.length, a: tot(M.pending, (c) => c.left || c.amount) })), M.pending.length > 0 && M.credit.length > 0 && pyX("span", { className: "muted" }, "|"), M.credit.length > 0 && pyX("button", { type: "button", className: "linkbtn", id: "day-cr", onClick: () => setView("adv") }, t("pay.crLink", { n: M.credit.length, a: tot(M.credit, (c) => c.amt) }))), body, view === "day" && pyX("div", { className: "py-day-foot" }, pyX("span", null, t("pay.dayTotal"), ": ", pyX("b", null, "THB " + Se(thbNet, 2)), fcdUsd ? pyF(" \u00A0 ", t("pay.fcdIn"), " ", pyX("b", null, "USD " + Se(fcdUsd, 2))) : null), pyX("span", { className: "sp" }), pyX(ie, { icon: "printer", id: "day-rep", disabled: !dayRows.length, onClick: () => onReport(d) }, t("pay.printForAcc"))));
    }
