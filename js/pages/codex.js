const F = { q: "", reg: "all", d: "all", view: "cards", sort: "name" };
function initCodex() {
  const chip = (grp, val, label, extra = "") =>
    `<button class="chip" data-g="${grp}" data-val="${val}" aria-pressed="${F[grp] == val}">${extra}${label}</button>`;
  $("#fReg").innerHTML =
    chip("reg", "all", "All regions") +
    Object.entries(REG)
      .map(([k, r]) =>
        chip("reg", k, r.n, `<span class="dot" style="--c:${r.c}"></span>`),
      )
      .join("");
  $("#fDisp").innerHTML =
    chip("d", "all", "Any temperament") +
    chip("d", "h", "Hostile") +
    chip("d", "d", "Docile");
  $("#fView").innerHTML =
    chip("view", "cards", "Cards") + chip("view", "eco", "Ecology table");
  $("#v-codex").addEventListener("click", (e) => {
    const b = e.target.closest("[data-g]");
    if (!b) return;
    F[b.dataset.g] = b.dataset.val;
    $$(`[data-g="${b.dataset.g}"]`).forEach((x) =>
      x.setAttribute("aria-pressed", x.dataset.val == F[b.dataset.g]),
    );
    if (b.dataset.g == "reg") sky(F.reg == "all" ? null : F.reg);
    renderCodex();
  });
  $("#q").addEventListener("input", (e) => {
    F.q = e.target.value.trim().toLowerCase();
    renderCodex();
  });
  $("#sort").addEventListener("change", (e) => {
    F.sort = e.target.value;
    renderCodex();
  });
  $("#codexOut").addEventListener("mouseover", (e) => {
    const c = e.target.closest("[data-reg]");
    if (c) sky(c.dataset.reg);
  });
  $("#codexOut").addEventListener("mouseleave", () =>
    sky(F.reg == "all" ? null : F.reg),
  );
  $("#codexOut").addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) {
      Object.assign(F, { q: "", reg: "all", d: "all" });
      $("#q").value = "";
      $$("[data-g]").forEach((x) =>
        x.setAttribute("aria-pressed", x.dataset.val == F[x.dataset.g]),
      );
      sky(null);
      renderCodex();
    }
  });
}
function renderCodex() {
  let L = S.filter(
    (c) =>
      (F.reg == "all" || c.reg == F.reg) &&
      (F.d == "all" || c.d == F.d) &&
      (!F.q ||
        [
          c.n,
          c.sci,
          c.sum,
          PL[c.pl].n,
          REG[c.reg].n,
          c.traits.join(" "),
          c.dietT,
          c.nestT,
        ]
          .join(" ")
          .toLowerCase()
          .includes(F.q)),
  );
  L.sort(
    F.sort == "th"
      ? (a, b) => b.th - a.th || a.n.localeCompare(b.n)
      : F.sort == "reg"
        ? (a, b) =>
            REG[a.reg].n.localeCompare(REG[b.reg].n) || a.n.localeCompare(b.n)
        : (a, b) => a.n.localeCompare(b.n),
  );
  $("#count").textContent = `Showing ${L.length} of ${S.length} species`;
  if (!L.length) {
    $("#codexOut").innerHTML =
      `<div class="empty"><h3>No creatures match</h3><p class="muted" style="margin:8px 0 14px">Try another word, region or temperament.</p><button class="btn ghost" data-reset>Clear filters</button></div>`;
    return;
  }
  if (F.view == "cards")
    $("#codexOut").innerHTML =
      `<div class="grid">${L.map((c) => `<a class="card" href="#s-${c.id}" data-reg="${c.reg}" style="--rcol:${REG[c.reg].c}"><div class="pic">${art(c)}</div><div class="meta"><div class="row">${badge(c)}${pips(c)}</div><h3>${c.n}</h3><i>${c.sci}</i><p>${c.sum}</p>${loc(c)}</div></a>`).join("")}</div>`;
  else
    $("#codexOut").innerHTML =
      `<div class="ecot"><table class="stack"><thead><tr><th>Species</th><th>Temperament</th><th>Eating habits</th><th>Nesting and living</th><th>Reproduction</th></tr></thead><tbody>${L.map((c) => `<tr data-reg="${c.reg}"><td><a href="#s-${c.id}"><span class="av">${art(c)}</span><span>${c.n}<small style="display:block;font-weight:500">${PL[c.pl].n}</small></span></a></td><td>${badge(c)}</td><td><b>${c.dietT}</b><small>${c.diet.split(". ")[0]}.</small></td><td><b>${c.nestT}</b><small>${c.nest.split(". ")[0]}.</small></td><td><b>${c.repT}</b><small>${c.rep.split(". ")[0]}.</small></td></tr>`).join("")}</tbody></table></div>`;
}
