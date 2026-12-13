import { useMemo, useState, type ReactNode } from "react";
import { NUMBERS, BY_NUMBER } from "../data/numbers";
import { BY_PAIR } from "../data/pao";
import { THOUSANDS } from "../data/thousands";
import { THOUSAND_EMOJI } from "../data/thousandsEmoji";
import { useStore, isLearned, type CustomPair } from "../lib/store";
import { normalizeDigits, normalizeWord, speak } from "../lib/utils";
import { Button, Modal, Pill, Ring, SectionTitle, Segmented } from "../components/ui";
import { CharacterGrid } from "../components/CharacterGrid";
import { cn } from "@/utils/cn";
import { pegImageUrl } from "@/data/majorPegs";

function pegCodeForNumber(n: number): string | null {
  if (n >= 10 && n <= 99) return String(n).padStart(2, "0");
  return null;
}

function PegPhoto({ n, word, className, fallback }: { n: number; word: string; className?: string; fallback?: ReactNode }) {
  const code = pegCodeForNumber(n);
  const src = code ? pegImageUrl(code, word) : null;
  if (!src) return <>{fallback ?? null}</>;
  return <PegPhotoImg key={src} src={src} alt={`${code} ${word}`} className={className} fallback={fallback} />;
}

function PegPhotoImg({ src, alt, className, fallback }: { src: string; alt: string; className?: string; fallback?: ReactNode }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <>{fallback ?? null}</>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setMissing(true)} className={className} />;
}

type Range = "all" | "1-25" | "26-50" | "51-75" | "76-100";
type View = "pictures" | "characters";

const RANGES: Array<{ value: Range; label: string }> = [
  { value: "all", label: "All 100" },
  { value: "1-25", label: "1–25" },
  { value: "26-50", label: "26–50" },
  { value: "51-75", label: "51–75" },
  { value: "76-100", label: "76–100" },
];

const VIEWS: Array<{ value: View; label: string }> = [
  { value: "pictures", label: "🖼️ Pictures" },
  { value: "characters", label: "🦸 Characters" },
];

const pairOf = (n: number) => (n === 100 ? "00" : String(n).padStart(2, "0"));

export function Codebook() {
  const { stats, custom, setCustom, resetCustom } = useStore();
  const [range, setRange] = useState<Range>("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("pictures");
  const [open, setOpen] = useState<string | null>(null);
  const [clubQuery, setClubQuery] = useState("");

  const learned = useMemo(
    () => NUMBERS.filter((c) => isLearned(stats.numbers[String(c.n)])).length,
    [stats.numbers],
  );

  const cards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NUMBERS.filter((c) => {
      if (range === "1-25" && c.n > 25) return false;
      if (range === "26-50" && (c.n <= 25 || c.n > 50)) return false;
      if (range === "51-75" && (c.n <= 50 || c.n > 75)) return false;
      if (range === "76-100" && c.n <= 75) return false;
      if (!q) return true;
      return (
        c.word.toLowerCase().includes(q) ||
        String(c.n).includes(q) ||
        c.speak.toLowerCase().includes(q)
      );
    });
  }, [query, range]);

  /** 1000 Club search: match by number digits or by the picture word (letters only). */
  const club = useMemo(() => {
    const q = clubQuery.trim().toLowerCase();
    if (!q) return THOUSANDS;
    const digits = normalizeDigits(q);
    const letters = normalizeWord(q);
    return THOUSANDS.filter(
      ([n, w]) =>
        (digits !== "" && String(n).includes(digits)) ||
        (letters !== "" && w.toLowerCase().replace(/[^a-z]/g, "").includes(letters)),
    );
  }, [clubQuery]);

  const activePair = open ?? "";
  const active = activePair ? BY_NUMBER.get(activePair === "00" ? 100 : Number(activePair)) : undefined;
  const base = activePair ? BY_PAIR.get(activePair) : undefined;
  const over: CustomPair = custom[activePair] ?? {};

  return (
    <div className="space-y-8 pb-10">
      <SectionTitle
        eyebrow="The codebook"
        title="Every picture from 1 to 100"
        desc="Ten sounds, one hundred pictures. Tap any card for the sound breakdown, the spoken version, and the character you can use for that pair."
        right={
          <div className="flex items-center gap-4">
            <Ring value={learned} size={76} stroke={7} label={`${learned}`} sublabel="learned" />
            <div className="text-sm text-slate-400">
              <div className="font-display text-lg font-bold text-white">{100 - learned} to go</div>
              <div>two correct recalls locks a picture in</div>
            </div>
          </div>
        }
      />

      {/* controls */}
      <div className="flex flex-wrap items-center gap-3">
        {view === "pictures" && (
          <>
            <div className="relative min-w-[220px] flex-1">
              <span className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-500">🔍</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 56, leash, tuh + shuh…"
                className="w-full rounded-xl border border-white/10 bg-night-900/60 py-2.5 pr-3 pl-9 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/15"
              />
            </div>
            <Segmented options={RANGES} value={range} onChange={setRange} />
          </>
        )}
        <Segmented options={VIEWS} value={view} onChange={setView} />
      </div>

      {/* grid */}
      {view === "characters" ? (
        <CharacterGrid onPick={(p) => setOpen(p)} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {cards.map((c) => {
            const m = stats.numbers[String(c.n)];
            const done = isLearned(m);
            return (
              <button
                key={c.n}
                onClick={() => setOpen(pairOf(c.n))}
                className={cn(
                  "group glass relative overflow-hidden rounded-2xl p-3 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_20px_50px_-24px_rgba(139,92,246,0.9)]",
                  done && "border-emerald-400/25",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-violet-300">{c.n}</span>
                  {done && <span className="text-[10px] text-emerald-400">✓</span>}
                </div>
                <div className="mt-2 grid h-16 place-items-center rounded-xl bg-gradient-to-br from-white/5 to-transparent overflow-hidden transition-transform duration-300 group-hover:scale-110">
                  <PegPhoto
                    n={c.n}
                    word={c.word}
                    className="h-16 w-full object-cover"
                    fallback={<span className="text-4xl">{c.emoji}</span>}
                  />
                </div>
                <div className="mt-2 font-display text-base font-bold text-white">{c.word}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {c.sounds.map((s, i) => (
                    <span key={i} className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {s}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
          {cards.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-500">No picture matches that search.</div>
          )}
        </div>
      )}

      {/* ------------------------------ detail ------------------------------ */}
      <Modal open={active !== undefined} onClose={() => setOpen(null)}>
        {active && base && (
          <div className="animate-pop">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/20 font-mono text-2xl font-bold text-white ring-1 ring-white/10">
                {active.n}
              </span>
              <PegPhoto
                n={active.n}
                word={active.word}
                className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10"
                fallback={<div className="text-6xl leading-none">{active.emoji}</div>}
              />
              <div>
                <h3 className="font-display text-3xl font-extrabold text-white">{active.word}</h3>
                <div className="mt-1 font-mono text-xs text-amber-300">{active.speak}</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {active.sounds.map((s, i) => (
                <Pill key={i} tone="violet">
                  {s}
                </Pill>
              ))}
              <Button size="sm" variant="subtle" onClick={() => speak(active.speak.replace(/\+/g, ""))}>
                🔊 Hear it
              </Button>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-night-900/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                  Character · Action · Object for pair {activePair}
                </div>
                <button onClick={resetCustom} className="text-[11px] text-slate-500 underline hover:text-slate-300">
                  reset mine
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    { key: "person", label: "Person", emoji: base.personEmoji },
                    { key: "action", label: "Action", emoji: base.actionEmoji },
                    { key: "object", label: "Object", emoji: base.objectEmoji },
                  ] as const
                ).map((f) => (
                  <label key={f.key} className="block">
                    <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                      {f.emoji} {f.label}
                    </span>
                    <input
                      value={over[f.key] ?? base[f.key]}
                      onChange={(e) => setCustom(activePair, { [f.key]: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-white/10 bg-night-800 px-2.5 py-2 text-sm text-white outline-none focus:border-violet-400/60"
                    />
                  </label>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                It is your system — swap in anyone you find easier to picture. Your edits are saved on this device.
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* ----------------------------- 1000 club ---------------------------- */}
      <section>
        <SectionTitle
          eyebrow="Bonus"
          title="The 1000 Club"
          desc="Three consonants, one picture. 127 is T + N + K — a TaNK. Search by number or by word and each picture shows its emoji."
          right={<Pill tone="violet">{club.length} pictures</Pill>}
        />
        <div className="relative mb-4 max-w-md">
          <span className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-500">🔍</span>
          <input
            value={clubQuery}
            onChange={(e) => setClubQuery(e.target.value)}
            placeholder="Search 100–1000 by number or word…"
            className="w-full rounded-xl border border-white/10 bg-night-900/60 py-2.5 pr-3 pl-9 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/15"
          />
        </div>

        {club.length === 0 ? (
          <div className="glass rounded-2xl py-14 text-center text-slate-500">
            Nothing in the 1000 Club matches that search.
          </div>
        ) : (
          <div className="glass max-h-[520px] overflow-y-auto rounded-2xl p-2">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {club.map(([n, w]) => (
                <div
                  key={n}
                  className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-white/5"
                >
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 text-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    {THOUSAND_EMOJI[n] ?? "🔢"}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold tracking-wider text-violet-300/80">{n}</div>
                    <div className="truncate text-sm font-semibold text-slate-100">{w}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
