import React, { useEffect, useRef } from "react";
import { WaterCausticShader } from "./WaterCausticShader";
import { waterSoundEngine } from "../../utils/waterSoundEngine";

interface PaletteDef {
  deepRGB: [number, number, number];
  midRGB: [number, number, number];
  crestRGB: [number, number, number];
  deepCss: string;
  midCss: string;
  crestCss: string;
  foamCss: string;
}

const PALETTES: PaletteDef[] = [
  {
    // 0: ZypByte Water Blue
    deepRGB: [3 / 255, 105 / 255, 161 / 255],
    midRGB: [2 / 255, 132 / 255, 199 / 255],
    crestRGB: [56 / 255, 189 / 255, 248 / 255],
    deepCss: "#0369A1",
    midCss: "#0284C7",
    crestCss: "#38BDF8",
    foamCss: "rgba(224, 242, 254, 0.85)",
  },
  {
    // 1: inSTILLL Calm Eucalyptus Teal
    deepRGB: [11 / 255, 79 / 255, 74 / 255],
    midRGB: [15 / 255, 118 / 255, 110 / 255],
    crestRGB: [45 / 255, 212 / 255, 191 / 255],
    deepCss: "#0B4F4A",
    midCss: "#0F766E",
    crestCss: "#2DD4BF",
    foamCss: "rgba(204, 251, 241, 0.88)",
  },
  {
    // 2: SwipePlay Kinetic Amber-Orange
    deepRGB: [154 / 255, 52 / 255, 18 / 255],
    midRGB: [234 / 255, 88 / 255, 12 / 255],
    crestRGB: [250 / 255, 204 / 255, 21 / 255],
    deepCss: "#9A3412",
    midCss: "#EA580C",
    crestCss: "#FACC15",
    foamCss: "rgba(254, 249, 195, 0.9)",
  },
  {
    // 3: SpyCam Pro Deep Slate & Crimson-Gold REC
    deepRGB: [24 / 255, 24 / 255, 27 / 255],
    midRGB: [153 / 255, 27 / 255, 27 / 255],
    crestRGB: [245 / 255, 158 / 255, 11 / 255],
    deepCss: "#18181B",
    midCss: "#991B1B",
    crestCss: "#F59E0B",
    foamCss: "rgba(254, 243, 199, 0.9)",
  },
  {
    // 4: atripscape. Explorer Emerald-Cyan
    deepRGB: [6 / 255, 95 / 255, 70 / 255],
    midRGB: [16 / 255, 185 / 255, 129 / 255],
    crestRGB: [34 / 255, 211 / 255, 238 / 255],
    deepCss: "#065F46",
    midCss: "#10B981",
    crestCss: "#22D3EE",
    foamCss: "rgba(207, 250, 254, 0.9)",
  },
];

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  wobble: number;
  alpha: number;
}

interface GlassDroplet {
  xNorm: number;
  delay: number;
  radius: number;
  tailLen: number;
  speedMul: number;
  phase: number;
}

function hash1(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface WaterLiquidCanvasProps {
  progressRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
}

export const WaterLiquidCanvas: React.FC<WaterLiquidCanvasProps> = ({
  progressRef,
  velocityRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shaderColorRef = useRef({
    deep: PALETTES[0].deepRGB,
    mid: PALETTES[0].midRGB,
    crest: PALETTES[0].crestRGB,
    opacity: 1,
  });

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

    // 96 coupled shallow-water spring columns for realistic sloshing crests
    const COLS = 96;
    const offsets = new Float32Array(COLS);
    const vels = new Float32Array(COLS);
    const leftDeltas = new Float32Array(COLS);
    const rightDeltas = new Float32Array(COLS);

    const splashColumn = (normX: number, impulse: number) => {
      if (prefersReducedMotion) return;
      const idx = Math.max(1, Math.min(COLS - 2, Math.floor(normX * COLS)));
      vels[idx] += impulse;
      vels[idx - 1] += impulse * 0.55;
      vels[idx + 1] += impulse * 0.55;
    };

    // Pointer interaction disturbs the rising wave surface directly & triggers subtle water SFX
    let prevPointerX = 0;
    let lastSoundMove = 0;
    const onPointerMove = (e: PointerEvent) => {
      const dx = Math.abs(e.clientX - prevPointerX);
      prevPointerX = e.clientX;
      if (dx > 3) {
        splashColumn(e.clientX / Math.max(width, 1), Math.min(dx * 0.45, 16));
      }
      const now = performance.now();
      if (dx > 18 && now - lastSoundMove > 260 && progressRef.current < 0.91) {
        waterSoundEngine.playRippleDrop(false);
        lastSoundMove = now;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      splashColumn(e.clientX / Math.max(width, 1), 26);
      if (progressRef.current < 0.91) {
        waterSoundEngine.playRippleDrop(true);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    // Rising translucent micro-bubbles inside active filling liquid
    const bubbles: Bubble[] = Array.from({ length: 34 }, (_, i) => ({
      x: hash1(i * 3.1) * width,
      y: hash1(i * 7.7) * height,
      r: 1.5 + hash1(i * 11.3) * 4.2,
      vy: 0.45 + hash1(i * 5.9) * 1.15,
      wobble: hash1(i * 17.1) * Math.PI * 2,
      alpha: 0.16 + hash1(i * 13.7) * 0.28,
    }));

    // 56 refractive glass-drip beads for the atripscape. finale
    const droplets: GlassDroplet[] = Array.from({ length: 56 }, (_, i) => ({
      xNorm: (i + 0.2 + hash1(i * 4.3) * 0.6) / 56,
      delay: hash1(i * 9.7) * 0.42,
      radius: 3.5 + hash1(i * 6.1) * 10.5,
      tailLen: 34 + hash1(i * 15.9) * 125,
      speedMul: 0.72 + hash1(i * 8.3) * 0.9,
      phase: hash1(i * 12.1) * Math.PI * 2,
    }));

    const startTime = performance.now();
    let rafId = 0;
    let lastDripSound = 0;

    /**
     * Maps scroll progress 0..1 into:
     *  - baseIdx: index of the liquid currently filling the background shader
     *  - fillIdx: index of the NEXT liquid rising from bottom to top (-1 when idle)
     *  - fillLevel: 0 (bottom) .. 1 (top) of the rising liquid
     *  - dripT: 0..1 glass-drip progress at the end of atripscape.
     */
    const resolveLiquidState = (p: number) => {
      if (p < 0.14) {
        return { baseIdx: 0, fillIdx: -1, fillLevel: 0, dripT: 0 };
      }
      if (p < 0.34) {
        const t = (p - 0.14) / 0.20; // inSTILLL rises 0% -> 100%
        return { baseIdx: 0, fillIdx: 1, fillLevel: t, dripT: 0 };
      }
      if (p < 0.54) {
        const t = (p - 0.34) / 0.20; // SwipePlay rises 0% -> 100%
        return { baseIdx: 1, fillIdx: 2, fillLevel: t, dripT: 0 };
      }
      if (p < 0.72) {
        const t = (p - 0.54) / 0.18; // SpyCam Pro rises 0% -> 100%
        return { baseIdx: 2, fillIdx: 3, fillLevel: t, dripT: 0 };
      }
      if (p < 0.88) {
        const t = (p - 0.72) / 0.16; // atripscape. rises 0% -> 100%
        return { baseIdx: 3, fillIdx: 4, fillLevel: t, dripT: 0 };
      }
      // Glass-Drip Finale: atripscape. emerald-cyan sheet drains off the glass
      const dripT = Math.min(1, (p - 0.88) / 0.12);
      return { baseIdx: 4, fillIdx: -1, fillLevel: 0, dripT };
    };

    const drawRisingLiquid = (
      palette: PaletteDef,
      fillLevel: number,
      t: number,
      scrollVel: number
    ) => {
      const eased = fillLevel * fillLevel * (3 - 2 * fillLevel);
      const surfaceY = height * (1.06 - eased * 1.14);

      if (!prefersReducedMotion && Math.abs(scrollVel) > 0.0005) {
        const slosh = Math.max(-14, Math.min(14, scrollVel * 1600));
        for (let i = 0; i < COLS; i++) {
          const waveBias = Math.sin((i / COLS) * Math.PI * 3 + t * 4.5);
          vels[i] += slosh * waveBias * 0.065;
        }
      }

      const colW = width / (COLS - 1);
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < COLS; i++) {
        const x = i * colW;
        const ambient =
          Math.sin(i * 0.16 + t * 2.4) * 7 +
          Math.cos(i * 0.08 - t * 1.6) * 5;
        const y = surfaceY + offsets[i] + (prefersReducedMotion ? 0 : ambient);
        pts.push({ x, y });
      }

      // 1. Secondary back-crest
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height + 30);
      for (let i = 0; i < COLS; i++) {
        const backOffset = Math.sin(i * 0.13 - t * 1.9 + 1.4) * 12 - 9;
        ctx.lineTo(pts[i].x, pts[i].y + backOffset);
      }
      ctx.lineTo(width, height + 30);
      ctx.closePath();
      ctx.fillStyle = palette.crestCss;
      ctx.globalAlpha = 0.42;
      ctx.fill();
      ctx.restore();

      // 2. Main rising liquid body with depth gradient
      const grad = ctx.createLinearGradient(0, Math.max(0, surfaceY - 40), 0, height);
      grad.addColorStop(0, palette.crestCss);
      grad.addColorStop(0.24, palette.midCss);
      grad.addColorStop(1, palette.deepCss);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height + 30);
      ctx.lineTo(pts[0].x, pts[0].y);
      for (let i = 0; i < COLS - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(width, pts[COLS - 1].y);
      ctx.lineTo(width, height + 30);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // 3. Clip inside rising liquid to draw internal caustics shimmer & bubbles
      ctx.clip();

      for (let band = 0; band < 2; band++) {
        ctx.beginPath();
        const bandY = surfaceY + 75 + band * 140;
        ctx.moveTo(0, bandY);
        for (let x = 0; x <= width; x += 28) {
          const y = bandY + Math.sin(x * 0.008 + t * (1.5 + band * 0.5)) * 22;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
        ctx.lineWidth = 26;
        ctx.stroke();
      }

      for (const b of bubbles) {
        if (!prefersReducedMotion) {
          b.y -= b.vy + Math.abs(scrollVel) * 90;
          if (b.y < surfaceY + 12) {
            b.y = height + 16;
            b.x = Math.random() * width;
          }
        }
        if (b.y > surfaceY + 12 && b.y < height + 20) {
          const bx = b.x + Math.sin(t * 2.2 + b.wobble) * 5;
          ctx.beginPath();
          ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
      ctx.restore();

      // 4. Crisp Refractive Meniscus / Foam Highlight along the rising top crest
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < COLS - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.strokeStyle = palette.foamCss;
      ctx.lineWidth = 3.5;
      ctx.shadowColor = "rgba(255,255,255,0.65)";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    };

    const drawGlassDripFinale = (palette: PaletteDef, dripT: number, t: number, now: number) => {
      if (dripT > 0.05 && dripT < 0.92 && now - lastDripSound > 240 && Math.abs(velocityRef.current) > 0.0001) {
        waterSoundEngine.playGlassDrip();
        lastDripSound = now;
      }

      const easedDrip = dripT * dripT * (3 - 2 * dripT);
      const topEdgeY = easedDrip * (height + 220) - 30;

      if (dripT < 0.98) {
        const grad = ctx.createLinearGradient(0, Math.max(0, topEdgeY), 0, height);
        grad.addColorStop(0, palette.crestCss);
        grad.addColorStop(0.28, palette.midCss);
        grad.addColorStop(1, palette.deepCss);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, height + 40);
        ctx.lineTo(0, topEdgeY);

        const segs = 72;
        for (let i = 0; i <= segs; i++) {
          const x = (i / segs) * width;
          const fingerWave =
            Math.pow(Math.sin(i * 0.42 + 0.8) * 0.5 + 0.5, 2.4) *
            135 *
            Math.sin(dripT * Math.PI);
          const ripple = Math.sin(i * 0.9 - t * 2.4) * 14 * (1 - dripT * 0.5);
          ctx.lineTo(x, topEdgeY - fingerWave + ripple);
        }

        ctx.lineTo(width, height + 40);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      // 56 Refractive Glass Droplets streaking down the viewport
      const globalFade = Math.sin(dripT * Math.PI);
      for (const d of droplets) {
        const localT = Math.max(0, dripT * 1.55 * d.speedMul - d.delay);
        if (localT <= 0 || localT > 1.3) continue;

        const y = localT * localT * (height + 200);
        const x = d.xNorm * width + Math.sin(t * 2.5 + d.phase) * 2.2;
        const tail = d.tailLen * Math.min(1, localT * 2.1);

        const trailGrad = ctx.createLinearGradient(x, y - tail, x, y);
        trailGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
        trailGrad.addColorStop(1, `rgba(16, 185, 129, ${(0.36 * globalFade).toFixed(3)})`);

        ctx.beginPath();
        ctx.moveTo(x, y - tail);
        ctx.lineTo(x, y);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = d.radius * 0.52;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(x + 1.5, y + 2.5, d.radius * 0.86, d.radius * 1.18, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(24, 24, 27, ${(0.18 * globalFade).toFixed(3)})`;
        ctx.fill();

        const beadGrad = ctx.createRadialGradient(
          x - d.radius * 0.28,
          y - d.radius * 0.3,
          d.radius * 0.1,
          x,
          y,
          d.radius * 1.2
        );
        beadGrad.addColorStop(0, `rgba(236, 254, 255, ${(0.92 * globalFade).toFixed(3)})`);
        beadGrad.addColorStop(0.45, `rgba(34, 211, 238, ${(0.78 * globalFade).toFixed(3)})`);
        beadGrad.addColorStop(1, `rgba(6, 95, 70, ${(0.65 * globalFade).toFixed(3)})`);

        ctx.beginPath();
        ctx.ellipse(x, y, d.radius * 0.84, d.radius * 1.16, 0, 0, Math.PI * 2);
        ctx.fillStyle = beadGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x - d.radius * 0.25, y - d.radius * 0.32, d.radius * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * globalFade).toFixed(3)})`;
        ctx.fill();
      }
    };

    const stepSpringPhysics = () => {
      const tension = 0.024;
      const damping = 0.032;
      const spread = 0.22;

      for (let i = 0; i < COLS; i++) {
        const force = -tension * offsets[i] - vels[i] * damping;
        vels[i] += force;
        offsets[i] += vels[i];
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < COLS; i++) {
          if (i > 0) {
            leftDeltas[i] = spread * (offsets[i] - offsets[i - 1]);
            vels[i - 1] += leftDeltas[i];
          }
          if (i < COLS - 1) {
            rightDeltas[i] = spread * (offsets[i] - offsets[i + 1]);
            vels[i + 1] += rightDeltas[i];
          }
        }
        for (let i = 0; i < COLS; i++) {
          if (i > 0) offsets[i - 1] += leftDeltas[i];
          if (i < COLS - 1) offsets[i + 1] += rightDeltas[i];
        }
      }
    };

    const render = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const p = progressRef.current;
      const vel = velocityRef.current;

      ctx.clearRect(0, 0, width, height);

      const { baseIdx, fillIdx, fillLevel, dripT } = resolveLiquidState(p);
      const basePal = PALETTES[baseIdx];

      shaderColorRef.current.deep = basePal.deepRGB;
      shaderColorRef.current.mid = basePal.midRGB;
      shaderColorRef.current.crest = basePal.crestRGB;
      shaderColorRef.current.opacity = dripT > 0 ? 0 : 1;

      if (!prefersReducedMotion) {
        stepSpringPhysics();
      }

      if (fillIdx !== -1 && fillLevel > 0) {
        drawRisingLiquid(PALETTES[fillIdx], fillLevel, t, vel);
      } else if (dripT > 0) {
        drawGlassDripFinale(PALETTES[4], dripT, t, now);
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
  }, [progressRef, velocityRef]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Layer 1: GPU WebGL Underwater Caustics, fBm Currents & Pointer Ripples */}
      <WaterCausticShader colorRef={shaderColorRef} />
      {/* Layer 2: 96-Column Spring-Physics Rising Liquid Fill & Refractive Glass Drip */}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
    </div>
  );
};
