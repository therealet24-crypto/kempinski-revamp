import type { ReactNode } from 'react';

interface SceneProps {
  className?: string;
}

/**
 * Rich, layered neoclassical architectural scenes for Pre-Event, During-Event,
 * and Post-Event environments across Flagship (`/`), Weddings (`/weddings`),
 * and Corporate (`/corporate`).
 *
 * Performance guarantee: Zero SVG filter primitives (no feBlur / feTurbulence),
 * zero JS scroll loops — 100% crisp GPU-composited tonal architecture at 60-120fps.
 */

/* ============================================================================
   FLAGSHIP HERO SCENE — 15 Stamford Road Neoclassical Colonnade & Golden Atrium
   ============================================================================ */
export function FlagshipHeritageHeroScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(62% 54% at 72% 18%, rgba(197,162,103,0.22), transparent 64%), radial-gradient(50% 52% at 16% 84%, rgba(31,107,78,0.24), transparent 65%), linear-gradient(168deg, #0D141C 0%, #131D28 52%, #0B1118 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="fh-sunshaft" x1="0.72" y1="0" x2="0.45" y2="1">
            <stop offset="0%" stopColor="#F5DEBA" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#C5A267" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#C5A267" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fh-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1D2A38" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#263546" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#151F2B" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="fh-arch-light" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#EBD0A4" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#C5A267" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0D141C" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Diagonal atrium sunbeams */}
        <polygon points="880,0 1240,0 920,900 540,900" fill="url(#fh-sunshaft)" />
        <polygon points="1240,0 1420,0 1160,900 980,900" fill="url(#fh-sunshaft)" opacity="0.55" />

        {/* Architectural Capitol Facade Massing on Right Half */}
        <g transform="translate(970, 96)">
          {/* Pediment crown with stone fill */}
          <polygon
            points="-360,126 0,0 360,126"
            fill="url(#fh-stone)"
            stroke="#C5A267"
            strokeOpacity="0.42"
            strokeWidth="1.3"
          />
          <polygon
            points="-300,114 0,24 300,114"
            fill="#111A24"
            fillOpacity="0.75"
            stroke="#C5A267"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          {/* Entablature frieze */}
          <rect
            x="-385"
            y="126"
            width="770"
            height="34"
            fill="#192533"
            stroke="#C5A267"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          {/* Recessed sunlit arched portico bays */}
          {[-230, -76, 76, 230].map((bx) => (
            <g key={bx}>
              <path
                d={`M ${bx - 50},640 L ${bx - 50},290 A 50,50 0 0 1 ${bx + 50},290 L ${bx + 50},640 Z`}
                fill="url(#fh-arch-light)"
                stroke="#C5A267"
                strokeOpacity="0.36"
                strokeWidth="1.1"
              />
              <line x1={bx} y1="240" x2={bx} y2="640" stroke="#C5A267" strokeOpacity="0.18" />
              <line x1={bx - 50} y1="360" x2={bx + 50} y2="360" stroke="#C5A267" strokeOpacity="0.18" />
              <line x1={bx - 50} y1="490" x2={bx + 50} y2="490" stroke="#C5A267" strokeOpacity="0.18" />
            </g>
          ))}
          {/* Fluted Heritage Columns */}
          {[-310, -154, 0, 154, 310].map((cx) => (
            <g key={cx}>
              <rect
                x={cx - 20}
                y="160"
                width="40"
                height="480"
                fill="url(#fh-stone)"
                stroke="#C5A267"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <line x1={cx - 7} y1="184" x2={cx - 7} y2="622" stroke="#E5C896" strokeOpacity="0.16" />
              <line x1={cx + 7} y1="184" x2={cx + 7} y2="622" stroke="#080D12" strokeOpacity="0.45" />
              <rect
                x={cx - 28}
                y="160"
                width="56"
                height="18"
                fill="#223142"
                stroke="#C5A267"
                strokeOpacity="0.45"
              />
              <rect
                x={cx - 28}
                y="622"
                width="56"
                height="18"
                fill="#182430"
                stroke="#C5A267"
                strokeOpacity="0.4"
              />
            </g>
          ))}
          {/* Stylobate steps */}
          <rect x="-410" y="640" width="820" height="18" fill="#17222F" stroke="#C5A267" strokeOpacity="0.35" />
          <rect x="-440" y="658" width="880" height="22" fill="#121B25" stroke="#C5A267" strokeOpacity="0.22" />
        </g>

        {/* Ground reflection datum */}
        <line x1="0" y1="776" x2="1440" y2="776" stroke="#C5A267" strokeOpacity="0.22" strokeWidth="1" />
      </svg>
    </div>
  );
}

/* ============================================================================
   FLAGSHIP INTERACTIVE STAGE BACKDROP — Changes for Pre / During / Post on `/`
   ============================================================================ */
export function FlagshipStageScene({
  stage,
  className = '',
}: {
  stage: 'pre-event' | 'during-event' | 'post-event';
  className?: string;
}) {
  if (stage === 'pre-event') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
        style={{
          background:
            'radial-gradient(60% 55% at 75% 15%, rgba(255,248,236,0.92), transparent 64%), radial-gradient(50% 50% at 15% 88%, rgba(45,94,76,0.12), transparent 65%), linear-gradient(180deg, #FBF8F2 0%, #F2EADE 100%)',
        }}
      >
        <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <linearGradient id="fp-beam" x1="0.8" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E6D2B2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="860,0 1280,0 900,760 480,760" fill="url(#fp-beam)" />
          {/* Architectural Elevation Blueprint & Sunlit Stone Colonnade */}
          <g transform="translate(1010, 72)">
            <path
              d="M -260,610 L -260,230 A 260,260 0 0 1 260,230 L 260,610 Z"
              fill="#FFFFFF"
              fillOpacity="0.42"
              stroke="#B6935A"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <path
              d="M -216,610 L -216,230 A 216,216 0 0 1 216,230 L 216,610"
              fill="none"
              stroke="#2D5E4C"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <g stroke="#B6935A" strokeOpacity="0.3" strokeWidth="1">
              <line x1="-260" y1="230" x2="260" y2="230" />
              <line x1="0" y1="-30" x2="0" y2="610" />
              <line x1="-160" y1="90" x2="0" y2="230" />
              <line x1="160" y1="90" x2="0" y2="230" />
              <circle cx="0" cy="230" r="110" fill="none" />
              <line x1="-216" y1="360" x2="216" y2="360" />
              <line x1="-216" y1="490" x2="216" y2="490" />
            </g>
          </g>
          <line x1="0" y1="682" x2="1440" y2="682" stroke="#B6935A" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  if (stage === 'during-event') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
        style={{
          background:
            'radial-gradient(58% 50% at 72% 16%, rgba(197,162,103,0.22), transparent 62%), radial-gradient(52% 52% at 22% 85%, rgba(31,107,78,0.24), transparent 65%), linear-gradient(168deg, #101A22 0%, #15232E 56%, #0D161D 100%)',
        }}
      >
        <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="fd-glow" cx="72%" cy="24%" r="48%">
              <stop offset="0%" stopColor="#FFE6B8" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#C5A267" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#101A22" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="760" fill="url(#fd-glow)" />
          {/* Grand Heritage Salon Arches & Warm Hospitality Chandelier Geometry */}
          <g transform="translate(1020, 0)">
            <line x1="0" y1="0" x2="0" y2="96" stroke="#E5C896" strokeOpacity="0.5" strokeWidth="1.5" />
            <ellipse cx="0" cy="112" rx="180" ry="22" fill="none" stroke="#E5C896" strokeOpacity="0.45" strokeWidth="1.3" />
            <ellipse cx="0" cy="144" rx="126" ry="16" fill="none" stroke="#E5C896" strokeOpacity="0.35" strokeWidth="1.1" />
            <ellipse cx="0" cy="172" rx="76" ry="10" fill="none" stroke="#E5C896" strokeOpacity="0.28" strokeWidth="1" />
            {[-160, -106, -53, 0, 53, 106, 160].map((x) => (
              <g key={x}>
                <circle cx={x} cy="106" r="3" fill="#FFF3D4" fillOpacity="0.9" />
                <circle cx={x} cy="106" r="10" fill="#FFE0A3" fillOpacity="0.16" />
              </g>
            ))}
            {/* Symmetrical Salon Windows */}
            {[-250, 250].map((wx) => (
              <path
                key={wx}
                d={`M ${wx - 70},680 L ${wx - 70},240 A 70,70 0 0 1 ${wx + 70},240 L ${wx + 70},680 Z`}
                fill="#1D2F3B"
                fillOpacity="0.45"
                stroke="#C5A267"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
            ))}
          </g>
          {/* Flowing circularity arcs linking kitchen, table & energy */}
          <g fill="none" stroke="#34B384" strokeOpacity="0.22" strokeWidth="1.4">
            <path d="M 0,620 C 360,540 620,660 1020,560 C 1220,510 1340,560 1440,530" />
            <path d="M 0,656 C 360,576 620,696 1020,596 C 1220,546 1340,596 1440,566" stroke="#C5A267" strokeOpacity="0.24" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(60% 54% at 74% 24%, rgba(255,244,224,0.92), transparent 64%), radial-gradient(50% 52% at 18% 85%, rgba(197,162,103,0.18), transparent 65%), linear-gradient(180deg, #FBF6EE 0%, #EFE4D2 100%)',
      }}
    >
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* Golden-Hour Coffered Dome & Rippling Circular Community Legacy */}
        <g transform="translate(1030, 290)" fill="none" stroke="#B6935A">
          <circle r="270" fill="#FFF8EC" fillOpacity="0.45" strokeOpacity="0.34" strokeWidth="1.4" />
          <circle r="210" strokeOpacity="0.42" strokeWidth="1.2" />
          <circle r="150" stroke="#2D5E4C" strokeOpacity="0.32" strokeWidth="1.1" strokeDasharray="4 6" />
          <circle r="92" strokeOpacity="0.36" strokeWidth="1.1" />
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * 92}
                y1={Math.sin(rad) * 92}
                x2={Math.cos(rad) * 270}
                y2={Math.sin(rad) * 270}
                strokeOpacity="0.2"
              />
            );
          })}
        </g>
        <g fill="none" stroke="#B6935A">
          <line x1="0" y1="628" x2="1440" y2="628" strokeOpacity="0.38" strokeWidth="1.2" />
          <ellipse cx="1030" cy="692" rx="340" ry="38" strokeOpacity="0.3" strokeWidth="1.2" />
          <ellipse cx="1030" cy="692" rx="220" ry="24" stroke="#2D5E4C" strokeOpacity="0.28" strokeWidth="1.1" />
          <ellipse cx="1030" cy="692" rx="110" ry="12" strokeOpacity="0.38" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   WEDDING SCENE 1: PRE-WEDDING — Sunlit Neoclassical Conservatory & Ceremony Arch
   ============================================================================ */
export function WeddingPreEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(64% 55% at 64% 12%, rgba(255,248,242,0.96), transparent 64%), radial-gradient(54% 56% at 18% 88%, rgba(217,163,160,0.34), transparent 68%), linear-gradient(180deg, #FDF6F0 0%, #F4E4D8 56%, #E9D3C5 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="wp-sunbeam" x1="0.72" y1="0" x2="0.45" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.76" />
            <stop offset="58%" stopColor="#FCE7D3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FCE7D3" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wp-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFE0D4" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#E1C9B9" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="wp-arch-sky" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#FDEEE4" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F5DCD3" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="wp-aisle" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F3E2D8" stopOpacity="0.52" />
          </linearGradient>
        </defs>

        {/* Tonal architectural colonnade backdrop walls */}
        <rect x="0" y="96" width="1440" height="580" fill="url(#wp-wall)" />

        {/* Secondary arched conservatory bays with sunlit glass */}
        {[175, 435, 1345].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 136)`}>
            <path
              d="M -98,540 L -98,210 A 98,98 0 0 1 98,210 L 98,540 Z"
              fill="#FFF8F1"
              fillOpacity="0.48"
              stroke="#B68B5B"
              strokeOpacity="0.38"
              strokeWidth="1.2"
            />
            <line x1="-98" y1="210" x2="98" y2="210" stroke="#B68B5B" strokeOpacity="0.3" />
            <line x1="0" y1="112" x2="0" y2="540" stroke="#B68B5B" strokeOpacity="0.28" />
            <line x1="-98" y1="350" x2="98" y2="350" stroke="#B68B5B" strokeOpacity="0.24" />
            <line x1="-98" y1="460" x2="98" y2="460" stroke="#B68B5B" strokeOpacity="0.24" />
          </g>
        ))}

        {/* Grand Sunlit Ceremony Archway (Palladian Conservatory Centerpiece) */}
        <g transform="translate(895, 120)">
          {/* Luminous recessed alcove */}
          <path
            d="M -230,556 L -230,224 A 230,230 0 0 1 230,224 L 230,556 Z"
            fill="url(#wp-arch-sky)"
          />
          {/* Molded stone archivolts */}
          <path
            d="M -252,556 L -252,224 A 252,252 0 0 1 252,224 L 252,556"
            fill="none"
            stroke="#A87C4F"
            strokeOpacity="0.62"
            strokeWidth="2"
          />
          <path
            d="M -230,556 L -230,224 A 230,230 0 0 1 230,224 L 230,556"
            fill="none"
            stroke="#C39A6B"
            strokeOpacity="0.58"
            strokeWidth="1.4"
          />
          {/* Fanlight radial conservatory ribs */}
          <g stroke="#B68B5B" strokeOpacity="0.4" strokeWidth="1.1" fill="none">
            <line x1="-230" y1="224" x2="230" y2="224" />
            <line x1="0" y1="-6" x2="0" y2="224" />
            <line x1="-162" y1="62" x2="0" y2="224" />
            <line x1="162" y1="62" x2="0" y2="224" />
            <line x1="-212" y1="138" x2="0" y2="224" />
            <line x1="212" y1="138" x2="0" y2="224" />
            <line x1="-88" y1="12" x2="0" y2="224" />
            <line x1="88" y1="12" x2="0" y2="224" />
            <path d="M -112,224 A 112,112 0 0 1 112,224" />
          </g>
          {/* Tall French conservatory mullions */}
          <g stroke="#B68B5B" strokeOpacity="0.34" fill="none" strokeWidth="1.1">
            <line x1="0" y1="224" x2="0" y2="556" />
            <line x1="-115" y1="224" x2="-115" y2="556" />
            <line x1="115" y1="224" x2="115" y2="556" />
            <line x1="-230" y1="336" x2="230" y2="336" />
            <line x1="-230" y1="448" x2="230" y2="448" />
          </g>
          {/* Subtle botanical olive & blush floral garland tracing the arch */}
          <path
            d="M -212,330 C -228,176 -160,34 0,20 C 160,34 228,176 212,330"
            fill="none"
            stroke="#879A73"
            strokeOpacity="0.45"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <g fill="#D9A3A0" fillOpacity="0.58">
            <circle cx="-186" cy="126" r="13" />
            <circle cx="-132" cy="54" r="14" />
            <circle cx="-54" cy="24" r="15" />
            <circle cx="38" cy="22" r="15" />
            <circle cx="122" cy="48" r="14" />
            <circle cx="182" cy="120" r="13" />
          </g>
          <g fill="#C97F7C" fillOpacity="0.45">
            <circle cx="-164" cy="88" r="9" />
            <circle cx="-92" cy="34" r="9" />
            <circle cx="0" cy="18" r="10" />
            <circle cx="84" cy="34" r="9" />
            <circle cx="158" cy="84" r="9" />
          </g>

          {/* Fluted Limestone Pilasters */}
          {[-306, 252].map((px) => (
            <g key={px}>
              <rect
                x={px}
                y="0"
                width="54"
                height="556"
                fill="#F7ECE3"
                fillOpacity="0.88"
                stroke="#B68B5B"
                strokeOpacity="0.48"
                strokeWidth="1.2"
              />
              <line x1={px + 14} y1="26" x2={px + 14} y2="530" stroke="#C39A6B" strokeOpacity="0.3" />
              <line x1={px + 27} y1="26" x2={px + 27} y2="530" stroke="#C39A6B" strokeOpacity="0.3" />
              <line x1={px + 40} y1="26" x2={px + 40} y2="530" stroke="#C39A6B" strokeOpacity="0.3" />
              <rect x={px - 7} y="0" width="68" height="22" fill="#EFE0D3" stroke="#B68B5B" strokeOpacity="0.5" />
              <rect x={px - 7} y="532" width="68" height="24" fill="#E6D2C2" stroke="#B68B5B" strokeOpacity="0.5" />
            </g>
          ))}
        </g>

        {/* Classical Entablature Cornice */}
        <rect x="0" y="76" width="1440" height="44" fill="#F5E9DF" fillOpacity="0.85" />
        <line x1="0" y1="96" x2="1440" y2="96" stroke="#B68B5B" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="0" y1="120" x2="1440" y2="120" stroke="#B68B5B" strokeOpacity="0.55" strokeWidth="1.5" />

        {/* Marble Floor & Ceremony Aisle Perspective */}
        <rect x="0" y="676" width="1440" height="224" fill="#EDDCD0" />
        <polygon points="780,676 1010,676 1160,900 630,900" fill="url(#wp-aisle)" stroke="#C39A6B" strokeOpacity="0.38" />
        <g stroke="#B68B5B" strokeOpacity="0.28" strokeWidth="1">
          <line x1="0" y1="676" x2="1440" y2="676" strokeWidth="1.4" strokeOpacity="0.48" />
          <line x1="895" y1="676" x2="210" y2="900" />
          <line x1="895" y1="676" x2="1440" y2="856" />
          <line x1="0" y1="744" x2="1440" y2="744" strokeOpacity="0.2" />
          <line x1="0" y1="824" x2="1440" y2="824" strokeOpacity="0.2" />
        </g>

        {/* Diagonal Golden Morning Sunbeams sweeping across the conservatory */}
        <polygon points="840,0 1160,0 790,900 410,900" fill="url(#wp-sunbeam)" />
        <polygon points="1180,0 1370,0 1090,900 900,900" fill="url(#wp-sunbeam)" opacity="0.55" />
      </svg>
    </div>
  );
}

/* ============================================================================
   WEDDING SCENE 2: DURING-EVENT — Candlelit Grand Heritage Ballroom
   ============================================================================ */
export function WeddingDuringEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(62% 48% at 50% 8%, rgba(235,196,142,0.24), transparent 62%), radial-gradient(48% 55% at 14% 78%, rgba(201,127,124,0.22), transparent 65%), radial-gradient(48% 55% at 86% 78%, rgba(195,154,107,0.18), transparent 65%), linear-gradient(168deg, #2D1522 0%, #190B13 56%, #11060C 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="wd-chandelier-aura" cx="50%" cy="16%" r="46%">
            <stop offset="0%" stopColor="#FFE6BA" stopOpacity="0.36" />
            <stop offset="45%" stopColor="#C39A6B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#190B13" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wd-window-amber" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#F6D5A3" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#D9A3A0" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#190B13" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#wd-chandelier-aura)" />

        {/* Tall Illuminated Heritage Ballroom Windows */}
        {[140, 1300].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 110)`}>
            <path
              d="M -92,600 L -92,130 A 92,92 0 0 1 92,130 L 92,600 Z"
              fill="url(#wd-window-amber)"
              stroke="#D8B180"
              strokeOpacity="0.48"
              strokeWidth="1.5"
            />
            <g stroke="#D8B180" strokeOpacity="0.28" strokeWidth="1">
              <line x1="-92" y1="130" x2="92" y2="130" />
              <line x1="0" y1="38" x2="0" y2="600" />
              <line x1="-92" y1="270" x2="92" y2="270" />
              <line x1="-92" y1="410" x2="92" y2="410" />
              <line x1="-92" y1="540" x2="92" y2="540" />
            </g>
          </g>
        ))}

        {/* Draped Golden String Lights & Grand Crystal Chandelier */}
        <g stroke="#E4BE8E" fill="none">
          <path d="M 0,68 Q 360,185 720,92 T 1440,76" strokeOpacity="0.34" strokeWidth="1.1" />
          <path d="M 0,118 Q 360,225 720,136 T 1440,122" strokeOpacity="0.22" strokeWidth="1" />
        </g>

        <g transform="translate(720, 0)" stroke="#E8C698" fill="none">
          <line x1="0" y1="0" x2="0" y2="70" strokeOpacity="0.6" strokeWidth="1.6" />
          <ellipse cx="0" cy="84" rx="170" ry="20" strokeOpacity="0.54" strokeWidth="1.4" />
          <ellipse cx="0" cy="112" rx="124" ry="15" strokeOpacity="0.44" strokeWidth="1.2" />
          <ellipse cx="0" cy="136" rx="76" ry="10" strokeOpacity="0.36" strokeWidth="1.1" />
          {[-150, -100, -50, 0, 50, 100, 150].map((x) => (
            <g key={x}>
              <line x1={x} y1="84" x2={x * 0.72} y2="112" strokeOpacity="0.3" strokeWidth="1" />
              <circle cx={x} cy="78" r="2.6" fill="#FFF3D4" stroke="none" />
              <circle cx={x} cy="78" r="10" fill="#FFE0A3" fillOpacity="0.2" stroke="none" />
            </g>
          ))}
        </g>

        {/* Warm Ambient Candlelight Glints Along Ballroom Horizon */}
        {[240, 380, 560, 880, 1060, 1200].map((x, idx) => (
          <g key={x}>
            <circle cx={x} cy={790 + (idx % 2) * 18} r="2.5" fill="#FFE8BC" fillOpacity="0.7" />
            <circle cx={x} cy={790 + (idx % 2) * 18} r="14" fill="#E4BE8E" fillOpacity="0.12" />
          </g>
        ))}

        {/* Ballroom Wainscoting Dado Rail */}
        <g stroke="#C39A6B" strokeOpacity="0.22" fill="none" strokeWidth="1">
          <line x1="0" y1="736" x2="1440" y2="736" />
          <line x1="0" y1="752" x2="1440" y2="752" />
          <rect x="280" y="772" width="270" height="92" rx="2" />
          <rect x="585" y="772" width="270" height="92" rx="2" />
          <rect x="890" y="772" width="270" height="92" rx="2" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   WEDDING SCENE 3: POST-WEDDING — Golden-Hour Heritage Rotunda & Reflecting Pool
   ============================================================================ */
export function WeddingPostEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(60% 54% at 66% 24%, rgba(255,248,232,0.96), transparent 62%), radial-gradient(60% 52% at 20% 84%, rgba(217,163,160,0.32), transparent 65%), linear-gradient(180deg, #FCF5EC 0%, #F2E2CE 58%, #E7D0B6 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="wpo-sun" cx="66%" cy="34%" r="36%">
            <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F7DCBA" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F7DCBA" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wpo-water" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#E6CFB8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#D7BC9F" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#wpo-sun)" />

        {/* Grand Coffered Heritage Rotunda Dome & Columns */}
        <g transform="translate(940, 320)" stroke="#B08454" fill="none">
          <circle r="290" fill="#FFF8EE" fillOpacity="0.48" strokeOpacity="0.38" strokeWidth="1.5" />
          <circle r="236" strokeOpacity="0.46" strokeWidth="1.3" />
          <circle r="176" stroke="#C97F7C" strokeOpacity="0.38" strokeWidth="1.1" strokeDasharray="4 6" />
          <circle r="112" strokeOpacity="0.4" strokeWidth="1.2" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={Math.cos(angle) * 112}
                y1={Math.sin(angle) * 112}
                x2={Math.cos(angle) * 290}
                y2={Math.sin(angle) * 290}
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            );
          })}
          {/* Flanking Rotunda Stone Columns */}
          {[-266, 224].map((cx) => (
            <rect
              key={cx}
              x={cx}
              y="-12"
              width="42"
              height="402"
              fill="#F5E6D6"
              fillOpacity="0.82"
              stroke="#B08454"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          ))}
        </g>

        {/* Reflecting Courtyard Pool & Rippling Circular Legacy Rings */}
        <rect x="0" y="710" width="1440" height="190" fill="url(#wpo-water)" />
        <g stroke="#A67A4B" fill="none">
          <line x1="0" y1="710" x2="1440" y2="710" strokeOpacity="0.52" strokeWidth="1.4" />
          <ellipse cx="940" cy="798" rx="360" ry="46" strokeOpacity="0.4" strokeWidth="1.3" />
          <ellipse cx="940" cy="798" rx="242" ry="30" strokeOpacity="0.34" strokeWidth="1.1" />
          <ellipse cx="940" cy="798" rx="126" ry="15" stroke="#C97F7C" strokeOpacity="0.48" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CORPORATE SCENE 1: PRE-EVENT — Neoclassical Heritage Facade & ESG Blueprint
   ============================================================================ */
export function CorporatePreEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(58% 54% at 74% 18%, rgba(31,107,78,0.34), transparent 64%), radial-gradient(48% 50% at 16% 82%, rgba(197,164,109,0.16), transparent 64%), linear-gradient(175deg, #081318 0%, #0E222B 56%, #071116 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="cp-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#122832" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#1A3642" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#0D1F27" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id="cp-emerald-bay" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#34B384" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1F6B4E" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Precision Grid */}
        <g stroke="#C5A46D" strokeOpacity="0.07" strokeWidth="1">
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 85} y1="0" x2={i * 85} y2="900" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 85} x2="1440" y2={i * 85} />
          ))}
        </g>

        {/* Classical Civic Landmark Portico (15 Stamford Road Inspired) */}
        <g transform="translate(880, 128)" stroke="#C5A46D" fill="none">
          <polygon points="-330,114 0,0 330,114" fill="url(#cp-stone)" strokeOpacity="0.52" strokeWidth="1.5" />
          <polygon points="-284,104 0,20 284,104" fill="#0A181F" fillOpacity="0.8" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="-356" y="114" width="712" height="32" fill="#132B36" strokeOpacity="0.45" strokeWidth="1.2" />

          {/* Backlit Emerald-Tinted Portico Bays */}
          {[-208, -104, 0, 104, 208].map((bx) => (
            <path
              key={bx}
              d={`M ${bx - 32},566 L ${bx - 32},310 A 32,32 0 0 1 ${bx + 32},310 L ${bx + 32},566 Z`}
              fill="url(#cp-emerald-bay)"
              stroke="#34B384"
              strokeOpacity="0.38"
              strokeWidth="1.1"
            />
          ))}

          {/* Six Ionic Columns with Tonal Depth */}
          {[-260, -156, -52, 52, 156, 260].map((cx) => (
            <g key={cx}>
              <rect
                x={cx - 17}
                y="146"
                width="34"
                height="420"
                fill="url(#cp-stone)"
                strokeOpacity="0.46"
                strokeWidth="1.1"
              />
              <line x1={cx - 5} y1="162" x2={cx - 5} y2="548" strokeOpacity="0.22" />
              <line x1={cx + 5} y1="162" x2={cx + 5} y2="548" stroke="#060D11" strokeOpacity="0.55" />
              <rect x={cx - 24} y="146" width="48" height="14" fill="#183440" strokeOpacity="0.46" />
              <rect x={cx - 24} y="552" width="48" height="14" fill="#11242D" strokeOpacity="0.42" />
            </g>
          ))}

          {/* Stylobate Base Steps */}
          <rect x="-390" y="566" width="780" height="18" fill="#10242D" strokeOpacity="0.48" strokeWidth="1.3" />
          <rect x="-425" y="584" width="850" height="20" fill="#0B1A21" strokeOpacity="0.3" strokeWidth="1" />

          {/* Audit Reticle in Pediment */}
          <circle cx="0" cy="66" r="18" stroke="#34B384" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="-26" y1="66" x2="26" y2="66" stroke="#34B384" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="0" y1="40" x2="0" y2="92" stroke="#34B384" strokeOpacity="0.45" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   CORPORATE SCENE 2: DURING-EVENT — Executive Conference Salon & Smart Operations
   ============================================================================ */
export function CorporateDuringEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(62% 48% at 50% 6%, rgba(31,107,78,0.34), transparent 62%), radial-gradient(48% 52% at 86% 84%, rgba(197,164,109,0.16), transparent 64%), linear-gradient(180deg, #071116 0%, #0C1F27 54%, #071015 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="cd-daylight" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0C1F27" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Tall Illuminated Flanking Conference Salon Windows */}
        {[96, 1344].map((x) => (
          <g key={x}>
            <rect
              x={x - 56}
              y="112"
              width="112"
              height="596"
              rx="56"
              fill="url(#cd-daylight)"
              stroke="#C5A46D"
              strokeOpacity="0.34"
              strokeWidth="1.2"
            />
            <line x1={x} y1="112" x2={x} y2="708" stroke="#C5A46D" strokeOpacity="0.2" />
            <line x1={x - 56} y1="312" x2={x + 56} y2="312" stroke="#C5A46D" strokeOpacity="0.2" />
            <line x1={x - 56} y1="504" x2={x + 56} y2="504" stroke="#C5A46D" strokeOpacity="0.2" />
          </g>
        ))}

        {/* Perspective Acoustic Coffered Ceiling & Lighting Rails */}
        <g stroke="#C5A46D" strokeOpacity="0.24" fill="none" strokeWidth="1.1">
          <line x1="0" y1="74" x2="1440" y2="74" />
          <line x1="180" y1="0" x2="400" y2="160" />
          <line x1="1260" y1="0" x2="1040" y2="160" />
          <line x1="460" y1="0" x2="570" y2="160" />
          <line x1="980" y1="0" x2="870" y2="160" />
        </g>

        {/* Executive Operations Telemetry Horizon */}
        <line x1="0" y1="760" x2="1440" y2="760" stroke="#34B384" strokeOpacity="0.32" strokeWidth="1.2" />
        <line x1="720" y1="720" x2="720" y2="880" stroke="#34B384" strokeOpacity="0.24" />
      </svg>
    </div>
  );
}

/* ============================================================================
   CORPORATE SCENE 3: POST-EVENT — Civic Skyline & Board Governance Horizon
   ============================================================================ */
export function CorporatePostEventScene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(60% 50% at 50% 0%, rgba(197,164,109,0.2), transparent 62%), radial-gradient(55% 48% at 85% 90%, rgba(31,107,78,0.28), transparent 64%), linear-gradient(180deg, #0A181F 0%, #0F232C 58%, #081318 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="cpo-skyline" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#16323F" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#081318" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Radial Governance Compass Arcs */}
        <g stroke="#C5A46D" fill="none">
          <circle cx="720" cy="730" r="360" strokeOpacity="0.16" strokeDasharray="4 8" strokeWidth="1.1" />
          <circle cx="720" cy="730" r="520" stroke="#34B384" strokeOpacity="0.18" strokeWidth="1.1" />
        </g>

        {/* Filled Singapore Civic Dome & Financial District Horizon Silhouettes */}
        <g stroke="#C5A46D" strokeOpacity="0.32" strokeWidth="1.1">
          <path
            d="M 0,730 L 0,580 L 92,580 L 92,620 L 172,620 L 172,506 L 254,506 L 254,730 Z"
            fill="url(#cpo-skyline)"
          />
          <path
            d="M 308,730 L 308,610 A 56,56 0 0 1 420,610 L 420,730 Z"
            fill="url(#cpo-skyline)"
          />
          <path
            d="M 1018,730 L 1018,458 L 1110,458 L 1110,540 L 1192,540 L 1192,406 L 1284,406 L 1284,580 L 1368,580 L 1368,730 Z"
            fill="url(#cpo-skyline)"
          />
        </g>
        <line x1="0" y1="730" x2="1440" y2="730" stroke="#C5A46D" strokeOpacity="0.42" strokeWidth="1.3" />
      </svg>
    </div>
  );
}

/**
 * Full-bleed scenic architectural chapter wrapper.
 */
export function ScenicActSection({
  id,
  scene,
  children,
  className = '',
}: {
  id?: string;
  scene: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative min-h-[84vh] overflow-hidden border-b border-current/10 py-20 lg:py-28 ${className}`}
    >
      {scene}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">{children}</div>
    </section>
  );
}
