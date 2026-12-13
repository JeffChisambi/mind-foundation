import { useState } from "react";
import Home from "./pages/Home";
import Atlas from "./pages/Atlas";
import SquareDrills from "./pages/SquareDrills";
import PieceStart from "./pages/PieceStart";
import Formulas from "./pages/Formulas";
import OpeningsPage from "./pages/OpeningsPage";
import TacticsPage from "./pages/TacticsPage";
import EndgamesPage from "./pages/EndgamesPage";
import GamesPage from "./pages/GamesPage";
import BrilliantPuzzlesPage from "./pages/BrilliantPuzzlesPage";
import SandboxPage from "./pages/SandboxPage";
import { ChessThemeProvider, useChessTheme } from "./lib/theme";
import { BOARD_THEMES, PIECE_THEMES, getPieceUrl, type BoardThemeId } from "./data/pieceAssets";
import { MonsterPiece } from "./components/SwampPieces";
import { LEVELS, LevelProvider, useLevels, type LevelId } from "./lib/levels";
import { Tag } from "./components/ui";

const EXTRA_NAV: [string, string][] = [
  ["home", "🏠 Home"],
  ["sandbox", "🧪 Sandbox"],
];

const NAV: [string, string][] = [
  ...EXTRA_NAV,
  ...LEVELS.map((l): [string, string] => [l.id, l.navLabel]),
];

function ThemeSettingsModal({ onClose }: { onClose: () => void }) {
  const { labTheme, setLabTheme, pieceTheme, setPieceTheme, boardTheme, setBoardTheme } = useChessTheme();
  const sampleKeys: Array<{ k: string; c: "w" | "b"; t: "k" | "q" | "n" }> = [
    { k: "wk", c: "w", t: "k" },
    { k: "wq", c: "w", t: "q" },
    { k: "wn", c: "w", t: "n" },
    { k: "bk", c: "b", t: "k" },
    { k: "bq", c: "b", t: "q" },
    { k: "bn", c: "b", t: "n" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="chess-panel w-full max-w-2xl rounded-2xl p-5 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3">
          <div>
            <h2 className="text-lg font-extrabold text-[var(--chess-accent)]">⚙ Lab, Board &amp; Piece Theme</h2>
            <p className="text-xs text-[var(--chess-ink-dim)]">
              Switch between Swamp &amp; Wood lab themes or mix any piece and board style.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="chess-btn-primary rounded-lg px-3 py-1.5 text-xs font-bold"
          >
            Done
          </button>
        </div>

        <div className="mt-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
            Lab Theme (Background &amp; Board Preset)
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                { id: "swamp", label: "🌿 Swamp Green", desc: "Lush mossy board & monster pieces" },
                { id: "wood", label: "🪵 Mahogany Wood", desc: "Warm wood-grain board & classic pieces" },
              ] as const
            ).map((lt) => (
              <button
                key={lt.id}
                type="button"
                onClick={() => setLabTheme(lt.id)}
                className={`text-left rounded-xl border p-3 transition ${
                  labTheme === lt.id
                    ? "border-[var(--chess-accent)] bg-white/15"
                    : "border-white/15 bg-black/20 hover:bg-white/10"
                }`}
              >
                <div className="font-bold text-sm text-[var(--chess-ink)]">{lt.label}</div>
                <div className="text-xs text-[var(--chess-ink-dim)] mt-0.5">{lt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
            Piece Theme
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {PIECE_THEMES.map((t) => {
              const active = pieceTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPieceTheme(t.id)}
                  className={`text-left rounded-xl border p-3 transition ${
                    active
                      ? "border-[var(--chess-accent)] bg-white/15"
                      : "border-white/15 bg-black/20 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[var(--chess-ink)]">{t.name}</span>
                    {active && <span className="text-[11px] font-bold text-[var(--chess-accent)]">Active</span>}
                  </div>
                  <div className="text-xs text-[var(--chess-ink-dim)] mt-0.5">{t.desc}</div>
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-black/25 px-2 py-1.5">
                    {sampleKeys.map(({ k, c, t: pt }) => {
                      if (t.id === "swamp") {
                        return (
                          <div key={k} className="h-7 w-7">
                            <MonsterPiece color={c} type={pt} />
                          </div>
                        );
                      }
                      const url = getPieceUrl(t.id, k);
                      return url ? (
                        <img key={k} src={url} alt={k} className="h-7 w-7 object-contain drop-shadow" />
                      ) : (
                        <span key={k} className="text-xl leading-none">
                          {k === "wk" ? "♔" : k === "wq" ? "♕" : k === "wn" ? "♘" : k === "bk" ? "♚" : k === "bq" ? "♛" : "♞"}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
            Board Squares
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((id) => {
              const bt = BOARD_THEMES[id];
              const active = boardTheme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBoardTheme(id)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    active
                      ? "border-[var(--chess-accent)] bg-white/15"
                      : "border-white/15 bg-black/20 hover:bg-white/10"
                  }`}
                >
                  <div className="grid grid-cols-2 h-8 w-full overflow-hidden rounded border border-black/30">
                    <div style={{ backgroundColor: bt.light }} />
                    <div style={{ backgroundColor: bt.dark }} />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-[var(--chess-ink)]">{bt.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChessShell({ onBack }: { onBack: () => void }) {
  const { labTheme, setLabTheme } = useChessTheme();
  const { isUnlocked, isCompleted, justUnlocked, dismissUnlock } = useLevels();
  const [page, setPage] = useState(() => {
    const saved = localStorage.getItem("cmsPage") || "home";
    return isUnlocked(saved) ? saved : "home";
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const go = (p: string) => {
    if (!isUnlocked(p)) return;
    setPage(p);
    localStorage.setItem("cmsPage", p);
    window.scrollTo({ top: 0 });
  };

  const activeLevel = LEVELS.find((l) => l.id === page);
  const currentUnlocked = isUnlocked(page);

  return (
    <div data-chess-theme={labTheme} className="theme-chess min-h-screen">
      <header className="chess-header sticky top-0 z-20 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 py-2">
          <div className="flex items-center justify-between gap-2.5 mb-1.5 flex-wrap">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                title="Back to landing page"
                className="chess-btn inline-flex h-8 shrink-0 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Modes</span>
              </button>
              <span className="text-2xl">♞</span>
              <span className="font-extrabold text-[var(--chess-accent)]">Chess Major System Memory Lab</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLabTheme(labTheme === "swamp" ? "wood" : "swamp")}
                className="chess-btn inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
                title="Toggle Swamp / Wood theme"
              >
                {labTheme === "swamp" ? "🪵 Wood" : "🌿 Swamp"}
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="chess-btn-primary inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-bold"
              >
                ⚙ Theme
              </button>
            </div>
          </div>
          <nav className="flex flex-wrap gap-1">
            {NAV.map(([id, label]) => {
              const unlocked = isUnlocked(id);
              const done = LEVELS.some((l) => l.id === id) && isCompleted(id as LevelId);
              return (
                <button
                  key={id}
                  disabled={!unlocked}
                  onClick={() => go(id)}
                  title={unlocked ? label : "Complete the previous level with 100% accuracy to unlock"}
                  className={`px-2.5 py-1 rounded-lg text-sm font-semibold transition flex items-center gap-1 ${
                    page === id
                      ? "chess-btn-primary font-bold"
                      : unlocked
                        ? "chess-btn"
                        : "bg-black/20 text-white/35 cursor-not-allowed"
                  }`}
                >
                  <span>{label}</span>
                  {!unlocked && <span className="text-xs">🔒</span>}
                  {done && <span className="text-xs">✔</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-3 py-5">
        {justUnlocked && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--chess-accent)] bg-black/35 px-4 py-3">
            <div>
              <div className="font-bold text-[var(--chess-accent)]">
                🎉 Level {justUnlocked.num} Unlocked: {justUnlocked.icon} {justUnlocked.title}!
              </div>
              <div className="text-xs text-[var(--chess-ink-dim)]">
                You passed the previous level with 100% accuracy.
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = justUnlocked.id;
                  dismissUnlock();
                  go(target);
                }}
                className="chess-btn-primary rounded-xl px-3 py-1.5 text-xs font-bold"
              >
                Go to Level {justUnlocked.num} ▶
              </button>
              <button
                type="button"
                onClick={dismissUnlock}
                className="chess-btn rounded-xl px-3 py-1.5 text-xs font-semibold"
              >
                Stay here
              </button>
            </div>
          </div>
        )}

        {activeLevel && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2 text-xs">
            <div>
              <span className="font-mono font-bold text-[var(--chess-accent)]">
                LEVEL {activeLevel.num} OF {LEVELS.length}
              </span>
              <span className="mx-2 opacity-40">·</span>
              <span className="text-[var(--chess-ink-dim)]">Pass requirement: {activeLevel.passRule}</span>
            </div>
            {isCompleted(activeLevel.id) ? (
              <Tag color="green">✔ 100% Mastered</Tag>
            ) : (
              <Tag color="amber">In Progress</Tag>
            )}
          </div>
        )}

        {!currentUnlocked ? (
          <Home go={go} />
        ) : (
          <>
            {page === "home" && <Home go={go} />}
            {page === "sandbox" && <SandboxPage />}
            {page === "atlas" && <Atlas />}
            {page === "squares" && <SquareDrills />}
            {page === "pieces" && <PieceStart />}
            {page === "formulas" && <Formulas />}
            {page === "openings" && <OpeningsPage kind="openings" />}
            {page === "gambits" && <OpeningsPage kind="gambits" />}
            {page === "tactics" && <TacticsPage />}
            {page === "endgames" && <EndgamesPage />}
            {page === "games" && <GamesPage />}
            {page === "brilliant" && <BrilliantPuzzlesPage />}
          </>
        )}
      </main>
      {settingsOpen && <ThemeSettingsModal onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}

export default function ChessApp({ onBack }: { onBack: () => void }) {
  return (
    <ChessThemeProvider>
      <LevelProvider>
        <ChessShell onBack={onBack} />
      </LevelProvider>
    </ChessThemeProvider>
  );
}
