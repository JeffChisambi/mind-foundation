import { useMemo, useState } from "react";
import { PHONETIC_KEY, PHONETIC_NOTES } from "../data/phonetic";
import { NumberDecoder } from "../components/NumberDecoder";
import { Button, Card, Pill, SectionTitle } from "../components/ui";
import { useMnemoLevels } from "../lib/levels";
import { beep } from "../lib/utils";
import heroImg from "../assets/hero.jpg";

const STEPS = [
  {
    n: "01",
    title: "Hear the sounds",
    body: "Say the number out loud in consonant sounds only. 56 is “luh · shuh”. 24 is “nuh · ruh”. Vowels are free.",
    demo: "56 → L + Sh",
    emoji: "👂",
  },
  {
    n: "02",
    title: "Build a word",
    body: "Drop any vowels you like between the sounds until a picture appears. L + Sh = leash, lash, lotion, LeShawn…",
    demo: "L + Sh → Leash",
    emoji: "🧩",
  },
  {
    n: "03",
    title: "See it, don’t read it",
    body: "Make it big, weird, colourful and moving. A 30-foot neon leash wrapped around your front door is unforgettable.",
    demo: "Leash 🐕‍🦺 on your door",
    emoji: "🎬",
  },
  {
    n: "04",
    title: "File it once",
    body: "The first time is the only time you have to translate. After that the picture is already waiting for you.",
    demo: "56 = Leash. Forever.",
    emoji: "🗄️",
  },
];

const PAO_EXAMPLES = [
  {
    digits: "7724",
    person: "King Kong",
    personEmoji: "🦍",
    action: "karate kick",
    actionEmoji: "🦵",
    note: "First pair = the character, second pair = the action.",
  },
  {
    digits: "2488",
    person: "Chuck Norris",
    personEmoji: "🥋",
    action: "catching a pass",
    actionEmoji: "🏈",
    note: "Same rule, read left to right.",
  },
];

export function Learn() {
  const { completeLevel, isCompleted } = useMnemoLevels();
  const [round, setRound] = useState(0);
  const digits = useMemo(() => {
    const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [fb, setFb] = useState<"right" | "wrong" | null>(null);

  const curDigit = digits[idx];
  const curKey = PHONETIC_KEY.find((k) => k.digit === curDigit);
  const options = useMemo(() => {
    if (!curKey) return [];
    const others = PHONETIC_KEY.filter((k) => k.digit !== curDigit).map((k) => k.letters);
    for (let i = others.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [others[i], others[j]] = [others[j], others[i]];
    }
    const opts = [curKey.letters, ...others.slice(0, 3)];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [curDigit, curKey]);

  const answer = (opt: string) => {
    if (fb || !curKey) return;
    setPicked(opt);
    const ok = opt === curKey.letters;
    setFb(ok ? "right" : "wrong");
    beep(ok ? "right" : "wrong");
    const nextScore = score + (ok ? 1 : 0);
    if (ok) setScore(nextScore);
    if (idx + 1 >= digits.length && nextScore === digits.length) {
      completeLevel("learn");
    }
  };

  const nextQ = () => {
    setIdx((v) => v + 1);
    setPicked(null);
    setFb(null);
  };

  const restartCheck = () => {
    setRound((r) => r + 1);
    setIdx(0);
    setScore(0);
    setPicked(null);
    setFb(null);
  };

  return (
    <div className="space-y-14 pb-10">
      {/* ------------------------------- HERO ------------------------------- */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-glow">
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-night-950 via-night-950/80 to-violet-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-transparent" />

        <div className="relative px-6 py-14 sm:px-12 sm:py-20">
          <Pill tone="violet" className="mb-5">
            ✦ The Major System
          </Pill>
          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-6xl">
            Numbers are boring.
            <br />
            <span className="text-gradient">Pictures are impossible to forget.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every digit owns a consonant sound. Every pair of sounds becomes a picture. Turn 100 numbers into 100
            images, then stack characters and actions to memorise 70 digits in five minutes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#drill"
              className="rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_40px_-14px_rgba(217,70,239,0.95)] transition hover:from-violet-500 hover:to-fuchsia-500"
            >
              Start drilling →
            </a>
            <a
              href="#codebook"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
            >
              Open the 100 codebook
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {[
              { k: "100", v: "pictures" },
              { k: "10", v: "sounds" },
              { k: "6", v: "digits at a time" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl px-4 py-3">
                <div className="font-display text-2xl font-extrabold text-white">{s.k}</div>
                <div className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------- SOUND CODE ---------------------------- */}
      <section>
        <SectionTitle
          eyebrow="Step one"
          title="The sound code"
          desc="Ten consonant sounds carry all ten digits. Learn this grid once and you can build a picture for any number you will ever meet."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {PHONETIC_KEY.map((k) => (
            <Card key={k.digit} className="group p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/20 font-display text-xl font-extrabold text-white ring-1 ring-white/10">
                  {k.digit}
                </span>
                <span className="font-mono text-xs text-amber-300/90">{k.speak}</span>
              </div>
              <div className="mt-4 font-display text-lg font-bold text-white">{k.letters}</div>
              <div className="mt-1 text-[11px] leading-relaxed text-slate-400">{k.examples}</div>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Vowels <span className="text-slate-300">a e i o u</span> and the letters{" "}
          <span className="text-slate-300">w h y</span> are free — they carry no value, which is exactly why 1–9 all
          begin with a silent <span className="text-slate-300">H</span>.
        </p>
      </section>

      {/* ------------------------------ 3 MOVES ----------------------------- */}
      <section>
        <SectionTitle
          eyebrow="Step two"
          title="Three moves to a picture"
          desc="You will only ever have to do this the first time you meet a number. Do it deliberately now so it is automatic later."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <Card key={s.n} className="flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs font-bold text-violet-300/70">{s.n}</span>
                <span className="text-3xl">{s.emoji}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{s.body}</p>
              <div className="mt-4 rounded-xl border border-white/10 bg-night-900/60 px-3 py-2 font-mono text-xs text-amber-200">
                {s.demo}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* --------------------------- PERSON/ACTION -------------------------- */}
      <section>
        <SectionTitle
          eyebrow="Step three · advanced"
          title="Person · Action · Object"
          desc="A picture word holds two digits. A character plus an action holds four. Add the object and you are holding six digits in one single mental image — the method behind a 167-digit US record."
        />

        <div className="grid gap-3 lg:grid-cols-3">
          {[
            {
              tag: "2 digits",
              head: "The object system",
              body: "One picture word per pair of sounds. 25 is N + L, so 25 is a Nail. Simple, fast, and all you need for phone numbers.",
              emoji: "🔩",
              tone: "cyan" as const,
            },
            {
              tag: "4 digits",
              head: "Person + Action",
              body: "First pair becomes a character, second pair becomes what that character is doing. 7724 is King Kong delivering a karate kick.",
              emoji: "🦍",
              tone: "violet" as const,
            },
            {
              tag: "6 digits",
              head: "Person + Action + Object",
              body: "The third pair gives the character something to do it with. 248875 becomes one absurd, unmissable scene.",
              emoji: "🏈",
              tone: "amber" as const,
            },
          ].map((c) => (
            <Card key={c.tag} className="p-5">
              <Pill tone={c.tone}>{c.tag}</Pill>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-4xl">{c.emoji}</span>
                <h3 className="font-display text-xl font-bold text-white">{c.head}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {PAO_EXAMPLES.map((e) => (
            <Card key={e.digits} className="flex items-center gap-4 p-5">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/20 font-mono text-lg font-bold text-white ring-1 ring-white/10">
                {e.digits}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-white">
                  <span className="text-2xl">{e.personEmoji}</span> {e.person}
                  <span className="text-slate-500">+</span>
                  <span className="text-2xl">{e.actionEmoji}</span> {e.action}
                </div>
                <div className="mt-1 text-xs text-slate-400">{e.note}</div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-4 p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Try the decoder</h3>
              <p className="text-sm text-slate-400">Type any number and watch it turn into a scene.</p>
            </div>
            <Pill tone="amber">live</Pill>
          </div>
          <NumberDecoder initial="7724" />
        </Card>
      </section>

      {/* ------------------------------- NOTES ------------------------------ */}
      <section>
        <SectionTitle eyebrow="Keep in mind" title="Four things worth remembering" />
        <div className="grid gap-3 sm:grid-cols-2">
          {PHONETIC_NOTES.map((n) => (
            <Card key={n.title} className="p-5">
              <h3 className="font-display text-base font-bold text-white">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{n.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ------------------------- LEVEL 1 MASTERY CHECK ------------------------- */}
      <section>
        <SectionTitle
          eyebrow="Level 1 Check"
          title="Pass the Phonetic Sound Check (10/10)"
          desc="Score 100% on all 10 digits to unlock the Codebook and Drill levels."
        />
        <Card className="p-6 sm:p-8">
          {idx >= digits.length ? (
            <div className="text-center space-y-3">
              <div className="text-4xl">{score === digits.length ? "🏆" : "🔁"}</div>
              <div className="font-display text-2xl font-extrabold text-white">
                Score {score} / {digits.length} ({Math.round((score / digits.length) * 100)}%)
              </div>
              <p className="text-sm text-slate-300">
                {score === digits.length || isCompleted("learn")
                  ? "100% achieved! Level 2 (Codebook 1–25) and the Codebook tab are now unlocked."
                  : "100% accuracy is required to unlock Level 2."}
              </p>
              <Button onClick={restartCheck}>Try again</Button>
            </div>
          ) : (
            <div className="max-w-md mx-auto text-center space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Digit {idx + 1} / {digits.length}</span>
                <span>Score {score} / {idx + (fb ? 1 : 0)}</span>
              </div>
              <div className="font-mono text-7xl font-extrabold text-white">{curDigit}</div>
              <div className="grid grid-cols-2 gap-2.5">
                {options.map((opt) => {
                  const isAns = opt === curKey?.letters;
                  const isPick = opt === picked;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => answer(opt)}
                      className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
                        !fb
                          ? "border-white/10 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/15"
                          : isAns
                            ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                            : isPick
                              ? "border-rose-400/60 bg-rose-500/20 text-rose-200"
                              : "border-white/5 bg-white/[0.02] text-slate-500"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {fb && (
                <div className="space-y-3">
                  <div className={`text-sm font-bold ${fb === "right" ? "text-emerald-300" : "text-rose-300"}`}>
                    {fb === "right" ? `✔ ${curDigit} = ${curKey?.letters}` : `✘ ${curDigit} = ${curKey?.letters} (${curKey?.examples})`}
                  </div>
                  <Button onClick={nextQ}>Next →</Button>
                </div>
              )}
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}
