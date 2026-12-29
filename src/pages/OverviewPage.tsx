import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  CAPITOL_SINGAPORE_BENCHMARKS,
  FLAGSHIP_HEADLINE_METRICS,
  PDF_ESG_BENCHMARKS,
  PURPOSEFULLY_SERVED_STAGES,
  type PurposeStagePractice,
} from '../data/esgData';
import { StorybookCarousel, type StoryStageConfig } from '../components/StorybookCarousel';
import { DetailDrawer, type InsightDetail } from '../components/DetailDrawer';

function practiceToDrawer(practice: PurposeStagePractice): InsightDetail {
  return {
    id: practice.id,
    numeral: practice.code,
    source: practice.source,
    title: practice.title,
    lead: practice.detailLead,
    body: practice.detailBody,
    deriveNote: practice.deriveNote,
    stats: practice.stats,
    visual: practice.visual,
  };
}

const PRACTICE_LOOKUP: Record<string, PurposeStagePractice> = Object.fromEntries(
  PURPOSEFULLY_SERVED_STAGES.flatMap((s) => s.practices.map((p) => [p.id, p])),
);

const OVERVIEW_STORY_STAGES: [StoryStageConfig, StoryStageConfig, StoryStageConfig] = [
  {
    id: 'pre-event',
    numeral: '01',
    shortLabel: 'Pre-Event',
    headline: 'Verified before doors open.',
    caption:
      'Stamford House (1904) & Capitol Building (1933) unite heritage with independent event audits, ethical suppliers, and cage-free pledges.',
    characterSpeech: 'Strolling Stamford House Arcade',
    hotspots: [
      {
        id: 'flagship-certifications',
        label: '20 VenueCheck ISO',
        metric: '36 EarthCheck Hotels (44%)',
        transformation: 'Self-Claims → Audited ISO 20121',
        plainEnglish:
          'Independent inspectors audit our event policies, energy, and water before you book—so sustainability is verified, never guesswork.',
        leftPct: 50,
        topPct: 24,
      },
      {
        id: 'flagship-governance',
        label: '97.3% Ethical Suppliers',
        metric: '0 Bribery · ILO Labour Audits',
        transformation: 'Opaque Sourcing → 97.3% Vetted',
        plainEnglish:
          'Almost every contracted supplier signs our ethical code with fair-labour spot checks, zero recruitment fees, and 81% local staff.',
        leftPct: 74,
        topPct: 48,
      },
      {
        id: 'flagship-culinary-ethics',
        label: '161k Staff Courses',
        metric: '93% Completion · Cage-Free Goal',
        transformation: 'Policy PDF → Trained Craftspeople',
        plainEnglish:
          'Staff completed 161,277 hospitality & sustainability courses alongside our global 100% cage-free egg sourcing commitment.',
        leftPct: 86,
        topPct: 68,
      },
    ],
  },
  {
    id: 'during-event',
    numeral: '02',
    shortLabel: 'During-Event',
    headline: 'Waste quietly disappears in service.',
    caption:
      'At 15 Stamford & our heritage salons: smart kitchen tracking, BRITA glass carafes, and coffee-ground fuel operate behind seamless service.',
    characterSpeech: 'Presenting 15 Stamford Craft',
    hotspots: [
      {
        id: 'flagship-plastics-brita',
        label: 'BRITA Glass Water',
        metric: '7× Less CO₂ · 3.45M Plastics Cut',
        transformation: 'Plastic Bottles → On-Site Glass',
        plainEnglish:
          'Filtered water bottled on-site in glass carafes cuts water carbon up to 7× and joins FSC wooden key cards in eliminating single-use plastic.',
        leftPct: 24,
        topPct: 56,
      },
      {
        id: 'flagship-food-waste',
        label: 'Smart Kitchen Tracking',
        metric: '68% Waste Cut · 1,045% Net ROI',
        transformation: 'Kitchen Surplus → $63k Saved',
        plainEnglish:
          'Chefs weigh and adjust prep in real time—saving 38,000 meals per hotel each year and preventing 20.53 kg of CO₂ per plate served.',
        leftPct: 77,
        topPct: 56,
      },
      {
        id: 'flagship-energy-coffee',
        label: 'Coffee Briques & Energy',
        metric: '4 → 12 Hotels · −49% Capitol Energy',
        transformation: 'Coffee Grounds → Clean Eco-Fuel',
        plainEnglish:
          'Used espresso grounds are pressed into clean-burning fuel briquettes, while smart building telemetry halves Capitol Singapore’s energy draw.',
        leftPct: 70,
        topPct: 34,
      },
    ],
  },
  {
    id: 'post-event',
    numeral: '03',
    shortLabel: 'Post-Event',
    headline: 'Generosity carries onward.',
    caption:
      'Beside our living greenery courtyard: guestroom soaps, banquet linens, and community health funds keep giving long after checkout.',
    characterSpeech: 'Sharing Community Legacy',
    hotspots: [
      {
        id: 'flagship-soap-hope',
        label: 'Soap for Hope',
        metric: '3,691 People · 22,097 Bars',
        transformation: 'Suite Soap → Community Hygiene',
        plainEnglish:
          'Lightly used guestroom soaps are sanitized and cold-pressed into fresh bars for underserved families across 10 to 15 hotels.',
        leftPct: 22,
        topPct: 44,
      },
      {
        id: 'flagship-linens-life',
        label: 'Linens for Life',
        metric: '4,750 L Water & 12 kg CO₂ / kg',
        transformation: 'Retired Linens → Artisan Goods',
        plainEnglish:
          'Retired banquet tablecloths and sheets are handcrafted by local artisans into new goods—already saving 9.71 million litres of water.',
        leftPct: 50,
        topPct: 36,
      },
      {
        id: 'flagship-behealth-reporting',
        label: 'BE Health & Impact Proof',
        metric: '$3.29M Raised · 26,000+ Reached',
        transformation: 'Hotel Stay → 5,400+ Screenings',
        plainEnglish:
          'Our WHO-advised community health program funds local screenings across 80 hotels, paired with clear post-event impact certificates.',
        leftPct: 78,
        topPct: 38,
      },
    ],
  },
];

export function OverviewPage() {
  const [selectedDetail, setSelectedDetail] = useState<InsightDetail | null>(null);
  const [scenario, setScenario] = useState<'conventional' | 'kempinski'>('kempinski');

  const handleOpenHotspot = (id: string) => {
    const p = PRACTICE_LOOKUP[id];
    if (p) setSelectedDetail(practiceToDrawer(p));
  };

  return (
    <div className="bg-white text-[#02102A]">
      {/* =====================================================================
          1. AUTHENTIC KEMPINSKI EDITORIAL HERO — Luminous White, StellarBlue & DarkStone
          ===================================================================== */}
      <section className="border-b border-[#999FAA]/30 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <span className="eyebrow-rule justify-center text-[#8E7765]">
              The Capitol Kempinski Hotel Singapore · Est. 1897
            </span>

            <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-normal text-[#02102A] sm:text-7xl lg:text-[5.25rem]">
              Purposefully Served
            </h1>

            <p className="mt-4 font-serif text-2xl font-normal text-[#8E7765] italic sm:text-3xl">
              Five-star delivery, heritage distinction, credible impact.
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#374151] sm:text-base">
              Uniting the restored neoclassical Capitol Building (1933) and Venetian Renaissance
              Stamford House (1904) in Singapore’s Civic &amp; Cultural District, our sustainability
              promise spans every stage of your gathering—verified{' '}
              <strong className="font-medium text-[#02102A]">before</strong> arrival, engineered{' '}
              <strong className="font-medium text-[#02102A]">during</strong> service, and carried
              forward <strong className="font-medium text-[#02102A]">after</strong> checkout.
            </p>

            {/* Official Kempinski Rectangular Outlined Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="#every-stage" className="kempinski-btn-solid">
                Explore Every Stage
              </a>
              <a href="#capitol-ledger" className="kempinski-btn-outline">
                Capitol Singapore Disclosures
              </a>
            </div>
          </div>

          {/* Official Kempinski Hairline Architectural KPI Strip */}
          <div className="mt-14 grid border-t border-b border-[#B5A191]/45 sm:grid-cols-2 lg:grid-cols-4">
            {FLAGSHIP_HEADLINE_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className={`px-6 py-7 ${
                  idx > 0 ? 'border-t border-[#B5A191]/30 sm:border-t-0 lg:border-l' : ''
                }`}
              >
                <p className="tnum font-serif text-4xl font-normal text-[#02102A] sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-[11px] font-medium tracking-[0.16em] text-[#8E7765] uppercase">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{metric.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CONTINUOUS VIDEO-GAME STORYBOOK — Lady in Red Walking Every Stage
          ===================================================================== */}
      <section id="every-stage" className="border-b border-[#999FAA]/25 bg-[#F8F8F8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-rule text-[#8E7765]">
                Sustainability Promised at Every Stage
              </span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.06] font-normal text-[#02102A] sm:text-5xl">
                Walk through 15 Stamford Road with our Lady in Red.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#4B5563]">
              Our Lady in Red strolls continuously through each stage. Click any{' '}
              <strong className="font-semibold text-[#02102A]">+</strong> marker to guide her
              directly beneath it and open the audited Kempinski ESG record.
            </p>
          </div>

          <StorybookCarousel
            variant="overview"
            stages={OVERVIEW_STORY_STAGES}
            onOpenHotspot={handleOpenHotspot}
            activeHotspotId={selectedDetail?.id ?? null}
            scenario={scenario}
            onScenarioChange={setScenario}
            liveDuringSummary={{
              traditional: {
                aLabel: 'Landfill / Guest',
                aVal: '7.4 L',
                bLabel: 'Water Carbon',
                bVal: 'Bottled Baseline',
              },
              kempinski: {
                aLabel: 'Landfill / Guest',
                aVal: '3.9 L (−47%)',
                bLabel: 'BRITA Glass',
                bVal: '7× Less CO₂',
              },
            }}
          />
        </div>
      </section>

      {/* =====================================================================
          3. THE CAPITOL KEMPINSKI SINGAPORE — Audited Property Disclosure Ledger
          ===================================================================== */}
      <section id="capitol-ledger" className="border-b border-[#999FAA]/25 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow-rule text-[#1E4D3B]">
                Audited Property Disclosure · Singapore
              </span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.06] font-normal text-[#02102A] sm:text-5xl">
                Measured performance at 15 Stamford Road.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:text-base">
                Published in Kempinski’s audited ESG Report (p. 109),{' '}
                <strong className="font-medium text-[#02102A]">
                  The Capitol Kempinski Hotel Singapore
                </strong>{' '}
                outperformed the 16-hotel portfolio median across energy intensity, potable water
                use, and landfill diversion—complemented by Virtuoso Sustainability Community &amp;
                Leading Hotels of the World recognition.
              </p>

              <div className="mt-8 border border-[#B5A191]/50 bg-[#F8F8F8] p-6">
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#1E4D3B] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Global Frameworks &amp; Governance</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PDF_ESG_BENCHMARKS.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="border border-[#B5A191]/50 bg-white px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-[#02102A]"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
                <div className="tnum mt-6 grid grid-cols-2 gap-5 border-t border-[#B5A191]/35 pt-5 text-xs">
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#02102A]">
                      {PDF_ESG_BENCHMARKS.genderPayRatio}
                    </p>
                    <p className="text-[#4B5563]">Global gender pay ratio</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#02102A]">
                      {PDF_ESG_BENCHMARKS.corruptionIncidents2021}
                    </p>
                    <p className="text-[#4B5563]">Corruption incidents reported</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#02102A]">
                      {PDF_ESG_BENCHMARKS.trainingCoursesCompleted.toLocaleString()}
                    </p>
                    <p className="text-[#4B5563]">Staff courses (93% completed)</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#02102A]">
                      {PDF_ESG_BENCHMARKS.netZeroTargetYear}
                    </p>
                    <p className="text-[#4B5563]">Net Zero (Paris 1.5°C SBT)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#B5A191]/55 bg-white p-6 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#B5A191]/40 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#02102A] sm:text-3xl">
                      Capitol Singapore vs. Portfolio Median
                    </h3>
                    <p className="mt-1 text-xs text-[#6B7280]">
                      {CAPITOL_SINGAPORE_BENCHMARKS.reportingBasis}
                    </p>
                  </div>
                  <span className="tnum border border-[#1E4D3B]/35 bg-[#F4F8F6] px-3 py-1 text-xs font-medium text-[#1E4D3B]">
                    Scope 1 &amp; 2: {CAPITOL_SINGAPORE_BENCHMARKS.scope12Co2KgPerGuestNight} kg CO₂-e / night
                  </span>
                </div>

                <div className="mt-7 space-y-7">
                  {[
                    {
                      label: 'Energy Intensity',
                      plainMeaning: 'Nearly half the energy of a typical luxury hotel night',
                      unit: 'MJ',
                      capitol: CAPITOL_SINGAPORE_BENCHMARKS.energyMjPerGuestNight,
                      median: CAPITOL_SINGAPORE_BENCHMARKS.portfolioMedianEnergyMj,
                      capitolPct: 51,
                      badge: '49% below median',
                    },
                    {
                      label: 'Potable Water Use',
                      plainMeaning: 'About one-third less fresh water used per guest night',
                      unit: 'L',
                      capitol: CAPITOL_SINGAPORE_BENCHMARKS.waterLitersPerGuestNight,
                      median: CAPITOL_SINGAPORE_BENCHMARKS.portfolioMedianWaterLiters,
                      capitolPct: 68,
                      badge: '32% below median',
                    },
                    {
                      label: 'Waste Sent to Landfill',
                      plainMeaning: 'Roughly one large water bottle of landfill per guest night',
                      unit: 'L',
                      capitol: CAPITOL_SINGAPORE_BENCHMARKS.landfillLitersPerGuestNight,
                      median: CAPITOL_SINGAPORE_BENCHMARKS.portfolioMedianLandfillLiters,
                      capitolPct: 54,
                      badge: '46% below median',
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="text-sm font-medium text-[#02102A]">{row.label}</span>
                          <span className="ml-2 text-xs text-[#6B7280]">— {row.plainMeaning}</span>
                        </div>
                        <span className="tnum text-xs font-medium tracking-[0.06em] text-[#1E4D3B] uppercase">
                          {row.badge}
                        </span>
                      </div>
                      <div className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-4 font-medium text-[#02102A]">
                          Capitol Singapore
                        </span>
                        <div className="col-span-5 h-2.5 bg-[#EFECE6]">
                          <div className="h-full bg-[#1E4D3B]" style={{ width: `${row.capitolPct}%` }} />
                        </div>
                        <span className="tnum col-span-3 text-right font-semibold text-[#02102A]">
                          {row.capitol} {row.unit}
                        </span>
                      </div>
                      <div className="grid grid-cols-12 items-center gap-3 text-xs text-[#6B7280]">
                        <span className="col-span-4">Portfolio Median</span>
                        <div className="col-span-5 h-2 bg-[#EFECE6]">
                          <div className="h-full w-full bg-[#B5A191]" />
                        </div>
                        <span className="tnum col-span-3 text-right">
                          {row.median} {row.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9 grid gap-4 border-t border-[#B5A191]/35 pt-6 sm:grid-cols-3">
                  {[
                    { val: '3.45M', label: 'Single-use plastics eliminated (15,339 kg)' },
                    { val: '765 kg', label: 'Plastic saved via FSC wooden key cards' },
                    { val: '$3.29M', label: 'Raised for BE Health (26,000+ reached)' },
                  ].map((item) => (
                    <div key={item.val} className="border border-[#B5A191]/35 bg-[#FAF8F5] p-4">
                      <p className="tnum font-serif text-3xl font-normal text-[#02102A]">
                        {item.val}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#4B5563]">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. QUIET EDITORIAL DOORWAYS INTO DEDICATED EXPERIENCES
          ===================================================================== */}
      <section className="bg-[#F8F8F8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <span className="eyebrow-rule text-[#8E7765]">Dedicated Event Journeys</span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#02102A] sm:text-5xl">
              Continue into your celebration or conference.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Link
              to="/weddings"
              className="group flex flex-col justify-between border border-[#B5A191]/60 bg-white p-8 transition-colors duration-200 hover:border-[#02102A] sm:p-10"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#8E7765] uppercase">
                  For Eco-Conscious Couples &amp; Planners
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#02102A] sm:text-4xl">
                  Sustainable Weddings
                </h3>
                <p className="mt-2 font-serif text-lg text-[#8E7765] italic">
                  “A love story the earth can toast to.”
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  Guide our animated couple from the botanical conservatory to the candlelit altar
                  and golden-hour courtyard, then print your personalized Wedding Sustainability
                  Keepsake PDF.
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#02102A] uppercase">
                <span className="kempinski-link pb-0.5">Enter Weddings Experience</span>
                <ArrowRight className="h-4 w-4 text-[#B5A191] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              to="/corporate"
              className="group flex flex-col justify-between border border-[#B5A191]/60 bg-white p-8 transition-colors duration-200 hover:border-[#02102A] sm:p-10"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#1E4D3B] uppercase">
                  For Procurement, MICE &amp; Boards
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#02102A] sm:text-4xl">
                  Corporate Events &amp; MICE
                </h3>
                <p className="mt-2 font-serif text-lg text-[#8E7765] italic">
                  “Sustainability your board can audit.”
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  Walk with our ESG auditor through Capitol Singapore’s portico, sunlit salon, and
                  civic boardroom—copy ISO 20121 RFP clauses and export a Board-Ready ESG Brief PDF.
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#02102A] uppercase">
                <span className="kempinski-link pb-0.5">Enter Corporate Briefing</span>
                <ArrowRight className="h-4 w-4 text-[#B5A191] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <DetailDrawer
        detail={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        theme="overview"
      />
    </div>
  );
}
