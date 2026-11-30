const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function hsh(s) {
  let h = 1779033703;
  for (const ch of String(s))
    ((h = Math.imul(h ^ ch.charCodeAt(0), 3432918353)),
      (h = (h << 13) | (h >>> 19)));
  return h >>> 0;
}
function rng(seed) {
  let a = hsh(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let skyOn = 0,
  skyCur = "";
function sky(reg) {
  const col = reg && REG[reg] ? REG[reg].c : "#34446a";
  if (col == skyCur) return;
  skyCur = col;
  document.documentElement.style.setProperty("--rc", col);
  const L = [$("#skyA"), $("#skyB")];
  skyOn ^= 1;
  L[skyOn].style.background =
    `radial-gradient(110% 75% at 78% -8%,${col}70,transparent 62%),radial-gradient(80% 60% at -5% 105%,${col}38,transparent 60%),#05070b`;
  L[skyOn].style.opacity = 1;
  L[skyOn ^ 1].style.opacity = 0;
}
{
  const R = rng("sky");
  let s = "";
  for (let i = 0; i < 160; i++)
    s += `<circle cx='${(R() * 800).toFixed(0)}' cy='${(R() * 800).toFixed(0)}' r='${(R() * 0.9 + 0.2).toFixed(2)}' fill='white' opacity='${(R() * 0.7 + 0.15).toFixed(2)}'/>`;
  $("#stars").style.backgroundImage =
    `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'>${s}</svg>`)}")`;
}
