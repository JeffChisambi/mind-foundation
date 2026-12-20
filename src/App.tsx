import { useEffect, useState } from "react";
import LandingPage from "./LandingPage";
import CardsTrainer from "./cards/CardsTrainer";
import MnemoApp from "./mnemo/App";
import MathApp from "./math/App";
import ChessApp from "./chess/App";
import LawsApp from "./laws/App";
import Palace100App from "./palace100/App";
import SorobanApp from "./soroban/App";
import { isModuleUnlocked, type ModuleId } from "./lib/moduleProgress";

type Side = "landing" | "cards" | "mnemo" | "math" | "chess" | "laws" | "palace100" | "soroban";

function isSideUnlocked(side: Side): boolean {
  if (side === "landing") return true;
  return isModuleUnlocked(side as ModuleId);
}

const MNEMO_HASHES = new Set(["mnemo", "learn", "codebook", "drill", "lab", "progress"]);
const MATH_HASHES = new Set(["math", "major", "squares", "squarespalace", "cubes", "cubespalace", "linearalgebrapalace", "calculuspalace", "times", "primes", "powers"]);
const SOROBAN_HASHES = new Set(["soroban", "soroban-learn", "soroban-drill"]);

function sideFromHash(): Side {
  if (typeof window === "undefined") return "landing";
  const h = window.location.hash.replace("#", "").toLowerCase();
  let side: Side = "landing";
  if (h === "cards") side = "cards";
  else if (h === "chess") side = "chess";
  else if (h === "laws") side = "laws";
  else if (h === "palace100") side = "palace100";
  else if (SOROBAN_HASHES.has(h)) side = "soroban";
  else if (MNEMO_HASHES.has(h)) side = "mnemo";
  else if (MATH_HASHES.has(h)) side = "math";
  if (!isSideUnlocked(side)) return "landing";
  return side;
}

export default function App() {
  const [side, setSide] = useState<Side>(sideFromHash);

  useEffect(() => {
    const onHash = () => setSide(sideFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (side === "cards") {
      document.title = "Number \u2192 Letter Trainer";
    } else if (side === "mnemo") {
      document.title = "Mnemo 100 \u00b7 Number Memory Trainer";
    } else if (side === "math") {
      document.title = "Major Math Memory \u00b7 Squares, Cubes, Primes & Times Tables";
    } else if (side === "chess") {
      document.title = "Chess Major System Memory Lab";
    } else if (side === "laws") {
      document.title = "The Palace of Power \u00b7 48 Laws of Power";
    } else if (side === "palace100") {
      document.title = "The Peg Palace of 100 \u00b7 Major System Memory Palace";
    } else if (side === "soroban") {
      document.title = "Mental Soroban \u00b7 Lightning Math";
    } else {
      document.title = "Number Memory Studio";
    }
  }, [side]);

  function navigateTo(next: Side) {
    if (!isSideUnlocked(next)) {
      setSide("landing");
      window.location.hash = "home";
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    setSide(next);
    if (next === "landing") {
      window.location.hash = "home";
    } else if (next === "cards") {
      window.location.hash = "cards";
    } else if (next === "mnemo") {
      window.location.hash = "learn";
    } else if (next === "math") {
      window.location.hash = "math";
    } else if (next === "chess") {
      window.location.hash = "chess";
    } else if (next === "laws") {
      window.location.hash = "laws";
    } else if (next === "soroban") {
      window.location.hash = "soroban";
    } else {
      window.location.hash = "palace100";
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (side === "cards") {
    return (
      <CardsTrainer
        onBack={() => navigateTo("landing")}
        onSwitchSide={() => navigateTo("mnemo")}
      />
    );
  }

  if (side === "mnemo") {
    return (
      <MnemoApp
        onBack={() => navigateTo("landing")}
        onSwitchSide={() => navigateTo("cards")}
      />
    );
  }

  if (side === "math") {
    return <MathApp onBack={() => navigateTo("landing")} />;
  }

  if (side === "chess") {
    return <ChessApp onBack={() => navigateTo("landing")} />;
  }

  if (side === "laws") {
    return <LawsApp onBack={() => navigateTo("landing")} />;
  }

  if (side === "palace100") {
    return <Palace100App onBack={() => navigateTo("landing")} />;
  }

  if (side === "soroban") {
    return <SorobanApp onBack={() => navigateTo("landing")} />;
  }

  return (
    <LandingPage
      onSelectCards={() => navigateTo("cards")}
      onSelectMnemo={() => navigateTo("mnemo")}
      onSelectMath={() => navigateTo("math")}
      onSelectChess={() => navigateTo("chess")}
      onSelectLaws={() => navigateTo("laws")}
      onSelectPalace100={() => navigateTo("palace100")}
      onSelectSoroban={() => navigateTo("soroban")}
    />
  );
}
