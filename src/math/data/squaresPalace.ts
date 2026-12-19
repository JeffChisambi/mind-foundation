import { pegsFor, type PegItem } from '../lib/major';

export interface SquareWing {
  id: number; // 0..9 (0 = 1-10, 1 = 11-20, ..., 9 = 91-100)
  name: string;
  emoji: string;
  rangeLabel: string;
  theme: string;
  color: string;
  color2: string;
  loci: string[];
}

export interface SquareStop {
  n: number;
  square: number;
  wingId: number;
  posInWing: number; // 0..9
  locus: string;
  basePegs: PegItem[];
  squarePegs: PegItem[];
  scene: string;
}

export const SQUARE_WINGS: SquareWing[] = [
  {
    id: 0,
    name: 'The Porch of Foundations',
    emoji: '🧱',
    rangeLabel: '1² – 10²',
    theme: 'Single-digit roots & first steps',
    color: '#818cf8',
    color2: '#312e81',
    loci: [
      'Front Gate', 'Cobble Path', 'Stone Well', 'Oak Bench', 'Garden Arch',
      'Sundial Plinth', 'Lantern Post', 'Ivy Wall', 'Bronze Bell', 'Threshold Step',
    ],
  },
  {
    id: 1,
    name: 'The Teen Gallery',
    emoji: '🖼️',
    rangeLabel: '11² – 20²',
    theme: 'Hundreds & classic 3-digit squares',
    color: '#38bdf8',
    color2: '#0c4a6e',
    loci: [
      'Foyer Rug', 'Coat Rack', 'Marble Bust', 'Velvet Rope', 'Gilded Frame',
      'Display Case', 'Spiral Banister', 'Skylight Bench', 'Curator Desk', 'Gallery Exit',
    ],
  },
  {
    id: 2,
    name: 'The Twenties Cloister',
    emoji: '🏛️',
    rangeLabel: '21² – 30²',
    theme: '400s to 900s along stone arches',
    color: '#34d399',
    color2: '#064e3b',
    loci: [
      'East Archway', 'herb Bed', 'Rain Cistern', 'Carved Pillar', 'Stone Gargoyle',
      'Mossy Fountain', 'Bell Rope', 'Cloister Bench', 'Sundial Gate', 'West Archway',
    ],
  },
  {
    id: 3,
    name: 'The Thirties Foundry',
    emoji: '⚒️',
    rangeLabel: '31² – 40²',
    theme: 'Crossing into 4-digit squares (961–1,600)',
    color: '#fbbf24',
    color2: '#78350f',
    loci: [
      'Bellows Door', 'Coal Hopper', 'Anvil Block', 'Quench Trough', 'Hammer Rack',
      'Smelting Vat', 'Ingot Cart', 'Sparks Grate', 'Foreman Bench', 'Iron Shutters',
    ],
  },
  {
    id: 4,
    name: 'The Forties Conservatory',
    emoji: '🌿',
    rangeLabel: '41² – 50²',
    theme: '1,681 to 2,500 in glass & mist',
    color: '#2dd4bf',
    color2: '#134e4a',
    loci: [
      'Glass Vestibule', 'Fern Terrace', 'Orchid Shelf', 'Misting Pipe', ' Koi Basin',
      'Cedar Bridge', 'Bamboo Screen', 'Potting Table', 'Cactus Dome', 'Garden Door',
    ],
  },
  {
    id: 5,
    name: 'The Fifties Observatory',
    emoji: '🔭',
    rangeLabel: '51² – 60²',
    theme: '2,601 to 3,600 under the dome',
    color: '#c084fc',
    color2: '#581c87',
    loci: [
      'Brass Hatch', 'Star Chart', 'Orrery Table', 'Lens Cabinet', 'Pendulum Pit',
      'Telescope Pier', 'balcony Rail', 'Comet Alcove', 'Clock Drive', 'Roof Platform',
    ],
  },
  {
    id: 6,
    name: 'The Sixties Bazaar',
    emoji: '🏮',
    rangeLabel: '61² – 70²',
    theme: '3,721 to 4,900 through market stalls',
    color: '#fb7185',
    color2: '#881337',
    loci: [
      'Silk Canopy', 'Spice Counter', 'Carpet Loom', 'Brass Scales', 'Tea Samovar',
      'Lantern Stall', 'Pottery Shelf', 'Drum Corner', 'Sweetmeat Cart', 'Bazaar Gate',
    ],
  },
  {
    id: 7,
    name: 'The Seventies Treasury',
    emoji: '🪙',
    rangeLabel: '71² – 80²',
    theme: '5,041 to 6,400 in gilded vaults',
    color: '#f59e0b',
    color2: '#7c2d12',
    loci: [
      'Vault Wheel', 'Gold Ledger', 'Coin Press', 'Ruby Tray', 'Silver Chest',
      'Crown Case', 'Scale Pedestal', 'velvet Drawer', 'Key Rack', 'Steward Door',
    ],
  },
  {
    id: 8,
    name: 'The Eighties Harbor',
    emoji: '⚓',
    rangeLabel: '81² – 90²',
    theme: '6,561 to 8,100 along the pier',
    color: '#60a5fa',
    color2: '#1e3a8a',
    loci: [
      'Harbor Bollard', 'Rope Coil', 'Cargo Crane', 'Fisherman Crate', 'Lighthouse Step',
      'Compass Buoy', 'Anchor Chain', 'Timber Pier', 'Sail Loft', 'Breakwater End',
    ],
  },
  {
    id: 9,
    name: 'The Nineties Summit',
    emoji: '🏔️',
    rangeLabel: '91² – 100²',
    theme: '8,281 to 10,000 at the peak',
    color: '#a78bfa',
    color2: '#4c1d95',
    loci: [
      'Base Camp', 'Snow Bridge', 'Ice Cairn', 'Rope Traverse', 'Windy Ridge',
      'Flagpole', 'Granite Ledge', 'Eagle Nest', 'Summit Bell', 'Peak Beacon',
    ],
  },
];

function joinPegs(pegs: PegItem[]): string {
  return pegs.map((p) => `${p.emoji} ${p.word}`).join(' + ');
}

export const SQUARE_STOPS: SquareStop[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  const square = n * n;
  const wingId = Math.floor(idx / 10);
  const posInWing = idx % 10;
  const wing = SQUARE_WINGS[wingId];
  const locus = wing.loci[posInWing];
  const basePegs = pegsFor(String(n));
  const squarePegs = pegsFor(String(square));
  const prevLocus = posInWing === 0 ? null : wing.loci[posInWing - 1];

  const walkIntro = prevLocus
    ? `Walking from the ${prevLocus} to the ${locus}`
    : `Stepping into ${wing.name} at the ${locus}`;

  const scene = `${walkIntro}, you picture ${joinPegs(basePegs)} (${n}) colliding with ${joinPegs(squarePegs)} (${square.toLocaleString()}).`;

  return {
    n,
    square,
    wingId,
    posInWing,
    locus,
    basePegs,
    squarePegs,
    scene,
  };
});

export const stopsInWing = (wingId: number) => SQUARE_STOPS.slice(wingId * 10, wingId * 10 + 10);
export const stopByN = (n: number) => SQUARE_STOPS[n - 1];
