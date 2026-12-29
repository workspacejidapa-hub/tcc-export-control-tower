    var pyRateTxt = (t, fmtDate, p) => {
      let ag = p.cur === "THB" ? null : pyAgr(p), m = p.rows.find((v) => v.no === p.pi) || p.rows[0];
      return p.cur === "THB" ? "" : ag ? t("pay.rateTxt", { r: ag.toFixed(4) }) + (m && m.rateDate ? " " + t("pay.rateDateTxt", { d: fmtDate(String(m.rateDate).slice(0, 10)) }) : "") : t("pay.noRate");
    };
    var pyCat = (p) => p.cancelled ? "cancelled" : p.out <= pyEPS ? "paid" : p.paid > pyEPS ? "partial" : "unpaid";
    var pySgn = (n, unit) => (n > pyEPS ? "+" : n < -pyEPS ? "\u2212" : "") + Se(Math.abs(n), 2) + (unit ? " " + unit : "");
    var pySgnCls = (n) => n > pyEPS ? "pos" : n < -pyEPS ? "neg" : "";
    function pyOvCalc(M, data) {
      let cats = { unpaid: [], partial: [], paid: [], cancelled: [] }, sum = { unpaid: 0, partial: 0, paid: 0, cancelled: 0 }, exp = 0, rec = 0, fx = 0, noRate = 0, last = "";
      for (let p of M.list) {
        let k = pyCat(p), r = p.cur === "THB" ? 1 : pyAgr(p);
        p.cat = k, p.agr = r;
        for (let v of p.rows) v.at && v.at > last && (last = v.at);
        let cnAmt = pyR2(p.rows.filter((v) => v.amt < 0).reduce((s, v) => s + v.amt, 0)), gross = pyR2(p.rows.filter((v) => v.amt > 0).reduce((s, v) => s + v.amt, 0));
        p.cnAmt = cnAmt, p.gross = gross, cats[k].push(p);
        if (!r) {
          k !== "cancelled" && noRate++, p.thb = null;
          continue;
        }
        p.thb = pyR2((k === "cancelled" ? gross : p.net) * r), p.outThb = pyR2(p.out * r);
        if (k === "cancelled") {
          sum.cancelled += p.thb;
          continue;
        }
        exp += p.thb, rec += pyR2(p.paid * r), k === "paid" ? sum.paid += p.thb : sum[k] += p.outThb;
        if (p.cur === "USD") for (let l of p.lines) !l.back && l.amt > pyEPS && l.rc.rate && !pyIsFcd(data, l.rc) && (fx += (l.rc.rate - r) * l.amt);
      }
      for (let k in sum) sum[k] = pyR2(sum[k]);
      let dueKey = (p) => p.due || "9999";
      cats.unpaid.sort((a, b) => dueKey(a).localeCompare(dueKey(b)) || a.pi.localeCompare(b.pi)), cats.partial.sort((a, b) => dueKey(a).localeCompare(dueKey(b))), cats.paid.sort((a, b) => b.pi.localeCompare(a.pi)), cats.cancelled.sort((a, b) => b.pi.localeCompare(a.pi));
      return { cats, sum, exp: pyR2(exp), rec: pyR2(rec), left: pyR2(exp - rec), fx: pyR2(fx), noRate, last: last.slice(0, 10) };
    }
    function pyOverview({ onPI, onAdv, dayEl, dayN, tab, setTab }) {
      let { t, fmtDate } = J(), { data } = de(), P = pyUse(), M = P.model, O = (0, pyR.useMemo)(() => pyOvCalc(M, data), [M, data]), [cat, setCat0] = (0, pyR.useState)("unpaid"), setCat = (k) => (setCat0(k), setTab("pi")), [q, setQ] = (0, pyR.useState)(""), [allOn, setAllOn] = (0, pyR.useState)(false);
      let pct = O.exp > pyEPS ? Math.max(0, Math.min(100, Math.floor(O.rec / O.exp * 100))) : 0, bt = t("pay.baht");
      let tile = (k, amtKey, sign) => {
        let v = O.sum[k], n = O.cats[k].length;
        return pyX("button", { key: k, type: "button", id: "ov-" + k, className: Z("rd-card", "bc-" + k, tab === "pi" && cat === k && "on"), "aria-pressed": tab === "pi" && cat === k, onClick: () => {
          setCat(k), setQ(""), setAllOn(false);
        } }, pyX("span", { className: "rc-lbl" }, t("pay.ov." + k), tab === "pi" && cat === k && pyX("span", { className: "rc-on" }, pyX(V, { name: "check", size: 12 }), t("booking.viewing"))), pyX("b", null, n, pyX("small", { className: "py-pi-u" }, " PI")), pyX("small", { className: "py-tile-a" }, t("pay.ov." + amtKey), " ", pyX("b", { className: sign ? pySgnCls(sign * v) : "muted" }, sign ? pySgn(sign * v, bt) : Se(v, 2) + " " + bt)));
      };
      let advTot = {};
      for (let c of M.credit) advTot[c.cur] = (advTot[c.cur] || 0) + c.amt;
      let advTxt = Object.keys(advTot).length ? Object.entries(advTot).map(([k, v]) => "+" + Se(v, 2) + " " + k).join(" + ") : "0.00";
      let qq = q.trim().toLowerCase(), all = cat === "adv" ? M.credit : O.cats[cat], rows = qq && cat !== "adv" ? all.filter((p) => p.pi.includes(qq) || (p.ref || "").toLowerCase().includes(qq) || (p.cust || "").toLowerCase().includes(qq) || String(p.code).toLowerCase() === qq) : all, shown = rows.slice(0, qq || allOn ? 200 : 10);
      let open = cat === "unpaid" || cat === "partial";
      let advEl = pyF(pyX(Je, { rowKey: (c) => c.code, rows: M.credit, onRow: (c) => onAdv(c.code), empty: t("pay.creditEmpty"), cols: [{ key: "n", label: t("fields.customer"), className: "wrap", render: (c) => pyF(pyX("b", null, c.name), pyX("small", { className: "d muted mono" }, c.code)) }, { key: "a", label: t("pay.col.credit"), align: "right", render: (c) => pyX("b", { className: "pos num" }, pySgn(c.amt, c.cur)) }, { key: "f", label: t("pay.ov.advFrom"), className: "wrap", render: (c) => c.rcs.map((r) => r.id + " (" + fmtDate(r.date) + ")").join(", ") }] }), pyX("div", { className: "py-ov-tfoot" }, pyX("span", { className: "fine" }, t("pay.ov.advHelp"))));
      let due = (p) => p.due ? pyF(fmtDate(p.due), p.status === "overdue" && pyX("small", { className: "d neg" }, t("pay.lateN", { n: -p.days }))) : pyX("span", { className: "muted" }, "\u2014");
      let cols = [{ key: "pi", label: "PI / REF", render: (p) => pyX("span", { className: "mono" }, pyX("b", null, p.pi), p.ref ? pyX("span", { className: "muted" }, " / " + p.ref) : null) }, { key: "c", label: t("fields.customer"), className: "wrap", render: (p) => p.cust || p.code }, { key: "a", label: t("pay.ov.colAmt"), align: "right", render: (p) => pyF(pyX("span", { className: "num" }, Se(cat === "cancelled" ? p.gross : p.net, 2) + " " + p.cur), p.cnAmt < -pyEPS && cat !== "cancelled" && pyX("small", { className: "d neg" }, t("pay.ov.cn", { n: pySgn(p.cnAmt) })), p.cur !== "THB" && pyX("small", { className: Z("d", p.agr ? "muted" : "amber") }, pyRateTxt(t, fmtDate, p))) }, ...cat === "partial" ? [{ key: "pd", label: t("pay.ov.colPaid"), align: "right", render: (p) => pyX("span", { className: "num pos" }, pySgn(p.paid, p.cur)) }] : [], { key: "v", label: open ? t("pay.ov.colOut") : t("pay.ov.colThb"), align: "right", render: (p) => p.thb == null ? "\u2014" : pyX("b", { className: Z("num", open && "neg") }, open ? pySgn(-p.outThb) : Se(p.thb, 2)) }, ...open ? [{ key: "d", label: t("pay.col.due"), render: due }] : []];
      return pyF(pyX("section", { className: "py-sec-box py-ov" }, pyX("div", { className: "py-sec-h" }, pyX("h3", null, t("pay.ov.title")), pyX("span", { className: "sp" }), O.last && pyX("span", { className: "muted small" }, t("pay.ov.file", { d: fmtDate(O.last) }))), pyX("div", { className: "py-ov-3" }, pyX("div", null, pyX("span", { className: "muted" }, t("pay.ov.expected")), pyX("b", { id: "ov-exp" }, Se(O.exp, 2) + " " + bt)), pyX("div", null, pyX("span", { className: "muted" }, t("pay.ov.received")), pyX("b", { id: "ov-rec", className: "pos" }, pySgn(O.rec, bt))), pyX("div", null, pyX("span", { className: "muted" }, t("pay.ov.remaining")), pyX("b", { id: "ov-left", className: pySgnCls(-O.left) }, pySgn(-O.left, bt)))), pyX("div", { className: "py-ov-bar" }, pyX("i", { style: { width: pct + "%" } })), pyX("div", { className: "py-ov-foot muted small" }, pyX("span", null, t("pay.ov.pct", { n: pct })), pyX("span", { className: "sp" }), pyX("span", null, t("pay.ov.basis"), " \u00A0|\u00A0 ", t("pay.ov.fx"), " ", pyX("b", { className: pySgnCls(O.fx) }, pySgn(O.fx, bt)))), O.noRate > 0 && pyX("div", { className: "muted small" }, t("pay.ov.noRate", { n: O.noRate }))), pyX("div", { className: Z("rd-cards py-tiles", tab === "pi" && "has-on") }, tile("unpaid", "amtUnpaid", -1), tile("partial", "amtPartial", -1), tile("paid", "amtPaid", 1), tile("cancelled", "amtCancel", 0), pyX("button", { type: "button", id: "ov-adv", className: Z("rd-card", "bc-adv", tab === "pi" && cat === "adv" && "on"), "aria-pressed": tab === "pi" && cat === "adv", onClick: () => {
          setCat("adv"), setQ(""), setAllOn(false);
        } }, pyX("span", { className: "rc-lbl" }, t("pay.ov.advShort"), tab === "pi" && cat === "adv" && pyX("span", { className: "rc-on" }, pyX(V, { name: "check", size: 12 }), t("booking.viewing"))), pyX("b", null, M.credit.length, pyX("small", { className: "py-pi-u" }, " " + t("pay.ov.advU"))), pyX("small", { className: "py-tile-a" }, t("pay.ov.amtAdv"), " ", pyX("b", { className: "pos" }, advTxt)))), pyX("section", { className: "py-sec-box pn-main" }, pyX("div", { className: "seg pn-seg", role: "group" }, pyX("button", { type: "button", id: "tab-day", className: Z("seg-b", tab === "day" && "on"), "aria-pressed": tab === "day", onClick: () => setTab("day") }, t("pay.dayH"), " ", pyX("small", null, "(" + dayN + ")")), pyX("button", { type: "button", id: "tab-pi", className: Z("seg-b", tab === "pi" && "on"), "aria-pressed": tab === "pi", onClick: () => setTab("pi") }, cat === "adv" ? t("pay.ov.adv") : "PI " + t("pay.ov." + cat), " ", pyX("small", null, "(" + all.length + ")"))), tab === "day" ? dayEl : cat === "adv" ? advEl : pyF(pyX("div", { className: "py-sec-h" }, pyX("span", { className: "sp" }), pyX(Lt, { id: "ov-q", value: q, onChange: setQ, placeholder: t("pay.ov.searchPh") })), pyX(Je, { rowKey: (p) => p.pi, rows: shown, onRow: (p) => onPI(p, open), empty: P.loading ? t("pay.loading") : t("pay.empty"), cols }), pyX("div", { className: "py-ov-tfoot" }, pyX("span", { className: "fine" }, open ? t("pay.ov.rowHelp") : t("pay.ov.rowHelpDone")), pyX("span", { className: "sp" }), rows.length > shown.length && !qq && !allOn ? pyX("button", { type: "button", className: "linkbtn", id: "ov-all", onClick: () => setAllOn(true) }, t("pay.ov.showAll", { n: rows.length })) : allOn && !qq && rows.length > 10 ? pyX("button", { type: "button", className: "linkbtn", id: "ov-less", onClick: () => setAllOn(false) }, t("pay.ov.showLess")) : null, rows.length > shown.length && (qq || allOn) && pyX("span", { className: "fine" }, t("pay.ov.more", { a: shown.length, n: rows.length }))))));
    }
