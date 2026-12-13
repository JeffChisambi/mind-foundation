import { useMemo, useState } from "react";
import { NUMBERS } from "../data/numbers";
import { PAIRS } from "../data/pao";
import { accuracy, isLearned, useStore } from "../lib/store";
import { MNEMO_LEVELS, useMnemoLevels } from "../lib/levels";
import { Button, Card, Pill, Ring, SectionTitle } from "../components/ui";

const BLOCKS = [
  { label: "1–25", from: 1, to: 25 },
  { label: "26–50", from: 26, to: 50 },
  { label: "51–75", from: 51, to: 76 },
  { label: "76–100", from: 76, to: 100 },
];

export function Progress() {
  const { stats, reset, custom, resetCustom } = useStore();
  const { isCompleted, isLevelUnlocked, resetLevels } = useMnemoLevels();
  const [confirming, setConfirming] = useState(false);

  const learned = useMemo(() => NUMBERS.filter((c) => isLearned(stats.numbers[String(c.n)])).length, [stats.numbers]);
  const overall = accuracy({ right: stats.correct, wrong: stats.answers - stats.correct });
  const pairsTouched = PAIRS.filter((p) => stats.pairs[p.pair]).length;

  const weak = useMemo(
    () =>
      Object.entries(stats.numbers)
        .map(([n, m]) => ({ n: Number(n), m }))
        .filter((x) => x.m.wrong > 0)
        .sort((a, b) => b.m.wrong - a.m.wrong || b.m.right - a.m.right)
        .slice(0, 10),
    [stats.numbers],
  );

  const strong = useMemo(
    () =>
      Object.entries(stats.numbers)
        .map(([n, m]) => ({ n: Number(n), m }))
        .filter((x) => x.m.right >= 3)
        .sort((a, b) => b.m.right - a.m.right)
        .slice(0, 10),
    [stats.numbers],
  );

  const badges = [
    { got: learned >= 10, label: "First 10 pictures", emoji: "🌱" },
    { got: learned >= 25, label: "25 pictures locked", emoji: "🔑" },
    { got: learned >= 50, label: "Halfway there", emoji: "⚡" },
    { got: learned >= 75, label: "75 pictures", emoji: "🔥" },
    { got: learned === 100, label: "All 100 mastered", emoji: "👑" },
    { got: stats.bestDigits >= 20, label: "20 digits in one go", emoji: "🧠" },
    { got: stats.bestDigits >= 70, label: "70-digit run", emoji: "🏆" },
    { got: stats.bestDigits >= 100, label: "100+ digit run", emoji: "💎" },
  ];

  return (
    <div className="space-y-8 pb-10">
      <SectionTitle
        eyebrow="Progress"
        title="Your memory, measured"
        desc="Everything is stored on this device only. Two correct recalls locks a picture in as learned."
        right={<Ring value={(learned / 100) * 100} size={110} stroke={10} label={`${learned}`} sublabel="of 100" />}
      />

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-white">7-Level Campaign Path</h3>
            <p className="text-xs text-slate-400">Each level unlocks strictly upon 100% accuracy in the previous level.</p>
          </div>
          <Button variant="subtle" onClick={resetLevels}>
            ↺ Reset levels
          </Button>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {MNEMO_LEVELS.map((lvl) => {
            const done = isCompleted(lvl.id);
            const open = isLevelUnlocked(lvl.id);
            return (
              <div
                key={lvl.id}
                className={`rounded-xl border p-3 ${
                  done
                    ? "border-emerald-400/40 bg-emerald-500/10"
                    : open
                      ? "border-violet-400/35 bg-white/5"
                      : "border-white/5 bg-white/[0.02] opacity-55"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span className="text-violet-300">Level {lvl.num}</span>
                  <span>{done ? "✔ 100% Cleared" : open ? "▶ Unlocked" : "🔒 Locked"}</span>
                </div>
                <div className="font-display font-bold text-white text-sm">
                  {lvl.icon} {lvl.title}
                </div>
                <div className="text-xs text-slate-400 mt-1">{lvl.passRule}</div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { k: "Quiz answers", v: stats.answers },
          { k: "Accuracy", v: `${Math.round(overall * 100)}%` },
          { k: "Memory runs", v: stats.runs },
          { k: "Best digit run", v: stats.bestDigits },
        ].map((s) => (
          <Card key={s.k} className="p-5">
            <div className="font-display text-3xl font-extrabold text-white">{s.v}</div>
            <div className="mt-1 text-[11px] font-semibold tracking-widest text-slate-400 uppercase">{s.k}</div>
          </Card>
        ))}
      </div>

      {/* blocks */}
      <Card className="p-6">
        <h3 className="mb-5 font-display text-lg font-bold text-white">Mastery by block</h3>
        <div className="space-y-4">
          {BLOCKS.map((b) => {
            const cards = NUMBERS.filter((c) => c.n >= b.from && c.n <= b.to);
            const got = cards.filter((c) => isLearned(stats.numbers[String(c.n)])).length;
            const pct = (got / cards.length) * 100;
            return (
              <div key={b.label} className="flex items-center gap-4">
                <span className="w-14 font-mono text-xs text-slate-400">{b.label}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-16 text-right font-mono text-xs font-bold text-white">
                  {got}/{cards.length}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* weak / strong */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-white">Needs work</h3>
            <Pill tone="rose">{weak.length} flagged</Pill>
          </div>
          {weak.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing flagged yet — go and drill a while.</p>
          ) : (
            <div className="space-y-2">
              {weak.map((w) => {
                const c = NUMBERS.find((x) => x.n === w.n);
                return (
                  <div key={w.n} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2">
                    <span className="text-2xl">{c?.emoji}</span>
                    <span className="font-mono text-sm font-bold text-violet-300">{w.n}</span>
                    <span className="text-sm text-slate-200">{c?.word}</span>
                    <span className="ml-auto font-mono text-xs text-rose-300">
                      {w.m.right}✓ {w.m.wrong}✗
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-white">Rock solid</h3>
            <Pill tone="emerald">{strong.length} solid</Pill>
          </div>
          {strong.length === 0 ? (
            <p className="text-sm text-slate-500">Get three correct on a picture and it lands here.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {strong.map((s) => {
                const c = NUMBERS.find((x) => x.n === s.n);
                return (
                  <span
                    key={s.n}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1.5 text-xs text-emerald-100"
                  >
                    <span className="text-base">{c?.emoji}</span>
                    <span className="font-mono font-bold">{s.n}</span>
                    {c?.word}
                  </span>
                );
              })}
            </div>
          )}
        </Card>
      </div>

      {/* badges */}
      <Card className="p-6">
        <h3 className="mb-5 font-display text-lg font-bold text-white">Milestones</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.label}
              className={
                "rounded-2xl border p-4 text-center transition " +
                (b.got
                  ? "border-amber-300/30 bg-gradient-to-br from-amber-400/15 to-orange-500/10"
                  : "border-white/8 bg-white/[0.02] opacity-40")
              }
            >
              <div className="text-3xl">{b.emoji}</div>
              <div className="mt-2 text-xs font-semibold text-white">{b.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* danger zone */}
      <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h3 className="font-display text-base font-bold text-white">Start over</h3>
          <p className="text-sm text-slate-400">
            {Object.keys(custom).length} custom character{custom && Object.keys(custom).length === 1 ? "" : "s"} saved ·{" "}
            {pairsTouched} characters drilled
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="subtle" onClick={resetCustom}>
            Reset my characters
          </Button>
          {confirming ? (
            <>
              <Button
                variant="danger"
                onClick={() => {
                  reset();
                  setConfirming(false);
                }}
              >
                Yes, wipe everything
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button variant="danger" onClick={() => setConfirming(true)}>
              Reset all progress
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
