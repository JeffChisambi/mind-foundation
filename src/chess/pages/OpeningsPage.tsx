import { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import LineTrainer from "../components/LineTrainer";
import PalaceView, { type PItem } from "../components/PalaceView";
import { MCQRunner, mkMC, type MCQ } from "../components/Quiz";
import { Btn, Card, Field, H, Tag } from "../components/ui";
import { OPENINGS_A, type Opening } from "../data/openingsA";
import { OPENINGS_B } from "../data/openingsB";
import { GAMBITS } from "../data/gambits";
import { slot, pick, shuffle } from "../data/core";
import { moveStory, moveEffect } from "../lib/util";
import { speakText, stopSpeaking, playAudioFile, openingVoiceSrc, openingCardVoiceSrc } from "../lib/speech";
import { useLevels } from "../lib/levels";

const OPENINGS = [...OPENINGS_A, ...OPENINGS_B];
const mNo = (i: number) => `${Math.floor(i / 2) + 1}${i % 2 === 0 ? "." : "..."}`;

type OverviewCard = {
  id: string;
  label: string;
  text: string;
  color?: string;
};

function buildOverviewCards(op: Opening, gambit: boolean): OverviewCard[] {
  const cards: OverviewCard[] = [
    { id: "purpose", label: "🎯 Purpose", text: op.purpose },
    { id: "opportunities", label: "✨ Opportunities", text: op.opportunities },
    { id: "oppBest", label: "🛡 Opponent's best moves", text: op.oppBest },
    { id: "watch", label: "⚠ Watch out for", text: op.watch, color: "text-rose-300" },
    { id: "middlegame", label: "⚔ Into the middlegame", text: op.middlegame },
    { id: "endgame", label: "🏁 Endgame plan", text: op.endgame },
  ];
  if (gambit) {
    if (op.gives) cards.push({ id: "gives", label: "🎁 Material given", text: op.gives, color: "text-fuchsia-300" });
    if (op.compensation) cards.push({ id: "comp", label: "💰 Compensation", text: op.compensation, color: "text-fuchsia-300" });
    if (op.escape) cards.push({ id: "escape", label: "🏃 Escape / neutralise", text: op.escape, color: "text-fuchsia-300" });
    if (op.dangers) cards.push({ id: "dangers", label: "☠ Dangers", text: op.dangers, color: "text-fuchsia-300" });
    if (op.retreat) cards.push({ id: "retreat", label: "🔙 When to retreat", text: op.retreat, color: "text-fuchsia-300" });
  }
  return cards;
}

function palaceItems(op: Opening, gambit: boolean): PItem[] {
  const g = new Chess();
  const items: PItem[] = op.moves.map((s, i) => {
    const m = g.move(s);
    return { label: `${mNo(i)} ${s}`, text: `${moveStory(m)} 💡 ${op.notes[i] ?? ""} 🔍 ${moveEffect(m)}` };
  });
  op.ifs.forEach(([c, a]) => items.push({ label: `IF ${c}`, text: `THEN ${a}`, door: true }));
  if (gambit) {
    items.push({ label: "⚠ Dangers", text: op.dangers ?? "", door: true });
    items.push({ label: "🏃 How to escape / neutralise", text: op.escape ?? "", door: true });
    items.push({ label: "🔙 When to retreat", text: op.retreat ?? "", door: true });
  }
  return items;
}

function Detail({
  op,
  idx,
  gambit,
  onPass,
}: {
  op: Opening;
  idx: number;
  gambit: boolean;
  onPass: () => void;
}) {
  const [tab, setTab] = useState<"learn" | "palace" | "recall" | "decide">("learn");
  const [cardIdx, setCardIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [rate, setRate] = useState(0.96);

  const autoPlayRef = useRef(false);
  autoPlayRef.current = autoPlay;
  const speakingRef = useRef(false);
  speakingRef.current = speaking;

  const sl = slot(gambit ? "ga" : "op", idx);
  const items = useMemo(() => palaceItems(op, gambit), [op, gambit]);
  const cards = useMemo(() => buildOverviewCards(op, gambit), [op, gambit]);
  const activeCard = cards[Math.min(cardIdx, cards.length - 1)];

  useEffect(() => {
    return () => {
      autoPlayRef.current = false;
      stopSpeaking();
    };
  }, []);

  const stopAudio = () => {
    autoPlayRef.current = false;
    speakingRef.current = false;
    setAutoPlay(false);
    setSpeaking(false);
    stopSpeaking();
  };

  const speakCardAt = (targetIdx: number, continueAfter: boolean) => {
    const c = cards[targetIdx];
    if (!c) {
      setSpeaking(false);
      setAutoPlay(false);
      return;
    }
    setSpeaking(true);
    const prefix = targetIdx === 0 ? `${op.name}. ` : "";
    const cardAudio = openingCardVoiceSrc(gambit ? "ga" : "op", idx, c.id);
    const text = `${prefix}${c.label}. ${c.text}`;

    const advance = () => {
      if (continueAfter && autoPlayRef.current) {
        if (targetIdx + 1 < cards.length) {
          const nextIdx = targetIdx + 1;
          setCardIdx(nextIdx);
          speakCardAt(nextIdx, true);
        } else {
          setAutoPlay(false);
          setSpeaking(false);
        }
      } else {
        setSpeaking(false);
      }
    };
    const fail = () => {
      setAutoPlay(false);
      setSpeaking(false);
    };

    // Prefer a per-card natural voiceover if one exists; else browser TTS.
    speakingRef.current = true;
    playAudioFile(cardAudio)
      .then(advance)
      .catch(() => {
        if (continueAfter && !autoPlayRef.current) {
          fail();
          return;
        }
        if (!continueAfter && !speakingRef.current) {
          return;
        }
        speakText(text, { rate, onEnd: advance, onError: fail });
      });
  };

  const toggleListenOne = () => {
    if (speaking && !autoPlay) {
      stopAudio();
      return;
    }
    setAutoPlay(false);
    autoPlayRef.current = false;
    speakCardAt(cardIdx, false);
  };

  const toggleAutoPlay = () => {
    if (autoPlay) {
      stopAudio();
      return;
    }
    setShowAll(false);
    setAutoPlay(true);
    autoPlayRef.current = true;
    setSpeaking(true);
    speakingRef.current = true;
    // Prefer a pre-generated natural female voiceover for the whole opening.
    // If the audio file isn't available yet, fall back to card-by-card TTS.
    const src = openingVoiceSrc(gambit ? "ga" : "op", idx);
    playAudioFile(src)
      .then(() => {
        if (autoPlayRef.current) {
          autoPlayRef.current = false;
          speakingRef.current = false;
          setAutoPlay(false);
          setSpeaking(false);
        } else {
          speakingRef.current = false;
          setSpeaking(false);
        }
      })
      .catch(() => {
        // No pre-generated audio for this opening: use improved browser TTS.
        if (autoPlayRef.current) speakCardAt(cardIdx, true);
      });
  };

  const goCard = (nextIdx: number) => {
    stopAudio();
    setCardIdx(Math.max(0, Math.min(cards.length - 1, nextIdx)));
  };

  const buildIf = (): MCQ[] => {
    const pool = (gambit ? GAMBITS : OPENINGS).flatMap((o) => o.ifs.map(([, a]) => a));
    return op.ifs.map(([c, a]) =>
      mkMC(
        "ifthen",
        <span>
          In the <b>{op.name}</b>: <b>IF {c}</b> – what do you do?
        </span>,
        a,
        shuffle(pool.filter((x) => x !== a)).slice(0, 3),
        `Palace door: ${c} → ${a}`,
      ),
    );
  };

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl font-extrabold text-amber-300">{op.name}</h3>
            <Tag color="blue">{op.eco}</Tag>
            <Tag color={op.side === "w" ? "slate" : "purple"}>
              You play {op.side === "w" ? "White" : "Black"}
            </Tag>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <select
              aria-label="Voice speed"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 text-xs font-semibold text-slate-200"
            >
              <option value={0.85}>0.85x</option>
              <option value={0.96}>1.0x</option>
              <option value={1.15}>1.15x</option>
            </select>
            <Btn onClick={toggleListenOne} active={speaking && !autoPlay}>
              {speaking && !autoPlay ? "⏹ Stop" : "🔊 Listen"}
            </Btn>
            <Btn kind={autoPlay ? "bad" : "primary"} onClick={toggleAutoPlay}>
              {autoPlay ? "⏸ Pause audio" : "▶ Listen all cards"}
            </Btn>
            <Btn onClick={() => setShowAll((v) => !v)} active={showAll}>
              {showAll ? "Single card" : "Show all"}
            </Btn>
          </div>
        </div>

        <div className="text-slate-300 text-sm mt-1.5 font-mono">
          {op.moves.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : "") + m).join(" ")}
        </div>

        {showAll ? (
          <div className="grid md:grid-cols-2 gap-3 mt-4">
            {cards.map((c) => (
              <Field key={c.id} label={c.label} color={c.color}>
                {c.text}
              </Field>
            ))}
          </div>
        ) : (
          <div className="mt-4">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`text-sm font-bold ${activeCard.color ?? "text-amber-300"}`}>
                  {activeCard.label}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Card {cardIdx + 1} of {cards.length}
                </span>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-slate-100">{activeCard.text}</p>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Btn onClick={() => goCard(cardIdx - 1)} disabled={cardIdx === 0}>
                  ◀ Prev
                </Btn>
                <Btn
                  kind="primary"
                  onClick={() => goCard(cardIdx + 1)}
                  disabled={cardIdx >= cards.length - 1}
                >
                  Next card ▶
                </Btn>
              </div>
              <div className="flex flex-wrap gap-1">
                {cards.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => goCard(i)}
                    title={c.label}
                    className={`h-2.5 rounded-full transition-all ${
                      i === cardIdx
                        ? "w-6 bg-amber-400"
                        : "w-2.5 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>

      <div className="flex flex-wrap gap-2">
        <Btn active={tab === "learn"} onClick={() => setTab("learn")}>
          📖 Move-by-move
        </Btn>
        <Btn active={tab === "palace"} onClick={() => setTab("palace")}>
          🏛 Memory palace
        </Btn>
        <Btn active={tab === "recall"} onClick={() => setTab("recall")}>
          🎯 Play vs Stockfish
        </Btn>
        <Btn active={tab === "decide"} onClick={() => setTab("decide")}>
          🚪 If-then doors
        </Btn>
      </div>
      {tab === "learn" && (
        <LineTrainer
          key={"l" + op.id}
          moves={op.moves}
          notes={op.notes}
          sl={sl}
          kind="opening"
          initialMode="learn"
          initialSide={op.side}
          opponentLabel="Stockfish"
        />
      )}
      {tab === "palace" && <PalaceView sl={sl} items={items} title={op.name} />}
      {tab === "recall" && (
        <LineTrainer
          key={"r" + op.id}
          moves={op.moves}
          notes={op.notes}
          sl={sl}
          kind="opening"
          initialMode="recall"
          initialSide={op.side}
          opponentLabel="Stockfish"
          onPerfect={onPass}
        />
      )}
      {tab === "decide" && (
        <div className="space-y-3">
          <Card>
            <div className="font-bold text-amber-300 mb-1">Decision wing (≥4 doors)</div>
            <ul className="text-sm space-y-1">
              {op.ifs.map(([c, a], i) => (
                <li key={i}>
                  🚪 <b>IF</b> {c} → <b>THEN</b> {a}
                </li>
              ))}
            </ul>
          </Card>
          <MCQRunner build={buildIf} count={op.ifs.length} title={op.name + " – decisions"} onPerfect={onPass} />
        </div>
      )}
    </div>
  );
}

export default function OpeningsPage({ kind }: { kind: "openings" | "gambits" }) {
  const { completeLevel } = useLevels();
  const list = kind === "openings" ? OPENINGS : GAMBITS;
  const gambit = kind === "gambits";
  const pass = () => completeLevel(gambit ? "gambits" : "openings");
  const [view, setView] = useState<"library" | "drills">("library");
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const [side, setSide] = useState<"all" | "w" | "b">("all");
  const filtered = list
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.name.toLowerCase().includes(q.toLowerCase()) && (side === "all" || o.side === side));

  const sanOf = (o: Opening) => o.moves;
  const buildDrill = (): MCQ[] => {
    const out: MCQ[] = [];
    for (let n = 0; n < 40; n++) {
      const o = pick(list);
      const t = Math.floor(Math.random() * 4);
      if (t === 0) {
        const k = 2 + Math.floor(Math.random() * (o.moves.length - 2));
        const g = new Chess();
        sanOf(o)
          .slice(0, k)
          .forEach((m) => g.move(m));
        const correct = o.moves[k];
        const legal = g.moves().filter((m) => m !== correct);
        out.push(
          mkMC(
            "openNext",
            <span>
              {o.name}: after{" "}
              <span className="font-mono">
                {o.moves
                  .slice(0, k)
                  .map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : "") + m)
                  .join(" ")}
              </span>{" "}
              what is the next move?
            </span>,
            correct,
            shuffle(legal).slice(0, 3),
            o.notes[k],
            g.fen(),
          ),
        );
      } else if (t === 1) {
        const k = 3 + Math.floor(Math.random() * 3);
        out.push(
          mkMC(
            "openName",
            <span>
              Which opening starts{" "}
              <span className="font-mono">
                {o.moves
                  .slice(0, k)
                  .map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : "") + m)
                  .join(" ")}{" "}
                …
              </span>{" "}
              and goes on to {o.moves.slice(k, k + 3).join(", ")}?
            </span>,
            o.name,
            shuffle(list.filter((x) => x.name !== o.name))
              .slice(0, 3)
              .map((x) => x.name),
            o.purpose,
          ),
        );
      } else if (t === 2) {
        out.push(
          mkMC(
            "openPurpose",
            <span>
              What is the <b>purpose</b> of the {o.name}?
            </span>,
            o.purpose,
            shuffle(list.filter((x) => x.purpose !== o.purpose))
              .slice(0, 3)
              .map((x) => x.purpose),
          ),
        );
      } else {
        const [c, a] = pick(o.ifs);
        out.push(
          mkMC(
            "ifthen",
            <span>
              {o.name} – <b>IF {c}</b>, what do you do?
            </span>,
            a,
            shuffle(list.flatMap((x) => x.ifs.map((i) => i[1])).filter((x) => x !== a)).slice(0, 3),
          ),
        );
      }
    }
    return out;
  };
  const buildEnd = (): MCQ[] =>
    shuffle(list)
      .slice(0, 20)
      .map((o) =>
        mkMC(
          "openEnd",
          <span>
            How does the <b>{o.name}</b> head toward the endgame?
          </span>,
          o.endgame,
          shuffle(list.filter((x) => x.endgame !== o.endgame))
            .slice(0, 3)
            .map((x) => x.endgame),
          o.middlegame,
        ),
      );
  const buildGambit = (): MCQ[] =>
    shuffle(GAMBITS)
      .slice(0, 20)
      .map((o, i) =>
        i % 3 === 0
          ? mkMC(
              "gambitRetreat",
              <span>
                <b>{o.name}</b>: when do you retreat / call it off?
              </span>,
              o.retreat!,
              shuffle(GAMBITS.filter((x) => x.retreat !== o.retreat))
                .slice(0, 3)
                .map((x) => x.retreat!),
            )
          : i % 3 === 1
            ? mkMC(
                "gambitGive",
                <span>
                  <b>{o.name}</b>: what do you sacrifice, and what do you get?
                </span>,
                `${o.gives} ${o.compensation}`,
                shuffle(GAMBITS.filter((x) => x.name !== o.name))
                  .slice(0, 3)
                  .map((x) => `${x.gives} ${x.compensation}`),
              )
            : mkMC(
                "gambitDanger",
                <span>
                  <b>{o.name}</b>: biggest danger?
                </span>,
                o.dangers!,
                shuffle(GAMBITS.filter((x) => x.dangers !== o.dangers))
                  .slice(0, 3)
                  .map((x) => x.dangers!),
              ),
      );
  const [drill, setDrill] = useState<"mix" | "end" | "gam">("mix");

  return (
    <div>
      <H
        sub={
          gambit
            ? "15 gambits: what you give, what you get, how to escape them, the dangers, and exactly when to retreat – each with its own palace."
            : `${list.length} openings: purpose, every move explained, opponent's best replies, if-then palaces, and how each one steers the middlegame and endgame.`
        }
      >
        {gambit ? "Gambit Academy" : "Opening Memory Program"}
      </H>
      <div className="flex gap-2 mb-4">
        <Btn active={view === "library"} onClick={() => setView("library")}>
          📚 Library & palaces
        </Btn>
        <Btn active={view === "drills"} onClick={() => setView("drills")}>
          🧪 Drills
        </Btn>
      </div>
      {view === "library" ? (
        <div className="grid lg:grid-cols-[260px_1fr] gap-4">
          <div>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search…"
              className="w-full mb-2 rounded-xl bg-slate-900 border border-slate-600 px-3 py-2 text-sm"
            />
            <div className="flex gap-1 mb-2">
              <Btn active={side === "all"} onClick={() => setSide("all")}>
                All
              </Btn>
              <Btn active={side === "w"} onClick={() => setSide("w")}>
                White
              </Btn>
              <Btn active={side === "b"} onClick={() => setSide("b")}>
                Black
              </Btn>
            </div>
            <div className="max-h-[70vh] overflow-y-auto space-y-1 pr-1">
              {filtered.map(({ o, i }) => (
                <button
                  key={o.id}
                  onClick={() => setSel(i)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                    sel === i ? "bg-amber-400 text-slate-900 font-bold" : "bg-slate-800 hover:bg-slate-700"
                  }`}
                >
                  {i + 1}. {o.name}{" "}
                  <span className="opacity-60 text-xs">
                    {o.eco} · {o.side === "w" ? "W" : "B"}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <Detail key={kind + sel} op={list[sel]} idx={sel} gambit={gambit} onPass={pass} />
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex gap-2">
            <Btn active={drill === "mix"} onClick={() => setDrill("mix")}>
              Mixed drill
            </Btn>
            <Btn active={drill === "end"} onClick={() => setDrill("end")}>
              Endgame plans
            </Btn>
            {gambit && (
              <Btn active={drill === "gam"} onClick={() => setDrill("gam")}>
                Gambit dangers & retreats
              </Btn>
            )}
          </div>
          {drill === "mix" && <MCQRunner key="m" build={buildDrill} count={12} title="Mixed opening drill" onPerfect={pass} />}
          {drill === "end" && <MCQRunner key="e" build={buildEnd} count={10} title="Opening → endgame plan" onPerfect={pass} />}
          {drill === "gam" && <MCQRunner key="g" build={buildGambit} count={10} title="Gambit judgement" onPerfect={pass} />}
        </div>
      )}
    </div>
  );
}
