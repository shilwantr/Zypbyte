import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type Phase = "idle" | "waiting" | "go" | "result" | "early";

export function GameReflex() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [ms, setMs] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const goAt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function start() {
    window.clearTimeout(timer.current);
    setPhase("waiting");
    timer.current = window.setTimeout(() => {
      goAt.current = performance.now();
      setPhase("go");
    }, 1200 + Math.random() * 2200);
  }

  function tap() {
    if (phase === "waiting") {
      window.clearTimeout(timer.current);
      setPhase("early");
      return;
    }
    if (phase === "go") {
      const delta = Math.round(performance.now() - goAt.current);
      setMs(delta);
      setBest((b) => (b === null ? delta : Math.min(b, delta)));
      setPhase("result");
      return;
    }
    start();
  }

  const label = {
    idle: "TAP TO BEGIN",
    waiting: "HOLD… WAIT FOR GOLD",
    go: "TAP NOW!",
    result: `${ms} MS — TAP TO GO AGAIN`,
    early: "TOO EARLY — TAP TO RETRY",
  }[phase];

  const stageClass =
    phase === "go"
      ? "bg-amber-400 border-amber-300 text-zinc-950"
      : phase === "waiting"
      ? "bg-red-950/60 border-red-500/80 text-red-200"
      : phase === "early"
      ? "bg-red-900/50 border-red-400 text-red-100"
      : phase === "result"
      ? "bg-emerald-950/50 border-emerald-500 text-emerald-200"
      : "bg-zinc-900 border-zinc-700 hover:border-zinc-500 text-zinc-100";

  return (
    <div className="w-full max-w-[360px] mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Last</div>
          <div className="text-base font-bold text-white">
            {phase === "result" ? `${ms} ms` : "—"}
          </div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Best</div>
          <div className="text-base font-bold text-amber-400">
            {best !== null ? `${best} ms` : "—"}
          </div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">State</div>
          <div className="text-xs sm:text-sm font-bold text-zinc-200 mt-0.5">
            {phase === "result" ? "LOGGED" : phase.toUpperCase()}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`w-full h-60 sm:h-64 rounded-2xl border-2 flex flex-col items-center justify-center p-6 text-center cursor-pointer touch-none select-none transition-colors ${stageClass}`}
        onPointerDown={tap}
        aria-label="Reflex test, tap when the arena turns gold"
      >
        {phase === "result" ? (
          <div>
            <div className="font-display text-5xl font-bold text-white">{ms}</div>
            <div className="font-mono text-xs uppercase tracking-widest mt-2">
              MILLISECONDS · TAP TO RETRY
            </div>
          </div>
        ) : (
          <div className="font-mono text-sm sm:text-base font-bold tracking-wider">{label}</div>
        )}
      </button>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-amber-400 font-mono text-xs text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          NEW ATTEMPT
        </button>
      </div>
    </div>
  );
}
