    var pyLastAcc = () => {
      try {
        return localStorage.getItem("tcc-ect-pay-acc") || "";
      } catch {
        return "";
      }
    };
    function pyRecord({ mode, rc, code: code0, pi: pi0, onClose }) {
      let { t, fmtDate } = J(), { toast, data } = de(), P = pyUse(), isEdit = mode === "edit", isMatch = mode === "match", isCredit = mode === "credit";
      let M2 = (0, pyR.useMemo)(() => isEdit ? pyModel(data, P.inv, P.rc.filter((x) => x.id !== rc.id), P.today) : null, [isEdit, data, P.inv, P.rc]), M = M2 || P.model;
      let accs = pyAccs(data), initAcc = rc ? rc.acc || "" : accs.some((a) => a.id === pyLastAcc()) ? pyLastAcc() : "";
      let [f, setF] = (0, pyR.useState)(() => rc ? { date: rc.date, remitter: rc.remitter, cur: rc.cur, amount: String(rc.amount), rate: rc.rate == null ? "" : String(rc.rate), hint: rc.hint || "", note: rc.note || "", acc: initAcc } : { date: P.today, remitter: "", cur: "USD", amount: "", rate: "", hint: pi0 || "", note: "", acc: initAcc });
      let [code, setCode] = (0, pyR.useState)(code0 || (rc == null ? void 0 : rc.code) || ""), [order, setOrder] = (0, pyR.useState)(() => isEdit ? rc.allocs.map((a) => a.pi) : pi0 ? [pi0] : []), [amts, setAmts] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, String(a.amt)])) : {}), [fee, setFee] = (0, pyR.useState)(isEdit && rc.fee ? String(rc.fee) : null), [useCredit, setUseCredit] = (0, pyR.useState)(true), [err, setErr] = (0, pyR.useState)({}), [busy, setBusy] = (0, pyR.useState)(false), [custQ, setCustQ] = (0, pyR.useState)(""), [showDate, setShowDate] = (0, pyR.useState)(false), [dupAsk, setDupAsk] = (0, pyR.useState)(null), [voidAsk, setVoidAsk] = (0, pyR.useState)(false), [why, setWhy] = (0, pyR.useState)(""), [split, setSplit] = (0, pyR.useState)("order");
      let accObj = pyAcc(data, f.acc), fcd = (accObj == null ? void 0 : accObj.type) === "FCD", cust = code ? M.custs.get(code) : null;
      let set = (k) => (e) => {
        let v = e && e.target ? e.target.value : e;
        setF((x) => ({ ...x, [k]: v })), setErr((x) => ({ ...x, [k]: void 0 }));
      };
      let pickAcc = (id) => {
        let a = pyAcc(data, id);
        setF((x) => ({ ...x, acc: id, cur: (a == null ? void 0 : a.type) === "FCD" ? "USD" : x.cur, rate: (a == null ? void 0 : a.type) === "FCD" ? "" : x.rate })), setErr((x) => ({ ...x, acc: void 0, rate: void 0 }));
      };
      (0, pyR.useEffect)(() => {
        let h = f.hint.trim();
        if (!h || isCredit || isEdit) return;
        let p = M.pis.get(h) || M.list.find((x) => x.ref && (x.ref === h || x.ref === h.padStart(4, "0")) && x.out > pyEPS);
        p && !p.cancelled && (setCode(p.code), setOrder((o) => o.includes(p.pi) ? o : [...o, p.pi]), !isMatch && setF((x) => ({ ...x, cur: fcd ? "USD" : p.cur })));
      }, [f.hint]);
      let openInv = code ? [...M.open, ...M.noBooking].filter((p) => p.code === code).sort((a, b) => (a.due || a.date || "").localeCompare(b.due || b.date || "")) : [];
      let creditEntry = code ? M.credit.find((c) => c.code === code) : null, creditRcs = creditEntry ? creditEntry.rcs.filter((c) => !rc || c.id !== rc.id) : [], creditAmt = pyR2(creditRcs.reduce((s, c) => s + c.left, 0)), useCr = isCredit || mode === "new" && useCredit && creditAmt > pyEPS;
      let cur = isCredit ? (creditEntry == null ? void 0 : creditEntry.cur) || "USD" : f.cur, money = isCredit ? 0 : isMatch ? rc.left || 0 : pyNum(f.amount), hasMoney = isCredit || isMatch || f.amount.trim() !== "", pool = pyR2(money + (useCr ? creditAmt : 0));
      let chosen = order.map((pi) => openInv.find((p) => p.pi === pi)).filter(Boolean), fullOut = pyR2(chosen.reduce((s, p) => s + p.out, 0)), feeCap = Math.max(50, money * 0.01), capIt = hasMoney && fullOut - pool > feeCap, defs = {}, remP = pool;
      let showSplit = chosen.length >= 2 && capIt, prop = showSplit && split === "prop", freeOut = pyR2(chosen.filter((p) => amts[p.pi] == null).reduce((s, p) => s + p.out, 0)), freePool = pyR2(pool - chosen.filter((p) => amts[p.pi] != null).reduce((s, p) => s + pyNum(amts[p.pi]), 0)), freeList = chosen.filter((p) => amts[p.pi] == null);
      for (let p of chosen) amts[p.pi] != null ? remP -= pyNum(amts[p.pi]) : (defs[p.pi] = prop ? p === freeList[freeList.length - 1] ? Math.max(0, pyR2(remP)) : Math.max(0, Math.floor(p.out * Math.max(0, freePool) / (freeOut || 1) * 100) / 100) : capIt ? Math.max(0, pyR2(Math.min(p.out, remP))) : p.out, remP = pyR2(remP - defs[p.pi]));
      let amtOf = (p) => amts[p.pi] != null ? pyNum(amts[p.pi]) : defs[p.pi], total = pyR2(chosen.reduce((s, p) => s + amtOf(p), 0)), gap = pyR2(total - pool), feeV = isCredit ? 0 : fee != null ? pyNum(fee) : hasMoney && gap > pyEPS && gap <= feeCap ? gap : 0, left = pyR2(pool + feeV - total);
      let actRate = pyNum(f.rate), thbMode = !fcd && cur === "USD" && actRate > 0, diffThb = thbMode ? pyR2(chosen.reduce((s, p) => {
        let ag = pyAgr(p);
        return s + (ag ? amtOf(p) * (actRate - ag) : 0);
      }, 0)) : null, rateWarn = thbMode ? chosen.map((p) => ({ p, agr: pyAgr(p) })).filter((x) => x.agr && Math.abs(actRate - x.agr) / x.agr > 0.05) : [];
      let toggle = (pi, on) => {
        setOrder((o) => on ? o.includes(pi) ? o : [...o, pi] : o.filter((x) => x !== pi)), on || setAmts((a) => {
          let n = { ...a };
          return delete n[pi], n;
        }), setErr((x) => ({ ...x, alloc: void 0 }));
      };
      let sug = !code && !isCredit ? pySuggest(M, P.rc, f.remitter) : [], custOpts = custQ.trim().length >= 2 ? [...M.custs.values()].filter((c) => (c.name || "").toLowerCase().includes(custQ.trim().toLowerCase()) || String(c.code).includes(custQ.trim())).slice(0, 8) : [];
      let save = async (dupOk) => {
        let e = {}, keep = !chosen.some((p) => amtOf(p) > pyEPS);
        if (!isCredit) {
          f.remitter.trim().length < 2 && (e.remitter = t("validation.required")), !(money > 0) && (e.amount = t("validation.positive")), !f.acc && (e.acc = t("pay.errAcc")), f.date > P.today && (e.date = t("pay.errFuture")), cur === "USD" && !fcd && !(actRate > 0) && (e.rate = t("pay.errRate")), fcd && cur !== "USD" && (e.acc = t("pay.errFcdCur"));
        } else keep && (e.alloc = t("pay.errPick"));
        !keep && left < -pyEPS && (e.alloc = t("pay.errOver", { n: Se(-left, 2) })), chosen.forEach((p) => {
          amtOf(p) > p.out + pyEPS ? e.alloc = t("pay.errExceedsPI", { pi: p.pi, n: Se(p.out, 2) }) : amtOf(p) < 0 && (e.alloc = t("pay.errZeroPI", { pi: p.pi }));
        }), setErr(e);
        if (Object.keys(e).filter((k) => e[k]).length) return;
        if (mode === "new" && !dupOk) {
          let rem = f.remitter.trim().toUpperCase(), dup = P.rc.find((x) => !x.void && x.date === f.date && x.cur === cur && Math.abs(x.amount - money) < 0.01 && (code && x.code === code || x.remitter === rem));
          if (dup) return setDupAsk(dup);
        }
        setBusy(true);
        let changed = [], need = chosen.map((p) => ({ pi: p.pi, amt: pyR2(amtOf(p)) })).filter((a) => a.amt > pyEPS), src = useCr && !keep ? creditRcs.map((c) => ({ ...c, allocs: c.allocs.map((a) => ({ ...a })), cap: c.left })) : [], main = null, rate = fcd || f.rate === "" ? null : actRate;
        if (mode === "new") main = { id: P.newId(f.date), date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur, amount: pyR2(money), rate, acc: f.acc, hint: f.hint.trim(), allocs: [], fee: pyR2(feeV), by: P.user.name, note: f.note.trim() };
        else if (isEdit) main = { ...rc, date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur, amount: pyR2(money), rate, acc: f.acc, allocs: [], fee: pyR2(feeV), note: f.note.trim() };
        else if (isMatch) main = { ...rc, code, cust: (cust == null ? void 0 : cust.name) || "", allocs: rc.allocs.map((a) => ({ ...a })), fee: pyR2((rc.fee || 0) + feeV), note: f.note.trim(), acc: f.acc, rate };
        let take = (target, n) => {
          for (let a of need) {
            if (n <= pyEPS) break;
            if (a.amt <= pyEPS) continue;
            let x = Math.min(a.amt, n), j = target.allocs.findIndex((y) => y.pi === a.pi);
            j >= 0 ? target.allocs[j].amt = pyR2(target.allocs[j].amt + x) : target.allocs.push({ pi: a.pi, amt: pyR2(x) }), a.amt = pyR2(a.amt - x), n = pyR2(n - x);
          }
        };
        for (let c of src) {
          let before = JSON.stringify(c.allocs);
          take(c, c.cap), before !== JSON.stringify(c.allocs) && changed.push(c);
        }
        main && (take(main, pyR2(main.amount + (main.fee || 0) - main.allocs.reduce((s, a) => s + a.amt, 0))), changed.push(main));
        let what = mode === "new" ? "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E07\u0E34\u0E19\u0E40\u0E02\u0E49\u0E32" : isMatch ? "\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 Invoice" : "\u0E43\u0E0A\u0E49\u0E40\u0E07\u0E34\u0E19\u0E17\u0E1A", logs = isEdit ? [[Pe(), rc.id, "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), pyRcSummary(main), "", P.user.name, ""]] : changed.map((c) => [Pe(), c.id, what, "", c.allocs.map((a) => a.pi + "=" + a.amt).join("; ") || "\u0E23\u0E2D\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48", "", P.user.name, c.fee ? "\u0E04\u0E48\u0E32\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21 " + c.fee : ""]);
        let ok = await P.saveRcs(changed.map(({ cap, left: _l, row, ...c }) => c), logs);
        if (ok && f.acc) try {
          localStorage.setItem("tcc-ect-pay-acc", f.acc);
        } catch {
        }
        setBusy(false), ok && (toast(isEdit ? t("pay.edited") : keep ? code ? t("pay.savedCredit") : t("pay.savedPending") : t("pay.saved")), onClose());
      };
      let doVoid = async () => {
        if (why.trim().length < 3) return setErr((x) => ({ ...x, why: t("pay.voidWhyReq") }));
        setBusy(true);
        let ok = await P.saveRcs([{ ...rc, void: true, voidReason: why.trim() }], [[Pe(), rc.id, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", "", P.user.name, why.trim()]]);
        setBusy(false), ok && (toast(t("pay.voided")), onClose());
      };
      let title = isEdit ? t("pay.editTitle", { id: rc.id }) : isMatch ? t("pay.matchTitle", { id: rc.id }) : isCredit ? t("pay.creditTitle") : t("pay.record");
      let L = isCredit ? pyX("div", { className: "py-l" }, pyX("div", { className: "py-lb" }, t("pay.col.credit")), pyX("div", { className: "py-big" }, pyMoney(cur, creditAmt)), pyX("p", { className: "fine" }, t("pay.creditHelp2"))) : pyX("div", { className: "py-l" }, !isEdit && !isMatch && pyF(pyX("label", { className: "py-lb", htmlFor: "pf-hint" }, t("pay.f.hintShort")), pyX("input", { id: "pf-hint", value: f.hint, onChange: set("hint"), placeholder: t("pay.f.hintPh2") })), pyX("label", { className: "py-lb", htmlFor: "pf-amt" }, t("pay.f.amountIn")), pyX("div", { className: Z("py-amtbox", err.amount && "bad") }, pyX("input", { id: "pf-amt", inputMode: "decimal", value: f.amount, disabled: isMatch, onChange: set("amount"), placeholder: "0.00", "aria-describedby": "pf-amt-err" }), fcd || isMatch ? pyX("span", { className: "py-cur" }, cur) : pyX("select", { id: "pf-cur", className: "py-cur", value: f.cur, onChange: set("cur"), "aria-label": t("pay.f.cur") }, pyX("option", { value: "USD" }, "USD"), pyX("option", { value: "THB" }, "THB"))), pyX("small", { id: "pf-amt-err", className: "err", "aria-live": "polite" }, err.amount || ""), pyX("label", { className: "py-lb", htmlFor: "pf-acc" }, t("pay.f.acc")), pyX("select", { id: "pf-acc", className: Z(err.acc && "bad"), value: f.acc, onChange: (e) => pickAcc(e.target.value) }, pyX("option", { value: "" }, t("pay.f.accPick")), accs.map((a) => pyX("option", { key: a.id, value: a.id }, a.code + " \u00B7 " + (a.type === "FCD" ? t("pay.accFcd") : t("pay.accThb"))))), pyX("small", { className: "err", "aria-live": "polite" }, err.acc || ""), pyX("div", { className: Z("py-g12", fcd && "one") }, !fcd && pyX("div", null, pyX("label", { className: "py-lb", htmlFor: "pf-rate" }, t("pay.f.rate")), pyX("input", { id: "pf-rate", className: Z(err.rate && "bad"), inputMode: "decimal", value: f.rate, onChange: set("rate"), placeholder: "0.0000" })), pyX("div", null, pyX("label", { className: "py-lb", htmlFor: "pf-rem" }, t("pay.f.remitter")), pyX("input", { id: "pf-rem", className: Z(err.remitter && "bad"), value: f.remitter, disabled: isMatch, onChange: set("remitter") }))), pyX("small", { className: "err", "aria-live": "polite" }, err.rate || err.remitter || ""), rateWarn.length > 0 && pyX("div", { className: "py-warn" }, pyX(V, { name: "alert", size: 14 }), t("pay.rateWarnShort", { a: rateWarn[0].agr.toFixed(4), n: Math.round(Math.abs(actRate - rateWarn[0].agr) / rateWarn[0].agr * 100) })), pyX("div", { className: "py-date" }, showDate || err.date ? pyX(ht, { id: "pf-date", value: f.date, onChange: set("date") }) : pyF(pyX("span", { className: "muted" }, t("payment.receivedDate"), " ", fmtDate(f.date)), !isMatch && pyX("button", { type: "button", className: "linkbtn", id: "pf-date-chg", onClick: () => setShowDate(true) }, t("pay.change"))), err.date && pyX("small", { className: "err" }, err.date)), pyX("label", { className: "py-lb", htmlFor: "pf-note" }, t("fields.note"), " ", pyX("span", { className: "muted" }, "(" + t("common.optional") + ")")), pyX("input", { id: "pf-note", value: f.note, onChange: set("note") }), isEdit && pyX("div", { className: "py-voidzone" }, voidAsk ? pyF(pyX("input", { id: "pf-why", value: why, placeholder: t("pay.voidWhyPh"), onChange: (e) => {
        setWhy(e.target.value), setErr((x) => ({ ...x, why: void 0 }));
      } }), pyX("small", { className: "err" }, err.why || ""), pyX("div", { className: "py-acts" }, pyX("button", { type: "button", className: "linkbtn", onClick: () => setVoidAsk(false) }, t("common.cancel")), pyX(ie, { kind: "danger", icon: "x", id: "pf-void-ok", disabled: busy, onClick: doVoid }, t("pay.voidOk")))) : pyX("button", { type: "button", className: "linkbtn neg", id: "pf-void", onClick: () => setVoidAsk(true) }, t("pay.voidThis"))));
      let R = pyX("div", { className: "py-r" }, cust ? pyX("div", { className: "py-custline" }, pyX(V, { name: "user", size: 16 }), pyX("b", null, cust.name), pyX("span", { className: "muted mono" }, cust.code), pyX("span", { className: "sp" }), !isCredit && !isEdit && pyX("button", { type: "button", className: "linkbtn", id: "pf-cust-x", onClick: () => {
        setCode(""), setOrder([]), setAmts({});
      } }, t("pay.changeCust"))) : pyX("div", { className: "py-findcust" }, pyX("label", { className: "py-lb", htmlFor: "pf-cust" }, t("pay.whose")), sug.length > 0 && pyX("div", { className: "py-sug" }, pyX("small", { className: "muted" }, t("pay.sugFrom")), sug.map((c) => pyX("button", { key: c.code, type: "button", className: "pi-chip", onClick: () => setCode(c.code) }, pyX(V, { name: "plus", size: 12 }), c.name))), pyX("div", { className: "py-cs" }, pyX("input", { id: "pf-cust", value: custQ, placeholder: t("pay.custPh"), onChange: (e) => setCustQ(e.target.value) }), custOpts.length > 0 && pyX("div", { className: "pis-list" }, custOpts.map((c) => pyX("button", { key: c.code, type: "button", className: "pis-opt", onClick: () => {
        setCode(c.code), setCustQ("");
      } }, pyX("b", null, c.name), pyX("small", null, c.code))))), pyX("p", { className: "fine" }, t("pay.noCustHelp"))), code && pyF(pyX("div", { className: "py-lb" }, t("pay.billsTick")), showSplit && pyX("div", { className: "py-split-opt", role: "radiogroup", "aria-label": t("pay.splitH") }, pyX("span", { className: "muted small" }, t("pay.splitH")), [["order", t("pay.splitOrder")], ["prop", t("pay.splitProp")]].map(([k, l]) => pyX("button", { key: k, type: "button", id: "pf-split-" + k, role: "radio", "aria-checked": split === k, className: Z("dchip", split === k && "on"), onClick: () => {
        setSplit(k), setAmts({});
      } }, l))), openInv.length === 0 ? pyX("p", { className: "muted" }, t("pay.noOpen")) : pyX("div", { className: "py-bills" }, pyX("table", { className: "alloc-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null), pyX("th", null, "PI / REF"), pyX("th", null, t("pay.col.due")), pyX("th", { className: "r" }, t("pay.col.out")), pyX("th", { className: "r" }, t("pay.thisTime")))), pyX("tbody", null, openInv.map((p) => {
        let on = order.includes(p.pi);
        return pyX("tr", { key: p.pi, className: on ? "on" : "" }, pyX("td", null, pyX("input", { type: "checkbox", id: "pf-ck-" + p.pi, checked: on, onChange: (e) => toggle(p.pi, e.target.checked), "aria-label": p.pi })), pyX("td", null, pyX("b", { className: "mono" }, p.pi), p.ref && pyX("small", { className: "muted mono" }, " / " + p.ref)), pyX("td", { className: "nw" }, p.due ? fmtDate(p.due) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r nw" }, pyMoney(p.cur, p.out)), pyX("td", { className: "r" }, on ? pyX("div", { className: "py-cutcell" }, pyX("input", { id: "pf-a-" + p.pi, className: "alloc-in", inputMode: "decimal", value: amts[p.pi] != null ? amts[p.pi] : defs[p.pi], onChange: (e) => setAmts({ ...amts, [p.pi]: e.target.value }) }), pyX("small", { className: "muted" }, p.net > pyEPS ? Math.round((amtOf(p) + p.paid) / p.net * 100) + "%" : "")) : null));
      })))), mode === "new" && creditAmt > pyEPS && pyX("label", { className: "py-cr" }, pyX("input", { type: "checkbox", id: "pf-usecr", checked: useCredit, onChange: (e) => setUseCredit(e.target.checked) }), t("pay.useCredit2", { n: pyMoney(cur, creditAmt) }))));
      let sumItem = (lbl, v, cls) => pyX("div", { className: "py-si" }, pyX("small", null, lbl), pyX("b", { className: cls || "" }, v));
      let foot = pyF(pyX("div", { className: "py-sum" }, chosen.length ? pyF(sumItem(t("pay.sumCut"), pyMoney(cur, total)), !isCredit && pyX("div", { className: "py-si" }, pyX("small", null, t("pay.fee")), pyX("input", { id: "pf-fee", className: "alloc-in py-fee", inputMode: "decimal", value: fee != null ? fee : feeV ? String(feeV) : "", placeholder: "0", onChange: (e) => setFee(e.target.value) })), hasMoney ? left >= -pyEPS ? sumItem(t("pay.leftCarry"), pyMoney(cur, left), left > pyEPS ? "pos" : "") : sumItem(t("pay.short"), pyMoney(cur, -left), "neg") : sumItem(t("pay.leftCarry"), t("pay.enterAmt"), "muted"), !fcd && cur === "USD" && sumItem(t("pay.r.diff"), diffThb == null ? t("pay.enterRate") : xl(diffThb, 2), diffThb == null ? "muted" : diffThb < 0 ? "neg" : diffThb > 0 ? "pos" : "")) : pyX("span", { className: "muted py-nobill" }, code ? t("pay.noBillPicked") : t("pay.noCustYet"))), err.alloc && pyX("span", { className: "err py-ferr", "aria-live": "polite" }, err.alloc), pyX(ie, { kind: "primary", icon: "save", id: "pf-save", disabled: busy, onClick: () => save(false) }, busy ? t("pay.saving") : t("common.save")));
      return pyX(rt, { open: true, size: "xl", onClose, title, footer: foot }, pyX("div", { className: "py-split" }, L, R), pyX(Ua, { open: !!dupAsk, title: t("pay.dupT"), message: dupAsk ? t("pay.dupMsg", { id: dupAsk.id, r: dupAsk.remitter, a: pyMoney(dupAsk.cur, dupAsk.amount), by: dupAsk.by || "\u2014" }) : "", okLabel: t("pay.dupOk"), onCancel: () => setDupAsk(null), onOk: () => {
        setDupAsk(null), save(true);
      } }));
    }
