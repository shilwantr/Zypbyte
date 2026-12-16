import React, { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface GlassDroplet {
  xNorm: number; // 0..1 viewport width
  yOffset: number; // staggered start
  radius: number;
  tailLength: number;
  speedMul: number;
  wobblePhase: number;
}

interface ColorStop {
  deep: [number, number, number];
  mid: [number, number, number];
  crest: [number, number, number];
}

const STAGE_PALETTES: ColorStop[] = [
  // Stage 0: ZypByte Hero — Luminous Water Blue
  { deep: [3, 105, 161], mid: [2, 132, 199], crest: [56, 189, 248] },
  // Stage 1: inSTILLL — Calm Eucalyptus Teal
  { deep: [11, 79, 74], mid: [15, 118, 110], crest: [45, 212, 191] },
  // Stage 2: SwipePlay — Kinetic Comic Amber-Orange
  { deep: [154, 52, 18], mid: [234, 88, 12], crest: [250, 204, 21] },
  // Stage 3: atripscape. — Explorer Emerald & Cyan
  { deep: [6, 95, 70], mid: [16, 185, 129], crest: [34, 211, 238] },
];

// Fast deterministic 1D smooth value noise for organic liquid crests
function hash1D(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise1D(x: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash1D(i) * (1 - u) + hash1D(i + 1) * u;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function lerpRGB(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

interface WaterLiquidCanvasProps {
  /** Ref containing normalized scroll progress 0..1 from LiquidScrollShowcase */
  progressRef: React.MutableRefObject<number>;
}

export const WaterLiquidCanvas: React.FC<WaterLiquidCanvasProps> = ({ progressRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Interactive pointer ripples
    const ripples: Ripple[] = [];
    let lastRippleTime = 0;

    const spawnRipple = (x: number, y: number, strong = false) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x,
        y,
        radius: strong ? 12 : 6,
        maxRadius: strong ? 220 : 130,
        alpha: strong ? 0.55 : 0.32,
        speed: strong ? 3.4 : 2.2,
      });
      if (ripples.length > 28) ripples.shift();
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRippleTime > 55) {
        spawnRipple(e.clientX, e.clientY, false);
        lastRippleTime = now;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, true);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    // Pre-generate 44 glass-drip droplets for the atripscape. finale
    const droplets: GlassDroplet[] = Array.from({ length: 44 }, (_, i) => ({
      xNorm: (i + 0.35 + hash1D(i * 3.7) * 0.5) / 44,
      yOffset: hash1D(i * 11.3) * 0.45,
      radius: 4 + hash1D(i * 7.1) * 11,
      tailLength: 28 + hash1D(i * 19.3) * 95,
      speedMul: 0.75 + hash1D(i * 5.9) * 0.85,
      wobblePhase: hash1D(i * 13.7) * Math.PI * 2,
    }));

    let rafId = 0;
    const startTime = performance.now();

    const getBlendedPalette = (p: number) => {
      // Map scroll 0..0.85 across 4 palettes
      const scaled = Math.min(p / 0.84, 1) * (STAGE_PALETTES.length - 1);
      const idx = Math.min(Math.floor(scaled), STAGE_PALETTES.length - 2);
      const localT = scaled - idx;
      const a = STAGE_PALETTES[idx];
      const b = STAGE_PALETTES[idx + 1];
      return {
        deep: lerpRGB(a.deep, b.deep, localT),
        mid: lerpRGB(a.mid, b.mid, localT),
        crest: lerpRGB(a.crest, b.crest, localT),
      };
    };

    const render = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const p = progressRef.current; // 0 .. 1

      ctx.clearRect(0, 0, width, height);

      // Drip phase begins at p = 0.84 and finishes cleanly at p = 1.0
      const dripT = Math.max(0, Math.min(1, (p - 0.84) / 0.16));
      const palette = getBlendedPalette(p);

      // --- 1. MAIN LIQUID BODY (with glass-sheet slide-down during dripT) ---
      if (dripT < 0.99) {
        // Surge wave on each stage transition
        const stagePulse = Math.sin(p * Math.PI * 6) * 18;
        // During dripT, the top meniscus accelerates downward off the glass
        const easedDrip = dripT * dripT * (3 - 2 * dripT);
        const topEdgeY = dripT > 0 ? easedDrip * (height + 160) : -24;

        const grad = ctx.createLinearGradient(0, Math.max(0, topEdgeY), 0, height);
        grad.addColorStop(0, palette.crest);
        grad.addColorStop(0.32, palette.mid);
        grad.addColorStop(1, palette.deep);

        ctx.save();
        ctx.beginPath();

        if (dripT === 0) {
          // Full-viewport water fill with animated upper noise crest
          ctx.rect(0, 0, width, height);
        } else {
          // Dripping meniscus edge pulling downward with viscous fingers
          const segments = 64;
          ctx.moveTo(0, height + 40);
          ctx.lineTo(0, topEdgeY);
          for (let i = 0; i <= segments; i++) {
            const x = (i / segments) * width;
            const n1 = noise1D(i * 0.28 + t * 1.4) * 55 * (1 - dripT * 0.4);
            const n2 = Math.sin(i * 0.65 - t * 2.6) * 22;
            const finger = Math.pow(noise1D(i * 0.55 + 4.2), 3) * 130 * Math.sin(dripT * Math.PI);
            const y = topEdgeY + n1 + n2 - finger;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height + 40);
          ctx.closePath();
        }

        ctx.fillStyle = grad;
        ctx.fill();

        // --- 2. ORGANIC NOISE WAVE RIBBONS INSIDE THE WATER ---
        ctx.clip();
        for (let layer = 0; layer < 3; layer++) {
          const baseY =
            height * (0.28 + layer * 0.24) +
            stagePulse * (layer % 2 === 0 ? 1 : -1) +
            easedDrip * height * 0.65;

          ctx.beginPath();
          ctx.moveTo(0, height);
          const step = Math.max(18, Math.floor(width / 48));
          for (let x = 0; x <= width + step; x += step) {
            const n =
              noise1D(x * 0.0045 + t * (0.45 + layer * 0.2) + layer * 9.3) * 44 +
              Math.sin(x * 0.008 - t * (1.1 + layer * 0.35)) * 18;
            ctx.lineTo(x, baseY + n);
          }
          ctx.lineTo(width, height);
          ctx.closePath();

          ctx.fillStyle =
            layer === 0
              ? "rgba(255, 255, 255, 0.08)"
              : layer === 1
              ? "rgba(255, 255, 255, 0.06)"
              : "rgba(0, 0, 0, 0.09)";
          ctx.fill();
        }

        // --- 3. INTERACTIVE POINTER RIPPLES ---
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += r.speed;
          r.alpha *= 0.968;

          if (r.alpha < 0.015 || r.radius > r.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Secondary inner echo ring
          if (r.radius > 18) {
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(r.alpha * 0.45).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      // --- 4. GLASS DROPLETS STREAKING DOWN DURING THE FINALE ---
      if (dripT > 0.02 && dripT < 1) {
        const dropletOpacity = Math.sin(dripT * Math.PI);
        for (const d of droplets) {
          const localProgress = Math.max(0, dripT * 1.45 * d.speedMul - d.yOffset);
          if (localProgress <= 0 || localProgress > 1.25) continue;

          const gravityY = localProgress * localProgress * (height + 180);
          const x = d.xNorm * width + Math.sin(t * 2 + d.wobblePhase) * 3;
          const tail = d.tailLength * Math.min(1, localProgress * 1.8);

          // Translucent wet streak behind droplet
          const streakGrad = ctx.createLinearGradient(x, gravityY - tail, x, gravityY);
          streakGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
          streakGrad.addColorStop(1, `rgba(16, 185, 129, ${(0.45 * dropletOpacity).toFixed(3)})`);

          ctx.beginPath();
          ctx.moveTo(x, gravityY - tail);
          ctx.lineTo(x, gravityY);
          ctx.strokeStyle = streakGrad;
          ctx.lineWidth = d.radius * 0.65;
          ctx.lineCap = "round";
          ctx.stroke();

          // Glassy bead head with specular highlight
          ctx.beginPath();
          ctx.ellipse(x, gravityY, d.radius * 0.85, d.radius * 1.15, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${(0.72 * dropletOpacity).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x - d.radius * 0.25, gravityY - d.radius * 0.25, d.radius * 0.26, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.85 * dropletOpacity).toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
