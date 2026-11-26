import { useState } from 'react';
import type { SkillDimension } from '../types';

interface SkillGapChartProps {
  dimensions: SkillDimension[];
  coveragePercent: number;
}

export function SkillGapChart({ dimensions, coveragePercent }: SkillGapChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const safeDimensions =
    dimensions.length >= 3
      ? dimensions.slice(0, 6)
      : [
          { dimension: 'Core Technical', currentLevel: 50, targetLevel: 85 },
          { dimension: 'Tools & Stack', currentLevel: 40, targetLevel: 80 },
          { dimension: 'Communication', currentLevel: 75, targetLevel: 85 },
        ];

  const size = 300;
  const center = size / 2;
  const maxRadius = 102;
  const levels = [25, 50, 75, 100];
  const count = safeDimensions.length;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const radius = (Math.min(Math.max(value, 0), 100) / 100) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  const targetPoints = safeDimensions
    .map((d, i) => {
      const pt = getPoint(i, d.targetLevel);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  const currentPoints = safeDimensions
    .map((d, i) => {
      const pt = getPoint(i, d.currentLevel);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Radar SVG Visualization */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="relative w-full max-w-[300px]">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Skill profile radar chart comparing current levels against job description target levels"
          >
            {/* Concentric polygon grid */}
            {levels.map((lvl) => {
              const ringPoints = safeDimensions
                .map((_, i) => {
                  const pt = getPoint(i, lvl);
                  return `${pt.x},${pt.y}`;
                })
                .join(' ');
              return (
                <polygon
                  key={lvl}
                  points={ringPoints}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeWidth="1"
                />
              );
            })}

            {/* Axis spokes & labels */}
            {safeDimensions.map((d, i) => {
              const outer = getPoint(i, 100);
              const labelPt = getPoint(i, 122);
              const anchor =
                labelPt.x < center - 14
                  ? 'end'
                  : labelPt.x > center + 14
                  ? 'start'
                  : 'middle';
              return (
                <g key={d.dimension}>
                  <line
                    x1={center}
                    y1={center}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="rgba(148, 163, 184, 0.16)"
                    strokeWidth="1"
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor={anchor}
                    dominantBaseline="middle"
                    className="fill-slate-400 text-[10px] font-medium"
                  >
                    {d.dimension.length > 16
                      ? `${d.dimension.slice(0, 15)}…`
                      : d.dimension}
                  </text>
                </g>
              );
            })}

            {/* Target requirement polygon */}
            <polygon
              points={targetPoints}
              fill="rgba(139, 92, 246, 0.14)"
              stroke="#8B5CF6"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />

            {/* Current skill polygon */}
            <polygon
              points={currentPoints}
              fill="rgba(20, 184, 166, 0.24)"
              stroke="#14B8A6"
              strokeWidth="2.25"
            />

            {/* Interactive data points */}
            {safeDimensions.map((d, i) => {
              const curr = getPoint(i, d.currentLevel);
              const targ = getPoint(i, d.targetLevel);
              const isHovered = hoveredIdx === i;
              return (
                <g
                  key={d.dimension}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={targ.x}
                    cy={targ.y}
                    r={isHovered ? 4.5 : 3}
                    fill="#8B5CF6"
                  />
                  <circle
                    cx={curr.x}
                    cy={curr.y}
                    r={isHovered ? 5.5 : 4}
                    fill="#14B8A6"
                    stroke="#060B18"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex items-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-teal-500" />
            <span>Your Current Depth</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-sm border border-violet-400 bg-violet-500/30" />
            <span>JD Expected Depth</span>
          </div>
        </div>
      </div>

      {/* Dimension Comparison Bars */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
          <div>
            <p className="text-sm font-medium text-slate-200">
              JD Requirement Coverage Estimate
            </p>
            <p className="text-xs text-slate-400">
              Advisory comparison based only on pasted job requirements
            </p>
          </div>
          <span className="font-mono text-2xl font-semibold text-teal-400 tabular-nums">
            {Math.round(coveragePercent)}%
          </span>
        </div>

        <div className="space-y-3.5">
          {safeDimensions.map((dim, idx) => {
            const gap = Math.max(0, dim.targetLevel - dim.currentLevel);
            const active = hoveredIdx === idx;
            return (
              <div
                key={dim.dimension}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`rounded-lg p-2.5 transition-colors ${
                  active ? 'bg-slate-800/50' : 'bg-transparent'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-200">{dim.dimension}</span>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <span className="text-teal-400">You: {dim.currentLevel}%</span>
                    <span className="text-slate-500">/</span>
                    <span className="text-violet-300">Target: {dim.targetLevel}%</span>
                    {gap > 0 && (
                      <span className="text-amber-400">(-{gap}%)</span>
                    )}
                  </div>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-violet-500/30"
                    style={{ width: `${Math.min(dim.targetLevel, 100)}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-teal-500 to-sky-400 transition-all duration-300"
                    style={{ width: `${Math.min(dim.currentLevel, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
