// Hand-drawn gold line-art ornaments (mandir nakkashi). All decorative.
import type { ReactNode } from "react";

const GOLD = "#B8892E";

// --------------------------------------------------------------------------
// Divider: thin gold line with a lotus in the centre.
// --------------------------------------------------------------------------
export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 30"
      width="260"
      height="30"
      className={className}
      fill="none"
      stroke={GOLD}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 22 H104 M156 22 H258" />
      <circle cx="2" cy="22" r="1.8" fill={GOLD} />
      <circle cx="258" cy="22" r="1.8" fill={GOLD} />
      <path d="M130 4 C137 10 137 18 130 23 C123 18 123 10 130 4 Z" />
      <path d="M130 23 C121 21 114 15 112 9 C121 10 127 15 130 23 Z" />
      <path d="M130 23 C139 21 146 15 148 9 C139 10 133 15 130 23 Z" />
      <path d="M128 23 C119 24 110 21 106 16 C114 15 123 18 128 23 Z" />
      <path d="M132 23 C141 24 150 21 154 16 C146 15 137 18 132 23 Z" />
      <path d="M116 25 Q130 29 144 25" />
    </svg>
  );
}

// --------------------------------------------------------------------------
// Quarter mandala anchored at the SVG's top-left corner.
// --------------------------------------------------------------------------
export function CornerMandala({ className = "" }: { className?: string }) {
  const bigPetals = [5, 15, 25, 35, 45, 55, 65, 75, 85];
  const smallPetals = [0, 15, 30, 45, 60, 75, 90];
  const dots = Array.from({ length: 13 }, (_, i) => i * 7.5);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      width="220"
      height="220"
      className={className}
      fill="none"
      stroke={GOLD}
      strokeWidth="1.3"
    >
      <path d="M0 36 A36 36 0 0 0 36 0" />
      <path d="M0 58 A58 58 0 0 0 58 0" />
      <path d="M0 90 A90 90 0 0 0 90 0" />
      <path d="M0 142 A142 142 0 0 0 142 0" />
      <path d="M0 176 A176 176 0 0 0 176 0" />
      {smallPetals.map((a) => (
        <path
          key={`s${a}`}
          transform={`rotate(${a})`}
          d="M60 0 C68 -6 80 -5 88 0 C80 5 68 6 60 0 Z"
        />
      ))}
      {bigPetals.map((a) => (
        <path
          key={`b${a}`}
          transform={`rotate(${a})`}
          d="M92 0 C105 -10 126 -8 140 0 C126 8 105 10 92 0 Z M100 0 H132"
        />
      ))}
      {dots.map((a) => (
        <circle
          key={`d${a}`}
          transform={`rotate(${a})`}
          cx="159"
          cy="0"
          r="2"
          fill={GOLD}
          stroke="none"
        />
      ))}
      {bigPetals.map((a) => (
        <path key={`o${a}`} transform={`rotate(${a})`} d="M176 -9 Q206 0 176 9" />
      ))}
    </svg>
  );
}

// --------------------------------------------------------------------------
// Carved arch outline for the inside top of a card (shown on hover).
// --------------------------------------------------------------------------
export function CardArch({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 90"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      stroke="#E7C77A"
      strokeWidth="1.4"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 90 V44 C8 30 30 26 70 24 C120 22 165 16 186 6 Q200 -1 214 6 C235 16 280 22 330 24 C370 26 392 30 392 44 V90"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M16 90 V48 C16 36 36 33 74 31 C122 29 166 23 188 13 Q200 7 212 13 C234 23 278 29 326 31 C364 33 384 36 384 48 V90"
      />
    </svg>
  );
}

// --------------------------------------------------------------------------
// Placeholder line-art icons for poojas without a photo yet.
// --------------------------------------------------------------------------
export type PoojaIconName = "havan" | "chola" | "mala" | "diya" | "kalash" | "niwas" | "bhandara";

const iconPaths: Record<PoojaIconName, ReactNode> = {
  havan: (
    <>
      <path d="M22 70 H98 V78 H22 Z" />
      <path d="M28 78 H92 L84 98 H36 Z" />
      <path d="M40 86 H80" />
      <path d="M60 66 C48 56 52 44 60 30 C62 42 70 46 66 56 C72 52 74 46 72 40 C82 52 76 64 60 66 Z" />
      <path d="M46 68 C40 62 42 56 46 50 C48 58 52 60 50 66" />
    </>
  ),
  chola: (
    <>
      <path d="M60 18 C41 18 32 33 30 50 C28 68 22 84 14 100 H106 C98 84 92 68 90 50 C88 33 79 18 60 18 Z" />
      <path d="M45 34 Q40 68 32 100 M60 26 V100 M75 34 Q80 68 88 100" />
      <path d="M19 90 Q60 97 101 90" />
      <path d="M50 22 Q60 28 70 22" />
      <path d="M46 20 L49 6 L54 14 L60 2 L66 14 L71 6 L74 20" />
      <path d="M38 62 l3 3 -3 3 -3 -3 Z M82 62 l3 3 -3 3 -3 -3 Z M60 56 l3 3 -3 3 -3 -3 Z" />
    </>
  ),
  mala: (
    <>
      {Array.from({ length: 17 }, (_, i) => {
        const a = ((i * 20 - 70) * Math.PI) / 180;
        return <circle key={i} cx={60 + 30 * Math.cos(a)} cy={50 + 30 * Math.sin(a)} r="3.4" />;
      })}
      <circle cx="60" cy="86" r="5" />
      <path d="M60 91 V108 M56 92 L52 108 M64 92 L68 108" />
    </>
  ),
  diya: (
    <>
      <path d="M24 72 Q60 100 96 72 Q60 80 24 72 Z" />
      <path d="M92 73 Q102 68 106 62" />
      <path d="M48 92 H72 L68 100 H52 Z" />
      <path d="M60 70 C49 58 53 46 60 28 C67 46 71 58 60 70 Z" />
      <path d="M60 64 C56 58 57 52 60 44" />
    </>
  ),
  kalash: (
    <>
      <path d="M40 60 Q28 84 44 100 H76 Q92 84 80 60 Z" />
      <path d="M46 60 H74 V52 H46 Z" />
      <path d="M38 78 Q60 86 82 78" />
      <ellipse cx="60" cy="36" rx="10" ry="12" />
      <path d="M50 50 Q42 42 32 40 Q40 50 50 50 M70 50 Q78 42 88 40 Q80 50 70 50" />
    </>
  ),
  // A small ashram dwelling: pitched roof with kalash, arched door, windows.
  niwas: (
    <>
      <path d="M60 22 V12" />
      <circle cx="60" cy="9" r="3" />
      <path d="M18 60 L60 24 L102 60" />
      <path d="M28 54 V100 H92 V54" />
      <path d="M50 100 V80 Q60 66 70 80 V100" />
      <path d="M35 68 H45 V80 H35 Z M75 68 H85 V80 H75 Z" />
      <path d="M14 100 H106" />
    </>
  ),
  // A bhandara handi on the fire, steam rising.
  bhandara: (
    <>
      <path d="M48 40 C44 32 52 28 48 20 M60 40 C56 32 64 28 60 20 M72 40 C68 32 76 28 72 20" />
      <path d="M34 48 H86 V54 H34 Z" />
      <path d="M30 54 Q20 80 40 92 H80 Q100 80 90 54" />
      <path d="M36 70 Q60 76 84 70" />
      <path d="M50 106 Q46 98 52 92 Q54 100 58 98 Q58 104 56 106 M66 106 Q62 98 68 92 Q70 100 74 98 Q74 104 72 106" />
      <path d="M26 106 H94" />
    </>
  ),
};

export function PoojaIcon({ name, className = "" }: { name: PoojaIconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}
