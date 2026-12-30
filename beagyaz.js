/* Az árkalkulátor beágyazása más oldalba (pl. Webnode): a keret magassága követi a tartalmat,
   és a kalkulátor megtudja, melyik része látszik, így a végösszeg görgetés közben is szem előtt marad.
   Ha ez a fájl nem fut le, a keret fix magasságú marad, és belül görgethető. */
(function () {
  const HONNAN = "https://viktoriaphotopassion.github.io";
  document.querySelectorAll('iframe[src^="' + HONNAN + '/arkalkulator"]').forEach(k => {
    if (k.dataset.kesz) return;
    k.dataset.kesz = "1";
    const jel = document.createElement("span");   // ide görgetünk, ha a kalkulátor kéri
    jel.style.cssText = "display:block;height:0;position:relative;scroll-margin-top:90px";
    k.before(jel);
    const kuld = u => k.contentWindow && k.contentWindow.postMessage(u, HONNAN);
    function fejlec() {   // az oldal tetején rögzített menü alja
      let e = document.elementFromPoint(innerWidth / 2, 4);
      for (; e && e !== document.body && e !== k; e = e.parentElement)
        if (/fixed|sticky/.test(getComputedStyle(e).position)) return Math.min(160, Math.max(0, e.getBoundingClientRect().bottom));
      return 0;
    }
    let var_ = false;
    function nezet() {
      if (var_) return;
      var_ = true;
      requestAnimationFrame(() => {
        var_ = false;
        const r = k.getBoundingClientRect();
        kuld({ arkalk: "nezet", tol: fejlec() - r.top, ig: innerHeight - r.top });
      });
    }
    addEventListener("message", e => {
      if (e.source !== k.contentWindow || e.origin !== HONNAN || !e.data) return;
      const { arkalk, ertek } = e.data;
      if (arkalk === "kesz") nezet();
      if (!Number.isFinite(ertek)) return;
      if (arkalk === "magassag" && ertek > 200 && ertek < 20000) { k.style.minHeight = "0"; k.style.height = Math.ceil(ertek) + "px"; nezet(); }
      if (arkalk === "gorgess") { jel.style.top = ertek + "px"; jel.scrollIntoView(); jel.style.top = "0"; nezet(); }
    });
    addEventListener("scroll", nezet, { passive: true, capture: true });
    addEventListener("resize", nezet);
    k.addEventListener("load", nezet);
    nezet();
  });
})();
