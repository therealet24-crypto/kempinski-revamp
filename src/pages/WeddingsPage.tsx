import { useState } from 'react';
import { Award, Heart, Calendar, Users, Utensils, Printer, ArrowDown } from 'lucide-react';
import {
  CALCULATOR_BENCHMARKS,
  CAPITOL_SINGAPORE_BENCHMARKS,
  GROUP_BENCHMARK_NOTE,
  PORTFOLIO_DISCLAIMER,
  calculateEventImpact,
} from '../data/esgData';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { DetailDrawer, type InsightDetail } from '../components/DetailDrawer';
import { StorybookCarousel, type StoryStageConfig } from '../components/StorybookCarousel';
import { triggerPrintDocument } from '../utils/printDocument';

interface WeddingsPageProps {
  onOpenWeddingInquiry: (defaults: { guests: number; coupleNames: string }) => void;
}

const WEDDING_DETAILS: Record<string, InsightDetail> = {
  venuecheck: {
    id: 'venuecheck',
    numeral: 'Pre-Event · i.',
    source: 'Kempinski ESG Report 2021 (p.109) & Oct 2024',
    title: 'VenueCheck ISO 20121 & Capitol Singapore Proof',
    lead: 'Choose a venue that has proven it: 20 VenueCheck ISO 20121 venues, 36 EarthCheck hotels, and audited Singapore property efficiency.',
    body: 'VenueCheck guarantees documented sustainability policies and audited event management systems before you book. In Kempinski’s audited EarthCheck disclosure (p.109), The Capitol Kempinski Hotel Singapore recorded 1.4 L landfill, 475.8 L potable water (−32% vs median), and 341.5 MJ energy (−49% vs median) per guest night.',
    deriveNote: 'Ask for EarthCheck Silver+ benchmarking during your Capitol Kempinski Singapore viewing.',
    stats: [
      { value: '20', label: 'VenueCheck ISO 20121 venues' },
      { value: '36', label: 'EarthCheck properties (44%)' },
      { value: '1.4 L', label: 'Capitol SG landfill / guest night' },
      { value: '−49%', label: 'Capitol SG energy vs median' },
    ],
    visual: {
      type: 'progress-ring',
      value: 44,
      suffix: '%',
      caption: 'Portfolio certified under independent EarthCheck standards',
    },
  },
  'cage-free': {
    id: 'cage-free',
    numeral: 'Pre-Event · ii.',
    source: 'Kempinski 2021 (p.28) & 2024 ESG · Ethical Catering',
    title: 'Cage-Free Culinary Pledge',
    lead: '71% of European benchmark properties serve 100% cage-free eggs, anchoring Kempinski’s global 100% ethical sourcing goal.',
    body: 'Thoughtful sourcing shapes every banquet menu, pastry tier, and morning-after brunch. During your private menu tasting, chefs pair seasonal regional produce with ethical animal-welfare sourcing standards.',
    deriveNote: 'Reported transparently as a Kempinski Group benchmark for Singapore wedding consultations.',
    stats: [
      { value: '71%', label: 'Leading regional benchmark' },
      { value: '100%', label: 'Global cage-free goal' },
    ],
    visual: {
      type: 'progress-ring',
      value: 71,
      suffix: '%',
      caption: 'Cage-free coverage achieved in leading benchmark portfolio',
    },
  },
  'local-sourcing': {
    id: 'local-sourcing',
    numeral: 'Pre-Event · iii.',
    source: 'Kempinski ESG 2021 (p.26–27) & 2024 · Craft',
    title: 'Local Craft, FSC Wood Keys & Green Artefacts',
    lead: '81% of the workforce is local and 97.3% of suppliers sign the Supplier Code—paired with FSC wooden key cards and local room artefacts.',
    body: 'Even quiet guestroom touches reflect thoughtful craft: FSC-certified wooden key cards across 19 hotels avoided 765 kg of plastic, while handcrafted local Green Linen Artefacts let wedding-block guests opt in to linen conservation.',
    stats: [
      { value: '81%', label: 'Local hospitality workforce' },
      { value: '97.3%', label: 'Supplier Code signed' },
      { value: '765 kg', label: 'Plastic saved via FSC wood keys' },
      { value: '19', label: 'Hotels with wooden key cards' },
    ],
    visual: {
      type: 'progress-ring',
      value: 81,
      suffix: '%',
      caption: 'Local staff and culinary artisans supporting your celebration',
    },
  },
  'food-waste': {
    id: 'food-waste',
    numeral: 'During-Event · i.',
    source: 'Kempinski 2024 ESG & 2019 6-Hotel Pilot (p.82)',
    title: 'Smart Kitchen Waste Prevention',
    lead: '34% of waste is recycled or composted and landfill fell 47% YoY to 3.9 L per guest—backed by a 68% pilot cut in food-waste value.',
    body: 'Kitchen teams weigh and track trim and surplus in real time, saving $63,000 across 38,000 covers ($1.66/cover efficiency) on a $5,500 annual investment while preserving abundant five-star gastronomy.',
    deriveNote: 'Calculator formula: $63,000 ÷ 38,000 covers = $1.66 efficiency per cover.',
    stats: [
      { value: '34%', label: 'Recycled / composted (2024)' },
      { value: '3.9 L', label: 'Landfill / guest (−47% YoY)' },
      { value: '68%', label: 'Food-waste value cut' },
      { value: '$1.66', label: 'Efficiency per cover' },
    ],
    visual: {
      type: 'comparison-bars',
      leftLabel: 'Traditional Banquet Waste',
      leftPct: 100,
      rightLabel: 'Kempinski EarthCheck',
      rightPct: 32,
    },
  },
  'coffee-briques': {
    id: 'coffee-briques',
    numeral: 'During-Event · ii.',
    source: 'Kempinski 2024 ESG (p.17) · Coffee Briques',
    title: 'Coffee Briques Eco-Fuel',
    lead: 'Espresso and banquet coffee grounds are compressed into clean-burning biomass briquettes instead of going to landfill.',
    body: 'From tea-ceremony refreshments to post-dinner espresso service, organic grounds are upcycled into renewable fuel—scaling 3× from 4 hotels in 2024 to 12 in 2025.',
    stats: [
      { value: '4', label: 'Active hotels (2024)' },
      { value: '12', label: 'Target hotels (2025)' },
    ],
    visual: {
      type: 'growth-steps',
      from: 4,
      to: 12,
      unit: 'hotels',
      caption: '3× Coffee Briques expansion into 2025',
    },
  },
  'carbon-story': {
    id: 'carbon-story',
    numeral: 'During-Event · iii.',
    source: 'Kempinski ESG 2021 (p.19, p.25, p.82) & 2024',
    title: 'Reception Carbon & BRITA Glass Water',
    lead: 'Preventing food waste avoids 20.53 kg CO₂-e per cover, while BRITA on-site filtered glass water cuts water carbon up to 7×.',
    body: 'Derived from 780,000 kg CO₂-e prevented annually (65 tonnes/month/site) across 38,000 covers. Combined with BRITA glass carafes and zero single-use plastics (3.45M plastic pieces eliminated in 2021; 3,925 kg/yr diverted in 2024, a 5.3× rise), your reception builds a carbon story worth sharing.',
    deriveNote: 'Formula: 780,000 kg CO₂-e ÷ 38,000 covers = 20.53 kg CO₂-e avoided per cover.',
    stats: [
      { value: '20.53 kg', label: 'CO₂-e avoided / cover' },
      { value: '7× Less', label: 'Carbon via BRITA water' },
      { value: '3.45M', label: 'Plastics eliminated (2021)' },
      { value: '3,925 kg', label: '2024 plastic diverted (5.3×)' },
    ],
    visual: {
      type: 'comparison-bars',
      leftLabel: 'Baseline Banquet Carbon',
      leftPct: 100,
      rightLabel: 'EarthCheck Tracked',
      rightPct: 26,
    },
  },
  'soap-for-hope': {
    id: 'soap-for-hope',
    numeral: 'Post-Event · i.',
    source: 'Kempinski 2021 (p.21) & 2024 ESG · Soap for Hope',
    title: 'Soap for Hope Community Hygiene',
    lead: '3,691 people supported and 22,097 reprocessed soap bars distributed in 2024.',
    body: 'Gently used guestroom soaps from your wedding weekend and room block are cold-processed with Diversey into fresh bars for underserved communities—expanding from 10 active hotels in 2024 to 15 in 2025.',
    stats: [
      { value: '3,691', label: 'People supported (2024)' },
      { value: '22,097', label: 'Soap bars distributed' },
    ],
    visual: {
      type: 'growth-steps',
      from: 10,
      to: 15,
      unit: 'hotels',
      caption: 'Soap for Hope rollout into 2025',
    },
  },
  'linens-for-life': {
    id: 'linens-for-life',
    numeral: 'Post-Event · ii.',
    source: 'Kempinski 2021 (p.56–57) & 2024 ESG · Linens for Life',
    title: 'Linens for Life & Local Artisans',
    lead: '12 kg CO₂ and 4,750 L of fresh water saved per kg of new linen avoided—over 2 tonnes diverted into 81,800+ items.',
    body: 'Retired table linens and suite fabrics are upcycled by local community artisans into durable bags, uniforms, and household goods—already saving 9.71 million litres of water and 24.5 tonnes CO₂, scaling from 6 hotels in 2024 to 15 in 2025.',
    stats: [
      { value: '4,750 L', label: 'Water saved / kg linen' },
      { value: '12 kg', label: 'CO₂ saved / kg linen' },
      { value: '9.71M L', label: 'Water saved (81,800+ items)' },
      { value: '6 → 15', label: 'Hotels expanding in 2025' },
    ],
    visual: {
      type: 'growth-steps',
      from: 6,
      to: 15,
      unit: 'hotels',
      caption: 'Linens for Life expansion into 2025',
    },
  },
  'wedding-keepsake-info': {
    id: 'wedding-keepsake-info',
    numeral: 'Post-Event · iii.',
    source: 'Kempinski ESG 2021 (p.60–63) · BE Health & Keepsake',
    title: 'BE Health & Your Shareable Keepsake',
    lead: 'Close your celebration with a verified sustainability certificate alongside Kempinski’s $3.29M BE Health community legacy.',
    body: 'Every Kempinski property champions local health outreach through BE Health (26,000+ people reached, 5,400+ screenings). Personalize the calculator below with your names and wedding date to save a crisp 1-page PDF keepsake for guests.',
    stats: [
      { value: '$3.29M', label: 'BE Health raised' },
      { value: '26,000+', label: 'People reached globally' },
      { value: '1-Page', label: 'Print-ready PDF keepsake' },
      { value: 'Audited', label: '2021 & 2024 ESG formulas' },
    ],
  },
};

const WEDDING_STORY_STAGES: [StoryStageConfig, StoryStageConfig, StoryStageConfig] = [
  {
    id: 'pre-event',
    numeral: '01',
    shortLabel: 'Pre-Event',
    headline: 'Before you say “I do.”',
    caption:
      'Touring the sunlit botanical conservatory—where verified green certification, cage-free tasting menus, and local craft begin.',
    characterSpeech: 'Touring the Sunlit Conservatory',
    hotspots: [
      {
        id: 'venuecheck',
        label: 'VenueCheck ISO',
        metric: '20 Venues · 1.4 L Capitol SG',
        transformation: 'Green Promises → Audited Venue',
        plainEnglish:
          'Independent inspectors verify our event sustainability before you sign—and Capitol Singapore keeps landfill to ~1 water bottle per guest night.',
        leftPct: 52,
        topPct: 24,
      },
      {
        id: 'cage-free',
        label: 'Cage-Free Tasting',
        metric: '71% Benchmark · 100% Goal',
        transformation: 'Standard Eggs → Ethical Sourcing',
        plainEnglish:
          'During menu tasting, chefs pair seasonal local produce with our global move toward 100% cage-free culinary ingredients.',
        leftPct: 68,
        topPct: 60,
      },
      {
        id: 'local-sourcing',
        label: 'FSC Wood & Craft',
        metric: '81% Local · 765 kg Wood Keys',
        transformation: 'Plastic Keycards → FSC Wood',
        plainEnglish:
          '81% of our hospitality team is local, while wooden guestroom key cards and artisan linen cards cut single-use plastic across your room block.',
        leftPct: 84,
        topPct: 40,
      },
    ],
  },
  {
    id: 'during-event',
    numeral: '02',
    shortLabel: 'At the Altar',
    headline: 'Toasting beneath the chandeliers.',
    caption:
      'At the floral altar & candlelit banquet: flip Live Scene Comparison to see BRITA crystal carafes and smart kitchen tracking transform the hall.',
    characterSpeech: 'Toasting at the Floral Altar!',
    hotspots: [
      {
        id: 'carbon-story',
        label: 'BRITA Glass Water',
        metric: '7× Less CO₂ · 20.53 kg / plate',
        transformation: 'Plastic Bottles → Crystal Carafes',
        plainEnglish:
          'Chilled water filtered on-site in glass carafes cuts water carbon up to 7× and keeps single-use bottles completely off your banquet tables.',
        leftPct: 22,
        topPct: 60,
      },
      {
        id: 'food-waste',
        label: '68% Food-Waste Cut',
        metric: '$1.66 / cover · 34% Diverted',
        transformation: 'Banquet Surplus → Measured Care',
        plainEnglish:
          'Chefs track trim and portion flow in real time, cutting food-waste value by 68% so more of your wedding budget goes into celebration, not landfill.',
        leftPct: 79,
        topPct: 56,
      },
      {
        id: 'coffee-briques',
        label: 'Coffee Briques',
        metric: 'Scaling 4 → 12 Hotels (2025)',
        transformation: 'Espresso Grounds → Eco-Fuel',
        plainEnglish:
          'Coffee grounds from your tea ceremony, reception espresso bar, and brunch are compressed into clean-burning fuel briquettes.',
        leftPct: 86,
        topPct: 36,
      },
    ],
  },
  {
    id: 'post-event',
    numeral: '03',
    shortLabel: 'After the Dance',
    headline: 'A love story that gives back.',
    caption:
      'Stepping out into golden hour with your Wedding Sustainability Keepsake while suite soaps and banquet linens support local families.',
    characterSpeech: 'Carrying Our Keepsake Legacy',
    hotspots: [
      {
        id: 'soap-for-hope',
        label: 'Soap for Hope',
        metric: '3,691 People · 22,097 Bars',
        transformation: 'Guest Soaps → Community Hygiene',
        plainEnglish:
          'Lightly used soaps from your wedding room block are cold-processed into fresh bars and distributed to underserved communities.',
        leftPct: 21,
        topPct: 58,
      },
      {
        id: 'linens-for-life',
        label: 'Linens for Life',
        metric: '4,750 L Water & 12 kg CO₂ / kg',
        transformation: 'Banquet Linens → Local Artisans',
        plainEnglish:
          'Retired table linens are sewn into new goods by local artisans—saving 4,750 litres of fresh water for every kilogram of linen repurposed.',
        leftPct: 52,
        topPct: 34,
      },
      {
        id: 'wedding-keepsake-info',
        label: 'BE Health & Keepsake',
        metric: '$3.29M Raised · 1-Page PDF',
        transformation: 'Your Wedding → Shareable Proof',
        plainEnglish:
          'Print your personalized 1-page sustainability keepsake below to share on your wedding website or thank-you cards.',
        leftPct: 84,
        topPct: 44,
      },
    ],
  },
];

const GUEST_PRESETS = [
  { label: 'Intimate (80)', guests: 80, moments: 2 },
  { label: 'Classic (180)', guests: 180, moments: 3 },
  { label: 'Grand Ballroom (350)', guests: 350, moments: 4 },
];

export function WeddingsPage({ onOpenWeddingInquiry }: WeddingsPageProps) {
  const [selectedDetail, setSelectedDetail] = useState<InsightDetail | null>(null);
  const [coupleNames, setCoupleNames] = useState('Clara & Julian');
  const [weddingDate, setWeddingDate] = useState('2026-10-18');
  const [guests, setGuests] = useState(180);
  const [moments, setMoments] = useState(3);
  const [flowScenario, setFlowScenario] = useState<'conventional' | 'kempinski'>('kempinski');

  const impact = calculateEventImpact(guests, moments);

  const openDetail = (id: string) => {
    const d = WEDDING_DETAILS[id];
    if (d) setSelectedDetail(d);
  };

  const formattedDate = (() => {
    if (!weddingDate) return 'Autumn 2026';
    const parsed = new Date(`${weddingDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return weddingDate;
    return parsed.toLocaleDateString('en-SG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  })();

  const guestFillPct = ((guests - 50) / (1000 - 50)) * 100;
  const momentFillPct = ((moments - 1) / (5 - 1)) * 100;

  return (
    <div className="bg-[#FDF6F0] text-[#2D1824]">
      {/* =====================================================================
          HERO: Warm Romantic Intro + Audited Proof Chips
          ===================================================================== */}
      <section
        className="no-print border-b border-[#C39A6B]/25 py-12 lg:py-16"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 0%, rgba(232,134,140,0.22), transparent 64%), linear-gradient(180deg, #FFF9F5 0%, #FDF4EC 100%)',
        }}
      >
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <span className="eyebrow-rule justify-center text-[#B5656C]">
            Sustainable Weddings · The Capitol Kempinski Hotel Singapore
          </span>

          <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-medium text-[#2D1824] sm:text-6xl lg:text-7xl">
            A love story the earth can <em className="font-normal text-[#C67478] italic">toast</em>{' '}
            to.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#573E4B] sm:text-base">
            Watch our bride and groom stroll through every chapter of your day—click any{' '}
            <strong className="font-medium text-[#2D1824]">+</strong> marker to guide them right
            beneath it, or swipe horizontally from conservatory to altar and golden-hour courtyard.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-medium tracking-[0.08em] text-[#4D3442] uppercase">
            {[
              'VenueCheck ISO 20121',
              `Capitol SG: ${CAPITOL_SINGAPORE_BENCHMARKS.landfillLitersPerGuestNight} L Landfill`,
              'BRITA Glass Water (7× Less CO₂)',
              '81% Local Craft & Staff',
            ].map((cred) => (
              <span
                key={cred}
                className="inline-flex items-center gap-2 border border-[#B5A191]/65 bg-white px-3.5 py-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97B82]" aria-hidden="true" />
                {cred}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SWIPEABLE HORIZONTAL WEDDING STORYBOOK — Animated Bride & Groom!
          ===================================================================== */}
      <section id="wedding-story" className="no-print border-b border-[#C39A6B]/25 bg-[#FAF0E8] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <StorybookCarousel
            variant="wedding"
            stages={WEDDING_STORY_STAGES}
            onOpenHotspot={openDetail}
            activeHotspotId={selectedDetail?.id ?? null}
            scenario={flowScenario}
            onScenarioChange={setFlowScenario}
            liveDuringSummary={{
              traditional: {
                aLabel: 'Landfill Est.',
                aVal: `${Math.round(impact.landfillBaselineLiters).toLocaleString()} L`,
                bLabel: 'Plastics Used',
                bVal: `${impact.plasticsAvoided.toLocaleString()} items`,
              },
              kempinski: {
                aLabel: 'Landfill Floor',
                aVal: `${Math.round(impact.landfillKempinskiLiters).toLocaleString()} L`,
                bLabel: 'CO₂-e Saved',
                bVal: `${impact.co2AvoidedTonnes.toFixed(1)} t`,
              },
            }}
          />

          <div className="mt-7 flex justify-center">
            <a
              href="#wedding-keepsake"
              className="inline-flex items-center gap-2 border border-[#2D1824] bg-[#2D1824] px-7 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors duration-150 hover:bg-[#472538]"
            >
              <span>Personalize Your Keepsake Certificate</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CALCULATOR & PRINTABLE WEDDING SUSTAINABILITY KEEPSAKE CERTIFICATE
          ===================================================================== */}
      <section id="wedding-keepsake" className="bg-[#1F0E19] py-16 text-[#FAF7F2] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="no-print max-w-2xl">
            <span className="eyebrow-rule text-[#E8B888]">Your Day · Your Numbers</span>
            <h2 className="mt-3 font-serif text-4xl font-medium text-white sm:text-5xl">
              Personalize your Wedding Sustainability Keepsake.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Adjust your guest count and catering moments—every number updates live from
              Kempinski’s audited pilot benchmarks and prints as a crisp 1-page PDF keepsake.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Controls */}
            <div className="no-print surface-plum space-y-6 rounded-2xl p-6 sm:p-8 lg:col-span-5">
              <div className="grid gap-4 border-b border-white/12 pb-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="keepsake-couple"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#E8B888]"
                  >
                    <Heart className="h-3.5 w-3.5 text-[#F4A8AA]" />
                    <span>Couple Names</span>
                  </label>
                  <input
                    id="keepsake-couple"
                    type="text"
                    value={coupleNames}
                    onChange={(e) => setCoupleNames(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.08] px-3.5 py-2.5 text-sm text-white focus:border-[#E8B888] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="keepsake-date"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#E8B888]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Wedding Date</span>
                  </label>
                  <input
                    id="keepsake-date"
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.08] px-3.5 py-2.5 text-sm text-white focus:border-[#E8B888] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {GUEST_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setGuests(preset.guests);
                      setMoments(preset.moments);
                    }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      guests === preset.guests && moments === preset.moments
                        ? 'border-[#E8B888] bg-[#C8A46B] text-[#1D0F17]'
                        : 'border-white/15 bg-white/[0.05] text-white/80 hover:border-[#E8B888]/50'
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
                      htmlFor="wedding-guests-slider"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/85"
                    >
                      <Users className="h-3.5 w-3.5 text-[#E8B888]" />
                      <span>Invited Guests</span>
                    </label>
                    <span className="tnum font-serif text-3xl text-[#E8B888]">
                      {guests.toLocaleString()}
                    </span>
                  </div>
                  <input
                    id="wedding-guests-slider"
                    type="range"
                    min={50}
                    max={1000}
                    step={10}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #E27D84 ${guestFillPct}%, rgba(255,255,255,0.18) ${guestFillPct}%)`,
                    }}
                    className="kinetic-slider mt-3 text-[#E8B888]"
                  />
                  <div className="tnum mt-2 flex justify-between text-[11px] text-white/50">
                    <span>50 guests</span>
                    <span>1,000 guests</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="wedding-moments-slider"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/85"
                    >
                      <Utensils className="h-3.5 w-3.5 text-[#E8B888]" />
                      <span>Catering Moments</span>
                    </label>
                    <span className="tnum font-serif text-3xl text-[#E8B888]">{moments}</span>
                  </div>
                  <input
                    id="wedding-moments-slider"
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={moments}
                    onChange={(e) => setMoments(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #E27D84 ${momentFillPct}%, rgba(255,255,255,0.18) ${momentFillPct}%)`,
                    }}
                    className="kinetic-slider mt-3 text-[#E8B888]"
                  />
                  <p className="mt-2 text-xs text-white/60">
                    <span className="tnum font-semibold text-white">
                      {impact.totalCovers.toLocaleString()}
                    </span>{' '}
                    total plated &amp; reception covers
                  </p>
                </div>
              </div>

              <div className="grid gap-3 border-t border-white/12 pt-5">
                <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="text-xs text-[#E8B888]">Estimated Catering Efficiency</p>
                  <p className="mt-1 font-serif text-3xl text-white">
                    <AnimatedNumber
                      value={impact.costEfficiencyUsd}
                      format={(v) => `$${Math.round(v).toLocaleString()}`}
                    />
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    $1.66 per cover (68% pilot cut in food-waste value)
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="text-xs text-[#E8B888]">Estimated CO₂-e Prevented</p>
                  <p className="mt-1 font-serif text-3xl text-white">
                    <AnimatedNumber
                      value={impact.co2AvoidedTonnes}
                      format={(v) => v.toFixed(2)}
                    />
                    <span className="ml-2 font-sans text-xs font-medium text-[#E8B888]">
                      tonnes CO₂-e
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    20.53 kg CO₂-e per cover (65 tonnes/month/site benchmark)
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="text-xs text-[#E8B888]">Single-Use Plastics Avoided</p>
                  <p className="mt-1 font-serif text-3xl text-white">
                    <AnimatedNumber
                      value={impact.plasticsAvoided}
                      format={(v) => Math.round(v).toLocaleString()}
                    />
                    <span className="ml-2 font-sans text-xs font-medium text-[#E8B888]">items</span>
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    2 items per guest · BRITA glass water (7× less carbon)
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={triggerPrintDocument}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C8A46B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#1D0F17] uppercase transition-colors duration-150 hover:bg-[#D7B57E]"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print or Save Keepsake as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWeddingInquiry({ guests, coupleNames })}
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#E8B888]/45 px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors duration-150 hover:bg-white/10"
                >
                  Book a Private Viewing
                </button>
              </div>
            </div>

            {/* Right Printable Wedding Sustainability Keepsake Certificate */}
            <div className="lg:col-span-7">
              <div className="print-document rounded-2xl border-2 border-[#C39A6B]/70 bg-[#FFFDFB] p-6 text-[#2D1824] shadow-2xl sm:p-10">
                <div className="rounded-xl border border-[#C39A6B]/35 p-5 sm:p-8">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#8F653A] uppercase">
                      <Award className="h-4 w-4" />
                      <span>The Capitol Kempinski Hotel Singapore</span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B505E]">
                      Purposefully Served — Wedding Sustainability Keepsake
                    </p>
                    <div className="mx-auto my-5 h-px w-24 bg-[#C39A6B]/60" />

                    <p className="text-xs italic text-[#6B505E]">In celebration of the union of</p>
                    <h3 className="mt-2 font-serif text-4xl font-medium text-[#2D1824] sm:text-5xl">
                      {coupleNames.trim() || 'Your Celebration'}
                    </h3>
                    <p className="tnum mt-2 text-xs font-medium tracking-[0.14em] text-[#8F653A] uppercase">
                      {formattedDate} · {impact.guests.toLocaleString()} Guests · {impact.moments}{' '}
                      Catering Moments
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 border-y border-[#2D1824]/12 py-6 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#C39A6B]/25 bg-[#FBF5EF] p-4">
                      <p className="text-xs font-medium text-[#8F653A]">CO₂-e Prevented</p>
                      <p className="tnum mt-1 font-serif text-3xl font-semibold text-[#2D1824]">
                        {impact.co2AvoidedKg.toLocaleString(undefined, { maximumFractionDigits: 0 })}{' '}
                        kg
                      </p>
                      <p className="tnum mt-1 text-xs text-[#5C4551]">
                        {impact.co2AvoidedTonnes.toFixed(2)} tonnes (20.53 kg/cover)
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C39A6B]/25 bg-[#FBF5EF] p-4">
                      <p className="text-xs font-medium text-[#8F653A]">Catering Efficiency</p>
                      <p className="tnum mt-1 font-serif text-3xl font-semibold text-[#2D1824]">
                        $
                        {impact.costEfficiencyUsd.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}
                      </p>
                      <p className="tnum mt-1 text-xs text-[#5C4551]">
                        $1.66/cover (68% food-waste value cut)
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C39A6B]/25 bg-[#FBF5EF] p-4">
                      <p className="text-xs font-medium text-[#8F653A]">
                        Single-Use Plastics Avoided
                      </p>
                      <p className="tnum mt-1 font-serif text-3xl font-semibold text-[#2D1824]">
                        {impact.plasticsAvoided.toLocaleString()} items
                      </p>
                      <p className="mt-1 text-xs text-[#5C4551]">
                        2 items/guest · BRITA glass water (7× less carbon)
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C39A6B]/25 bg-[#FBF5EF] p-4">
                      <p className="text-xs font-medium text-[#8F653A]">Landfill Floor</p>
                      <p className="tnum mt-1 font-serif text-3xl font-semibold text-[#2D1824]">
                        {Math.round(impact.landfillKempinskiLiters).toLocaleString()} L
                      </p>
                      <p className="tnum mt-1 text-xs text-[#5C4551]">
                        3.9 L/guest group (−47% YoY) · 1.4 L Capitol SG
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#C39A6B]/30 bg-[#FBF5EF]/75 p-4">
                    <p className="text-xs font-semibold text-[#8F653A]">
                      Connected Circular Community Programs
                    </p>
                    <div className="mt-2.5 grid gap-3 text-xs leading-relaxed text-[#4A323F] sm:grid-cols-2">
                      <div>
                        <p className="font-semibold text-[#2D1824]">Soap for Hope</p>
                        <p className="mt-0.5">
                          {CALCULATOR_BENCHMARKS.soapForHopeBarsDistributed2024.toLocaleString()}{' '}
                          bars distributed supporting{' '}
                          {CALCULATOR_BENCHMARKS.soapForHopePeopleSupported2024.toLocaleString()}{' '}
                          people in 2024 (10 → 15 hotels in 2025).
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#2D1824]">Linens for Life</p>
                        <p className="mt-0.5">
                          {CALCULATOR_BENCHMARKS.linensForLifeCo2KgPerKg} kg CO₂ and{' '}
                          {CALCULATOR_BENCHMARKS.linensForLifeWaterLitersPerKg.toLocaleString()} L
                          water saved per kg new linen avoided (6 → 15 hotels in 2025).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#2D1824]/12 pt-4 text-[10px] leading-relaxed text-[#6E5462]">
                    <p>{GROUP_BENCHMARK_NOTE}</p>
                    <p className="mt-1">{PORTFOLIO_DISCLAIMER}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DetailDrawer
        detail={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        theme="wedding"
      />
    </div>
  );
}
