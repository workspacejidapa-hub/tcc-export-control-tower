    var C0 = ee(Yy());
    function Vy() {
      let e = false, t = () => {
        e = false, document.querySelectorAll("table.tbl").forEach((a) => {
          let n = Array.from(a.querySelectorAll("thead th")).map((o) => (o.textContent || "").trim());
          n.length && a.querySelectorAll("tbody tr").forEach((o) => {
            let i = 0;
            Array.from(o.children).forEach((s, l) => {
              let c = s;
              l === 0 && !c.classList.contains("c1") && c.classList.add("c1"), n[i] && !c.classList.contains("go-col") && c.getAttribute("data-label") !== n[i] && c.setAttribute("data-label", n[i]), i += c.colSpan || 1;
            });
          });
        });
      };
      new MutationObserver(() => {
        e || (e = true, requestAnimationFrame(t));
      }).observe(document.body, { childList: true, subtree: true, characterData: true }), t();
    }
