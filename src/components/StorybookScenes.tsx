/**
 * Higher-detail architectural illustration backdrops inspired directly by
 * The Capitol Kempinski Hotel Singapore:
 * - Stamford House (1904) Venetian Renaissance arches, louvered timber shutters & balconies
 * - Capitol Building (1933) neoclassical pediments, balustrades & sunlit stone
 * - 15 Stamford fine dining, BRITA crystal carafes & Saltwater Pool living green wall
 * - Singapore Civic District & St. Andrew's Cathedral twilight silhouette
 *
 * Zero SVG blur/noise filters — crisp 60-120fps vector architectural craft.
 */

interface StageSceneProps {
  variant: 'overview' | 'wedding' | 'corporate';
  stageIndex: 0 | 1 | 2;
  kempinskiActive?: boolean;
}

export function StorybookSceneBackdrop({
  variant,
  stageIndex,
  kempinskiActive = true,
}: StageSceneProps) {
  if (variant === 'wedding') {
    if (stageIndex === 0) return <WeddingStage0Conservatory />;
    if (stageIndex === 1) return <WeddingStage1AltarBanquet kempinskiActive={kempinskiActive} />;
    return <WeddingStage2GoldenCourtyard />;
  }

  if (variant === 'corporate') {
    if (stageIndex === 0) return <CorporateStage0StamfordFacade />;
    if (stageIndex === 1) return <CorporateStage1ExecutiveSalon kempinskiActive={kempinskiActive} />;
    return <CorporateStage2CivicBoardroom />;
  }

  if (stageIndex === 0) return <OverviewStage0StamfordAtrium />;
  if (stageIndex === 1) return <OverviewStage1DiningCraft kempinskiActive={kempinskiActive} />;
  return <OverviewStage2GreenWallCourtyard />;
}

/* ============================================================================
   OVERVIEW (`/`) STAGE 0 — Pre-Event: Stamford House (1904) & Capitol Arcade
   ============================================================================ */
function OverviewStage0StamfordAtrium() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="o0-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4EFE9" />
          <stop offset="100%" stopColor="#E6DDD2" />
        </linearGradient>
        <linearGradient id="o0-sun" x1="0.7" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#EDE2D4" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#o0-sky)" />

      {/* Classical Balustrade Roofline (Capitol Building 1933) */}
      <rect x="0" y="34" width="1200" height="32" fill="#F8F4EE" stroke="#B5A191" strokeWidth="1.2" />
      <g stroke="#B5A191" strokeWidth="1.2">
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={20 + i * 40} y1="38" x2={20 + i * 40} y2="62" />
        ))}
      </g>

      {/* Sunlit Warm Limestone Facade */}
      <rect x="0" y="66" width="1200" height="342" fill="#FBF9F6" />

      {/* Five Venetian Renaissance Arched Colonnade Bays with Louvered Heritage Shutters */}
      {[150, 375, 600, 825, 1050].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 96)`}>
          {/* Molded stone archivolt */}
          <path
            d="M -78,312 L -78,108 A 78,78 0 0 1 78,108 L 78,312 Z"
            fill={idx === 2 ? '#FFFFFF' : '#F3EDE6'}
            stroke="#B5A191"
            strokeWidth="2"
          />
          {/* Inner tall heritage glazing */}
          <path
            d="M -60,312 L -60,114 A 60,60 0 0 1 60,114 L 60,312 Z"
            fill={idx === 2 ? '#E8F0EC' : '#EFE8DF'}
            stroke="#C7B6A7"
            strokeWidth="1.2"
          />
          {/* Radial transom fanlight */}
          <g stroke="#B5A191" strokeWidth="1" opacity="0.75">
            <line x1="-60" y1="114" x2="60" y2="114" />
            <line x1="0" y1="54" x2="0" y2="312" />
            <line x1="-42" y1="72" x2="0" y2="114" />
            <line x1="42" y1="72" x2="0" y2="114" />
            <line x1="-60" y1="196" x2="60" y2="196" />
            <line x1="-60" y1="264" x2="60" y2="264" />
          </g>
          {/* Traditional Singapore Louvered Timber Shutters on Flanking Bays */}
          {idx !== 2 && (
            <g fill="#1E4D3B" fillOpacity="0.82" stroke="#02102A" strokeWidth="0.8">
              <rect x="-82" y="122" width="18" height="148" />
              <rect x="64" y="122" width="18" height="148" />
            </g>
          )}
          {/* Wrought-Iron Heritage Balcony Rail */}
          <rect x="-70" y="274" width="140" height="38" fill="none" stroke="#02102A" strokeOpacity="0.45" strokeWidth="1.4" />
          {[-54, -36, -18, 0, 18, 36, 54].map((bx) => (
            <line key={bx} x1={bx} y1="274" x2={bx} y2="312" stroke="#02102A" strokeOpacity="0.35" strokeWidth="1.1" />
          ))}
        </g>
      ))}

      {/* Heritage Brass Wall Lanterns between Bays */}
      {[262, 487, 712, 937].map((lx) => (
        <g key={lx} transform={`translate(${lx}, 238)`}>
          <rect x="-7" y="0" width="14" height="22" rx="2" fill="#FFF7DF" stroke="#8E735B" strokeWidth="1.4" />
          <polygon points="-10,0 10,0 0,-8" fill="#02102A" />
        </g>
      ))}

      {/* Lush Tropical Palms in DarkStone Brass Planters */}
      {[84, 1116].map((px) => (
        <g key={px} transform={`translate(${px}, 322)`}>
          <path d="M 0,10 C -34,-22 -44,-66 -18,-88 C -8,-54 -3,-24 0,10 Z" fill="#1E4D3B" />
          <path d="M 0,10 C 34,-22 44,-66 18,-88 C 8,-54 3,-24 0,10 Z" fill="#2E6B52" />
          <path d="M 0,10 C -10,-40 -4,-84 12,-98 C 14,-62 8,-26 0,10 Z" fill="#448266" />
          <rect x="-24" y="10" width="48" height="76" fill="#02102A" stroke="#B5A191" strokeWidth="1.8" />
        </g>
      ))}

      {/* Checkered Marble Lobby Floor */}
      <rect x="0" y="408" width="1200" height="132" fill="#EFEAE2" />
      <g stroke="#B5A191" strokeOpacity="0.4" strokeWidth="1">
        <line x1="0" y1="408" x2="1200" y2="408" strokeWidth="2" strokeOpacity="0.7" />
        <line x1="0" y1="448" x2="1200" y2="448" />
        <line x1="0" y1="496" x2="1200" y2="496" />
        {[120, 300, 480, 600, 720, 900, 1080].map((x) => (
          <line key={x} x1={x} y1="408" x2={x + (x - 600) * 0.25} y2="540" />
        ))}
      </g>

      {/* Soft Diagonal Morning Sunlight */}
      <polygon points="580,0 890,0 600,540 280,540" fill="url(#o0-sun)" />
    </svg>
  );
}

/* ============================================================================
   OVERVIEW (`/`) STAGE 1 — During-Event: 15 Stamford Fine Dining & BRITA Craft
   ============================================================================ */
function OverviewStage1DiningCraft({ kempinskiActive }: { kempinskiActive: boolean }) {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="o1-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={kempinskiActive ? '#061938' : '#1D222B'} />
          <stop offset="100%" stopColor={kempinskiActive ? '#02102A' : '#14171D'} />
        </linearGradient>
        <radialGradient id="o1-glow" cx="50%" cy="20%" r="48%">
          <stop offset="0%" stopColor={kempinskiActive ? '#F5DFBA' : '#999FAA'} stopOpacity={kempinskiActive ? '0.28' : '0.12'} />
          <stop offset="100%" stopColor="#02102A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#o1-wall)" />
      <rect width="1200" height="540" fill="url(#o1-glow)" />

      {/* Jaya Ibrahim Inspired Timber Lattice Screens & Illuminated Niche Arches */}
      {[180, 600, 1020].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 82)`}>
          <path
            d="M -110,326 L -110,104 A 110,110 0 0 1 110,104 L 110,326 Z"
            fill={kempinskiActive ? '#0D234A' : '#242A33'}
            stroke="#B5A191"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
          <line x1="-110" y1="104" x2="110" y2="104" stroke="#B5A191" strokeOpacity="0.3" />
          <line x1="0" y1="-6" x2="0" y2="326" stroke="#B5A191" strokeOpacity="0.24" />
        </g>
      ))}

      {/* Sculptural Brass Chandelier */}
      <g transform="translate(600, 0)" stroke="#D6BE9F" fill="none">
        <line x1="0" y1="0" x2="0" y2="56" strokeWidth="2" />
        <ellipse cx="0" cy="68" rx="150" ry="18" strokeWidth="1.8" />
        <ellipse cx="0" cy="92" rx="96" ry="12" strokeWidth="1.4" />
        {[-125, -62, 0, 62, 125].map((x) => (
          <g key={x}>
            <circle cx={x} cy="62" r="3" fill="#FFF4D6" stroke="none" />
            {kempinskiActive && <circle cx={x} cy="62" r="10" fill="#FFE6B0" fillOpacity="0.16" stroke="none" />}
          </g>
        ))}
      </g>

      {/* Left: 15 Stamford White-Linen Table with BRITA Crystal Carafes OR Plastic Bottles */}
      <g transform="translate(275, 314)">
        <rect x="-118" y="34" width="236" height="60" fill="#FFFFFF" stroke="#B5A191" strokeWidth="1.6" />
        <rect x="-124" y="28" width="248" height="8" fill="#D4C2B0" />
        {kempinskiActive ? (
          <g>
            {[-72, -24, 24, 72].map((gx) => (
              <g key={gx}>
                <path d={`M ${gx - 6},28 L ${gx - 4},4 L ${gx + 4},4 L ${gx + 6},28 Z`} fill="#E5F4EE" stroke="#FFFFFF" strokeWidth="1.2" />
                <rect x={gx - 3} y="0" width="6" height="4" fill="#B5A191" />
              </g>
            ))}
            <circle cx="0" cy="18" r="11" fill="#1E4D3B" />
            <circle cx="-6" cy="14" r="5" fill="#F8F4EE" />
            <circle cx="6" cy="14" r="5" fill="#D4B595" />
          </g>
        ) : (
          <g>
            {[-64, -32, 0, 32, 64].map((px) => (
              <rect key={px} x={px - 5} y="4" width="10" height="24" rx="2" fill="#999FAA" fillOpacity="0.8" />
            ))}
          </g>
        )}
      </g>

      {/* Right: Espresso Coffee Briques & Smart Culinary Pass */}
      <g transform="translate(925, 314)">
        <rect x="-112" y="34" width="224" height="60" fill="#FAF8F5" stroke="#B5A191" strokeWidth="1.6" />
        <rect x="-70" y="8" width="38" height="26" fill="#5E4130" stroke="#B5A191" strokeWidth="1.4" />
        <rect x="-24" y="8" width="38" height="26" fill="#77543E" stroke="#B5A191" strokeWidth="1.4" />
        <circle cx="58" cy="20" r="15" fill={kempinskiActive ? '#1E4D3B' : '#6B7280'} stroke="#B5A191" strokeWidth="1.4" />
        <text x="58" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
          {kempinskiActive ? '−68%' : '0%'}
        </text>
      </g>

      {/* Polished Dark Marble Floor */}
      <rect x="0" y="408" width="1200" height="132" fill="#041533" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeOpacity="0.65" strokeWidth="2" />
    </svg>
  );
}

/* ============================================================================
   OVERVIEW (`/`) STAGE 2 — Post-Event: Saltwater Pool Living Greenery Wall & Legacy
   ============================================================================ */
function OverviewStage2GreenWallCourtyard() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="o2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8F5F0" />
          <stop offset="100%" stopColor="#EAE3D7" />
        </linearGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#o2-sky)" />

      {/* Living Botanical Green Wall (Inspired by Capitol Kempinski's Outdoor Pool Greenery) */}
      <rect x="110" y="76" width="980" height="332" fill="#1E4D3B" stroke="#B5A191" strokeWidth="2" />
      <g fill="#2C6850" fillOpacity="0.72">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={`a-${i}`} cx={155 + i * 68} cy={126 + (i % 2) * 28} r="36" />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={`b-${i}`} cx={175 + i * 66} cy={236 + (i % 3) * 22} r="38" fill="#163D2E" />
        ))}
      </g>

      {/* Center Limestone Heritage Medallion Arch Inset into Green Wall */}
      <g transform="translate(600, 108)">
        <path
          d="M -150,300 L -150,120 A 150,150 0 0 1 150,120 L 150,300 Z"
          fill="#FAF8F5"
          stroke="#B5A191"
          strokeWidth="2.4"
        />
        <circle cx="0" cy="148" r="88" fill="none" stroke="#B5A191" strokeWidth="1.4" />
        <circle cx="0" cy="148" r="58" fill="none" stroke="#1E4D3B" strokeOpacity="0.45" strokeDasharray="4 6" />
      </g>

      {/* Left: Soap for Hope & Artisan Linens Console */}
      <g transform="translate(260, 326)">
        <rect x="-78" y="20" width="156" height="62" fill="#FFFFFF" stroke="#B5A191" strokeWidth="1.6" />
        <rect x="-56" y="4" width="30" height="16" fill="#D9C5B4" />
        <rect x="-20" y="4" width="30" height="16" fill="#1E4D3B" />
        <rect x="18" y="4" width="36" height="16" fill="#B5A191" />
      </g>

      {/* Right: BE Health Community Tribute Console */}
      <g transform="translate(940, 326)">
        <rect x="-78" y="20" width="156" height="62" fill="#FFFFFF" stroke="#B5A191" strokeWidth="1.6" />
        <circle cx="0" cy="-2" r="18" fill="#B81D30" stroke="#FAF8F5" strokeWidth="2" />
        <path d="M -7,-2 H 7 M 0,-9 V 5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Warm Limestone Courtyard Terrace */}
      <rect x="0" y="408" width="1200" height="132" fill="#E6DED3" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
    </svg>
  );
}

/* ============================================================================
   CORPORATE STAGE 0 — Pre-Event: Capitol Building (1933) & Stamford House Portico
   ============================================================================ */
function CorporateStage0StamfordFacade() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="c0-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAEFF5" />
          <stop offset="56%" stopColor="#F8F7F4" />
          <stop offset="100%" stopColor="#EBE6DD" />
        </linearGradient>
        <linearGradient id="c0-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FAF8F5" />
          <stop offset="65%" stopColor="#EFEAE2" />
          <stop offset="100%" stopColor="#DCD3C7" />
        </linearGradient>
      </defs>

      {/* Crisp Daylight Luxury Architecture (NO dark cyber-neon!) */}
      <rect width="1200" height="540" fill="url(#c0-day)" />

      {/* Grand Neoclassical Capitol Building Elevation */}
      <g transform="translate(600, 48)">
        <polygon points="-350,96 0,0 350,96" fill="#FFFFFF" stroke="#B5A191" strokeWidth="2.2" />
        <polygon points="-285,84 0,20 285,84" fill="#F4EFE8" stroke="#B5A191" strokeWidth="1.2" />
        {/* Restrained StellarBlue & Emerald ISO Seal */}
        <circle cx="0" cy="58" r="19" fill="#02102A" stroke="#B5A191" strokeWidth="1.8" />
        <polyline points="-7,58 -2,63 8,53" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />

        <rect x="-374" y="96" width="748" height="28" fill="#EFEAE2" stroke="#B5A191" strokeWidth="1.4" />

        {/* Recessed StellarBlue & Heritage Glazed Bays */}
        {[-210, -70, 70, 210].map((bx) => (
          <g key={bx}>
            <path
              d={`M ${bx - 42},360 L ${bx - 42},186 A 42,42 0 0 1 ${bx + 42},186 L ${bx + 42},360 Z`}
              fill="#02102A"
              fillOpacity="0.88"
              stroke="#B5A191"
              strokeWidth="1.6"
            />
            <line x1={bx} y1="144" x2={bx} y2="360" stroke="#B5A191" strokeOpacity="0.45" />
            <line x1={bx - 42} y1="244" x2={bx + 42} y2="244" stroke="#B5A191" strokeOpacity="0.45" />
          </g>
        ))}

        {/* Five Fluted Limestone Heritage Columns */}
        {[-280, -140, 0, 140, 280].map((cx) => (
          <g key={cx}>
            <rect x={cx - 19} y="124" width="38" height="236" fill="url(#c0-col)" stroke="#B5A191" strokeWidth="1.4" />
            <line x1={cx - 6} y1="140" x2={cx - 6} y2="344" stroke="#CFC4B6" strokeWidth="1.6" />
            <line x1={cx + 6} y1="140" x2={cx + 6} y2="344" stroke="#CFC4B6" strokeWidth="1.6" />
            <rect x={cx - 25} y="124" width="50" height="14" fill="#E6DED3" stroke="#B5A191" />
            <rect x={cx - 25} y="346" width="50" height="14" fill="#E6DED3" stroke="#B5A191" />
          </g>
        ))}
      </g>

      {/* Lush Heritage Courtyard Greenery */}
      {[120, 1080].map((px) => (
        <g key={px} transform={`translate(${px}, 324)`}>
          <path d="M 0,10 C -36,-22 -48,-66 -22,-90 C -8,-56 -4,-26 0,10 Z" fill="#1E4D3B" />
          <path d="M 0,10 C 36,-22 48,-66 22,-90 C 8,-56 4,-26 0,10 Z" fill="#2D6A52" />
          <rect x="-24" y="10" width="48" height="74" fill="#02102A" stroke="#B5A191" strokeWidth="1.6" />
        </g>
      ))}

      {/* Sunlit Granite Forecourt */}
      <rect x="0" y="408" width="1200" height="132" fill="#E6E1D9" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
    </svg>
  );
}

/* ============================================================================
   CORPORATE STAGE 1 — During-Event: Sunlit Atelier Boardroom Salon (NO neon HUD!)
   ============================================================================ */
function CorporateStage1ExecutiveSalon({ kempinskiActive }: { kempinskiActive: boolean }) {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="c1-room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={kempinskiActive ? '#FAF8F5' : '#EFECE8'} />
          <stop offset="100%" stopColor={kempinskiActive ? '#EFEAE2' : '#E0DCD6'} />
        </linearGradient>
      </defs>

      {/* Bright, Refined Architectural Salon Walls */}
      <rect width="1200" height="540" fill="url(#c1-room)" />

      {/* Classical Coffered Wall Molding */}
      <g fill="none" stroke="#B5A191" strokeOpacity="0.5" strokeWidth="1.2">
        <rect x="44" y="44" width="1112" height="340" />
        <line x1="0" y1="364" x2="1200" y2="364" strokeOpacity="0.65" />
      </g>

      {/* Tall Daylight Heritage Windows with Views of Greenery */}
      {[155, 1045].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 68)`}>
          <path
            d="M -72,316 L -72,84 A 72,72 0 0 1 72,84 L 72,316 Z"
            fill={kempinskiActive ? '#FFFFFF' : '#E6E4E1'}
            stroke="#B5A191"
            strokeWidth="2"
          />
          {kempinskiActive && (
            <path d="M -52,316 C -42,240 -20,210 0,248 C 18,215 44,236 52,316 Z" fill="#1E4D3B" fillOpacity="0.18" />
          )}
          <line x1="0" y1="12" x2="0" y2="316" stroke="#B5A191" strokeOpacity="0.55" />
          <line x1="-72" y1="168" x2="72" y2="168" stroke="#B5A191" strokeOpacity="0.55" />
        </g>
      ))}

      {/* Framed Architectural Editorial ESG Plaque (Cream & StellarBlue — NOT a sci-fi monitor!) */}
      <g transform="translate(640, 88)">
        <rect
          x="-205"
          y="0"
          width="410"
          height="172"
          fill="#FFFFFF"
          stroke="#B5A191"
          strokeWidth="2"
        />
        <rect x="-195" y="10" width="390" height="152" fill="none" stroke="#B5A191" strokeOpacity="0.35" />
        <text
          x="-172"
          y="36"
          fill="#8E7765"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.4"
        >
          {kempinskiActive ? 'EARTHCHECK · ISO 20121 BENCHMARK' : 'CONVENTIONAL CONFERENCE BASELINE'}
        </text>
        <g transform="translate(-172, 56)">
          <text x="0" y="13" fill="#02102A" fontSize="12" fontWeight="500">
            Waste Diverted
          </text>
          <rect x="128" y="2" width="214" height="10" fill="#EFEAE2" />
          <rect
            x="128"
            y="2"
            width={kempinskiActive ? '184' : '38'}
            height="10"
            fill={kempinskiActive ? '#1E4D3B' : '#999FAA'}
          />

          <text x="0" y="48" fill="#02102A" fontSize="12" fontWeight="500">
            Catering Efficiency
          </text>
          <rect x="128" y="37" width="214" height="10" fill="#EFEAE2" />
          <rect
            x="128"
            y="37"
            width={kempinskiActive ? '198' : '54'}
            height="10"
            fill={kempinskiActive ? '#B5A191' : '#999FAA'}
          />

          <text x="0" y="83" fill="#02102A" fontSize="12" fontWeight="500">
            Plastic Reduction
          </text>
          <rect x="128" y="72" width="214" height="10" fill="#EFEAE2" />
          <rect
            x="128"
            y="72"
            width={kempinskiActive ? '204' : '24'}
            height="10"
            fill={kempinskiActive ? '#02102A' : '#B97272'}
          />
        </g>
      </g>

      {/* Warm Walnut Executive Conference Table */}
      <g transform="translate(600, 320)">
        <polygon points="-300,28 300,28 350,88 -350,88" fill="#6F4E37" stroke="#B5A191" strokeWidth="1.8" />
        <rect x="-256" y="88" width="26" height="44" fill="#462F20" />
        <rect x="230" y="88" width="26" height="44" fill="#462F20" />

        {kempinskiActive ? (
          <g>
            {[-185, -62, 62, 185].map((gx) => (
              <g key={gx} transform={`translate(${gx}, 28)`}>
                <path d="M -7,0 L -4,-26 L 4,-26 L 7,0 Z" fill="#E5F4EE" stroke="#1E4D3B" strokeWidth="1.2" />
                <rect x="-3.5" y="-31" width="7" height="5" fill="#B5A191" />
                <rect x="14" y="-12" width="11" height="12" fill="#FFFFFF" fillOpacity="0.8" stroke="#B5A191" strokeWidth="0.8" />
              </g>
            ))}
            <ellipse cx="0" cy="24" rx="34" ry="10" fill="#1E4D3B" />
            <circle cx="-11" cy="15" r="8" fill="#2E6B52" />
            <circle cx="11" cy="15" r="8" fill="#FAF8F5" />
          </g>
        ) : (
          <g>
            {[-200, -130, -60, 10, 80, 150, 210].map((px) => (
              <g key={px} transform={`translate(${px}, 28)`}>
                <rect x="-6" y="-26" width="12" height="26" rx="2" fill="#CBD5E1" stroke="#94A3B8" />
                <rect x="-4" y="-31" width="8" height="5" fill="#64748B" />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* Herringbone Hardwood Salon Floor */}
      <rect x="0" y="408" width="1200" height="132" fill="#E4DBD0" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
    </svg>
  );
}

/* ============================================================================
   CORPORATE STAGE 2 — Post-Event: Civic District Dusk & Executive Boardroom
   ============================================================================ */
function CorporateStage2CivicBoardroom() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="c2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#02102A" />
          <stop offset="65%" stopColor="#0C2147" />
          <stop offset="100%" stopColor="#1D3557" />
        </linearGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#c2-sky)" />
      <ellipse cx="600" cy="406" rx="540" ry="120" fill="#B5A191" fillOpacity="0.22" />

      {/* Singapore Civic District Silhouette: St. Andrew's Cathedral Spire, National Gallery Dome & Marina */}
      <g fill="#081833" stroke="#B5A191" strokeOpacity="0.55" strokeWidth="1.3">
        {/* St. Andrew's Cathedral Spire (Directly opposite Capitol Kempinski!) */}
        <polygon points="154,408 176,184 198,408" />
        <rect x="130" y="294" width="92" height="114" />
        {/* National Gallery / Former Supreme Court Classical Dome */}
        <path d="M 270,408 L 270,296 A 68,68 0 0 1 406,296 L 406,408 Z" fill="#0D2245" />
        {/* Marina Skyline */}
        <rect x="820" y="170" width="48" height="238" />
        <rect x="890" y="170" width="48" height="238" />
        <rect x="960" y="170" width="48" height="238" />
        <path d="M 796,172 Q 914,152 1034,172 L 1024,186 Q 914,170 806,186 Z" fill="#B5A191" />
      </g>

      {/* Warm Illuminated Executive Windows */}
      <g fill="#F3DFC1" fillOpacity="0.72">
        {[836, 906, 976].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="210" width="8" height="14" />
            <rect x={wx} y="256" width="8" height="14" />
            <rect x={wx} y="302" width="8" height="14" />
          </g>
        ))}
      </g>

      {/* Crisp Ivory Board Presentation Easel */}
      <g transform="translate(600, 120)">
        <rect x="-152" y="0" width="304" height="178" fill="#FFFFFF" stroke="#B5A191" strokeWidth="2.2" />
        <rect x="-152" y="0" width="304" height="32" fill="#02102A" />
        <text x="0" y="20.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" letterSpacing="2">
          BOARD-READY ESG BRIEF
        </text>
        <rect x="-112" y="108" width="30" height="44" fill="#02102A" />
        <rect x="-66" y="84" width="30" height="68" fill="#1E4D3B" />
        <rect x="-20" y="56" width="30" height="96" fill="#B5A191" />
        <text x="78" y="82" textAnchor="middle" fill="#02102A" fontSize="22" fontWeight="600">
          97.3%
        </text>
        <text x="78" y="102" textAnchor="middle" fill="#8E7765" fontSize="9.5" fontWeight="600" letterSpacing="1">
          SUPPLIER ETHICS
        </text>
        <text x="78" y="132" textAnchor="middle" fill="#1E4D3B" fontSize="16" fontWeight="600">
          Scope 3 ✓
        </text>
      </g>

      <rect x="0" y="408" width="1200" height="132" fill="#04122B" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
    </svg>
  );
}

/* ============================================================================
   WEDDING STAGES 0, 1, 2 — Romantic Kempinski Conservatory, Ballroom & Courtyard
   ============================================================================ */
function WeddingStage0Conservatory() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="w0-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF3EB" />
          <stop offset="100%" stopColor="#F0E1D6" />
        </linearGradient>
        <linearGradient id="w0-sun" x1="0.7" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#F9DFC8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#w0-sky)" />
      <rect x="0" y="54" width="1200" height="354" fill="#F8ECE4" fillOpacity="0.8" />

      {/* Flanking Heritage Conservatory Arches */}
      {[150, 1050].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 92)`}>
          <path d="M -78,316 L -78,108 A 78,78 0 0 1 78,108 L 78,316 Z" fill="#FFFDF9" stroke="#B5A191" strokeWidth="2" />
          <line x1="-78" y1="108" x2="78" y2="108" stroke="#B5A191" strokeOpacity="0.55" />
          <line x1="0" y1="30" x2="0" y2="316" stroke="#B5A191" strokeOpacity="0.45" />
          <line x1="-78" y1="205" x2="78" y2="205" stroke="#B5A191" strokeOpacity="0.38" />
        </g>
      ))}

      {/* Grand Center Palladian Conservatory Arch with Coral, Blush & Olive Florals */}
      <g transform="translate(610, 74)">
        <path d="M -185,334 L -185,154 A 185,185 0 0 1 185,154 L 185,334 Z" fill="#FFFFFF" stroke="#B5A191" strokeWidth="2.6" />
        <g stroke="#C8B4A2" strokeOpacity="0.55" strokeWidth="1.2" fill="none">
          <line x1="-185" y1="154" x2="185" y2="154" />
          <line x1="0" y1="-31" x2="0" y2="334" />
          <line x1="-130" y1="24" x2="0" y2="154" />
          <line x1="130" y1="24" x2="0" y2="154" />
          <path d="M -92,154 A 92,92 0 0 1 92,154" />
          <line x1="-92" y1="154" x2="-92" y2="334" />
          <line x1="92" y1="154" x2="92" y2="334" />
          <line x1="-185" y1="244" x2="185" y2="244" />
        </g>
        <path
          d="M -190,260 C -205,112 -140,-24 0,-36 C 140,-24 205,112 190,260"
          fill="none"
          stroke="#4F7F60"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g>
          <circle cx="-184" cy="116" r="15" fill="#E38A91" />
          <circle cx="-150" cy="40" r="17" fill="#F4B2B5" />
          <circle cx="-88" cy="-16" r="18" fill="#DD7781" />
          <circle cx="-12" cy="-36" r="19" fill="#FAD5CE" />
          <circle cx="68" cy="-24" r="17" fill="#E38A91" />
          <circle cx="138" cy="24" r="17" fill="#E8BE8C" />
          <circle cx="182" cy="102" r="16" fill="#DD7781" />
        </g>
        {[-240, 194].map((x) => (
          <g key={x}>
            <rect x={x} y="-14" width="46" height="348" fill="#FAF5EF" stroke="#B5A191" strokeWidth="1.6" />
            <line x1={x + 15} y1="12" x2={x + 15} y2="318" stroke="#DED2C5" strokeWidth="2" />
            <line x1={x + 31} y1="12" x2={x + 31} y2="318" stroke="#DED2C5" strokeWidth="2" />
          </g>
        ))}
      </g>

      {[305, 920].map((px) => (
        <g key={px} transform={`translate(${px}, 318)`}>
          <path d="M 0,10 C -34,-18 -46,-56 -22,-78 C -10,-48 -4,-22 0,10 Z" fill="#457456" />
          <path d="M 0,10 C 34,-18 46,-56 22,-78 C 10,-48 4,-22 0,10 Z" fill="#5D906D" />
          <path d="M -24,10 L 24,10 L 18,82 L -18,82 Z" fill="#B5A191" stroke="#8E7765" strokeWidth="1.4" />
        </g>
      ))}

      <rect x="0" y="408" width="1200" height="132" fill="#EFE4DB" />
      <polygon points="490,408 730,408 850,540 370,540" fill="#FFFDF9" fillOpacity="0.72" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
      <polygon points="570,0 870,0 550,540 230,540" fill="url(#w0-sun)" />
    </svg>
  );
}

function WeddingStage1AltarBanquet({ kempinskiActive }: { kempinskiActive: boolean }) {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="w1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={kempinskiActive ? '#261221' : '#241E22'} />
          <stop offset="100%" stopColor="#120810" />
        </linearGradient>
        <radialGradient id="w1-glow" cx="50%" cy="20%" r="52%">
          <stop offset="0%" stopColor={kempinskiActive ? '#FBE0B0' : '#999FAA'} stopOpacity={kempinskiActive ? '0.32' : '0.14'} />
          <stop offset="100%" stopColor="#120810" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#w1-bg)" />
      <rect width="1200" height="540" fill="url(#w1-glow)" />

      {[120, 1080].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 66)`}>
          <path
            d="M -70,336 L -70,86 A 70,70 0 0 1 70,86 L 70,336 Z"
            fill={kempinskiActive ? '#DFAA82' : '#585258'}
            fillOpacity="0.22"
            stroke="#D6BE9F"
            strokeWidth="1.8"
          />
          <line x1="0" y1="16" x2="0" y2="336" stroke="#D6BE9F" strokeOpacity="0.35" />
        </g>
      ))}

      <g fill="none" stroke={kempinskiActive ? '#E8C690' : '#857C80'} strokeWidth="1.4" strokeOpacity="0.65">
        <path d="M 0,46 Q 300,136 600,66 T 1200,48" />
        <path d="M 0,88 Q 300,166 600,102 T 1200,86" strokeOpacity="0.4" />
      </g>

      <g transform="translate(600, 0)" stroke="#E8C690" fill="none">
        <line x1="0" y1="0" x2="0" y2="54" strokeWidth="2.2" />
        <ellipse cx="0" cy="64" rx="135" ry="18" strokeWidth="2" />
        <ellipse cx="0" cy="86" rx="92" ry="13" strokeWidth="1.5" />
        {[-115, -58, 0, 58, 115].map((x) => (
          <circle key={x} cx={x} cy="58" r="3.2" fill={kempinskiActive ? '#FFF4CE' : '#A8A0A4'} stroke="none" />
        ))}
      </g>

      {/* Floral Altar Arch */}
      <g transform="translate(600, 146)">
        <path d="M -140,262 L -140,104 A 140,140 0 0 1 140,104 L 140,262" fill="none" stroke="#D6BE9F" strokeWidth="5.5" />
        {kempinskiActive && (
          <>
            <path d="M -140,210 L -140,104 A 140,140 0 0 1 140,104 L 140,210" fill="none" stroke="#4F8462" strokeWidth="9" />
            <circle cx="-132" cy="56" r="13" fill="#E88A92" />
            <circle cx="-78" cy="-8" r="15" fill="#FAD2CA" />
            <circle cx="0" cy="-36" r="17" fill="#E37C86" />
            <circle cx="80" cy="-8" r="15" fill="#E8BE8C" />
            <circle cx="132" cy="56" r="13" fill="#E88A92" />
          </>
        )}
      </g>

      {/* Banquet Table with BRITA Carafes vs Plastic Bottles */}
      <g transform="translate(255, 326)">
        <rect x="-118" y="34" width="236" height="58" fill="#FAF4EE" stroke="#B5A191" strokeWidth="1.6" />
        {[-82, 82].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="34" x2={cx} y2="10" stroke="#E5BA80" strokeWidth="2.4" />
            <ellipse cx={cx} cy="4" rx="4" ry="6.5" fill={kempinskiActive ? '#FFE499' : '#A8A0A4'} />
          </g>
        ))}
        {kempinskiActive ? (
          <g>
            <circle cx="0" cy="18" r="15" fill="#4F8462" />
            <circle cx="-9" cy="14" r="7.5" fill="#F4A8AA" />
            <circle cx="9" cy="14" r="7.5" fill="#FFE2B3" />
            {[-42, 42].map((gx) => (
              <g key={gx}>
                <path d={`M ${gx - 6},34 L ${gx - 4},12 L ${gx + 4},12 L ${gx + 6},34 Z`} fill="#E5F4EE" stroke="#FFFFFF" strokeWidth="1.2" />
                <rect x={gx - 3} y="8" width="6" height="4" fill="#D5B272" />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {[-50, -25, 0, 25, 50].map((px) => (
              <rect key={px} x={px - 5} y="10" width="10" height="24" rx="2" fill="#94A3B8" />
            ))}
          </g>
        )}
      </g>

      {/* Tiered Wedding Cake */}
      <g transform="translate(945, 316)">
        <rect x="-92" y="44" width="184" height="58" fill="#FAF4EE" stroke="#B5A191" strokeWidth="1.6" />
        <rect x="-44" y="18" width="88" height="26" fill="#FFFFFF" stroke="#D7C3B0" />
        <rect x="-30" y="-6" width="60" height="24" fill="#FFFFFF" stroke="#D7C3B0" />
        <rect x="-18" y="-26" width="36" height="20" fill="#FFFFFF" stroke="#D7C3B0" />
        <circle cx="0" cy="-32" r="6.5" fill="#E38A91" />
      </g>

      <rect x="0" y="408" width="1200" height="132" fill={kempinskiActive ? '#210F1B' : '#1A1618'} />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#D6BE9F" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

function WeddingStage2GoldenCourtyard() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="w2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBE5D4" />
          <stop offset="100%" stopColor="#EED4BE" />
        </linearGradient>
      </defs>
      <rect width="1200" height="540" fill="url(#w2-sky)" />
      <circle cx="620" cy="230" r="140" fill="#FFF8E8" fillOpacity="0.9" />
      <g transform="translate(620, 222)" fill="none" stroke="#B5A191">
        <circle r="192" strokeWidth="2.2" />
        <circle r="150" strokeWidth="1.5" />
        <circle r="108" stroke="#D97B82" strokeWidth="1.4" strokeDasharray="5 6" />
        {[-166, 126].map((cx) => (
          <rect key={cx} x={cx} y="-4" width="40" height="190" fill="#FAF4EE" stroke="#B5A191" strokeWidth="1.5" />
        ))}
      </g>
      {[200, 980].map((lx) => (
        <g key={lx} transform={`translate(${lx}, 98)`}>
          <line x1="0" y1="-100" x2="0" y2="0" stroke="#B5A191" strokeWidth="1.2" />
          <rect x="-14" y="0" width="28" height="36" rx="8" fill="#FFE4A6" stroke="#C59B5F" strokeWidth="1.5" />
        </g>
      ))}
      <g transform="translate(215, 322)">
        <rect x="-70" y="20" width="140" height="66" fill="#FFFFFF" stroke="#B5A191" strokeWidth="1.6" />
        <rect x="-54" y="4" width="46" height="16" fill="#E38A91" />
        <rect x="8" y="6" width="24" height="14" fill="#1E4D3B" />
        <rect x="36" y="6" width="24" height="14" fill="#B5A191" />
      </g>
      <rect x="0" y="408" width="1200" height="132" fill="#E8D7C7" />
      <ellipse cx="620" cy="482" rx="310" ry="34" fill="#3B6E68" fillOpacity="0.65" stroke="#B5A191" strokeWidth="2" />
      <line x1="0" y1="408" x2="1200" y2="408" stroke="#B5A191" strokeWidth="2" />
    </svg>
  );
}
