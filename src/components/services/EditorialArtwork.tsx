import type { ReactNode } from 'react';

export type CosmeticArtKey =
  | 'botox'
  | 'fillers'
  | 'kybella'
  | 'microneedling'
  | 'peels'
  | 'laser';

export type ConditionArtKey =
  | 'acne'
  | 'eczema'
  | 'psoriasis'
  | 'rosacea'
  | 'screening'
  | 'moles'
  | 'hair'
  | 'nails'
  | 'hyperhidrosis'
  | 'pediatric'
  | 'warts'
  | 'contact';

export type ProcedureArtKey =
  | 'skin-cancer'
  | 'mohs'
  | 'mole-removal'
  | 'cyst-lipoma'
  | 'earlobe'
  | 'nail-surgery';

/**
 * Editorial fine-line hero artwork for Cosmetic & Aesthetics.
 * Warm blush/cream/gold geometry representing symmetry, balance, and subtle refinement.
 */
export function CosmeticHeroArt() {
  return (
    <div
      aria-label="Editorial illustration of balanced facial symmetry and subtle refinement"
      className="relative h-full w-full flex items-center justify-center bg-[linear-gradient(155deg,#FAF7F2_0%,#F4E6E1_55%,#EFE5D8_100%)] p-8"
    >
      <svg
        viewBox="0 0 360 450"
        className="w-full h-full max-w-[340px] text-charcoal"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft background organic forms */}
        <circle cx="180" cy="215" r="138" fill="#FEFCF9" fillOpacity="0.65" />
        <circle cx="242" cy="148" r="76" fill="#F0DDD8" fillOpacity="0.55" />
        <circle cx="122" cy="300" r="68" fill="#E8EFE8" fillOpacity="0.55" />

        {/* Architectural symmetry axis & golden arcs */}
        <line x1="180" y1="42" x2="180" y2="395" stroke="#C4A265" strokeOpacity="0.45" strokeDasharray="3 5" />
        <circle cx="180" cy="215" r="144" stroke="#C4A265" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="180" cy="215" r="112" stroke="#D4A69A" strokeOpacity="0.45" strokeWidth="1" />

        {/* Minimalist continuous-line classical profile contour */}
        <path
          d="M158 104 C198 104, 228 134, 228 178 C228 214, 214 236, 222 254 C228 267, 214 274, 206 276 C210 284, 206 291, 198 293 C202 301, 194 316, 174 322 C158 327, 146 340, 144 362"
          stroke="#2D2926"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Subtle brow & eyelid arc */}
        <path
          d="M188 192 C198 186, 210 187, 218 193"
          stroke="#2D2926"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M192 204 C200 207, 209 206, 215 203"
          stroke="#2D2926"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Subtle collarbone / neck harmony line */}
        <path
          d="M114 358 C142 350, 176 350, 214 364"
          stroke="#8FA68F"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Delicate precision points (subtle calibration markers) */}
        <circle cx="180" cy="144" r="3" fill="#C4A265" />
        <circle cx="204" cy="186" r="2.5" fill="#D4A69A" />
        <circle cx="196" cy="248" r="2.5" fill="#8FA68F" />
        <circle cx="174" cy="322" r="3" fill="#C4A265" />

        {/* Subtle editorial caption inside frame */}
        <text
          x="180"
          y="418"
          textAnchor="middle"
          fill="#8A7D72"
          fontSize="10"
          letterSpacing="3.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          SYMMETRY · RESTRAINT · BALANCE
        </text>
      </svg>
    </div>
  );
}

/**
 * Editorial fine-line hero artwork for Surgical Dermatology.
 * Layered dermal planes and concentric precision margins.
 */
export function SurgicalHeroArt() {
  return (
    <div
      aria-label="Editorial illustration of layered skin precision and margin mapping"
      className="relative h-full w-full flex items-center justify-center bg-[linear-gradient(155deg,#FAF7F2_0%,#EDE7DD_55%,#E8EFE8_100%)] p-8"
    >
      <svg
        viewBox="0 0 360 450"
        className="w-full h-full max-w-[340px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="180" cy="200" r="134" fill="#FEFCF9" fillOpacity="0.72" />
        {/* Concentric margin rings */}
        <circle cx="180" cy="196" r="118" stroke="#8FA68F" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="180" cy="196" r="84" stroke="#8FA68F" strokeWidth="1.25" strokeOpacity="0.65" />
        <circle cx="180" cy="196" r="50" stroke="#C4A265" strokeWidth="1.4" />
        <circle cx="180" cy="196" r="18" fill="#E8EFE8" stroke="#2D2926" strokeWidth="1.4" />

        {/* Crosshair registration ticks */}
        <line x1="180" y1="64" x2="180" y2="96" stroke="#2D2926" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="180" y1="296" x2="180" y2="328" stroke="#2D2926" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="48" y1="196" x2="80" y2="196" stroke="#2D2926" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="280" y1="196" x2="312" y2="196" stroke="#2D2926" strokeWidth="1.2" strokeOpacity="0.55" />

        {/* Layered skin-tension contour lines below */}
        <path d="M56 352 Q180 326 304 352" stroke="#2D2926" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M70 370 Q180 348 290 370" stroke="#8FA68F" strokeWidth="1.2" />
        <path d="M88 388 Q180 370 272 388" stroke="#C4A265" strokeOpacity="0.7" strokeWidth="1.2" />

        <text
          x="180"
          y="420"
          textAnchor="middle"
          fill="#8A7D72"
          fontSize="10"
          letterSpacing="3.5"
          fontFamily="var(--font-sans), sans-serif"
        >
          PRECISION · MARGINS · HEALING
        </text>
      </svg>
    </div>
  );
}

/**
 * 6 bespoke fine-line vignettes for the Cosmetic & Aesthetics treatment cards.
 */
export function CosmeticTreatmentArt({ type }: { type: CosmeticArtKey }) {
  const map: Record<CosmeticArtKey, { bg: string; svg: ReactNode }> = {
    botox: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#F2E6E2_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <circle cx="120" cy="80" r="56" stroke="#D4A69A" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M62 72 Q120 48 178 72" stroke="#2D2926" strokeWidth="1.5" strokeLinecap="round" className="transition-transform duration-500 group-hover:-translate-y-1" />
          <path d="M74 90 Q120 74 166 90" stroke="#8A7D72" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M88 106 Q120 96 152 106" stroke="#C4A265" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="120" cy="58" r="3.5" fill="#C4A265" />
          <circle cx="96" cy="65" r="2.5" fill="#D4A69A" />
          <circle cx="144" cy="65" r="2.5" fill="#D4A69A" />
        </svg>
      ),
    },
    fillers: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#EFE7DA_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <ellipse cx="120" cy="80" rx="64" ry="44" stroke="#C4A265" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="120" cy="80" rx="44" ry="29" fill="#FEFCF9" fillOpacity="0.7" stroke="#2D2926" strokeWidth="1.4" className="transition-transform duration-500 origin-center group-hover:scale-105" />
          <path d="M90 80 Q120 66 150 80 Q120 94 90 80 Z" stroke="#D4A69A" strokeWidth="1.5" fill="#F0DDD8" fillOpacity="0.45" />
          <circle cx="120" cy="80" r="3" fill="#2D2926" />
        </svg>
      ),
    },
    kybella: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#EBF0EA_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <path d="M68 42 C72 86, 94 114, 148 118 L178 118" stroke="#2D2926" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M84 52 C88 86, 106 104, 154 106" stroke="#8FA68F" strokeWidth="1.3" strokeDasharray="3 4" strokeLinecap="round" className="transition-transform duration-500 group-hover:translate-x-1" />
          <circle cx="114" cy="108" r="22" stroke="#C4A265" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="114" cy="108" r="3.5" fill="#8FA68F" />
        </svg>
      ),
    },
    microneedling: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#F2EAE2_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <rect x="64" y="42" width="112" height="76" rx="38" fill="#FEFCF9" fillOpacity="0.6" stroke="#C4A265" strokeOpacity="0.45" />
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => (
              <circle
                key={`${col}-${row}`}
                cx={86 + col * 17}
                cy={62 + row * 18}
                r={(col + row) % 2 === 0 ? 2.8 : 2}
                fill={(col + row) % 2 === 0 ? '#8FA68F' : '#C4A265'}
              />
            )),
          )}
          <path d="M54 128 Q120 112 186 128" stroke="#2D2926" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      ),
    },
    peels: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#F0E5DB_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <path d="M52 106 Q120 82 188 106" stroke="#2D2926" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M62 86 Q120 62 178 86" stroke="#C4A265" strokeWidth="1.4" strokeLinecap="round" className="transition-transform duration-500 group-hover:-translate-y-1.5" />
          <path d="M74 66 Q120 44 166 66" stroke="#8FA68F" strokeWidth="1.3" strokeLinecap="round" className="transition-transform duration-500 group-hover:-translate-y-2.5" />
          <circle cx="120" cy="40" r="3" fill="#D4A69A" />
        </svg>
      ),
    },
    laser: {
      bg: 'bg-[linear-gradient(135deg,#FAF7F2_0%,#F3E7E3_100%)]',
      svg: (
        <svg viewBox="0 0 240 160" className="w-full h-full" fill="none">
          <circle cx="120" cy="80" r="48" stroke="#C4A265" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="120" cy="80" r="28" stroke="#D4A69A" strokeWidth="1.4" className="transition-transform duration-500 origin-center group-hover:scale-110" />
          <circle cx="120" cy="80" r="9" fill="#C4A265" fillOpacity="0.35" stroke="#2D2926" strokeWidth="1.3" />
          <line x1="120" y1="22" x2="120" y2="44" stroke="#C4A265" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="120" y1="116" x2="120" y2="138" stroke="#C4A265" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="62" y1="80" x2="84" y2="80" stroke="#C4A265" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="156" y1="80" x2="178" y2="80" stroke="#C4A265" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      ),
    },
  };

  const item = map[type];
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden border-b border-sand/70 ${item.bg} p-4 flex items-center justify-center`}>
      {item.svg}
    </div>
  );
}

/**
 * 12 bespoke fine-line micro-graphics for Medical Dermatology conditions.
 */
export function ConditionIcon({ type }: { type: ConditionArtKey }) {
  const icons: Record<ConditionArtKey, ReactNode> = {
    acne: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="14" cy="15" r="2.2" fill="#C4A265" />
        <circle cx="22" cy="16" r="1.6" fill="currentColor" />
        <circle cx="18" cy="22" r="2" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
    eczema: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M6 15 Q12 10 18 15 T30 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M6 21 Q12 16 18 21 T30 21" stroke="#C4A265" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M10 27 Q18 23 26 27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    psoriasis: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <polygon points="18,6 28,12 28,24 18,30 8,24 8,12" stroke="currentColor" strokeWidth="1.3" />
        <polygon points="18,11 23,14 23,22 18,25 13,22 13,14" stroke="#C4A265" strokeWidth="1.2" />
      </svg>
    ),
    rosacea: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="18" cy="18" r="11" stroke="#D4A69A" strokeWidth="1.4" />
        <circle cx="18" cy="18" r="6" fill="#F0DDD8" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="18" cy="18" r="2" fill="currentColor" />
      </svg>
    ),
    screening: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.4" />
        <line x1="22.5" y1="22.5" x2="29" y2="29" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="16" cy="16" r="3" stroke="#C4A265" strokeWidth="1.3" />
      </svg>
    ),
    moles: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="18" cy="18" r="4.5" fill="#C4A265" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.3" />
        <line x1="18" y1="5" x2="18" y2="9" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="27" x2="18" y2="31" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
    hair: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M12 29 C12 20, 14 13, 18 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M18 29 C18 21, 20 15, 24 9" stroke="#C4A265" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M24 29 C24 23, 25 18, 28 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    nails: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <rect x="11" y="7" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 22 Q18 18 24 22" stroke="#C4A265" strokeWidth="1.3" />
      </svg>
    ),
    hyperhidrosis: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M18 7 C18 7, 10 16, 10 21.5 A8 8 0 0 0 26 21.5 C26 16, 18 7, 18 7 Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M15 22 A3.5 3.5 0 0 0 19 25" stroke="#C4A265" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    pediatric: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="15" cy="18" r="7" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="23" cy="20" r="5" stroke="#C4A265" strokeWidth="1.3" />
      </svg>
    ),
    warts: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M7 24 Q18 10 29 24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="18" cy="14" r="3" stroke="#C4A265" strokeWidth="1.3" />
        <line x1="7" y1="27" x2="29" y2="27" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      </svg>
    ),
    contact: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <rect x="8" y="8" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="14" cy="14" r="2" fill="#C4A265" />
        <circle cx="22" cy="14" r="2" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="22" r="2" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="22" cy="22" r="2" fill="#C4A265" />
      </svg>
    ),
  };

  return icons[type];
}

/**
 * 6 bespoke fine-line micro-graphics for Surgical Dermatology procedures.
 */
export function ProcedureIcon({ type }: { type: ProcedureArtKey }) {
  const icons: Record<ProcedureArtKey, ReactNode> = {
    'skin-cancer': (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
        <circle cx="18" cy="18" r="6" stroke="#C4A265" strokeWidth="1.4" />
        <circle cx="18" cy="18" r="2" fill="currentColor" />
      </svg>
    ),
    mohs: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M7 14 Q18 8 29 14" stroke="currentColor" strokeWidth="1.3" />
        <path d="M9 20 Q18 15 27 20" stroke="#C4A265" strokeWidth="1.3" />
        <path d="M12 26 Q18 22 24 26" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
    'mole-removal': (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M8 22 Q18 12 28 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="18" y1="8" x2="18" y2="14" stroke="#C4A265" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="18" cy="19" r="2.5" fill="currentColor" />
      </svg>
    ),
    'cyst-lipoma': (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1.3" />
        <ellipse cx="18" cy="19" rx="5.5" ry="4" stroke="#C4A265" strokeWidth="1.4" />
      </svg>
    ),
    earlobe: (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M14 9 C22 9, 25 14, 24 20 C23 25, 19 28, 15 27 C12 26, 11 23, 13 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="14" y1="22" x2="18" y2="25" stroke="#C4A265" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    'nail-surgery': (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <rect x="11" y="7" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.4" />
        <line x1="18" y1="10" x2="18" y2="25" stroke="#C4A265" strokeWidth="1.3" strokeDasharray="2 3" />
      </svg>
    ),
  };

  return icons[type];
}
