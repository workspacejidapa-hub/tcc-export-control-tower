    var pyLastAcc = () => {
      try {
        return localStorage.getItem("tcc-ect-pay-acc") || "";
      } catch {
        return "";
      }
    };
    var pyF2 = (n) => Se(n, 2), pyF4 = (n) => (Number(n) || 0).toFixed(4), pySign = (n) => (n > pyEPS ? "+" : n < -pyEPS ? "\u2212" : "") + Se(Math.abs(n), 2), pySignCls = (n) => n > pyEPS ? "pos" : n < -pyEPS ? "neg" : "";
    function pyRecord({ mode, rc, code: code0, pi: pi0, onClose }) {
      let { t, fmtDate } = J(), { toast, data } = de(), P = pyUse(), isEdit = mode === "edit", isMatch = mode === "match", isCredit = mode === "credit", isNew = mode === "new";
      let M2 = (0, pyR.useMemo)(() => isEdit ? pyModel(data, P.inv, P.rc.filter((x) => x.id !== rc.id), P.today) : null, [isEdit, data, P.inv, P.rc]), M = M2 || P.model;
      let accs = pyAccs(data), initAcc = rc ? rc.acc || "" : accs.some((a) => a.id === pyLastAcc()) ? pyLastAcc() : "";
      let [f, setF] = (0, pyR.useState)(() => rc ? { date: rc.date, remitter: rc.remitter, cur: rc.cur, amount: pyF2(rc.amount), rate: rc.rate == null ? "" : pyF4(rc.rate), pi: /^\d{6,}$/.test(rc.hint || "") ? rc.hint : "", ref: /^\d{6,}$/.test(rc.hint || "") ? "" : rc.hint || "", bankRef: rc.bankRef || "", note: rc.note || "", acc: initAcc } : { date: P.today, remitter: "", cur: "USD", amount: "", rate: "", pi: pi0 || "", ref: "", bankRef: "", note: "", acc: initAcc });
      let hintP = isMatch && rc.hint ? P.model.pis.get(rc.hint) || P.model.list.find((x) => x.ref && x.ref === rc.hint) : null;
      let [code, setCode] = (0, pyR.useState)(code0 || (rc == null ? void 0 : rc.code) || (hintP ? hintP.code : "")), [order, setOrder] = (0, pyR.useState)(() => isEdit ? rc.allocs.map((a) => a.pi) : pi0 ? [pi0] : hintP && !hintP.cancelled ? [hintP.pi] : []), [amts, setAmts] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, pyF2(a.amt)])) : {}), [fee, setFee] = (0, pyR.useState)(isEdit && rc.fee ? pyF2(rc.fee) : ""), [useCredit, setUseCredit] = (0, pyR.useState)(true), [manual, setManual] = (0, pyR.useState)(() => isEdit && rc.allocs.length > 1), [err, setErr] = (0, pyR.useState)({}), [busy, setBusy] = (0, pyR.useState)(false), [custQ, setCustQ] = (0, pyR.useState)(""), [showDate, setShowDate] = (0, pyR.useState)(false), [dupAsk, setDupAsk] = (0, pyR.useState)(null), [voidAsk, setVoidAsk] = (0, pyR.useState)(false), [why, setWhy] = (0, pyR.useState)(""), [split, setSplit] = (0, pyR.useState)("order");
      let accObj = pyAcc(data, f.acc), fcd = (accObj == null ? void 0 : accObj.type) === "FCD", cust = code ? M.custs.get(code) : null;
      let set = (k) => (e) => {
        let v = e && e.target ? e.target.value : e;
        setF((x) => ({ ...x, [k]: v })), setErr((x) => ({ ...x, [k]: void 0 }));
      };
      let fmtOnBlur = (k, dec) => () => setF((x) => x[k].trim() === "" ? x : { ...x, [k]: dec === 4 ? pyF4(pyNum(x[k])) : pyF2(pyNum(x[k])) });
      let pickAcc = (id) => {
        let a = pyAcc(data, id);
        setF((x) => ({ ...x, acc: id, cur: (a == null ? void 0 : a.type) === "FCD" ? "USD" : x.cur, rate: (a == null ? void 0 : a.type) === "FCD" ? "" : x.rate })), setErr((x) => ({ ...x, acc: void 0, rate: void 0 }));
      };
      let piHit = f.pi.trim() ? M.pis.get(f.pi.trim()) : null, refHit = f.ref.trim() ? M.list.find((x) => x.ref && (x.ref === f.ref.trim() || x.ref === f.ref.trim().padStart(4, "0")) && !x.cancelled && x.out > pyEPS) || M.list.find((x) => x.ref && (x.ref === f.ref.trim() || x.ref === f.ref.trim().padStart(4, "0"))) : null;
      let piMiss = f.pi.trim().length >= 6 && !piHit, refMiss = f.ref.trim().length >= 3 && !refHit, mismatch = piHit && refHit && piHit.pi !== refHit.pi;
      (0, pyR.useEffect)(() => {
        if (isCredit || isEdit || isMatch) return;
        let p = piHit || refHit;
        p && !p.cancelled && (setCode(p.code), setOrder((o) => o.includes(p.pi) ? o : [...o, p.pi]), setF((x) => ({ ...x, cur: fcd ? "USD" : p.cur })));
      }, [piHit && piHit.pi, refHit && refHit.pi]);
      let openInv = code ? [...M.open, ...M.noBooking].filter((p) => p.code === code).sort((a, b) => (a.due || a.date || "").localeCompare(b.due || b.date || "")) : [];
      let creditEntry = code ? M.credit.find((c) => c.code === code) : null, creditRcs = creditEntry ? creditEntry.rcs.filter((c) => !rc || c.id !== rc.id) : [], creditAmt = pyR2(creditRcs.reduce((s, c) => s + c.left, 0)), useCr = isCredit || isNew && useCredit && creditAmt > pyEPS;
      let cur = isCredit ? (creditEntry == null ? void 0 : creditEntry.cur) || "USD" : f.cur, money = isCredit ? 0 : isMatch ? rc.left || 0 : pyNum(f.amount), hasMoney = isCredit || isMatch || f.amount.trim() !== "", feeV = isCredit ? 0 : pyNum(fee), pool = pyR2(money + feeV + (useCr ? creditAmt : 0));
      let chosen = order.map((pi) => openInv.find((p) => p.pi === pi)).filter(Boolean), fullOut = pyR2(chosen.reduce((s, p) => s + p.out, 0)), capIt = hasMoney && fullOut - pool > pyEPS, defs = {}, remP = pool;
      let am = manual ? amts : {};
      let showSplit = chosen.length >= 2 && capIt, prop = showSplit && split === "prop", freeList = chosen.filter((p) => am[p.pi] == null), freeOut = pyR2(freeList.reduce((s, p) => s + p.out, 0)), freePool = pyR2(pool - chosen.filter((p) => am[p.pi] != null).reduce((s, p) => s + pyNum(am[p.pi]), 0));
      for (let p of chosen) am[p.pi] != null ? remP -= pyNum(am[p.pi]) : (defs[p.pi] = prop ? p === freeList[freeList.length - 1] ? Math.max(0, pyR2(remP)) : Math.max(0, Math.floor(p.out * Math.max(0, freePool) / (freeOut || 1) * 100) / 100) : !hasMoney ? 0 : capIt ? Math.max(0, pyR2(Math.min(p.out, remP))) : p.out, remP = pyR2(remP - defs[p.pi]));
      let amtOf = (p) => am[p.pi] != null ? pyNum(am[p.pi]) : defs[p.pi], total = pyR2(chosen.reduce((s, p) => s + amtOf(p), 0)), left = pyR2(pool - total), shortOf = chosen.map((p) => ({ p, s: pyR2(p.out - amtOf(p)) })).filter((x) => x.s > pyEPS);
      let actRate = pyNum(f.rate), thbOn = !fcd && cur === "USD" && actRate > 0, agrRows = chosen.map((p) => ({ p, ag: pyAgr(p), a: amtOf(p) })).filter((x) => x.a > pyEPS), allAgr = agrRows.length > 0 && agrRows.every((x) => x.ag), thbAgr = pyR2(agrRows.reduce((s, x) => s + x.a * (x.ag || 0), 0)), thbAct = pyR2(total * actRate), feeThb = pyR2(feeV * actRate), rateDiff = pyR2(thbAct - thbAgr), thbNet = pyR2(money * actRate), totalDiff = pyR2(thbNet - thbAgr);
      let rateWarn = thbOn ? agrRows.filter((x) => x.ag && Math.abs(actRate - x.ag) / x.ag > 0.05) : [];
      let toggle = (pi, on) => {
        setOrder((o) => on ? o.includes(pi) ? o : [...o, pi] : o.filter((x) => x !== pi)), on || setAmts((a) => {
          let n = { ...a };
          return delete n[pi], n;
        }), setErr((x) => ({ ...x, alloc: void 0 }));
      };
      let sug = !code && !isCredit ? pySuggest(M, P.rc, f.remitter) : [], custOpts = custQ.trim().length >= 2 ? [...M.custs.values()].filter((c) => (c.name || "").toLowerCase().includes(custQ.trim().toLowerCase()) || String(c.code).toLowerCase().includes(custQ.trim().toLowerCase())).slice(0, 8) : [];
      let save = async (dupOk) => {
        let e = {}, keep = !chosen.some((p) => amtOf(p) > pyEPS);
        if (!isCredit) {
          f.remitter.trim().length < 2 && (e.remitter = t("validation.required")), !(money > 0) && (e.amount = t("validation.positive")), !f.acc && (e.acc = t("pay.errAcc")), f.date > P.today && (e.date = t("pay.errFuture")), cur === "USD" && !fcd && !(actRate > 0) && (e.rate = t("pay.errRate")), fcd && cur !== "USD" && (e.acc = t("pay.errFcdCur")), feeV < 0 && (e.alloc = t("validation.positive"));
        } else keep && (e.alloc = t("pay.errPick"));
        !keep && left < -pyEPS && (e.alloc = t("pay.errOver", { n: pyF2(-left) + " " + cur })), chosen.forEach((p) => {
          amtOf(p) > p.out + pyEPS ? e.alloc = t("pay.errExceedsPI", { pi: p.pi, n: pyF2(p.out) + " " + p.cur }) : amtOf(p) < 0 && (e.alloc = t("pay.errZeroPI", { pi: p.pi }));
        }), setErr(e);
        if (Object.keys(e).filter((k) => e[k]).length) return;
        if (isNew && !dupOk) {
          let rem = f.remitter.trim().toUpperCase(), br = f.bankRef.trim().toUpperCase(), dup = P.rc.find((x) => !x.void && (br && (x.bankRef || "").toUpperCase() === br || !br && x.date === f.date && x.cur === cur && Math.abs(x.amount - money) < 0.01 && (code && x.code === code || x.remitter === rem)));
          if (dup) return setDupAsk(dup);
        }
        setBusy(true);
        let changed = [], need = chosen.map((p) => ({ pi: p.pi, amt: pyR2(amtOf(p)) })).filter((a) => a.amt > pyEPS), src = useCr && !keep ? creditRcs.map((c) => ({ ...c, allocs: c.allocs.map((a) => ({ ...a })), cap: c.left })) : [], main = null, rate = fcd || f.rate === "" ? null : actRate, hint = f.pi.trim() || f.ref.trim();
        let base = { date: f.date, remitter: f.remitter.trim().toUpperCase(), code, cust: (cust == null ? void 0 : cust.name) || "", cur, amount: pyR2(money), rate, acc: f.acc, bankRef: f.bankRef.trim(), fee: pyR2(feeV), note: f.note.trim() };
        if (isNew) main = { id: P.newId(f.date), ...base, hint, allocs: [], by: P.user.name };
        else if (isEdit) main = { ...rc, ...base, hint: hint || rc.hint || "", allocs: [] };
        else if (isMatch) main = { ...rc, code, cust: base.cust, allocs: rc.allocs.map((a) => ({ ...a })), fee: pyR2((rc.fee || 0) + feeV), note: base.note || rc.note || "", acc: f.acc, rate, bankRef: base.bankRef || rc.bankRef || "" };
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
        let what = isNew ? "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E07\u0E34\u0E19\u0E40\u0E02\u0E49\u0E32" : isMatch ? "\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 PI" : "\u0E43\u0E0A\u0E49\u0E40\u0E07\u0E34\u0E19\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D", logs = isEdit ? [[Pe(), rc.id, "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), pyRcSummary(main), "", P.user.name, ""]] : changed.map((c) => [Pe(), c.id, what, "", c.allocs.map((a) => a.pi + "=" + a.amt).join("; ") || "\u0E23\u0E2D\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48", "", P.user.name, c.fee ? "\u0E04\u0E48\u0E32\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21 " + c.fee : ""]);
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
      let lb = (id, txt, extra) => pyX("label", { className: "py-lb", htmlFor: id }, txt, extra ? pyX("span", { className: "muted" }, " ", extra) : null), er = (k) => pyX("small", { className: "err", "aria-live": "polite" }, err[k] || "");
      let L = isCredit ? pyX("div", { className: "py-l" }, pyX("div", { className: "py-lb" }, t("pay.col.credit")), pyX("div", { className: "py-big" }, pyF2(creditAmt) + " " + cur), pyX("p", { className: "fine" }, t("pay.creditHelp2"))) : pyX("div", { className: "py-l" }, isNew && pyF(pyX("div", { className: "py-g21" }, pyX("div", null, lb("pf-pi", t("pay.f.piOnly")), pyX("input", { id: "pf-pi", inputMode: "numeric", value: f.pi, onChange: set("pi"), placeholder: t("pay.f.hintPh2") })), pyX("div", null, lb("pf-ref", "REF"), pyX("input", { id: "pf-ref", inputMode: "numeric", maxLength: 6, value: f.ref, onChange: set("ref"), placeholder: "\u2014" }))), mismatch ? pyX("small", { className: "err" }, t("pay.piRefMismatch")) : piMiss || refMiss ? pyX("small", { className: "amber" }, t("pay.piNotYet")) : null), lb("pf-amt", "\u2460 " + t("pay.f.amountIn")), pyX("div", { className: Z("py-amtbox", err.amount && "bad") }, pyX("input", { id: "pf-amt", inputMode: "decimal", value: f.amount, disabled: isMatch, onChange: set("amount"), onBlur: fmtOnBlur("amount", 2), placeholder: "0.00" }), fcd || isMatch ? pyX("span", { className: "py-cur" }, cur) : pyX("select", { id: "pf-cur", className: "py-cur", value: f.cur, onChange: set("cur"), "aria-label": t("pay.f.cur") }, pyX("option", { value: "USD" }, "USD"), pyX("option", { value: "THB" }, "THB"))), er("amount"), pyX("div", { className: Z("py-g21", fcd && "one") }, pyX("div", null, lb("pf-acc", t("pay.f.acc")), pyX("select", { id: "pf-acc", className: Z(err.acc && "bad"), value: f.acc, onChange: (e) => pickAcc(e.target.value) }, pyX("option", { value: "" }, t("pay.f.accPick")), accs.map((a) => pyX("option", { key: a.id, value: a.id }, a.code + " (" + (a.type === "FCD" ? t("pay.accFcd") : t("pay.accThb")) + ")")))), !fcd && pyX("div", null, lb("pf-rate", t("pay.f.rateUnit")), pyX("input", { id: "pf-rate", className: Z("num", err.rate && "bad"), inputMode: "decimal", value: f.rate, onChange: set("rate"), onBlur: fmtOnBlur("rate", 4), placeholder: "0.0000" }))), er(err.acc ? "acc" : "rate"), lb("pf-rem", t("pay.f.remitter")), pyX("input", { id: "pf-rem", className: Z(err.remitter && "bad"), value: f.remitter, disabled: isMatch, onChange: set("remitter") }), er("remitter"), lb("pf-bref", t("pay.f.bankRef"), "(" + t("common.optional") + ")"), pyX("input", { id: "pf-bref", value: f.bankRef, onChange: set("bankRef"), placeholder: t("pay.f.bankRefPh") }), rateWarn.length > 0 && pyX("div", { className: "py-warn" }, pyX(V, { name: "alert", size: 14 }), t("pay.rateWarnShort", { a: pyF4(rateWarn[0].ag), n: Math.round(Math.abs(actRate - rateWarn[0].ag) / rateWarn[0].ag * 100) })), pyX("div", { className: "py-date" }, showDate || err.date ? pyX(ht, { id: "pf-date", value: f.date, onChange: set("date") }) : pyF(pyX("span", { className: "muted" }, t("payment.receivedDate"), " ", fmtDate(f.date)), !isMatch && pyX("button", { type: "button", className: "linkbtn", id: "pf-date-chg", onClick: () => setShowDate(true) }, t("pay.change"))), err.date && pyX("small", { className: "err" }, err.date)), lb("pf-note", t("fields.note"), "(" + t("common.optional") + ")"), pyX("input", { id: "pf-note", value: f.note, onChange: set("note") }), isEdit && pyX("div", { className: "py-voidzone" }, voidAsk ? pyF(pyX("input", { id: "pf-why", value: why, placeholder: t("pay.voidWhyPh"), onChange: (e) => {
        setWhy(e.target.value), setErr((x) => ({ ...x, why: void 0 }));
      } }), er("why"), pyX("div", { className: "py-acts" }, pyX("button", { type: "button", className: "linkbtn", onClick: () => setVoidAsk(false) }, t("common.cancel")), pyX(ie, { kind: "danger", icon: "x", id: "pf-void-ok", disabled: busy, onClick: doVoid }, t("pay.voidOk")))) : pyX("button", { type: "button", className: "linkbtn neg", id: "pf-void", onClick: () => setVoidAsk(true) }, t("pay.voidThis"))));
      let R = pyX("div", { className: "py-r" }, cust ? pyX("div", { className: "py-custline" }, pyX(V, { name: "user", size: 16 }), pyX("b", null, cust.name), pyX("span", { className: "muted mono" }, cust.code), pyX("span", { className: "sp" }), !isCredit && !isEdit && pyX("button", { type: "button", className: "linkbtn", id: "pf-cust-x", onClick: () => {
        setCode(""), setOrder([]), setAmts({});
      } }, t("pay.changeCust"))) : pyX("div", { className: "py-findcust" }, lb("pf-cust", t("pay.whose")), sug.length > 0 && pyX("div", { className: "py-sug" }, pyX("small", { className: "muted" }, t("pay.sugFrom")), sug.map((c) => pyX("button", { key: c.code, type: "button", className: "pi-chip", onClick: () => setCode(c.code) }, pyX(V, { name: "plus", size: 12 }), c.name))), pyX("div", { className: "py-cs" }, pyX("input", { id: "pf-cust", value: custQ, placeholder: t("pay.custPh"), onChange: (e) => setCustQ(e.target.value) }), custOpts.length > 0 && pyX("div", { className: "pis-list" }, custOpts.map((c) => pyX("button", { key: c.code, type: "button", className: "pis-opt", onClick: () => {
        setCode(c.code), setCustQ("");
      } }, pyX("b", null, c.name), pyX("small", null, c.code))))), pyX("div", { className: "py-empty-bills" }, pyX(V, { name: "fileText", size: 22 }), pyX("div", null, t("pay.billsHere")), pyX("div", null, t("pay.noCustHelp")))), code && pyF(pyX("div", { className: "py-lb" }, t("pay.billsTick")), showSplit && pyX("div", { className: "py-split-opt", role: "radiogroup", "aria-label": t("pay.splitH") }, pyX("span", { className: "muted small" }, t("pay.splitH")), [["order", t("pay.splitOrder")], ["prop", t("pay.splitProp")]].map(([k, l]) => pyX("button", { key: k, type: "button", id: "pf-split-" + k, role: "radio", "aria-checked": split === k, className: Z("dchip", split === k && "on"), onClick: () => {
        setSplit(k), setAmts({});
      } }, l))), openInv.length === 0 ? pyX("p", { className: "muted" }, t("pay.noOpen")) : pyX("div", { className: "py-bills" }, pyX("table", { className: "alloc-tbl num-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null), pyX("th", null, "PI / REF"), pyX("th", { className: "r" }, t("pay.billRate")), pyX("th", { className: "r" }, t("pay.col.out") + " (" + cur + ")"), pyX("th", { className: "r" }, t("pay.thisTime") + " (" + cur + ")"))), pyX("tbody", null, openInv.map((p) => {
        let on = order.includes(p.pi), ag = pyAgr(p);
        return pyX("tr", { key: p.pi, className: on ? "on" : "" }, pyX("td", null, pyX("input", { type: "checkbox", id: "pf-ck-" + p.pi, checked: on, onChange: (e) => toggle(p.pi, e.target.checked), "aria-label": p.pi })), pyX("td", null, pyX("b", { className: "mono" }, p.pi), p.ref && pyX("small", { className: "muted mono" }, " / " + p.ref), p.due && pyX("small", { className: "d muted" }, t("pay.col.due") + " " + fmtDate(p.due))), pyX("td", { className: "r" }, ag ? pyF4(ag) : pyX("span", { className: "muted" }, "\u2014")), pyX("td", { className: "r nw" }, pyF2(p.out)), pyX("td", { className: "r" }, on && !hasMoney ? pyX("span", { className: "muted small" }, t("pay.waitAmt")) : on && !manual ? pyX("div", { className: "py-cutcell" }, pyX("b", { className: "num", id: "pf-a-" + p.pi }, pyF2(amtOf(p))), pyX("small", { className: "muted" }, p.net > pyEPS ? Math.round((amtOf(p) + p.paid) / p.net * 100) + "%" : "")) : on ? pyX("div", { className: "py-cutcell" }, pyX("input", { id: "pf-a-" + p.pi, className: "alloc-in num", inputMode: "decimal", value: amts[p.pi] != null ? amts[p.pi] : pyF2(defs[p.pi]), onChange: (e) => setAmts({ ...amts, [p.pi]: e.target.value }), onBlur: (e) => setAmts((a) => a[p.pi] == null ? a : { ...a, [p.pi]: pyF2(pyNum(a[p.pi])) }) }), pyX("small", { className: "muted" }, p.net > pyEPS ? Math.round((amtOf(p) + p.paid) / p.net * 100) + "%" : "")) : null));
      }))), chosen.length > 0 && hasMoney && pyX("div", { className: "py-manual" }, manual ? pyX("button", { type: "button", className: "linkbtn", id: "pf-auto", onClick: () => {
        setManual(false), setAmts({});
      } }, t("pay.autoCut")) : pyX("button", { type: "button", className: "linkbtn", id: "pf-manual", onClick: () => {
        setAmts(Object.fromEntries(chosen.map((p) => [p.pi, pyF2(amtOf(p))]))), setManual(true);
      } }, t("pay.manualCut")), pyX("span", { className: "muted small" }, manual ? t("pay.manualHelp") : t("pay.autoHelp")))), isNew && creditAmt > pyEPS && pyX("label", { className: "py-cr" }, pyX("input", { type: "checkbox", id: "pf-usecr", checked: useCredit, onChange: (e) => setUseCredit(e.target.checked) }), t("pay.useCredit2", { n: pyF2(creditAmt) + " " + cur }))));
      let row = (sym, lbl, val, cls, key) => pyX("div", { className: Z("py-rrow", cls), key }, pyX("span", null, sym || ""), pyX("span", null, lbl), pyX("span", { className: "num" }, val));
      let state = !code && !isCredit ? pyX("div", { className: "py-state info" }, pyX(V, { name: "clock", size: 14 }), t("pay.noCustYet")) : !hasMoney && chosen.length ? pyX("div", { className: "py-state muted" }, t("pay.enterAmt")) : !chosen.some((p) => amtOf(p) > pyEPS) ? pyX("div", { className: "py-state info" }, pyX(V, { name: "clock", size: 14 }), t("pay.noBillPicked")) : !hasMoney ? pyX("div", { className: "py-state muted" }, t("pay.enterAmt")) : left < -pyEPS ? pyX("div", { className: "py-state neg" }, pyX(V, { name: "alert", size: 14 }), t("pay.errOver", { n: pyF2(-left) + " " + cur })) : shortOf.length ? pyX("div", { className: "py-state amber" }, pyX(V, { name: "clock", size: 14 }), shortOf.map((x) => t("pay.stillOwe", { pi: x.p.pi, n: pyF2(x.s) + " " + x.p.cur })).join(" ")) : pyX("div", { className: "py-state pos" }, pyX(V, { name: "check", size: 14 }), left > pyEPS ? t("pay.balancedCarry", { n: pyF2(left) + " " + cur }) : t("pay.balancedClose", { pi: chosen.map((p) => p.pi).join(", ") }));
      let box1 = pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, t("pay.recon")), isCredit ? row("", t("pay.col.credit"), pyF2(creditAmt) + " " + cur) : pyF(row("", "\u2460 " + t("pay.bankSaid"), hasMoney ? pyF2(money) + " " + cur : "\u2014"), pyX("div", { className: "py-rrow" }, pyX("span", null, "+"), pyX("span", null, t("pay.fee")), pyX("span", { className: "num" }, pyX("input", { id: "pf-fee", className: "py-fee num", inputMode: "decimal", value: fee, placeholder: "0.00", onChange: (e) => setFee(e.target.value), onBlur: () => setFee((x) => x.trim() === "" ? x : pyF2(pyNum(x))), "aria-label": t("pay.fee") }), " " + cur)), useCr && creditAmt > pyEPS && row("+", t("pay.creditUsed"), pyF2(Math.min(creditAmt, Math.max(0, total - money - feeV))) + " " + cur)), row("=", t("pay.sumCut"), pyF2(total) + " " + cur, "tot"), row("", !code && !isCredit ? t("pay.k.pending") : t("pay.leftCarry"), pyF2(Math.max(0, left)) + " " + cur, "muted"), state, err.alloc && pyX("small", { className: "err", "aria-live": "polite" }, err.alloc));
      let box2 = fcd || cur !== "USD" || isCredit ? null : pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, t("pay.toThb")), !thbOn ? pyX("div", { className: "py-state muted" }, t("pay.enterRateThb")) : !chosen.length || !allAgr ? pyF(row("", t("pay.thbNet", { r: pyF4(actRate) }), pyF2(thbNet) + " " + t("pay.baht"), "tot"), pyX("div", { className: "muted small" }, t("pay.diffLater"))) : pyF(row("", t("pay.thbAgr"), pyF2(thbAgr) + " " + t("pay.baht")), row("", t("pay.thbAct", { r: pyF4(actRate) }), pyF2(thbAct) + " " + t("pay.baht")), row("", t("pay.rateDiff"), pySign(rateDiff) + " " + t("pay.baht"), pySignCls(rateDiff)), feeV > pyEPS && row("", t("pay.feeIn", { n: pyF2(feeV) + " " + cur }), "\u2212" + pyF2(feeThb) + " " + t("pay.baht"), "neg"), row("", t("pay.thbNetPlain"), pyF2(thbNet) + " " + t("pay.baht"), "tot"), row("", t("pay.totalDiff"), pySign(totalDiff) + " " + t("pay.baht"), Z("tot", pySignCls(totalDiff)))));
      let foot = pyX("div", { className: "py-foot" }, box1, box2, pyX("div", { className: "py-foot-btn" }, pyX(ie, { kind: "primary", icon: "save", id: "pf-save", disabled: busy, onClick: () => save(false) }, busy ? t("pay.saving") : t("common.save"))));
      return pyX(rt, { open: true, size: "xl", onClose, title, footer: foot }, pyX("div", { className: "py-split" }, L, R), pyX(Ua, { open: !!dupAsk, title: t("pay.dupT"), message: dupAsk ? t("pay.dupMsg", { id: dupAsk.id, r: dupAsk.remitter, a: pyF2(dupAsk.amount) + " " + dupAsk.cur, by: dupAsk.by || "\u2014" }) : "", okLabel: t("pay.dupOk"), onCancel: () => setDupAsk(null), onOk: () => {
        setDupAsk(null), save(true);
      } }));
    }
