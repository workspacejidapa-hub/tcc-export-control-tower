    var nv = ee(ve()), Jy = { en: Ky, th: jy }, Wy = "tcc-ect-lang";
    function $y(e, t) {
      return t.split(".").reduce((a, n) => a == null ? void 0 : a[n], e);
    }
    var tv = (0, vn.createContext)(null), J = () => (0, vn.useContext)(tv), ev = { en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], th: ["\u0E21.\u0E04.", "\u0E01.\u0E1E.", "\u0E21\u0E35.\u0E04.", "\u0E40\u0E21.\u0E22.", "\u0E1E.\u0E04.", "\u0E21\u0E34.\u0E22.", "\u0E01.\u0E04.", "\u0E2A.\u0E04.", "\u0E01.\u0E22.", "\u0E15.\u0E04.", "\u0E1E.\u0E22.", "\u0E18.\u0E04."] };
    function av({ children: e }) {
      let [t, a] = (0, vn.useState)(() => {
        try {
          return localStorage.getItem(Wy) === "th" ? "th" : "en";
        } catch {
          return "en";
        }
      }), n = (i) => {
        a(i);
        try {
          localStorage.setItem(Wy, i);
        } catch {
        }
      };
      (0, vn.useEffect)(() => {
        document.documentElement.lang = t;
      }, [t]);
      let o = (0, vn.useMemo)(() => {
        let i = (r, d) => {
          let p = $y(Jy[t], r);
          return typeof p != "string" && (p = $y(Jy.en, r)), typeof p != "string" ? r : d ? p.replace(/\{(\w+)\}/g, (m, u) => d[u] != null ? String(d[u]) : "") : p;
        }, s = (r) => {
          if (!r) return "\u2014";
          let [d, p, m] = r.slice(0, 10).split("-");
          return `${Number(m)} ${ev[t][Number(p) - 1]} ${d}`;
        };
        return { lang: t, setLang: n, t: i, fmtDate: s, fmtDateTime: (r) => r ? `${s(r)} ${r.slice(11, 16)}` : "\u2014", monthLabel: (r) => {
          let [d, p] = r.split("-");
          return `${ev[t][Number(p) - 1]} ${d.slice(2)}`;
        } };
      }, [t]);
      return (0, nv.jsx)(tv.Provider, { value: o, children: e });
    }
