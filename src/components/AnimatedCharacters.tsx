interface CharacterProps {
  stage: 0 | 1 | 2;
  /** True when the character has walked under an active hotspot button to inspect it */
  isInspecting?: boolean;
}

/**
 * Higher-detail couture luxury editorial character sprites for the continuous
 * video-game horizontal storybook.
 *
 * Notice: Walking class (`.char-walking` / `.char-idle`) and facing flip (`scaleX`)
 * are controlled directly by the 60fps DOM ref game-loop in StorybookCarousel so
 * there are ZERO React re-renders during continuous walking!
 */

/* ============================================================================
   1. WEDDING COUPLE — Couture Ivory Lace Gown & Midnight Sapphire Tuxedo
   ============================================================================ */
export function WeddingCoupleCharacter({ stage, isInspecting = false }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 210 215"
      className="h-[175px] w-[170px] sm:h-[205px] sm:w-[200px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wc-gown" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#FAF3EB" />
          <stop offset="100%" stopColor="#EADBC9" />
        </linearGradient>
        <linearGradient id="wc-tux" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#02102A" />
          <stop offset="55%" stopColor="#0B2248" />
          <stop offset="100%" stopColor="#010A1A" />
        </linearGradient>
      </defs>

      {/* Soft elliptical contact shadow */}
      <ellipse cx="105" cy="204" rx="68" ry="7.5" fill="#02102A" fillOpacity="0.18" />

      {/* ==================== GROOM (Left) ==================== */}
      <g transform="translate(38, 16)">
        {/* Articulated Trousers & Polished Oxfords */}
        <g className="leg-a">
          <path d="M 16,112 L 28,112 L 26,174 L 16,174 Z" fill="#041533" />
          <line x1="21" y1="116" x2="21" y2="172" stroke="#18335E" strokeWidth="1" />
          <path d="M 15,172 L 29,172 C 34,172 36,178 30,179 L 15,179 Z" fill="#0A0D14" />
        </g>
        <g className="leg-b">
          <path d="M 31,112 L 43,112 L 41,174 L 31,174 Z" fill="#091D42" />
          <line x1="36" y1="116" x2="36" y2="172" stroke="#224070" strokeWidth="1" />
          <path d="M 30,172 L 44,172 C 49,172 51,178 45,179 L 30,179 Z" fill="#0A0D14" />
        </g>

        {/* Back Arm */}
        <g className="arm-swing">
          <path d="M 14,62 L 6,102" stroke="#041533" strokeWidth="9" strokeLinecap="round" />
          <circle cx="6" cy="105" r="4.5" fill="#EAC0A2" />
        </g>

        {/* Tailored Midnight Tuxedo Jacket with Satin Peak Lapels */}
        <path
          d="M 11,58 C 11,48 48,48 48,58 L 51,118 L 8,118 Z"
          fill="url(#wc-tux)"
        />
        {/* Crisp Pleated Tuxedo Shirt & Satin Lapels */}
        <polygon points="22,50 37,50 29.5,84" fill="#FFFFFF" />
        <polygon points="18,52 25,52 29.5,84 19,75" fill="#132B56" />
        <polygon points="41,52 34,52 29.5,84 40,75" fill="#132B56" />
        {/* Silk Champagne Bowtie & Buttons */}
        <polygon points="24,54 29.5,57 24,60" fill="#C9A882" />
        <polygon points="35,54 29.5,57 35,60" fill="#C9A882" />
        <circle cx="29.5" cy="57" r="2" fill="#9E7E5B" />
        <circle cx="29.5" cy="92" r="1.8" fill="#B5A191" />
        <circle cx="29.5" cy="103" r="1.8" fill="#B5A191" />
        {/* Blush Rose Boutonniere & Silk Pocket Square */}
        <polygon points="37,71 44,68 45,73 38,74" fill="#FFFDF9" />
        <circle cx="39" cy="65" r="3.6" fill="#D97B82" />
        <circle cx="38" cy="64" r="1.6" fill="#F6BEC2" />
        <ellipse cx="43" cy="67" rx="3" ry="1.4" fill="#5D8C6B" transform="rotate(-24 43 67)" />

        {/* Neck, Sculpted Jaw, Expressive Eyes & Swept Hair */}
        <rect x="24.5" y="38" width="10" height="13" rx="4" fill="#E3B394" />
        <ellipse cx="29.5" cy="27" rx="14.5" ry="16" fill="#F0C6A8" />
        {/* Subtle ear & cheek shading */}
        <circle cx="15" cy="28" r="3" fill="#E6B89A" />
        <ellipse cx="36" cy="31" rx="3.2" ry="1.8" fill="#E49E95" fillOpacity="0.35" />
        {/* Layered Editorial Hair */}
        <path
          d="M 14,25 C 13,10 25,6 38,10 C 45,12 46,20 43,25 C 39,18 28,16 19,21 C 17,22 15,24 14,25 Z"
          fill="#22191C"
        />
        <path d="M 20,12 Q 31,9 40,14" fill="none" stroke="#3D2E33" strokeWidth="1.5" strokeLinecap="round" />
        {/* Eyes, Brows & Warm Smile */}
        <path d="M 29,21 Q 33,19.5 37,21" fill="none" stroke="#22191C" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="33.5" cy="26" r="1.7" fill="#1E1719" />
        <circle cx="34.1" cy="25.3" r="0.6" fill="#FFFFFF" />
        <path d="M 30,34 Q 34,37 38,33.5" fill="none" stroke="#9F614C" strokeWidth="1.4" strokeLinecap="round" />

        {/* Front Arm — Toast in Stage 1 or Gentle Stroll/Inspect */}
        {stage === 1 || isInspecting ? (
          <g>
            <path d="M 44,62 L 66,49" stroke="#091D42" strokeWidth="9" strokeLinecap="round" />
            <circle cx="67" cy="48" r="4.5" fill="#F0C6A8" />
            {stage === 1 && (
              <g>
                <line x1="68" y1="45" x2="70" y2="30" stroke="#E2C391" strokeWidth="1.6" />
                <path d="M 63,22 L 77,22 L 73,31 L 67,31 Z" fill="#FBE5B2" stroke="#C59B5F" strokeWidth="1.2" />
              </g>
            )}
          </g>
        ) : (
          <g className="arm-swing">
            <path d="M 44,62 L 58,86" stroke="#091D42" strokeWidth="9" strokeLinecap="round" />
            <circle cx="59" cy="88" r="4.5" fill="#F0C6A8" />
          </g>
        )}
      </g>

      {/* ==================== BRIDE (Right) ==================== */}
      <g transform="translate(106, 20)">
        {/* Flowing Translucent Cathedral Veil */}
        <path
          d="M 32,20 C 56,24 68,66 60,126 C 50,116 44,86 38,52 Z"
          fill="#FFFFFF"
          fillOpacity="0.68"
          stroke="#E8DDD2"
          strokeWidth="1"
        />

        {/* Subtle Heels Moving Beneath Gown Hem */}
        <g className="leg-b">
          <rect x="16" y="144" width="7" height="24" rx="3" fill="#EAC0A2" />
          <path d="M 15,167 L 26,167 C 29,167 30,172 25,173 L 15,173 Z" fill="#C9A882" />
        </g>
        <g className="leg-a">
          <rect x="29" y="144" width="7" height="24" rx="3" fill="#EAC0A2" />
          <path d="M 28,167 L 39,167 C 42,167 43,172 38,173 L 28,173 Z" fill="#C9A882" />
        </g>

        {/* Couture Ivory Silk & Lace A-Line Gown */}
        <path
          d="M 17,58 C 17,49 38,49 38,58 L 57,160 C 42,168 13,168 -3,160 Z"
          fill="url(#wc-gown)"
          stroke="#D7C3B0"
          strokeWidth="1.2"
        />
        {/* Delicate Pleat Drapes & Scalloped Lace Hem */}
        <path d="M 24,84 L 14,162 M 28,84 L 29,164 M 32,84 L 44,162" stroke="#E4D4C3" strokeWidth="1.2" />
        <path
          d="M 0,157 Q 8,163 16,158 Q 24,164 32,158 Q 40,164 48,158 Q 52,161 55,157"
          fill="none"
          stroke="#C9B09A"
          strokeWidth="1.2"
        />
        {/* Sculpted Lace Sweetheart Bodice & Champagne Silk Ribbon Sash */}
        <path d="M 17,59 Q 27.5,67 38,59" fill="none" stroke="#DFCBB8" strokeWidth="1.2" />
        <path d="M 13,80 Q 27.5,85 42,80 L 43,87 Q 27.5,92 12,87 Z" fill="#C9A882" />

        {/* Neck, Face, Pearl Earrings & Floral Chignon */}
        <rect x="23.5" y="40" width="8" height="12" rx="3.5" fill="#EBBFA0" />
        <ellipse cx="27.5" cy="28" rx="14" ry="15.5" fill="#F5CCB0" />
        <circle cx="38" cy="34" r="2.2" fill="#FFFDF9" stroke="#C9A882" strokeWidth="0.7" />
        <ellipse cx="21" cy="31" rx="3" ry="1.8" fill="#E49598" fillOpacity="0.38" />
        {/* Soft Chestnut Waves & Chignon */}
        <path
          d="M 13,26 C 13,11 27,7 39,13 C 45,18 46,35 39,43 C 36,33 35,23 23,20 C 17,20 14,24 13,26 Z"
          fill="#4A2A28"
        />
        <circle cx="43" cy="25" r="7" fill="#3D2120" />
        {/* Delicate Botanical Rose & Olive Crown */}
        <g>
          <circle cx="17" cy="16" r="3.6" fill="#E48890" />
          <circle cx="24" cy="13" r="4.2" fill="#F8C2C4" />
          <circle cx="33" cy="14" r="3.8" fill="#D5B272" />
          <ellipse cx="20" cy="14" rx="3.4" ry="1.6" fill="#689872" transform="rotate(-18 20 14)" />
          <ellipse cx="30" cy="13" rx="3.4" ry="1.6" fill="#689872" transform="rotate(20 30 13)" />
        </g>
        {/* Expressive Eye & Smile */}
        <circle cx="22.5" cy="27" r="1.6" fill="#23191B" />
        <circle cx="23" cy="26.3" r="0.55" fill="#FFFFFF" />
        <path d="M 19,34 Q 23,37 26.5,33.5" fill="none" stroke="#B66964" strokeWidth="1.35" strokeLinecap="round" />

        {/* Stage-Specific Bride Action / Prop */}
        {stage === 0 && (
          <g transform="translate(-8, 66)">
            <path d="M 22,-4 L 10,18" stroke="#F5CCB0" strokeWidth="6.5" strokeLinecap="round" />
            {/* Lush Cascading Organic Bouquet */}
            <circle cx="5" cy="18" r="11" fill="#5D8C6B" />
            <circle cx="0" cy="14" r="6" fill="#E68890" />
            <circle cx="9" cy="16" r="5.5" fill="#FAD2D2" />
            <circle cx="4" cy="22" r="5" fill="#E2BA82" />
            <path d="M 2,26 Q -2,36 4,40 M 8,26 Q 12,35 7,40" fill="none" stroke="#7BA885" strokeWidth="1.6" />
          </g>
        )}

        {stage === 1 && (
          <g>
            <path d="M 16,60 L -5,46" stroke="#F5CCB0" strokeWidth="6.5" strokeLinecap="round" />
            <line x1="-6" y1="44" x2="-8" y2="30" stroke="#E2C391" strokeWidth="1.6" />
            <path d="M -15,22 L -1,22 L -5,31 L -11,31 Z" fill="#FBE5B2" stroke="#C59B5F" strokeWidth="1.2" />
            <g className="sparkle-float">
              <circle cx="-13" cy="12" r="2.8" fill="#FFE7A0" />
              <circle cx="-2" cy="6" r="2.2" fill="#F4A3AC" />
              <circle cx="-22" cy="8" r="2" fill="#FFFFFF" />
            </g>
          </g>
        )}

        {stage === 2 && (
          <g transform="translate(-10, 62)">
            <path d="M 24,-2 L 11,18" stroke="#F5CCB0" strokeWidth="6.5" strokeLinecap="round" />
            <rect
              x="-8"
              y="8"
              width="28"
              height="21"
              rx="2"
              fill="#FFFDF9"
              stroke="#B5A191"
              strokeWidth="2.2"
              transform="rotate(-7 6 18)"
            />
            <line x1="-3" y1="15" x2="14" y2="13" stroke="#B5A191" strokeWidth="1.4" />
            <circle cx="6" cy="21" r="3.4" fill="#1E4D3B" />
            <g className="sparkle-float">
              <circle cx="18" cy="-4" r="2.5" fill="#F4A3AC" />
              <circle cx="-10" cy="0" r="2.2" fill="#E8C284" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   2. CORPORATE ESG AUDITOR — Bespoke Kempinski StellarBlue Executive Suit
   ============================================================================ */
export function CorporateAuditorCharacter({ stage, isInspecting = false }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 165 215"
      className="h-[175px] w-[135px] sm:h-[205px] sm:w-[158px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ca-suit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#02102A" />
          <stop offset="55%" stopColor="#0E254D" />
          <stop offset="100%" stopColor="#010A1C" />
        </linearGradient>
      </defs>

      <ellipse cx="78" cy="204" rx="46" ry="7" fill="#02102A" fillOpacity="0.2" />

      <g transform="translate(42, 16)">
        {/* Articulated Tailored Trousers & Leather Derbies */}
        <g className="leg-a">
          <path d="M 14,114 L 28,114 L 26,174 L 14,174 Z" fill="#041533" />
          <path d="M 13,172 L 29,172 C 34,172 36,179 30,180 L 13,180 Z" fill="#2A1D17" />
        </g>
        <g className="leg-b">
          <path d="M 32,114 L 46,114 L 44,174 L 32,174 Z" fill="#0C2248" />
          <path d="M 31,172 L 47,172 C 52,172 54,179 48,180 L 31,180 Z" fill="#2A1D17" />
        </g>

        {/* Left Arm holding Heritage Tan Leather Folio */}
        <g className="arm-swing">
          <path d="M 12,64 L 4,104" stroke="#041533" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="4" cy="107" r="4.5" fill="#E8BD9D" />
          <rect x="-10" y="106" width="24" height="30" rx="2" fill="#8E6C53" stroke="#B5A191" strokeWidth="1.4" />
          <line x1="-10" y1="115" x2="14" y2="115" stroke="#D2BEA9" strokeWidth="1.2" />
        </g>

        {/* Double-Breasted StellarBlue Executive Suit */}
        <path d="M 9,58 C 9,47 52,47 52,58 L 55,118 L 6,118 Z" fill="url(#ca-suit)" />
        {/* Crisp White Dress Shirt & Heritage Emerald Silk Tie */}
        <polygon points="22,49 39,49 30.5,86" fill="#FFFFFF" />
        <polygon points="28,51 33,51 34,79 30.5,86 27,79" fill="#1E4D3B" />
        {/* Double-Breasted Brass Buttons & DarkStone Pocket Square */}
        <polygon points="39,71 47,68 48,73 40,74" fill="#B5A191" />
        <circle cx="24" cy="92" r="1.9" fill="#B5A191" />
        <circle cx="37" cy="92" r="1.9" fill="#B5A191" />
        <circle cx="24" cy="104" r="1.9" fill="#B5A191" />
        <circle cx="37" cy="104" r="1.9" fill="#B5A191" />

        {/* Head, Tortoiseshell/Gold Eyeglasses & Styled Hair */}
        <rect x="25.5" y="38" width="10" height="12" rx="4" fill="#E5B796" />
        <ellipse cx="30.5" cy="27" rx="14.5" ry="16" fill="#F0C6A8" />
        <path
          d="M 15,25 C 14,10 27,6 40,10 C 46,13 46,21 43,26 C 39,18 28,16 19,21 Z"
          fill="#1F242C"
        />
        <path d="M 21,12 Q 32,9 41,14" fill="none" stroke="#475161" strokeWidth="1.4" />
        {/* Refined Brass-Rimmed Glasses */}
        <circle cx="34.5" cy="26.5" r="4.6" fill="#FFFFFF" fillOpacity="0.18" stroke="#B5A191" strokeWidth="1.6" />
        <line x1="25" y1="26.5" x2="29.8" y2="26.5" stroke="#B5A191" strokeWidth="1.4" />
        <circle cx="35" cy="26.5" r="1.5" fill="#02102A" />
        <path d="M 31,34 Q 35,36.5 38.5,33.5" fill="none" stroke="#9E624A" strokeWidth="1.4" strokeLinecap="round" />

        {/* Stage-Specific Right Arm & Executive Verification Prop */}
        <path
          d={isInspecting ? 'M 47,62 L 70,54' : 'M 47,62 L 69,66'}
          stroke="#0C2248"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <circle cx="71" cy={isInspecting ? 54 : 66} r="4.5" fill="#F0C6A8" />
        {/* Gold Watch Cuff */}
        <rect x="61" y={isInspecting ? 53 : 62} width="4" height="7" rx="1" fill="#D5B272" />

        {stage === 0 && (
          <g transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            <rect
              x="68"
              y="44"
              width="28"
              height="34"
              rx="3"
              fill="#02102A"
              stroke="#B5A191"
              strokeWidth="2"
              transform="rotate(8 82 61)"
            />
            <line x1="74" y1="56" x2="90" y2="58" stroke="#B5A191" strokeWidth="1.5" />
            <line x1="73" y1="63" x2="88" y2="65" stroke="#999FAA" strokeWidth="1.2" />
            <g className="sparkle-float">
              <circle cx="84" cy="30" r="10.5" fill="#1E4D3B" stroke="#B5A191" strokeWidth="1.8" />
              <polyline
                points="79,30 82.8,33.8 89.5,27"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        )}

        {stage === 1 && (
          <g transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            {/* Crystal BRITA Glass Water Carafe */}
            <path
              d="M 73,46 L 83,46 L 86,70 C 86,73 70,73 70,70 Z"
              fill="#E5F4EE"
              stroke="#1E4D3B"
              strokeWidth="1.5"
            />
            <rect x="75" y="42" width="6" height="4" rx="1" fill="#B5A191" />
            <g className="sparkle-float">
              <rect x="60" y="18" width="40" height="17" rx="2" fill="#1E4D3B" stroke="#B5A191" strokeWidth="1.4" />
              <text x="80" y="29.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="600">
                7× CO₂
              </text>
            </g>
          </g>
        )}

        {stage === 2 && (
          <g transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            <rect x="68" y="38" width="30" height="36" rx="2" fill="#FFFFFF" stroke="#B5A191" strokeWidth="2" />
            <rect x="73" y="57" width="4.5" height="10" fill="#02102A" />
            <rect x="80" y="51" width="4.5" height="16" fill="#1E4D3B" />
            <rect x="87" y="44" width="4.5" height="23" fill="#B5A191" />
            <g className="sparkle-float">
              <rect x="60" y="15" width="42" height="17" rx="2" fill="#02102A" stroke="#B5A191" strokeWidth="1.4" />
              <text x="81" y="26.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="600">
                1,045%
              </text>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   3. KEMPINSKI LADY IN RED — Iconic Heritage Brand Ambassador for `/`
   ============================================================================ */
export function LadyInRedCharacter({ stage, isInspecting = false }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 165 215"
      className="h-[175px] w-[135px] sm:h-[205px] sm:w-[158px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lr-dress" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B81D30" />
          <stop offset="55%" stopColor="#9E1627" />
          <stop offset="100%" stopColor="#770F1C" />
        </linearGradient>
      </defs>

      <ellipse cx="78" cy="204" rx="46" ry="7" fill="#02102A" fillOpacity="0.18" />

      <g transform="translate(42, 16)">
        {/* Graceful Striding Heels */}
        <g className="leg-a">
          <rect x="19" y="142" width="7" height="28" rx="3" fill="#E8BC9D" />
          <path d="M 18,169 L 30,169 C 33,169 34,175 28,176 L 18,176 Z" fill="#8C1423" />
        </g>
        <g className="leg-b">
          <rect x="33" y="142" width="7" height="28" rx="3" fill="#E8BC9D" />
          <path d="M 32,169 L 44,169 C 47,169 48,175 42,176 L 32,176 Z" fill="#8C1423" />
        </g>

        {/* Sculpted Couture Kempinski Crimson Dress with Tailored Collar & Cape Drape */}
        <path
          d="M 17,58 C 17,48 43,48 43,58 L 57,154 C 41,161 19,161 3,154 Z"
          fill="url(#lr-dress)"
        />
        {/* Structured Shoulder Capelet & Satin Fold Highlights */}
        <path d="M 13,56 Q 30,66 47,56 L 44,74 Q 30,80 16,74 Z" fill="#C9263A" />
        <path d="M 27,86 L 20,156 M 34,86 L 42,155" stroke="#D93B4E" strokeOpacity="0.45" strokeWidth="1.6" />
        {/* Brushed Gold Waist Belt & Kempinski Brooch */}
        <path d="M 14,83 Q 30,88 46,83 L 47,89 Q 30,94 13,89 Z" fill="#D5B272" />
        <circle cx="37" cy="64" r="3" fill="#E8C98F" />

        {/* Head, Elegant Chignon, Pearl Stud & Expressive Features */}
        <rect x="26" y="40" width="8" height="12" rx="3.5" fill="#EBBFA0" />
        <ellipse cx="30" cy="27.5" rx="14" ry="15.5" fill="#F5CCB0" />
        <circle cx="19" cy="33" r="2" fill="#FFFDF9" />
        <path
          d="M 15,26 C 14,11 27,7 40,13 C 45,17 45,27 40,32 C 37,23 27,18 17,24 Z"
          fill="#1D161A"
        />
        <circle cx="14" cy="20" r="6.8" fill="#1D161A" />
        {/* Red Silk Hair Fascinator Accent */}
        <ellipse cx="19" cy="14" rx="5.5" ry="2.4" fill="#B81D30" transform="rotate(-24 19 14)" />
        <circle cx="35" cy="27" r="1.6" fill="#1D161A" />
        <circle cx="35.6" cy="26.3" r="0.55" fill="#FFFFFF" />
        <path d="M 32,34 Q 35.5,37 39,33.5" fill="none" stroke="#A6192A" strokeWidth="1.5" strokeLinecap="round" />

        {/* Welcoming Arm & Stage Heritage Emblem */}
        <path
          d={isInspecting ? 'M 43,62 L 68,54' : 'M 43,62 L 67,65'}
          stroke="#B81D30"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="69" cy={isInspecting ? 54 : 65} r="4.2" fill="#F5CCB0" />

        {stage === 0 && (
          <g className="sparkle-float" transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            <circle cx="78" cy="44" r="12" fill="#02102A" stroke="#B5A191" strokeWidth="1.8" />
            <text x="78" y="47.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="600">
              ISO
            </text>
          </g>
        )}
        {stage === 1 && (
          <g className="sparkle-float" transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            <path d="M 73,40 L 82,40 L 85,60 C 85,63 70,63 70,60 Z" fill="#E5F4EE" stroke="#1E4D3B" strokeWidth="1.5" />
            <rect x="75" y="36" width="5" height="4" rx="1" fill="#B5A191" />
          </g>
        )}
        {stage === 2 && (
          <g className="sparkle-float" transform={`translate(0, ${isInspecting ? -10 : 0})`}>
            <circle cx="78" cy="44" r="12" fill="#B5A191" stroke="#02102A" strokeWidth="1.6" />
            <path
              d="M 78,49.5 C 74,46 72,44 72,41.8 C 72,39.8 74,38.8 76,39.8 L 78,41.5 L 80,39.8 C 82,38.8 84,39.8 84,41.8 C 84,44 82,46 78,49.5 Z"
              fill="#FFFFFF"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
