import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const SYMBOLS = ["◆", "●", "▲", "■", "✦", "✕", "➤", "★"];

function shuffle(): string[] {
  const deck = [...SYMBOLS, ...SYMBOLS];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function GameMemory() {
  const [deck, setDeck] = useState<string[]>(shuffle);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const locked = flipped.length === 2;
  const won = matched.length === deck.length;

  function click(i: number) {
    if (locked || flipped.includes(i) || matched.includes(i)) return;
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      if (deck[next[0]] === deck[next[1]]) {
        setMatched((m) => [...m, ...next]);
        setFlipped([]);
      } else {
        timeoutRef.current = window.setTimeout(() => setFlipped([]), 700);
      }
    }
  }

  function reset() {
    window.clearTimeout(timeoutRef.current);
    setDeck(shuffle());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <div className="w-full max-w-[360px] mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Moves</div>
          <div className="text-base font-bold text-white">{moves}</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Pairs</div>
          <div className="text-base font-bold text-amber-400">{matched.length / 2}/8</div>
        </div>
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2 text-center">
          <div className="text-[10px] text-zinc-400 uppercase">Status</div>
          <div className="text-xs sm:text-sm font-bold text-zinc-200 mt-0.5">
            {won ? "CLEARED" : "SCANNING"}
          </div>
        </div>
      </div>

      <div
        className="grid grid-cols-4 gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-zinc-900 border border-zinc-800 select-none"
        aria-label="Signal match, tap cards to find pairs"
      >
        {deck.map((symbol, i) => {
          const isMatched = matched.includes(i);
          const isFlipped = flipped.includes(i);
          const revealed = isMatched || isFlipped;
          return (
            <button
              key={i}
              type="button"
              onClick={() => click(i)}
              aria-label={revealed ? `Card ${i + 1}, ${symbol}` : `Card ${i + 1}, hidden`}
              className={`aspect-square rounded-xl border text-xl sm:text-2xl font-bold flex items-center justify-center transition-all active:scale-95 ${
                isMatched
                  ? "bg-amber-400/20 border-amber-400 text-amber-300"
                  : isFlipped
                  ? "bg-zinc-800 border-white text-white"
                  : "bg-zinc-950 border-zinc-700 hover:border-zinc-500 text-zinc-700"
              }`}
            >
              {revealed ? symbol : "•"}
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-amber-400 font-mono text-xs text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {won ? `CLEARED IN ${moves} MOVES — PLAY AGAIN` : "RESET SIGNALS"}
        </button>
      </div>
    </div>
  );
}
