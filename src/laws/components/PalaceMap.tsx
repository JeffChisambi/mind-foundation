import { ROOMS } from "../data/rooms";
import { lawsInRoom } from "../data/laws";
import { masteryOf, MASTERY_STYLE, useStore } from "../lib/store";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

interface Props {
  onOpenRoom: (id: number) => void;
  onDrill: () => void;
}

export default function PalaceMap({ onOpenRoom, onDrill }: Props) {
  const store = useStore();
  const installed = store.learned.length;
  const solid = Object.keys(store.stats).filter((k) => masteryOf(store.stats[+k]) === "solid").length;

  return (
    <div className="fade-up">
      <section className="text-center pt-6 pb-10">
        <p className="label tracking-[0.35em]">Memory Palace · Robert Greene</p>
        <h1 className="font-display text-4xl sm:text-6xl font-black gold-text mt-3 leading-tight">
          The Palace of 48 Laws
        </h1>
        <p className="font-serif text-xl sm:text-2xl italic text-[#cfc4aa] max-w-2xl mx-auto mt-4">
          Eight rooms. Six loci each. Every law stored as
          <span className="text-[#f3d98b]"> Law → Image → Action → Emotion → Location</span>.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-gold" onClick={() => onOpenRoom(1)}>
            🚪 Enter the palace
          </button>
          <button className="btn btn-ghost" onClick={onDrill}>
            🧠 Start recall drills
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-6 sm:gap-10 text-sm">
          {[
            ["48", "laws"],
            ["8", "rooms"],
            [String(installed), "installed"],
            [String(solid), "solid in drills"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-2xl text-[#f3d98b]">{v}</div>
              <div className="label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-3 mb-5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e0b34155]" />
        <span className="label">Floor plan · Room I → Room VIII</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e0b34155]" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ROOMS.map((room, i) => {
          const laws = lawsInRoom(room.id);
          return (
            <button
              key={room.id}
              onClick={() => onOpenRoom(room.id)}
              className="group text-left relative overflow-hidden panel p-0 transition-all hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
            >
              <div
                className="arch relative px-6 pt-10 pb-5 text-center"
                style={{ background: `linear-gradient(180deg, ${room.color}33, ${room.color2}55)`, borderBottom: `1px solid ${room.color}44` }}
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 font-display text-xs tracking-[0.3em]" style={{ color: room.color }}>
                  ROOM {ROMAN[i]}
                </div>
                <div className="text-5xl mt-3 torch">{room.emoji}</div>
                <h3 className="font-display font-bold text-lg mt-2 text-[#fbf1d6]">{room.name}</h3>
                <p className="text-xs mt-1 text-[#cfc4aa]">{room.theme}</p>
                <p className="text-[11px] mt-2 font-display tracking-widest" style={{ color: room.color }}>
                  LAWS {room.id * 6 - 5}–{room.id * 6}
                </p>
              </div>
              <ul className="p-4 space-y-1.5">
                {laws.map((l) => {
                  const m = masteryOf(store.stats[l.n]);
                  const inst = store.learned.includes(l.n);
                  return (
                    <li key={l.n} className="flex items-start gap-2 text-[12.5px] leading-snug">
                      <span
                        className="mt-0.5 shrink-0 w-6 h-6 rounded-full grid place-items-center text-[11px] font-bold"
                        style={{
                          background: MASTERY_STYLE[m].bg,
                          color: m === "new" ? room.color : MASTERY_STYLE[m].text,
                          border: inst ? `1px solid ${room.color}` : "1px solid transparent",
                        }}
                      >
                        {l.n}
                      </span>
                      <span className="text-[#d8cfb8] line-clamp-2">
                        <span className="text-[#8c8573]">{l.locus} · </span>
                        {l.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="mt-10 panel p-6">
        <h2 className="font-display text-lg text-[#f3d98b] mb-3">How the palace works</h2>
        <div className="grid sm:grid-cols-5 gap-3 text-sm">
          {[
            ["LAW", "The exact phrase you must retrieve."],
            ["IMAGE", "An absurd, vivid anchor object or scene."],
            ["ACTION", "What you do, or what happens. Memory loves motion."],
            ["EMOTION", "Panic, smugness, awe. Feeling fixes it in place."],
            ["LOCATION", "The permanent locus inside the room."],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-xl bg-black/30 border border-[#e0b34122] p-3">
              <div className="font-display text-[#e0b341] text-xs tracking-widest">
                {i + 1}. {t}
              </div>
              <p className="text-[#cfc4aa] mt-1">{d}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#a39a85] mt-4">
          Rooms are folders; the six loci are fixed forever. Open a room, walk its stops in order, mark each law
          <em> installed</em> once you can replay it, then hit the drills to make retrieval automatic.
        </p>
      </div>
    </div>
  );
}
