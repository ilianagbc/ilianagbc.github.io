import React, { useEffect, useRef } from 'react';
import { Language } from '../content';

/*
 * Illustrative 8,760-hour heatmap (365 days × 24 hours) of a building's
 * thermal load — the signature visual of dynamic energy simulation.
 * Data is synthetic and deterministic; it is labelled as illustrative.
 */

// Deterministic pseudo-random noise so the picture is stable across renders.
function noise(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function loadAt(day: number, hour: number) {
  // Seasonal: heating in winter (negative), cooling in summer (positive).
  const season = -Math.cos(((day - 15) / 365) * 2 * Math.PI); // -1 winter, +1 summer
  // Occupancy: offices, weekdays 8–19h.
  const weekday = (day + 2) % 7 < 5;
  const occupied = weekday && hour >= 8 && hour <= 19;
  // Daily solar swing peaks mid-afternoon.
  const solar = Math.max(0, Math.sin(((hour - 6) / 14) * Math.PI));
  let v = season * 0.55 + (occupied ? 0.25 : -0.05) + solar * 0.3 * (season > 0 ? 1 : 0.4);
  if (!occupied) v *= 0.35; // setback outside working hours
  v += (noise(day * 24 + hour) - 0.5) * 0.18;
  return Math.max(-1, Math.min(1, v));
}

// Diverging thermal scale: cool blues (heating) ↔ neutral paper ↔ warm ambers/reds (cooling).
const STOPS: Array<[number, [number, number, number]]> = [
  [-1, [28, 66, 112]],
  [-0.5, [96, 146, 178]],
  [0, [236, 232, 222]],
  [0.45, [225, 166, 78]],
  [1, [176, 64, 40]],
];

function colorFor(v: number): string {
  for (let i = 1; i < STOPS.length; i++) {
    const [v1, c1] = STOPS[i];
    const [v0, c0] = STOPS[i - 1];
    if (v <= v1) {
      const t = (v - v0) / (v1 - v0);
      const c = c0.map((ch, k) => Math.round(ch + (c1[k] - ch) * t));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  return 'rgb(176,64,40)';
}

export const EnergyHeatmap: React.FC<{ lang: Language }> = ({ lang }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const cw = w / 365;
      const ch = h / 24;
      for (let d = 0; d < 365; d++) {
        for (let hr = 0; hr < 24; hr++) {
          ctx.fillStyle = colorFor(loadAt(d, hr));
          ctx.fillRect(d * cw, hr * ch, cw + 0.5, ch + 0.5);
        }
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  const months = lang === 'es'
    ? ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
    : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

  return (
    <figure className="bg-paper border border-rule rounded-xl p-4 sm:p-5 shadow-[0_1px_0_rgba(16,55,42,0.04),0_24px_48px_-24px_rgba(16,55,42,0.25)]">
      <figcaption className="flex items-baseline justify-between gap-3 mb-3">
        <span className="text-sm font-medium text-pine">
          {lang === 'es' ? 'Carga térmica horaria' : 'Hourly thermal load'}
        </span>
        <span className="font-mono text-[11px] text-ink-muted tabular-nums">8.760 h</span>
      </figcaption>

      <div className="flex gap-2">
        <div className="flex flex-col justify-between font-mono text-[10px] text-ink-muted py-0.5" aria-hidden="true">
          <span>0h</span><span>12h</span><span>24h</span>
        </div>
        <div className="flex-1 min-w-0">
          <canvas
            ref={canvasRef}
            className="w-full h-40 sm:h-48 rounded-sm block"
            role="img"
            aria-label={
              lang === 'es'
                ? 'Mapa de calor ilustrativo de la carga térmica de un edificio de oficinas, hora a hora durante un año: calefacción en invierno y refrigeración en verano durante el horario laboral.'
                : 'Illustrative heatmap of an office building’s thermal load, hour by hour over a year: heating in winter and cooling in summer during working hours.'
            }
          />
          <div className="flex justify-between font-mono text-[10px] text-ink-muted mt-1.5" aria-hidden="true">
            {months.map((m, i) => <span key={i}>{m}</span>)}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-ink-muted">
        <div className="flex items-center gap-2">
          <span>{lang === 'es' ? 'Calefacción' : 'Heating'}</span>
          <span
            className="h-2 w-24 rounded-full"
            style={{ background: `linear-gradient(to right, ${STOPS.map(([, c]) => `rgb(${c.join(',')})`).join(',')})` }}
          />
          <span>{lang === 'es' ? 'Refrigeración' : 'Cooling'}</span>
        </div>
        <span className="italic">{lang === 'es' ? 'Visualización ilustrativa' : 'Illustrative visualisation'}</span>
      </div>
    </figure>
  );
};
