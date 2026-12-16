import { useEffect, useReducer, useRef } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from "lucide-react";

type Board = number[];
type Dir = "left" | "right" | "up" | "down";
type Status = "playing" | "won" | "over";
interface State {
  board: Board;
  score: number;
  best: number;
  status: Status;
}
type Action = { type: "move"; dir: Dir } | { type: "reset" };

const SIZE = 4;

const TILE: Record<number, { bg: string; fg: string }> = {
  2: { bg: "#27272A", fg: "#F4F4F5" },
  4: { bg: "#3F3F46", fg: "#FAFAFA" },
  8: { bg: "#92400E", fg: "#FEF3C7" },
  16: { bg: "#B45309", fg: "#FFFBEB" },
  32: { bg: "#D97706", fg: "#FFFFFF" },
  64: { bg: "#EA580C", fg: "#FFFFFF" },
  128: { bg: "#CA8A04", fg: "#FFFFFF" },
  256: { bg: "#EAB308", fg: "#18181B" },
  512: { bg: "#FACC15", fg: "#18181B" },
  1024: { bg: "#FDE047", fg: "#18181B" },
  2048: { bg: "#FEF08A", fg: "#18181B" },
};

function emptyBoard(): Board {
  return Array(SIZE * SIZE).fill(0);
}

function addTile(board: Board): Board {
  const empties: number[] = [];
  board.forEach((v, i) => {
    if (v === 0) empties.push(i);
  });
  if (!empties.length) return board;
  const next = [...board];
  next[empties[Math.floor(Math.random() * empties.length)]] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

function slideLine(line: number[]): { line: number[]; gained: number } {
  const tiles = line.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;
  for (let i = 0; i < tiles.length; i++) {
    if (i + 1 < tiles.length && tiles[i] === tiles[i + 1]) {
      merged.push(tiles[i] * 2);
      gained += tiles[i] * 2;
      i++;
    } else {
      merged.push(tiles[i]);
    }
  }
  while (merged.length < SIZE) merged.push(0);
  return { line: merged, gained };
}

function moveBoard(board: Board, dir: Dir): { board: Board; gained: number; moved: boolean } {
  const next = [...board];
  let gained = 0;
  let moved = false;
  for (let i = 0; i < SIZE; i++) {
    const idxs: number[] = [];
    for (let j = 0; j < SIZE; j++) {
      let r: number;
      let c: number;
      if (dir === "left") {
        r = i;
        c = j;
      } else if (dir === "right") {
        r = i;
        c = SIZE - 1 - j;
      } else if (dir === "up") {
        r = j;
        c = i;
      } else {
        r = SIZE - 1 - j;
        c = i;
      }
      idxs.push(r * SIZE + c);
    }
    const { line, gained: g } = slideLine(idxs.map((idx) => board[idx]));
    gained += g;
    line.forEach((v, j) => {
      const idx = idxs[j];
      if (next[idx] !== v) moved = true;
      next[idx] = v;
    });
  }
  return { board: next, gained, moved };
}

function hasMoves(board: Board): boolean {
  if (board.some((v) => v === 0)) return true;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const v = board[r * SIZE + c];
      if (c + 1 < SIZE && board[r * SIZE + c + 1] === v) return true;
      if (r + 1 < SIZE && board[(r + 1) * SIZE + c] === v) return true;
    }
  }
  return false;
}

function reducer(state: State, action: Action): State {
  if (action.type === "reset") {
    return {
      board: addTile(addTile(emptyBoard())),
      score: 0,
      best: state.best,
      status: "playing",
    };
  }
  if (state.status !== "playing") return state;
  const { board, gained, moved } = moveBoard(state.board, action.dir);
  if (!moved) return state;
  const next = addTile(board);
  const score = state.score + gained;
  const best = Math.max(state.best, score);
  const won = next.includes(2048);
  const over = !hasMoves(next);
  return { board: next, score, best, status: won ? "won" : over ? "over" : "playing" };
}

export function Game2048() {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    board: addTile(addTile(emptyBoard())),
    score: 0,
    best: 0,
    status: "playing" as Status,
  }));
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const map: Record<string, Dir> = {
        ArrowLeft: "left",
        ArrowRight: "right",
        ArrowUp: "up",
        ArrowDown: "down",
        a: "left",
        d: "right",
        w: "up",
        s: "down",
      };
      const dir = map[e.key];
      if (!dir) return;
      e.preventDefault();
      dispatch({ type: "move", dir });
    }
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  }

  function onTouchEnd(e: React.TouchEvent) {
    const start = touch.current;
    const t = e.changedTouches[0];
    if (!start) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    touch.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    const dir: Dir =
      Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up";
    dispatch({ type: "move", dir });
  }

  return (
    <div className="w-full max-w-[360px] mx-auto space-y-4">
      {/* Score Bar */}
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Score</div>
          <div className="text-base font-bold text-white">{state.score}</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Best</div>
          <div className="text-base font-bold text-amber-400">{state.best}</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Target</div>
          <div className="text-base font-bold text-zinc-200">2048</div>
        </div>
      </div>

      {/* 4x4 Swipeable Board */}
      <div
        className="relative grid grid-cols-4 gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-zinc-900 border border-zinc-800 touch-none select-none"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label="Tile shift board, swipe or use arrow keys to merge tiles"
      >
        {state.board.map((v, i) => {
          const style = v ? TILE[v] ?? { bg: "#FEF08A", fg: "#18181B" } : null;
          return (
            <div
              key={i}
              className="aspect-square rounded-xl flex items-center justify-center font-display font-bold transition-colors duration-150 bg-zinc-950 border border-zinc-800/80"
              style={
                style
                  ? {
                      backgroundColor: style.bg,
                      color: style.fg,
                      fontSize:
                        v < 100
                          ? "clamp(18px, 5.5vw, 26px)"
                          : v < 1000
                          ? "clamp(15px, 4.4vw, 22px)"
                          : "clamp(12px, 3.6vw, 18px)",
                    }
                  : undefined
              }
            >
              {v || ""}
            </div>
          );
        })}

        {state.status !== "playing" && (
          <div className="absolute inset-0 rounded-2xl bg-black/75 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
            <div className="font-display text-xl font-bold text-white mb-3">
              {state.status === "won" ? "You Reached 2048!" : "No Moves Left"}
            </div>
            <button
              type="button"
              onClick={() => dispatch({ type: "reset" })}
              className="px-5 py-2.5 rounded-full bg-amber-400 text-ink font-mono text-xs font-bold hover:bg-amber-300 transition-colors"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Mobile-friendly D-Pad + Reset */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Move Left"
            onClick={() => dispatch({ type: "move", dir: "left" })}
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Move Up"
            onClick={() => dispatch({ type: "move", dir: "up" })}
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Move Down"
            onClick={() => dispatch({ type: "move", dir: "down" })}
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Move Right"
            onClick={() => dispatch({ type: "move", dir: "right" })}
            className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => dispatch({ type: "reset" })}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white font-mono text-xs text-zinc-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          RESET
        </button>
      </div>
    </div>
  );
}
