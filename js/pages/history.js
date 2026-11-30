const who = (ids) =>
  `<div class="who">${ids.map((id) => `<a href="#s-${id}"><span>${art(SP[id])}</span>${SP[id].n}</a>`).join("")}</div>`;
function renderHistory() {
  $("#history").innerHTML =
    `<h1>A history of the known galaxy</h1><p class="lede">Compiled from Waykeeper guest-books, salvage logs and the last transmissions of Rim scouts. Dates are in Galactic Cycles (GC), counted from the charting of the first Mosshorn grove.</p>
 <div class="sec-h"><h2>Powers of the present cycle</h2></div><div class="blocs">${BLOCS.map((b) => `<div class="box"><div class="row"><span class="dot" style="--c:${b.c}"></span><h3>${b.n}</h3></div><p>${b.x}</p>${who(b.sp)}</div>`).join("")}</div>
 <div class="era-bar" role="group" aria-label="Jump to era">${Object.entries(
   ERAS,
 )
   .map(([k, n]) => `<button class="chip" data-era="${k}">${n}</button>`)
   .join("")}</div>
 <ol class="tl">${HIST.map((h) => `<li data-e="${h.e}"><div class="when">${h.sub == "Now" ? "GC 4,417" : "GC " + h.w}<small>${ERAS[h.e]}${h.sub && h.sub != "Now" ? ", " + h.sub : ""}</small></div><div><h3>${h.t}</h3><p>${h.x}</p>${h.sp.length ? who(h.sp) : ""}</div></li>`).join("")}</ol>`;
  $("#history").addEventListener("click", (e) => {
    const b = e.target.closest("[data-era]");
    if (b)
      $(`.tl li[data-e="${b.dataset.era}"]`).scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
      });
  });
}
