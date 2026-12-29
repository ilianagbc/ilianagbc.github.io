import React, { useLayoutEffect, useRef, useState } from 'react';
import { Language } from '../content';
import { ProjectLineChart } from '../projects';

const TONES = { ink: '#000000', green: '#1e7a4d', grey: '#8a8a86' };

/** Smooth path through evenly sampled points. */
const smooth = (pts: Array<[number, number]>) =>
  pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const [ax, ay] = pts[i - 2] ?? pts[i - 1];
    const [bx, by] = pts[i + 1] ?? pts[i];
    return `${d}C${px + (x - ax) / 6},${py + (y - ay) / 6} ${x - (bx - px) / 6},${y - (by - py) / 6} ${x},${y}`;
  }, '');

/** Few lines, named in place; drawn at the real width so the text stays readable on a phone. */
export const LineChart: React.FC<{ chart: ProjectLineChart; lang: Language }> = ({ chart, lang }) => {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = box.current!;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const height = width < 500 ? 210 : 240;
  const m = { top: 14, right: 10, bottom: 30, left: 30 };
  const [x0, x1] = chart.xDomain;
  const yMax = chart.yTicks[chart.yTicks.length - 1];
  const x = (v: number) => m.left + ((v - x0) / (x1 - x0)) * (width - m.left - m.right);
  const y = (v: number) => height - m.bottom - (v / yMax) * (height - m.top - m.bottom);
  const ticks = width < 620 ? chart.xTicks.filter((_, i) => i % 2 === 0) : chart.xTicks;

  return (
    <div ref={box}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label={chart.summary[lang]} className="block text-[13px]">
          {chart.band && (
            <>
              <rect x={m.left} width={width - m.left - m.right} y={y(chart.band.to)} height={y(chart.band.from) - y(chart.band.to)} fill="var(--color-mist)" />
              <text x={chart.band.labelBelow ? m.left : width - m.right} y={chart.band.labelBelow ? y(chart.band.from) + 18 : y(chart.band.to) - 8} textAnchor={chart.band.labelBelow ? 'start' : 'end'} fill="var(--color-ink-muted)">{chart.band.label[lang]}</text>
            </>
          )}
          {chart.yTicks.map((t, i) => (
            <g key={t}>
              <line x1={m.left} x2={width - m.right} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#000000' : 'var(--color-rule)'} />
              <text x={0} y={y(t) + 4} fill="var(--color-ink-muted)">{i === chart.yTicks.length - 1 ? `${t}°` : t}</text>
            </g>
          ))}
          {ticks.map((t) => (
            <text key={t.at} x={x(t.at)} y={height - 8} textAnchor={t.at === x0 ? 'start' : t.at === x1 ? 'end' : 'middle'} fill="var(--color-ink-muted)">{t.label[lang]}</text>
          ))}
          {chart.series.map((s, i) => (
            <path key={i} d={smooth(s.values.map((v, j) => [x(s.start + j * s.step), y(v)]))} fill="none" stroke={TONES[s.tone]} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {chart.series.map((s, i) => (
            <text key={i} x={x(s.labelAt[0])} y={y(s.labelAt[1])} textAnchor="middle" fill="#000000" className="text-sm font-medium">{s.label[lang]}</text>
          ))}
        </svg>
      )}
    </div>
  );
};
