const done = {};
function route() {
  let h = location.hash.slice(1) || "map";
  let v = h;
  if (h.startsWith("s-")) {
    if (SP[h.slice(2)]) v = "detail";
    else v = h = "map";
  }
  if (!["map", "codex", "history", "relations", "detail"].includes(v))
    v = "map";
  $$("main>section").forEach((s) => (s.hidden = s.id != "v-" + v));
  $$("nav.main a").forEach((a) =>
    a.classList.toggle("on", a.dataset.v == (v == "detail" ? "codex" : v)),
  );
  if (v == "map") {
    if (!done.map) {
      initMap();
      done.map = 1;
    }
    showHov(null);
    if (pendingSys) {
      const id = pendingSys;
      pendingSys = null;
      G.tab = "map";
      showTab();
      V = { k: 1, x: 0, y: 0 };
      apply();
      selectSys(id, true);
    } else {
      apply();
      sky(G.sel ? SY[G.sel].reg : G.reg == "all" ? null : G.reg);
    }
  } else if (v == "codex") {
    if (!done.codex) {
      initCodex();
      done.codex = 1;
    }
    renderCodex();
    sky(F.reg == "all" ? null : F.reg);
  } else if (v == "detail") renderDetail(h.slice(2));
  else if (v == "history") {
    if (!done.h) {
      renderHistory();
      done.h = 1;
    }
    sky("halcyon");
  } else if (v == "relations") {
    if (!done.r) {
      renderRelations();
      done.r = 1;
    } else drawNet();
    sky(null);
  }
  window.scrollTo(0, 0);
  document.title =
    v == "detail" ? SP[h.slice(2)].n + " · Xenocodex" : "The Xenocodex";
}
addEventListener("hashchange", route);
route();
