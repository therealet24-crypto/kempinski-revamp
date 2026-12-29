import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Plus, MoveHorizontal, ArrowRight, X } from 'lucide-react';
import {
  CorporateAuditorCharacter,
  LadyInRedCharacter,
  WeddingCoupleCharacter,
} from './AnimatedCharacters';
import { StorybookSceneBackdrop } from './StorybookScenes';

export interface StoryHotspot {
  id: string;
  label: string;
  metric: string;
  /** Plain-English 1-sentence explanation translating PDF jargon for everyday readers */
  plainEnglish: string;
  /** Compact visual cause-and-effect transformation (e.g., "Coffee Grounds → Clean Eco-Fuel") */
  transformation: string;
  leftPct: number;
  topPct: number;
}

export interface StoryStageConfig {
  id: 'pre-event' | 'during-event' | 'post-event';
  numeral: string;
  shortLabel: string;
  headline: string;
  caption: string;
  characterSpeech: string;
  hotspots: StoryHotspot[];
}

interface StorybookCarouselProps {
  variant: 'overview' | 'wedding' | 'corporate';
  stages: [StoryStageConfig, StoryStageConfig, StoryStageConfig];
  /** Opens the deep audited ESG detail drawer on demand */
  onOpenHotspot: (id: string) => void;
  /** Currently open deep audit drawer ID */
  activeHotspotId?: string | null;
  scenario?: 'conventional' | 'kempinski';
  onScenarioChange?: (next: 'conventional' | 'kempinski') => void;
  liveDuringSummary?: {
    traditional: { aLabel: string; aVal: string; bLabel: string; bVal: string };
    kempinski: { aLabel: string; aVal: string; bLabel: string; bVal: string };
  };
}

/**
 * Continuous Video-Game Horizontal Storybook Carousel (9+/10 Upgrade):
 * - Characters stroll smoothly via 60fps DOM-ref rAF loop (zero React re-renders per frame).
 * - Clicking any '+' pin OR any item in the Practice Index Strip below sends the character
 *   walking straight underneath that exact pin first!
 * - Upon arrival right below the pin, a crisp non-blocking Plain-English Insight Card reveals
 *   the visual transformation ("Coffee Grounds → Clean Eco-Fuel") + audited metric + "Read Full Audit"
 *   button—so you ALWAYS see the character arrive and understand the PDF fact in 3 seconds!
 */
export function StorybookCarousel({
  variant,
  stages,
  onOpenHotspot,
  activeHotspotId = null,
  scenario = 'kempinski',
  onScenarioChange,
  liveDuringSummary,
}: StorybookCarouselProps) {
  const [stageIndex, setStageIndex] = useState<0 | 1 | 2>(0);
  const [walkingToSpot, setWalkingToSpot] = useState<StoryHotspot | null>(null);
  const [arrivedSpot, setArrivedSpot] = useState<StoryHotspot | null>(null);

  const stageViewportRef = useRef<HTMLDivElement>(null);
  const charMoverRef = useRef<HTMLDivElement>(null);
  const charSpriteWrapRef = useRef<HTMLDivElement>(null);
  const charFlipRef = useRef<HTMLDivElement>(null);
  const targetMarkerRef = useRef<HTMLDivElement>(null);

  const gameRef = useRef({
    xPct: 24,
    dir: 1 as 1 | -1,
    pauseUntil: 0,
    targetPct: null as number | null,
    holdAtTarget: false,
    onArrive: null as (() => void) | null,
    lastTime: 0,
    walkingClassActive: true,
  });

  const dragStartX = useRef<number | null>(null);
  const isWedding = variant === 'wedding';
  const kempinskiActive = scenario === 'kempinski';
  const activeStage = stages[stageIndex];

  // Continuous 60fps Video-Game Stroll & Click-to-Target Loop (Zero React setState per frame!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const applyDomTransform = (xPct: number, dir: 1 | -1, walking: boolean) => {
      const mover = charMoverRef.current;
      const sprite = charSpriteWrapRef.current;
      const flip = charFlipRef.current;
      if (mover) {
        mover.style.transform = `translate3d(${xPct}%, 0, 0)`;
      }
      if (flip) {
        flip.style.transform = dir === -1 ? 'scaleX(-1)' : 'scaleX(1)';
      }
      if (sprite && gameRef.current.walkingClassActive !== walking) {
        gameRef.current.walkingClassActive = walking;
        sprite.classList.toggle('char-walking', walking);
        sprite.classList.toggle('char-idle', !walking);
      }
    };

    applyDomTransform(gameRef.current.xPct, gameRef.current.dir, !prefersReduced);
    if (prefersReduced) return;

    const tick = (now: number) => {
      const g = gameRef.current;
      if (!g.lastTime) g.lastTime = now;
      const dt = Math.min(0.05, (now - g.lastTime) / 1000);
      g.lastTime = now;

      if (g.targetPct !== null) {
        const diff = g.targetPct - g.xPct;
        const speed = 44; // Purposeful, crisp video-game stride (% / sec)
        if (Math.abs(diff) <= 0.9) {
          g.xPct = g.targetPct;
          applyDomTransform(g.xPct, g.dir, false);
          const cb = g.onArrive;
          g.onArrive = null;
          if (!g.holdAtTarget) {
            g.targetPct = null;
            g.pauseUntil = now + 1100;
          }
          if (cb) cb();
        } else {
          g.dir = diff > 0 ? 1 : -1;
          g.xPct += Math.sign(diff) * Math.min(Math.abs(diff), speed * dt);
          applyDomTransform(g.xPct, g.dir, true);
        }
      } else if (g.holdAtTarget) {
        applyDomTransform(g.xPct, g.dir, false);
      } else if (now < g.pauseUntil) {
        applyDomTransform(g.xPct, g.dir, false);
      } else {
        const strollSpeed = 7.8;
        g.xPct += g.dir * strollSpeed * dt;
        if (g.xPct >= 82) {
          g.xPct = 82;
          g.dir = -1;
          g.pauseUntil = now + 750;
        } else if (g.xPct <= 16) {
          g.xPct = 16;
          g.dir = 1;
          g.pauseUntil = now + 750;
        }
        applyDomTransform(g.xPct, g.dir, true);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const dismissSpotlight = () => {
    const g = gameRef.current;
    g.holdAtTarget = false;
    g.targetPct = null;
    g.onArrive = null;
    setWalkingToSpot(null);
    setArrivedSpot(null);
  };

  const goToStage = (nextIndex: 0 | 1 | 2) => {
    if (nextIndex === stageIndex) return;
    const movingRight = nextIndex > stageIndex;
    const g = gameRef.current;
    g.holdAtTarget = false;
    g.onArrive = null;
    setWalkingToSpot(null);
    setArrivedSpot(null);
    g.dir = movingRight ? 1 : -1;
    g.xPct = movingRight ? 18 : 80;
    g.targetPct = movingRight ? 34 : 66;
    g.pauseUntil = 0;
    setStageIndex(nextIndex);
  };

  /**
   * Walk-First Arrival Reveal:
   * Character walks straight underneath the clicked pin first, THEN reveals the
   * plain-English floating Proof Card upon arrival (never covering the walk!).
   */
  const handleSelectHotspot = (spot: StoryHotspot) => {
    const g = gameRef.current;
    const clampedX = Math.max(14, Math.min(86, spot.leftPct));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setWalkingToSpot(spot);
    setArrivedSpot(null);

    if (targetMarkerRef.current) {
      targetMarkerRef.current.style.left = `${clampedX}%`;
    }

    if (prefersReduced || Math.abs(g.xPct - clampedX) <= 1.2) {
      g.xPct = clampedX;
      g.holdAtTarget = true;
      g.targetPct = clampedX;
      if (charMoverRef.current) {
        charMoverRef.current.style.transform = `translate3d(${clampedX}%, 0, 0)`;
      }
      setArrivedSpot(spot);
      return;
    }

    g.holdAtTarget = true;
    g.targetPct = clampedX;
    g.pauseUntil = 0;
    g.onArrive = () => {
      setArrivedSpot(spot);
    };
  };

  const handleStageFloorClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const rect = stageViewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(14, Math.min(86, clickPct));
    const g = gameRef.current;
    g.holdAtTarget = false;
    g.onArrive = null;
    g.targetPct = clamped;
    g.pauseUntil = 0;
    setWalkingToSpot(null);
    setArrivedSpot(null);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta < -52 && stageIndex < 2) {
      goToStage((stageIndex + 1) as 0 | 1 | 2);
    } else if (delta > 52 && stageIndex > 0) {
      goToStage((stageIndex - 1) as 0 | 1 | 2);
    }
  };

  const isDarkScene =
    (variant === 'overview' && stageIndex === 1) ||
    (variant === 'wedding' && stageIndex === 1) ||
    (variant === 'corporate' && stageIndex === 2);

  const selectedSpotId = arrivedSpot?.id ?? walkingToSpot?.id ?? activeHotspotId ?? null;

  return (
    <div
      className="select-none"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' && stageIndex < 2) goToStage((stageIndex + 1) as 0 | 1 | 2);
        if (e.key === 'ArrowLeft' && stageIndex > 0) goToStage((stageIndex - 1) as 0 | 1 | 2);
      }}
      tabIndex={0}
      aria-label="Interactive horizontal sustainability storybook"
    >
      {/* Top Official Kempinski Editorial Stage Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#999FAA]/35 pb-3.5">
        <div role="tablist" aria-label="Story stages" className="flex flex-wrap items-center gap-6">
          {stages.map((st, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-active={active ? 'true' : 'false'}
                onClick={() => goToStage(idx as 0 | 1 | 2)}
                className={`kempinski-link pb-1 font-serif text-xl font-normal tracking-[0.01em] transition-colors sm:text-2xl ${
                  active ? 'text-[#8E7765]' : 'text-[#02102A]/70 hover:text-[#02102A]'
                }`}
              >
                <span className="tnum mr-1.5 font-sans text-[11px] font-medium tracking-[0.14em] uppercase opacity-75">
                  {st.numeral}
                </span>
                <span>{st.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] text-[#6B7280] uppercase sm:inline-flex">
            <MoveHorizontal className="h-3.5 w-3.5 text-[#B5A191]" aria-hidden="true" />
            <span>Swipe or select any practice below</span>
          </span>
          <button
            type="button"
            onClick={() => stageIndex > 0 && goToStage((stageIndex - 1) as 0 | 1 | 2)}
            disabled={stageIndex === 0}
            aria-label="Previous stage"
            className="flex h-9 w-9 items-center justify-center border border-[#B5A191] bg-white text-[#02102A] transition-colors duration-150 hover:bg-[#B5A191] hover:text-white disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stageIndex < 2 && goToStage((stageIndex + 1) as 0 | 1 | 2)}
            disabled={stageIndex === 2}
            aria-label="Next stage"
            className="flex h-9 w-9 items-center justify-center border border-[#B5A191] bg-white text-[#02102A] transition-colors duration-150 hover:bg-[#B5A191] hover:text-white disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* =====================================================================
          HORIZONTAL GPU-COMPOSITED STAGE VIEWPORT
          ===================================================================== */}
      <div
        ref={stageViewportRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onClick={handleStageFloorClick}
        style={{ contain: 'layout paint' }}
        className="relative h-[515px] w-full cursor-pointer overflow-hidden border border-[#B5A191]/55 bg-[#F8F6F2] sm:h-[565px]"
      >
        {/* Sliding 300%-wide Horizontal Panorama Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translate3d(-${stageIndex * 100}%, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {stages.map((st, idx) => {
            const slideDark =
              (variant === 'overview' && idx === 1) ||
              (variant === 'wedding' && idx === 1) ||
              (variant === 'corporate' && idx === 2);

            return (
              <div key={st.id} className="relative h-full w-full shrink-0">
                <StorybookSceneBackdrop
                  variant={variant}
                  stageIndex={idx as 0 | 1 | 2}
                  kempinskiActive={kempinskiActive}
                />

                {/* Compact Architectural '+' Pins */}
                {st.hotspots.map((spot) => {
                  const isSelected = selectedSpotId === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectHotspot(spot);
                      }}
                      style={{ left: `${spot.leftPct}%`, top: `${spot.topPct}%` }}
                      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      aria-label={`Inspect ${spot.label}: ${spot.metric}`}
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className={`beacon-ring absolute inset-0 rounded-full ${
                            isSelected ? 'bg-[#1E4D3B]' : 'bg-[#B5A191]'
                          }`}
                        />
                        <span
                          className={`relative flex h-7 w-7 items-center justify-center rounded-full shadow-md ring-2 transition-transform duration-150 group-hover:scale-115 ${
                            isSelected
                              ? 'scale-115 bg-[#1E4D3B] text-white ring-white'
                              : slideDark
                                ? 'bg-[#B5A191] text-[#02102A] ring-[#02102A]'
                                : 'bg-[#02102A] text-white ring-white'
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                        </span>
                      </span>
                      <span
                        className={`pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.06em] uppercase shadow-sm ${
                          isSelected
                            ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white'
                            : slideDark
                              ? 'border-[#B5A191]/50 bg-[#02102A]/94 text-white'
                              : 'border-[#B5A191]/60 bg-white/95 text-[#02102A]'
                        }`}
                      >
                        {spot.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Subtle Target Floor Beacon Directly Under Active Pin */}
        <div
          ref={targetMarkerRef}
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[38px] z-10 h-3 w-18 -translate-x-1/2 rounded-full border border-[#B5A191] bg-[#B5A191]/30 transition-opacity duration-200 ${
            walkingToSpot || arrivedSpot ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* ===================================================================
            CONTINUOUS 60FPS VIDEO-GAME CHARACTER LAYER
            =================================================================== */}
        <div
          ref={charMoverRef}
          className="pointer-events-none absolute inset-x-0 bottom-[26px] z-20 sm:bottom-[30px]"
          style={{ transform: 'translate3d(24%, 0, 0)', willChange: 'transform' }}
        >
          <div className="inline-flex -translate-x-1/2 flex-col items-center">
            {/* Compact Live Character Caption / Visual Transformation Badge */}
            <div
              className={`mb-1 w-max max-w-[240px] border px-3 py-1 text-center text-[10px] font-medium tracking-[0.08em] uppercase shadow-sm ${
                arrivedSpot
                  ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white'
                  : isDarkScene
                    ? 'border-[#B5A191]/60 bg-[#02102A]/94 text-[#F8F5F0]'
                    : 'border-[#B5A191]/70 bg-white/96 text-[#02102A]'
              }`}
            >
              {arrivedSpot
                ? arrivedSpot.transformation
                : walkingToSpot
                  ? `Walking to ${walkingToSpot.label}…`
                  : activeStage.characterSpeech}
            </div>

            <div ref={charSpriteWrapRef} className="char-walking">
              <div ref={charFlipRef} style={{ transform: 'scaleX(1)' }}>
                {variant === 'wedding' ? (
                  <WeddingCoupleCharacter stage={stageIndex} isInspecting={Boolean(arrivedSpot)} />
                ) : variant === 'corporate' ? (
                  <CorporateAuditorCharacter
                    stage={stageIndex}
                    isInspecting={Boolean(arrivedSpot)}
                  />
                ) : (
                  <LadyInRedCharacter stage={stageIndex} isInspecting={Boolean(arrivedSpot)} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            TOP-LEFT STORY CARD OR ARRIVED PLAIN-ENGLISH PROOF SPOTLIGHT
            (Reveals AFTER character arrives beneath pin—never covers the walk!)
            =================================================================== */}
        <div className="pointer-events-none absolute top-4 left-4 z-30 max-w-[290px] sm:top-5 sm:left-5 sm:max-w-[345px]">
          {arrivedSpot ? (
            <div
              role="region"
              aria-label={`Spotlight: ${arrivedSpot.label}`}
              className="pointer-events-auto border-2 border-[#B5A191] bg-white p-4 text-[#02102A] shadow-xl sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#1E4D3B] uppercase">
                    {arrivedSpot.transformation}
                  </p>
                  <h4 className="mt-1 font-serif text-2xl leading-tight font-normal text-[#02102A]">
                    {arrivedSpot.label}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissSpotlight();
                  }}
                  aria-label="Close spotlight and resume strolling"
                  className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#B5A191]/60 text-[#02102A] hover:bg-[#02102A] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="tnum mt-2 inline-block border border-[#B5A191]/45 bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#8E7765]">
                {arrivedSpot.metric}
              </p>

              <p className="mt-2.5 text-xs leading-relaxed text-[#374151]">
                {arrivedSpot.plainEnglish}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#B5A191]/35 pt-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenHotspot(arrivedSpot.id);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#02102A] px-3.5 py-2 text-[10.5px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1E4D3B]"
                >
                  <span>Read Full Audited Proof</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissSpotlight();
                  }}
                  className="text-[10.5px] font-medium tracking-[0.1em] text-[#6B7280] uppercase hover:text-[#02102A]"
                >
                  Resume Walk
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`pointer-events-auto border px-4 py-3.5 shadow-sm sm:px-5 sm:py-4 ${
                isDarkScene
                  ? 'border-[#B5A191]/45 bg-[#02102A]/92 text-white'
                  : 'border-[#B5A191]/55 bg-white/95 text-[#02102A]'
              }`}
            >
              <p className="tnum text-[10px] font-medium tracking-[0.2em] text-[#B5A191] uppercase">
                Stage {activeStage.numeral} · {activeStage.shortLabel}
              </p>
              <h3 className="mt-1 font-serif text-xl leading-tight font-normal sm:text-2xl">
                {activeStage.headline}
              </h3>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isDarkScene ? 'text-[#D6DCE5]' : 'text-[#4B5563]'
                }`}
              >
                {activeStage.caption}
              </p>
            </div>
          )}
        </div>

        {/* Stage 2 Live Visual Standard Toggle */}
        {stageIndex === 1 && onScenarioChange && (
          <div className="absolute top-4 right-4 z-30 sm:top-5 sm:right-5">
            <div
              className={`border p-3 shadow-sm ${
                isDarkScene
                  ? 'border-[#B5A191]/50 bg-[#02102A]/94 text-white'
                  : 'border-[#B5A191]/60 bg-white/96 text-[#02102A]'
              }`}
            >
              <p className="mb-2 text-[9.5px] font-medium tracking-[0.2em] text-[#B5A191] uppercase">
                Live Scene Comparison
              </p>
              <div className="flex border border-[#B5A191]/50">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onScenarioChange('conventional');
                  }}
                  className={`px-3 py-1 text-[10.5px] font-medium tracking-[0.08em] uppercase transition-colors ${
                    !kempinskiActive
                      ? 'bg-[#02102A] text-white'
                      : isDarkScene
                        ? 'text-white/75 hover:text-white'
                        : 'text-[#4B5563] hover:text-[#02102A]'
                  }`}
                >
                  Traditional
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onScenarioChange('kempinski');
                  }}
                  className={`px-3 py-1 text-[10.5px] font-medium tracking-[0.08em] uppercase transition-colors ${
                    kempinskiActive
                      ? isWedding
                        ? 'bg-[#B5A191] text-[#02102A]'
                        : 'bg-[#1E4D3B] text-white'
                      : isDarkScene
                        ? 'text-white/75 hover:text-white'
                        : 'text-[#4B5563] hover:text-[#02102A]'
                  }`}
                >
                  {isWedding ? 'EarthCheck' : 'ISO 20121'}
                </button>
              </div>
              {liveDuringSummary && (
                <div className="tnum mt-2.5 grid grid-cols-2 gap-3 border-t border-[#B5A191]/30 pt-2 text-[11px]">
                  <div>
                    <span className="block text-[9px] tracking-[0.1em] uppercase opacity-65">
                      {kempinskiActive
                        ? liveDuringSummary.kempinski.aLabel
                        : liveDuringSummary.traditional.aLabel}
                    </span>
                    <span className="font-semibold">
                      {kempinskiActive
                        ? liveDuringSummary.kempinski.aVal
                        : liveDuringSummary.traditional.aVal}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] tracking-[0.1em] uppercase opacity-65">
                      {kempinskiActive
                        ? liveDuringSummary.kempinski.bLabel
                        : liveDuringSummary.traditional.bLabel}
                    </span>
                    <span
                      className={`font-semibold ${
                        isDarkScene ? 'text-[#E5C58A]' : 'text-[#1E4D3B]'
                      }`}
                    >
                      {kempinskiActive
                        ? liveDuringSummary.kempinski.bVal
                        : liveDuringSummary.traditional.bVal}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Editorial Hint & Stepper */}
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 z-20 flex items-center justify-between">
          <span
            className={`border px-3 py-1 text-[10px] font-medium tracking-[0.08em] uppercase ${
              isDarkScene
                ? 'border-[#B5A191]/40 bg-[#02102A]/85 text-white/85'
                : 'border-[#B5A191]/50 bg-white/90 text-[#02102A]/80'
            }`}
          >
            Click any + pin, floor spot, or practice below
          </span>

          <div className="pointer-events-auto flex items-center gap-1.5 border border-[#B5A191]/45 bg-[#02102A]/80 px-2.5 py-1.5">
            {stages.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                aria-label={`Jump to ${st.shortLabel}`}
                onClick={(e) => {
                  e.stopPropagation();
                  goToStage(idx as 0 | 1 | 2);
                }}
                className={`h-1.5 transition-[width,background-color] duration-200 ${
                  idx === stageIndex
                    ? 'w-7 bg-[#B5A191]'
                    : 'w-2 bg-white/45 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================================
          QUIET QUICK-TAP PRACTICE INDEX STRIP DIRECTLY BELOW THE STAGE
          (Effortless scanning on desktop & mobile—clicking walks the character!)
          ===================================================================== */}
      <div
        className={`mt-4 grid gap-3 ${
          activeStage.hotspots.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
        }`}
      >
        {activeStage.hotspots.map((spot, idx) => {
          const isSelected = selectedSpotId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleSelectHotspot(spot)}
              className={`group flex flex-col justify-between border p-4 text-left transition-colors duration-150 ${
                isSelected
                  ? 'border-[#02102A] bg-[#02102A] text-white'
                  : 'border-[#B5A191]/55 bg-white text-[#02102A] hover:border-[#02102A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`tnum text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      isSelected ? 'text-[#B5A191]' : 'text-[#1E4D3B]'
                    }`}
                  >
                    0{idx + 1} · {spot.transformation}
                  </span>
                  <span
                    className={`tnum text-[10px] font-medium ${
                      isSelected ? 'text-white/80' : 'text-[#8E7765]'
                    }`}
                  >
                    {spot.metric}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-xl font-normal">{spot.label}</p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isSelected ? 'text-white/80' : 'text-[#4B5563]'
                  }`}
                >
                  {spot.plainEnglish}
                </p>
              </div>
              <span
                className={`mt-3 inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase ${
                  isSelected ? 'text-[#B5A191]' : 'text-[#02102A] group-hover:text-[#1E4D3B]'
                }`}
              >
                <span>{isSelected ? 'Character Stationed Here' : 'Guide Character Here'}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
