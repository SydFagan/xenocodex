const sumCard = (c) =>
  `<div class="sumcard" style="--dc:${c.d == "h" ? "var(--hos)" : "var(--doc)"}"><div class="pic">${art(c)}</div><div class="row">${badge(c)}${pips(c)}</div><div><h3>${c.n}</h3><i class="sci">${c.sci}</i></div><p>${c.sum}</p><div><a class="btn" href="#s-${c.id}">Open codex entry</a></div></div>`;
const G = {
  ov: "temper",
  reg: "all",
  temp: "all",
  ly: { lanes: true, flows: true, war: true, ally: false, pt: true },
  sel: null,
  from: "",
  to: "",
  route: null,
  tab: "map",
  sort: "n",
  dir: 1,
};
let V = { k: 1, x: 0, y: 0 },
  gsvg,
  gv,
  gbox,
  pendingSys = null;
const DZC = ["#55e0ad", "#a6dd6a", "#f2c14e", "#ff9f43", "#ff5a4e"];
const dpips = (n) =>
  `<span class="pips" role="img" aria-label="Danger ${n} of 5" style="--pc:${DZC[n - 1]}">${[1, 2, 3, 4, 5].map((i) => `<b class="${i <= n ? "on" : ""}"></b>`).join("")}</span>`;
const kept = (s) =>
  (G.reg == "all" || s.reg == G.reg) &&
  (G.temp == "all" || (s.sp && s.sp.d == G.temp));
function dotCol(s) {
  if (G.ov == "danger") return DZC[s.dz - 1];
  if (G.ov == "region") return REG[s.reg].c;
  if (G.ov == "trade") {
    const n = sysFlows[s.id] || 0;
    return n ? `hsl(44 92% ${36 + Math.min(n, 6) * 7}%)` : "#4d5568";
  }
  return s.sp ? (s.sp.d == "h" ? "#ff5a4e" : "#55e0ad") : "#8f99ad";
}
const OVLEG = {
  temper: [
    ["#ff5a4e", "Hostile homeworld"],
    ["#55e0ad", "Docile homeworld"],
    ["#8f99ad", "Other system"],
  ],
  danger: [
    [DZC[0], "Safe"],
    [DZC[2], "Risky"],
    [DZC[4], "Lethal"],
  ],
  region: Object.values(REG).map((r) => [r.c, r.n]),
  trade: [
    ["#4d5568", "No trade"],
    ["hsl(44 92% 50%)", "Some trade"],
    ["hsl(44 92% 78%)", "Busy trade"],
  ],
};
const lsw = (st, dash, w = 2) =>
  `<svg width="28" height="10" aria-hidden="true"><line x1="2" y1="5" x2="26" y2="5" stroke="${st}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/></svg>`;
function legend() {
  $("#mleg").innerHTML =
    OVLEG[G.ov]
      .map(
        ([c, l]) =>
          `<span><i class="sw" style="background:${c}"></i>${l}</span>`,
      )
      .join("") +
    `<span>${lsw("rgba(200,215,255,.6)")}Hyperlane</span><span>${lsw("var(--raid)")}Dangerous</span><span>${lsw("var(--war)", "5 4")}Closed</span>` +
    (G.ly.flows
      ? `<span>${lsw("var(--trade)", "2 6", 2.5)}Trade flow</span>`
      : "") +
    (G.ly.war ? `<span>${lsw("var(--war)", "7 5", 1.5)}War</span>` : "") +
    (G.ly.ally
      ? `<span>${lsw("var(--ally)", "1 5", 2.5)}Alliance</span>`
      : "") +
    (G.route ? `<span>${lsw("#eaf6ff", 0, 3)}Your route</span>` : "");
}
let BGS = "";
{
  const R = rng("gstars");
  for (let i = 0; i < 420; i++)
    BGS += `<circle cx="${(R() * 2200 - 300).toFixed(0)}" cy="${(R() * 1500 - 250).toFixed(0)}" r="${(R() * 1.4 + 0.3).toFixed(2)}" fill="#dfe6ff" opacity="${(R() * 0.5 + 0.15).toFixed(2)}"/>`;
}
const curve = (A, B, bend) => {
  const mx = (A.x + B.x) / 2,
    my = (A.y + B.y) / 2,
    dx = B.x - A.x,
    dy = B.y - A.y;
  return `M${A.x} ${A.y} Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${B.x} ${B.y}`;
};
function gRender() {
  let h = `<defs><pattern id="ggrid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#9fb3ff" stroke-opacity=".07"/></pattern><radialGradient id="gcore"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient><clipPath id="gpc"><circle cy="-31" r="15"/></clipPath></defs><g id="gv"><rect x="-1600" y="-1000" width="4800" height="3000" fill="url(#ggrid)"/>${BGS}<circle cx="800" cy="480" r="360" fill="url(#gcore)"/>`;
  for (const [k, r] of Object.entries(REG)) {
    const pts = hull(SYS.filter((s) => s.reg == k).map((s) => [s.x, s.y]))
      .map((p) => p.join(","))
      .join(" ");
    h += `<g opacity="${G.reg == "all" || G.reg == k ? 0.17 : 0.06}"><polygon points="${pts}" fill="${r.c}" stroke="${r.c}" stroke-width="120" stroke-linejoin="round"/></g>`;
  }
  for (const [k, [x, y]] of Object.entries(RLBL))
    h += `<text class="rgl" x="${x}" y="${y}" fill="${REG[k].c}" text-anchor="middle">${REG[k].n}</text>`;
  if (G.ly.lanes) {
    for (const l of LANES) {
      const A = SY[l.a],
        B = SY[l.b];
      h += `<path class="ln ${l.st}${l.major ? " major" : ""}${kept(A) || kept(B) ? "" : " dim"}" data-lv="${l.id}" d="M${A.x} ${A.y}L${B.x} ${B.y}"/>`;
    }
    for (const l of LANES.filter((l) => l.name)) {
      const A = SY[l.a],
        B = SY[l.b];
      let ang = Math.atan2(B.y - A.y, B.x - A.x) * 57.3;
      if (ang > 90) ang -= 180;
      if (ang < -90) ang += 180;
      h += `<g class="runl" transform="translate(${(A.x + B.x) / 2} ${(A.y + B.y) / 2}) rotate(${ang.toFixed(1)})"><g class="sc"><text text-anchor="middle" y="-7">${l.name}</text></g></g>`;
    }
  }
  if (G.ly.war)
    for (const r of REL.filter((r) => r[2] == "war")) {
      const A = SY[SP[r[0]].pl],
        B = SY[SP[r[1]].pl];
      h += `<path class="warl" d="${curve(A, B, 0.12)}"/>`;
    }
  if (G.ly.ally)
    for (const r of REL.filter((r) => r[2] == "ally")) {
      const A = SY[SP[r[0]].pl],
        B = SY[SP[r[1]].pl];
      h += `<path class="allyl" d="${curve(A, B, -0.12)}"/>`;
    }
  if (G.ly.flows)
    FLOWS.forEach((f, i) => {
      h += `<polyline class="flow" style="animation-delay:${(-i * 0.17).toFixed(2)}s" points="${f.p.sys.map((id) => SY[id].x + "," + SY[id].y).join(" ")}"/>`;
    });
  if (G.route) {
    const pts = G.route.sys.map((id) => SY[id].x + "," + SY[id].y).join(" ");
    h += `<polyline class="rtg" points="${pts}"/><polyline class="rt" points="${pts}"/>`;
  }
  if (G.ly.lanes)
    for (const l of LANES) {
      const A = SY[l.a],
        B = SY[l.b];
      h += `<path class="lh" data-l="${l.id}" d="M${A.x} ${A.y}L${B.x} ${B.y}"/>`;
    }
  const order = [...SYS].sort((a, b) => !!a.sp - !!b.sp || a.hub - b.hub);
  for (const s of order) {
    const col = dotCol(s),
      hw = !!s.sp,
      dc = hw ? (s.sp.d == "h" ? "var(--hos)" : "var(--doc)") : "",
      mark = G.sel == s.id || (G.route && (G.from == s.id || G.to == s.id));
    h += `<g class="sys${kept(s) ? "" : " dim"}" data-sys="${s.id}" transform="translate(${s.x} ${s.y})" tabindex="0" role="button" aria-label="${s.n}, ${REG[s.reg].n}${hw ? ", homeworld of the " + s.sp.n : ""}"><g class="sc"><circle class="hit" r="14"/>${mark ? `<circle r="${hw ? 16 : 11}" fill="none" stroke="#fff" stroke-width="2"/>` : ""}${hw ? `<circle r="13" fill="${col}" opacity=".2"/><circle r="9.5" fill="none" stroke="${dc}" stroke-width="1.6"/><circle r="6" fill="${col}" stroke="#05070b" stroke-width="1.5"/>` : `<circle r="${s.hub ? 5.5 : 3.8}" fill="${col}" stroke="#05070b" stroke-width="1.2"/>${s.hub ? `<circle r="9" fill="none" stroke="${col}" stroke-opacity=".55"/>` : ""}`}${hw && G.ly.pt ? `<g class="pt"><circle cy="-31" r="17" fill="#070a10" stroke="${dc}" stroke-width="1.6"/><image href="img/${s.sp.id}.webp?v=4" x="-15" y="-46" width="30" height="30" clip-path="url(#gpc)" preserveAspectRatio="xMidYMid slice"/></g>` : ""}<text class="nm ${hw ? "hw" : s.hub ? "hub" : "minor"}" x="${hw ? 14 : s.hub ? 12 : 9}" y="4">${s.n}</text></g></g>`;
  }
  gsvg.innerHTML = h + "</g>";
  gv = gsvg.querySelector("#gv");
  apply();
  legend();
}
const cs = () =>
  Math.min(gsvg.clientWidth / 1600, gsvg.clientHeight / 1000) || 1;
function apply() {
  if (!gv) return;
  gv.setAttribute(
    "transform",
    `translate(${V.x.toFixed(2)} ${V.y.toFixed(2)}) scale(${V.k.toFixed(4)})`,
  );
  gsvg.style.setProperty("--s", (1 / (V.k * cs())).toFixed(5));
  gsvg.classList.toggle("zin", V.k >= 1.8);
  gsvg.classList.toggle("zp", V.k >= 1.3);
  gsvg.classList.toggle("zl", V.k >= 1.15);
  gsvg.classList.toggle("znear", V.k >= 2.8);
}
function toVB(cx, cy) {
  const r = gsvg.getBoundingClientRect(),
    s = cs();
  return [
    (cx - r.left - (r.width - 1600 * s) / 2) / s,
    (cy - r.top - (r.height - 1000 * s) / 2) / s,
  ];
}
function clampV() {
  V.k = Math.min(7, Math.max(0.6, V.k));
  V.x = Math.min(1250, Math.max(350 - 1600 * V.k, V.x));
  V.y = Math.min(780, Math.max(220 - 1000 * V.k, V.y));
}
function zoomAt([px, py], k2) {
  k2 = Math.min(7, Math.max(0.6, k2));
  V.x = px - ((px - V.x) * k2) / V.k;
  V.y = py - ((py - V.y) * k2) / V.k;
  V.k = k2;
  clampV();
  apply();
}
let tw = 0;
function go(T) {
  cancelAnimationFrame(tw);
  if (reduce) {
    V = { ...T };
    clampV();
    apply();
    return;
  }
  const S0 = { ...V },
    t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / 450),
      e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
    V = {
      k: S0.k + (T.k - S0.k) * e,
      x: S0.x + (T.x - S0.x) * e,
      y: S0.y + (T.y - S0.y) * e,
    };
    apply();
    if (p < 1) tw = requestAnimationFrame(step);
    else {
      clampV();
      apply();
    }
  };
  tw = requestAnimationFrame(step);
}
function focusBox(x0, y0, x1, y1, pad = 90, kmax = 4) {
  const k = Math.min(
      kmax,
      Math.max(
        0.6,
        Math.min(1600 / (x1 - x0 + pad * 2), 1000 / (y1 - y0 + pad * 2)),
      ),
    ),
    cx = (x0 + x1) / 2,
    cy = (y0 + y1) / 2;
  go({ k, x: 800 - cx * k, y: 500 - cy * k });
}
const focusSys = (id, k = 3) => {
  const s = SY[id];
  k = Math.max(V.k, k);
  go({ k, x: 800 - s.x * k, y: 500 - s.y * k });
};
function focusIds(ids, pad, kmax) {
  const P = ids.map((i) => SY[i]);
  focusBox(
    Math.min(...P.map((p) => p.x)),
    Math.min(...P.map((p) => p.y)),
    Math.max(...P.map((p) => p.x)),
    Math.max(...P.map((p) => p.y)),
    pad,
    kmax,
  );
}
const focusReg = (k) =>
  focusIds(
    SYS.filter((s) => s.reg == k).map((s) => s.id),
    110,
  );

function hovSys(s) {
  const n = sysFlows[s.id] || 0;
  return `<strong>${s.n}</strong><small>${REG[s.reg].n} · ${s.t}</small>${s.sp ? `<div class="hovsp"><span class="av">${art(s.sp)}</span><span><b>${s.sp.n}</b>${badge(s.sp)}</span></div><p>${s.sp.sum}</p>` : `<p>${s.note}</p>`}<div class="row" style="font-size:13px;color:var(--mute)">Danger ${dpips(s.dz)}${n ? ` · ${n} trade flow${n > 1 ? "s" : ""}` : ""}</div>`;
}
function hovLane(l) {
  const f = laneFlows[l.id] || [];
  return `<strong>${lname(l)}</strong><small>${l.h}h of travel${l.major ? " · major lane" : ""}</small><p class="lst ${l.st}">${l.st == "open" ? "Open" : l.st == "danger" ? "Dangerous: " + l.why : l.why}</p>${f.length ? `<p style="font-size:14px"><b>Carries</b> ${f.join(", ")}</p>` : ""}`;
}
let hovKey = "";
function showHov(t, e) {
  const hv = $("#hov");
  gsvg.querySelectorAll(".ln.hl").forEach((x) => x.classList.remove("hl"));
  if (!t) {
    hv.hidden = true;
    hovKey = "";
    return;
  }
  const key = t.dataset.sys || t.dataset.l;
  if (key != hovKey) {
    hovKey = key;
    hv.innerHTML = t.dataset.sys ? hovSys(SY[key]) : hovLane(LN[key]);
    if (t.dataset.sys) sky(SY[key].reg);
  }
  if (t.dataset.l)
    gsvg.querySelector(`.ln[data-lv="${key}"]`)?.classList.add("hl");
  hv.hidden = false;
  posHov(e);
}
function posHov(e) {
  const hv = $("#hov");
  if (hv.hidden) return;
  const r = gbox.getBoundingClientRect();
  let x = e.clientX - r.left + 16,
    y = e.clientY - r.top + 16;
  if (x + hv.offsetWidth > r.width - 6)
    x = e.clientX - r.left - hv.offsetWidth - 16;
  if (y + hv.offsetHeight > r.height - 6)
    y = Math.max(6, r.height - hv.offsetHeight - 6);
  hv.style.left = Math.max(6, x) + "px";
  hv.style.top = y + "px";
}

function panelHome() {
  return (
    `<h2>Known space</h2><p class="muted" style="margin-top:8px">Thirty-five charted systems in five regions. Select a region to fly to it, or click any star.</p>` +
    Object.entries(REG)
      .map(([k, r]) => {
        const sp = S.filter((c) => c.reg == k),
          nh = sp.filter((c) => c.d == "h").length;
        return `<button class="sysrow" data-freg="${k}" style="--c:${r.c}"><span class="dot"></span><span><strong>${r.n}</strong><small>${r.st} · ${SYS.filter((s) => s.reg == k).length} systems · ${nh} hostile species</small></span><span class="thumbs">${sp.map((c) => `<span>${art(c)}</span>`).join("")}</span></button>`;
      })
      .join("")
  );
}
function panelSys(s) {
  const n = sysFlows[s.id] || 0;
  return (
    `<div class="phead"><span class="status" style="background:color-mix(in srgb,${REG[s.reg].c} 28%,transparent)">${REG[s.reg].n}</span><button class="xbtn" data-desel aria-label="Close system details">×</button></div><h2 style="margin-top:10px">${s.n}</h2><p class="muted" style="margin-top:4px">${s.t}</p>` +
    (s.sp
      ? sumCard(s.sp)
      : `<p style="margin-top:12px;color:#cfd5e1">${s.note}</p>`) +
    `<dl class="mini"><div><dt>Danger</dt><dd>${dpips(s.dz)}</dd></div><div><dt>Trade flows</dt><dd>${n || "None"}</dd></div></dl><h3 style="margin-top:16px">Hyperlanes</h3><ul class="lanes">${ADJ[s.id].map(({ to, l }) => `<li><button data-sel="${to}">${SY[to].n}</button><span>${l.h}h${l.st != "open" ? ` · <b class="lst ${l.st}">${l.st == "closed" ? "Closed" : "Dangerous"}</b>` : ""}</span></li>`).join("")}</ul><div class="actions"><button class="btn ghost" data-rfrom="${s.id}">Route from here</button><button class="btn ghost" data-rto="${s.id}">Route to here</button></div>`
  );
}
function mPanel() {
  $("#mpanel").innerHTML = G.sel ? panelSys(SY[G.sel]) : panelHome();
}
function selectSys(id, zoom) {
  showHov(null);
  G.sel = id;
  if (id) sky(SY[id].reg);
  else sky(G.reg == "all" ? null : G.reg);
  gRender();
  mPanel();
  if (zoom && id) focusSys(id, 2.4);
}

function setRoute() {
  $("#rFrom").value = G.from;
  $("#rTo").value = G.to;
  G.route = G.from && G.to ? findPath(G.from, G.to) : null;
  const o = $("#rOut");
  if (!G.from || !G.to)
    o.textContent = G.from || G.to ? "Pick the other end of the route." : "";
  else if (G.from == G.to) o.textContent = "Pick two different systems.";
  else if (!G.route)
    o.textContent = "No open route. Every way there is closed.";
  else {
    const d = G.route.lanes.filter((l) => l.st == "danger").length;
    o.textContent = `${G.route.lanes.length} jumps, ${G.route.h}h of travel${d ? `, through ${d} dangerous lane${d > 1 ? "s" : ""}` : ""}.`;
  }
  gRender();
  if (G.route) focusIds(G.route.sys, 80, 3);
}

function renderTable() {
  const cols = [
    ["n", "System"],
    ["reg", "Region"],
    ["t", "Type"],
    ["sp", "Species"],
    ["dz", "Danger"],
    ["ln", "Lanes"],
    ["fl", "Trade flows"],
  ];
  const val = (s, k) =>
    k == "reg"
      ? REG[s.reg].n
      : k == "sp"
        ? s.sp
          ? s.sp.n
          : ""
        : k == "ln"
          ? ADJ[s.id].length
          : k == "fl"
            ? sysFlows[s.id] || 0
            : s[k];
  const L = SYS.filter(kept).sort((a, b) => {
    const x = val(a, G.sort),
      y = val(b, G.sort);
    return (
      (typeof x == "number" ? x - y : String(x).localeCompare(String(y))) *
        G.dir || a.n.localeCompare(b.n)
    );
  });
  $("#tablePane").innerHTML =
    `<div class="ecot"><table class="stack"><thead><tr>${cols.map(([k, l]) => `<th><button class="sortb" data-sort="${k}" aria-label="Sort by ${l}">${l}${G.sort == k ? (G.dir > 0 ? " ↑" : " ↓") : ""}</button></th>`).join("")}</tr></thead><tbody>${L.map((s) => `<tr><td><button class="linkb" data-show="${s.id}">${s.n}</button></td><td>${REG[s.reg].n}</td><td>${s.t}</td><td>${s.sp ? `<a href="#s-${s.sp.id}" style="display:flex;gap:8px;align-items:center;text-decoration:none"><span class="av">${art(s.sp)}</span>${s.sp.n} ${badge(s.sp)}</a>` : ""}</td><td>${dpips(s.dz)}</td><td>${ADJ[s.id].length}</td><td>${sysFlows[s.id] || 0}</td></tr>`).join("")}</tbody></table></div>`;
}
function showTab() {
  $$("[data-mtab]").forEach((b) =>
    b.setAttribute("aria-selected", b.dataset.mtab == G.tab),
  );
  $("#mapPane").hidden = G.tab != "map";
  $("#tablePane").hidden = G.tab != "table";
  if (G.tab == "table") renderTable();
  else apply();
}
function initMap() {
  gsvg = $("#gsvg");
  gbox = $("#mapbox");
  $("#mReg").innerHTML =
    `<option value="all">All regions</option>` +
    Object.entries(REG)
      .map(([k, r]) => `<option value="${k}">${r.n}</option>`)
      .join("");
  const opts =
    `<option value="">Choose a system</option>` +
    [...SYS]
      .sort((a, b) => a.n.localeCompare(b.n))
      .map((s) => `<option value="${s.id}">${s.n}</option>`)
      .join("");
  $("#rFrom").innerHTML = opts;
  $("#rTo").innerHTML = opts;
  $("#mOv").addEventListener("change", (e) => {
    G.ov = e.target.value;
    gRender();
  });
  $("#mReg").addEventListener("change", (e) => {
    G.reg = e.target.value;
    sky(G.reg == "all" ? null : G.reg);
    gRender();
    if (G.tab == "table") renderTable();
    if (G.reg != "all") focusReg(G.reg);
    else go({ k: 1, x: 0, y: 0 });
  });
  $("#mTemp").addEventListener("change", (e) => {
    G.temp = e.target.value;
    gRender();
    if (G.tab == "table") renderTable();
  });
  $$("[data-ly]").forEach((c) =>
    c.addEventListener("change", () => {
      G.ly[c.dataset.ly] = c.checked;
      gRender();
    }),
  );
  $("#rFrom").addEventListener("change", (e) => {
    G.from = e.target.value;
    setRoute();
  });
  $("#rTo").addEventListener("change", (e) => {
    G.to = e.target.value;
    setRoute();
  });
  $("#rClear").addEventListener("click", () => {
    G.from = G.to = "";
    setRoute();
  });
  $("#zIn").addEventListener("click", () => {
    const k = Math.min(7, V.k * 1.5);
    go({
      k,
      x: 800 - ((800 - V.x) * k) / V.k,
      y: 500 - ((500 - V.y) * k) / V.k,
    });
  });
  $("#zOut").addEventListener("click", () => {
    const k = Math.max(0.6, V.k / 1.5);
    go({
      k,
      x: 800 - ((800 - V.x) * k) / V.k,
      y: 500 - ((500 - V.y) * k) / V.k,
    });
  });
  $("#zHome").addEventListener("click", () => go({ k: 1, x: 0, y: 0 }));
  $("#v-map").addEventListener("click", (e) => {
    const t = e.target.closest(
      "[data-mtab],[data-freg],[data-desel],[data-sel],[data-rfrom],[data-rto],[data-sort],[data-show]",
    );
    if (!t) return;
    const d = t.dataset;
    if (d.mtab) {
      G.tab = d.mtab;
      showTab();
    } else if (d.freg) {
      focusReg(d.freg);
      sky(d.freg);
    } else if ("desel" in d) selectSys(null);
    else if (d.sel) selectSys(d.sel, true);
    else if (d.rfrom) {
      G.from = d.rfrom;
      setRoute();
    } else if (d.rto) {
      G.to = d.rto;
      setRoute();
    } else if (d.sort) {
      G.dir = G.sort == d.sort ? -G.dir : 1;
      G.sort = d.sort;
      renderTable();
    } else if (d.show) {
      G.tab = "map";
      showTab();
      selectSys(d.show, true);
    }
  });
  const P = new Map();
  let drag = null,
    pinch = null;
  gsvg.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (P.size == 1)
      drag = {
        x0: e.clientX,
        y0: e.clientY,
        moved: false,
        t: e.target.closest("[data-sys]"),
      };
    else if (P.size == 2) {
      const [a, b] = [...P.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: V.k };
      if (drag) drag.moved = true;
      for (const id of P.keys())
        try {
          gsvg.setPointerCapture(id);
        } catch {}
    }
  });
  gsvg.addEventListener("pointermove", (e) => {
    const q = P.get(e.pointerId);
    if (!q) {
      posHov(e);
      return;
    }
    const dx = e.clientX - q.x,
      dy = e.clientY - q.y;
    q.x = e.clientX;
    q.y = e.clientY;
    if (P.size == 1 && drag) {
      if (
        !drag.moved &&
        Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 4
      ) {
        drag.moved = true;
        gbox.classList.add("drag");
        showHov(null);
        try {
          gsvg.setPointerCapture(e.pointerId);
        } catch {}
      }
      if (drag.moved) {
        cancelAnimationFrame(tw);
        const s = cs();
        V.x += dx / s;
        V.y += dy / s;
        clampV();
        apply();
      }
    } else if (P.size == 2 && pinch) {
      const [a, b] = [...P.values()];
      cancelAnimationFrame(tw);
      zoomAt(
        toVB((a.x + b.x) / 2, (a.y + b.y) / 2),
        (pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d,
      );
    }
  });
  const up = (e) => {
    if (!P.has(e.pointerId)) return;
    P.delete(e.pointerId);
    if (P.size < 2) pinch = null;
    if (!P.size) {
      gbox.classList.remove("drag");
      if (drag && !drag.moved && e.type == "pointerup" && drag.t)
        selectSys(drag.t.dataset.sys);
      drag = null;
    }
  };
  gsvg.addEventListener("pointerup", up);
  gsvg.addEventListener("pointercancel", up);
  gsvg.addEventListener("pointerover", (e) => {
    if (P.size) return;
    showHov(e.target.closest("[data-sys],[data-l]"), e);
  });
  gsvg.addEventListener("pointerleave", () => {
    showHov(null);
    sky(G.sel ? SY[G.sel].reg : G.reg == "all" ? null : G.reg);
  });
  gsvg.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      cancelAnimationFrame(tw);
      zoomAt(toVB(e.clientX, e.clientY), V.k * Math.exp(-e.deltaY * 0.0016));
    },
    { passive: false },
  );
  gsvg.addEventListener("dblclick", (e) => {
    e.preventDefault();
    const t = e.target.closest("[data-sys]");
    if (t) {
      focusSys(t.dataset.sys, V.k * 1.8);
      return;
    }
    const [vx, vy] = toVB(e.clientX, e.clientY),
      wx = (vx - V.x) / V.k,
      wy = (vy - V.y) / V.k;
    let best = null,
      bd = 1e9;
    for (const k in REG) {
      const P2 = SYS.filter((s) => s.reg == k),
        cx = P2.reduce((a, s) => a + s.x, 0) / P2.length,
        cy = P2.reduce((a, s) => a + s.y, 0) / P2.length,
        d = Math.hypot(cx - wx, cy - wy);
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    focusReg(best);
    sky(best);
  });
  gsvg.addEventListener("keydown", (e) => {
    const t = e.target.closest("[data-sys]");
    if (t && (e.key == "Enter" || e.key == " ")) {
      e.preventDefault();
      selectSys(t.dataset.sys, true);
    }
  });
  const gRO = new ResizeObserver(() => apply());
  gRO.observe(gsvg);
  gRender();
  mPanel();
  const wars = REL.filter((r) => r[2] == "war").length,
    tr = REL.filter((r) => r[2] == "trade").length,
    al = REL.filter((r) => r[2] == "ally").length,
    nh = S.filter((c) => c.d == "h").length;
  $("#figs").innerHTML = [
    [S.length, "species catalogued"],
    [nh, "hostile species"],
    [S.length - nh, "docile species"],
    [wars, "active wars"],
    [tr, "trade pacts"],
    [al, "alliances"],
  ]
    .map(
      ([n, l]) => `<div><div class="fig-n">${n}</div><span>${l}</span></div>`,
    )
    .join("");
  const row = (c) =>
    `<a class="watch" href="#s-${c.id}"><span class="av">${art(c)}</span><span><strong>${c.n}</strong><small>${PL[c.pl].n} · ${REG[c.reg].n}</small></span>${pips(c)}</a>`;
  $("#watch").innerHTML =
    `<div class="panel"><h2>Threat watch</h2><p class="muted" style="margin:6px 0 10px">Hostile species, most dangerous first. Avoid contact.</p>${S.filter(
      (c) => c.d == "h",
    )
      .sort((a, b) => b.th - a.th)
      .map(row)
      .join(
        "",
      )}</div><div class="panel"><h2>Safe contact</h2><p class="muted" style="margin:6px 0 10px">Docile species open to observation and, in some cases, trade.</p>${S.filter(
      (c) => c.d == "d",
    )
      .sort((a, b) => a.th - b.th)
      .map(row)
      .join("")}</div>`;
}
