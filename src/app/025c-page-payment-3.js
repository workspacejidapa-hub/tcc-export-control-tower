    var pyLastAcc = () => {
      try {
        return localStorage.getItem("tcc-ect-pay-acc") || "";
      } catch {
        return "";
      }
    };
    var pyF2 = (n) => Se(n, 2), pyF4 = (n) => (Number(n) || 0).toFixed(4);
    var pyTol = (x) => Math.max(Math.abs(x) * 0.02, 50);
    function pyRank(cands, money, hitPi) {
      let out = [], seen = new Set(), add = (o) => {
        let k = o.pis.map((p) => p.pi).join("+");
        seen.has(k) || (seen.add(k), out.push(o));
      };
      hitPi && add({ pis: [hitPi], why: "hit", rank: 0, diff: money ? pyR2(money - hitPi.out) : null });
      if (money > 0) {
        for (let p of cands) {
          let d = pyR2(money - p.out);
          Math.abs(d) < 0.005 ? add({ pis: [p], why: p.paid > pyEPS ? "restExact" : "exact", rank: 1, diff: 0 }) : Math.abs(d) <= pyTol(p.out) && add({ pis: [p], why: p.paid > pyEPS ? "rest" : d < 0 && d >= -50 ? "fee" : d < 0 ? "less" : "over", rank: 2, diff: d });
        }
        let byC = new Map();
        for (let p of cands) byC.set(p.code, [...byC.get(p.code) || [], p]);
        for (let ps of byC.values()) {
          if (ps.length < 2 || ps.length > 150) continue;
          for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
            let s = pyR2(ps[i].out + ps[j].out), d = pyR2(money - s);
            Math.abs(d) <= pyTol(s) && add({ pis: [ps[i], ps[j]], why: "combo", rank: 2.5, diff: d, sum: s });
          }
        }
        for (let p of cands) {
          if (p.paid > pyEPS) continue;
          let dep = p.net * 0.3, d = pyR2(money - dep);
          Math.abs(d) <= pyTol(dep) && add({ pis: [p], why: "deposit", rank: 3, diff: d });
        }
      }
      return out.sort((a, b) => a.rank - b.rank || Math.abs(a.diff || 0) - Math.abs(b.diff || 0));
    }
    function pyPay({ mode, rc, pi: pi0, code: code0, onClose }) {
      let { t, fmtDate } = J(), { toast, data } = de(), P = pyUse(), isNew = mode === "new", isEdit = mode === "edit", isMatch = mode === "match", isCredit = mode === "credit";
      let M = (0, pyR.useMemo)(() => isEdit ? pyModel(data, P.inv, P.rc.filter((x) => x.id !== rc.id), P.today) : P.model, [isEdit, data, P.inv, P.rc, P.model]);
      let accs = pyAccs(data), acc0 = rc ? rc.acc || "" : accs.some((a) => a.id === pyLastAcc()) ? pyLastAcc() : (accs[0] || {}).id || "";
      let [f, setF] = (0, pyR.useState)(() => rc ? { date: rc.date, remitter: rc.remitter, cur: rc.cur, amount: pyF2(rc.amount), rate: rc.rate == null ? "" : pyF4(rc.rate), hint: rc.hint || "", bankRef: rc.bankRef || "", note: rc.note || "", acc: acc0 } : { date: P.today, remitter: "", cur: "USD", amount: "", rate: "", hint: pi0 || "", bankRef: "", note: "", acc: acc0 });
      let [picked, setPicked] = (0, pyR.useState)(() => isEdit ? rc.allocs.map((a) => a.pi) : pi0 ? [pi0] : []), [amts, setAmts] = (0, pyR.useState)(() => isEdit ? Object.fromEntries(rc.allocs.map((a) => [a.pi, pyF2(a.amt)])) : {});
      let [fee, setFee] = (0, pyR.useState)(isEdit && rc.fee ? pyF2(rc.fee) : ""), [useCr, setUseCr] = (0, pyR.useState)(true), [split, setSplit] = (0, pyR.useState)("order"), [q, setQ] = (0, pyR.useState)(""), [err, setErr] = (0, pyR.useState)({}), [busy, setBusy] = (0, pyR.useState)(false), [showDate, setShowDate] = (0, pyR.useState)(false), [dup, setDup] = (0, pyR.useState)(null), [voidAsk, setVoidAsk] = (0, pyR.useState)(false), [why, setWhy] = (0, pyR.useState)("");
      let set = (k) => (e) => {
        let v = e && e.target ? e.target.value : e;
        setF((x) => ({ ...x, [k]: v })), setErr((x) => ({ ...x, [k]: void 0 }));
      };
      let blurFmt = (k, dec) => () => setF((x) => String(x[k]).trim() === "" ? x : { ...x, [k]: dec === 4 ? pyF4(pyNum(x[k])) : pyF2(pyNum(x[k])) });
      let accObj = pyAcc(data, f.acc), fcd = (accObj == null ? void 0 : accObj.type) === "FCD", lockMoney = isMatch || isCredit;
      let openAll = M.list.filter((p) => !p.cancelled && p.out > pyEPS), byPi = new Map(openAll.map((p) => [p.pi, p]));
      let h = f.hint.trim(), hitPi = h ? byPi.get(h) || openAll.find((p) => p.ref && (p.ref === h || p.ref === h.padStart(4, "0"))) : null, hitAny = h ? M.pis.get(h) || M.list.find((p) => p.ref && (p.ref === h || p.ref === h.padStart(4, "0"))) : null;
      let chosen = picked.map((x) => byPi.get(x)).filter(Boolean), code = chosen[0] ? chosen[0].code : isCredit ? code0 : rc && rc.code || "", cust = code ? M.custs.get(code) : null;
      let crEntry = code ? M.credit.find((c) => c.code === code) : null, crRcs = crEntry ? crEntry.rcs.filter((c) => !rc || c.id !== rc.id) : [], crAmt = pyR2(crRcs.reduce((s, c) => s + c.left, 0)), crOn = isCredit || !isEdit && useCr && crAmt > pyEPS && chosen.length > 0;
      let cur = isCredit ? crEntry ? crEntry.cur : "USD" : f.cur, money = isCredit ? 0 : isMatch ? rc.left || 0 : pyNum(f.amount), hasMoney = isCredit || isMatch || String(f.amount).trim() !== "" && money > 0, feeV = isCredit ? 0 : pyNum(fee), pool = pyR2(money + feeV + (crOn ? crAmt : 0));
      let need = pyR2(chosen.reduce((s, p) => s + p.out, 0)), short = hasMoney && need - pool > pyEPS, prop = chosen.length >= 2 && short && split === "prop", defs = {}, rem = pool;
      let manualSum = pyR2(chosen.filter((p) => amts[p.pi] != null).reduce((s, p) => s + pyNum(amts[p.pi]), 0)), freeList = chosen.filter((p) => amts[p.pi] == null), freeOut = pyR2(freeList.reduce((s, p) => s + p.out, 0)), freePool = pyR2(pool - manualSum);
      for (let p of chosen) {
        if (amts[p.pi] != null) {
          rem = pyR2(rem - pyNum(amts[p.pi]));
          continue;
        }
        let v = !hasMoney ? 0 : prop ? p === freeList[freeList.length - 1] ? Math.max(0, Math.min(p.out, rem)) : Math.max(0, Math.floor(p.out * Math.max(0, freePool) / (freeOut || 1) * 100) / 100) : Math.max(0, Math.min(p.out, rem));
        defs[p.pi] = pyR2(v), rem = pyR2(rem - v);
      }
      let amtOf = (p) => amts[p.pi] != null ? pyNum(amts[p.pi]) : defs[p.pi] || 0, total = pyR2(chosen.reduce((s, p) => s + amtOf(p), 0)), left = pyR2(pool - total), owe = chosen.map((p) => ({ p, s: pyR2(p.out - amtOf(p)) })).filter((x) => x.s > pyEPS);
      let rate = pyNum(f.rate), thbOn = !fcd && cur === "USD" && rate > 0 && !isCredit, rows = chosen.map((p) => ({ p, ag: pyAgr(p), a: amtOf(p) })).filter((x) => x.a > pyEPS), agrOk = rows.length > 0 && rows.every((x) => x.ag), thbAgr = pyR2(rows.reduce((s, x) => s + x.a * (x.ag || 0), 0)), thbAct = pyR2(total * rate), fxDiff = pyR2(thbAct - thbAgr), feeThb = pyR2(feeV * rate), thbNet = pyR2(money * rate), advThb = pyR2(Math.max(0, left) * rate), totDiff = pyR2(fxDiff - feeThb);
      let rateWarn = thbOn ? rows.filter((x) => x.ag && Math.abs(rate - x.ag) / x.ag > 0.05) : [];
      let cands = isCredit ? openAll.filter((p) => p.code === code0) : openAll, ranked = (0, pyR.useMemo)(() => pyRank(cands, hasMoney && !isCredit ? money : 0, hitPi), [cands.length, money, hasMoney, hitPi && hitPi.pi, M]);
      let qq = q.trim().toLowerCase(), searchRows = qq.length >= 2 ? cands.filter((p) => p.pi.includes(qq) || (p.ref || "").toLowerCase().includes(qq) || (p.cust || "").toLowerCase().includes(qq)).slice(0, 30).map((p) => ({ pis: [p], why: "", rank: 9 })) : null;
      let dueK = (p) => p.due || "9999", sugg = searchRows || (isCredit ? cands.slice().sort((a, b) => dueK(a).localeCompare(dueK(b))).map((p) => ({ pis: [p], why: "due", rank: 5 })) : ranked.slice(0, 8));
      if (!searchRows && !hasMoney && !hitPi && !isCredit) sugg = [];
      let pickedRows = chosen.map((p) => ({ pis: [p], why: "picked" })), listRows = sugg.filter((o) => !o.pis.every((p) => picked.includes(p.pi)) && (!code || o.pis[0].code === code));
      let toggle = (o, on) => {
        let ks = o.pis.map((p) => p.pi);
        setPicked((x) => on ? [...x, ...ks.filter((k) => !x.includes(k))] : x.filter((k) => !ks.includes(k))), on || setAmts((a) => {
          let n = { ...a };
          for (let k of ks) delete n[k];
          return n;
        }), setErr((x) => ({ ...x, alloc: void 0 }));
      };
      let whyTag = (o) => {
        let d = o.diff == null ? "" : (o.diff > 0 ? "+" : "\u2212") + pyF2(Math.abs(o.diff)), m = { hit: ["b", t("pay.n.whyHit")], exact: ["g", t("pay.n.whyExact")], restExact: ["g", t("pay.n.whyRestExact")], fee: ["g", t("pay.n.whyFee", { d })], less: ["a", t("pay.n.whyLess", { d })], over: ["a", t("pay.n.whyOver", { d })], rest: ["a", t("pay.n.whyRest", { d })], combo: ["b", t("pay.n.whyCombo", { d })], deposit: ["a", t("pay.n.whyDeposit")], due: o.pis[0].status === "overdue" ? ["a", t("pay.lateN", { n: -o.pis[0].days })] : null }[o.why];
        return m ? pyX("span", { className: "pn-tag pn-" + m[0] }, m[1]) : null;
      };
      let other = (o) => code && o.pis[0].code !== code;
      let piCell = (p) => pyF(pyX("b", { className: "mono" }, p.pi), p.ref && pyX("span", { className: "muted mono" }, " / " + p.ref), pyX("small", { className: "d muted" }, pyRateTxt(t, fmtDate, p), p.due ? "  " + t("pay.col.due") + " " + fmtDate(p.due) : ""), p.paid > pyEPS && pyX("small", { className: "d pos" }, t("pay.n.paidSoFar", { n: pyF2(p.paid) + " " + p.cur, pct: Math.floor(p.paid / p.net * 100) })));
      let cutCell = (p) => !hasMoney ? pyX("span", { className: "muted small" }, t("pay.waitAmt")) : pyX("div", { className: "pn-cut" }, pyX("input", { id: "pn-a-" + p.pi, className: "num", inputMode: "decimal", value: amts[p.pi] != null ? amts[p.pi] : pyF2(defs[p.pi] || 0), onChange: (e) => setAmts({ ...amts, [p.pi]: e.target.value }), onBlur: () => setAmts((a) => a[p.pi] == null ? a : { ...a, [p.pi]: pyF2(pyNum(a[p.pi])) }), "aria-label": t("pay.thisTime") + " " + p.pi }), pyX("small", { className: "muted" }, p.net > pyEPS ? Math.floor((amtOf(p) + p.paid) / p.net * 100 + 1e-9) + "%" : ""));
      let rowEl = (o, isPicked) => {
        let ps = o.pis, dis = !isPicked && other(o), key = ps.map((p) => p.pi).join("+");
        return ps.map((p, i) => pyX("tr", { key: key + "-" + p.pi, className: Z(isPicked && "on", dis && "dis", i > 0 && "cont") }, pyX("td", null, i === 0 && pyX("input", { type: "checkbox", id: "pn-ck-" + key, checked: isPicked, disabled: dis, onChange: (e) => toggle(o, e.target.checked), "aria-label": key })), pyX("td", null, piCell(p)), pyX("td", { className: "wrap" }, i === 0 ? p.cust || p.code : ""), pyX("td", { className: "r nw" }, pyX("b", { className: "num" }, pyF2(p.out)), pyX("small", { className: "d muted" }, p.cur)), pyX("td", null, i === 0 ? isPicked ? null : dis ? pyX("span", { className: "muted small" }, t("pay.n.otherCust")) : whyTag(o) : null), pyX("td", { className: "r" }, isPicked ? cutCell(p) : null)));
      };
      let lb = (id, txt, must, extra) => pyX("label", { className: "py-lb", htmlFor: id }, txt, must && pyX("span", { className: "py-req", "aria-hidden": "true" }, " *"), extra && pyX("span", { className: "muted" }, " ", extra)), er = (k) => pyX("small", { className: "err", "aria-live": "polite" }, err[k] || "");
      let dateEl = showDate || err.date ? pyX(ht, { id: "pn-date", value: f.date, onChange: set("date") }) : pyF(pyX("b", null, fmtDate(f.date)), !lockMoney && pyX("button", { type: "button", className: "linkbtn", id: "pn-date-chg", onClick: () => setShowDate(true) }, t("pay.change")));
      let step1 = isCredit ? pyX("div", { className: "pn-box pn-crbox" }, pyX("div", { className: "pn-h" }, t("pay.n.s1Credit")), pyX("div", { className: "pn-crhead" }, pyX("b", null, cust ? cust.name : code0), pyX("small", { className: "muted mono" }, " " + code), pyX("div", null, t("pay.n.advLeft"), " ", pyX("b", { className: "pos" }, "+" + pyF2(crAmt) + " " + cur))), crRcs.map((c) => pyX("div", { key: c.id, className: "pn-src" }, pyX("div", { className: "pn-src-h" }, pyX("b", { className: "mono" }, c.id), pyX("span", { className: "muted" }, " " + fmtDate(c.date))), pyX("div", { className: "pn-src-g" }, pyX("span", { className: "muted" }, t("pay.f.remitter")), pyX("span", null, c.remitter), pyX("span", { className: "muted" }, t("pay.f.amountIn")), pyX("span", { className: "num" }, pyF2(c.amount) + " " + c.cur), pyX("span", { className: "muted" }, t("pay.f.rate")), pyX("span", null, pyIsFcd(data, c) ? t("pay.accFcd") : c.rate ? t("pay.rateTxt", { r: pyF4(c.rate) }) : "\u2014"), pyX("span", { className: "muted" }, t("pay.f.acc")), pyX("span", null, pyAccLbl(pyAcc(data, c.acc)) || c.acc || "\u2014"), pyX("span", { className: "muted" }, t("pay.n.usedFor")), pyX("span", { className: "mono small" }, c.allocs.map((a) => a.pi + " (" + pyF2(a.amt) + ")").join(", ") || "\u2014"), pyX("span", { className: "muted" }, t("pay.n.advLeft")), pyX("b", { className: "pos num" }, "+" + pyF2(c.left) + " " + c.cur))))) : pyX("div", { className: "pn-box" }, pyX("div", { className: "pn-h" }, t("pay.n.s1")), lockMoney ? pyX("div", { className: "pn-locked" }, pyX("span", null, t("pay.f.remitter"), " ", pyX("b", null, rc.remitter)), pyX("span", null, t("pay.n.moneyLeft"), " ", pyX("b", null, pyF2(money) + " " + cur)), pyX("span", null, rc.rate ? t("pay.rateTxt", { r: pyF4(rc.rate) }) : ""), pyX("span", { className: "muted" }, t("payment.receivedDate"), " ", fmtDate(rc.date))) : pyF(pyX("div", { className: "pn-g4" }, pyX("div", null, lb("pn-amt", "\u2460 " + t("pay.f.amountIn"), true), pyX("div", { className: "pn-amt" }, pyX("input", { id: "pn-amt", className: Z(err.amount && "bad"), inputMode: "decimal", value: f.amount, placeholder: "0.00", onChange: set("amount"), onBlur: blurFmt("amount", 2) }), fcd ? pyX("span", { className: "pn-cur" }, "USD") : pyX("select", { id: "pn-cur", className: "pn-cur", value: f.cur, onChange: set("cur"), "aria-label": t("pay.f.cur") }, pyX("option", { value: "USD" }, "USD"), pyX("option", { value: "THB" }, "THB"))), er("amount")), pyX("div", null, !fcd && cur === "USD" ? pyF(lb("pn-rate", t("pay.f.rate"), true), pyX("div", { className: "pn-rate" }, pyX("span", { className: "muted" }, "1 USD ="), pyX("input", { id: "pn-rate", className: Z("num", err.rate && "bad"), inputMode: "decimal", value: f.rate, placeholder: "0.0000", onChange: set("rate"), onBlur: blurFmt("rate", 4) }), pyX("span", { className: "muted" }, t("pay.baht"))), er("rate")) : pyF(lb("pn-x", t("pay.f.rate")), pyX("div", { className: "muted small pn-norate" }, fcd ? t("pay.fcdNoRate") : "\u2014"))), pyX("div", null, lb("pn-rem", t("pay.f.remitter"), true), pyX("input", { id: "pn-rem", className: Z(err.remitter && "bad"), value: f.remitter, onChange: set("remitter") }), er("remitter")), pyX("div", null, lb("pn-hint", t("pay.n.piRef")), pyX("input", { id: "pn-hint", value: f.hint, placeholder: t("pay.n.piRefPh"), onChange: set("hint") }), h.length >= 4 && !hitPi ? pyX("small", { className: "amber" }, hitAny ? t("pay.n.hintClosed", { pi: hitAny.pi }) : t("pay.n.hintNone")) : null)), pyX("div", { className: "pn-line" }, pyX("span", { className: "muted" }, t("pay.n.rateAtDate")), dateEl, pyX("span", { className: "pn-sep" }), lb("pn-acc", t("pay.f.acc"), true), pyX("select", { id: "pn-acc", className: Z("pn-accsel", err.acc && "bad"), value: f.acc, onChange: (e) => {
        let a = pyAcc(data, e.target.value);
        setF((x) => ({ ...x, acc: e.target.value, cur: (a == null ? void 0 : a.type) === "FCD" ? "USD" : x.cur, rate: (a == null ? void 0 : a.type) === "FCD" ? "" : x.rate })), setErr((x) => ({ ...x, acc: void 0, rate: void 0 }));
      } }, pyX("option", { value: "" }, t("pay.f.accPick")), accs.map((a) => pyX("option", { key: a.id, value: a.id }, a.code + " (" + (a.type === "FCD" ? t("pay.accFcd") : t("pay.accThb")) + ")"))), err.acc && pyX("small", { className: "err" }, err.acc), err.date && pyX("small", { className: "err" }, err.date)), pyX("div", { className: "pn-g2" }, pyX("div", null, lb("pn-bref", t("pay.f.bankRef"), false, "(" + t("common.optional") + ")"), pyX("input", { id: "pn-bref", value: f.bankRef, placeholder: t("pay.f.bankRefPh"), onChange: set("bankRef") })), pyX("div", null, lb("pn-note", t("fields.note"), false, "(" + t("common.optional") + ")"), pyX("input", { id: "pn-note", value: f.note, onChange: set("note") }))), rateWarn.length > 0 && pyX("div", { className: "py-warn" }, pyX(V, { name: "alert", size: 14 }), t("pay.rateWarnShort", { a: pyF4(rateWarn[0].ag), n: Math.round(Math.abs(rate - rateWarn[0].ag) / rateWarn[0].ag * 100) }))));
      let step2 = pyX("div", { className: "pn-box" }, pyX("div", { className: "pn-h2" }, pyX("span", { className: "pn-h" }, isCredit ? t("pay.n.s2Cr") : t("pay.n.s2"), " ", pyX("span", { className: "muted small" }, isCredit ? t("pay.n.s2subCr") : t("pay.n.s2sub"))), pyX("span", { className: "sp" }), pyX(Lt, { id: "pn-q", value: q, onChange: setQ, placeholder: t("pay.n.searchPh") })), cust && pyX("div", { className: "pn-cust" }, pyX(V, { name: "user", size: 14 }), " ", pyX("b", null, cust.name), " ", pyX("span", { className: "muted mono" }, cust.code)), pyX("div", { className: "pn-tbl-wrap" }, pyX("table", { className: "pn-tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null), pyX("th", null, "PI / REF"), pyX("th", null, t("fields.customer")), pyX("th", { className: "r" }, t("pay.col.out")), pyX("th", null, t("pay.n.why")), pyX("th", { className: "r" }, t("pay.thisTime") + " (" + cur + ")"))), pyX("tbody", null, pickedRows.map((o) => rowEl(o, true)), listRows.map((o) => rowEl(o, false)), !pickedRows.length && !listRows.length && pyX("tr", null, pyX("td", { colSpan: 6, className: "muted pn-empty" }, searchRows ? t("pay.empty") : isCredit ? t("pay.n.noOpenCust") : !hasMoney ? t("pay.n.typeAmt") : t("pay.n.noNear")))))), chosen.length >= 2 && short && pyX("div", { className: "pn-split", role: "radiogroup", "aria-label": t("pay.splitH") }, pyX("span", { className: "muted small" }, t("pay.splitH")), [["order", t("pay.splitOrder")], ["prop", t("pay.splitProp")]].map(([k, l]) => pyX("button", { key: k, type: "button", id: "pn-split-" + k, role: "radio", "aria-checked": split === k, className: Z("dchip", split === k && "on"), onClick: () => {
        setSplit(k), setAmts({});
      } }, l))), !isEdit && !isCredit && crAmt > pyEPS && pyX("label", { className: "py-cr" }, pyX("input", { type: "checkbox", id: "pn-usecr", checked: useCr, onChange: (e) => setUseCr(e.target.checked) }), t("pay.useCredit2", { n: pyF2(crAmt) + " " + cur })), pyX("p", { className: "fine" }, isCredit ? t("pay.n.s2helpCr") : t("pay.n.s2help")));
      let save = async (pending, dupOk) => {
        let e = {}, keep = pending || !chosen.some((p) => amtOf(p) > pyEPS);
        if (!lockMoney) {
          f.remitter.trim().length < 2 && (e.remitter = t("validation.required")), !(money > 0) && (e.amount = t("validation.positive")), !f.acc && (e.acc = t("pay.errAcc")), f.date > P.today && (e.date = t("pay.errFuture")), cur === "USD" && !fcd && !(rate > 0) && (e.rate = t("pay.errRate"));
        }
        if (!pending) {
          keep && (e.alloc = t("pay.n.errPick")), left < -pyEPS && (e.alloc = t("pay.errOver", { n: pyF2(-left) + " " + cur }));
          for (let p of chosen) amtOf(p) > p.out + pyEPS ? e.alloc = t("pay.errExceedsPI", { pi: p.pi, n: pyF2(p.out) + " " + p.cur }) : amtOf(p) < 0 && (e.alloc = t("pay.errZeroPI", { pi: p.pi }));
        }
        if (setErr(e), Object.keys(e).some((k) => e[k])) return;
        if (isNew && !dupOk) {
          let rem = f.remitter.trim().toUpperCase(), br = f.bankRef.trim().toUpperCase(), d = P.rc.find((x) => !x.void && (br && (x.bankRef || "").toUpperCase() === br || !br && x.date === f.date && x.cur === cur && Math.abs(x.amount - money) < 0.01 && x.remitter === rem));
          if (d) return setDup({ d, pending });
        }
        setBusy(true);
        let list = pending ? [] : chosen.map((p) => ({ pi: p.pi, amt: pyR2(amtOf(p)) })).filter((a) => a.amt > pyEPS), srcs = crOn && !pending ? crRcs.map((c) => ({ ...c, allocs: c.allocs.map((a) => ({ ...a })), cap: c.left })) : [], changed = [], main = null, rateV = fcd || String(f.rate).trim() === "" ? null : rate;
        let base = { date: f.date, remitter: f.remitter.trim().toUpperCase(), code: pending ? "" : code, cust: pending ? "" : cust ? cust.name : "", cur, amount: pyR2(money), rate: rateV, acc: f.acc, bankRef: f.bankRef.trim(), fee: pyR2(feeV), note: f.note.trim(), hint: f.hint.trim() };
        isNew ? main = { id: P.newId(f.date), ...base, allocs: [], by: P.user.name } : isEdit ? main = { ...rc, ...base, allocs: [] } : isMatch && (main = { ...rc, code, cust: cust ? cust.name : "", allocs: rc.allocs.map((a) => ({ ...a })), fee: pyR2((rc.fee || 0) + feeV) });
        let take = (tg, n) => {
          for (let a of list) {
            if (n <= pyEPS) break;
            if (a.amt <= pyEPS) continue;
            let x = Math.min(a.amt, n), j = tg.allocs.findIndex((y) => y.pi === a.pi);
            j >= 0 ? tg.allocs[j].amt = pyR2(tg.allocs[j].amt + x) : tg.allocs.push({ pi: a.pi, amt: pyR2(x) }), a.amt = pyR2(a.amt - x), n = pyR2(n - x);
          }
        };
        for (let c of srcs) {
          let b0 = JSON.stringify(c.allocs);
          take(c, c.cap), b0 !== JSON.stringify(c.allocs) && changed.push(c);
        }
        main && (take(main, pyR2(main.amount + (main.fee || 0) - main.allocs.reduce((s, a) => s + a.amt, 0))), changed.push(main));
        let what = pending ? "\u0E23\u0E2D\u0E1D\u0E48\u0E32\u0E22\u0E02\u0E32\u0E22\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19" : isMatch ? "\u0E15\u0E31\u0E14\u0E0A\u0E33\u0E23\u0E30 PI" : isCredit ? "\u0E43\u0E0A\u0E49\u0E40\u0E07\u0E34\u0E19\u0E23\u0E31\u0E1A\u0E25\u0E48\u0E27\u0E07\u0E2B\u0E19\u0E49\u0E32" : "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30", logs = isEdit ? [[Pe(), rc.id, "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), pyRcSummary(main), "", P.user.name, ""]] : changed.map((c) => [Pe(), c.id, what, "", c.allocs.map((a) => a.pi + "=" + a.amt).join("; ") || "\u0E23\u0E2D\u0E15\u0E31\u0E14\u0E0A\u0E33\u0E23\u0E30", "", P.user.name, c.fee ? "\u0E04\u0E48\u0E32\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21 " + c.fee : ""]);
        let ok = await P.saveRcs(changed.map(({ cap, left: _l, row, ...c }) => c), logs);
        if (ok && f.acc) try {
          localStorage.setItem("tcc-ect-pay-acc", f.acc);
        } catch {
        }
        setBusy(false), ok && (toast(isEdit ? t("pay.edited") : pending ? t("pay.n.savedPending") : left > pyEPS ? t("pay.n.savedAdv", { n: pyF2(left) + " " + cur }) : t("pay.saved")), onClose());
      };
      let doVoid = async () => {
        if (why.trim().length < 3) return setErr((x) => ({ ...x, why: t("pay.voidWhyReq") }));
        setBusy(true);
        let ok = await P.saveRcs([{ ...rc, void: true, voidReason: why.trim() }], [[Pe(), rc.id, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19", pyRcSummary(rc), "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01", "", P.user.name, why.trim()]]);
        setBusy(false), ok && (toast(t("pay.voided")), onClose());
      };
      let row = (sym, lbl, val, cls) => pyX("div", { className: Z("py-rrow", cls) }, pyX("span", null, sym || ""), pyX("span", null, lbl), pyX("span", { className: "num" }, val));
      let state = !hasMoney ? pyX("div", { className: "py-state muted" }, t("pay.enterAmt")) : !chosen.length ? pyX("div", { className: "py-state info" }, pyX(V, { name: "clock", size: 14 }), isCredit ? t("pay.n.pickToUse") : t("pay.n.noPick")) : left < -pyEPS ? pyX("div", { className: "py-state neg" }, pyX(V, { name: "alert", size: 14 }), t("pay.errOver", { n: pyF2(-left) + " " + cur })) : owe.length ? pyX("div", { className: "py-state amber" }, pyX(V, { name: "clock", size: 14 }), owe.map((x) => t("pay.stillOwe", { pi: x.p.pi, n: pyF2(x.s) + " " + x.p.cur })).join("  ")) : pyX("div", { className: "py-state pos" }, pyX(V, { name: "check", size: 14 }), left > pyEPS ? t("pay.balancedCarry", { n: pyF2(left) + " " + cur }) : t("pay.balancedClose", { pi: chosen.map((p) => p.pi).join(", ") }));
      let box1 = pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, t("pay.n.s3")), isCredit ? row("", t("pay.col.credit"), pyF2(crAmt) + " " + cur) : pyF(row("", "\u2460 " + t("pay.bankSaid"), hasMoney ? pyF2(money) + " " + cur : "\u2014"), pyX("div", { className: "py-rrow" }, pyX("span", null, "+"), pyX("span", null, t("pay.fee")), pyX("span", { className: "num" }, pyX("input", { id: "pn-fee", className: "py-fee num", inputMode: "decimal", value: fee, placeholder: "0.00", onChange: (e) => setFee(e.target.value), onBlur: () => setFee((x) => x.trim() === "" ? x : pyF2(pyNum(x))), "aria-label": t("pay.fee") }), " " + cur)), crOn && crAmt > pyEPS && row("+", t("pay.creditUsed"), pyF2(crAmt) + " " + cur)), row("=", t("pay.sumCut"), pyF2(total) + " " + cur, "tot"), row("", isCredit ? t("pay.n.advLeft") : chosen.length ? t("pay.leftCarry") : t("pay.k.pending"), pyF2(Math.max(0, left)) + " " + cur, "muted"), state, err.alloc && pyX("small", { className: "err", "aria-live": "polite" }, err.alloc));
      let box2 = !thbOn ? pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, t("pay.toThb")), pyX("div", { className: "muted small" }, isCredit || fcd || cur !== "USD" ? "" : t("pay.enterRateThb"))) : pyX("div", { className: "py-rec" }, pyX("div", { className: "py-rec-h" }, t("pay.toThb")), agrOk ? pyF(row("", t("pay.thbAgr"), pyF2(thbAgr) + " " + t("pay.baht")), row("", t("pay.thbAct", { r: pyF4(rate) }), pyF2(thbAct) + " " + t("pay.baht")), row("", t("pay.rateDiff"), pySgn(fxDiff, t("pay.baht")), fxDiff < -pyEPS ? "neg" : fxDiff > pyEPS ? "pos" : ""), feeV > 0 && row("", t("pay.feeIn", { n: pyF2(feeV) + " USD" }), pySgn(-feeThb, t("pay.baht")), "neg"), advThb > pyEPS && row("", t("pay.n.advThb", { n: pyF2(left) + " USD" }), pySgn(advThb, t("pay.baht")), "pos"), row("", t("pay.thbNetPlain"), pyF2(thbNet) + " " + t("pay.baht"), "tot"), row("", t("pay.totalDiff"), pySgn(totDiff, t("pay.baht")), totDiff < -pyEPS ? "neg" : totDiff > pyEPS ? "pos" : "")) : pyF(row("", t("pay.thbNet", { r: pyF4(rate) }), pyF2(thbNet) + " " + t("pay.baht"), "tot"), pyX("div", { className: "muted small" }, t("pay.diffLater"))));
      let btns = pyX("div", { className: "pn-btns" }, pyX(ie, { kind: "primary", icon: "save", id: "pn-save", disabled: busy, onClick: () => save(false) }, t("pay.n.saveBtn")), isNew && pyX(ie, { id: "pn-pending", disabled: busy, onClick: () => save(true) }, t("pay.n.pendingBtn")));
      let foot = pyX("div", { className: "py-foot" }, box1, box2, btns);
      let title = isEdit ? t("pay.editTitle", { id: rc.id }) : isMatch ? t("pay.matchTitle", { id: rc.id }) : isCredit ? t("pay.creditTitle") : t("pay.n.title");
      return pyF(pyX(rt, { open: true, size: "xl", onClose, title, footer: foot }, pyX("div", { className: "pn-cols" }, pyX("div", { className: "pn-left" }, step1, isEdit && pyX("div", { className: "py-voidzone" }, voidAsk ? pyF(pyX("input", { id: "pn-why", value: why, placeholder: t("pay.voidWhyPh"), onChange: (e) => setWhy(e.target.value) }), pyX(ie, { kind: "danger", disabled: busy, onClick: doVoid }, t("pay.voidOk")), err.why && pyX("small", { className: "err" }, err.why)) : pyX("button", { type: "button", className: "linkbtn neg", id: "pn-void", onClick: () => setVoidAsk(true) }, t("pay.voidThis")))), pyX("div", { className: "pn-right" }, step2))), pyX(Ua, { open: !!dup, title: t("pay.dupT"), message: dup ? t("pay.dupMsg", { id: dup.d.id, r: dup.d.remitter, a: pyF2(dup.d.amount) + " " + dup.d.cur, by: dup.d.by || "\u2014" }) : "", okLabel: t("pay.dupOk"), onCancel: () => setDup(null), onOk: () => {
        let pd = dup.pending;
        setDup(null), save(pd, true);
      } }));
    }
