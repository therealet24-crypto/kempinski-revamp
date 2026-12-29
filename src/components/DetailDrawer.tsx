import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';

export interface InsightDetail {
  id: string;
  numeral: string;
  source: string;
  title: string;
  lead: string;
  body: string;
  deriveNote?: string;
  stats: { value: string; label: string }[];
  visual?:
    | { type: 'comparison-bars'; leftLabel: string; leftPct: number; rightLabel: string; rightPct: number }
    | { type: 'progress-ring'; value: number; suffix: string; caption: string }
    | { type: 'growth-steps'; from: number; to: number; unit: string; caption: string };
}

interface DetailDrawerProps {
  detail: InsightDetail | null;
  theme: 'overview' | 'wedding' | 'corporate';
  onClose: () => void;
}

export function DetailDrawer({ detail, theme, onClose }: DetailDrawerProps) {
  useEffect(() => {
    if (!detail) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detail, onClose]);

  const isWedding = theme === 'wedding';
  const isCorporate = theme === 'corporate';

  const panelClasses = isWedding
    ? 'bg-[#FDF9F5] text-[#2D1824] border-l border-[#B5A191]'
    : 'bg-[#FFFFFF] text-[#02102A] border-l border-[#B5A191]';

  const accentColor = isCorporate ? '#1E4D3B' : '#8E7765';
  const primaryBarColor = isCorporate ? '#1E4D3B' : isWedding ? '#C58C89' : '#02102A';

  return (
    <AnimatePresence>
      {detail && (
        <>
          <motion.div
            key="drawer-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="no-print fixed inset-0 z-50 bg-[#02102A]/35"
          />

          <motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className={`no-print fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col overflow-y-auto p-7 shadow-2xl sm:p-9 ${panelClasses}`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail panel"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-[#B5A191] bg-white text-[#02102A] transition-colors hover:bg-[#B5A191] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-serif text-sm italic" style={{ color: accentColor }}>
              {detail.numeral}
            </span>
            <p
              className="mt-1 text-[10px] font-medium tracking-[0.2em] uppercase"
              style={{ color: accentColor }}
            >
              {detail.source}
            </p>
            <h3 id="drawer-title" className="mt-2 font-serif text-3xl font-normal">
              {detail.title}
            </h3>

            {detail.visual && (
              <div className="mt-6 border border-[#B5A191]/45 bg-[#F8F6F2] p-5">
                {detail.visual.type === 'comparison-bars' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-[11px] font-medium tracking-[0.1em] uppercase opacity-75">
                        <span>{detail.visual.leftLabel}</span>
                        <span className="tnum">{detail.visual.leftPct}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden bg-[#E5DFD7]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${detail.visual.leftPct}%` }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full bg-[#999FAA]"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold tracking-[0.1em] uppercase">
                        <span style={{ color: accentColor }}>{detail.visual.rightLabel}</span>
                        <span className="tnum" style={{ color: accentColor }}>
                          {detail.visual.rightPct}%
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden bg-[#E5DFD7]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${detail.visual.rightPct}%` }}
                          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full"
                          style={{ backgroundColor: primaryBarColor }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {detail.visual.type === 'progress-ring' && (
                  <div className="flex items-center gap-5">
                    <div className="relative h-20 w-20 shrink-0">
                      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          fill="none"
                          stroke="#B5A191"
                          strokeOpacity="0.28"
                          strokeWidth="5"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="32"
                          fill="none"
                          stroke={primaryBarColor}
                          strokeWidth="5"
                          strokeDasharray={2 * Math.PI * 32}
                          initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                          animate={{
                            strokeDashoffset:
                              2 * Math.PI * 32 * (1 - Math.min(100, detail.visual.value) / 100),
                          }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </svg>
                      <div className="tnum absolute inset-0 flex items-center justify-center font-serif text-lg font-medium">
                        {detail.visual.value}
                        {detail.visual.suffix}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.16em] text-[#8E7765] uppercase">
                        Audited Benchmark
                      </p>
                      <p className="mt-1 text-sm leading-snug">{detail.visual.caption}</p>
                    </div>
                  </div>
                )}

                {detail.visual.type === 'growth-steps' && (
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.16em] uppercase opacity-65">
                        2024 Active
                      </p>
                      <p className="tnum mt-1 font-serif text-3xl font-normal">
                        {detail.visual.from}{' '}
                        <span className="font-sans text-xs opacity-70">{detail.visual.unit}</span>
                      </p>
                    </div>
                    <div className="flex flex-1 items-center justify-center">
                      <div className="h-px w-full bg-[#B5A191]" />
                      <ArrowUpRight className="-ml-1 h-4 w-4 shrink-0 text-[#B5A191]" />
                    </div>
                    <div className="text-right">
                      <p
                        className="text-[10px] font-medium tracking-[0.16em] uppercase"
                        style={{ color: accentColor }}
                      >
                        2025 Target
                      </p>
                      <p
                        className="tnum mt-1 font-serif text-3xl font-normal"
                        style={{ color: accentColor }}
                      >
                        {detail.visual.to}{' '}
                        <span className="font-sans text-xs opacity-80">{detail.visual.unit}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="mt-6 text-base leading-relaxed font-medium">{detail.lead}</p>
            <p className="mt-3 text-sm leading-relaxed opacity-80">{detail.body}</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {detail.stats.map((stat) => (
                <div key={stat.label} className="border border-[#B5A191]/40 bg-[#FAF8F5] p-3.5">
                  <p className="tnum font-serif text-2xl font-medium" style={{ color: accentColor }}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.12em] uppercase opacity-75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {detail.deriveNote && (
              <div
                className="mt-6 border-l-2 py-2 pl-4 text-xs leading-relaxed opacity-85"
                style={{ borderColor: accentColor }}
              >
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase opacity-75">
                  <Sparkles className="h-3 w-3" style={{ color: accentColor }} />
                  <span>Methodology &amp; Verification</span>
                </div>
                {detail.deriveNote}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
