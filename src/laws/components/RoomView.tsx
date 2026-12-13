import { useEffect, useState, type ReactNode } from "react";
import { ROOMS, roomOfLaw, posInRoom } from "../data/rooms";
import { lawByN, lawsInRoom } from "../data/laws";
import { masteryOf, MASTERY_STYLE, setLearned, toggleLearned, useStore } from "../lib/store";

interface Props {
  lawN: number;
  onSelect: (n: number) => void;
  onBack: () => void;
  onDrillRoom: (roomId: number) => void;
}

function Hidable({ hide, children, className = "" }: { hide: boolean; children: ReactNode; className?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(false), [hide]);
  const blurred = hide && !shown;
  return (
    <div
      className={`${className} ${blurred ? "blur-hide" : ""}`}
      onClick={() => blurred && setShown(true)}
      title={blurred ? "Click to reveal" : undefined}
    >
      {children}
    </div>
  );
}

export default function RoomView({ lawN, onSelect, onBack, onDrillRoom }: Props) {
  const store = useStore();
  const law = lawByN(lawN);
  const room = roomOfLaw(lawN);
  const roomLaws = lawsInRoom(room.id);
  const [recall, setRecall] = useState(false);
  const installed = store.learned.includes(lawN);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight" && lawN < 48) onSelect(lawN + 1);
      if (e.key === "ArrowLeft" && lawN > 1) onSelect(lawN - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lawN, onSelect]);

  const flow: { label: string; text: string; locked?: boolean }[] = [
    { label: "Law", text: law.title },
    { label: "Image", text: law.image },
    { label: "Action", text: law.action },
    { label: "Emotion", text: law.emotion },
    { label: "Location", text: `${room.name} — ${law.locus}`, locked: true },
  ];

  const roomInstalled = roomLaws.every((l) => store.learned.includes(l.n));

  return (
    <div className="fade-up">
      <button className="chip mb-4" onClick={onBack}>
        ← Palace floor plan
      </button>

      {/* Room banner */}
      <div
        className="rounded-2xl p-6 sm:p-8 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${room.color}30, ${room.color2}80 70%, #0c0a08)`,
          border: `1px solid ${room.color}55`,
        }}
      >
        <div className="absolute -right-4 -top-6 text-[9rem] opacity-[0.12] select-none">{room.emoji}</div>
        <div className="flex flex-wrap items-center gap-3 justify-between relative">
          <div>
            <p className="label" style={{ color: room.color }}>
              Room {room.id} of 8 · Laws {room.id * 6 - 5}–{room.id * 6}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#fff3cf] mt-1">
              {room.emoji} {room.name}
            </h2>
            <p className="font-serif italic text-lg text-[#e3d8bd] mt-1">{room.theme}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="btn btn-ghost" onClick={() => setLearned(roomLaws.map((l) => l.n), !roomInstalled)}>
              {roomInstalled ? "↺ Unmark room" : "🏛️ Mark room installed"}
            </button>
            <button className="btn btn-gold" onClick={() => onDrillRoom(room.id)}>
              🧠 Drill this room
            </button>
          </div>
        </div>
        <p className="text-sm text-[#d9cfb6] mt-4 max-w-3xl relative">{room.blurb}</p>
      </div>

      {/* Locus path */}
      <div className="mt-6">
        <div className="label mb-2">The six permanent loci · always visited in this order</div>
        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {roomLaws.map((l, i) => {
            const active = l.n === lawN;
            const m = masteryOf(store.stats[l.n]);
            return (
              <li key={l.n}>
                <button
                  onClick={() => onSelect(l.n)}
                  className="w-full text-left rounded-xl p-3 transition-all cursor-pointer h-full"
                  style={{
                    background: active ? `${room.color}33` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${active ? room.color : "rgba(224,179,65,0.15)"}`,
                    boxShadow: active ? `0 0 24px -6px ${room.color}` : "none",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs tracking-widest" style={{ color: room.color }}>
                      STOP {i + 1}
                    </span>
                    <span className="text-xs">
                      {store.learned.includes(l.n) ? "✅" : ""}
                    </span>
                  </div>
                  <div className="text-[13px] font-semibold text-[#fbf1d6] mt-1 leading-tight">{l.locus}</div>
                  <div className="flex items-center gap-2 mt-2 text-[11px]">
                    <span className="rounded-full px-2 py-0.5 font-bold" style={{ background: MASTERY_STYLE[m].bg, color: m === "new" ? "#d8cfb8" : MASTERY_STYLE[m].text }}>
                      Law {l.n}
                    </span>
                    <span>{l.emoji}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Law panel */}
      <article key={law.n} className="panel mt-6 p-5 sm:p-8 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display text-5xl sm:text-6xl font-black" style={{ color: room.color }}>
                {law.n}
              </span>
              <div className="label leading-relaxed">
                {room.name}
                <br />
                Stop {posInRoom(law.n)} of 6 · {law.locus}
              </div>
            </div>
            <Hidable hide={recall} className="mt-3">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#fff3cf] leading-snug">
                {law.emoji} {law.title}
              </h3>
            </Hidable>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="chip" data-on={recall} onClick={() => setRecall((r) => !r)}>
              🙈 Recall mode {recall ? "ON" : "off"}
            </button>
            <button className="chip" data-on={installed} onClick={() => toggleLearned(law.n)}>
              {installed ? "✅ Installed" : "☐ Mark installed"}
            </button>
          </div>
        </div>

        {/* LAW → IMAGE → ACTION → EMOTION → LOCATION */}
        <div className="mt-6 grid lg:grid-cols-5 gap-2">
          {flow.map((f, i) => (
            <div key={f.label} className="relative rounded-xl bg-black/35 border border-[#e0b34122] p-3">
              <div className="font-display text-[11px] tracking-[0.2em]" style={{ color: room.color }}>
                {f.label.toUpperCase()}
              </div>
              <Hidable hide={recall && !f.locked} className="text-[13px] leading-snug text-[#e6dcc2] mt-1">
                {f.text}
              </Hidable>
              {i < flow.length - 1 && (
                <span className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-[#e0b341] text-sm">▶</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <div>
            <div className="label mb-2">🎬 The scene</div>
            <Hidable hide={recall}>
              <p className="font-serif text-[1.2rem] leading-relaxed text-[#ece2c9]">{law.scene}</p>
            </Hidable>
          </div>
          <div className="space-y-5">
            <div>
              <div className="label mb-2">🔗 Memory chain</div>
              <Hidable hide={recall} className="flex flex-wrap items-center gap-1.5">
                {law.chain.map((c, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <span className="rounded-lg px-2.5 py-1 text-[12px] bg-white/5 border border-[#e0b34122] text-[#eadfc4]">{c}</span>
                    {i < law.chain.length - 1 && <span className="text-[#e0b341]">→</span>}
                  </span>
                ))}
              </Hidable>
            </div>
            <div>
              <div className="label mb-2">💡 What it really means</div>
              <Hidable hide={recall}>
                <p className="text-sm text-[#d6ccb3] leading-relaxed">{law.meaning}</p>
              </Hidable>
            </div>
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl p-4" style={{ background: `${room.color}1c`, border: `1px solid ${room.color}55` }}>
            <div className="label" style={{ color: room.color }}>
              🔑 Retrieval cue
            </div>
            <Hidable hide={recall}>
              <p className="font-display font-bold text-[#fff3cf] mt-1 text-sm leading-relaxed">{law.cue}</p>
            </Hidable>
          </div>
          <div className="rounded-xl p-4 bg-black/30 border border-[#e0b34122]">
            <div className="label">⚠️ Don't confuse it</div>
            <Hidable hide={recall}>
              <p className="text-sm text-[#d6ccb3] mt-1 leading-relaxed">{law.vs}</p>
            </Hidable>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-[#e0b34144] p-4 text-sm text-[#bdb299]">
          <b className="text-[#f3d98b]">Lock it in:</b> stand at <i>{law.locus}</i>. Replay the chain, say the law aloud, then
          rebuild the scene with eyes closed. When it's automatic, mark it installed and step to the next stop.
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button className="btn btn-ghost" disabled={law.n === 1} onClick={() => onSelect(law.n - 1)}>
            ← Law {law.n - 1 || ""}
          </button>
          <span className="text-xs text-[#8c8573] hidden sm:block">Tip: use ← → keys</span>
          <button className="btn btn-gold" disabled={law.n === 48} onClick={() => onSelect(law.n + 1)}>
            {law.n % 6 === 0 && law.n < 48 ? `Enter ${ROOMS[room.id].name} →` : `Law ${law.n + 1} →`}
          </button>
        </div>
      </article>

      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        {ROOMS.map((r) => (
          <button key={r.id} className="chip" data-on={r.id === room.id} onClick={() => onSelect(r.id * 6 - 5)}>
            {r.emoji} {r.id}
          </button>
        ))}
      </div>
    </div>
  );
}
