let tab = "anat";
function relRows(list, self) {
  return list
    .map((r) => {
      const o = SP[r[0] == self ? r[1] : r[0]],
        a = SP[r[0]],
        b = SP[r[1]];
      const avs = self
        ? `<span>${art(o)}</span>`
        : `<span>${art(a)}</span><span>${art(b)}</span>`;
      const who = self
        ? `with <a href="#s-${o.id}">${o.n}</a>`
        : `<a href="#s-${a.id}">${a.n}</a> and <a href="#s-${b.id}">${b.n}</a>`;
      return `<div class="rel"><div class="avs">${avs}</div><div><span class="kind k-${r[2]}">${KIND[r[2]]}</span><h3 style="margin-top:4px">${r[3]}</h3><small>${who} · ${since(r[4])}</small><p>${r[5]}</p></div></div>`;
    })
    .join("");
}
function renderDetail(id) {
  const c = SP[id],
    i = S.indexOf(c),
    pv = S[(i + S.length - 1) % S.length],
    nx = S[(i + 1) % S.length],
    rl = relOf(id);
  sky(c.reg);
  const T = [
    ["anat", "Appearance and behaviour"],
    ["eco", "Ecology and life cycle"],
    ["rel", `Relations (${rl.length})`],
  ];
  $("#detail").innerHTML = `<a class="back" href="#codex">← All creatures</a>
 <div class="dhero"><div class="plate">${art(c)}</div><div><div class="row">${badge(c)}${pips(c)}<span class="muted" style="font-size:14px">Threat ${c.th} of 5</span></div><h1>${c.n}</h1><p class="sci"><i>${c.sci}</i></p><p class="lede">${c.sum}</p>
 <dl class="stats"><div><dt>Homeworld</dt><dd>${PL[c.pl].n}</dd></div><div><dt>Region</dt><dd>${REG[c.reg].n}</dd></div><div><dt>Intelligence</dt><dd>${c.sap}</dd></div><div><dt>Size</dt><dd>${c.size}</dd></div><div><dt>Lifespan</dt><dd>${c.life}</dd></div><div><dt>Population</dt><dd>${c.pop}</dd></div></dl>
 <div class="actions"><button class="btn" data-locate="${c.id}">Locate on galaxy map</button><a class="btn ghost" href="#relations">Galactic relations</a></div></div></div>
 <div class="tabs" role="tablist">${T.map(([k, l]) => `<button role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${tab == k}" data-tab="${k}">${l}</button>`).join("")}</div>
 <div role="tabpanel" id="p-anat" aria-labelledby="t-anat" ${tab == "anat" ? "" : "hidden"}><div class="cols"><div class="box"><h3>Appearance</h3><p>${c.app}</p></div><div class="box"><h3>Behaviour</h3><p>${c.beh}</p></div><div class="box"><h3>Traits</h3><div class="traits">${c.traits.map((t) => `<span>${t}</span>`).join("")}</div><p style="margin-top:14px" class="muted">${c.d == "h" ? "Classified hostile. Approach only with escort and survey clearance." : "Classified docile. Observation and peaceful contact are permitted."}</p></div></div></div>
 <div role="tabpanel" id="p-eco" aria-labelledby="t-eco" ${tab == "eco" ? "" : "hidden"}><div class="cols"><div class="box"><h3>Eating habits</h3><span class="tag">${c.dietT}</span><p>${c.diet}</p></div><div class="box"><h3>Nesting and living conditions</h3><span class="tag">${c.nestT}</span><p>${c.nest}</p></div><div class="box"><h3>Reproduction</h3><span class="tag">${c.repT}</span><p>${c.rep}</p></div></div></div>
 <div role="tabpanel" id="p-rel" aria-labelledby="t-rel" ${tab == "rel" ? "" : "hidden"}><div class="rlist">${rl.length ? relRows(rl, id) : `<p class="muted">No recorded relations.</p>`}</div></div>
 <blockquote class="note">“${c.note}”<cite>${c.by}</cite></blockquote>
 <nav class="pn" aria-label="Other species"><a class="btn ghost" href="#s-${pv.id}">← ${pv.n}</a><a class="btn ghost" href="#s-${nx.id}">${nx.n} →</a></nav>`;
}
$("#detail").addEventListener("click", (e) => {
  const t = e.target.closest("[data-tab]");
  if (t) {
    tab = t.dataset.tab;
    $$("#detail [role=tab]").forEach((b) =>
      b.setAttribute("aria-selected", b.dataset.tab == tab),
    );
    $$("#detail [role=tabpanel]").forEach(
      (p) => (p.hidden = p.id != "p-" + tab),
    );
    return;
  }
  const l = e.target.closest("[data-locate]");
  if (l) {
    pendingSys = SP[l.dataset.locate].pl;
    location.hash = "map";
  }
});
