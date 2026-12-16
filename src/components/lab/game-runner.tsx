import { useCallback, useEffect, useRef, useState } from "react";

type RunnerStatus = "idle" | "playing" | "over";

const W = 640;
const H = 260;
const GROUND = H - 44;
const PX = 62;
const PS = 26;

export function GameRunner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<RunnerStatus>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const statusRef = useRef<RunnerStatus>("idle");
  const game = useRef({
    y: 0,
    vy: 0,
    obs: [] as { x: number; w: number; h: number }[],
    speed: 6,
    dist: 0,
    spawn: 60,
    frame: 0,
  });

  const setStat = useCallback((s: RunnerStatus) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const start = useCallback(() => {
    game.current = { y: 0, vy: 0, obs: [], speed: 6, dist: 0, spawn: 60, frame: 0 };
    setScore(0);
    setStat("playing");
  }, [setStat]);

  const jump = useCallback(() => {
    if (statusRef.current !== "playing") {
      start();
      return;
    }
    const g = game.current;
    if (g.y === 0) g.vy = -13.5;
  }, [start]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let raf = 0;

    const loop = () => {
      const g = game.current;
      if (statusRef.current === "playing") {
        g.frame++;
        g.speed = Math.min(13, 6 + g.frame * 0.0012);
        g.vy += 0.85;
        g.y += g.vy;
        if (g.y > 0) {
          g.y = 0;
          g.vy = 0;
        }
        g.dist += g.speed;
        g.spawn--;
        if (g.spawn <= 0) {
          g.obs.push({ x: W + 30, w: 14 + Math.random() * 14, h: 22 + Math.random() * 26 });
          g.spawn = Math.max(38, 95 - g.speed * 4) + Math.random() * 45;
        }
        for (const o of g.obs) o.x -= g.speed;
        g.obs = g.obs.filter((o) => o.x + o.w > -10);

        const py = GROUND - PS + g.y;
        for (const o of g.obs) {
          const oy = GROUND - o.h;
          if (PX < o.x + o.w && PX + PS > o.x && py < oy + o.h && py + PS > oy) {
            const final = Math.floor(g.dist / 10);
            setScore(final);
            setBest((b) => Math.max(b, final));
            setStat("over");
            break;
          }
        }
        if (g.frame % 6 === 0) setScore(Math.floor(g.dist / 10));
      }

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(250,204,21,.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, GROUND + 0.5);
      ctx.lineTo(W, GROUND + 0.5);
      ctx.stroke();

      ctx.strokeStyle = "rgba(250,204,21,.16)";
      ctx.beginPath();
      const off = game.current.dist % 40;
      for (let x = -off; x < W; x += 40) {
        ctx.moveTo(x, GROUND + 12);
        ctx.lineTo(x + 18, GROUND + 12);
      }
      ctx.stroke();

      const py = GROUND - PS + g.y;
      ctx.fillStyle = "#FACC15";
      ctx.shadowColor = "#FACC15";
      ctx.shadowBlur = 14;
      ctx.fillRect(PX, py, PS, PS);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#09090B";
      ctx.fillRect(PX + 15, py + 6, 5, 5);

      ctx.lineWidth = 1.8;
      for (const o of g.obs) {
        const oy = GROUND - o.h;
        ctx.fillStyle = "rgba(250,204,21,.16)";
        ctx.fillRect(o.x, oy, o.w, o.h);
        ctx.strokeStyle = "#FDE047";
        ctx.strokeRect(o.x, oy, o.w, o.h);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [setStat]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.code !== "Space" && e.key !== "ArrowUp") return;
      e.preventDefault();
      jump();
    }
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [jump]);

  return (
    <div className="w-full max-w-[640px] mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Score</div>
          <div className="text-base font-bold text-white">{score}</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Best</div>
          <div className="text-base font-bold text-amber-400">{best}</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Status</div>
          <div className="text-xs sm:text-sm font-bold text-zinc-200 mt-0.5">
            {status === "playing" ? "RUNNING" : status === "over" ? "OVER" : "READY"}
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-[640/260] min-h-[170px] rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 touch-none select-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-pointer"
          onPointerDown={jump}
          aria-label="Lab runner game, tap or press space to jump"
        />
        {status !== "playing" && (
          <button
            type="button"
            onClick={jump}
            className="absolute inset-0 w-full h-full bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center cursor-pointer"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400 mb-1">
              {status === "idle" ? "READY TO RUN" : "RUN TERMINATED"}
            </span>
            <span className="font-display text-xl sm:text-2xl font-bold text-white">
              {status === "idle" ? "Tap or Press Space to Start" : `Score ${score} — Tap to Retry`}
            </span>
          </button>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onPointerDown={jump}
          className="w-full sm:w-auto px-8 py-3 rounded-full bg-amber-400 text-ink font-mono text-xs font-bold hover:bg-amber-300 active:scale-95 transition-transform"
        >
          {status === "playing" ? "JUMP (TAP / SPACE)" : "START / RETRY"}
        </button>
      </div>
    </div>
  );
}
