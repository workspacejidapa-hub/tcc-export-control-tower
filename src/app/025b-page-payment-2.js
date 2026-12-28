    var pyAccs = (data) => (data.master.bankAccount || []).filter((a) => a.active !== false);
    var pyAcc = (data, id) => (data.master.bankAccount || []).find((a) => a.id === id) || null;
    var pyIsFcd = (data, c) => {
      var _a;
      return ((_a = pyAcc(data, c.acc)) == null ? void 0 : _a.type) === "FCD";
    };
    var pyAccLbl = (a) => a ? a.code + " (" + (a.type === "FCD" ? "FCD" : "\u0E1A\u0E32\u0E17") + ")" : "\u2014";
    var pyAgr = (p) => {
      let m = p.rows.find((v) => v.no === p.pi) || p.rows[0];
      return p.cur === "USD" && m && m.rate ? m.rate : null;
    };
    var pyRcSummary = (c) => [c.date, c.remitter, c.cur + " " + c.amount, "rate " + (c.rate || "-"), "fee " + (c.fee || 0), c.allocs.map((a) => a.pi + "=" + a.amt).join("; ")].join(" | ");
    function pyRecord({ mode, rc, code: code0, pi: pi0, onClose }) {
      let { t, fmtDate } = J(), { toast, data } = de(), P = pyUse(), isEdit = mode === "edit", M2 = (0, pyR.useMemo)(() => isEdit ? pyModel(data, P.inv, P.rc.filter((x) => x.id !== rc.id), P.today) : null, [isEdit, data, P.inv, P.rc]), M = M2 || P.model, [dupAsk, setDupAsk] = (0, pyR.useState)(null);
      let lockedMoney = mode === "match" || mode === "credit", [f, setF] = (0, pyR.useState)(() => rc ? { date: rc.date, remitter: rc.remitter, cur: rc.cur, amount: rc.amount, rate: rc.rate == null ? "" : rc.rate, hint: rc.hint || "", note: rc.note || "", acc: rc.acc || "" } : { date: P.today, remitter: "", cur: "USD", amount: "", rate: "", hint: pi0 || "", note: "", acc: "" }), [code, setCode] = (0, pyR.useState)(code0 || (rc == null ? void 0 : rc.code) || ""), [sel, setSel] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, true])) : pi0 ? { [pi0]: true } : {}), [amts, setAmts] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, a.amt])) : {}), [fee, setFee] = (0, pyR.useState)(isEdit && rc.fee ? rc.fee : null), [useCredit, setUseCredit] = (0, pyR.useState)(true), [err, setErr] = (0, pyR.useState)({}), [busy, setBusy] = (0, pyR.useState)(false), [custQ, setCustQ] = (0, pyR.useState)("");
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
      let set = (k) => (e) => setF({ ...f, [k]: e.target ? e.target.value : e }), accs = pyAccs(data), accObj = pyAcc(data, f.acc), fcd = (accObj == null ? void 0 : accObj.type) === "FCD", pickAcc = (id) => {
        let a = pyAcc(data, id);
        setF({ ...f, acc: id, cur: (a == null ? void 0 : a.type) === "FCD" ? "USD" : f.cur, rate: (a == null ? void 0 : a.type) === "FCD" ? "" : f.rate });
        setErr((x) => ({ ...x, acc: void 0, rate: (a == null ? void 0 : a.type) === "FCD" ? void 0 : x.rate }));
      }, actRate = pyNum(f.rate), rateWarn = !fcd && cur === "USD" && actRate > 0 ? chosen.map((p) => ({ p, agr: pyAgr(p) })).filter((x) => x.agr && Math.abs(actRate - x.agr) / x.agr > 0.05) : [];
      let save = async (keep, dupOk) => {
        let e = {};
        mode !== "credit" && f.remitter.trim().length < 2 && (e.remitter = t("validation.required")), (mode === "new" || isEdit) && f.date > P.today && (e.date = t("pay.errFuture")), (mode === "new" || isEdit || mode === "match") && !f.acc && (e.acc = t("pay.errAcc")), mode !== "credit" && f.cur === "USD" && !fcd && !(pyNum(f.rate) > 0) && (e.rate = t("pay.errRate")), fcd && f.cur !== "USD" && (e.acc = t("pay.errFcdCur")), mode !== "credit" && !(money > 0) && (e.amount = t("validation.positive")), !keep && !chosen.length && (e.inv = t("pay.errPick")), !keep && left < -pyEPS && (e.alloc = t("pay.errOver", { n: Se(-left, 2) })), chosen.forEach((p) => {
          amtOf(p) > p.out + pyEPS && (e["a" + p.pi] = t("pay.errExceeds", { n: Se(p.out, 2) })), amtOf(p) <= 0 && (e["a" + p.pi] = t("validation.positive"));
        }), setErr(e);
        if (Object.keys(e).length) return;
        if (mode === "new" && !dupOk) {
          let rem = f.remitter.trim().toUpperCase(), dup = P.rc.find((x) => !x.void && x.date === f.date && x.cur === f.cur && Math.abs(x.amount - money) < 0.01 && (code && x.code === code || x.remitter === rem));
          if (dup) return setDupAsk({ dup, keep });
        }
        setBusy(true);
        let changed = [], need = keep ? [] : chosen.map((p) => ({ pi: p.pi, amt: pyR2(amtOf(p)) })), src = useCr && !keep ? creditRcs.map((c) => ({ ...c, allocs: c.allocs.map((a) => ({ ...a })), cap: c.left })) : [], main = null;
        if (mode === "new") main = { id: P.newId(f.date), date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur: f.cur, amount: pyR2(money), rate: fcd || f.rate === "" ? null : pyNum(f.rate), acc: f.acc, hint: f.hint.trim(), allocs: [], fee: pyR2(feeV), by: P.user.name, note: f.note.trim() };
        else if (isEdit) main = { ...rc, date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur: f.cur, amount: pyR2(money), rate: fcd || f.rate === "" ? null : pyNum(f.rate), acc: f.acc, allocs: [], fee: pyR2(feeV), note: f.note.trim() };
        else if (mode === "match") main = { ...rc, code, cust: (cust == null ? void 0 : cust.name) || "", allocs: rc.allocs.map((a) => ({ ...a })), fee: pyR2((rc.fee || 0) + feeV), note: f.note.trim(), acc: f.acc, rate: fcd || f.rate === "" ? null : pyNum(f.rate) };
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
      return pyX(rt, { open: true, size: "lg", onClose, title, sub: mode === "credit" ? cust == null ? void 0 : cust.name : t("pay.recordSub"), footer: foot }, pyX("div", { className: "pf" }, mode === "credit" ? pyX("div", { className: "pf-summary" }, pyX("div", null, pyX("small", null, t("pay.col.credit")), pyX("b", null, pyMoney(cur, creditAmt)))) : pyX("div", { className: "pf-grid py-g2" }, pyX($, { label: t("pay.f.remitter"), error: err.remitter, hint: t("payment.remitterHint") }, pyX("input", { id: "pf-rem", value: f.remitter, disabled: mode === "match", onChange: set("remitter") })), pyX($, { label: t("payment.receivedDate"), error: err.date }, mode === "match" ? pyX("div", { className: "ro-val" }, fmtDate(f.date)) : pyX(ht, { id: "pf-date", value: f.date, onChange: set("date") })), pyX($, { label: t("pay.f.acc"), error: err.acc, required: true, span: 2 }, pyX("div", { className: "py-accs" }, accs.map((a) => pyX("label", { key: a.id, className: Z("chip", f.acc === a.id && "on") }, pyX("input", { type: "radio", name: "pf-acc", id: "pf-acc-" + a.code, checked: f.acc === a.id, onChange: () => pickAcc(a.id) }), pyX("b", null, a.code), pyX("small", null, a.type === "FCD" ? t("pay.accFcd") : t("pay.accThb")))))), pyX($, { label: t("pay.col.amount"), error: err.amount }, pyX("div", { className: "py-amt" }, pyX("select", { id: "pf-cur", value: f.cur, disabled: lockedMoney || fcd, onChange: set("cur") }, pyX("option", { value: "USD" }, "USD"), pyX("option", { value: "THB" }, "THB")), pyX("input", { id: "pf-amt", type: "number", step: "0.01", value: f.amount, disabled: lockedMoney, onChange: set("amount") }))), fcd ? pyX($, { label: t("pay.f.rate") }, pyX("div", { className: "ro-val muted" }, t("pay.fcdNoRate"))) : pyX($, { label: t("pay.f.rate"), hint: f.cur === "USD" ? t("pay.f.rateReq") : t("pay.f.rateHint"), error: err.rate, required: f.cur === "USD" }, pyX("input", { id: "pf-rate", type: "number", step: "0.0001", value: f.rate, onChange: set("rate") })), mode === "new" && pyX($, { label: t("pay.f.hint"), hint: t("pay.f.hintHelp"), span: 2 }, pyX("input", { id: "pf-hint", value: f.hint, onChange: set("hint"), placeholder: t("pay.f.hintPh") }))), mode !== "credit" && pyX("div", { className: "pf-block" }, pyX("div", { className: "pfb-h" }, pyX("b", null, t("fields.customer"))), cust ? pyX("div", { className: "pis-chosen" }, pyX(V, { name: "user", size: 16 }), pyX("b", null, cust.name), pyX("span", { className: "muted mono" }, cust.code), mode !== "credit" && pyX("button", { type: "button", className: "icon-btn", id: "pf-cust-x", onClick: () => {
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
    function pyRepRows(P, d, keep) {
      let M = P.model, out = [];
      for (let c of P.rc.filter((x) => x.date === d && !x.void && keep(x)).sort((a, b) => a.id.localeCompare(b.id))) {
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
      let all = P.rc.filter((c) => c.date === d && !c.void), isF = (c) => pyIsFcd(data, c), rcs = all.filter((c) => !isF(c)), fcs = all.filter(isF), rows = pyRepRows(P, d, (c) => !isF(c)), frows = pyRepRows(P, d, isF), any = rows.length + frows.length > 0, sig = all.map((c) => [c.id, c.amount, c.cur, c.rate, c.fee, c.acc, c.allocs.map((a) => a.pi + a.amt).join("")].join("|")).sort().join(";"), rep = (data.reports || []).find((r) => r.date === "pay:" + d), status = !rep || !rep.sentAt ? "notSent" : rep.signature === sig ? "sent" : "revised";
      let sum = (k) => pyR2(rows.reduce((a, r) => a + (r[k] || 0), 0)), sumCur = (cur) => pyR2(rows.filter((r) => r.rc.cur === cur).reduce((a, r) => a + r.amt, 0)), feeThb = pyR2(rcs.reduce((a, c) => a + (c.fee || 0) * (c.cur === "USD" ? c.rate || 0 : 1), 0)), noRate = rcs.some((c) => c.cur === "USD" && !c.rate), agrRows = rows.filter((r) => r.thbAgr != null && r.thbAct != null), diff = pyR2(agrRows.reduce((a, r) => a + r.thbAct - r.thbAgr, 0)), netThb = pyR2(rcs.reduce((a, c) => a + c.amount * (c.cur === "USD" ? c.rate || 0 : 1), 0));
      let mark = () => {
        update((D) => {
          D.reports = D.reports || [];
          let r = D.reports.find((x) => x.date === "pay:" + d), v = { date: "pay:" + d, sentAt: Pe(), sentBy: user.id, signature: sig };
          r ? Object.assign(r, v) : D.reports.push(v);
        }, { module: "payment", ref: "Daily Report " + d, activity: "Report marked as sent to Accounting", prev: { status }, next: { status: "sent", receipts: all.length } }), P.log([[Pe(), "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 " + d, "\u0E2A\u0E48\u0E07\u0E1D\u0E48\u0E32\u0E22\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E41\u0E25\u0E49\u0E27", "", all.length + " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "", user.name, ""]]), setAsk(false), toast(t("payment.markedSent"));
      };
      let rate = (v, dt) => v ? pyF(v.toFixed(4), pyX("small", { className: "d" }, fmtDate(dt))) : pyX("span", { className: "muted" }, "\u2014"), thb = (v) => v == null ? pyX("span", { className: "amber" }, t("pay.noRate")) : Se(v, 2), dcell = (r) => r.thbAgr != null && r.thbAct != null && r.agr ? pyX("b", { className: r.thbAct - r.thbAgr < 0 ? "neg" : r.thbAct - r.thbAgr > 0 ? "pos" : "" }, xl(r.thbAct - r.thbAgr, 2)) : pyX("span", { className: "muted" }, "\u2014");
      let table = pyX("div", { className: "tbl-wrap" }, pyX("table", { className: "tbl rep py-rep" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.col.rc")), pyX("th", null, t("pay.r.cust")), pyX("th", null, "Invoice / REF"), pyX("th", { className: "r" }, t("pay.r.cut")), pyX("th", { className: "r" }, t("pay.r.agr")), pyX("th", { className: "r" }, t("pay.r.act")), pyX("th", { className: "r" }, t("pay.r.thbAgr")), pyX("th", { className: "r" }, t("pay.r.thbAct")), pyX("th", { className: "r" }, t("pay.r.diff")), pyX("th", { className: "r" }, t("pay.fee")))), pyX("tbody", null, rows.map((r, i) => pyX("tr", { key: i, className: r.first ? "py-first" : "" }, pyX("td", { className: "mono" }, r.first ? pyF(r.rc.id, pyX("small", { className: "d" }, pyAccLbl(pyAcc(data, r.rc.acc)))) : ""), pyX("td", null, r.first ? pyF(r.rc.cust || pyX("span", { className: "amber" }, t("pay.k.pending")), pyX("small", { className: "d" }, t("pay.r.from", { n: r.rc.remitter }))) : ""), pyX("td", null, r.pi ? pyF(pyX("span", { className: "mono" }, r.pi), r.ref && pyX("small", { className: "d mono" }, r.ref)) : pyX("span", { className: r.kind === "pending" ? "amber" : "pos" }, t("pay.k." + r.kind))), pyX("td", { className: "num" }, pyMoney(r.rc.cur, r.amt)), pyX("td", { className: "num" }, rate(r.agr, r.agrDate)), pyX("td", { className: "num" }, r.rc.cur === "USD" ? rate(r.act, r.rc.date) : pyX("span", { className: "muted" }, "THB")), pyX("td", { className: "num" }, r.thbAgr == null ? pyX("span", { className: "muted" }, "\u2014") : Se(r.thbAgr, 2)), pyX("td", { className: "num" }, thb(r.thbAct)), pyX("td", { className: "num" }, dcell(r)), pyX("td", { className: "num" }, r.fee ? Se(r.fee, 2) : "")))), pyX("tfoot", null, pyX("tr", null, pyX("td", { colSpan: 3 }, t("common.total")), pyX("td", { className: "num" }, sumCur("USD") ? pyX("div", null, "USD " + Se(sumCur("USD"), 2)) : null, sumCur("THB") ? pyX("div", null, "THB " + Se(sumCur("THB"), 2)) : null), pyX("td", null), pyX("td", null), pyX("td", { className: "num" }, Se(sum("thbAgr"), 2)), pyX("td", { className: "num" }, Se(sum("thbAct"), 2)), pyX("td", { className: "num" }, pyX("b", { className: diff < 0 ? "neg" : diff > 0 ? "pos" : "" }, xl(diff, 2))), pyX("td", { className: "num" }, Se(pyR2(rcs.reduce((a, c) => a + (c.fee || 0), 0)), 2))))));
      let ftot = pyR2(frows.reduce((a, r) => a + r.amt, 0)), ffee = pyR2(fcs.reduce((a, c) => a + (c.fee || 0), 0)), fnet = pyR2(fcs.reduce((a, c) => a + c.amount, 0)), ftable = pyX("div", { className: "tbl-wrap" }, pyX("table", { className: "tbl rep py-rep" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.col.rc")), pyX("th", null, t("pay.r.cust")), pyX("th", null, "Invoice / REF"), pyX("th", null, t("pay.f.acc")), pyX("th", { className: "r" }, t("pay.r.cutUsd")), pyX("th", { className: "r" }, t("pay.fee")))), pyX("tbody", null, frows.map((r, i) => {
        var _a;
        return pyX("tr", { key: i, className: r.first ? "py-first" : "" }, pyX("td", { className: "mono" }, r.first ? r.rc.id : ""), pyX("td", null, r.first ? pyF(r.rc.cust || pyX("span", { className: "amber" }, t("pay.k.pending")), pyX("small", { className: "d" }, t("pay.r.from", { n: r.rc.remitter }))) : ""), pyX("td", null, r.pi ? pyF(pyX("span", { className: "mono" }, r.pi), r.ref && pyX("small", { className: "d mono" }, r.ref)) : pyX("span", { className: r.kind === "pending" ? "amber" : "pos" }, t("pay.k." + r.kind))), pyX("td", null, r.first ? pyF((_a = pyAcc(data, r.rc.acc)) == null ? void 0 : _a.code, pyX("small", { className: "d" }, (pyAcc(data, r.rc.acc) || {}).accountNo || "")) : ""), pyX("td", { className: "num" }, "USD " + Se(r.amt, 2)), pyX("td", { className: "num" }, r.fee ? Se(r.fee, 2) : ""));
      })), pyX("tfoot", null, pyX("tr", null, pyX("td", { colSpan: 4 }, t("common.total")), pyX("td", { className: "num" }, "USD " + Se(ftot, 2)), pyX("td", { className: "num" }, Se(ffee, 2)))))), fnetBox = pyX("div", { className: "py-net" }, pyX("div", { className: "tot" }, pyX("span", null, t("pay.r.fcdNet")), pyX("b", null, "USD " + Se(fnet, 2))));
      let secs = () => pyF(rows.length > 0 && pyF(pyX("h3", { className: "py-sec" }, t("pay.r.secThb")), table, net), frows.length > 0 && pyF(pyX("h3", { className: "py-sec" }, t("pay.r.secFcd")), ftable, fnetBox));
      let net = pyX("div", { className: "py-net" }, pyX("div", null, pyX("span", null, t("pay.r.sumAct")), pyX("b", null, "THB " + Se(sum("thbAct"), 2))), pyX("div", null, pyX("span", null, t("pay.r.feeThb")), pyX("b", null, "\u2212 THB " + Se(feeThb, 2))), pyX("div", { className: "tot" }, pyX("span", null, t("pay.r.net")), pyX("b", null, "THB " + Se(netThb, 2))));
      return pyF(pyX(St, { title: t("payment.tabReport"), sub: t("pay.repSub") }), pyX("div", { className: "toolbar" }, pyX($, { label: t("payment.receivedDate") }, pyX(ht, { id: "rep-date", value: d, onChange: (e) => setD(e.target.value) })), pyX("div", { className: "date-chips" }, dates.slice(0, 7).map((x) => pyX("button", { key: x, type: "button", className: Z("dchip", x === d && "on"), onClick: () => setD(x) }, fmtDate(x)))), pyX("span", { className: "sp" }), pyX("div", { className: "sub-status" }, pyX("span", { className: "lbl" }, t("payment.submission")), pyX(De, { status }), (rep == null ? void 0 : rep.sentAt) && pyX("small", { className: "muted" }, " ", fmtDateTime(rep.sentAt))), pyX(ie, { icon: "printer", id: "rep-print", onClick: () => setPv(true), disabled: !any }, t("payment.printPreview")), pyX(ie, { kind: "green", icon: "send", id: "rep-sent", onClick: () => setAsk(true), disabled: !any || status === "sent" }, t("payment.markSent"))), status === "revised" && pyX(Nt, { kind: "warn", title: t("status.revised") }, t("payment.revisedText")), noRate && pyX(Nt, { kind: "warn" }, t("pay.noRateWarn")), any ? pyF(secs(), pyX("p", { className: "fine" }, t("pay.r.note"))) : pyX("div", { className: "empty-box" }, t("payment.noReceiptsDate", { d: fmtDate(d) })), pyX(Ua, { open: ask, title: t("payment.markSent"), message: t("payment.markSentMsg", { d: fmtDate(d) }), onCancel: () => setAsk(false), onOk: mark }), pyX(rt, { open: pv, size: "xl", onClose: () => setPv(false), title: t("payment.printPreview"), footer: pyF(pyX(ie, { icon: "x", onClick: () => setPv(false) }, t("common.close")), pyX(ie, { kind: "primary", icon: "printer", id: "rep-do-print", onClick: () => {
        try {
          window.print();
        } catch {
        }
      } }, t("payment.print"))) }, pyX(pyFit, null, pyX("div", { className: "a4 print-area py-a4" }, pyX("div", { className: "a4-head" }, pyX("div", null, pyX("b", null, data.settings.company.name), pyX("span", null, data.settings.company.nameTh)), pyX("div", { className: "a4-title" }, pyX("h2", null, t("payment.reportTitle")), pyX("span", null, t("payment.receivedDate"), ": ", pyX("b", null, fmtDate(d)))), pyX("div", { className: "a4-meta" }, pyX("span", null, t("payment.printedBy", { by: user.name })), pyX("span", null, fmtDateTime(Pe())))), secs(), pyX("div", { className: "a4-sign" }, ["prepared", "checked", "accounting"].map((k) => pyX("div", { key: k }, pyX("span", null), pyX("small", null, t("payment.sign." + k)))))))));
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
