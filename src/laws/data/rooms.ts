import type { Room } from "./types";

export const ROOMS: Room[] = [
  {
    id: 1,
    name: "The Throne Room",
    emoji: "👑",
    theme: "Status, hierarchy, reputation",
    blurb:
      "An enormous medieval hall. A massive golden throne at the far end, huge doors behind you. Six permanent stops, always walked in the same direction.",
    color: "#e0b341",
    color2: "#8a5a12",
    path: ["The Throne", "Banquet Table", "Fireplace", "Staircase", "Giant Mirror", "Golden Exit Doors"],
  },
  {
    id: 2,
    name: "The Banquet Hall",
    emoji: "🍷",
    theme: "Allies, enemies, relationships",
    blurb:
      "An enormous royal dining hall with a table that stretches almost endlessly. Entrance → Serving Table → Main Table → Wine Fountain → Balcony → Giant Cake.",
    color: "#d9506a",
    color2: "#6b1327",
    path: ["Entrance", "Serving Table", "Main Table", "Wine Fountain", "Balcony", "Giant Cake"],
  },
  {
    id: 3,
    name: "The Mirror Gallery",
    emoji: "🪞",
    theme: "Manipulation, appearances, information",
    blurb:
      "Long, dark, and lined with enormous mirrors. Every mirror reflects something different. Entrance → Giant Mirror → Mask Stand → Whispering Portrait → Hall of Shadows → Exit Mirror.",
    color: "#6cc4e8",
    color2: "#1e4a6a",
    path: ["Giant Mirror", "Mask Stand", "Whispering Portrait", "Hall of Shadows", "Puppet Theater", "Exit Mirror"],
  },
  {
    id: 4,
    name: "The War Room",
    emoji: "⚔️",
    theme: "Conflict, strategy, opponents",
    blurb:
      "Heavy iron door, stone walls, giant maps, mounted weapons, war drums and torches. War Map → Armor Rack → War Drum → Cannon → Door → War Table.",
    color: "#ef6a3a",
    color2: "#6e1d0c",
    path: ["War Map", "Armor Rack", "War Drum & Fool's Mask", "Iron Cannon", "War Room Door", "War Table"],
  },
  {
    id: 5,
    name: "The Theater",
    emoji: "🎭",
    theme: "Identity, deception, performance",
    blurb:
      "A giant velvet theater with a stage that can become anything. Costume Mirror → Prop Table → Main Stage → Trapeze Platform → Prompter's Booth → Backstage Curtain.",
    color: "#c47bf0",
    color2: "#4b1a74",
    path: ["Costume Mirror", "Prop Table", "Main Stage", "Trapeze Platform", "Prompter's Booth", "Backstage Curtain"],
  },
  {
    id: 6,
    name: "The Labyrinth",
    emoji: "🌀",
    theme: "Control, uncertainty, attention",
    blurb:
      "Towering hedge-and-stone walls that rearrange themselves. Crossroads → Oasis Mirage → Thumbscrew Wall → Paper-Crown Dais → Hourglass Tunnel → Garden Gate.",
    color: "#4fd3a0",
    color2: "#0e4f3a",
    path: ["Crossroads", "Oasis Mirage", "Thumbscrew Wall", "Paper-Crown Dais", "Hourglass Tunnel", "Garden Gate"],
  },
  {
    id: 7,
    name: "The Forge",
    emoji: "🔥",
    theme: "Influence, spectacle, belief",
    blurb:
      "A roaring underground smithy full of anvils, molten metal and sparks. Furnace → Helmet Wall → Quenching Barrel → Coin Press → Master's Anvil → Sheep Pen.",
    color: "#ffa23a",
    color2: "#7a2e05",
    path: ["Great Furnace", "Helmet Wall", "Quenching Barrel", "Coin Press", "Master's Anvil", "Sheep Pen"],
  },
  {
    id: 8,
    name: "The Black Tower",
    emoji: "🗼",
    theme: "Mastery, timing, adaptability",
    blurb:
      "A tall obsidian tower you climb floor by floor. Iron Door → Black Mirror → Scaffold Stairs → Trophy Hall → Observatory Balcony → Summit of Mist.",
    color: "#9a8cff",
    color2: "#2a2370",
    path: ["Iron Door", "Black Mirror", "Scaffold Stairs", "Trophy Hall", "Observatory Balcony", "Summit of Mist"],
  },
];

export const roomOfLaw = (n: number) => ROOMS[Math.floor((n - 1) / 6)];
export const posInRoom = (n: number) => ((n - 1) % 6) + 1;
