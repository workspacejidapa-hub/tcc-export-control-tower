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
    var pyRcSummary = (c) => [c.date, c.remitter, c.cur + " " + c.amount, "rate " + (c.rate || "-"), "fee " + (c.fee || 0), c.allocs.map((a) => a.pi + "=" + a.amt).join("; "), "acc " + (c.acc || "-"), "ref " + (c.bankRef || "-")].join(" | ");
    function pyImport({ onClose }) {
      let { t, fmtDate } = J(), { toast } = de(), P = pyUse(), ref = (0, pyR.useRef)(null), [prev, setPrev] = (0, pyR.useState)(null), [busy, setBusy] = (0, pyR.useState)(false), [err, setErr] = (0, pyR.useState)(""), [links, setLinks] = (0, pyR.useState)({});
      let pick = async (file) => {
        setErr(""), setBusy(true);
        try {
          let rows = /\.csv$/i.test(file.name) ? (await file.text()).split(/\r?\n/).map((l) => l.split(",")) : await Zc(file), res = pyParseInvoiceFile(rows);
          if (!res.items.length) throw new Error(t("pay.impNone"));
          let byNo = new Map(P.inv.map((v) => [v.no, v])), add = [], chg = [], same = 0, stamp = ne();
          for (let v of res.items) {
            let o = byNo.get(v.no);
            o && v.main === "?" && o.main !== "?" && (v.main = o.main, res.unlinked = res.unlinked.filter((x) => x.no !== v.no));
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
        let okPi = (x) => !!x && (P.model.pis.has(x) || prev.items.some((v) => v.no === x && v.main === x));
        for (let u of prev.unlinked) {
          let x = (links[u.no] || "").trim();
          if (okPi(x)) {
            let tgt = prev.add.find((v) => v.no === u.no) || (prev.chg.find((c) => c.v.no === u.no) || {}).v;
            tgt ? tgt.main = x : prev.chg.push({ o: map.get(u.no), v: { ...map.get(u.no), main: x } });
          }
        }
        for (let v of prev.add) map.set(v.no, { ...v, at: prev.stamp });
        for (let { o, v } of prev.chg) map.set(v.no, { ...v, at: prev.stamp });
        let merged = [...map.values()].sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.no.localeCompare(b.no)), logs = [[Pe(), "\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C Invoice", "\u0E40\u0E1E\u0E34\u0E48\u0E21 " + prev.add.length + " \u0E41\u0E01\u0E49 " + prev.chg.length, "", "", prev.name, P.user.name, prev.missing.length ? "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E43\u0E19\u0E44\u0E1F\u0E25\u0E4C\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14: " + prev.missing.map((v) => v.no).slice(0, 50).join(", ") : ""], ...prev.chg.map(({ o, v }) => [Pe(), v.no, "\u0E22\u0E2D\u0E14\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19", o.amt, v.amt, prev.name, P.user.name, ""])];
        let ok = await P.saveInvoices(merged, logs);
        setBusy(false), ok && (toast(t("pay.impDone", { a: prev.add.length, c: prev.chg.length })), onClose());
      };
      let foot = pyF(pyX(ie, { icon: "x", onClick: onClose }, t("common.cancel")), prev && pyX(ie, { kind: "primary", icon: "check", id: "imp-ok", disabled: busy || !prev.add.length && !prev.chg.length && !Object.values(links).some((x) => x && x.trim()), onClick: confirm }, busy ? t("pay.saving") : t("pay.impConfirm")));
      return pyX(rt, { open: true, size: "lg", onClose, title: t("pay.import"), sub: t("pay.impSub"), footer: foot }, pyX("input", { ref, type: "file", accept: ".xlsx,.csv", style: { display: "none" }, id: "imp-file", onChange: (e) => {
        var _a;
        return ((_a = e.target.files) == null ? void 0 : _a[0]) && pick(e.target.files[0]);
      } }), !prev ? pyX("div", { className: "py-drop" }, pyX(ie, { icon: "upload", id: "imp-pick", disabled: busy, onClick: () => {
        var _a;
        return (_a = ref.current) == null ? void 0 : _a.click();
      } }, busy ? t("loading.reading") : t("pay.impPick")), pyX("p", { className: "fine" }, t("pay.impHelp")), err && pyX(Nt, { kind: "err" }, err)) : pyX("div", { className: "py-prev" }, pyX("p", null, pyX("b", null, prev.name), " ", pyX("span", { className: "muted" }, t("pay.impRange", { a: fmtDate(prev.from), b: fmtDate(prev.to), n: prev.items.length }))), pyX("div", { className: "pp-nums" }, pyX("div", null, pyX("small", null, t("pay.impAdd")), pyX("b", { className: "pos" }, prev.add.length)), pyX("div", null, pyX("small", null, t("pay.impChg")), pyX("b", { className: prev.chg.length ? "amber" : "" }, prev.chg.length)), pyX("div", null, pyX("small", null, t("pay.impSame")), pyX("b", null, prev.same)), pyX("div", null, pyX("small", null, t("pay.impMissing")), pyX("b", { className: prev.missing.length ? "neg" : "" }, prev.missing.length))), prev.unlinked.length > 0 && pyX("div", { className: "py-unl" }, pyX("h4", null, t("pay.unl.h", { n: prev.unlinked.length })), pyX("p", { className: "fine" }, t("pay.unl.help")), pyX("table", { className: "tbl" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.unl.doc")), pyX("th", null, t("fields.customer")), pyX("th", { className: "r" }, t("pay.unl.amt")), pyX("th", null, t("fields.note")), pyX("th", null, t("pay.unl.pi")))), pyX("tbody", null, prev.unlinked.map((u) => {
          let x = (links[u.no] || "").trim(), bad = x && !(P.model.pis.has(x) || prev.items.some((v) => v.no === x && v.main === x));
          return pyX("tr", { key: u.no }, pyX("td", { className: "mono" }, u.no, pyX("small", { className: "d muted" }, u.type)), pyX("td", null, u.cust), pyX("td", { className: "r num" }, pySgn(u.amt, u.cur)), pyX("td", { className: "small" }, u.note || "\u2014", u.hint && pyX("small", { className: "d muted" }, t("pay.unl.hint", { n: u.hint }))), pyX("td", null, pyX("input", { className: Z("unl-in mono", bad && "bad"), placeholder: t("pay.unl.ph"), value: links[u.no] || "", onChange: (e) => setLinks({ ...links, [u.no]: e.target.value }) }), bad && pyX("small", { className: "d neg" }, t("pay.unl.notFound"))));
        })))), prev.chg.length > 0 && pyF(pyX("h4", { className: "mini-h" }, t("pay.impChg")), pyX("table", { className: "cmp-tbl" }, pyX("tbody", null, prev.chg.slice(0, 30).map(({ o, v }) => pyX("tr", { key: v.no }, pyX("td", { className: "mono" }, v.no), pyX("td", null, v.cust), pyX("td", { className: "r" }, pyMoney(o.cur, o.amt), " \u2192 ", pyX("b", null, pyMoney(v.cur, v.amt)))))))), prev.short && pyX("p", { className: "fine" }, t("pay.impShort")), prev.missing.length > 0 && pyF(pyX("h4", { className: "mini-h" }, t("pay.impMissing")), pyX("p", { className: "fine" }, t("pay.impMissingHelp")), pyX("table", { className: "cmp-tbl" }, pyX("tbody", null, prev.missing.slice(0, 30).map((v) => pyX("tr", { key: v.no }, pyX("td", { className: "mono" }, v.no), pyX("td", null, v.cust), pyX("td", null, fmtDate(v.date)), pyX("td", { className: "r" }, pyMoney(v.cur, v.amt))))))), pyX("p", { className: "fine" }, t("pay.impKeep")), pyX("button", { type: "button", className: "linkbtn", onClick: () => setPrev(null) }, t("pay.impOther"))));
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
        else if (/^53/.test(no)) main = (g.match(/\d{6,}/) || [no])[0], type = "\u0E25\u0E14\u0E2B\u0E19\u0E35\u0E49";
        else if (/^59/.test(no)) main = (comm.match(/5\d{8}/) || [no])[0], type = "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2B\u0E19\u0E35\u0E49";
        else {
          let gm = g.match(/^\s*(\w+)\s*\/\s*(\d{1,2})/);
          gm ? (ref = gm[1], month = gm[2].padStart(2, "0")) : ref = g;
        }
        items.push({ no, main, type, code: String(r[cA] == null ? "" : r[cA]).trim().replace(/\.0$/, ""), cust: String(r[cN] == null ? "" : r[cN]).trim(), date: pyDate(r[cD]), ref, month, cur: rate ? "USD" : "THB", amt: pyR2(pyNum(r[cM])), rate, rateDate: pyDate(r[cE]), note: comm, at: "" });
      }
      let byNo = new Map(items.map((v) => [v.no, v])), unlinked = [];
      for (let v of items) {
        let m2 = v.no.match(/^(\d{6,})(CN|IN)$/i), base = m2 && byNo.get(m2[1]);
        base && base.main !== base.no && (v.main = base.main, v.type = m2[2].toUpperCase() === "IN" ? "\u0E01\u0E25\u0E31\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 CN" : v.type);
        if (/^5[89]/.test(v.no) && v.main === v.no) {
          let hint = (v.note.match(/5\d{8}/) || [""])[0];
          hint && byNo.has(hint) && byNo.get(hint).main === hint ? v.main = hint : (v.main = "?", v.hint = hint, unlinked.push(v));
          v.type = v.amt < 0 ? "\u0E25\u0E14\u0E2B\u0E19\u0E35\u0E49" : "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2B\u0E19\u0E35\u0E49";
        }
        /^53/.test(v.no) && v.main !== v.no && !byNo.has(v.main) && !/IN$/i.test(v.no) && (unlinked.push(v), v.hint = v.main, v.main = "?");
      }
      let cur = new Map();
      for (let v of items) v.no === v.main && cur.set(v.main, v.cur);
      for (let v of items) cur.has(v.main) && (v.cur = cur.get(v.main));
      let ds = items.map((v) => v.date).filter(Boolean).sort();
      return { items, unlinked, from: ds[0] || "", to: ds[ds.length - 1] || "" };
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
    function pyReport({ date0, onClose }) {
      let { t, fmtDate, fmtDateTime } = J(), { data, update, toast, user } = de(), P = pyUse(), dates = [...new Set(P.rc.filter((c) => !c.void).map((c) => c.date))].filter((d) => d <= P.today).sort().reverse(), [d, setD] = (0, pyR.useState)(date0 || dates[0] || P.today), [ask, setAsk] = (0, pyR.useState)(false);
      let all = P.rc.filter((c) => c.date === d && !c.void), isF = (c) => pyIsFcd(data, c), rcs = all.filter((c) => !isF(c)), fcs = all.filter(isF), rows = pyRepRows(P, d, (c) => !isF(c)), frows = pyRepRows(P, d, isF), any = rows.length + frows.length > 0, sig = all.map((c) => [c.id, c.amount, c.cur, c.rate, c.fee, c.acc, c.allocs.map((a) => a.pi + a.amt).join("")].join("|")).sort().join(";"), hsig = pyHash(sig), rep0 = (P.sent || {})[d], rep = rep0 ? { sentAt: rep0.at, by: rep0.by } : null, status = !rep0 ? "notSent" : rep0.sig === hsig ? "sent" : "revised";
      let sum = (k) => pyR2(rows.reduce((a, r) => a + (r[k] || 0), 0)), sumCur = (cur) => pyR2(rows.filter((r) => r.rc.cur === cur).reduce((a, r) => a + r.amt, 0)), feeThb = pyR2(rcs.reduce((a, c) => a + (c.fee || 0) * (c.cur === "USD" ? c.rate || 0 : 1), 0)), noRate = rcs.some((c) => c.cur === "USD" && !c.rate), agrRows = rows.filter((r) => r.thbAgr != null && r.thbAct != null), diff = pyR2(agrRows.reduce((a, r) => a + r.thbAct - r.thbAgr, 0)), netThb = pyR2(rcs.reduce((a, c) => a + c.amount * (c.cur === "USD" ? c.rate || 0 : 1), 0));
      let mark = () => {
        P.markSent(d, hsig, all.length), setAsk(false), toast(t("payment.markedSent"));
      };
      let rate = (v, dt) => v ? pyF(v.toFixed(4), pyX("small", { className: "d" }, fmtDate(dt))) : pyX("span", { className: "muted" }, "\u2014"), thb = (v) => v == null ? pyX("span", { className: "amber" }, t("pay.noRate")) : Se(v, 2), dcell = (r) => r.thbAgr != null && r.thbAct != null && r.agr ? pyX("b", { className: r.thbAct - r.thbAgr < 0 ? "neg" : r.thbAct - r.thbAgr > 0 ? "pos" : "" }, xl(r.thbAct - r.thbAgr, 2)) : pyX("span", { className: "muted" }, "\u2014");
      let table = pyX("div", { className: "tbl-wrap" }, pyX("table", { className: "tbl rep py-rep" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.col.rc")), pyX("th", null, t("pay.r.cust")), pyX("th", null, "PI / REF"), pyX("th", { className: "r" }, t("pay.r.cut")), pyX("th", { className: "r py-grp" }, t("pay.r.gAgr")), pyX("th", { className: "r py-grp" }, t("pay.r.gAct")), pyX("th", { className: "r" }, t("pay.r.diff")), pyX("th", { className: "r" }, t("pay.fee")))), pyX("tbody", null, rows.map((r, i) => pyX("tr", { key: i, className: r.first ? "py-first" : "" }, pyX("td", { className: "mono" }, r.first ? pyF(r.rc.id, pyX("small", { className: "d" }, pyAccLbl(pyAcc(data, r.rc.acc)))) : ""), pyX("td", null, r.first ? pyF(r.rc.cust || pyX("span", { className: "amber" }, t("pay.k.pending")), pyX("small", { className: "d" }, t("pay.r.from", { n: r.rc.remitter })), pyX(pyEditNote, { id: r.rc.id })) : ""), pyX("td", null, r.pi ? pyF(pyX("span", { className: "mono" }, r.pi), r.ref && pyX("small", { className: "d mono" }, r.ref)) : pyX("span", { className: r.kind === "pending" ? "amber" : "pos" }, t("pay.k." + r.kind))), pyX("td", { className: "num" }, pyMoney(r.rc.cur, r.amt)), pyX("td", { className: "num py-grp" }, r.thbAgr == null ? pyX("span", { className: "muted" }, "\u2014") : pyX("b", null, Se(r.thbAgr, 2)), r.agr ? pyX("small", { className: "d" }, r.agr.toFixed(4) + " " + t("pay.r.at") + " " + fmtDate(r.agrDate)) : null), pyX("td", { className: "num py-grp" }, r.thbAct == null ? thb(null) : pyX("b", null, Se(r.thbAct, 2)), r.rc.cur === "USD" && r.act ? pyX("small", { className: "d" }, r.act.toFixed(4) + " " + t("pay.r.at") + " " + fmtDate(r.rc.date)) : null), pyX("td", { className: "num" }, dcell(r)), pyX("td", { className: "num" }, r.fee ? Se(r.fee, 2) : "")))), pyX("tfoot", null, pyX("tr", null, pyX("td", { colSpan: 3 }, t("common.total")), pyX("td", { className: "num" }, sumCur("USD") ? pyX("div", null, "USD " + Se(sumCur("USD"), 2)) : null, sumCur("THB") ? pyX("div", null, "THB " + Se(sumCur("THB"), 2)) : null), pyX("td", { className: "num py-grp" }, pyX("b", null, Se(sum("thbAgr"), 2))), pyX("td", { className: "num py-grp" }, pyX("b", null, Se(sum("thbAct"), 2))), pyX("td", { className: "num" }, pyX("b", { className: diff < 0 ? "neg" : diff > 0 ? "pos" : "" }, xl(diff, 2))), pyX("td", { className: "num" }, Se(pyR2(rcs.reduce((a, c) => a + (c.fee || 0), 0)), 2))))));
      let ftot = pyR2(frows.reduce((a, r) => a + r.amt, 0)), ffee = pyR2(fcs.reduce((a, c) => a + (c.fee || 0), 0)), fnet = pyR2(fcs.reduce((a, c) => a + c.amount, 0)), ftable = pyX("div", { className: "tbl-wrap" }, pyX("table", { className: "tbl rep py-rep" }, pyX("thead", null, pyX("tr", null, pyX("th", null, t("pay.col.rc")), pyX("th", null, t("pay.r.cust")), pyX("th", null, "PI / REF"), pyX("th", null, t("pay.f.acc")), pyX("th", { className: "r" }, t("pay.r.cutUsd")), pyX("th", { className: "r" }, t("pay.fee")))), pyX("tbody", null, frows.map((r, i) => {
        var _a;
        return pyX("tr", { key: i, className: r.first ? "py-first" : "" }, pyX("td", { className: "mono" }, r.first ? r.rc.id : ""), pyX("td", null, r.first ? pyF(r.rc.cust || pyX("span", { className: "amber" }, t("pay.k.pending")), pyX("small", { className: "d" }, t("pay.r.from", { n: r.rc.remitter })), pyX(pyEditNote, { id: r.rc.id })) : ""), pyX("td", null, r.pi ? pyF(pyX("span", { className: "mono" }, r.pi), r.ref && pyX("small", { className: "d mono" }, r.ref)) : pyX("span", { className: r.kind === "pending" ? "amber" : "pos" }, t("pay.k." + r.kind))), pyX("td", null, r.first ? pyF((_a = pyAcc(data, r.rc.acc)) == null ? void 0 : _a.code, pyX("small", { className: "d" }, (pyAcc(data, r.rc.acc) || {}).accountNo || "")) : ""), pyX("td", { className: "num" }, "USD " + Se(r.amt, 2)), pyX("td", { className: "num" }, r.fee ? Se(r.fee, 2) : ""));
      })), pyX("tfoot", null, pyX("tr", null, pyX("td", { colSpan: 4 }, t("common.total")), pyX("td", { className: "num" }, "USD " + Se(ftot, 2)), pyX("td", { className: "num" }, Se(ffee, 2)))))), fnetBox = pyX("div", { className: "py-net" }, pyX("div", { className: "tot" }, pyX("span", null, t("pay.r.fcdNet")), pyX("b", null, "USD " + Se(fnet, 2))));
      let secs = () => pyF(rows.length > 0 && pyF(pyX("h3", { className: "py-sec" }, t("pay.r.secThb")), table, net), frows.length > 0 && pyF(pyX("h3", { className: "py-sec" }, t("pay.r.secFcd")), ftable, fnetBox));
      let net = pyX("div", { className: "py-net" }, pyX("div", null, pyX("span", null, t("pay.r.sumAct")), pyX("b", null, "THB " + Se(sum("thbAct"), 2))), pyX("div", null, pyX("span", null, t("pay.r.feeThb")), pyX("b", null, "\u2212 THB " + Se(feeThb, 2))), pyX("div", { className: "tot" }, pyX("span", null, t("pay.r.net")), pyX("b", null, "THB " + Se(netThb, 2))));
      let a4 = pyX(pyFit, null, pyX("div", { className: "a4 print-area py-a4" }, pyX("div", { className: "a4-head" }, pyX("div", null, pyX("b", null, data.settings.company.name), pyX("span", null, data.settings.company.nameTh)), pyX("div", { className: "a4-title" }, pyX("h2", null, t("payment.reportTitle")), pyX("span", null, t("payment.receivedDate"), ": ", pyX("b", null, fmtDate(d)))), pyX("div", { className: "a4-meta" }, pyX("span", null, t("payment.printedBy", { by: user.name })), pyX("span", null, fmtDateTime(Pe())))), any ? secs() : pyX("div", { className: "empty-box" }, t("payment.noReceiptsDate", { d: fmtDate(d) })), any && pyX("p", { className: "fine" }, t("pay.r.note")), pyX("div", { className: "a4-sign" }, ["prepared", "checked", "accounting"].map((k2) => pyX("div", { key: k2 }, pyX("span", null), pyX("small", null, t("payment.sign." + k2)))))));
      let foot = pyF(pyX("div", { className: "sub-status foot-left" }, pyX("span", { className: "lbl" }, t("payment.submission")), pyX(De, { status }), (rep == null ? void 0 : rep.sentAt) && pyX("small", { className: "muted" }, " ", fmtDateTime(rep.sentAt), rep.by ? " \u0E42\u0E14\u0E22 " + rep.by : "")), pyX("span", { className: "sp" }), pyX(ie, { kind: "green", icon: "send", id: "rep-sent", onClick: () => setAsk(true), disabled: !any || status === "sent" }, t("payment.markSent")), pyX(ie, { kind: "primary", icon: "printer", id: "rep-do-print", disabled: !any, onClick: () => {
        try {
          window.print();
        } catch {
        }
      } }, t("payment.print")));
      return pyX(rt, { open: true, size: "xl", onClose, title: t("payment.reportTitle"), footer: foot }, pyX("div", { className: "toolbar py-rep-tb" }, pyX("div", { className: "date-chips" }, dates.slice(0, 7).map((x) => pyX("button", { key: x, type: "button", className: Z("dchip", x === d && "on"), onClick: () => setD(x) }, fmtDate(x)))), pyX(ht, { id: "rep-date", value: d, onChange: (e) => setD(e.target.value) })), status === "revised" && pyX(Nt, { kind: "warn", title: t("status.revised") }, t("payment.revisedText")), noRate && pyX(Nt, { kind: "warn" }, t("pay.noRateWarn")), a4, pyX(Ua, { open: ask, title: t("payment.markSent"), message: t("payment.markSentMsg", { d: fmtDate(d) }), onCancel: () => setAsk(false), onOk: mark }));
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
