// Lagoon Post Express — catalogue data: every plane, route and mode the hangar offers.
// Counts here are the counts the cover chips promise: 16 routes, 8 planes, 4 modes.
'use strict';

const LAGOON_TITLE = 'Lagoon Post Express';
const LAGOON_SUBTITLE = '16 Routes, 8 Planes, 4 Modes: Rescue Beacons, Cargo Drops & Reef Rings';

// Eight seaplanes. unlock = lifetime score needed; stats trade speed against
// turn rate, tank size, hull strength and how many crates ride along.
const PLANES = [
  { id: 'pup',    name: 'Pup Trainer',    unlock: 0,     topSpeed: 62,  turn: 1.55, fuel: 100, hull: 100, crates: 3, body: '#ffb703', trim: '#fb8500', wing: '#ffe5b4', note: 'Forgiving first wings' },
  { id: 'mango',  name: 'Mango Skimmer',  unlock: 400,   topSpeed: 74,  turn: 1.45, fuel: 105, hull: 95,  crates: 3, body: '#ff7b54', trim: '#c73e2e', wing: '#ffd9c7', note: 'Coral mail runner' },
  { id: 'turtle', name: 'Turtle Hauler',  unlock: 900,   topSpeed: 66,  turn: 1.15, fuel: 150, hull: 150, crates: 6, body: '#2a9d8f', trim: '#17635a', wing: '#c8ece7', note: 'Slow, stubborn, huge hold' },
  { id: 'heron',  name: 'Heron Glider',   unlock: 1600,  topSpeed: 82,  turn: 1.70, fuel: 90,  hull: 85,  crates: 2, body: '#e8f6f8', trim: '#118ab2', wing: '#ffffff', note: 'Feather-light turns' },
  { id: 'crab',   name: 'Crab Clipper',   unlock: 2600,  topSpeed: 88,  turn: 1.35, fuel: 120, hull: 120, crates: 5, body: '#ef476f', trim: '#9d1c46', wing: '#ffd6e0', note: 'Twin-boom cargo crab' },
  { id: 'reef',   name: 'Reef Dart',      unlock: 4000,  topSpeed: 102, turn: 1.85, fuel: 95,  hull: 80,  crates: 2, body: '#06d6a0', trim: '#04775a', wing: '#d2f7ea', note: 'Thread the rings fast' },
  { id: 'storm',  name: 'Storm Petrel',   unlock: 6000,  topSpeed: 96,  turn: 1.50, fuel: 135, hull: 140, crates: 4, body: '#4361ee', trim: '#1d2f8f', wing: '#ccd6ff', note: 'Built for black weather' },
  { id: 'gold',   name: 'Golden Albatross', unlock: 9000, topSpeed: 115, turn: 1.95, fuel: 160, hull: 160, crates: 6, body: '#ffd60a', trim: '#b8860b', wing: '#fff3b0', note: 'The lagoon legend' },
];

// Sixteen postal routes around the archipelago. seed drives the island layout,
// goals = objectives to clear, par = gold-medal seconds, wind pushes the plane,
// storms = number of wandering storm cells seeded on the route.
const ROUTES = [
  { id: 'r01', name: 'Home Lagoon Loop',    seed: 1101, goals: 5,  par: 95,  wind: 0,  storms: 0, stars: 1, blurb: 'Gentle first delivery round the home reef' },
  { id: 'r02', name: 'Palm Post Run',       seed: 1207, goals: 6,  par: 105, wind: 1,  storms: 0, stars: 1, blurb: 'Postcards to the palm villages' },
  { id: 'r03', name: 'Turtle Bay Circuit',  seed: 1313, goals: 6,  par: 110, wind: 1,  storms: 1, stars: 1, blurb: 'Low passes over the turtle shallows' },
  { id: 'r04', name: 'Coral Gate Slalom',   seed: 1429, goals: 7,  par: 115, wind: 2,  storms: 1, stars: 2, blurb: 'Weave the coral gates in order' },
  { id: 'r05', name: 'Lighthouse Letters',  seed: 1543, goals: 7,  par: 120, wind: 2,  storms: 1, stars: 2, blurb: 'Mail for the keeper, mind the tower' },
  { id: 'r06', name: 'Mango Market Dash',   seed: 1657, goals: 8,  par: 120, wind: 2,  storms: 1, stars: 2, blurb: 'Ripe mangoes, tight schedule' },
  { id: 'r07', name: 'Reef Ring Rally',     seed: 1777, goals: 8,  par: 125, wind: 3,  storms: 2, stars: 2, blurb: 'Ring after ring over bright reef' },
  { id: 'r08', name: 'Castaway Coast',      seed: 1889, goals: 8,  par: 135, wind: 3,  storms: 2, stars: 3, blurb: 'Beacons blink along a lonely coast' },
  { id: 'r09', name: 'Volcano View Tour',   seed: 2003, goals: 9,  par: 140, wind: 3,  storms: 2, stars: 3, blurb: 'Sightseeing with a smoking backdrop' },
  { id: 'r10', name: 'Trade Wind Traverse', seed: 2111, goals: 9,  par: 145, wind: 5,  storms: 2, stars: 3, blurb: 'Ride the trade wind, fight it home' },
  { id: 'r11', name: 'Pearl Diver Route',   seed: 2221, goals: 10, par: 150, wind: 4,  storms: 3, stars: 3, blurb: 'Supplies for the pearl fleet' },
  { id: 'r12', name: 'Storm Season Post',   seed: 2333, goals: 10, par: 155, wind: 5,  storms: 4, stars: 4, blurb: 'The mail flies, whatever the sky says' },
  { id: 'r13', name: 'Night Fisher Run',    seed: 2447, goals: 10, par: 160, wind: 4,  storms: 3, stars: 4, blurb: 'Lantern boats and low beacons' },
  { id: 'r14', name: 'Atoll Grand Circle',  seed: 2551, goals: 11, par: 170, wind: 5, storms: 3, stars: 4, blurb: 'The whole atoll, one tank of fuel' },
  { id: 'r15', name: 'Typhoon Edge',        seed: 2663, goals: 11, par: 175, wind: 7, storms: 5, stars: 5, blurb: 'Skirt the typhoon, keep the wings on' },
  { id: 'r16', name: 'Albatross Proving',   seed: 2777, goals: 12, par: 185, wind: 6, storms: 5, stars: 5, blurb: 'Earn the golden wings or swim home' },
];

// Four ways to fly any route: pure rings, pure cargo, pure rescue, or the
// grand tour that interleaves all three objective kinds.
const MODES = [
  { id: 'rings',  name: 'Reef Rings',     icon: '◎', blurb: 'Thread each glowing ring in order',        kinds: ['ring'] },
  { id: 'cargo',  name: 'Cargo Drops',    icon: '▣', blurb: 'Drop crates onto the painted pads',        kinds: ['pad'] },
  { id: 'rescue', name: 'Rescue Beacons', icon: '✚', blurb: 'Swoop low over each blinking beacon',      kinds: ['beacon'] },
  { id: 'tour',   name: 'Grand Tour',     icon: '★', blurb: 'Rings, crates and rescues in one sortie',  kinds: ['ring', 'pad', 'beacon'] },
];

// Scoring table, shared by the HUD ticker and the results screen.
const SCORE_RULES = {
  ring: 300, padHit: 450, padNear: 150, rescue: 500, landing: 600,
  comboStep: 0.25, comboWindow: 14, fuelBonusPerUnit: 4, hullBonusPerUnit: 3,
};

function planeById(id) { return PLANES.find(p => p.id === id) || PLANES[0]; }
function routeById(id) { return ROUTES.find(r => r.id === id) || ROUTES[0]; }
function modeById(id) { return MODES.find(m => m.id === id) || MODES[0]; }
function catalogueCounts() {
  return { routes: ROUTES.length, planes: PLANES.length, modes: MODES.length,
           combos: ROUTES.length * MODES.length };
}
