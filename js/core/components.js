function art(c) {
  return `<span class="art${c.photo ? " photo" : ""}" style="--rc2:${REG[c.reg].c};--pos:${c.pos || "50% 50%"}"><img src="img/${c.id}.webp?v=4" alt="Portrait of the ${c.n}" loading="lazy" decoding="async"></span>`;
}
const uri = (c) => `img/${c.id}.webp?v=4`;

const badge = (c) =>
  `<span class="disp ${c.d}">${c.d == "h" ? "Hostile" : "Docile"}</span>`;
const pips = (c) =>
  `<span class="pips" role="img" aria-label="Threat ${c.th} of 5" title="Threat ${c.th} of 5" style="--pc:${c.d == "h" ? "var(--hos)" : "var(--doc)"}">${[1, 2, 3, 4, 5].map((i) => `<b class="${i <= c.th ? "on" : ""}"></b>`).join("")}</span>`;
const loc = (c) =>
  `<span class="loc"><span class="dot" style="--c:${REG[c.reg].c}"></span>${PL[c.pl].n} · ${REG[c.reg].n}</span>`;
