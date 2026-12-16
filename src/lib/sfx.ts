import { useSyncExternalStore } from "react";

export type SfxKind =
  | "click"
  | "switch"
  | "tick"
  | "chime"
  | "shutter"
  | "dice"
  | "step";

const STORAGE_KEY = "zypbyte-sfx-enabled";

let ctx: AudioContext | null = null;
let enabled: boolean = (() => {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
  }
})();

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function isSfxEnabled(): boolean {
  return enabled;
}

export function setSfxEnabled(next: boolean): void {
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  notify();
  if (next) {
    playSfx("switch");
  }
}

export function toggleSfx(): void {
  setSfxEnabled(!enabled);
}

export function useSfxEnabled(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => enabled,
    () => true
  );
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

/**
 * Synthesizes subtle, physical studio-hardware sound effects via Web Audio API.
 * Zero external audio assets required; fails silently if blocked by browser policy.
 */
export function playSfx(kind: SfxKind): void {
  if (!enabled) return;
  const audio = getAudioContext();
  if (!audio) return;

  const now = audio.currentTime;

  switch (kind) {
    case "click": {
      // Mechanical keycap thock + crisp top transient
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.032);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.04);
      break;
    }

    case "switch": {
      // Ceramic rocker snap
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.025);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.035);
      break;
    }

    case "tick": {
      // Ultra-light detent tick
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.014);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.02);
      break;
    }

    case "step": {
      // Arcade cartridge stepper blip
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(587.33, now + 0.028);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.07);
      break;
    }

    case "shutter": {
      // Double mechanical camera shutter click
      [0, 0.045].forEach((offset, idx) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(idx === 0 ? 1100 : 780, now + offset);
        osc.frequency.exponentialRampToValueAtTime(160, now + offset + 0.025);
        gain.gain.setValueAtTime(0.07, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.028);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.03);
      });
      break;
    }

    case "dice": {
      // Three-tap enamel dice tumble
      [0, 0.055, 0.115].forEach((offset, idx) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = "triangle";
        const base = 520 + idx * 140;
        osc.frequency.setValueAtTime(base, now + offset);
        osc.frequency.exponentialRampToValueAtTime(210, now + offset + 0.03);
        gain.gain.setValueAtTime(0.055, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.035);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.04);
      });
      break;
    }

    case "chime": {
      // Warm harmonic studio bell
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.045, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.28);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.3);
      });
      break;
    }
  }
}
