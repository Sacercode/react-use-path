import { useState as o } from "react";
const m = (f) => {
  const [n, i] = o([]), [g, u] = o([]);
  n !== g && (f && typeof f == "function" && f(n), u(n));
  const c = n.join("/");
  function l(t) {
    if (typeof t == "number" && t >= 0) {
      for (var e = [...n]; e.length - 1 > t && e.length > 0; )
        e.pop();
      i(e);
    } else if (n.length > 0) {
      const r = [...n];
      r.pop(), i(r);
    }
  }
  function h(t) {
    let e;
    [!1, !0, null, void 0].includes(t) ? e = [] : typeof t == "string" ? e = t === "" ? [] : t.split("/") : typeof t == "number" || typeof t == "bigint" || typeof t == "object" && !Array.isArray(t) ? e = [t] : e = t, i(e);
  }
  function p() {
    i([]);
  }
  function y(t) {
    if (typeof t == "string" && t.length) {
      let r;
      if (t.startsWith("/") ? (r = [], t = t.substring(1)) : r = [...n], arguments.length > 1)
        for (var e = 0; e < arguments.length; e++) {
          const s = arguments[e];
          r.push(s);
        }
      else typeof t == "string" && t.length > 0 && t.split("/").forEach(
        (s) => {
          s === ".." ? r.pop() : s !== "." && s !== "" && r.push(s);
        }
      );
      i(r);
    }
  }
  return {
    currentPath: n,
    currentPathString: c,
    setCurrentPath: h,
    goTo: y,
    goBack: l,
    goHome: p
  };
};
export {
  m as usePath
};
//# sourceMappingURL=index.es.js.map
