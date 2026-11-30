const REL = [
  [
    "vhool",
    "lumenne",
    "war",
    "The Last Light Hunts",
    "4010",
    "Crimsonarch cults tear through Veilbloom shoals around dying stars, believing every shoal destroyed brings the Dimming closer.",
  ],
  [
    "vhool",
    "pellan",
    "war",
    "The Halvik Raids",
    "4409",
    "Crimsonarch raiders seize travellers on the lanes around Halvik and have twice struck the waystation itself.",
  ],
  [
    "vhool",
    "ossuran",
    "ally",
    "The Black Accord",
    "3920",
    "The Wirebound build war-engines for the cults; the cults pay in captives, which the Wirebound weave into their forges.",
  ],
  [
    "ossuran",
    "aldren",
    "war",
    "The Grove Burnings",
    "2470",
    "Wirebound salvage fleets come to Caelis to strip the ancient forests for fuel. The Mosshorns have driven back every one.",
  ],
  [
    "ruinstalker",
    "ossuran",
    "war",
    "The Drowned Salvage War",
    "4300",
    "Wirebound crews try to strip the Vael ruins of Drownlight for parts, and Ruinstalkers destroy them in the flooded halls.",
  ],
  [
    "ruinstalker",
    "vhool",
    "raid",
    "Brood Hunts",
    "4100",
    "Crimsonarch cults hunt Ruinstalker young to break as guard-beasts, and lose a great many cultists doing it.",
  ],
  [
    "aldren",
    "pellan",
    "trade",
    "Antler and Broth",
    "3050",
    "Waykeepers gather shed Mosshorn antlers from Caelis and trade them across the galaxy; in return they tend sick Mosshorn calves.",
  ],
  [
    "ossuran",
    "pellan",
    "trade",
    "Neutral Docking",
    "3200",
    "The Wirebound may dock and trade at Halvik like anyone else, as long as they obey the one rule. So far, they have.",
  ],
  [
    "pellan",
    "lumenne",
    "ally",
    "The Lantern Watch",
    "4012",
    "Waykeeper ferries escort Veilbloom shoals through the Frost Drift, away from Crimsonarch hunters.",
  ],
];
const KIND = {
    war: "War",
    raid: "Raids and hostility",
    trade: "Trade",
    ally: "Alliance",
  },
  KSHORT = { war: "W", raid: "R", trade: "T", ally: "A" };
const relOf = (id) => REL.filter((r) => r[0] == id || r[1] == id);
const relPair = (a, b) =>
  REL.find((r) => (r[0] == a && r[1] == b) || (r[0] == b && r[1] == a));
const since = (s) =>
  s == "?" ? "Origin unrecorded" : "Since GC " + Number(s).toLocaleString("en");
