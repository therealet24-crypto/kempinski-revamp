export interface HeadlineMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  source: string;
}

export interface SustainabilityProgram {
  id: string;
  name: string;
  tag: string;
  headlineMetric: string;
  summary: string;
  details: string;
  scale: string;
  source: string;
}

export interface PurposeStagePractice {
  id: string;
  code: string;
  metric: string;
  title: string;
  summary: string;
  detailLead: string;
  detailBody: string;
  deriveNote?: string;
  source: string;
  stats: { value: string; label: string }[];
  visual?:
    | { type: 'progress-ring'; value: number; suffix: string; caption: string }
    | {
        type: 'comparison-bars';
        leftLabel: string;
        leftPct: number;
        rightLabel: string;
        rightPct: number;
      }
    | { type: 'growth-steps'; from: number; to: number; unit: string; caption: string };
}

export interface PurposeLifecycleStage {
  id: 'pre-event' | 'during-event' | 'post-event';
  numeral: string;
  phaseLabel: string;
  promise: string;
  headline: string;
  italicWord: string;
  description: string;
  highlightStat: string;
  highlightCaption: string;
  practices: PurposeStagePractice[];
}

export const PORTFOLIO_DISCLAIMER =
  'Concept demonstration created for educational / portfolio purposes only. Not affiliated with, endorsed by, or operated by Kempinski Hotels S.A. or The Capitol Kempinski Hotel Singapore. All forms are non-functional mock-ups; no data is collected or stored.';

export const GROUP_BENCHMARK_NOTE =
  'Presented for The Capitol Kempinski Hotel Singapore using audited Kempinski Hotels S.A. 2021 & 2024 Group ESG Report benchmarks, property-level EarthCheck disclosures, and ISO 20121 program standards.';

/**
 * Property-level audited EarthCheck disclosures for The Capitol Kempinski Hotel Singapore
 * Source: Kempinski Environmental, Social & Governance Report 2021, p. 109 (Water, Waste & Energy Emissions Data)
 */
export const CAPITOL_SINGAPORE_BENCHMARKS = {
  propertyName: 'The Capitol Kempinski Hotel Singapore',
  address: '15 Stamford Road, Singapore 178906',
  reportingBasis: '2020 EarthCheck Property Submission (Kempinski ESG Report 2021, p. 109)',
  energyMjPerGuestNight: 341.5,
  portfolioMedianEnergyMj: 671.2,
  energyEfficiencyAdvantagePct: 49,
  waterLitersPerGuestNight: 475.8,
  portfolioMedianWaterLiters: 703.5,
  waterEfficiencyAdvantagePct: 32,
  landfillLitersPerGuestNight: 1.4,
  portfolioMedianLandfillLiters: 2.6,
  scope12Co2KgPerGuestNight: 46.9,
} as const;

/**
 * Additional audited Kempinski Group ESG metrics from Kempinski ESG Report 2021 (128 pp.) & 2024 ESG Report
 */
export const PDF_ESG_BENCHMARKS = {
  foundedYear: 1897,
  globalProperties: 80,
  countries: 34,
  staffCount2021: 19604,
  nationalitiesCount: 124,
  localNationals2021Pct: 89,
  genderPayRatio: 0.98,
  corruptionIncidents2021: 0,
  trainingCoursesCompleted: 161277,
  trainingCompletionRatePct: 93,
  trainingRegisteredLearners: 8974,
  netZeroTargetYear: 2050,
  parisTarget: '1.5°C Science-Based Targets',
  frameworks: ['UN Global Compact', 'TCFD', 'SASB', 'ISSB', 'EarthCheck', 'ISO 20121'],
  plasticPiecesAvoided2021: 3452070,
  plasticKgAvoided2021: 15339,
  woodenKeyCardHotels: 19,
  woodenKeyCardPlasticSavedKg: 765,
  britaCarbonFactor: '7× lower carbon footprint',
  pilotAnnualInvestmentUsd: 5500,
  linensMasksProduced2021: 81800,
  linensWaterSavedMillionLiters: 9.71,
  linensCo2SavedTonnes: 24.5,
  beHealthRaisedUsd: 3292000,
  beHealthPeopleReached: 26000,
  beHealthScreenings: 5400,
  cleanTheWorldBars2021: 4146,
} as const;

export const CALCULATOR_BENCHMARKS = {
  /** 2019 6-hotel food-waste pilot: $63,000 saved across 38,000 covers on $5,500 avg investment */
  costEfficiencyPerCoverUsd: 1.66,
  pilotFoodWasteValueCutPct: 68,
  pilotTotalSavedUsd: 63000,
  pilotInvestmentUsd: 5500,
  pilotCovers: 38000,
  pilotNetRoiPct: 1045,

  /** Carbon benchmark: 780,000 kg CO2-e prevented annually / 38,000 covers */
  co2AvoidedKgPerCover: 20.53,
  annualCo2PreventedKg: 780000,
  monthlyCo2PreventedTonnesPerSite: 65,

  /** Single-use plastics: 2 items avoided per guest (3,925 kg diverted annually, 5.3x rise since 2021) */
  plasticsAvoidedPerGuest: 2,
  annualPlasticDivertedKg: 3925,
  plasticDiversionMultiplierSince2021: 5.3,

  /** Waste & landfill metrics (2024 ESG Report) */
  wasteDivertedPct: 34,
  landfillLitersPerGuestNight: 3.9,
  landfillYoYReductionPct: 47,

  /** Circular community programs (2024 ESG Report) */
  soapForHopePeopleSupported2024: 3691,
  soapForHopeBarsDistributed2024: 22097,
  soapForHopeHotels2024: 10,
  soapForHopeHotels2025Goal: 15,

  coffeeBriquesHotels2024: 4,
  coffeeBriquesHotels2025Goal: 12,

  linensForLifeCo2KgPerKg: 12,
  linensForLifeWaterLitersPerKg: 4750,
  linensForLifeHotels2024: 6,
  linensForLifeHotels2025Goal: 15,

  /** Governance & certification benchmarks */
  venueCheckCertifiedVenues: 20,
  earthCheckCertifiedProperties: 36,
  earthCheckPortfolioPct: 44,
  supplierCodeOfConductPct: 97.3,
  localWorkforcePct: 81,
  cageFreeEuropeBenchmarkPct: 71,
  cageFreeGlobalGoalPct: 100,
} as const;

export const FLAGSHIP_HEADLINE_METRICS: HeadlineMetric[] = [
  {
    id: 'waste-diverted',
    value: '34%',
    label: 'Waste Diverted',
    sublabel: 'Recycled & composted across group operations (2024)',
    source: 'Kempinski ESG Report 2024',
  },
  {
    id: 'landfill-reduction',
    value: '3.9 L',
    label: 'Landfill / Guest Night',
    sublabel: '−47% YoY group floor (1.4 L audited at Capitol Singapore)',
    source: 'Kempinski ESG 2024 & 2021 p.109',
  },
  {
    id: 'venuecheck',
    value: '20',
    label: 'VenueCheck Venues',
    sublabel: 'ISO 20121 aligned · 36 EarthCheck hotels (44%)',
    source: 'EarthCheck / Kempinski Oct 2024',
  },
  {
    id: 'supplier-code',
    value: '97.3%',
    label: 'Supplier Code Signed',
    sublabel: '0 corruption incidents · 81% local workforce',
    source: 'Kempinski ESG Reports 2021 & 2024',
  },
];

/**
 * Core "Purposefully Served" Three-Stage Promise Architecture for the Flagship Home Route (`/`)
 * Communicates clearly how sustainability is embedded BEFORE, DURING, and AFTER every gathering.
 */
export const PURPOSEFULLY_SERVED_STAGES: PurposeLifecycleStage[] = [
  {
    id: 'pre-event',
    numeral: '01',
    phaseLabel: 'Pre-Event · Standards & Sourcing',
    promise: 'Verified before the first invitation is sent.',
    headline: 'Sustainability starts in the blueprint, never as an',
    italicWord: 'afterthought.',
    description:
      'Long before doors open at 15 Stamford Road, independent third-party standards, science-based climate commitments, and ethical supply-chain audits set the baseline for every stay, gala, and summit.',
    highlightStat: '36 Hotels · 20 Venues',
    highlightCaption: 'EarthCheck benchmarked & VenueCheck ISO 20121 certified',
    practices: [
      {
        id: 'flagship-certifications',
        code: 'PRE · 01',
        metric: '36 EarthCheck · 20 VenueCheck (ISO 20121)',
        title: 'Independent Environmental Assurance',
        summary:
          '44% of the portfolio holds EarthCheck certification alongside 20 ISO 20121 VenueCheck event properties and MyEarthCheck carbon modeling.',
        detailLead:
          '20 VenueCheck-certified event venues (Oct 2024) and 36 EarthCheck-certified hotels turn luxury hospitality promises into externally audited performance.',
        detailBody:
          'Aligned with UN Global Compact Ten Principles, TCFD, SASB, ISSB, and Science-Based Targets toward Net Zero by 2050, every property undergoes structured annual benchmarking across energy, potable water, waste diversion, and community engagement.',
        deriveNote:
          'The Capitol Kempinski Hotel Singapore recorded 341.5 MJ energy, 475.8 L water, and 1.4 L landfill per guest night in Kempinski’s audited EarthCheck disclosure (ESG Report 2021, p.109).',
        source: 'Kempinski ESG Report 2021 (p.4, p.109) & 2024',
        stats: [
          { value: '20', label: 'VenueCheck ISO 20121 venues' },
          { value: '36', label: 'EarthCheck properties (44%)' },
          { value: '2050', label: 'Net Zero Paris 1.5°C target' },
          { value: '1.4 L', label: 'Capitol SG landfill/guest night' },
        ],
        visual: {
          type: 'progress-ring',
          value: 44,
          suffix: '%',
          caption: 'Global Kempinski portfolio EarthCheck certified',
        },
      },
      {
        id: 'flagship-governance',
        code: 'PRE · 02',
        metric: '97.3% Supplier Code · 0 Corruption Incidents',
        title: 'Ethical Procurement & Human Rights',
        summary:
          'Vetted vendors, ILO-aligned third-party labour audits, zero recruitment fees, and an 81% local workforce rooted in Singapore.',
        detailLead:
          '97.3% of contracted suppliers have signed the Kempinski Supplier Code of Conduct, reinforced by zero reported corruption incidents and strict ILO third-party labour standards.',
        detailBody:
          'Kempinski’s Human Rights Policy mandates quarterly spot checks, annual third-party labour audits, zero recruitment fees, and a protected EU-compliant Speak Up whistleblowing channel—paired with a 0.98 global gender pay ratio across 124 nationalities.',
        source: 'Kempinski ESG Report 2021 (p.49–54, p.90–98) & 2024',
        stats: [
          { value: '97.3%', label: 'Suppliers signed Code of Conduct' },
          { value: '0', label: 'Corruption incidents reported' },
          { value: '81%', label: 'Local workforce (89% in 2021)' },
          { value: '0.98', label: 'Global gender pay ratio' },
        ],
        visual: {
          type: 'progress-ring',
          value: 97,
          suffix: '%',
          caption: '97.3% contracted vendor compliance with Supplier Code',
        },
      },
      {
        id: 'flagship-culinary-ethics',
        code: 'PRE · 03',
        metric: '100% Cage-Free Goal · 161,277 Staff Courses',
        title: 'Conscious Menu & Trained Craftspeople',
        summary:
          'Cage-free culinary sourcing (71% achieved in Europe benchmark) delivered by teams trained across 161,277 completed sustainability & craft courses.',
        detailLead:
          'Sustainability is carried by people: 1% of hotel payroll supports staff learning—achieving 161,277 completed courses at a 93% completion rate alongside our global 100% cage-free egg goal.',
        detailBody:
          'From menu design with regional produce and cage-free ingredients (already 100% across 29+ Kempinski hotels in 2021 and 71% across Europe in 2024) to EarthCheck operational training, every pre-event briefing aligns culinary excellence with lower ecological impact.',
        source: 'Kempinski ESG Report 2021 (p.28, p.64–68) & 2024',
        stats: [
          { value: '71%', label: 'Cage-free benchmark (100% goal)' },
          { value: '161,277', label: 'Staff courses completed' },
          { value: '93%', label: 'Learning completion rate' },
          { value: '124', label: 'Nationalities across group' },
        ],
        visual: {
          type: 'progress-ring',
          value: 93,
          suffix: '%',
          caption: 'Staff learning & hospitality standards completion rate',
        },
      },
    ],
  },
  {
    id: 'during-event',
    numeral: '02',
    phaseLabel: 'During-Event · Operations & Materiality',
    promise: 'Engineered into every table, glass, and kitchen pass.',
    headline: 'Five-star service where waste quietly',
    italicWord: 'disappears.',
    description:
      'While guests experience uninterrupted white-glove hospitality, back-of-house intelligence tracks every kilogram of culinary trim, replaces single-use plastics with on-site filtered glass carafes, and turns espresso grounds into clean fuel.',
    highlightStat: '68% Waste Cut · 7× Less Water Carbon',
    highlightCaption: 'Audited smart kitchen tracking & BRITA on-site bottling',
    practices: [
      {
        id: 'flagship-food-waste',
        code: 'DURING · 01',
        metric: '68% Food-Waste Cut · 1,045% Net ROI',
        title: 'Smart Kitchen Waste Intelligence',
        summary:
          'Six-hotel pilot saved $63,000 and 38,000 meals per site annually ($1.66/cover) while preventing 20.53 kg CO₂-e per plate served.',
        detailLead:
          'Active kitchen waste measurement cuts food-waste value by 68%—proving sustainability enhances both gastronomic precision and banquet economics.',
        detailBody:
          'Across Kempinski’s audited six-hotel food-waste pilot, an average annual investment of $5,500 per site delivered $63,000 in annualised food-cost savings (1,045% net ROI), rescued 38,000 meals, and prevented 65 tonnes of CO₂-e per site every month (780,000 kg annually).',
        deriveNote:
          'Audited formulas: $63,000 ÷ 38,000 covers = $1.66/cover · 780,000 kg CO₂-e ÷ 38,000 covers = 20.53 kg CO₂-e avoided/cover.',
        source: 'Kempinski ESG Report 2021 (p.82–83) & 2024',
        stats: [
          { value: '68%', label: 'Food-waste value reduced' },
          { value: '1,045%', label: 'Audited pilot net ROI' },
          { value: '$1.66', label: 'Efficiency per cover' },
          { value: '20.53 kg', label: 'CO₂-e avoided / cover' },
        ],
        visual: {
          type: 'comparison-bars',
          leftLabel: 'Unmonitored Banquet Waste',
          leftPct: 100,
          rightLabel: 'Kempinski Smart Tracking',
          rightPct: 32,
        },
      },
      {
        id: 'flagship-plastics-brita',
        code: 'DURING · 02',
        metric: '3.45M Plastics Avoided · 7× Lower Water Carbon',
        title: 'BRITA Glass Water & Zero Single-Use Craft',
        summary:
          'On-site BRITA filtered water carafes, FSC wooden key cards (765 kg plastic saved), and 3,925 kg/yr plastic diverted (5.3× vs 2021).',
        detailLead:
          'Single-use plastics were eliminated across straws, stirrers, cocktail picks, and bathroom packaging—avoiding 3,452,070 pieces (15,339 kg) of new plastic in 2021 alone.',
        detailBody:
          'Partnering with BRITA for on-site filtered glass water dispensing removes disposable conference and banquet bottles with up to 7× less carbon footprint. FSC-certified wooden key cards across 19 hotels saved an additional 765 kg of plastic, while handcrafted Green Linen Artefacts invite guests to conserve water and energy.',
        source: 'Kempinski ESG Report 2021 (p.19, p.25–27) & 2024',
        stats: [
          { value: '3.45M', label: 'Plastic pieces avoided (2021)' },
          { value: '7× Less', label: 'Carbon via BRITA on-site water' },
          { value: '765 kg', label: 'Plastic saved via FSC wood keys' },
          { value: '3,925 kg', label: '2024 annual plastic diverted (5.3×)' },
        ],
        visual: {
          type: 'comparison-bars',
          leftLabel: 'Bottled Water Carbon',
          leftPct: 100,
          rightLabel: 'BRITA On-Site Filtered (7× Less)',
          rightPct: 14,
        },
      },
      {
        id: 'flagship-energy-coffee',
        code: 'DURING · 03',
        metric: '34% Recycled · 341.5 MJ Capitol Energy',
        title: 'Hotel Optimizer Telemetry & Coffee Briques',
        summary:
          'Real-time energy/water optimization cuts Capitol Singapore energy to 49% below portfolio median, while spent coffee grounds press into clean eco-fuel.',
        detailLead:
          '34% of group waste is recycled or composted and landfill fell 47% YoY to 3.9 L per guest—paired with Hotel Optimizer telemetry and Coffee Briques upcycling.',
        detailBody:
          'Building Management Systems, LED lighting, and FARNEK’s Hotel Optimizer benchmark occupancy against energy and water draw in real time. Meanwhile, high-volume espresso and banquet coffee grounds are pressed into renewable biomass briquettes—scaling 3× from 4 hotels in 2024 to 12 in 2025.',
        source: 'Kempinski ESG Report 2021 (p.72–73, p.109) & 2024 (p.17)',
        stats: [
          { value: '34%', label: 'Waste recycled / composted' },
          { value: '341.5 MJ', label: 'Capitol SG energy / guest night' },
          { value: '4 → 12', label: 'Coffee Briques hotels (2025)' },
          { value: '−47%', label: 'YoY landfill drop (3.9 L floor)' },
        ],
        visual: {
          type: 'growth-steps',
          from: 4,
          to: 12,
          unit: 'hotels',
          caption: '3× expansion of Coffee Briques clean eco-fuel program',
        },
      },
    ],
  },
  {
    id: 'post-event',
    numeral: '03',
    phaseLabel: 'Post-Event · Circularity & Community Legacy',
    promise: 'Generosity and verified proof that endure after checkout.',
    headline: 'When the ballroom dims, your impact carries',
    italicWord: 'onward.',
    description:
      'Every gathering closes with two enduring outcomes: circular hospitality programs that place textiles, soaps, and health funding into local hands, and transparent post-event ESG documentation built on audited numbers.',
    highlightStat: '3,691 People · 9.71M L Water Saved',
    highlightCaption: 'Soap for Hope, Linens for Life & BE Health legacy',
    practices: [
      {
        id: 'flagship-soap-hope',
        code: 'POST · 01',
        metric: '22,097 Bars · 3,691 People Supported',
        title: 'Soap for Hope Hygiene Circularity',
        summary:
          'Slightly used guestroom soaps from event room blocks are cold-processed into fresh bars for vulnerable communities (10 → 15 hotels in 2025).',
        detailLead:
          'In 2024 alone, Soap for Hope supported 3,691 individuals and distributed 22,097 reprocessed soap bars—building on Clean the World’s foundation.',
        detailBody:
          'In partnership with Diversey, gently used suite soaps are sanitized, pressed, and distributed without heat or harsh chemicals, creating local livelihoods while improving community hygiene across expanding Kempinski properties.',
        source: 'Kempinski ESG Report 2021 (p.18, p.21) & 2024',
        stats: [
          { value: '3,691', label: 'People supported (2024)' },
          { value: '22,097', label: 'Soap bars distributed (2024)' },
          { value: '10 → 15', label: 'Participating hotels (2025)' },
          { value: '4,146', label: 'Clean the World bars (2021)' },
        ],
        visual: {
          type: 'growth-steps',
          from: 10,
          to: 15,
          unit: 'hotels',
          caption: 'Soap for Hope rollout scaling into 2025',
        },
      },
      {
        id: 'flagship-linens-life',
        code: 'POST · 02',
        metric: '12 kg CO₂ & 4,750 L Water / kg Avoided',
        title: 'Linens for Life Artisan Upcycling',
        summary:
          'Over 2 tonnes of retired linens turned into 81,800+ reusable items (saving 9.71M L water & 24.5 t CO₂), scaling 6 → 15 hotels in 2025.',
        detailLead:
          'Every kilogram of new banquet or suite linen avoided saves an audited 12 kg of CO₂ and 4,750 litres of fresh water while funding local artisan craft.',
        detailBody:
          'Launched with Diversey, Linens for Life diverted over 2 tonnes of end-of-life textiles by 2021—producing 81,800+ masks (saving 9.71 million litres of water and 24.5 tonnes CO₂) and evolving into locally crafted tote bags, uniforms, and artisan goods.',
        source: 'Kempinski ESG Report 2021 (p.56–57) & 2024',
        stats: [
          { value: '4,750 L', label: 'Water saved / kg new linen' },
          { value: '12 kg', label: 'CO₂ saved / kg new linen' },
          { value: '9.71M L', label: 'Water saved via 81,800+ items' },
          { value: '6 → 15', label: 'Active hotels (2024 → 2025)' },
        ],
        visual: {
          type: 'growth-steps',
          from: 6,
          to: 15,
          unit: 'hotels',
          caption: 'Linens for Life textile upcycling growth into 2025',
        },
      },
      {
        id: 'flagship-behealth-reporting',
        code: 'POST · 03',
        metric: '$3.29M BE Health · Verified ESG Reporting',
        title: 'BE Health & Audited Post-Event Proof',
        summary:
          '$3.29M raised and 26,000+ people reached through BE Health alongside transparent Scope 3 briefs and shareable keepsake certificates.',
        detailLead:
          'Founded in 2011 with WHO guidance, BE Health ("Health is contagious") raised $3,292,000, reached 26,000+ people, and funded 5,400+ health screenings across local hotel communities.',
        detailBody:
          'Every event closes with transparent, formula-backed sustainability documentation—whether a shareable Wedding Sustainability Keepsake for guests or an ISO 20121 / Scope 3 Board Brief for corporate compliance teams.',
        source: 'Kempinski ESG Report 2021 (p.16, p.60–63) & 2024',
        stats: [
          { value: '$3.29M', label: 'BE Health funds raised' },
          { value: '26,000+', label: 'People reached via outreach' },
          { value: '5,400+', label: 'Community health screenings' },
          { value: '80 Hotels', label: 'Local community health reach' },
        ],
      },
    ],
  },
];

export const RFP_CLAUSE_TEXT = `SUSTAINABLE EVENT & ESG COMPLIANCE REQUIREMENT (ISO 20121 / EARTHCHECK):
The selected hospitality venue shall align event operations with ISO 20121 sustainable event management principles and maintain recognized third-party environmental benchmarking (such as EarthCheck / VenueCheck). Proposal responses must confirm:
1. Event Carbon & Waste Measurement: Capability to provide pre- and post-event carbon and waste reporting (e.g., MyEarthCheck EventCalculator) with transparent methodology aligned to Scope 3 disclosures and TCFD/ISSB reporting frameworks.
2. Catering & Waste Diversion: Active food-waste prevention protocols targeting high diversion rates (group benchmark: 34% waste recycled/composted; 3.9 L landfill per guest night; 68% pilot food-waste value cut) and elimination of single-use plastics in meeting salons via on-site filtered glass water carafes (e.g., BRITA, up to 7x lower carbon footprint) and reusable serviceware.
3. Ethical Supply Chain & Human Rights: Documented Supplier Code of Conduct adherence (group benchmark: 97.3% supplier sign-off), ILO third-party labour compliance, zero corruption tolerance, and local workforce engagement (benchmark: 81%).
4. Circular Hospitality Programs: Participation in verifiable circular initiatives (e.g., Soap for Hope, Linens for Life, Coffee Briques organic upcycling, FSC wooden key cards) where operationally applicable.`;

export interface ImpactCalculation {
  guests: number;
  moments: number;
  totalCovers: number;
  costEfficiencyUsd: number;
  co2AvoidedKg: number;
  co2AvoidedTonnes: number;
  plasticsAvoided: number;
  landfillBaselineLiters: number;
  landfillKempinskiLiters: number;
  landfillSavedLiters: number;
  estimatedSoapBarsEquivalent: number;
  estimatedLinenWaterSavedLiters: number;
}

export function calculateEventImpact(guests: number, moments: number): ImpactCalculation {
  const safeGuests = Math.max(1, Math.round(guests));
  const safeMoments = Math.max(1, Math.round(moments));
  const totalCovers = safeGuests * safeMoments;

  const costEfficiencyUsd = totalCovers * CALCULATOR_BENCHMARKS.costEfficiencyPerCoverUsd;
  const co2AvoidedKg = totalCovers * CALCULATOR_BENCHMARKS.co2AvoidedKgPerCover;
  const co2AvoidedTonnes = co2AvoidedKg / 1000;
  const plasticsAvoided = safeGuests * CALCULATOR_BENCHMARKS.plasticsAvoidedPerGuest;

  // Kempinski 2024 landfill benchmark is 3.9 L/guest (-47% YoY vs 2023 -> 2023 baseline ~7.36 L/guest)
  const landfillKempinskiLiters = safeGuests * CALCULATOR_BENCHMARKS.landfillLitersPerGuestNight;
  const landfillBaselineLiters =
    landfillKempinskiLiters / (1 - CALCULATOR_BENCHMARKS.landfillYoYReductionPct / 100);
  const landfillSavedLiters = landfillBaselineLiters - landfillKempinskiLiters;

  const estimatedSoapBarsEquivalent = Math.max(6, Math.round(safeGuests * 0.25));
  const estimatedLinenKgEquivalent = Math.max(2, Math.round((safeGuests / 50) * 1.5));
  const estimatedLinenWaterSavedLiters =
    estimatedLinenKgEquivalent * CALCULATOR_BENCHMARKS.linensForLifeWaterLitersPerKg;

  return {
    guests: safeGuests,
    moments: safeMoments,
    totalCovers,
    costEfficiencyUsd,
    co2AvoidedKg,
    co2AvoidedTonnes,
    plasticsAvoided,
    landfillBaselineLiters,
    landfillKempinskiLiters,
    landfillSavedLiters,
    estimatedSoapBarsEquivalent,
    estimatedLinenWaterSavedLiters,
  };
}
