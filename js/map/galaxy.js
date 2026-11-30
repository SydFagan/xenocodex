const HWP = {
  caelis: [720, 560],
  vhorr: [240, 300],
  halvik: [1400, 330],
  drownlight: [200, 700],
  lastlight: [1000, 620],
  hollowmere: [1440, 760],
};
const XS = {
  lumen: [
    "Lumen Gate",
    "halcyon",
    800,
    470,
    "Trade hub and jump gate",
    "The crossroads of known space, where the Halcyon lanes meet.",
    1,
    1,
  ],
  seraphel: [
    "Seraphel",
    "halcyon",
    700,
    400,
    "Fog-jungle world",
    "Warm, misty jungles. Young Mosshorns are sometimes seen at the forest edge.",
    1,
    0,
  ],
  oola: [
    "Oola Prime",
    "halcyon",
    905,
    545,
    "Volcanic garden world",
    "Terraced volcanic slopes, quiet and empty of large life.",
    1,
    0,
  ],
  ressh: [
    "Ressh",
    "halcyon",
    880,
    390,
    "Ruined world",
    "Its cities were abandoned long before the current cycle.",
    2,
    0,
  ],
  aurin: [
    "Aurin Station",
    "halcyon",
    640,
    480,
    "Orbital station",
    "Customs post on the busiest lane in the galaxy.",
    1,
    0,
  ],
  mirethal: [
    "Mirethal",
    "halcyon",
    960,
    450,
    "Gas giant",
    "Fuel skimmers and nothing else.",
    1,
    0,
  ],
  cinder: [
    "Cinder Gate",
    "ember",
    560,
    330,
    "Fortified jump gate",
    "Wirebound sensor-growths watch every ship that enters the Reach.",
    3,
    1,
  ],
  ashfall: [
    "Ashfall",
    "ember",
    540,
    170,
    "Ash-choked world",
    "Stripped bare by Wirebound salvage swarms.",
    4,
    0,
  ],
  kharos: [
    "Kharos",
    "ember",
    330,
    220,
    "Desert world",
    "Its dunes are scattered with half-grown Ossuran machinery.",
    4,
    0,
  ],
  pyrr: [
    "Pyrr",
    "ember",
    430,
    150,
    "Volcanic world",
    "Lava fields that feed heat to the forges of Vhorr.",
    3,
    0,
  ],
  brimhold: [
    "Brimhold",
    "ember",
    400,
    320,
    "Abandoned fortress",
    "An old fortress, now overgrown with living cable.",
    4,
    0,
  ],
  scoria: [
    "Scoria",
    "ember",
    290,
    410,
    "Volcanic moon",
    "Wirebound raiders strike passing ships from its shadow.",
    4,
    0,
  ],
  northwatch: [
    "Northwatch",
    "nimbra",
    1050,
    330,
    "Frontier outpost",
    "The gateway into the frozen Verge.",
    2,
    1,
  ],
  kesh: [
    "Kesh",
    "nimbra",
    1010,
    180,
    "Frontline world",
    "Wreckage from old Wirebound raids still drifts in orbit.",
    4,
    0,
  ],
  kethra: [
    "Kethra",
    "nimbra",
    1180,
    150,
    "Glacial world",
    "Uninhabited glaciers and abandoned mining spires.",
    2,
    0,
  ],
  tessaril: [
    "Tessaril",
    "nimbra",
    1290,
    270,
    "Tundra world",
    "Ice-lichen fields that feed the kitchens of Halvik.",
    1,
    0,
  ],
  rime: [
    "Rime",
    "nimbra",
    1380,
    170,
    "Ice world",
    "Uninhabited. Frozen solid to the core.",
    2,
    0,
  ],
  pale: [
    "Pale Reach",
    "nimbra",
    1150,
    280,
    "Tundra world",
    "A long, empty stretch on the road to Halvik.",
    2,
    0,
  ],
  exchange: [
    "Saltwind Exchange",
    "thalassa",
    560,
    640,
    "Trade hub",
    "The busiest market in the ocean nebula.",
    1,
    1,
  ],
  brakka: [
    "Brakka Reef",
    "thalassa",
    470,
    720,
    "Reef archipelago",
    "Warm reefs, rich in fish and coral.",
    1,
    0,
  ],
  vorthal: [
    "Vor'thal",
    "thalassa",
    300,
    820,
    "Abyssal ocean world",
    "Deep trenches full of sunken precursor ruins.",
    4,
    0,
  ],
  saltmere: [
    "Saltmere",
    "thalassa",
    300,
    560,
    "Salt-flat world",
    "Refuelling port on the Convoy Lane.",
    3,
    0,
  ],
  coralis: [
    "Coralis",
    "thalassa",
    430,
    880,
    "Reef moon",
    "Shallow nursery reefs.",
    1,
    0,
  ],
  undertow: [
    "Undertow",
    "thalassa",
    620,
    820,
    "Deep-water world",
    "Quarantined after Crimsonarch brood-cysts were found in its port.",
    4,
    0,
  ],
  q7: [
    "Buoy Q-7",
    "rim",
    880,
    850,
    "Quarantine station",
    "Every ship leaving the Rim is scanned here, twice.",
    3,
    0,
  ],
  umbra9: [
    "Umbra-9",
    "rim",
    1300,
    830,
    "Dead husk-moon",
    "No starlight reaches it at all.",
    5,
    0,
  ],
  nyx: [
    "Nyx Hollow",
    "rim",
    1180,
    720,
    "Ringed ice dwarf",
    "Its rings hide Crimsonarch shrines.",
    4,
    0,
  ],
  ebon: [
    "Ebon Drift",
    "rim",
    1430,
    560,
    "Dark nebula",
    "Navigation by memory alone.",
    4,
    0,
  ],
  faint: [
    "Faint",
    "rim",
    1120,
    900,
    "Dimming star",
    "Expected to go dark within a cycle.",
    4,
    0,
  ],
};
const SYS = [];
for (const [id, [x, y]] of Object.entries(HWP)) {
  const sp = S.find((c) => c.pl == id);
  SYS.push({
    id,
    n: PL[id].n,
    reg: PL[id].reg,
    x,
    y,
    t: PL[id].t,
    note: "Homeworld of the " + sp.n + ".",
    dz: sp.d == "h" ? sp.th : 1,
    hub: 0,
    sp,
  });
}
for (const [id, a] of Object.entries(XS))
  SYS.push({
    id,
    n: a[0],
    reg: a[1],
    x: a[2],
    y: a[3],
    t: a[4],
    note: a[5],
    dz: a[6],
    hub: a[7],
  });
const SY = Object.fromEntries(SYS.map((s) => [s.id, s]));
const LANES = [],
  LN = {},
  ADJ = Object.fromEntries(SYS.map((s) => [s.id, []]));
function addL(a, b, o = {}) {
  const A = SY[a],
    B = SY[b],
    len = Math.hypot(A.x - B.x, A.y - B.y),
    l = {
      id: a + "~" + b,
      a,
      b,
      len,
      h: Math.max(1, Math.round(len / 22)),
      st: "open",
      major: false,
      ...o,
    };
  LANES.push(l);
  LN[l.id] = l;
  ADJ[a].push({ to: b, l });
  ADJ[b].push({ to: a, l });
}
"lumen seraphel,lumen oola,lumen ressh,lumen caelis,lumen aurin,lumen mirethal,seraphel aurin,seraphel ressh,oola mirethal,oola caelis,caelis aurin,cinder brimhold,cinder ashfall,brimhold kharos,kharos pyrr,pyrr ashfall,kharos vhorr,vhorr scoria,brimhold scoria,northwatch pale,pale kesh,pale tessaril,kesh kethra,kethra rime,kethra tessaril,tessaril halvik,rime halvik,exchange brakka,brakka saltmere,saltmere drownlight,drownlight vorthal,vorthal coralis,coralis undertow,exchange undertow,brakka coralis,lastlight nyx,nyx umbra9,nyx hollowmere,hollowmere ebon,umbra9 faint,faint q7,umbra9 hollowmere,lastlight q7"
  .split(",")
  .forEach((p) => {
    const [a, b] = p.split(" ");
    addL(a, b);
  });
addL("brakka", "vorthal", { st: "danger", why: "Ruinstalker hunting grounds" });
[
  [
    "seraphel",
    "cinder",
    "The Ember Spine",
    "danger",
    "Wirebound salvage raids",
  ],
  ["ressh", "northwatch", "The Pale Way", "open"],
  ["caelis", "exchange", "The Saltwind Run", "open"],
  [
    "oola",
    "lastlight",
    "The Dimming Lane",
    "danger",
    "Crimsonarch cult raiders",
  ],
  [
    "ashfall",
    "kesh",
    "The Ash Barrier",
    "closed",
    "Closed by Wirebound minefields. No ship crosses.",
  ],
  [
    "scoria",
    "saltmere",
    "The Convoy Lane",
    "danger",
    "Wirebound raids from Scoria",
  ],
  [
    "undertow",
    "q7",
    "The Quarantine Line",
    "closed",
    "Closed by the Rim quarantine.",
  ],
  ["halvik", "ebon", "The Frost Drift", "open"],
].forEach(([a, b, name, st, why]) =>
  addL(a, b, { name, st, why, major: true }),
);
const lname = (l) => l.name || `${SY[l.a].n} to ${SY[l.b].n}`;
function findPath(a, b) {
  if (!SY[a] || !SY[b] || a == b) return null;
  const D = { [a]: 0 },
    prev = {},
    done = new Set();
  while (true) {
    let u = null;
    for (const k in D) if (!done.has(k) && (u == null || D[k] < D[u])) u = k;
    if (u == null) return null;
    if (u == b) break;
    done.add(u);
    for (const { to, l } of ADJ[u]) {
      if (l.st == "closed") continue;
      const d = D[u] + l.h;
      if (D[to] == null || d < D[to]) {
        D[to] = d;
        prev[to] = { u, l };
      }
    }
  }
  const sys = [b],
    lanes = [];
  let c = b;
  while (c != a) {
    lanes.unshift(prev[c].l);
    c = prev[c].u;
    sys.unshift(c);
  }
  return { sys, lanes, h: D[b] };
}
const FLOWS = REL.filter((r) => r[2] == "trade")
  .map((r) => ({ r, p: findPath(SP[r[0]].pl, SP[r[1]].pl) }))
  .filter((f) => f.p);
const laneFlows = {},
  sysFlows = {};
for (const f of FLOWS) {
  f.p.lanes.forEach((l) =>
    (laneFlows[l.id] = laneFlows[l.id] || []).push(f.r[3]),
  );
  f.p.sys.forEach((s) => (sysFlows[s] = (sysFlows[s] || 0) + 1));
}
const RLBL = {
  halcyon: [880, 348],
  ember: [400, 90],
  nimbra: [1220, 96],
  thalassa: [400, 968],
  rim: [1290, 972],
};
function hull(P) {
  P = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [],
    up = [];
  for (const p of P) {
    while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0)
      lo.pop();
    lo.push(p);
  }
  for (const p of P.reverse()) {
    while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0)
      up.pop();
    up.push(p);
  }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
