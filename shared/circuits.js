/** Season 1 circuits. Coordinates are real places in Goa. Playable routes follow the named road's shape. */

export const SEASON_ID = "season-1";
export const SEASON_DAYS = 90;
export const SEASON_START = "2026-12-01";

export const CIRCUITS = [
  playable("morjim", 1, "Morjim Circuit", "North Goa", 15.6305, 73.733, "GA-03", "Ashwem–Morjim Beach Rd", "Easy", "Golden beach road, palms, light traffic.", {
    sky: ["#f08a3c", "#f7c98a", "#7ec4d4"],
    fog: "#f0c898",
    ground: "#d8c39a",
    sea: true,
    palms: true,
    houses: "beach",
    kerb: "laterite",
    length: 2060000,
    speed: 430,
    signs: ["MORJIM PWD", "TURTLE BEACH RD", "SIOLIM BRIDGE", "CHAPORA 3 KM", "ASHWEM"],
  }),
  playable("mapusa", 2, "Mapusa Circuit", "Bardez", 15.5915, 73.809, "GA-03", "Mapusa Market → Bodgeshwar Temple Rd", "Easy", "Friday market stalls and the Bodgeshwar temple arch.", {
    sky: ["#8eb7d8", "#f0d2a0", "#f6e2c0"],
    fog: "#efc49a",
    ground: "#c9845a",
    palms: false,
    houses: "market",
    kerb: "laterite",
    length: 2080000,
    speed: 445,
    signs: ["MAPUSA MARKET", "BODGESHWAR", "PANAJI 13 KM"],
  }),
  playable("baga", 3, "Baga Circuit", "Calangute–Baga", 15.5553, 73.7517, "GA-03", "Tito's Lane & Baga Strip", "Medium", "Neon dusk, pitstop bars, roadwork barriers.", {
    sky: ["#1a1430", "#6a2a58", "#f0a060"],
    fog: "#3a2448",
    ground: "#2a2430",
    palms: true,
    houses: "strip",
    kerb: "barrier",
    length: 2180000,
    speed: 460,
    signs: ["BAGA LANE", "CALANGUTE CIRCLE", "ANJUNA FLEA MKT", "VAGATOR HILL"],
  }),
  playable("panjim", 4, "Panjim Circuit", "Capital", 15.4989, 73.8278, "GA-01", "DB Marg → Fontainhas → Panjim Church", "Medium", "Fontainhas houses, Mandovi riverfront, Panjim Church.", {
    sky: ["#f08a3c", "#f6c27a", "#8ec4d4"],
    fog: "#f0c49a",
    ground: "#c9845a",
    palms: true,
    houses: "fontainhas",
    kerb: "stone",
    length: 2280000,
    speed: 475,
    signs: ["PANJIM TRAFFIC", "FONTAINHAS", "MANDOVI PROMENADE", "MIRAMAR 2 KM", "CHURCH SQUARE"],
  }),
  playable("valpoi", 5, "Valpoi Circuit", "Sattari", 15.5326, 74.1363, "GA-04", "Valpoi Ghat Road", "Hard", "Western Ghats canopy, climbs, misty falls.", {
    sky: ["#9eb8c8", "#d5e0d4", "#6f8f78"],
    fog: "#c5d2c4",
    ground: "#3f6a3a",
    palms: false,
    houses: "ghat",
    kerb: "stone",
    length: 2420000,
    speed: 490,
    signs: ["VALPOI GHAT", "SANQUELIM 14 KM", "CHORLA 22 KM"],
  }),
  soon(6, "arambol", "Arambol Circuit", "North Goa", 15.6869, 73.7045, "GA-03", "Easy"),
  soon(7, "ashwem", "Ashwem Circuit", "North Goa", 15.647, 73.718, "GA-03", "Easy"),
  soon(8, "mandrem", "Mandrem Circuit", "North Goa", 15.658, 73.713, "GA-03", "Easy"),
  soon(9, "anjuna", "Anjuna Circuit", "North Goa", 15.5736, 73.741, "GA-03", "Medium"),
  soon(10, "vagator", "Vagator Circuit", "North Goa", 15.5977, 73.7445, "GA-03", "Medium"),
  soon(11, "chapora", "Chapora Circuit", "North Goa", 15.605, 73.736, "GA-03", "Medium"),
  soon(12, "calangute", "Calangute Circuit", "North Goa", 15.5439, 73.7553, "GA-03", "Medium"),
  soon(13, "candolim", "Candolim Circuit", "North Goa", 15.518, 73.7626, "GA-03", "Medium"),
  soon(14, "sinquerim", "Sinquerim Circuit", "North Goa", 15.498, 73.768, "GA-03", "Medium"),
  soon(15, "assagao", "Assagao Circuit", "North Goa", 15.593, 73.772, "GA-03", "Medium"),
  soon(16, "siolim", "Siolim Circuit", "North Goa", 15.624, 73.763, "GA-03", "Medium"),
  soon(17, "oldgoa", "Old Goa Circuit", "Ilhas", 15.5009, 73.9116, "GA-01", "Medium"),
  soon(18, "donapaula", "Dona Paula Circuit", "Tiswadi", 15.456, 73.805, "GA-01", "Medium"),
  soon(19, "vasco", "Vasco Circuit", "Mormugao", 15.3982, 73.8113, "GA-06", "Hard"),
  soon(20, "margao", "Margao Circuit", "Salcete", 15.2832, 73.9862, "GA-02", "Hard"),
  soon(21, "colva", "Colva Circuit", "Salcete", 15.279, 73.922, "GA-02", "Medium"),
  soon(22, "benaulim", "Benaulim Circuit", "Salcete", 15.264, 73.928, "GA-02", "Medium"),
  soon(23, "palolem", "Palolem Circuit", "Canacona", 15.01, 74.0232, "GA-10", "Hard"),
  soon(24, "agonda", "Agonda Circuit", "Canacona", 15.045, 73.988, "GA-10", "Hard"),
  soon(25, "chorla", "Chorla Ghat MTB", "Sattari", 15.654, 74.176, "GA-04", "Hard"),
  soon(26, "dudhsagar", "Dudhsagar Circuit", "Dharbandora", 15.3144, 74.3143, "GA-09", "Hard"),
  soon(27, "tambdisurla", "Tambdi Surla Circuit", "Sanguem", 15.439, 74.253, "GA-09", "Hard"),
  soon(28, "netravali", "Netravali Circuit", "Sanguem", 15.088, 74.24, "GA-09", "Hard"),
  soon(29, "mollem", "Mollem Circuit", "Dharbandora", 15.38, 74.23, "GA-09", "Hard"),
  soon(30, "bondla", "Bondla Circuit", "Ponda", 15.44, 74.1, "GA-05", "Hard"),
];

function playable(id, n, name, region, lat, lon, rto, route, difficulty, blurb, look) {
  return { id, n, name, region, lat, lon, rto, route, difficulty, blurb, playable: true, ...look };
}

function soon(n, id, name, region, lat, lon, rto, difficulty) {
  return { id, n, name, region, lat, lon, rto, difficulty, playable: false, comingSoon: true };
}

export function circuitById(id) {
  return CIRCUITS.find((circuit) => circuit.id === id) || CIRCUITS[0];
}

export function playableCircuits() {
  return CIRCUITS.filter((circuit) => circuit.playable);
}

/** Local route shape in metres. x is sideways, z is along the ride, y is elevation. */
export function routePoint(circuit, t) {
  const u = Math.max(0, Math.min(1, t));
  const z = u * (circuit.length / 1000);
  if (circuit.id === "morjim") {
    return { x: Math.sin(u * Math.PI * 2.2) * 18 + Math.sin(u * Math.PI * 5) * 4, y: 1.4 + Math.sin(u * Math.PI * 3.2) * 2.1 + Math.sin(u * Math.PI * 8) * 0.55, z };
  }
  if (circuit.id === "mapusa") {
    return { x: Math.sin(u * Math.PI * 4.4) * 22 + Math.sin(u * Math.PI * 9) * 6, y: 2.2 + Math.sin(u * Math.PI * 5) * 1.8, z };
  }
  if (circuit.id === "baga") {
    let chicane = 0;
    if (u > 0.34 && u < 0.7) {
      const w = Math.sin(((u - 0.34) / 0.36) * Math.PI);
      const phase = ((u - 0.34) / 0.36) * Math.PI * 2;
      chicane = Math.sin(phase) * 11 * w;
    }
    return { x: chicane + Math.sin(u * Math.PI * 1.2) * 6, y: 1.5 + Math.sin(u * Math.PI * 4) * 1.6, z };
  }
  if (circuit.id === "panjim") {
    return { x: Math.sin(u * Math.PI * 1.6) * 28 + Math.sin(u * Math.PI * 3.2) * 8, y: 2.4 + Math.sin(u * Math.PI * 3.4) * 2.3 + Math.sin(u * Math.PI * 7.5) * 0.7, z };
  }
  const climb = Math.sin(u * Math.PI) * 46 + Math.sin(u * Math.PI * 3) * 10;
  return { x: Math.sin(u * Math.PI * 3.4) * 34 + Math.sin(u * Math.PI * 7) * 8, y: 18 + climb, z };
}

export const TEES = [
  { id: "patrao", name: "PATRAO", price: "₹599" },
  { id: "susegad", name: "SUSEGAD", price: "₹599" },
  { id: "pavlo", name: "PAACH MINTAN PAVLO", price: "₹599" },
  { id: "goemkar", name: "GOEMKAR", price: "₹599" },
];

export const HELMETS = [
  { id: "black", name: "Black lid", locked: false },
  { id: "white", name: "White lid", locked: false },
  { id: "invite", name: "Invite gold", locked: true },
];

export const VEHICLES = [
  { id: "scooter", name: "GA 01 Red Scooter", locked: false },
  { id: "cruiser", name: "Cruiser Bike", locked: true },
  { id: "mtb", name: "Downhill MTB", locked: true },
];
