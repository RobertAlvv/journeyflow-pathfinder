import { useMemo } from "react";

export type ConfettiParticle = {
  id: number;
  left: number; // %
  tx: number; // px final translate x
  ty: number; // px final translate y
  tr: number; // deg
  dur: number; // ms
  delay: number; // ms
  color: string;
  size: number;
};

/**
 * Deterministic confetti particles (no library). Uses a seeded RNG so the
 * animation is stable across renders and SSR.
 */
export function useConfetti(count = 12, seed = 1): ConfettiParticle[] {
  return useMemo(() => {
    let s = seed || 1;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const palette = [
      "var(--gold)",
      "var(--gold-soft)",
      "var(--olive-soft)",
      "var(--state-gold-bright)",
    ];
    return Array.from({ length: count }, (_, i) => {
      const spread = (rnd() - 0.5) * 140;
      return {
        id: i,
        left: 20 + rnd() * 60,
        tx: spread,
        ty: 60 + rnd() * 90,
        tr: (rnd() - 0.5) * 360,
        dur: 900 + rnd() * 600,
        delay: rnd() * 200,
        color: palette[Math.floor(rnd() * palette.length)]!,
        size: 5 + Math.floor(rnd() * 4),
      };
    });
  }, [count, seed]);
}