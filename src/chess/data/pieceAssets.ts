export type PieceThemeId =
  | "swamp"
  | "wood"
  | "staunton"
  | "modern"
  | "royal"
  | "ocean"
  | "neon"
  | "glyph";

export type BoardThemeId = "swamp" | "wood" | "emerald" | "walnut" | "slate" | "indigo";
export type LabThemeId = "swamp" | "wood";

export interface PieceThemeMeta {
  id: PieceThemeId;
  name: string;
  desc: string;
}

export const PIECE_THEMES: PieceThemeMeta[] = [
  { id: "swamp", name: "Swamp Monsters", desc: "Custom creature pieces from your board design" },
  { id: "wood", name: "Wood Classic", desc: "Clean classic pieces from your board design" },
  { id: "staunton", name: "Staunton Classic", desc: "Ivory & charcoal tournament Staunton" },
  { id: "modern", name: "Modern Bold", desc: "High-contrast solid silhouette set" },
  { id: "royal", name: "Royal Crimson", desc: "Warm cream & burgundy Staunton" },
  { id: "ocean", name: "Ocean Navy", desc: "Ice white & deep navy Staunton" },
  { id: "neon", name: "Neon Cyber", desc: "Electric cyan & ultraviolet glow" },
  { id: "glyph", name: "Classic Glyphs", desc: "Traditional Unicode chess symbols" },
];

export interface BoardThemeMeta {
  id: BoardThemeId;
  name: string;
  light: string;
  dark: string;
  coordLight: string;
  coordDark: string;
  border: string;
  textured?: boolean;
}

export const BOARD_THEMES: Record<BoardThemeId, BoardThemeMeta> = {
  swamp: {
    id: "swamp",
    name: "Swamp Moss",
    light: "#a3e45c",
    dark: "#7cc243",
    coordLight: "#3b6b20",
    coordDark: "#e8ffd9",
    border: "#254a22",
    textured: true,
  },
  wood: {
    id: "wood",
    name: "Mahogany Wood",
    light: "#ecc995",
    dark: "#8d5a2c",
    coordLight: "#8d5a2c",
    coordDark: "#ecc995",
    border: "#3a2411",
    textured: true,
  },
  emerald: {
    id: "emerald",
    name: "Tournament Green",
    light: "#eadfbe",
    dark: "#6f8f57",
    coordLight: "#6f8f57",
    coordDark: "#eadfbe",
    border: "#254a22",
  },
  walnut: {
    id: "walnut",
    name: "Walnut Wood",
    light: "#f0d9b5",
    dark: "#b58863",
    coordLight: "#b58863",
    coordDark: "#f0d9b5",
    border: "#5c3317",
  },
  slate: {
    id: "slate",
    name: "Ocean Slate",
    light: "#eae9d2",
    dark: "#4b7399",
    coordLight: "#4b7399",
    coordDark: "#eae9d2",
    border: "#1e3a5f",
  },
  indigo: {
    id: "indigo",
    name: "Midnight Indigo",
    light: "#cbd5e1",
    dark: "#475569",
    coordLight: "#475569",
    coordDark: "#cbd5e1",
    border: "#334155",
  },
};

const rawAssets = import.meta.glob<string>("../assets/**/*.svg", {
  eager: true,
  import: "default",
});

function buildMap(folder: string): Record<string, string> {
  const keys = ["wk", "wq", "wr", "wb", "wn", "wp", "bk", "bq", "br", "bb", "bn", "bp"];
  const out: Record<string, string> = {};
  for (const k of keys) {
    const url = rawAssets[`../assets/${folder}/${k}.svg`];
    if (url) out[k] = url;
  }
  return out;
}

export const PIECE_SETS: Record<Exclude<PieceThemeId, "glyph" | "swamp">, Record<string, string>> = {
  wood: buildMap("wood"),
  modern: buildMap("pieces"),
  staunton: buildMap("staunton"),
  royal: buildMap("royal"),
  ocean: buildMap("ocean"),
  neon: buildMap("neon"),
};

/** Default piece map (used by previews outside the theme context). */
export const PIECE_SVGS: Record<string, string> = PIECE_SETS.wood;

export function getPieceUrl(theme: PieceThemeId, key: string): string | undefined {
  if (theme === "glyph" || theme === "swamp") return undefined;
  return PIECE_SETS[theme]?.[key] ?? PIECE_SETS.wood[key];
}
