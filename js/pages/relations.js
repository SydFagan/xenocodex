const RF = { war: true, raid: true, trade: true, ally: true };
let selN = null,
  hovN = null;
function renderRelations() {
  const cnt = (k) => REL.filter((r) => r[2] == k).length;
  $("#relations").innerHTML =
    `<h1>Galactic relations status</h1><p class="lede">Current diplomatic standing between every catalogued species, drawn from Waykeeper trade records and Rim war reports. Select a species to trace its wars, raids, trade and alliances.</p>
 <div class="ctrl" role="group" aria-label="Show relation types">${Object.keys(
   KIND,
 )
   .map(
     (k) =>
       `<button class="chip" data-rf="${k}" aria-pressed="true"><span class="kind k-${k}"></span>${KIND[k]} · ${cnt(k)}</button>`,
   )
   .join("")}</div>
 <div class="relgrid"><div class="fig"><svg id="net" role="img" aria-label="Network of relations between species"></svg></div><aside class="panel" id="relp" aria-live="polite"></aside></div>
 <div class="sec-h"><h2>Relations matrix</h2><span class="muted" style="font-size:14px">W war · R raids · T trade · A alliance</span></div>
 <div class="mxwrap"><table class="mx"><thead><tr><th></th>${S.map((c) => `<th title="${c.n}"><span class="av">${art(c)}</span></th>`).join("")}</tr></thead><tbody>${S.map(
   (a) =>
     `<tr><th class="rh" scope="row"><a href="#s-${a.id}" style="text-decoration:none">${a.n}</a></th>${S.map(
       (b) => {
         if (a == b) return `<td class="self"></td>`;
         const r = relPair(a.id, b.id);
         return r
           ? `<td><button style="--k:var(--${r[2]})" data-pick="${a.id}" title="${KIND[r[2]]}: ${r[3]}" aria-label="${a.n} and ${b.n}: ${KIND[r[2]]}, ${r[3]}">${KSHORT[r[2]]}</button></td>`
           : `<td class="none" title="Neutral">·</td>`;
       },
     ).join("")}</tr>`,
 ).join("")}</tbody></table></div>
 <div class="two" style="margin-top:44px"><div><h2>Active conflicts</h2><div class="rlist" style="margin-top:14px">${relRows(REL.filter((r) => r[2] == "war" || r[2] == "raid"))}</div></div><div><h2>Trade and alliances</h2><div class="rlist" style="margin-top:14px">${relRows(REL.filter((r) => r[2] == "trade" || r[2] == "ally"))}</div></div></div>`;
  relPanel();
  const svg = $("#net");
  const netRO = new ResizeObserver(drawNet);
  netRO.observe(svg);
  $("#relations").addEventListener("click", (e) => {
    const f = e.target.closest("[data-rf]");
    if (f) {
      RF[f.dataset.rf] = !RF[f.dataset.rf];
      f.setAttribute("aria-pressed", RF[f.dataset.rf]);
      drawNet();
      return;
    }
    const n = e.target.closest("[data-node]");
    if (n) {
      selN = selN == n.dataset.node ? null : n.dataset.node;
      relPanel();
      drawNet();
      return;
    }
    const p = e.target.closest("[data-pick]");
    if (p) {
      selN = p.dataset.pick;
      relPanel();
      drawNet();
      $(".relgrid").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  });
  svg.addEventListener("keydown", (e) => {
    const n = e.target.closest("[data-node]");
    if (n && (e.key == "Enter" || e.key == " ")) {
      e.preventDefault();
      n.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
  svg.addEventListener("mouseover", (e) => {
    const n = e.target.closest("[data-node]");
    const v = n ? n.dataset.node : null;
    if (v != hovN) {
      hovN = v;
      focusNet();
    }
  });
  svg.addEventListener("mouseleave", () => {
    hovN = null;
    focusNet();
  });
}
function relPanel() {
  const p = $("#relp");
  if (!selN) {
    p.innerHTML = `<h2>All species</h2><p class="muted" style="margin-top:8px">Select a portrait in the web, or any cell in the matrix, to see one species' standing.</p><div class="legend" style="flex-direction:column;gap:10px">${Object.keys(
      KIND,
    )
      .map((k) => `<span class="kind k-${k}">${KIND[k]}</span>`)
      .join(
        "",
      )}<span><span class="disp h">Hostile</span> ring</span><span><span class="disp d">Docile</span> ring</span></div>`;
    return;
  }
  const c = SP[selN],
    rl = relOf(selN);
  p.innerHTML = `<div class="row">${badge(c)}${pips(c)}</div><h2 style="margin-top:10px">${c.n}</h2><p class="muted" style="margin:4px 0 12px">${loc(c)}</p><div class="rlist">${
    rl
      .map((r) => {
        const o = SP[r[0] == selN ? r[1] : r[0]];
        return `<div><span class="kind k-${r[2]}">${KIND[r[2]]}</span> <a href="#s-${o.id}" style="font-weight:700">${o.n}</a><p class="muted" style="font-size:14px">${r[3]} · ${since(r[4])}</p></div>`;
      })
      .join("") || `<p class="muted">No recorded relations.</p>`
  }</div><p style="margin-top:16px"><a class="btn ghost" href="#s-${c.id}">Open codex entry</a></p>`;
}
function drawNet() {
  const s = $("#net");
  if (!s) return;
  const W = s.clientWidth,
    H = s.clientHeight;
  if (!W) return;
  const sm = W < 560,
    cx = W / 2,
    cy = H / 2,
    nr = sm ? 17 : 25,
    R = Math.min(W, H) / 2 - (sm ? nr + 30 : nr + 58);
  const P = {};
  S.forEach((c, i) => {
    const a = (i / S.length) * Math.PI * 2 - Math.PI / 2;
    P[c.id] = [cx + R * Math.cos(a), cy + R * Math.sin(a), a];
  });
  let e = "";
  for (const r of REL) {
    if (!RF[r[2]]) continue;
    const A = P[r[0]],
      B = P[r[1]],
      mx = (A[0] + B[0]) / 2,
      my = (A[1] + B[1]) / 2;
    e += `<path class="edge ${r[2]}" data-a="${r[0]}" data-b="${r[1]}" d="M${A[0].toFixed(1)} ${A[1].toFixed(1)} Q${(mx + (cx - mx) * 0.5).toFixed(1)} ${(my + (cy - my) * 0.5).toFixed(1)} ${B[0].toFixed(1)} ${B[1].toFixed(1)}"><title>${r[3]}</title></path>`;
  }
  let d = "<defs>",
    n = "";
  for (const c of S) {
    const [x, y, a] = P[c.id];
    d += `<clipPath id="cp-${c.id}"><circle cx="${x}" cy="${y}" r="${nr}"/></clipPath>`;
    const co = Math.cos(a),
      si = Math.sin(a),
      lx = x + co * (nr + 10),
      ly = y + si * (nr + 12) + 4,
      an = co > 0.3 ? "start" : co < -0.3 ? "end" : "middle";
    const lab = sm ? c.n.split(" ")[0] : c.n;
    n += `<g class="node" data-node="${c.id}" tabindex="0" role="button" aria-label="${c.n}"><circle class="halo" cx="${x}" cy="${y}" r="${nr + 4}" fill="#070a10" stroke="${c.d == "h" ? "var(--hos)" : "var(--doc)"}" stroke-width="2.5"/><image href="${uri(c)}" x="${x - nr}" y="${y - nr}" width="${nr * 2}" height="${nr * 2}" clip-path="url(#cp-${c.id})" preserveAspectRatio="xMidYMid slice"/><text x="${lx.toFixed(1)}" y="${(si > 0.8 ? ly + 4 : si < -0.8 ? ly - 6 : ly).toFixed(1)}" text-anchor="${an}">${lab}</text></g>`;
  }
  s.innerHTML = d + "</defs>" + e + n;
  focusNet();
}
function focusNet() {
  const s = $("#net");
  if (!s) return;
  const f = hovN || selN;
  s.classList.toggle("focus", !!f);
  if (!f) return;
  const lit = new Set([f]);
  s.querySelectorAll(".edge").forEach((p) => {
    const on = p.dataset.a == f || p.dataset.b == f;
    p.classList.toggle("lit", on);
    if (on) {
      lit.add(p.dataset.a);
      lit.add(p.dataset.b);
    }
  });
  s.querySelectorAll(".node").forEach((g) =>
    g.classList.toggle("dim", !lit.has(g.dataset.node)),
  );
}
