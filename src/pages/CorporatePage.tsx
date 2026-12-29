import { useState } from 'react';
import {
  ShieldCheck,
  Copy,
  Check,
  Printer,
  FileText,
  Building2,
  Users,
  Utensils,
  CheckSquare,
} from 'lucide-react';
import {
  CALCULATOR_BENCHMARKS,
  CAPITOL_SINGAPORE_BENCHMARKS,
  GROUP_BENCHMARK_NOTE,
  PDF_ESG_BENCHMARKS,
  PORTFOLIO_DISCLAIMER,
  RFP_CLAUSE_TEXT,
  calculateEventImpact,
} from '../data/esgData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { DetailDrawer, type InsightDetail } from '../components/DetailDrawer';
import { StorybookCarousel, type StoryStageConfig } from '../components/StorybookCarousel';
import { triggerPrintDocument } from '../utils/printDocument';

interface CorporatePageProps {
  onOpenCorporateInquiry: (defaults: { guests: number; organization: string }) => void;
}

const CORPORATE_DETAILS: Record<string, InsightDetail> = {
  'venuecheck-iso': {
    id: 'venuecheck-iso',
    numeral: 'Pre-Event · i.',
    source: 'Kempinski ESG 2021 (p.109) & Oct 2024 · VenueCheck',
    title: 'VenueCheck ISO 20121 & Capitol SG Benchmarks',
    lead: '20 VenueCheck ISO 20121 event venues, 36 EarthCheck hotels (44%), and audited Capitol Singapore operational efficiency.',
    body: 'Clears enterprise procurement ESG vendor screening on day one. In Kempinski’s audited EarthCheck property data (p.109), The Capitol Kempinski Hotel Singapore achieved 341.5 MJ energy (−49% vs median), 475.8 L water (−32% vs median), and 1.4 L landfill per guest night.',
    deriveNote: 'Aligned to UN Global Compact, TCFD, SASB, ISSB, and Net Zero 2050 (Paris 1.5°C).',
    stats: [
      { value: '20', label: 'VenueCheck ISO 20121 venues' },
      { value: '36', label: 'EarthCheck properties (44%)' },
      { value: '341.5 MJ', label: 'Capitol SG energy (−49%)' },
      { value: '1.4 L', label: 'Capitol SG landfill / guest' },
    ],
    visual: {
      type: 'progress-ring',
      value: 44,
      suffix: '%',
      caption: '36 EarthCheck-certified hotels across global portfolio',
    },
  },
  eventcalculator: {
    id: 'eventcalculator',
    numeral: 'Pre-Event · ii.',
    source: 'MyEarthCheck 2024 & Kempinski ESG 2021 (p.4, p.78)',
    title: 'MyEarthCheck EventCalculator & Scope 3',
    lead: 'Pre-event and post-event carbon modeling covering ballroom energy, catering covers, and delegate nights—aligned to Net Zero 2050.',
    body: 'Enables corporate travel and sustainability committees to forecast Scope 3 Category 6 and conference footprints prior to contract lock, then reconcile audited actuals post-event.',
    stats: [
      { value: 'Scope 3', label: 'Board & CSRD readiness' },
      { value: '2050', label: 'Net Zero Paris 1.5°C target' },
      { value: '46.9 kg', label: 'Capitol SG Scope 1&2 / night' },
      { value: 'TCFD', label: 'Global disclosure alignment' },
    ],
  },
  'food-waste-roi': {
    id: 'food-waste-roi',
    numeral: 'During-Event · i.',
    source: 'Kempinski ESG Report 2021 (p.82–83) · 6-Hotel Pilot',
    title: '1,045% Net ROI & Smart Banquet Tracking',
    lead: '68% cut in food-waste value saved $63,000 across 38,000 covers ($1.66/cover) on a $5,500 annual investment—1,045% net ROI.',
    body: 'Proves to CFOs and procurement teams that active kitchen tracking strengthens banquet economics while preventing 780,000 kg CO₂-e annually (20.53 kg CO₂-e/cover; 65 tonnes/month/site).',
    deriveNote:
      'Formulas: $63,000 ÷ 38,000 covers = $1.66/cover · ($63,000 − $5,500) ÷ $5,500 = 1,045% net ROI.',
    stats: [
      { value: '1,045%', label: 'Audited pilot net ROI' },
      { value: '$1.66', label: 'Efficiency per cover' },
      { value: '68%', label: 'Food-waste value cut' },
      { value: '20.53 kg', label: 'CO₂-e avoided / cover' },
    ],
    visual: {
      type: 'comparison-bars',
      leftLabel: 'Conventional Banquet Waste',
      leftPct: 100,
      rightLabel: 'Kempinski Smart Tracking',
      rightPct: 32,
    },
  },
  'waste-landfill': {
    id: 'waste-landfill',
    numeral: 'During-Event · ii.',
    source: 'Kempinski 2024 ESG & 2021 ESG (p.72–73)',
    title: '34% Diverted, 3.9 L Floor & Hotel Optimizer',
    lead: '34% of operational waste recycled or composted in 2024, cutting landfill 47% YoY to 3.9 L/guest—paired with Hotel Optimizer telemetry.',
    body: 'FARNEK’s Hotel Optimizer tracks real-time energy and water efficiency against conference occupancy, complemented by Coffee Briques upcycling (4 → 12 hotels in 2025) and Linens for Life (12 kg CO₂ & 4,750 L water/kg).',
    stats: [
      { value: '34%', label: 'Waste recycled / composted' },
      { value: '3.9 L', label: 'Landfill / guest (−47% YoY)' },
      { value: '4 → 12', label: 'Coffee Briques hotels (2025)' },
      { value: '475.8 L', label: 'Capitol SG water (−32%)' },
    ],
    visual: {
      type: 'comparison-bars',
      leftLabel: '2023 Landfill Baseline',
      leftPct: 100,
      rightLabel: '2024 Floor (3.9 L · −47%)',
      rightPct: 53,
    },
  },
  'plastic-elimination': {
    id: 'plastic-elimination',
    numeral: 'During-Event · iii.',
    source: 'Kempinski ESG 2021 (p.19, p.25–26) & 2024',
    title: 'BRITA Glass Salons & 3.45M Plastics Avoided',
    lead: 'On-site BRITA filtered glass water carafes deliver up to 7× less carbon footprint, avoiding ~2 single-use plastics per delegate.',
    body: 'Builds on 3,452,070 pieces (15,339 kg) of single-use plastic eliminated in 2021, FSC wooden key cards saving 765 kg of plastic across 19 hotels, and 3,925 kg/yr diverted in 2024 (a 5.3× rise since 2021).',
    stats: [
      { value: '7× Less', label: 'Carbon via BRITA water' },
      { value: '3.45M', label: 'Plastic pieces eliminated (2021)' },
      { value: '3,925 kg', label: '2024 plastic diverted (5.3×)' },
      { value: '765 kg', label: 'Saved via FSC wood key cards' },
    ],
  },
  'supplier-integrity': {
    id: 'supplier-integrity',
    numeral: 'Post-Event · i.',
    source: 'Kempinski ESG 2021 (p.49–54, p.90–98) & 2024',
    title: 'Supply-Chain, ILO Labour & Pay Governance',
    lead: '97.3% Supplier Code compliance, 0 corruption incidents, ILO third-party labour audits, and a 0.98 global gender pay ratio.',
    body: 'Mitigates third-party vendor risk in enterprise ESG assurance (GRI, ISSB, CSRD). Backed by zero recruitment-fee standards, quarterly labour spot checks, an EU-compliant Speak Up whistleblowing channel, and 161,277 completed staff training courses (93% completion).',
    stats: [
      { value: '97.3%', label: 'Supplier Code signed' },
      { value: '0', label: 'Corruption incidents reported' },
      { value: '0.98', label: 'Global gender pay ratio' },
      { value: '81%', label: 'Local workforce (124 nations)' },
    ],
    visual: {
      type: 'progress-ring',
      value: 97,
      suffix: '%',
      caption: '97.3% supplier ethics compliance across contracted vendors',
    },
  },
  'social-value': {
    id: 'social-value',
    numeral: 'Post-Event · ii.',
    source: 'Kempinski ESG 2021 (p.56–63) & 2024 · Social Impact',
    title: 'Quantified Social Value (S in ESG)',
    lead: 'Soap for Hope (3,691 people / 22,097 bars), Linens for Life (9.71M L water saved), and BE Health ($3.29M raised).',
    body: 'Corporate room blocks and galas generate auditable social outcomes alongside environmental metrics—spanning hygiene distribution (10 → 15 hotels), artisan textile upcycling (6 → 15 hotels), and WHO-advised community health programs reaching 26,000+ people.',
    stats: [
      { value: '3,691', label: 'Soap for Hope people (2024)' },
      { value: '22,097', label: 'Soap bars distributed' },
      { value: '$3.29M', label: 'BE Health funds raised' },
      { value: '26,000+', label: 'People reached via BE Health' },
    ],
    visual: {
      type: 'growth-steps',
      from: 10,
      to: 15,
      unit: 'hotels',
      caption: 'Soap for Hope portfolio growth into 2025',
    },
  },
};

const CORPORATE_STORY_STAGES: [StoryStageConfig, StoryStageConfig, StoryStageConfig] = [
  {
    id: 'pre-event',
    numeral: '01',
    shortLabel: 'Pre-Event Audit',
    headline: 'Clear ESG vendor screening.',
    caption:
      'At Capitol Building’s neoclassical portico: our ESG auditor verifies independent ISO 20121 standards and pre-event carbon forecasts.',
    characterSpeech: 'Auditing ISO 20121 Credentials',
    hotspots: [
      {
        id: 'venuecheck-iso',
        label: 'ISO 20121 · 20 Venues',
        metric: '36 EarthCheck · −49% Capitol Energy',
        transformation: 'RFP Screening → Verified Standard',
        plainEnglish:
          'Third-party ISO 20121 event certification clears procurement checks on day one, backed by Capitol Singapore using nearly half the median hotel energy.',
        leftPct: 50,
        topPct: 22,
      },
      {
        id: 'eventcalculator',
        label: 'MyEarthCheck Scope 3',
        metric: 'Pre-Event Carbon · Net Zero 2050',
        transformation: 'Unmeasured Travel → Scope 3 Ready',
        plainEnglish:
          'Forecasts the indirect emissions (Scope 3) from ballroom power, meals, and delegate nights before contract lock—aligned to TCFD & ISSB disclosures.',
        leftPct: 78,
        topPct: 48,
      },
    ],
  },
  {
    id: 'during-event',
    numeral: '02',
    shortLabel: 'Salon Operations',
    headline: 'High-ROI plastic-free salons.',
    caption:
      'Inside the sunlit walnut salon: toggle Traditional vs ISO 20121 to compare BRITA crystal glass carafes, diversion metrics, and 1,045% ROI.',
    characterSpeech: 'Inspecting BRITA Carafes & ROI',
    hotspots: [
      {
        id: 'plastic-elimination',
        label: 'BRITA Glass Salons',
        metric: '7× Less CO₂ · 3.45M Plastics Cut',
        transformation: 'Plastic Bottles → Glass Carafes',
        plainEnglish:
          'On-site filtered glass water eliminates ~2 disposable plastics per delegate with up to 7× lower carbon footprint than bottled conference water.',
        leftPct: 28,
        topPct: 58,
      },
      {
        id: 'food-waste-roi',
        label: '1,045% Pilot Net ROI',
        metric: '$63k Saved on $5.5k · $1.66/cover',
        transformation: 'Food Waste → Commercial ROI',
        plainEnglish:
          'Smart kitchen tracking cut food-waste value by 68% across a 6-hotel pilot—proving to CFOs that green catering saves budget and 20.53 kg CO₂ per plate.',
        leftPct: 53,
        topPct: 46,
      },
      {
        id: 'waste-landfill',
        label: '34% Diverted · 3.9 L Floor',
        metric: '−47% YoY · Hotel Optimizer',
        transformation: 'Landfill → Circular Operations',
        plainEnglish:
          'Over a third of waste is recycled or composted—with spent coffee pressed into fuel briques and live building telemetry cutting energy & water waste.',
        leftPct: 77,
        topPct: 58,
      },
    ],
  },
  {
    id: 'post-event',
    numeral: '03',
    shortLabel: 'Board Brief',
    headline: 'Board-ready ESG assurance.',
    caption:
      'Overlooking St. Andrew’s Cathedral & Marina Bay at dusk: delivering explicit Scope 3 formulas, supplier ethics, and verified social impact.',
    characterSpeech: 'Presenting Board ESG Brief',
    hotspots: [
      {
        id: 'supplier-integrity',
        label: '97.3% Ethics · 0.98 Pay',
        metric: '0 Corruption · ILO Labour Audits',
        transformation: 'Vendor Risk → Audited Governance',
        plainEnglish:
          '97.3% supplier code compliance, zero corruption incidents, fair ILO labour checks, and near-parity 0.98 global pay ratio protect corporate audit trails.',
        leftPct: 28,
        topPct: 56,
      },
      {
        id: 'social-value',
        label: 'Soap & $3.29M Health',
        metric: '3,691 People · 26,000+ Reached',
        transformation: 'Room Blocks → S in ESG Value',
        plainEnglish:
          'Delegate stays connect directly to Soap for Hope (22,097 bars), Linens for Life (9.71M L water saved), and BE Health community screenings.',
        leftPct: 84,
        topPct: 48,
      },
    ],
  },
];

const CORPORATE_PRESETS = [
  { label: 'Board Retreat (60)', delegates: 60, meals: 2 },
  { label: 'Leadership Summit (250)', delegates: 250, meals: 3 },
  { label: 'Regional MICE (600)', delegates: 600, meals: 4 },
];

export function CorporatePage({ onOpenCorporateInquiry }: CorporatePageProps) {
  const [selectedDetail, setSelectedDetail] = useState<InsightDetail | null>(null);
  const [copiedRfp, setCopiedRfp] = useState(false);
  const [showRfpPreview, setShowRfpPreview] = useState(false);

  const [eventName, setEventName] = useState('APAC Sustainability & Capital Summit');
  const [companyName, setCompanyName] = useState('Straits Meridian Holdings');
  const [delegates, setDelegates] = useState(250);
  const [meals, setMeals] = useState(3);
  const [flowScenario, setFlowScenario] = useState<'conventional' | 'kempinski'>('kempinski');

  const impact = calculateEventImpact(delegates, meals);

  const openDetail = (id: string) => {
    const d = CORPORATE_DETAILS[id];
    if (d) setSelectedDetail(d);
  };

  const handleCopyRfpClause = async () => {
    try {
      await navigator.clipboard.writeText(RFP_CLAUSE_TEXT);
      setCopiedRfp(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = RFP_CLAUSE_TEXT;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedRfp(true);
    }
    window.setTimeout(() => setCopiedRfp(false), 2800);
  };

  const delegateFillPct = ((delegates - 50) / (1000 - 50)) * 100;
  const mealFillPct = ((meals - 1) / (5 - 1)) * 100;

  return (
    <div className="bg-white text-[#02102A]">
      {/* =====================================================================
          1. AUTHENTIC KEMPINSKI EXECUTIVE HERO — Gallery White, StellarBlue & Forest Seal
          ===================================================================== */}
      <section className="no-print border-b border-[#999FAA]/30 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <span className="eyebrow-rule justify-center text-[#1E4D3B]">
            Corporate Events, MICE &amp; ESG Procurement · Singapore
          </span>

          <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-normal text-[#02102A] sm:text-6xl lg:text-7xl">
            Sustainability your board can{' '}
            <em className="font-normal text-[#8E7765] italic">audit.</em>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#374151] sm:text-base">
            Executive five-star hospitality at The Capitol Kempinski Hotel Singapore backed by
            third-party ISO 20121 VenueCheck assurance, audited Scope 3 math, and 1,045% food-waste
            net ROI. Guide our ESG Auditor horizontally across every phase below.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 text-[11px] font-medium tracking-[0.08em] text-[#02102A] uppercase">
            {[
              'VenueCheck ISO 20121',
              '1,045% Pilot Net ROI',
              `Capitol SG: ${CAPITOL_SINGAPORE_BENCHMARKS.energyMjPerGuestNight} MJ (−49%)`,
              '97.3% Supplier Code',
            ].map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 border border-[#B5A191]/60 bg-[#FAF8F5] px-3.5 py-1.5"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#1E4D3B]" aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenCorporateInquiry({ guests: delegates, organization: companyName })}
              className="kempinski-btn-emerald"
            >
              Request ESG Proposal
            </button>
            <a href="#corporate-calculator" className="kempinski-btn-outline">
              Build Board ESG Brief
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CONTINUOUS VIDEO-GAME CORPORATE STORYBOOK — Animated ESG Auditor!
          ===================================================================== */}
      <section id="corporate-story" className="no-print border-b border-[#999FAA]/25 bg-[#F8F8F8] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <StorybookCarousel
            variant="corporate"
            stages={CORPORATE_STORY_STAGES}
            onOpenHotspot={openDetail}
            activeHotspotId={selectedDetail?.id ?? null}
            scenario={flowScenario}
            onScenarioChange={setFlowScenario}
            liveDuringSummary={{
              traditional: {
                aLabel: 'Landfill Est.',
                aVal: `${Math.round(impact.landfillBaselineLiters).toLocaleString()} L`,
                bLabel: 'Plastic Waste',
                bVal: `${impact.plasticsAvoided.toLocaleString()} items`,
              },
              kempinski: {
                aLabel: 'Cost Efficiency',
                aVal: `$${Math.round(impact.costEfficiencyUsd).toLocaleString()}`,
                bLabel: 'Scope 3 Saved',
                bVal: `${impact.co2AvoidedTonnes.toFixed(1)} t`,
              },
            }}
          />

          {/* 1-Click ISO 20121 / VenueCheck RFP Clause Procurement Strip */}
          <div className="mt-10 border border-[#B5A191]/60 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#1E4D3B] uppercase">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Ready-to-Paste Procurement Clause</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#02102A]">
                  ISO 20121 / VenueCheck RFP Language
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Insert standardized sustainable hospitality requirements directly into your
                  corporate RFP—covering MyEarthCheck Scope 3 disclosures, BRITA plastic-free salons
                  (7× less carbon), 34% waste diversion, and 97.3% supplier ethics.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyRfpClause}
                  className="kempinski-btn-emerald"
                >
                  {copiedRfp ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>RFP Clause Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy ISO 20121 / VenueCheck RFP Clause</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRfpPreview((prev) => !prev)}
                  aria-expanded={showRfpPreview}
                  className="kempinski-btn-outline"
                >
                  {showRfpPreview ? 'Hide Clause' : 'Inspect Clause'}
                </button>
              </div>
            </div>

            {showRfpPreview && (
              <pre className="mt-6 max-h-60 overflow-y-auto border border-[#B5A191]/40 bg-[#F8F8F8] p-5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#1F2937]">
                {RFP_CLAUSE_TEXT}
              </pre>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SCOPE 3 & ROI WORKBENCH + PRINTABLE BOARD-READY ESG EXECUTIVE BRIEF
          ===================================================================== */}
      <section id="corporate-calculator" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="no-print max-w-2xl">
            <span className="eyebrow-rule text-[#8E7765]">Scope 3 &amp; ROI Workbench</span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#02102A] sm:text-5xl">
              Generate your Board-Ready ESG Executive Brief.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Adjust delegate counts and catering breaks to model explicit Scope 3 carbon
              prevention, $1.66/cover catering efficiency (1,045% historical pilot net ROI), and
              print a crisp 1-page PDF dossier.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Executive Controls (Crisp Kempinski Architectural Stone Panel) */}
            <div className="no-print space-y-6 border border-[#B5A191]/60 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4 border-b border-[#B5A191]/35 pb-6">
                <div>
                  <label
                    htmlFor="brief-event-name"
                    className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#8E7765] uppercase"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Event Title</span>
                  </label>
                  <input
                    id="brief-event-name"
                    type="text"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="mt-2 w-full border border-[#B5A191]/60 bg-white px-3.5 py-2.5 text-sm text-[#02102A] focus:border-[#02102A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-company-name"
                    className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#8E7765] uppercase"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Organization / Company</span>
                  </label>
                  <input
                    id="brief-company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-2 w-full border border-[#B5A191]/60 bg-white px-3.5 py-2.5 text-sm text-[#02102A] focus:border-[#02102A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {CORPORATE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setDelegates(preset.delegates);
                      setMeals(preset.meals);
                    }}
                    className={`border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      delegates === preset.delegates && meals === preset.meals
                        ? 'border-[#02102A] bg-[#02102A] text-white'
                        : 'border-[#B5A191]/60 bg-white text-[#02102A] hover:border-[#02102A]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="corp-delegates-slider"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#02102A]"
                    >
                      <Users className="h-3.5 w-3.5 text-[#8E7765]" />
                      <span>Attendees / Delegates</span>
                    </label>
                    <span className="tnum font-serif text-3xl text-[#02102A]">
                      {delegates.toLocaleString()}
                    </span>
                  </div>
                  <input
                    id="corp-delegates-slider"
                    type="range"
                    min={50}
                    max={1000}
                    step={10}
                    value={delegates}
                    onChange={(e) => setDelegates(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #1E4D3B ${delegateFillPct}%, #E5DFD7 ${delegateFillPct}%)`,
                    }}
                    className="kinetic-slider mt-3 text-[#1E4D3B]"
                  />
                  <div className="tnum mt-2 flex justify-between text-[11px] text-[#6B7280]">
                    <span>50 delegates</span>
                    <span>1,000 delegates</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="corp-meals-slider"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#02102A]"
                    >
                      <Utensils className="h-3.5 w-3.5 text-[#8E7765]" />
                      <span>Catering Breaks &amp; Meals</span>
                    </label>
                    <span className="tnum font-serif text-3xl text-[#02102A]">{meals}</span>
                  </div>
                  <input
                    id="corp-meals-slider"
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={meals}
                    onChange={(e) => setMeals(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #1E4D3B ${mealFillPct}%, #E5DFD7 ${mealFillPct}%)`,
                    }}
                    className="kinetic-slider mt-3 text-[#1E4D3B]"
                  />
                  <p className="mt-2 text-xs text-[#4B5563]">
                    <span className="tnum font-semibold text-[#02102A]">
                      {impact.totalCovers.toLocaleString()}
                    </span>{' '}
                    total event covers modeled
                  </p>
                </div>
              </div>

              <div className="grid gap-3 border-t border-[#B5A191]/35 pt-5">
                <div className="border border-[#B5A191]/45 bg-white p-4">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#8E7765] uppercase">
                    Estimated Catering Efficiency
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#02102A]">
                    <AnimatedNumber
                      value={impact.costEfficiencyUsd}
                      format={(v) =>
                        `$${v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                      }
                    />
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    $1.66 per cover · 1,045% historical pilot net ROI
                  </p>
                </div>

                <div className="border border-[#B5A191]/45 bg-white p-4">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#1E4D3B] uppercase">
                    Scope 3 CO₂-e Prevented
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#02102A]">
                    <AnimatedNumber value={impact.co2AvoidedTonnes} format={(v) => v.toFixed(2)} />
                    <span className="ml-2 font-sans text-xs font-medium text-[#1E4D3B]">
                      tonnes CO₂-e
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    20.53 kg CO₂-e per cover ({Math.round(impact.co2AvoidedKg).toLocaleString()} kg)
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={triggerPrintDocument}
                  className="kempinski-btn-emerald w-full"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print or Save Board Brief as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCorporateInquiry({ guests: delegates, organization: companyName })}
                  className="kempinski-btn-outline w-full"
                >
                  Submit Simulated RFP Inquiry
                </button>
              </div>
            </div>

            {/* Right Live Printable Board-Ready ESG Executive Brief */}
            <div className="lg:col-span-7">
              <div className="print-document border-2 border-[#02102A] bg-white p-6 text-[#02102A] sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B5A191] pb-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1E4D3B] uppercase">
                      Board-Ready ESG Executive Brief
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#02102A] sm:text-4xl">
                      {eventName.trim() || 'Corporate Sustainability Briefing'}
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Prepared for:{' '}
                      <span className="font-semibold text-[#02102A]">
                        {companyName.trim() || 'Enterprise Procurement Committee'}
                      </span>{' '}
                      · The Capitol Kempinski Hotel Singapore
                    </p>
                  </div>

                  <div className="border border-[#B5A191]/55 bg-[#FAF8F5] px-4 py-2.5 text-right">
                    <span className="block text-[10px] font-medium tracking-[0.14em] text-[#8E7765] uppercase">
                      Modeled Scope
                    </span>
                    <span className="tnum block text-sm font-semibold text-[#02102A]">
                      {impact.guests.toLocaleString()} Delegates · {impact.totalCovers.toLocaleString()}{' '}
                      Covers
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  <div className="border border-[#B5A191]/45 bg-[#FAF8F5] p-4">
                    <span className="text-[11px] font-semibold tracking-[0.08em] text-[#1E4D3B] uppercase">
                      Estimated Catering Efficiency
                    </span>
                    <p className="tnum mt-1 font-serif text-3xl font-medium text-[#02102A]">
                      $
                      {impact.costEfficiencyUsd.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className="tnum mt-1 text-xs text-[#4B5563]">
                      $1.66/cover · 1,045% pilot net ROI · 68% cut
                    </p>
                  </div>

                  <div className="border border-[#B5A191]/45 bg-[#FAF8F5] p-4">
                    <span className="text-[11px] font-semibold tracking-[0.08em] text-[#1E4D3B] uppercase">
                      Avoided Carbon (Scope 3)
                    </span>
                    <p className="tnum mt-1 font-serif text-3xl font-medium text-[#02102A]">
                      {impact.co2AvoidedKg.toLocaleString(undefined, { maximumFractionDigits: 0 })} kg
                      CO₂-e
                    </p>
                    <p className="tnum mt-1 text-xs text-[#4B5563]">
                      {impact.co2AvoidedTonnes.toFixed(2)} metric tonnes · 20.53 kg/cover
                    </p>
                  </div>

                  <div className="border border-[#B5A191]/45 bg-[#FAF8F5] p-4">
                    <span className="text-[11px] font-semibold tracking-[0.08em] text-[#1E4D3B] uppercase">
                      Single-Use Plastics Avoided
                    </span>
                    <p className="tnum mt-1 font-serif text-3xl font-medium text-[#02102A]">
                      {impact.plasticsAvoided.toLocaleString()} items
                    </p>
                    <p className="tnum mt-1 text-xs text-[#4B5563]">
                      2 items/attendee · BRITA water (7× less carbon)
                    </p>
                  </div>

                  <div className="border border-[#B5A191]/45 bg-[#FAF8F5] p-4">
                    <span className="text-[11px] font-semibold tracking-[0.08em] text-[#1E4D3B] uppercase">
                      Operational Landfill Floor
                    </span>
                    <p className="tnum mt-1 font-serif text-3xl font-medium text-[#02102A]">
                      {Math.round(impact.landfillKempinskiLiters).toLocaleString()} L landfill
                    </p>
                    <p className="tnum mt-1 text-xs text-[#4B5563]">
                      3.9 L/guest group (−47% YoY) · 1.4 L Capitol SG
                    </p>
                  </div>
                </div>

                <div className="mt-6 border border-[#B5A191]/40 bg-white p-4">
                  <p className="text-xs font-semibold text-[#02102A]">
                    Audited Calculation Methodology (Kempinski ESG 2021 &amp; 2024)
                  </p>
                  <ul className="tnum mt-2 space-y-1.5 text-xs leading-relaxed text-[#374151]">
                    <li>
                      <strong className="text-[#02102A]">Cost Efficiency:</strong> $1.66 × (
                      {impact.guests.toLocaleString()} delegates × {impact.moments} meals) — 2019
                      6-hotel pilot ($63,000 saved on $5,500 investment / 38,000 covers; 1,045% net
                      ROI).
                    </li>
                    <li>
                      <strong className="text-[#02102A]">Carbon Prevented:</strong> 20.53 kg CO₂-e ×{' '}
                      {impact.totalCovers.toLocaleString()} covers — 780,000 kg CO₂-e/yr (65
                      t/mo/site) ÷ 38,000 covers.
                    </li>
                    <li>
                      <strong className="text-[#02102A]">Capitol SG Property Baseline (p.109):</strong>{' '}
                      {CAPITOL_SINGAPORE_BENCHMARKS.energyMjPerGuestNight} MJ energy (−49%),{' '}
                      {CAPITOL_SINGAPORE_BENCHMARKS.waterLitersPerGuestNight} L water (−32%),{' '}
                      {CAPITOL_SINGAPORE_BENCHMARKS.landfillLitersPerGuestNight} L landfill/guest
                      night.
                    </li>
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#02102A]">
                    Governance &amp; ESG Compliance Checklist
                  </p>
                  <div className="mt-2.5 grid gap-2 text-xs text-[#374151] sm:grid-cols-2">
                    {[
                      `VenueCheck ISO 20121 (${CALCULATOR_BENCHMARKS.venueCheckCertifiedVenues} venues, Oct 2024)`,
                      `EarthCheck Certified (${CALCULATOR_BENCHMARKS.earthCheckCertifiedProperties} properties · ${CALCULATOR_BENCHMARKS.earthCheckPortfolioPct}%)`,
                      `Supplier Code (${CALCULATOR_BENCHMARKS.supplierCodeOfConductPct}% signed · ${PDF_ESG_BENCHMARKS.corruptionIncidents2021} corruption incidents)`,
                      `Workforce & Pay (${CALCULATOR_BENCHMARKS.localWorkforcePct}% local · ${PDF_ESG_BENCHMARKS.genderPayRatio} pay ratio)`,
                      `Soap for Hope (${CALCULATOR_BENCHMARKS.soapForHopePeopleSupported2024.toLocaleString()} people · ${CALCULATOR_BENCHMARKS.soapForHopeBarsDistributed2024.toLocaleString()} bars)`,
                      `Circular Ops: Coffee Briques (4→12) & Linens for Life (12 kg CO₂ / 4,750 L/kg)`,
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4D3B]" />
                        <span className="tnum text-[11px] leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#B5A191]/40 pt-4 text-[10px] leading-relaxed text-[#6B7280]">
                  <p>{GROUP_BENCHMARK_NOTE}</p>
                  <p className="mt-1">{PORTFOLIO_DISCLAIMER}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DetailDrawer
        detail={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        theme="corporate"
      />
    </div>
  );
}
