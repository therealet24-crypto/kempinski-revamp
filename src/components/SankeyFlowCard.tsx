import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { calculateEventImpact } from '../data/esgData';
import { AnimatedNumber } from './AnimatedNumber';

interface SankeyFlowCardProps {
  mode: 'wedding' | 'corporate';
  guests: number;
  moments: number;
  scenario: 'conventional' | 'kempinski';
  onScenarioChange: (scenario: 'conventional' | 'kempinski') => void;
  onInspectMetric?: (id: string) => void;
}

interface RibbonConfig {
  id: string;
  d: string;
  strokeWidth: number;
  kind: 'pos' | 'neg';
  tooltipTitle: string;
  tooltipDetail: string;
  tooltipSource: string;
}

/**
 * 60fps interactive Sankey flow diagram: zero SVG drop-shadow filters, zero infinite
 * strokeDashoffset animations — crisp GPU-friendly SVG geometry with explicit CSS
 * transitions and live hover metric inspection.
 */
export function SankeyFlowCard({
  mode,
  guests,
  moments,
  scenario,
  onScenarioChange,
  onInspectMetric,
}: SankeyFlowCardProps) {
  const [hoveredRibbon, setHoveredRibbon] = useState<RibbonConfig | null>(null);
  const impact = calculateEventImpact(guests, moments);
  const isKempinski = scenario === 'kempinski';
  const isWedding = mode === 'wedding';

  const ribbons: RibbonConfig[] = [
    {
      id: 'kitchen-to-service',
      d: 'M 34 62 C 210 62, 260 62, 440 62',
      strokeWidth: isKempinski ? 46 : 36,
      kind: 'pos',
      tooltipTitle: 'Precision Culinary Preparation',
      tooltipDetail: `Smart kitchen weighing cuts food-waste value by 68% ($1.66/cover = $${Math.round(impact.costEfficiencyUsd).toLocaleString()} across ${impact.totalCovers.toLocaleString()} covers).`,
      tooltipSource: 'Kempinski ESG 2021 · 6-Hotel Pilot',
    },
    {
      id: 'service-to-guests',
      d: 'M 456 62 C 600 62, 650 62, 790 62',
      strokeWidth: isKempinski ? 46 : 36,
      kind: 'pos',
      tooltipTitle: 'Glass Carafe & Zero-Plastic Tableware',
      tooltipDetail: `Avoids ~${impact.plasticsAvoided.toLocaleString()} single-use plastics (${guests.toLocaleString()} guests × 2 items), contributing to 3,925 kg/yr diverted (5.3× vs 2021).`,
      tooltipSource: 'Kempinski ESG Report 2024',
    },
    {
      id: 'kitchen-to-landfill',
      d: 'M 34 102 C 250 102, 540 256, 790 256',
      strokeWidth: isKempinski ? 8 : 30,
      kind: 'neg',
      tooltipTitle: isKempinski ? 'Verified 3.9 L Landfill Floor' : 'Unmitigated Banquet Landfill',
      tooltipDetail: isKempinski
        ? `Reduced 47% YoY to 3.9 L per guest (~${Math.round(impact.landfillKempinskiLiters).toLocaleString()} L total) with 34% waste recycled or composted.`
        : `Unmonitored banquets generate ~${Math.round(impact.landfillBaselineLiters).toLocaleString()} L of landfill waste without kitchen tracking.`,
      tooltipSource: 'Kempinski ESG Report 2024',
    },
    {
      id: 'coffee-flow',
      d: isKempinski
        ? 'M 34 176 C 320 176, 520 138, 790 138'
        : 'M 34 176 C 320 176, 520 264, 790 264',
      strokeWidth: 18,
      kind: isKempinski ? 'pos' : 'neg',
      tooltipTitle: isKempinski ? 'Coffee Briques Eco-Fuel' : 'Unrecovered Coffee Grounds',
      tooltipDetail: isKempinski
        ? 'Spent espresso & banquet coffee grounds compressed into clean-burning biomass briquettes. Scaling 4 hotels (2024) to 12 hotels (2025).'
        : 'Without organic separation, high-moisture coffee grounds decompose in landfill.',
      tooltipSource: 'Kempinski ESG Report 2024',
    },
    {
      id: 'linen-flow',
      d: isKempinski
        ? 'M 34 242 C 320 242, 520 198, 790 198'
        : 'M 34 242 C 320 242, 520 274, 790 274',
      strokeWidth: 16,
      kind: isKempinski ? 'pos' : 'neg',
      tooltipTitle: isKempinski ? 'Linens for Life Upcycling' : 'Retired Textile Disposal',
      tooltipDetail: isKempinski
        ? '12 kg CO₂ and 4,750 L of fresh water saved per kg of new linen avoided. Repurposed by local artisans (6 to 15 hotels in 2025).'
        : 'Retiring banquet linens without circular upcycling forfeits water and carbon savings.',
      tooltipSource: 'Kempinski ESG 2021 & 2024',
    },
  ];

  const posStroke = isWedding ? '#E0B882' : '#34B384';
  const negStroke = '#7E767A';
  const shellClass = isWedding ? 'surface-plum' : 'surface-petrol';
  const accentText = isWedding ? 'text-[#E0B882]' : 'text-[#C5A46D]';

  const quickChips = isWedding
    ? [
        { id: 'food-waste', label: 'Food Waste · 34%' },
        { id: 'coffee-briques', label: 'Coffee Briques' },
        { id: 'linens-for-life', label: 'Linens for Life' },
        { id: 'carbon-story', label: 'Carbon · 20.53 kg' },
      ]
    : [
        { id: 'food-waste-roi', label: '1,045% Pilot ROI' },
        { id: 'waste-landfill', label: '3.9 L Landfill Floor' },
        { id: 'plastic-elimination', label: '3,925 kg Plastics' },
      ];

  return (
    <div className={`rounded-2xl p-6 text-[#FAF7F2] sm:p-8 lg:p-10 ${shellClass}`}>
      {/* Header + Tactile Toggle */}
      <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h3 className="font-serif text-3xl font-medium text-white sm:text-4xl">
            {isWedding
              ? 'Watch your reception redirect waste from landfill'
              : 'Compare conventional conferences against ISO 20121 operations'}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/75">
            Scaled live to{' '}
            <strong className="tnum font-semibold text-white">
              {impact.guests.toLocaleString()} {isWedding ? 'guests' : 'delegates'}
            </strong>{' '}
            and{' '}
            <strong className="tnum font-semibold text-white">
              {impact.totalCovers.toLocaleString()} covers
            </strong>
            . Toggle the switch to see kitchen surplus, coffee grounds, and banquet linens reroute
            into circular streams.
          </p>
        </div>

        {/* Toggle Switch */}
        <div
          role="group"
          aria-label="Toggle hospitality operational standard"
          className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/30 px-4 py-2"
        >
          <button
            type="button"
            onClick={() => onScenarioChange('conventional')}
            aria-pressed={!isKempinski}
            className={`text-xs font-medium transition-opacity duration-150 ${
              !isKempinski ? 'text-white opacity-100' : 'text-white/55 hover:text-white/85'
            }`}
          >
            {isWedding ? 'Traditional Banquet' : 'Conventional Conference'}
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isKempinski}
            aria-label="Toggle Kempinski EarthCheck standard"
            onClick={() => onScenarioChange(isKempinski ? 'conventional' : 'kempinski')}
            className={`relative h-7 w-13 rounded-full border transition-colors duration-200 ${
              isKempinski
                ? isWedding
                  ? 'border-[#E0B882]/60 bg-[#C39A6B]/40'
                  : 'border-[#34B384]/60 bg-[#1F6B4E]'
                : 'border-white/25 bg-white/15'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 block h-5.5 w-5.5 rounded-full transition-transform duration-200 ${
                isKempinski
                  ? isWedding
                    ? 'translate-x-6 bg-[#E0B882]'
                    : 'translate-x-6 bg-[#FFFFFF]'
                  : 'translate-x-0 bg-[#C2B8BC]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onScenarioChange('kempinski')}
            aria-pressed={isKempinski}
            className={`text-xs font-medium transition-opacity duration-150 ${
              isKempinski
                ? isWedding
                  ? 'text-[#E0B882] opacity-100'
                  : 'text-[#6EE7B7] opacity-100'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            {isWedding ? 'Kempinski EarthCheck' : 'Kempinski ISO 20121'}
          </button>
        </div>
      </div>

      {/* Crisp Sankey SVG */}
      <div className="mt-7 rounded-xl border border-white/10 bg-black/25 p-4 sm:p-6">
        <svg
          viewBox="0 0 960 300"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Resource flow diagram comparing conventional and Kempinski EarthCheck operations"
        >
          {ribbons.map((r) => {
            const isActive = hoveredRibbon?.id === r.id;
            const stroke = r.kind === 'pos' ? posStroke : negStroke;
            return (
              <path
                key={r.id}
                d={r.d}
                fill="none"
                stroke={stroke}
                strokeWidth={isActive ? r.strokeWidth + 4 : r.strokeWidth}
                strokeOpacity={isActive ? 0.92 : r.kind === 'pos' ? 0.68 : 0.42}
                onMouseEnter={() => setHoveredRibbon(r)}
                onMouseLeave={() => setHoveredRibbon(null)}
                className="cursor-pointer transition-[stroke-width,stroke-opacity] duration-300"
              />
            );
          })}

          {/* Left Source Nodes */}
          {[
            { y: 34, h: 80, label: 'Kitchen' },
            { y: 158, h: 36, label: 'Coffee Grounds' },
            { y: 224, h: 36, label: 'Banquet Linens' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={18} y={node.y} width={16} height={node.h} rx={3} fill={posStroke} />
              <text
                x={44}
                y={node.y + node.h / 2}
                dy="0.35em"
                fill="#FFFFFF"
                fontSize="13"
                fontWeight="500"
                className="pointer-events-none select-none"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Center Service Node */}
          <g>
            <rect x={440} y={36} width={16} height={54} rx={3} fill={posStroke} />
            <text
              x={448}
              y={24}
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity={0.85}
              fontSize="12"
              fontWeight="500"
              className="pointer-events-none select-none"
            >
              Plated Service
            </text>
          </g>

          {/* Right Outcome Nodes */}
          {[
            { y: 36, h: 54, label: 'Guests & Reuse', fill: posStroke },
            { y: 122, h: 32, label: 'Energy (Briques)', fill: isKempinski ? posStroke : '#5B5A5F' },
            {
              y: 182,
              h: 32,
              label: 'Linens for Life',
              fill: isKempinski ? posStroke : '#5B5A5F',
            },
            { y: 236, h: 46, label: 'Landfill', fill: negStroke },
          ].map((node) => (
            <g key={node.label}>
              <rect x={790} y={node.y} width={16} height={node.h} rx={3} fill={node.fill} />
              <text
                x={816}
                y={node.y + node.h / 2}
                dy="0.35em"
                fill="#FFFFFF"
                fillOpacity={node.fill === '#5B5A5F' ? 0.45 : 0.95}
                fontSize="13"
                fontWeight="500"
                className="pointer-events-none select-none"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Live Ribbon Inspector */}
        <div className="mt-4 flex min-h-[52px] flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-xs">
          {hoveredRibbon ? (
            <>
              <div>
                <span className={`font-semibold ${accentText}`}>{hoveredRibbon.tooltipTitle}: </span>
                <span className="text-white/90">{hoveredRibbon.tooltipDetail}</span>
              </div>
              <span className="shrink-0 text-[11px] text-white/55">
                {hoveredRibbon.tooltipSource}
              </span>
            </>
          ) : (
            <div className="flex w-full flex-wrap items-center justify-between gap-2 text-white/75">
              <span>
                Hover any ribbon to inspect exact audited figures, including{' '}
                <strong className="text-white">
                  Linens for Life (12 kg CO₂ and 4,750 L water saved per kg)
                </strong>
                .
              </span>
              <span className={`font-medium ${accentText}`}>
                {isKempinski ? 'EarthCheck Standard Active' : 'Unmitigated Baseline'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Live Rolling Outcomes Row */}
      <div className="mt-6 grid gap-5 border-t border-white/10 pt-6 md:grid-cols-3">
        <div>
          <p className="text-xs text-white/65">
            {isKempinski ? 'Verified Outcome — Landfill' : 'Unmitigated Footprint — Landfill'}
          </p>
          <p className="mt-1 font-serif text-3xl font-medium text-white">
            <AnimatedNumber
              value={isKempinski ? impact.landfillKempinskiLiters : impact.landfillBaselineLiters}
              format={(v) => `${Math.round(v).toLocaleString()} L`}
            />
          </p>
          <p className="mt-0.5 text-xs text-white/60">
            {isKempinski ? '3.9 L per guest (−47% YoY)' : '~7.4 L per guest without kitchen tracking'}
          </p>
        </div>

        <div>
          <p className="text-xs text-white/65">Waste Diverted (Recycled or Composted)</p>
          <p className={`mt-1 font-serif text-3xl font-medium ${accentText}`}>
            <AnimatedNumber value={isKempinski ? 34 : 8} format={(v) => `${Math.round(v)}%`} />
          </p>
          <p className="mt-0.5 text-xs text-white/60">
            {isKempinski
              ? 'Composting, Coffee Briques, and Linens for Life'
              : 'Mixed general waste without circular separation'}
          </p>
        </div>

        <div>
          <p className="text-xs text-white/65">
            {isKempinski ? 'Estimated CO₂-e Prevented' : 'Single-Use Plastics Discarded'}
          </p>
          <p className="mt-1 font-serif text-3xl font-medium text-white">
            {isKempinski ? (
              <AnimatedNumber
                value={impact.co2AvoidedKg}
                format={(v) => `${Math.round(v).toLocaleString()} kg`}
              />
            ) : (
              <AnimatedNumber
                value={impact.plasticsAvoided}
                format={(v) => `${Math.round(v).toLocaleString()} items`}
              />
            )}
          </p>
          <p className="mt-0.5 text-xs text-white/60">
            {isKempinski
              ? '68% food-waste cut pilot model (20.53 kg/cover)'
              : '2 disposable items per attendee'}
          </p>
        </div>
      </div>

      {/* Inspect Proof Drawer Links */}
      {onInspectMetric && (
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <span className="mr-1 text-xs text-white/60">Inspect audited proof:</span>
          {quickChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => onInspectMetric(chip.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors duration-150 hover:border-[#C39A6B] hover:bg-white/12"
            >
              <span>{chip.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
