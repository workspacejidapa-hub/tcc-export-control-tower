    var Qn = ee(tt());
    var Ge = ee(ve()), t2 = ["admin", "exportManager", "sales", "booking", "shipping", "finance", "executive"];
    function Vf() {
      let { data: e, update: t, toast: a, user: n } = de(), { t: o } = J(), [i, s] = (0, Qn.useState)(""), [l, c] = (0, Qn.useState)("all"), [r, d] = (0, Qn.useState)(null), [p, m] = (0, Qn.useState)(null), u = (0, Qn.useMemo)(() => e.users.filter((b) => (l === "all" || l === "active" === b.active) && (!i.trim() || [b.name, b.username, o("roles." + b.role)].some((y) => y.toLowerCase().includes(i.trim().toLowerCase())))), [e, i, l, o]), h = () => {
        let b = p;
        if (m(null), b.id === (n == null ? void 0 : n.id)) {
          a(o("users.errSelf"), "err");
          return;
        }
        t((y) => {
          y.users.find((f) => f.id === b.id).active = !b.active;
        }, { module: "users", ref: b.username, activity: b.active ? "User deactivated" : "User activated", prev: { status: b.active ? "Active" : "Inactive" }, next: { status: b.active ? "Inactive" : "Active" } }), a(o("common.savedDemo"));
      };
      return (0, Ge.jsxs)("div", { className: "page", children: [(0, Ge.jsx)(St, { title: o("nav.users"), sub: o("users.sub"), actions: (0, Ge.jsx)(ie, { kind: "primary", icon: "userPlus", onClick: () => d({ u: { id: "U" + String(e.users.length + 1).padStart(2, "0"), name: "", username: "", role: "sales", active: true, email: "" }, isNew: true }), children: o("users.add") }) }), (0, Ge.jsx)(Nt, { kind: "info", title: o("users.flexTitle"), children: o("users.flexText") }), (0, Ge.jsxs)("div", { className: "toolbar", children: [(0, Ge.jsx)(Lt, { id: "usr-q", value: i, onChange: s, placeholder: o("users.searchPh") }), (0, Ge.jsx)(xe, { id: "usr-st", value: l, onChange: c, options: [{ value: "all", label: o("filters.allStatuses") }, { value: "active", label: o("status.active") }, { value: "inactive", label: o("status.inactive") }] }), (0, Ge.jsx)("span", { className: "count", children: o("common.records", { n: u.length }) }), (0, Ge.jsx)(rn, { children: o("users.rolesPending") })] }), (0, Ge.jsx)(Je, { rowKey: (b) => b.id, rows: u, onRow: (b) => d({ u: { ...b }, isNew: false }), initialSort: { key: "name", dir: 1 }, cols: [{ key: "name", label: o("fields.employeeName"), className: "wrap", render: (b) => (0, Ge.jsxs)("span", { className: "uname", children: [(0, Ge.jsx)("span", { className: "avatar sm", children: b.name.split(" ").map((y) => y[0]).join("").slice(0, 2) }), (0, Ge.jsxs)("span", { className: "two-line", children: [(0, Ge.jsxs)("b", { children: [b.name, b.id === (n == null ? void 0 : n.id) && (0, Ge.jsxs)("small", { className: "you", children: [" (", o("users.you"), ")"] })] }), (0, Ge.jsx)("small", { className: "mono", children: b.username })] })] }), sort: (b) => b.name }, { key: "role", label: o("fields.role"), render: (b) => o("roles." + b.role), sort: (b) => o("roles." + b.role) }, { key: "st", label: o("fields.accountStatus"), render: (b) => (0, Ge.jsx)(De, { status: b.active ? "active" : "inactive" }), sort: (b) => String(b.active) }] }), r && (0, Ge.jsx)(a2, { init: r.u, isNew: r.isNew, onClose: () => d(null), onToggle: r.isNew || r.u.id === (n == null ? void 0 : n.id) ? void 0 : () => {
        m(r.u), d(null);
      } }), (0, Ge.jsx)(Ua, { open: !!p, title: p != null && p.active ? o("users.deactivate") : o("users.activate"), message: o(p != null && p.active ? "users.deactivateMsg" : "users.activateMsg", { name: (p == null ? void 0 : p.name) || "" }), danger: p == null ? void 0 : p.active, onCancel: () => m(null), onOk: h })] });
    }
    function a2({ init: e, isNew: t, onClose: a, onToggle: n }) {
      let { data: o, update: i, toast: s } = de(), { t: l } = J(), [c, r] = (0, Qn.useState)(e), [d, p] = (0, Qn.useState)({}), m = () => {
        let u = {};
        if (c.name.trim() || (u.name = l("validation.required")), /^[a-z0-9._-]{3,}$/.test(c.username) ? o.users.some((h) => h.username === c.username && h.id !== c.id) && (u.username = l("validation.duplicate")) : u.username = l("users.errUsername"), c.email && !/^\S+@\S+\.\S+$/.test(c.email) && (u.email = l("validation.email")), p(u), !Object.keys(u).length) {
          if (t) i((h) => {
            h.users.push(c);
          }, { module: "users", ref: c.username, activity: "User created", prev: null, next: { name: c.name, role: c.role } });
          else {
            let h = qo(e, c, ["name", "username", "email", "role"]);
            h.changed && i((b) => {
              let y = b.users.findIndex((f) => f.id === c.id);
              b.users[y] = c;
            }, { module: "users", ref: c.username, activity: "User updated", prev: h.prev, next: h.next });
          }
          s(l("common.savedDemo")), a();
        }
      };
      return (0, Ge.jsxs)(rt, { open: true, title: l(t ? "users.add" : "users.edit"), onClose: a, size: "md", footer: (0, Ge.jsxs)(Ge.Fragment, { children: [n && (0, Ge.jsx)(ie, { kind: "ghost", icon: "power", className: "foot-left", onClick: n, children: e.active ? l("users.deactivate") : l("users.activate") }), (0, Ge.jsx)(ie, { icon: "x", onClick: a, children: l("common.cancel") }), (0, Ge.jsx)(ie, { kind: "primary", icon: "save", onClick: m, children: l("common.save") })] }), children: [(0, Ge.jsxs)("div", { className: "form-grid g2", children: [(0, Ge.jsx)($, { label: l("fields.employeeName"), required: true, error: d.name, children: (0, Ge.jsx)("input", { id: "u-name", value: c.name, onChange: (u) => r({ ...c, name: u.target.value }) }) }), (0, Ge.jsx)($, { label: l("fields.username"), required: true, error: d.username, hint: l("users.usernameHint"), children: (0, Ge.jsx)("input", { id: "u-un", value: c.username, onChange: (u) => r({ ...c, username: u.target.value.toLowerCase() }) }) }), (0, Ge.jsx)($, { label: l("fields.email"), error: d.email, children: (0, Ge.jsx)("input", { id: "u-em", value: c.email, onChange: (u) => r({ ...c, email: u.target.value }) }) }), (0, Ge.jsx)($, { label: l("fields.role"), hint: l("users.rolesPending"), children: (0, Ge.jsx)(xe, { id: "u-role", value: c.role, onChange: (u) => r({ ...c, role: u }), options: t2.map((u) => ({ value: u, label: l("roles." + u) })) }) })] }), (0, Ge.jsx)("p", { className: "fine", children: l("users.passwordNote") })] });
    }
