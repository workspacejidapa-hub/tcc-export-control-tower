(() => {
  (() => {
    var R0 = Object.create;
    var ep = Object.defineProperty;
    var E0 = Object.getOwnPropertyDescriptor;
    var B0 = Object.getOwnPropertyNames;
    var w0 = Object.getPrototypeOf, M0 = Object.prototype.hasOwnProperty;
    var un = (e, t) => () => {
      try {
        return t || e((t = { exports: {} }).exports, t), t.exports;
      } catch (a) {
        throw t = 0, a;
      }
    };
    var I0 = (e, t, a, n) => {
      if (t && typeof t == "object" || typeof t == "function") for (let o of B0(t)) !M0.call(e, o) && o !== a && ep(e, o, { get: () => t[o], enumerable: !(n = E0(t, o)) || n.enumerable });
      return e;
    };
    var ee = (e, t, a) => (a = e != null ? R0(w0(e)) : {}, I0(t || !e || !e.__esModule ? ep(a, "default", { value: e, enumerable: true }) : a, e));
    // React 19.2.8 (from node_modules at build time)
    var tt = () => require("react");
    var Yy = () => require("react-dom/client");
    var ve = () => require("react/jsx-runtime");
