/**
 * Pattern Illustrations — before/after SVGs for the pattern catalog.
 * Quality standard set by Pattern 1 (Modal Dialog).
 */

export function PatternIllustration({ patternNumber }: { patternNumber: number }) {
  const accent = 'var(--color-accent)';
  const border = 'var(--color-border)';
  const muted = 'var(--color-text-muted)';
  const surfAlt = 'var(--color-surface-alt)';
  const primary = 'var(--color-primary)';

  const svgProps = {
    viewBox: '0 0 960 400',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    class: 'w-full h-auto',
    'aria-hidden': 'true' as const,
  };

  /* Divider line helper */
  const divider = <line x1="160" y1="8" x2="160" y2="92" stroke={border} strokeWidth="1" strokeDasharray="4,3" />;
  /* Before/After labels */
  const labels = (
    <>
      <text x="80" y="14" textAnchor="middle" fontSize="7" fill={muted} fontWeight="600" letterSpacing="0.5">BEFORE</text>
      <text x="240" y="14" textAnchor="middle" fontSize="7" fill={accent} fontWeight="600" letterSpacing="0.5">AFTER</text>
    </>
  );

  switch (patternNumber) {
    /* ===== ESTABLISHED PATTERNS (1-10) ===== */

    /* 1 — Modal Dialog: clean diagrammatic before/after */
    case 1:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Labels */}
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          {/* Arrow */}
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="148" y="94" width="28" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Page content */}
          <rect x="80" y="120" width="100" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="132" width="140" height="4" rx="2" fill={border} opacity="0.2" />
          {/* Dim overlay */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.08" />
          {/* Modal */}
          <rect x="140" y="120" width="180" height="160" rx="8" fill="white" stroke={border} strokeWidth="2" />
          <rect x="164" y="140" width="80" height="7" rx="2" fill={primary} opacity="0.6" />
          <line x1="164" y1="158" x2="296" y2="158" stroke={border} strokeWidth="1" />
          <rect x="164" y="170" width="132" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="164" y="196" width="132" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="164" y="222" width="132" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Buttons */}
          <rect x="204" y="248" width="44" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="260" y="248" width="44" height="16" rx="5" fill={border} />
          {/* Annotation */}

          {/* === RIGHT: AI-Driven === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Canvas content */}
          <rect x="580" y="80" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="580" y="92" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Modal */}
          <rect x="620" y="90" width="220" height="170" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="644" y="110" width="80" height="7" rx="2" fill={accent} opacity="0.7" />
          <line x1="644" y1="128" x2="816" y2="128" stroke={accent} strokeWidth="0.8" />
          <rect x="644" y="140" width="172" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="644" y="166" width="172" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="644" y="192" width="172" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Buttons */}
          <rect x="712" y="218" width="50" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="774" y="218" width="50" height="16" rx="5" fill={accent} />
          {/* Focus annotation */}
          <path d="M730 238 L730 286 L820 304" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 2 — Multi-Step Wizard: full-page flow vs floating over canvas */
    case 2:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Full-page wizard === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Step indicators */}
          {[0,1,2].map(i => (
            <g key={i}>
              {i < 2 && <line x1={138 + i * 70} y1="96" x2={178 + i * 70} y2="96" stroke={i === 0 ? border : border} strokeWidth="1" opacity="0.4" />}
              <circle cx={120 + i * 70} cy="96" r="14" fill={i === 0 ? border : surfAlt} opacity={i === 0 ? 0.3 : 1} stroke={border} strokeWidth="1.5" />
            </g>
          ))}
          {/* Form fields taking over entire page */}
          <rect x="100" y="130" width="220" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="100" y="158" width="220" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="100" y="186" width="220" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Buttons */}
          <rect x="200" y="220" width="50" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="262" y="220" width="50" height="16" rx="5" fill={border} />
          {/* Annotation */}

          {/* === RIGHT: Conversational wizard — steps as response cards === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Step 1 card — completed */}
          <rect x="580" y="80" width="280" height="48" rx="6" fill="white" stroke={accent} strokeWidth="1.2" />
          <circle cx="596" cy="96" r="8" fill={accent} opacity="0.25" />
          <rect x="612" y="88" width="70" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="612" y="100" width="140" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="612" y="110" width="100" height="10" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          {/* Green check */}
          <circle cx="844" cy="96" r="7" fill="#16a34a" opacity="0.2" />
          <path d="M840 96 L843 99 L849 93" stroke="#16a34a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Step 2 card — active, with context */}
          <rect x="580" y="138" width="280" height="62" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <circle cx="596" cy="158" r="8" fill={accent} opacity="0.3" />
          <rect x="612" y="148" width="90" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="612" y="160" width="220" height="5" rx="2" fill={accent} opacity="0.15" />
          {/* Inline field */}
          <rect x="612" y="174" width="180" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Confirm chip */}
          <rect x="800" y="174" width="44" height="14" rx="7" fill={accent} />
          {/* Step 3 — upcoming, faded */}
          <rect x="580" y="210" width="280" height="36" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.6" opacity="0.35" />
          <circle cx="596" cy="224" r="8" fill={accent} opacity="0.08" />
          <rect x="612" y="220" width="60" height="5" rx="2" fill={accent} opacity="0.08" />
          {/* Summary — very faded */}
          <rect x="580" y="256" width="280" height="28" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.4" opacity="0.2" />
          <rect x="600" y="266" width="40" height="5" rx="2" fill={accent} opacity="0.06" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.2" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 3 — Data Table: unfiltered rows vs filtered with accent */
    case 3:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Labels */}
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          {/* Arrow */}
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional page with full unfiltered table === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="148" y="94" width="28" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Page title */}
          <rect x="80" y="118" width="70" height="6" rx="2" fill={primary} opacity="0.5" />
          {/* Table header row */}
          <rect x="80" y="134" width="300" height="14" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="90" y="139" width="50" height="4" rx="1" fill={border} opacity="0.6" />
          <rect x="200" y="139" width="60" height="4" rx="1" fill={border} opacity="0.6" />
          <rect x="310" y="139" width="44" height="4" rx="1" fill={border} opacity="0.6" />
          {/* Table data rows — many rows, unfiltered */}
          <rect x="80" y="152" width="300" height="16" rx="0" fill="white" stroke={border} strokeWidth="0.5" />
          <rect x="90" y="158" width="50" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="200" y="158" width="60" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="310" y="158" width="44" height="4" rx="1" fill={border} opacity="0.2" />

          <rect x="80" y="170" width="300" height="16" rx="0" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="90" y="176" width="44" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="200" y="176" width="52" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="310" y="176" width="38" height="4" rx="1" fill={border} opacity="0.2" />

          <rect x="80" y="188" width="300" height="16" rx="0" fill="white" stroke={border} strokeWidth="0.5" />
          <rect x="90" y="194" width="56" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="200" y="194" width="46" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="310" y="194" width="42" height="4" rx="1" fill={border} opacity="0.2" />

          <rect x="80" y="206" width="300" height="16" rx="0" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="90" y="212" width="48" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="200" y="212" width="58" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="310" y="212" width="36" height="4" rx="1" fill={border} opacity="0.2" />

          <rect x="80" y="224" width="300" height="16" rx="0" fill="white" stroke={border} strokeWidth="0.5" />
          <rect x="90" y="230" width="40" height="4" rx="1" fill={border} opacity="0.15" />
          <rect x="200" y="230" width="50" height="4" rx="1" fill={border} opacity="0.15" />
          <rect x="310" y="230" width="40" height="4" rx="1" fill={border} opacity="0.15" />

          {/* === RIGHT: AI canvas with pre-filtered compact table === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Filter badge */}
          <rect x="580" y="82" width="64" height="16" rx="8" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="590" y="88" width="44" height="4" rx="2" fill={accent} opacity="0.6" />
          {/* Compact table header */}
          <rect x="580" y="112" width="300" height="16" rx="2" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="592" y="118" width="50" height="4" rx="1" fill={accent} opacity="0.6" />
          <rect x="700" y="118" width="60" height="4" rx="1" fill={accent} opacity="0.6" />
          <rect x="810" y="118" width="44" height="4" rx="1" fill={accent} opacity="0.6" />
          {/* Row 1 */}
          <rect x="580" y="130" width="300" height="20" rx="0" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="592" y="138" width="44" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="700" y="138" width="52" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="810" y="138" width="38" height="4" rx="1" fill={accent} opacity="0.25" />
          {/* Row 2 */}
          <rect x="580" y="152" width="300" height="20" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="592" y="160" width="50" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="700" y="160" width="46" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="810" y="160" width="42" height="4" rx="1" fill={accent} opacity="0.25" />
          {/* Row 3 */}
          <rect x="580" y="174" width="300" height="20" rx="0" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="592" y="182" width="38" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="700" y="182" width="56" height="4" rx="1" fill={accent} opacity="0.25" />
          <rect x="810" y="182" width="36" height="4" rx="1" fill={accent} opacity="0.25" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 4 — Side Drawer: main area with panel sliding from right */
    case 4:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Labels */}
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          {/* Arrow */}
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional page with side drawer === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="148" y="94" width="28" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Page content — list rows */}
          <rect x="80" y="120" width="160" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="134" width="140" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="148" width="150" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="162" width="130" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Dim overlay — drawer covers content */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.08" />
          {/* Side drawer panel sliding from right */}
          <rect x="260" y="66" width="140" height="280" rx="0" fill="white" stroke={border} strokeWidth="2" />
          {/* Drawer title bar */}
          <rect x="272" y="80" width="70" height="7" rx="2" fill={primary} opacity="0.6" />
          <line x1="272" y1="98" x2="388" y2="98" stroke={border} strokeWidth="0.8" />
          {/* Drawer content — detail fields */}
          <rect x="272" y="110" width="40" height="4" rx="2" fill={border} opacity="0.4" />
          <rect x="272" y="120" width="116" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="272" y="146" width="40" height="4" rx="2" fill={border} opacity="0.4" />
          <rect x="272" y="156" width="116" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="272" y="182" width="40" height="4" rx="2" fill={border} opacity="0.4" />
          <rect x="272" y="192" width="116" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Drawer close X */}
          <line x1="380" y1="76" x2="388" y2="84" stroke={border} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="388" y1="76" x2="380" y2="84" stroke={border} strokeWidth="1.2" strokeLinecap="round" />

          {/* === RIGHT: AI-Driven canvas with drawer column === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Center content area — AI response */}
          <rect x="580" y="80" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="580" y="92" width="160" height="4" rx="2" fill={accent} opacity="0.08" />
          <rect x="580" y="104" width="140" height="4" rx="2" fill={accent} opacity="0.08" />
          <rect x="580" y="116" width="120" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Right-side drawer panel — reserved column */}
          <rect x="740" y="66" width="160" height="280" rx="0" fill="white" stroke={accent} strokeWidth="2" />
          {/* Drawer heading */}
          <rect x="754" y="80" width="70" height="7" rx="2" fill={accent} opacity="0.7" />
          <line x1="754" y1="98" x2="886" y2="98" stroke={accent} strokeWidth="0.8" />
          {/* Drawer detail fields */}
          <rect x="754" y="110" width="40" height="4" rx="2" fill={accent} opacity="0.35" />
          <rect x="754" y="120" width="118" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="754" y="146" width="40" height="4" rx="2" fill={accent} opacity="0.35" />
          <rect x="754" y="156" width="118" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="754" y="182" width="40" height="4" rx="2" fill={accent} opacity="0.35" />
          <rect x="754" y="192" width="118" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Drawer action button */}
          <rect x="810" y="220" width="62" height="16" rx="5" fill={accent} />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 5 — Toast Notification: floating toast vs resident notification zone */
    case 5:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Page with floating toast in corner === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="148" y="94" width="28" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Page content */}
          <rect x="80" y="120" width="120" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="132" width="160" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="144" width="140" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Floating toast — top-right corner, overlapping content */}
          <rect x="260" y="76" width="130" height="40" rx="8" fill="white" stroke={border} strokeWidth="2" />
          <circle cx="278" cy="90" r="6" fill={border} opacity="0.3" />
          <rect x="290" y="84" width="60" height="5" rx="2" fill={primary} opacity="0.5" />
          <rect x="290" y="94" width="80" height="4" rx="2" fill={border} opacity="0.3" />
          {/* X dismiss */}
          <line x1="378" y1="82" x2="384" y2="88" stroke={border} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="384" y1="82" x2="378" y2="88" stroke={border} strokeWidth="1.2" strokeLinecap="round" />
          {/* Auto-dismiss timer bar */}
          <rect x="260" y="112" width="80" height="3" rx="1.5" fill={border} opacity="0.2" />

          {/* === RIGHT: AI canvas with resident notification zone === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response content */}
          <rect x="580" y="82" width="100" height="6" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="96" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          <rect x="580" y="108" width="180" height="4" rx="2" fill={accent} opacity="0.08" />
          <rect x="580" y="120" width="160" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Bottom bar with resident notification zone */}
          <rect x="560" y="300" width="340" height="24" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          {/* Notification inline in bottom bar */}
          <circle cx="578" cy="312" r="5" fill={accent} opacity="0.3" />
          <rect x="590" y="308" width="120" height="5" rx="2" fill={accent} opacity="0.4" />
          {/* Dismiss X */}
          <line x1="724" y1="307" x2="730" y2="313" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="730" y1="307" x2="724" y2="313" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 6 — Form: full-page form vs inline AI-generated form */
    case 6:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional full-page form === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="148" y="94" width="28" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Page title */}
          <rect x="80" y="118" width="80" height="6" rx="2" fill={primary} opacity="0.5" />
          {/* Form fields — full page */}
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="80" y={140 + i * 36} width="40" height="4" rx="1" fill={border} opacity="0.4" />
              <rect x="80" y={150 + i * 36} width="280" height="18" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
            </g>
          ))}
          {/* Buttons */}
          <rect x="220" y="296" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="292" y="296" width="60" height="16" rx="5" fill={border} />

          {/* === RIGHT: AI canvas with inline compact form === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response content */}
          <rect x="580" y="82" width="100" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="580" y="94" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Inline form card — compact, 2 fields */}
          <rect x="580" y="114" width="280" height="110" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="600" y="130" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          {/* Field 1 */}
          <rect x="600" y="144" width="30" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="600" y="154" width="240" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Field 2 */}
          <rect x="600" y="180" width="30" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="600" y="190" width="240" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Save button */}
          <rect x="790" y="212" width="50" height="16" rx="5" fill={accent} />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 7 — Empty State: static empty page vs AI blank slate with starters */
    case 7:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional empty state with illustration === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Empty illustration placeholder */}
          <circle cx="230" cy="180" r="30" fill={border} opacity="0.08" />
          <rect x="210" y="168" width="40" height="24" rx="4" fill={border} opacity="0.12" />
          {/* Static text */}
          <rect x="180" y="230" width="100" height="6" rx="2" fill={border} opacity="0.25" />
          <rect x="170" y="244" width="120" height="4" rx="2" fill={border} opacity="0.15" />
          {/* CTA button */}
          <rect x="195" y="264" width="70" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />

          {/* === RIGHT: AI blank slate with conversation starters === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Conversation starter chips — centered grid */}
          <rect x="610" y="140" width="120" height="24" rx="12" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="620" y="149" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="748" y="140" width="110" height="24" rx="12" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="758" y="149" width="70" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="630" y="176" width="130" height="24" rx="12" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="640" y="185" width="90" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="778" y="176" width="90" height="24" rx="12" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="788" y="185" width="60" height="5" rx="2" fill={accent} opacity="0.4" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 8 — Contextual Menu: hidden kebab menu vs explicit action buttons */
    case 8:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Card with hidden kebab menu === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Card with kebab */}
          <rect x="100" y="120" width="220" height="80" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="120" y="136" width="80" height="6" rx="2" fill={primary} opacity="0.5" />
          <rect x="120" y="150" width="140" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="120" y="162" width="120" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Kebab dots */}
          <circle cx="296" cy="136" r="2" fill={border} />
          <circle cx="296" cy="144" r="2" fill={border} />
          <circle cx="296" cy="152" r="2" fill={border} />
          {/* Dropdown menu */}
          <rect x="250" y="158" width="80" height="60" rx="4" fill="white" stroke={border} strokeWidth="1" />
          <rect x="260" y="168" width="50" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="260" y="182" width="40" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="260" y="196" width="56" height="5" rx="2" fill={border} opacity="0.3" />

          {/* === RIGHT: AI card with visible action buttons === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Card with visible actions */}
          <rect x="580" y="106" width="280" height="100" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="600" y="122" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="600" y="136" width="160" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="600" y="148" width="140" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Explicit action buttons row */}
          <rect x="600" y="168" width="56" height="16" rx="5" fill={accent} />
          <rect x="668" y="168" width="70" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="750" y="168" width="56" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1.5" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 9 — Tabs: tab-based navigation vs response TOC + inline tabs */
    case 9:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional tabbed interface === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Tab bar across top */}
          <rect x="60" y="90" width="340" height="22" fill="white" stroke={border} strokeWidth="0.8" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x={72 + i * 80} y="90" width="72" height="22" fill={i === 0 ? 'white' : 'none'} stroke={i === 0 ? border : 'none'} strokeWidth={i === 0 ? 1 : 0} />
              <rect x={82 + i * 80} y="98" width="40" height="5" rx="2" fill={i === 0 ? primary : border} opacity={i === 0 ? 0.6 : 0.3} />
              {i === 0 && <rect x={72} y="110" width="72" height="2" fill="white" />}
            </g>
          ))}
          {/* Tab content */}
          <rect x="80" y="126" width="160" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="140" width="200" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="152" width="180" height="4" rx="2" fill={border} opacity="0.15" />

          {/* === RIGHT: AI canvas with response TOC and tabbed response === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Response TOC in left zone */}
          <rect x="564" y="70" width="80" height="200" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="574" y={86 + i * 22} width={50 - (i % 2) * 10} height="5" rx="2" fill={i === 1 ? accent : accent} opacity={i === 1 ? 0.6 : 0.15} />
            </g>
          ))}
          {/* Tabbed response in center */}
          <rect x="656" y="82" width="220" height="140" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          {/* Mini tab bar */}
          {[0, 1].map(i => (
            <g key={i}>
              <rect x={668 + i * 70} y="82" width="62" height="18" fill={i === 0 ? 'white' : 'none'} stroke={accent} strokeWidth={i === 0 ? 1 : 0.5} />
              <rect x={678 + i * 70} y="88" width="36" height="5" rx="2" fill={accent} opacity={i === 0 ? 0.6 : 0.2} />
            </g>
          ))}
          {/* Tab panel content */}
          <rect x="676" y="112" width="120" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="676" y="124" width="160" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="676" y="136" width="140" height="4" rx="2" fill={accent} opacity="0.1" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 10 — Confirmation Dialog: generic confirm vs contextual alertdialog */
    case 10:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Generic confirmation dialog === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Page content */}
          <rect x="80" y="100" width="120" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="112" width="160" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Dim overlay */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.08" />
          {/* Generic modal */}
          <rect x="140" y="150" width="180" height="100" rx="8" fill="white" stroke={border} strokeWidth="2" />
          {/* Warning icon */}
          <polygon points="230,170 240,188 220,188" fill={border} opacity="0.3" stroke={border} strokeWidth="1" />
          {/* Generic text */}
          <rect x="180" y="200" width="100" height="5" rx="2" fill={border} opacity="0.3" />
          {/* Generic buttons */}
          <rect x="176" y="220" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="248" y="220" width="60" height="16" rx="5" fill={border} />

          {/* === RIGHT: Contextual confirmation on AI canvas === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI-generated card visible behind modal */}
          <rect x="580" y="82" width="280" height="60" rx="6" fill="white" stroke={accent} strokeWidth="1" opacity="0.4" />
          <rect x="600" y="94" width="80" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="600" y="106" width="160" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Contextual confirmation dialog */}
          <rect x="600" y="160" width="260" height="110" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          {/* Specific title bar */}
          <rect x="624" y="178" width="120" height="6" rx="2" fill={accent} opacity="0.6" />
          {/* Description lines */}
          <rect x="624" y="194" width="200" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="624" y="206" width="180" height="4" rx="2" fill={accent} opacity="0.15" />
          {/* Specific buttons */}
          <rect x="720" y="230" width="60" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="792" y="230" width="60" height="16" rx="5" fill={accent} />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY A — Output & Content Actions (11 is B, so these map to patterns sharing numbers with Established) ===== */
    /* Note: patterns 1-6 in Category A share numbers with Established. The switch matches by number. */
    /* These are already covered by cases 1-6 above for Established patterns. */

    /* ===== CATEGORY B — Navigation & Wayfinding (11-12) ===== */

    /* 11 — Command Palette: separate search box vs converged prompt with slash commands */
    case 11:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional command palette overlay === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Dim overlay */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.08" />
          {/* Command palette overlay */}
          <rect x="120" y="110" width="220" height="160" rx="8" fill="white" stroke={border} strokeWidth="2" />
          {/* Search input */}
          <rect x="140" y="126" width="180" height="20" rx="4" fill="white" stroke={border} strokeWidth="1" />
          <rect x="150" y="133" width="60" height="5" rx="2" fill={border} opacity="0.25" />
          {/* Results list */}
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="140" y={158 + i * 22} width="180" height="16" rx="3" fill={i === 0 ? border : 'none'} opacity={i === 0 ? 0.08 : 1} stroke={i === 0 ? border : 'none'} strokeWidth="0.5" />
              <rect x="152" y={163 + i * 22} width={80 - i * 10} height="5" rx="2" fill={border} opacity={i === 0 ? 0.5 : 0.2} />
            </g>
          ))}

          {/* === RIGHT: Prompt input with slash command suggestions === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response content */}
          <rect x="580" y="82" width="100" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="580" y="94" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Slash command suggestion dropdown above prompt */}
          <rect x="580" y="230" width="200" height="80" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="594" y={244 + i * 22} width="170" height="16" rx="3" fill={i === 0 ? accent : 'none'} opacity={i === 0 ? 0.1 : 1} stroke={i === 0 ? accent : 'none'} strokeWidth="0.5" />
              <rect x="606" y={249 + i * 22} width={80 - i * 10} height="5" rx="2" fill={accent} opacity={i === 0 ? 0.5 : 0.15} />
            </g>
          ))}
          {/* Prompt bar with "/" typed */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="20" height="6" rx="3" fill={accent} opacity="0.5" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 12 — Search Within Session: browser find vs semantic session search */
    case 12:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Browser find-in-page === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Browser find bar at top */}
          <rect x="240" y="70" width="150" height="20" rx="4" fill="white" stroke={border} strokeWidth="1" />
          <rect x="252" y="77" width="50" height="5" rx="2" fill={border} opacity="0.3" />
          {/* Page content with highlights scattered */}
          <rect x="80" y="110" width="200" height="5" rx="2" fill={border} opacity="0.2" />
          <rect x="130" y="110" width="30" height="5" rx="2" fill={border} opacity="0.4" />
          <rect x="80" y="126" width="240" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="142" width="160" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="120" y="142" width="24" height="4" rx="2" fill={border} opacity="0.4" />
          <rect x="80" y="158" width="200" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="174" width="180" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="200" y="174" width="20" height="4" rx="2" fill={border} opacity="0.4" />

          {/* === RIGHT: Session search with filtered TOC === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Left panel — TOC with search results highlighted */}
          <rect x="564" y="70" width="100" height="220" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          {/* Search field in TOC */}
          <rect x="572" y="78" width="84" height="14" rx="4" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="83" width="30" height="5" rx="2" fill={accent} opacity="0.3" />
          {/* TOC entries — matching highlighted, others dimmed */}
          {[0, 1, 2, 3, 4].map(i => {
            const match = i === 0 || i === 3;
            return (
              <g key={i}>
                <rect x="572" y={102 + i * 22} width="84" height="14" rx="3" fill={match ? accent : 'none'} opacity={match ? 0.1 : 1} stroke={match ? accent : 'none'} strokeWidth="0.5" />
                <rect x="580" y={106 + i * 22} width={50 - (i % 2) * 10} height="5" rx="2" fill={accent} opacity={match ? 0.5 : 0.1} />
              </g>
            );
          })}
          {/* Center content — matching response highlighted */}
          <rect x="676" y="82" width="200" height="60" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="692" y="94" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="692" y="108" width="160" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="692" y="120" width="140" height="4" rx="2" fill={accent} opacity="0.1" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 13 — Inline Edit: navigating to edit page vs editing directly on AI card */
    case 13:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional edit page === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Nav bar */}
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="116" y="94" width="20" height="6" rx="2" fill={border} opacity="0.5" />
          {/* Record view with static fields */}
          <rect x="80" y="118" width="80" height="6" rx="2" fill={primary} opacity="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="80" y={140 + i * 32} width="40" height="4" rx="1" fill={border} opacity="0.4" />
              <rect x="80" y={150 + i * 32} width="200" height="4" rx="2" fill={border} opacity="0.2" />
            </g>
          ))}
          {/* Edit button far from content */}
          <rect x="300" y="118" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />

          {/* === RIGHT: AI card with inline editable field === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response */}
          <rect x="580" y="82" width="100" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Card with inline edit active */}
          <rect x="580" y="106" width="280" height="130" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="600" y="120" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          {/* Static field */}
          <rect x="600" y="138" width="30" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="600" y="148" width="160" height="4" rx="2" fill={accent} opacity="0.15" />
          {/* Active inline edit field — highlighted */}
          <rect x="600" y="168" width="30" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="600" y="178" width="240" height="18" rx="4" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="610" y="184" width="80" height="5" rx="2" fill={accent} opacity="0.25" />
          {/* Save/cancel inline */}
          <rect x="780" y="204" width="36" height="14" rx="5" fill={accent} />
          <rect x="736" y="204" width="36" height="14" rx="5" fill="white" stroke={accent} strokeWidth="1" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 14 — Bulk Select: traditional checkbox list vs AI selection with action */
    case 14:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional bulk select with fixed actions === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Bulk action bar */}
          <rect x="60" y="90" width="340" height="20" fill={border} opacity="0.08" stroke={border} strokeWidth="0.5" />
          <rect x="80" y="96" width="60" height="5" rx="2" fill={border} opacity="0.4" />
          <rect x="300" y="93" width="56" height="14" rx="5" fill={border} opacity="0.3" />
          {/* Rows with checkboxes */}
          {[0, 1, 2, 3].map(i => {
            const y = 118 + i * 28;
            const checked = i === 0 || i === 2;
            return (
              <g key={i}>
                <rect x="80" y={y} width="12" height="12" rx="2" fill={checked ? border : 'none'} opacity={checked ? 0.2 : 1} stroke={border} strokeWidth="1" />
                {checked && <polyline points={`83,${y + 6} 85,${y + 9} 89,${y + 3}`} stroke={border} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <rect x="104" y={y + 3} width={140 + (i % 2) * 20} height="5" rx="2" fill={border} opacity={checked ? 0.4 : 0.15} />
              </g>
            );
          })}

          {/* === RIGHT: AI table with selection + "Ask AI about selected" === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Table rows with checkboxes */}
          {[0, 1, 2, 3].map(i => {
            const y = 106 + i * 28;
            const checked = i === 0 || i === 2;
            return (
              <g key={i}>
                <rect x="580" y={y} width="280" height="22" rx="3" fill={checked ? accent : 'none'} opacity={checked ? 0.06 : 1} stroke={accent} strokeWidth={checked ? 0.8 : 0.3} />
                <rect x="590" y={y + 4} width="12" height="12" rx="2" fill={checked ? accent : 'none'} opacity={checked ? 0.2 : 1} stroke={accent} strokeWidth="1" />
                {checked && <polyline points={`593,${y + 10} 595,${y + 13} 599,${y + 7}`} stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <rect x="612" y={y + 7} width={120 + (i % 2) * 20} height="5" rx="2" fill={accent} opacity={checked ? 0.35 : 0.12} />
              </g>
            );
          })}
          {/* "Ask AI about selected" button */}
          <rect x="580" y="226" width="140" height="18" rx="9" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="596" y="232" width="80" height="5" rx="2" fill={accent} opacity="0.5" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 15 — Drag and Drop Reorder: mouse-only drag vs keyboard + conversational reorder */
    case 15:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional drag and drop list === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Draggable list items */}
          {[0, 1, 2, 3].map(i => {
            const y = 106 + i * 34;
            const isDragging = i === 1;
            return (
              <g key={i}>
                <rect x="100" y={y} width="240" height="26" rx="4" fill={isDragging ? 'white' : surfAlt} stroke={isDragging ? border : border} strokeWidth={isDragging ? 2 : 0.8} opacity={isDragging ? 0.8 : 1} />
                {/* Drag handle dots */}
                <rect x="110" y={y + 8} width="3" height="10" rx="1" fill={border} opacity="0.4" />
                <rect x="116" y={y + 8} width="3" height="10" rx="1" fill={border} opacity="0.4" />
                <rect x="130" y={y + 9} width={100 + (i % 2) * 20} height="5" rx="2" fill={border} opacity="0.25" />
              </g>
            );
          })}
          {/* Drag cursor arrow */}
          <path d="M340 148 L340 170" stroke={border} strokeWidth="1.5" strokeDasharray="3 3" />

          {/* === RIGHT: AI list with keyboard reorder + conversational === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Reorderable list items */}
          {[0, 1, 2, 3].map(i => {
            const y = 106 + i * 34;
            const active = i === 1;
            return (
              <g key={i}>
                <rect x="580" y={y} width="280" height="26" rx="4" fill={active ? accent : 'white'} opacity={active ? 0.08 : 1} stroke={accent} strokeWidth={active ? 1.5 : 0.5} />
                {/* Number */}
                <circle cx="598" cy={y + 13} r="8" fill={accent} opacity={active ? 0.2 : 0.08} />
                {/* Content */}
                <rect x="616" y={y + 9} width={100 + (i % 2) * 20} height="5" rx="2" fill={accent} opacity={active ? 0.4 : 0.15} />
                {/* Arrow keys indicator for active */}
                {active && (
                  <>
                    <path d={`M846 ${y + 6} L850 ${y + 2} L854 ${y + 6}`} stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
                    <path d={`M846 ${y + 20} L850 ${y + 24} L854 ${y + 20}`} stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </>
                )}
              </g>
            );
          })}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 16 — Column Visibility Toggle: settings page vs right panel toggles */
    case 16:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Table with column settings buried in menu === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Table */}
          <rect x="80" y="100" width="300" height="16" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="90" y="105" width="50" height="5" rx="2" fill={border} opacity="0.5" />
          <rect x="180" y="105" width="60" height="5" rx="2" fill={border} opacity="0.5" />
          <rect x="280" y="105" width="44" height="5" rx="2" fill={border} opacity="0.5" />
          {/* Rows */}
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="80" y={120 + i * 20} width="300" height="18" fill={i % 2 === 0 ? 'white' : surfAlt} stroke={border} strokeWidth="0.3" />
              <rect x="90" y={127 + i * 20} width="44" height="4" rx="1" fill={border} opacity="0.2" />
              <rect x="180" y={127 + i * 20} width="50" height="4" rx="1" fill={border} opacity="0.2" />
              <rect x="280" y={127 + i * 20} width="38" height="4" rx="1" fill={border} opacity="0.2" />
            </g>
          ))}
          {/* Settings gear icon */}
          <circle cx="374" cy="108" r="6" fill="none" stroke={border} strokeWidth="1" />

          {/* === RIGHT: AI table with right panel column toggles === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Center: compact table */}
          <rect x="580" y="82" width="180" height="16" rx="2" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="590" y="87" width="40" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="660" y="87" width="50" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="580" y={102 + i * 20} width="180" height="18" fill={i % 2 === 0 ? 'white' : surfAlt} stroke={accent} strokeWidth="0.3" />
              <rect x="590" y={109 + i * 20} width="36" height="4" rx="1" fill={accent} opacity="0.2" />
              <rect x="660" y={109 + i * 20} width="40" height="4" rx="1" fill={accent} opacity="0.2" />
            </g>
          ))}
          {/* Right panel with column toggles */}
          <rect x="774" y="66" width="126" height="280" rx="0" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="786" y="80" width="60" height="6" rx="2" fill={accent} opacity="0.5" />
          <line x1="786" y1="94" x2="888" y2="94" stroke={accent} strokeWidth="0.5" />
          {[0, 1, 2, 3].map(i => {
            const y = 106 + i * 24;
            const on = i !== 2;
            return (
              <g key={i}>
                <rect x="786" y={y + 2} width="50" height="5" rx="2" fill={accent} opacity={on ? 0.35 : 0.15} />
                <rect x="860" y={y} width="24" height="12" rx="6" fill={on ? accent : border} opacity={on ? 0.4 : 0.15} />
                <circle cx={on ? 878 : 866} cy={y + 6} r="4.5" fill={on ? accent : muted} opacity={on ? 0.7 : 0.3} />
              </g>
            );
          })}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 17 — Data Export: fixed export button vs context-aware format options */
    case 17:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Table page with single export button === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Table heading */}
          <rect x="80" y="100" width="70" height="6" rx="2" fill={primary} opacity="0.5" />
          {/* Export button */}
          <rect x="300" y="98" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Table rows */}
          <rect x="80" y="122" width="280" height="14" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="80" y={140 + i * 18} width="280" height="16" fill={i % 2 === 0 ? 'white' : surfAlt} stroke={border} strokeWidth="0.3" />
              <rect x="90" y={146 + i * 18} width="50" height="4" rx="1" fill={border} opacity="0.2" />
              <rect x="200" y={146 + i * 18} width="60" height="4" rx="1" fill={border} opacity="0.2" />
            </g>
          ))}

          {/* === RIGHT: AI table with context-aware export formats === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Compact table */}
          <rect x="580" y="100" width="280" height="14" rx="2" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="580" y={118 + i * 18} width="280" height="16" fill={i % 2 === 0 ? 'white' : surfAlt} stroke={accent} strokeWidth="0.3" />
              <rect x="590" y={124 + i * 18} width="44" height="4" rx="1" fill={accent} opacity="0.2" />
              <rect x="690" y={124 + i * 18} width="50" height="4" rx="1" fill={accent} opacity="0.2" />
            </g>
          ))}
          {/* Download arrow icon */}
          <line x1="590" y1="186" x2="590" y2="200" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="584,196 590,202 596,196" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Context-aware format chips */}
          <rect x="610" y="186" width="50" height="18" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="672" y="186" width="50" height="18" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="734" y="186" width="50" height="18" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          {/* Notification zone showing download progress */}
          <rect x="560" y="300" width="340" height="18" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="305" width="120" height="6" rx="3" fill={accent} opacity="0.25" />
          <rect x="580" y="305" width="80" height="6" rx="3" fill={accent} opacity="0.4" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 18 — Record Detail Expand/Collapse: static detail page vs inline lazy-loaded expand */
    case 18:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional detail page === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* List rows — clicking navigates away */}
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="80" y={100 + i * 30} width="280" height="24" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
              <rect x="96" y={109 + i * 30} width={80 + (i % 2) * 20} height="5" rx="2" fill={border} opacity="0.25" />
              <rect x="340" y={109 + i * 30} width="10" height="5" rx="2" fill={border} opacity="0.2" />
            </g>
          ))}

          {/* === RIGHT: AI list with expand/collapse inline === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="80" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Collapsed row */}
          <rect x="580" y="100" width="280" height="24" rx="4" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="596" y="109" width="80" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="840" y="109" width="10" height="5" rx="2" fill={accent} opacity="0.2" />
          {/* Expanded row */}
          <rect x="580" y="132" width="280" height="24" rx="4" fill={accent} opacity="0.06" stroke={accent} strokeWidth="1.2" />
          <rect x="596" y="141" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          {/* Expanded detail card */}
          <rect x="580" y="158" width="280" height="70" rx="4" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="170" width="40" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="596" y="180" width="200" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="596" y="192" width="40" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="596" y="202" width="160" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="596" y="214" width="40" height="4" rx="1" fill={accent} opacity="0.3" />
          {/* Collapsed row */}
          <rect x="580" y="236" width="280" height="24" rx="4" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="596" y="245" width="80" height="5" rx="2" fill={accent} opacity="0.15" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 19 — Undo/Redo: text-only undo vs conversational + notification undo */
    case 19:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional — only text input supports undo === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Form with text field */}
          <rect x="80" y="110" width="40" height="4" rx="1" fill={border} opacity="0.4" />
          <rect x="80" y="120" width="200" height="18" rx="4" fill="white" stroke={border} strokeWidth="1" />
          <rect x="90" y="126" width="80" height="5" rx="2" fill={border} opacity="0.2" />
          {/* Keyboard shortcut indicators */}
          <rect x="120" y="170" width="36" height="18" rx="4" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="168" y="170" width="26" height="18" rx="4" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          {/* Action that was taken — no undo available */}
          <rect x="80" y="220" width="200" height="30" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="96" y="230" width="100" height="5" rx="2" fill={border} opacity="0.3" />
          {/* No undo indicator */}
          <line x1="300" y1="220" x2="320" y2="250" stroke={border} strokeWidth="1" opacity="0.3" />
          <line x1="320" y1="220" x2="300" y2="250" stroke={border} strokeWidth="1" opacity="0.3" />

          {/* === RIGHT: Two-layer undo — conversational + notification zone === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response showing action taken */}
          <rect x="580" y="82" width="280" height="50" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="94" width="100" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="596" y="106" width="200" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Undo response — "undo that" generates new response */}
          <rect x="580" y="148" width="280" height="40" rx="6" fill={accent} opacity="0.06" stroke={accent} strokeWidth="1.2" />
          <rect x="596" y="160" width="120" height="5" rx="2" fill={accent} opacity="0.35" />
          <rect x="596" y="172" width="200" height="4" rx="2" fill={accent} opacity="0.15" />
          {/* Notification zone with undo button */}
          <rect x="560" y="300" width="340" height="18" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="305" width="100" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="810" y="303" width="44" height="12" rx="4" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY D — Workspace & Session (20-24) ===== */

    /* 20 — Session History: browser history vs response TOC with provenance */
    case 20:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Browser history — list of URLs === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Browser bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* History list — URLs without context */}
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i}>
              <rect x="80" y={100 + i * 30} width="280" height="22" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.3" />
              <rect x="96" y={108 + i * 30} width={120 + (i % 2) * 20} height="5" rx="2" fill={border} opacity="0.2" />
            </g>
          ))}

          {/* === RIGHT: Response TOC with provenance trail === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Left panel — TOC timeline */}
          <rect x="564" y="70" width="110" height="220" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          {/* Timeline entries with provenance */}
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i}>
              <circle cx="580" cy={92 + i * 38} r="4" fill={i === 0 ? accent : accent} opacity={i === 0 ? 0.6 : 0.15} />
              {i < 4 && <line x1="580" y1={96 + i * 38} x2="580" y2={126 + i * 38} stroke={accent} strokeWidth="0.5" />}
              <rect x="592" y={88 + i * 38} width={60 - (i % 2) * 10} height="5" rx="2" fill={accent} opacity={i === 0 ? 0.5 : 0.15} />
              {/* Provenance sub-label */}
              <rect x="592" y={97 + i * 38} width="40" height="3" rx="1" fill={accent} opacity={i === 0 ? 0.2 : 0.08} />
            </g>
          ))}
          {/* Center — selected response detail */}
          <rect x="686" y="82" width="200" height="80" rx="6" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="700" y="94" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="700" y="108" width="160" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="700" y="120" width="140" height="4" rx="2" fill={accent} opacity="0.1" />
          {/* Provenance detail below */}
          <rect x="700" y="136" width="100" height="3" rx="1" fill={accent} opacity="0.15" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 21 — Save / Export Conversation: no session export vs structured export */
    case 21:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional — no session export, only page save === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Page content */}
          <rect x="80" y="104" width="120" height="6" rx="2" fill={primary} opacity="0.4" />
          <rect x="80" y="120" width="240" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="132" width="200" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="144" width="220" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Browser save dialog hint */}
          <rect x="200" y="200" width="160" height="80" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="216" y="214" width="60" height="5" rx="2" fill={border} opacity="0.35" />
          <rect x="216" y="228" width="120" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="300" y="254" width="50" height="14" rx="5" fill={border} opacity="0.3" />

          {/* === RIGHT: Structured session export with format options === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Session responses */}
          <rect x="580" y="82" width="280" height="40" rx="4" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="92" width="80" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="596" y="104" width="200" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="580" y="130" width="280" height="40" rx="4" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="140" width="90" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="596" y="152" width="180" height="4" rx="2" fill={accent} opacity="0.1" />
          {/* Export dialog */}
          <rect x="600" y="190" width="240" height="80" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="620" y="206" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          {/* Format options */}
          <rect x="620" y="222" width="50" height="16" rx="5" fill={accent} />
          <rect x="682" y="222" width="50" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="744" y="222" width="50" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1" />
          {/* Export button */}
          <rect x="740" y="250" width="80" height="16" rx="5" fill={accent} />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 22 — Split View / Compare: two browser tabs vs side-by-side comparison component */
    case 22:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Two browser tabs side by side === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Tab 1 */}
          <rect x="64" y="70" width="162" height="270" rx="4" fill="white" stroke={border} strokeWidth="0.8" />
          <rect x="64" y="70" width="162" height="18" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="74" y="76" width="40" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="100" width="60" height="5" rx="2" fill={primary} opacity="0.4" />
          <rect x="80" y="114" width="120" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="126" width="100" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Tab 2 */}
          <rect x="234" y="70" width="162" height="270" rx="4" fill="white" stroke={border} strokeWidth="0.8" />
          <rect x="234" y="70" width="162" height="18" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="244" y="76" width="40" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="250" y="100" width="60" height="5" rx="2" fill={primary} opacity="0.4" />
          <rect x="250" y="114" width="120" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="250" y="126" width="100" height="4" rx="2" fill={border} opacity="0.15" />

          {/* === RIGHT: AI comparison component side by side === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* AI response heading */}
          <rect x="580" y="82" width="100" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Comparison component */}
          <rect x="580" y="100" width="280" height="160" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          {/* Column A */}
          <rect x="592" y="112" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="592" y="128" width="110" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="592" y="142" width="100" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="592" y="156" width="110" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="592" y="170" width="90" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Divider */}
          <line x1="720" y1="108" x2="720" y2="252" stroke={accent} strokeWidth="0.8" strokeDasharray="4,3" />
          {/* Column B */}
          <rect x="734" y="112" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="734" y="128" width="100" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="734" y="142" width="110" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="734" y="156" width="90" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="734" y="170" width="100" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Highlight differences */}
          <rect x="588" y="152" width="120" height="12" rx="3" fill={accent} opacity="0.06" />
          <rect x="730" y="152" width="120" height="12" rx="3" fill={accent} opacity="0.06" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 23 — Fullscreen / Focus Mode: traditional fullscreen hides nav vs focus collapses columns */
    case 23:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional fullscreen — nav disappears === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Content fills entire frame — no header, no nav */}
          <rect x="80" y="82" width="120" height="6" rx="2" fill={primary} opacity="0.4" />
          <rect x="80" y="98" width="280" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="80" y="110" width="260" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="122" width="270" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="134" width="240" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="146" width="260" height="4" rx="2" fill={border} opacity="0.15" />
          {/* Expand arrows */}
          <polyline points="68,74 62,68 62,80" stroke={border} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="392,74 398,68 398,80" stroke={border} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* No way back indicator */}
          <rect x="200" y="300" width="80" height="14" rx="5" fill={border} opacity="0.08" />

          {/* === RIGHT: Focus mode — columns collapse, prompt stays === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Collapsed left column indicator */}
          <rect x="564" y="70" width="6" height="270" rx="3" fill={accent} opacity="0.1" />
          {/* Expanded center content */}
          <rect x="582" y="82" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="582" y="100" width="290" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="582" y="114" width="270" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="582" y="128" width="280" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="582" y="142" width="260" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="582" y="156" width="270" height="4" rx="2" fill={accent} opacity="0.1" />
          <rect x="582" y="170" width="250" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* Collapsed right column indicator */}
          <rect x="890" y="70" width="6" height="270" rx="3" fill={accent} opacity="0.1" />
          {/* Bottom bar — minimal, but prompt still accessible */}
          <rect x="560" y="316" width="340" height="4" rx="2" fill={accent} opacity="0.06" />
          {/* Prompt bar — always present */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 24 — Zoom and Pan: no zoom in web apps vs canvas zoom for spatial content */
    case 24:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional web app — no zoom/pan support === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Header bar */}
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          {/* Static content — fixed scale */}
          <rect x="80" y="100" width="280" height="140" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Diagram/chart placeholder */}
          <rect x="100" y="120" width="60" height="40" rx="4" fill={border} opacity="0.08" stroke={border} strokeWidth="0.5" />
          <rect x="180" y="130" width="60" height="40" rx="4" fill={border} opacity="0.08" stroke={border} strokeWidth="0.5" />
          <rect x="260" y="110" width="60" height="40" rx="4" fill={border} opacity="0.08" stroke={border} strokeWidth="0.5" />
          {/* Connection lines */}
          <line x1="160" y1="140" x2="180" y2="150" stroke={border} strokeWidth="0.8" />
          <line x1="240" y1="150" x2="260" y2="130" stroke={border} strokeWidth="0.8" />
          {/* Content too small to read */}
          <rect x="108" y="130" width="30" height="3" rx="1" fill={border} opacity="0.15" />
          <rect x="188" y="140" width="30" height="3" rx="1" fill={border} opacity="0.15" />

          {/* === RIGHT: AI canvas with zoom/pan on spatial content === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Zoomed-in diagram — larger elements */}
          <rect x="580" y="82" width="280" height="180" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="600" y="100" width="100" height="60" rx="6" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="616" y="114" width="60" height="6" rx="2" fill={accent} opacity="0.3" />
          <rect x="616" y="128" width="50" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="616" y="140" width="70" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Connection to second node */}
          <line x1="700" y1="130" x2="740" y2="130" stroke={accent} strokeWidth="1" />
          <polyline points="736,126 742,130 736,134" stroke={accent} strokeWidth="1" fill="none" />
          <rect x="740" y="100" width="100" height="60" rx="6" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="756" y="114" width="60" height="6" rx="2" fill={accent} opacity="0.3" />
          <rect x="756" y="128" width="50" height="4" rx="2" fill={accent} opacity="0.15" />
          {/* Zoom controls */}
          <rect x="840" y="240" width="30" height="14" rx="4" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="840" y="258" width="30" height="14" rx="4" fill="white" stroke={accent} strokeWidth="1" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY E — Collaboration (25-29) ===== */

    /* 25 — Share Link to Response: page URL vs deep link to response section */
    case 25:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="72" width="200" height="10" rx="5" fill="white" stroke={border} strokeWidth="0.8" />
          <rect x="88" y="75" width="120" height="4" rx="2" fill={border} opacity="0.3" />
          <rect x="300" y="72" width="60" height="10" rx="5" fill={border} opacity="0.15" />
          <rect x="80" y="100" width="140" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="114" width="280" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="124" width="260" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="100" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="92" width="100" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="106" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="116" width="240" height="4" rx="2" fill={accent} opacity="0.15" />
          <line x1="596" y1="140" x2="864" y2="140" stroke={accent} strokeWidth="0.5" opacity="0.3" />
          <rect x="596" y="148" width="50" height="16" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="660" y="148" width="40" height="16" rx="5" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="600" y="200" width="260" height="80" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="620" y="216" width="60" height="5" rx="2" fill={accent} opacity="0.6" />
          <rect x="620" y="232" width="200" height="14" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="630" y="237" width="120" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="700" y="256" width="50" height="16" rx="5" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="762" y="256" width="50" height="16" rx="5" fill={accent} />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 26 — Share Session: isolated work vs shared session with presence */
    case 26:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <circle cx="372" cy="77" r="7" fill={border} opacity="0.3" stroke={border} strokeWidth="1" />
          <rect x="80" y="100" width="120" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="114" width="280" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="124" width="260" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="94" width="280" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="104" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="560" y="312" width="340" height="34" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <circle cx="860" cy="329" r="7" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1" />
          <circle cx="844" cy="329" r="7" fill={accent} opacity="0.2" stroke={accent} strokeWidth="1" />
          <circle cx="854" cy="323" r="3" fill="#22c55e" />
          <rect x="580" y="140" width="120" height="20" rx="10" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="594" y="147" width="60" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="580" y="322" width="260" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="826" cy="333" r="8" fill={accent} />
          <path d="M826 338 L826 329 M823 332 L826 328 L829 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 27 — Assign to Teammate: form field vs card action picker */
    case 27:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="60" y="90" width="340" height="16" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="94" width="24" height="6" rx="2" fill={border} opacity="0.5" />
          <rect x="80" y="120" width="80" height="6" rx="2" fill={border} opacity="0.4" />
          <rect x="80" y="140" width="60" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="152" width="200" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="180" width="60" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="192" width="200" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="220" width="60" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="232" width="200" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="80" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <circle cx="604" cy="100" r="12" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="624" y="92" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="624" y="106" width="120" height="4" rx="2" fill={accent} opacity="0.15" />
          <line x1="596" y1="126" x2="864" y2="126" stroke={accent} strokeWidth="0.5" opacity="0.3" />
          <rect x="596" y="134" width="60" height="16" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="670" y="134" width="40" height="16" rx="5" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="580" y="170" width="200" height="80" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="596" y="182" width="160" height="14" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="204" width="140" height="10" rx="3" fill={accent} opacity="0.1" />
          <circle cx="608" cy="209" r="4" fill={accent} opacity="0.3" />
          <rect x="618" y="207" width="60" height="4" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="222" width="140" height="10" rx="3" fill="white" />
          <circle cx="608" cy="227" r="4" fill={accent} opacity="0.15" />
          <rect x="618" y="225" width="50" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 28 — Comment Thread: record comments vs canvas-attached comments */
    case 28:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="100" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="114" width="260" height="4" rx="2" fill={border} opacity="0.15" />
          <line x1="80" y1="140" x2="380" y2="140" stroke={border} strokeWidth="0.5" />
          <rect x="80" y="152" width="260" height="30" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="96" y="160" width="140" height="4" rx="1" fill={border} opacity="0.25" />
          <rect x="96" y="170" width="100" height="4" rx="1" fill={border} opacity="0.15" />
          <rect x="80" y="192" width="260" height="30" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="96" y="200" width="120" height="4" rx="1" fill={border} opacity="0.25" />
          <rect x="96" y="210" width="160" height="4" rx="1" fill={border} opacity="0.15" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="560" y="66" width="100" height="280" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="568" y="80" width="84" height="50" rx="4" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="576" y="88" width="40" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="576" y="98" width="60" height="3" rx="1" fill={accent} opacity="0.15" />
          <rect x="568" y="140" width="84" height="70" rx="4" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="576" y="148" width="60" height="3" rx="1" fill={accent} opacity="0.25" />
          <rect x="576" y="156" width="50" height="3" rx="1" fill={accent} opacity="0.15" />
          <line x1="576" y1="166" x2="644" y2="166" stroke={accent} strokeWidth="0.3" />
          <rect x="576" y="172" width="55" height="3" rx="1" fill={accent} opacity="0.25" />
          <rect x="576" y="180" width="60" height="3" rx="1" fill={accent} opacity="0.15" />
          <rect x="576" y="192" width="68" height="10" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="680" y="80" width="200" height="6" rx="2" fill={accent} opacity="0.3" />
          <rect x="680" y="94" width="180" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 29 — Version History: activity tab vs session-linked provenance */
    case 29:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="96" width="50" height="14" rx="3" fill={border} opacity="0.15" />
          <rect x="140" y="96" width="50" height="14" rx="3" fill={border} opacity="0.3" />
          <rect x="200" y="96" width="50" height="14" rx="3" fill={border} opacity="0.15" />
          <line x1="100" y1="124" x2="100" y2="280" stroke={border} strokeWidth="1.5" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <circle cx="100" cy={136 + i * 40} r="5" fill={i === 0 ? border : surfAlt} stroke={border} strokeWidth="1.5" />
              <rect x="116" y={130 + i * 40} width="140" height="4" rx="1" fill={border} opacity="0.25" />
              <rect x="116" y={140 + i * 40} width="100" height="3" rx="1" fill={border} opacity="0.15" />
            </g>
          ))}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <line x1="600" y1="86" x2="600" y2="280" stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <circle cx="600" cy={100 + i * 60} r="5" fill={i === 0 ? accent : surfAlt} stroke={accent} strokeWidth="1.5" />
              <rect x="616" y={92 + i * 60} width="120" height="5" rx="2" fill={accent} opacity={0.4 - i * 0.1} />
              <rect x="616" y={104 + i * 60} width="180" height="3" rx="1" fill={accent} opacity="0.15" />
              <rect x="616" y={114 + i * 60} width="80" height="12" rx="6" fill={accent} opacity="0.08" stroke={accent} strokeWidth="0.5" />
              <rect x="626" y={118 + i * 60} width="50" height="4" rx="2" fill={accent} opacity="0.2" />
            </g>
          ))}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY F — Forms & Input (30-35) ===== */

    /* 30 — Autofill / Suggestions: static vs context-aware AI autofill */
    case 30:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="112" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="140" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="152" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="170" width="280" height="50" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="96" y="180" width="100" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="96" y="192" width="80" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="180" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="92" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="108" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="120" width="260" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="608" y="125" width="100" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="146" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="158" width="260" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="608" y="163" width="140" height="5" rx="2" fill={accent} opacity="0.15" />
          <circle cx="870" cy="128" r="6" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <rect x="780" y="230" width="70" height="16" rx="5" fill={accent} />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 31 — File Upload: navigate-to-record vs card-level drag-and-drop */
    case 31:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="120" width="80" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="140" width="260" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" strokeDasharray="6 3" />
          <rect x="170" y="158" width="60" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="180" y="168" width="40" height="16" rx="5" fill={border} opacity="0.15" stroke={border} strokeWidth="1" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="100" rx="6" fill="white" stroke={accent} strokeWidth="2" strokeDasharray="6 3" />
          <circle cx="604" cy="104" r="12" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <rect x="624" y="96" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="624" y="110" width="120" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="624" y="134" width="100" height="20" rx="4" fill={accent} opacity="0.08" stroke={accent} strokeWidth="0.8" />
          <rect x="580" y="200" width="300" height="6" rx="3" fill={surfAlt} />
          <rect x="580" y="200" width="180" height="6" rx="3" fill={accent} opacity="0.4" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 32 — Date Picker: calendar widget vs conversational date parsing */
    case 32:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="112" width="200" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="132" width="200" height="160" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="100" y="142" width="80" height="6" rx="2" fill={border} opacity="0.3" />
          {[0, 1, 2, 3].map(row =>
            [0, 1, 2, 3, 4, 5, 6].map(col => (
              <rect key={`${row}-${col}`} x={92 + col * 24} y={160 + row * 24} width="18" height="16" rx="3"
                fill={row === 1 && col === 4 ? border : 'none'} opacity={row === 1 && col === 4 ? 0.2 : 1}
                stroke={border} strokeWidth="0.3" />
            ))
          )}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="80" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="92" width="100" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="106" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="130" width="80" height="16" rx="8" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="610" y="135" width="50" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="580" y="180" width="160" height="100" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="190" width="60" height="5" rx="2" fill={accent} opacity="0.3" />
          {[0, 1, 2].map(row =>
            [0, 1, 2, 3, 4].map(col => (
              <rect key={`r${row}-${col}`} x={590 + col * 24} y={204 + row * 20} width="18" height="14" rx="3"
                fill={row === 1 && col === 2 ? accent : 'none'} opacity={row === 1 && col === 2 ? 0.2 : 1}
                stroke={accent} strokeWidth="0.3" />
            ))
          )}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 33 — Rich Text Editor: empty editor vs AI-generated draft */
    case 33:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="76" y="74" width="16" height="8" rx="2" fill={border} opacity="0.3" />
          <rect x="98" y="74" width="16" height="8" rx="2" fill={border} opacity="0.3" />
          <rect x="120" y="74" width="16" height="8" rx="2" fill={border} opacity="0.3" />
          <line x1="80" y1="100" x2="80" y2="120" stroke={border} strokeWidth="1" opacity="0.4" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="220" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="580" y="80" width="300" height="24" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="88" width="16" height="8" rx="2" fill={accent} opacity="0.3" />
          <rect x="618" y="88" width="16" height="8" rx="2" fill={accent} opacity="0.3" />
          <rect x="640" y="88" width="16" height="8" rx="2" fill={accent} opacity="0.3" />
          <rect x="596" y="116" width="120" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="132" width="260" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="596" y="142" width="240" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="596" y="152" width="250" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="596" y="168" width="100" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="182" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="192" width="220" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 34 — Inline Validation: visual-only errors vs accessible field-level feedback */
    case 34:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="112" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="140" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="152" width="280" height="16" rx="4" fill={surfAlt} stroke="#ef4444" strokeWidth="1.5" />
          <rect x="80" y="192" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="260" width="200" height="16" rx="4" fill="#ef4444" opacity="0.1" stroke="#ef4444" strokeWidth="0.8" />
          <rect x="96" y="265" width="120" height="4" rx="1" fill="#ef4444" opacity="0.3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="200" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="92" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="110" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="122" width="260" height="16" rx="4" fill={surfAlt} stroke="#22c55e" strokeWidth="1" />
          <polyline points="862,126 866,132 874,122" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="596" y="148" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="160" width="260" height="16" rx="4" fill={surfAlt} stroke="#ef4444" strokeWidth="1.5" />
          <line x1="862" y1="164" x2="872" y2="174" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="872" y1="164" x2="862" y2="174" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="596" y="180" width="160" height="4" rx="1" fill="#ef4444" opacity="0.4" />
          <rect x="596" y="196" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="208" width="260" height="16" rx="4" fill={surfAlt} stroke="#22c55e" strokeWidth="1" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 35 — Field-Level Help: hover tooltip vs persistent description */
    case 35:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <circle cx="150" cy="102" r="6" fill={border} opacity="0.15" stroke={border} strokeWidth="0.8" />
          <rect x="80" y="112" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="130" y="80" width="140" height="24" rx="4" fill={primary} opacity="0.9" />
          <rect x="142" y="88" width="100" height="3" rx="1" fill="white" opacity="0.6" />
          <rect x="142" y="95" width="80" height="3" rx="1" fill="white" opacity="0.4" />
          <rect x="80" y="144" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="156" width="280" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="220" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="92" width="80" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="112" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="124" width="260" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="146" width="220" height="3" rx="1" fill={accent} opacity="0.15" />
          <rect x="596" y="154" width="180" height="3" rx="1" fill={accent} opacity="0.12" />
          <rect x="596" y="172" width="60" height="5" rx="2" fill={accent} opacity="0.25" />
          <rect x="596" y="184" width="260" height="16" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="206" width="200" height="3" rx="1" fill={accent} opacity="0.15" />
          <rect x="596" y="214" width="160" height="3" rx="1" fill={accent} opacity="0.12" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY G — Feedback & Status (36-41) ===== */

    /* 36 — Loading Skeleton: static skeleton vs streaming two-phase */
    case 36:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <circle cx="100" cy="112" r="16" fill={border} opacity="0.1" />
          <rect x="126" y="102" width="100" height="8" rx="4" fill={border} opacity="0.12" />
          <rect x="126" y="118" width="60" height="6" rx="3" fill={border} opacity="0.08" />
          <rect x="80" y="144" width="280" height="6" rx="3" fill={border} opacity="0.1" />
          <rect x="80" y="158" width="240" height="6" rx="3" fill={border} opacity="0.08" />
          <rect x="180" y="66" width="40" height="280" rx="0" fill="white" opacity="0.12" transform="skewX(-15)" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="30" rx="6" fill={accent} opacity="0.06" stroke={accent} strokeWidth="0.5" />
          <rect x="596" y="90" width="120" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="580" y="120" width="300" height="140" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="132" width="100" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="596" y="146" width="260" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="596" y="156" width="240" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="596" y="166" width="250" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="190" width="2" height="12" rx="1" fill={accent} opacity="0.6" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 37 — Progress Indicator: modal blocking vs non-blocking notification */
    case 37:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="80" y="80" width="120" height="6" rx="2" fill={border} opacity="0.15" />
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.06" />
          <rect x="140" y="150" width="180" height="80" rx="8" fill="white" stroke={border} strokeWidth="2" />
          <rect x="164" y="168" width="80" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="164" y="186" width="132" height="8" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="164" y="186" width="86" height="8" rx="4" fill={border} opacity="0.3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="94" width="280" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="104" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="560" y="312" width="340" height="34" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="318" width="200" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="580" y="328" width="200" height="6" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="328" width="130" height="6" rx="3" fill={accent} opacity="0.4" />
          <rect x="580" y="290" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="298" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="301" r="8" fill={accent} />
          <path d="M866 306 L866 297 M863 300 L866 296 L869 300" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 38 — Error State: page-level error vs localized error card */
    case 38:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <circle cx="230" cy="170" r="20" stroke="#ef4444" strokeWidth="2" fill="#ef4444" opacity="0.08" />
          <line x1="222" y1="162" x2="238" y2="178" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="238" y1="162" x2="222" y2="178" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="170" y="200" width="120" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="60" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="92" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="104" width="200" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="160" width="300" height="80" rx="6" fill="white" stroke="#ef4444" strokeWidth="1.5" />
          <circle cx="604" cy="180" r="8" fill="#ef4444" opacity="0.1" stroke="#ef4444" strokeWidth="1.5" />
          <line x1="600" y1="176" x2="608" y2="184" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="608" y1="176" x2="600" y2="184" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="620" y="174" width="160" height="4" rx="2" fill="#ef4444" opacity="0.3" />
          <rect x="620" y="186" width="200" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="208" width="60" height="16" rx="5" fill="#ef4444" opacity="0.1" stroke="#ef4444" strokeWidth="1" />
          <rect x="670" y="208" width="80" height="16" rx="5" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 39 — Success Confirmation: floating toast vs notification zone */
    case 39:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="120" height="6" rx="2" fill={border} opacity="0.2" />
          <rect x="260" y="96" width="120" height="30" rx="6" fill="white" stroke="#22c55e" strokeWidth="1.5" />
          <circle cx="276" cy="111" r="5" fill="#22c55e" opacity="0.2" stroke="#22c55e" strokeWidth="1" />
          <rect x="288" y="104" width="60" height="4" rx="1" fill="#22c55e" opacity="0.3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="94" width="280" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="560" y="312" width="340" height="34" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="318" width="280" height="22" rx="6" fill="#22c55e" opacity="0.08" stroke="#22c55e" strokeWidth="0.8" />
          <circle cx="596" cy="329" r="5" fill="#22c55e" opacity="0.2" stroke="#22c55e" strokeWidth="1" />
          <polyline points="593,329 595,332 600,326" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="608" y="325" width="100" height="4" rx="2" fill="#22c55e" opacity="0.3" />
          <rect x="800" y="322" width="44" height="16" rx="5" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <rect x="580" y="290" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="298" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="301" r="8" fill={accent} />
          <path d="M866 306 L866 297 M863 300 L866 296 L869 300" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 40 — AI Thinking / Reasoning: spinner vs structured step indicator */
    case 40:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <circle cx="230" cy="180" r="20" stroke={border} strokeWidth="2" fill="none" opacity="0.2" />
          <path d="M230 160 A20 20 0 0 1 250 180" stroke={border} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {[0, 1, 2].map(i => (
            <circle key={i} cx={210 + i * 20} cy="220" r="3" fill={border} opacity={0.15 + i * 0.1} />
          ))}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="160" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          <circle cx="600" cy="104" r="6" fill={accent} opacity="0.4" stroke={accent} strokeWidth="1.5" />
          <polyline points="596,104 599,108 605,100" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="616" y="100" width="140" height="5" rx="2" fill={accent} opacity="0.3" />
          <circle cx="600" cy="136" r="6" fill={accent} opacity="0.4" stroke={accent} strokeWidth="1.5" />
          <polyline points="596,136 599,140 605,132" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="616" y="132" width="160" height="5" rx="2" fill={accent} opacity="0.3" />
          <circle cx="600" cy="168" r="6" fill="none" stroke={accent} strokeWidth="1.5" />
          <rect x="616" y="164" width="120" height="5" rx="2" fill={accent} opacity="0.15" />
          {[0, 1, 2].map(i => (
            <circle key={i} cx={620 + i * 12} cy="186" r="2.5" fill={accent} opacity={0.2 + i * 0.15} />
          ))}
          <circle cx="600" cy="204" r="6" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.3" />
          <rect x="616" y="200" width="100" height="5" rx="2" fill={accent} opacity="0.08" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 41 — Rate Limit / Quota Warning: sudden banner vs progressive notification */
    case 41:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="60" y="88" width="340" height="30" rx="0" fill="#eab308" opacity="0.12" stroke="#eab308" strokeWidth="1" />
          <rect x="80" y="98" width="140" height="4" rx="2" fill="#eab308" opacity="0.4" />
          <rect x="80" y="108" width="100" height="3" rx="1" fill="#eab308" opacity="0.25" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="94" width="280" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="560" y="312" width="340" height="34" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="318" width="120" height="4" rx="2" fill="#eab308" opacity="0.4" />
          <rect x="580" y="328" width="200" height="6" rx="3" fill={surfAlt} stroke="#eab308" strokeWidth="0.5" />
          <rect x="580" y="328" width="160" height="6" rx="3" fill="#eab308" opacity="0.35" />
          <rect x="580" y="290" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="298" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="301" r="8" fill={accent} />
          <path d="M866 306 L866 297 M863 300 L866 296 L869 300" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY H — Accessibility & Orientation (42-46) ===== */

    /* 42 — Spatial Orientation: no equivalent vs keyboard-triggered state summary */
    case 42:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="120" height="6" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="114" width="280" height="4" rx="2" fill={border} opacity="0.08" />
          <rect x="80" y="124" width="260" height="4" rx="2" fill={border} opacity="0.08" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="60" height="100" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="646" y="80" width="120" height="100" rx="0" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="772" y="80" width="60" height="100" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="186" width="252" height="20" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="600" y="220" width="260" height="70" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <polygon points="660,218 670,220 680,218" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="616" y="234" width="160" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="616" y="246" width="200" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="616" y="258" width="140" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 43 — Landmark Navigation: hidden landmarks vs first-class navigation dialog */
    case 43:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="60" y="90" width="80" height="256" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="72" y="104" width="50" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="72" y="118" width="40" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="160" y="100" width="200" height="6" rx="2" fill={border} opacity="0.2" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="560" y="66" width="80" height="280" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.3" />
          <rect x="840" y="66" width="60" height="280" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.3" />
          <rect x="620" y="130" width="220" height="140" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="640" y="146" width="80" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="640" y="162" width="180" height="16" rx="4" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.5" />
          <rect x="652" y="167" width="60" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="640" y="186" width="180" height="16" rx="4" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="652" y="191" width="50" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="640" y="210" width="180" height="16" rx="4" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="652" y="215" width="70" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="640" y="234" width="180" height="16" rx="4" fill="white" stroke={accent} strokeWidth="0.5" />
          <rect x="652" y="239" width="55" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 44 — Reading Mode: cluttered 3-column vs focused single column */
    case 44:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="70" height="280" rx="0" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="68" y="80" width="50" height="4" rx="1" fill={border} opacity="0.3" />
          <rect x="68" y="92" width="40" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="148" y="80" width="120" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="330" y="66" width="70" height="280" rx="0" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="338" y="80" width="50" height="4" rx="1" fill={border} opacity="0.2" />
          <rect x="60" y="316" width="340" height="30" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="620" y="90" width="220" height="6" rx="2" fill={accent} opacity="0.5" />
          <rect x="600" y="114" width="260" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="600" y="128" width="240" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="600" y="142" width="250" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="600" y="162" width="220" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="600" y="176" width="260" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="600" y="190" width="230" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 45 — Focus Indicator: suppressed vs visible branded focus ring */
    case 45:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="120" width="120" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="96" y="128" width="60" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="160" width="120" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="96" y="168" width="60" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="200" width="120" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="96" y="208" width="60" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="120" width="120" height="24" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="128" width="60" height="6" rx="2" fill={accent} opacity="0.2" />
          <rect x="580" y="160" width="120" height="24" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="574" y="154" width="132" height="36" rx="10" stroke={accent} strokeWidth="2.5" fill="none" opacity="0.4" />
          <rect x="596" y="168" width="60" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="200" width="120" height="24" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="596" y="208" width="60" height="6" rx="2" fill={accent} opacity="0.2" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 46 — Reduced Motion: global override vs per-component contract */
    case 46:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <path d="M180 140 C196 120, 196 180, 180 160" stroke={border} strokeWidth="1.5" fill="none" />
          <path d="M194 134 C216 112, 216 188, 194 166" stroke={border} strokeWidth="1.5" fill="none" />
          <path d="M208 128 C236 102, 236 198, 208 172" stroke={border} strokeWidth="1.5" fill="none" />
          <line x1="170" y1="175" x2="240" y2="120" stroke={border} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="120" y="200" width="200" height="16" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="132" y="205" width="130" height="5" rx="2" fill={border} opacity="0.2" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="300" height="50" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="90" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="102" width="140" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="820" y="86" width="40" height="12" rx="6" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="140" width="300" height="50" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="150" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="162" width="120" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="820" y="146" width="40" height="12" rx="6" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="200" width="300" height="50" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="210" width="80" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="222" width="160" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="820" y="206" width="40" height="12" rx="6" fill={accent} opacity="0.1" stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY I — Settings & Preferences (47-50) ===== */

    /* 47 — User Preferences: settings page vs right column panel */
    case 47:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="80" height="6" rx="2" fill={border} opacity="0.4" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="80" y={124 + i * 34} width="120" height="5" rx="2" fill={border} opacity="0.25" />
              <rect x="320" y={120 + i * 34} width="30" height="14" rx="7" fill={i === 1 ? border : surfAlt} opacity={i === 1 ? 0.3 : 1} stroke={border} strokeWidth="0.8" />
              <circle cx={i === 1 ? 340 : 328} cy={127 + i * 34} r="5" fill={border} opacity="0.3" />
            </g>
          ))}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="180" height="6" rx="2" fill={accent} opacity="0.3" />
          <rect x="580" y="94" width="160" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="780" y="66" width="120" height="280" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="790" y="80" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => {
            const y = 100 + i * 30;
            const on = i !== 1;
            return (
              <g key={i}>
                <rect x="790" y={y} width="60" height="4" rx="1" fill={accent} opacity="0.2" />
                <rect x="860" y={y - 3} width="24" height="12" rx="6" fill={on ? accent : surfAlt} opacity={on ? 0.4 : 1} stroke={accent} strokeWidth="0.8" />
                <circle cx={on ? 878 : 866} cy={y + 3} r="4.5" fill={on ? accent : muted} opacity={on ? 0.7 : 0.3} />
              </g>
            );
          })}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 48 — Theme Toggle: page reload vs instant cross-fade */
    case 48:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="80" height="6" rx="2" fill={border} opacity="0.4" />
          <rect x="80" y="120" width="120" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="80" y="162" width="80" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="320" y="158" width="30" height="14" rx="7" fill={border} opacity="0.3" stroke={border} strokeWidth="0.8" />
          <circle cx="340" cy="165" r="5" fill={border} opacity="0.4" />
          <rect x="60" y="200" width="340" height="40" rx="0" fill="white" opacity="0.5" />
          <rect x="60" y="200" width="340" height="40" rx="0" fill="none" stroke={border} strokeWidth="0.5" strokeDasharray="4,3" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="580" y="94" width="280" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="580" y="130" width="150" height="120" rx="6" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="590" y="140" width="80" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="590" y="152" width="120" height="3" rx="1" fill={accent} opacity="0.15" />
          <rect x="730" y="130" width="150" height="120" rx="6" fill={primary} opacity="0.1" stroke={accent} strokeWidth="0.8" />
          <rect x="740" y="140" width="80" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="740" y="152" width="120" height="3" rx="1" fill={accent} opacity="0.25" />
          <rect x="700" y="270" width="40" height="18" rx="9" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1" />
          <circle cx="730" cy="279" r="7" fill={accent} opacity="0.7" />
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 49 — Notification Preferences: isolated settings vs contextual from notification */
    case 49:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="100" height="6" rx="2" fill={border} opacity="0.4" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="80" y={124 + i * 28} width="80" height="4" rx="2" fill={border} opacity="0.2" />
              <rect x="200" y={124 + i * 28} width="40" height="4" rx="2" fill={border} opacity="0.15" />
              <rect x="320" y={120 + i * 28} width="24" height="12" rx="6" fill={i < 2 ? border : surfAlt} opacity={i < 2 ? 0.25 : 1} stroke={border} strokeWidth="0.8" />
            </g>
          ))}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="6" rx="2" fill={accent} opacity="0.3" />
          <rect x="560" y="312" width="340" height="34" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          <rect x="580" y="320" width="200" height="18" rx="6" fill={accent} opacity="0.06" stroke={accent} strokeWidth="0.5" />
          <rect x="594" y="326" width="80" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="780" y="66" width="120" height="246" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="790" y="80" width="80" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => {
            const y = 100 + i * 28;
            const on = i !== 2;
            return (
              <g key={i}>
                <rect x="790" y={y} width="50" height="4" rx="1" fill={accent} opacity="0.2" />
                <rect x="860" y={y - 3} width="24" height="12" rx="6" fill={on ? accent : surfAlt} opacity={on ? 0.3 : 1} stroke={accent} strokeWidth="0.5" />
                <circle cx={on ? 878 : 866} cy={y + 3} r="4" fill={on ? accent : muted} opacity={on ? 0.6 : 0.3} />
              </g>
            );
          })}
          <path d="M780 330 L790 260" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
          <rect x="580" y="290" width="190" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="298" width="80" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="756" cy="301" r="8" fill={accent} />
          <path d="M756 306 L756 297 M753 300 L756 296 L759 300" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 50 — AI Behavior Settings: no equivalent vs preferences with live preview */
    case 50:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="72" y="74" width="30" height="6" rx="2" fill={border} />
          <rect x="80" y="100" width="120" height="6" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="114" width="280" height="4" rx="2" fill={border} opacity="0.08" />
          <rect x="80" y="124" width="260" height="4" rx="2" fill={border} opacity="0.08" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="180" height="80" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="596" y="92" width="60" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="596" y="104" width="140" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="596" y="114" width="120" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="780" y="66" width="120" height="280" rx="0" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="790" y="80" width="70" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => {
            const y = 104 + i * 40;
            const pos = [0.7, 0.4, 0.9][i];
            return (
              <g key={i}>
                <rect x="790" y={y} width="50" height="4" rx="1" fill={accent} opacity="0.2" />
                <rect x="790" y={y + 12} width="90" height="4" rx="2" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
                <rect x="790" y={y + 12} width={90 * pos} height="4" rx="2" fill={accent} opacity="0.3" />
                <circle cx={790 + 90 * pos} cy={y + 14} r="5" fill={accent} opacity="0.6" stroke={accent} strokeWidth="0.8" />
              </g>
            );
          })}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY J — AI-Native (51-55) ===== */

    /* 51 — Prompt Suggestion / Autocomplete: empty search vs AI contextual suggestions */
    case 51:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — generic search, mostly blank === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Centered search bar */}
          <rect x="110" y="180" width="240" height="24" rx="12" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="130" y="189" width="60" height="6" rx="3" fill={border} opacity="0.25" />
          {/* Magnifier icon */}
          <circle cx="336" cy="192" r="5" stroke={border} strokeWidth="1.2" fill="none" />
          <line x1="340" y1="196" x2="344" y2="200" stroke={border} strokeWidth="1.2" strokeLinecap="round" />
          {/* Static dropdown — string matches */}
          <rect x="110" y="206" width="240" height="60" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          {[0, 1, 2].map(i => (
            <rect key={i} x="126" y={218 + i * 16} width={100 + i * 20} height="5" rx="2" fill={border} opacity={0.2} />
          ))}

          {/* === RIGHT: AI autocomplete with contextual suggestions === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="120" height="5" rx="2" fill={accent} opacity="0.1" />
          <rect x="580" y="92" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          {/* AI suggestion dropdown above prompt */}
          <rect x="580" y="250" width="300" height="64" rx="6" fill="white" stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <circle cx="598" cy={268 + i * 18} r="3" fill={accent} opacity={0.7 - i * 0.2} />
              <rect x="610" y={265 + i * 18} width={160 - i * 30} height="5" rx="2" fill={accent} opacity={0.35 - i * 0.08} />
            </g>
          ))}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 52 — Follow-Up Chips: dead-end response vs follow-up chip suggestions */
    case 52:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — response with nothing after === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Response card */}
          <rect x="90" y="120" width="280" height="80" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="136" width="140" height="6" rx="2" fill={primary} opacity="0.5" />
          <rect x="110" y="150" width="220" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="110" y="162" width="180" height="5" rx="2" fill={border} opacity="0.2" />
          <rect x="110" y="174" width="200" height="5" rx="2" fill={border} opacity="0.15" />

          {/* === RIGHT: Response with follow-up chips below === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Response card */}
          <rect x="590" y="100" width="280" height="70" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="610" y="114" width="140" height="6" rx="2" fill={accent} opacity="0.6" />
          <rect x="610" y="128" width="220" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="610" y="140" width="180" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="610" y="152" width="200" height="5" rx="2" fill={accent} opacity="0.12" />
          {/* Follow-up chips */}
          <rect x="590" y="182" width="100" height="20" rx="10" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="600" y="189" width="60" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="700" y="182" width="120" height="20" rx="10" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="710" y="189" width="80" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="590" y="210" width="110" height="20" rx="10" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="600" y="217" width="70" height="5" rx="2" fill={accent} opacity="0.3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 53 — Confidence Indicator: no equivalent vs epistemic state badges */
    case 53:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — plain results with no confidence === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="90" y={100 + i * 70} width="280" height="50" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
              <rect x="110" y={114 + i * 70} width="100" height="5" rx="2" fill={border} opacity="0.3" />
              <rect x="110" y={126 + i * 70} width="200" height="4" rx="2" fill={border} opacity="0.2" />
              <rect x="110" y={136 + i * 70} width="160" height="4" rx="2" fill={border} opacity="0.15" />
            </g>
          ))}

          {/* === RIGHT: Response cards with confidence indicators === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {[0, 1, 2].map(i => {
            const colors = ['#16a34a', '#ea580c', '#dc2626'];
            const cy = 100 + i * 70;
            return (
              <g key={i}>
                <rect x="590" y={cy} width="280" height="50" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
                <rect x="610" y={cy + 12} width="100" height="5" rx="2" fill={accent} opacity="0.4" />
                <rect x="610" y={cy + 24} width="180" height="4" rx="2" fill={accent} opacity="0.15" />
                <rect x="610" y={cy + 34} width="140" height="4" rx="2" fill={accent} opacity="0.12" />
                {/* Confidence badge */}
                <rect x="830" y={cy + 8} width="28" height="14" rx="7" fill={colors[i]} opacity="0.15" stroke={colors[i]} strokeWidth="1" />
                <circle cx="844" cy={cy + 15} r="3" fill={colors[i]} opacity="0.7" />
              </g>
            );
          })}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 54 — Source Attribution: no data provenance vs inline citations */
    case 54:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — plain data display === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="100" width="280" height="100" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="116" width="120" height="6" rx="2" fill={primary} opacity="0.5" />
          <rect x="110" y="132" width="220" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="110" y="144" width="200" height="5" rx="2" fill={border} opacity="0.2" />
          <rect x="110" y="156" width="240" height="5" rx="2" fill={border} opacity="0.18" />
          <rect x="110" y="168" width="160" height="5" rx="2" fill={border} opacity="0.15" />
          <rect x="110" y="180" width="190" height="5" rx="2" fill={border} opacity="0.12" />

          {/* === RIGHT: Response with inline citation superscripts === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="100" width="280" height="100" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="610" y="116" width="120" height="6" rx="2" fill={accent} opacity="0.6" />
          <rect x="610" y="132" width="180" height="5" rx="2" fill={accent} opacity="0.2" />
          <text x="796" y="136" fontSize="7" fill={accent} fontWeight="700">1</text>
          <rect x="610" y="144" width="220" height="5" rx="2" fill={accent} opacity="0.18" />
          <text x="836" y="148" fontSize="7" fill={accent} fontWeight="700">2</text>
          <rect x="610" y="156" width="160" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="610" y="168" width="200" height="5" rx="2" fill={accent} opacity="0.12" />
          <text x="816" y="172" fontSize="7" fill={accent} fontWeight="700">3</text>
          {/* Collapsible sources panel */}
          <rect x="590" y="212" width="280" height="56" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="610" y="222" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <text x="618" y={241 + i * 14} fontSize="7" fill={accent} fontWeight="700">{i + 1}</text>
              <rect x="630" y={237 + i * 14} width={140 - i * 20} height="4" rx="2" fill={muted} opacity="0.3" />
            </g>
          ))}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 55 — Prompt Refinement / Clarifying Question: ambiguous guess vs clarifying card */
    case 55:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — search guesses wrong === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="90" width="280" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="99" width="100" height="6" rx="3" fill={border} opacity="0.25" />
          <rect x="90" y="130" width="280" height="40" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="142" width="120" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="110" y="154" width="200" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="90" y="180" width="280" height="40" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="192" width="140" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="110" y="204" width="180" height="4" rx="2" fill={border} opacity="0.15" />

          {/* === RIGHT: Clarifying question card with option chips === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="120" width="280" height="120" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="614" y="138" width="200" height="6" rx="2" fill={accent} opacity="0.6" />
          <rect x="614" y="152" width="240" height="4" rx="2" fill={muted} opacity="0.3" />
          <rect x="614" y="170" width="100" height="20" rx="10" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="626" y="177" width="60" height="5" rx="2" fill={accent} opacity="0.35" />
          <rect x="724" y="170" width="120" height="20" rx="10" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="736" y="177" width="80" height="5" rx="2" fill={accent} opacity="0.35" />
          <rect x="614" y="200" width="230" height="20" rx="10" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="630" y="207" width="80" height="5" rx="2" fill={muted} opacity="0.2" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY K — Trust & Safety (56-60) ===== */

    /* 56 — Sensitive Action Confirmation: generic dialog vs detailed confirmation card */
    case 56:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Generic "Are you sure?" confirm dialog === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.08" />
          <rect x="130" y="150" width="200" height="100" rx="8" fill="white" stroke={border} strokeWidth="2" />
          <rect x="160" y="170" width="120" height="6" rx="2" fill={primary} opacity="0.5" />
          <line x1="160" y1="186" x2="300" y2="186" stroke={border} strokeWidth="0.8" />
          <rect x="160" y="196" width="140" height="5" rx="2" fill={border} opacity="0.2" />
          <rect x="168" y="218" width="56" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="236" y="218" width="56" height="16" rx="5" fill={border} />

          {/* === RIGHT: Detailed confirmation card with scope and context === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="100" width="280" height="170" rx="8" fill="white" stroke="#ea580c" strokeWidth="2" />
          <polygon points="606,118 614,104 622,118" fill="#ea580c" opacity="0.8" />
          <rect x="630" y="106" width="140" height="6" rx="2" fill="#ea580c" opacity="0.6" />
          <line x1="610" y1="128" x2="850" y2="128" stroke="#ea580c" strokeWidth="0.6" opacity="0.3" />
          <rect x="610" y="138" width="220" height="5" rx="2" fill={muted} opacity="0.3" />
          <rect x="610" y="150" width="180" height="5" rx="2" fill={muted} opacity="0.25" />
          <rect x="610" y="168" width="60" height="14" rx="3" fill="#ea580c" opacity="0.1" stroke="#ea580c" strokeWidth="0.8" />
          <rect x="618" y="172" width="36" height="5" rx="2" fill="#ea580c" opacity="0.4" />
          <rect x="680" y="168" width="80" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="688" y="172" width="50" height="5" rx="2" fill={muted} opacity="0.25" />
          <rect x="610" y="198" width="80" height="16" rx="5" fill="#ea580c" opacity="0.9" />
          <rect x="700" y="198" width="80" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="790" y="198" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 57 — AI Action Audit Log: no user-facing log vs accessible audit trail */
    case 57:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — no user-facing audit log === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="90" width="280" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="98" width="60" height="6" rx="2" fill={border} opacity="0.25" />
          <rect x="250" y="98" width="40" height="6" rx="2" fill={border} opacity="0.15" />
          <rect x="300" y="98" width="50" height="6" rx="2" fill={border} opacity="0.15" />
          {/* Lock icon center */}
          <rect x="196" y="180" width="28" height="22" rx="4" fill={border} opacity="0.1" stroke={border} strokeWidth="1.5" />
          <path d="M202 180 L202 172 C202 164, 218 164, 218 172 L218 180" stroke={border} strokeWidth="1.5" fill="none" />
          <circle cx="210" cy="190" r="2" fill={border} opacity="0.4" />

          {/* === RIGHT: User-accessible audit log === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="86" width="280" height="22" rx="4" fill={accent} opacity="0.08" />
          <rect x="600" y="94" width="40" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="660" y="94" width="60" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="740" y="94" width="50" height="5" rx="2" fill={accent} opacity="0.5" />
          <rect x="810" y="94" width="40" height="5" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i}>
              <line x1="590" y1={114 + i * 28} x2="870" y2={114 + i * 28} stroke={border} strokeWidth="0.5" opacity="0.3" />
              <rect x="600" y={120 + i * 28} width="30" height="4" rx="2" fill={muted} opacity="0.3" />
              <rect x="660" y={120 + i * 28} width={80 - i * 8} height="4" rx="2" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.4 : 0.2} />
              <rect x="740" y={120 + i * 28} width="50" height="4" rx="2" fill={muted} opacity="0.2" />
              <circle cx="830" cy={122 + i * 28} r="4" fill={i === 0 ? '#16a34a' : border} opacity={i === 0 ? 0.6 : 0.2} />
            </g>
          ))}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 58 — Data Permission Indicator: hidden scope vs visible permission panel */
    case 58:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — app just works or fails silently === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="60" y="66" width="340" height="22" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="80" y="74" width="40" height="6" rx="2" fill={border} opacity="0.3" />
          <rect x="130" y="180" width="200" height="40" rx="6" fill="#dc2626" opacity="0.06" stroke="#dc2626" strokeWidth="1" />
          <rect x="150" y="192" width="120" height="5" rx="2" fill="#dc2626" opacity="0.3" />
          <rect x="150" y="204" width="160" height="4" rx="2" fill="#dc2626" opacity="0.15" />

          {/* === RIGHT: Clear permission indicator in bottom bar === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="580" y="80" width="100" height="5" rx="2" fill={accent} opacity="0.1" />
          <rect x="580" y="92" width="200" height="4" rx="2" fill={accent} opacity="0.08" />
          <rect x="600" y="140" width="260" height="130" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="620" y="156" width="100" height="6" rx="2" fill={accent} opacity="0.5" />
          {[0, 1, 2].map(i => {
            const colors = ['#16a34a', '#16a34a', '#dc2626'];
            const widths = [120, 100, 80];
            return (
              <g key={i}>
                <rect x="620" y={176 + i * 26} width="16" height="16" rx="3" fill={colors[i]} opacity="0.12" stroke={colors[i]} strokeWidth="1" />
                {i < 2 && <polyline points={`624,${184 + i * 26} 627,${188 + i * 26} 633,${180 + i * 26}`} stroke={colors[i]} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                {i === 2 && <><line x1="624" y1={180 + i * 26} x2="632" y2={188 + i * 26} stroke={colors[i]} strokeWidth="1.5" strokeLinecap="round" /><line x1="632" y1={180 + i * 26} x2="624" y2={188 + i * 26} stroke={colors[i]} strokeWidth="1.5" strokeLinecap="round" /></>}
                <rect x="646" y={180 + i * 26} width={widths[i]} height="5" rx="2" fill={muted} opacity="0.3" />
                <rect x="646" y={190 + i * 26} width={widths[i] - 30} height="4" rx="2" fill={colors[i]} opacity="0.2" />
              </g>
            );
          })}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 59 — Hallucination Warning: no warning vs targeted warning badge */
    case 59:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — all results presented equally === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="100" width="280" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="114" width="120" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="110" y="126" width="220" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="110" y="138" width="180" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="90" y="172" width="280" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="186" width="140" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="110" y="198" width="200" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="110" y="210" width="240" height="4" rx="2" fill={border} opacity="0.15" />

          {/* === RIGHT: Response with targeted hallucination warning === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="100" width="280" height="60" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="610" y="112" width="120" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="610" y="124" width="200" height="4" rx="2" fill={accent} opacity="0.15" />
          <rect x="610" y="136" width="160" height="4" rx="2" fill={accent} opacity="0.12" />
          <circle cx="852" cy="110" r="6" fill="#16a34a" opacity="0.15" stroke="#16a34a" strokeWidth="1" />
          <polyline points="848,110 851,113 856,107" stroke="#16a34a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <rect x="590" y="172" width="280" height="80" rx="6" fill="#ea580c" opacity="0.04" stroke="#ea580c" strokeWidth="1.5" />
          <rect x="610" y="186" width="140" height="5" rx="2" fill="#ea580c" opacity="0.4" />
          <rect x="610" y="198" width="220" height="4" rx="2" fill="#ea580c" opacity="0.15" />
          <rect x="610" y="210" width="180" height="4" rx="2" fill="#ea580c" opacity="0.12" />
          <polygon points="844,182 852,170 860,182" fill="#ea580c" opacity="0.7" />
          <rect x="610" y="224" width="70" height="16" rx="5" fill="#ea580c" opacity="0.15" stroke="#ea580c" strokeWidth="1" />
          <rect x="620" y="229" width="40" height="5" rx="2" fill="#ea580c" opacity="0.5" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 60 — Consent Gate: cookie banner vs granular AI consent dialog */
    case 60:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Cookie banner / blanket consent === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="80" y="86" width="140" height="5" rx="2" fill={border} opacity="0.15" />
          <rect x="80" y="98" width="280" height="4" rx="2" fill={border} opacity="0.1" />
          <rect x="60" y="280" width="340" height="66" rx="6" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="80" y="296" width="200" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="80" y="308" width="260" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="90" y="320" width="80" height="16" rx="5" fill={border} />
          <rect x="182" y="320" width="80" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />

          {/* === RIGHT: Granular consent dialog with categories === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="560" y="66" width="340" height="280" rx="6" fill="black" opacity="0.06" />
          <rect x="600" y="90" width="260" height="220" rx="8" fill="white" stroke={accent} strokeWidth="2" />
          <rect x="624" y="110" width="140" height="6" rx="2" fill={accent} opacity="0.6" />
          <rect x="624" y="124" width="210" height="4" rx="2" fill={muted} opacity="0.3" />
          {[0, 1, 2].map(i => {
            const checked = i < 2;
            const cy = 148 + i * 32;
            return (
              <g key={i}>
                <rect x="624" y={cy} width="14" height="14" rx="3" fill={checked ? accent : 'none'} opacity={checked ? 0.15 : 1} stroke={checked ? accent : border} strokeWidth="1.2" />
                {checked && <polyline points={`627,${cy + 7} 630,${cy + 10} 635,${cy + 4}`} stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <rect x="648" y={cy + 2} width={100 + i * 10} height="5" rx="2" fill={muted} opacity="0.4" />
                <rect x="648" y={cy + 12} width={140 - i * 20} height="4" rx="2" fill={muted} opacity="0.2" />
              </g>
            );
          })}
          <rect x="660" y="268" width="100" height="16" rx="5" fill={accent} />
          <rect x="770" y="268" width="60" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY L — Multimodal Input (61-64) ===== */

    /* 61 — Voice Input: passive dictation vs active voice input surface */
    case 61:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Passive dictation into a form field === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="170" width="280" height="30" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="181" width="100" height="6" rx="3" fill={border} opacity="0.25" />
          <rect x="348" y="177" width="8" height="14" rx="4" stroke={border} strokeWidth="1" fill="none" />
          <path d="M344 189 C344 194, 360 194, 360 189" stroke={border} strokeWidth="0.8" fill="none" />

          {/* === RIGHT: Active voice input surface with waveform === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="140" width="280" height="80" rx="8" fill={accent} opacity="0.04" stroke={accent} strokeWidth="1" />
          {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
            const h = [12, 24, 36, 20, 40, 18, 32, 14, 38, 26, 16, 30][i];
            return <rect key={i} x={610 + i * 20} y={180 - h / 2} width="8" height={h} rx="4" fill={accent} opacity={0.3 + (h / 40) * 0.5} />;
          })}
          <rect x="610" y="232" width="200" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="610" y="244" width="140" height="5" rx="2" fill={accent} opacity="0.15" />
          {/* Prompt bar with mic button */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="840" cy="333" r="8" fill={accent} opacity="0.3" />
          <rect x="837" y="327" width="6" height="10" rx="3" fill={accent} />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 62 — Image Upload as Prompt Context: file attachment vs image-as-context */
    case 62:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional file upload — stored not understood === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="120" y="140" width="220" height="100" rx="8" fill={surfAlt} stroke={border} strokeWidth="1.5" strokeDasharray="6,4" />
          <line x1="230" y1="200" x2="230" y2="170" stroke={border} strokeWidth="2" strokeLinecap="round" />
          <polyline points="222,178 230,168 238,178" stroke={border} strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="200" y="212" width="60" height="5" rx="2" fill={border} opacity="0.3" />

          {/* === RIGHT: Image as context for AI reasoning === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="260" width="50" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <polygon points="598,290 608,276 616,284 622,278 632,290" stroke={accent} strokeWidth="0.8" fill={accent} opacity="0.15" />
          <circle cx="604" cy="272" r="4" fill={accent} opacity="0.3" />
          <rect x="590" y="100" width="280" height="110" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="610" y="114" width="140" height="6" rx="2" fill={accent} opacity="0.6" />
          <rect x="610" y="128" width="220" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="610" y="140" width="180" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="610" y="156" width="240" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="610" y="172" width="160" height="5" rx="2" fill={accent} opacity="0.1" />
          <rect x="610" y="188" width="200" height="5" rx="2" fill={accent} opacity="0.08" />
          {/* Prompt bar with clip icon */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="620" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.25" />
          <path d="M596 338 L596 328 C596 324, 604 324, 604 328 L604 336" stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 63 — Screen Region Reference: copy-paste vs point-and-reference */
    case 63:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — must describe element verbally === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="100" width="140" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="100" y="110" width="60" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="100" y="122" width="100" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="250" y="100" width="120" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="260" y="110" width="50" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="260" y="122" width="80" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="90" y="160" width="280" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <rect x="100" y="170" width="80" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="100" y="182" width="200" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="250" y="108" width="80" height="16" rx="2" fill={border} opacity="0.08" />

          {/* === RIGHT: Crosshair selection mode === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="100" width="140" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="600" y="110" width="60" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="600" y="122" width="100" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="750" y="100" width="120" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="760" y="110" width="50" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="760" y="122" width="80" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="590" y="160" width="280" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="600" y="170" width="80" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="600" y="182" width="200" height="4" rx="2" fill={accent} opacity="0.12" />
          {/* Crosshair on target element */}
          <line x1="810" y1="106" x2="810" y2="136" stroke={accent} strokeWidth="1.5" />
          <line x1="794" y1="120" x2="826" y2="120" stroke={accent} strokeWidth="1.5" />
          <circle cx="810" cy="120" r="10" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.08" />
          <rect x="750" y="100" width="120" height="40" rx="4" stroke={accent} strokeWidth="2" fill={accent} opacity="0.06" strokeDasharray="4,3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 64 — Drag to Prompt: copy-paste vs drag-to-reference */
    case 64:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No equivalent — copy-paste loses structure === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="120" width="140" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="106" y="134" width="60" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="106" y="146" width="100" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="106" y="158" width="80" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="106" y="132" width="100" height="32" rx="2" fill={border} opacity="0.06" />
          <rect x="90" y="260" width="280" height="24" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="269" width="80" height="6" rx="3" fill={border} opacity="0.2" />

          {/* === RIGHT: Drag card to prompt bar as reference === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="590" y="120" width="140" height="60" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="606" y="134" width="60" height="5" rx="2" fill={accent} opacity="0.4" />
          <rect x="606" y="146" width="100" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="606" y="158" width="80" height="4" rx="2" fill={accent} opacity="0.15" />
          <path d="M660 182 C680 240, 700 280, 720 318" stroke={accent} strokeWidth="1.5" fill="none" strokeDasharray="5,4" />
          <polyline points="716,312 722,320 714,320" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="670" y="240" width="80" height="40" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" opacity="0.4" />
          <rect x="680" y="250" width="40" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="680" y="260" width="56" height="3" rx="2" fill={accent} opacity="0.12" />
          {/* Prompt bar with reference chip */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="596" y="327" width="60" height="12" rx="6" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <rect x="604" y="331" width="36" height="4" rx="2" fill={accent} opacity="0.5" />
          <rect x="670" y="330" width="60" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* ===== CATEGORY M — Mobile (65-71) ===== */

    /* 65 — Swipe to Dismiss: tap-to-close vs swipe gesture */
    case 65:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Phone with X button to close === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="100" width="120" height="200" rx="8" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="184" y="140" width="92" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="194" y="150" width="50" height="4" rx="2" fill={border} opacity="0.3" />
          <rect x="194" y="160" width="70" height="4" rx="2" fill={border} opacity="0.2" />
          <circle cx="268" cy="148" r="6" fill={border} opacity="0.15" stroke={border} strokeWidth="1" />
          <line x1="265" y1="145" x2="271" y2="151" stroke={border} strokeWidth="1" strokeLinecap="round" />
          <line x1="271" y1="145" x2="265" y2="151" stroke={border} strokeWidth="1" strokeLinecap="round" />
          <rect x="216" y="288" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />

          {/* === RIGHT: Phone with swipe gesture === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="670" y="100" width="120" height="200" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="700" y="140" width="92" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" opacity="0.6" />
          <rect x="710" y="150" width="50" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="710" y="160" width="70" height="4" rx="2" fill={accent} opacity="0.12" />
          <rect x="730" y="140" width="92" height="40" rx="4" stroke={accent} strokeWidth="0.8" fill="none" opacity="0.2" strokeDasharray="4,3" />
          <line x1="746" y1="190" x2="786" y2="190" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,3" />
          <polyline points="780,186 788,190 780,194" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="716" y="288" width="28" height="3" rx="1.5" fill={accent} opacity="0.3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 66 — Long Press Context Menu: right-click menu vs long press action sheet */
    case 66:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Desktop right-click context menu (not mobile) === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="120" width="280" height="50" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="110" y="134" width="100" height="5" rx="2" fill={border} opacity="0.3" />
          <rect x="110" y="146" width="180" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="200" y="160" width="120" height="80" rx="4" fill="white" stroke={border} strokeWidth="1.5" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="210" y={168 + i * 18} width={70 + i * 5} height="5" rx="2" fill={border} opacity={0.25} />
              {i === 1 && <line x1="210" y1={166 + i * 18} x2="310" y2={166 + i * 18} stroke={border} strokeWidth="0.5" opacity="0.3" />}
            </g>
          ))}

          {/* === RIGHT: Phone with long press and action sheet === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="670" y="86" width="120" height="200" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="684" y="110" width="92" height="40" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="694" y="120" width="50" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="694" y="130" width="70" height="4" rx="2" fill={accent} opacity="0.15" />
          <circle cx="730" cy="130" r="14" stroke={accent} strokeWidth="0.8" fill="none" opacity="0.2" />
          <circle cx="730" cy="130" r="20" stroke={accent} strokeWidth="0.5" fill="none" opacity="0.1" />
          <rect x="670" y="210" width="120" height="76" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="716" y="216" width="28" height="3" rx="1.5" fill={accent} opacity="0.3" />
          {[0, 1, 2].map(i => (
            <rect key={i} x="684" y={226 + i * 18} width={70 - i * 10} height="5" rx="2" fill={i === 2 ? '#dc2626' : accent} opacity={i === 2 ? 0.4 : 0.25} />
          ))}
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 67 — Bottom Sheet Snap Points: binary open/close vs multi-snap */
    case 67:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Binary — phone with full sheet or closed === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="90" width="120" height="200" rx="8" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="140" width="120" height="150" rx="8" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="218" y="146" width="24" height="3" rx="1.5" fill={border} opacity="0.3" />
          <rect x="186" y="158" width="80" height="4" rx="2" fill={border} opacity="0.3" />
          <rect x="186" y="168" width="60" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="186" y="178" width="70" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="186" y="192" width="90" height="4" rx="2" fill={border} opacity="0.15" />
          <rect x="216" y="278" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />

          {/* === RIGHT: Three phones showing peek/half/full snap states === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Phone 1 — Peek */}
          <rect x="578" y="100" width="80" height="140" rx="8" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="578" y="210" width="80" height="30" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.2" />
          <rect x="608" y="214" width="20" height="2" rx="1" fill={accent} opacity="0.4" />
          <rect x="590" y="222" width="50" height="3" rx="1" fill={muted} opacity="0.25" />
          <rect x="604" y="232" width="24" height="2" rx="1" fill={accent} opacity="0.3" />
          {/* Phone 2 — Half */}
          <rect x="670" y="100" width="80" height="140" rx="8" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="670" y="170" width="80" height="70" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="700" y="176" width="20" height="2" rx="1" fill={accent} opacity="0.4" />
          <rect x="682" y="186" width="56" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="682" y="196" width="40" height="3" rx="1" fill={muted} opacity="0.2" />
          <rect x="682" y="206" width="48" height="3" rx="1" fill={muted} opacity="0.2" />
          <rect x="706" y="232" width="24" height="2" rx="1" fill={accent} opacity="0.3" />
          {/* Phone 3 — Full */}
          <rect x="762" y="100" width="80" height="140" rx="8" fill="white" stroke={accent} strokeWidth="1.2" />
          <rect x="762" y="118" width="80" height="122" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="792" y="124" width="20" height="2" rx="1" fill={accent} opacity="0.4" />
          <rect x="774" y="134" width="56" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="774" y="146" width="40" height="3" rx="1" fill={muted} opacity="0.2" />
          <rect x="774" y="158" width="48" height="3" rx="1" fill={muted} opacity="0.2" />
          <rect x="774" y="172" width="56" height="3" rx="1" fill={muted} opacity="0.2" />
          <rect x="774" y="186" width="44" height="3" rx="1" fill={muted} opacity="0.15" />
          <rect x="798" y="232" width="24" height="2" rx="1" fill={accent} opacity="0.3" />
          {/* Snap position arrows */}
          <line x1="618" y1="260" x2="710" y2="260" stroke={accent} strokeWidth="1" strokeDasharray="3,3" />
          <line x1="750" y1="260" x2="802" y2="260" stroke={accent} strokeWidth="1" strokeDasharray="3,3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 68 — Pull to Refresh Session: browser refresh vs pull-to-refresh MCP data */
    case 68:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Phone with full page reload === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="90" width="120" height="200" rx="8" fill="white" stroke={border} strokeWidth="1.5" />
          <path d="M218 140 A16 16 0 1 1 242 140" stroke={border} strokeWidth="2" fill="none" strokeLinecap="round" />
          <polyline points="242,134 242,142 236,142" stroke={border} strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="186" y="170" width="88" height="4" rx="2" fill={border} opacity="0.1" />
          <rect x="186" y="182" width="60" height="4" rx="2" fill={border} opacity="0.08" />
          <rect x="216" y="278" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />

          {/* === RIGHT: Phone with pull-down gesture refreshing data in place === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="670" y="90" width="120" height="200" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <line x1="730" y1="106" x2="730" y2="128" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <polyline points="724,122 730,130 736,122" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M720 138 A10 10 0 1 1 740 138" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="740,133 740,140 735,140" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="684" y="156" width="92" height="24" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="162" width="40" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="692" y="170" width="70" height="3" rx="2" fill={accent} opacity="0.15" />
          <rect x="684" y="186" width="92" height="24" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="192" width="50" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="692" y="200" width="60" height="3" rx="2" fill={accent} opacity="0.15" />
          <rect x="716" y="278" width="28" height="3" rx="1.5" fill={accent} opacity="0.3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 69 — Haptic Feedback: no feedback vs tactile pulse confirmation */
    case 69:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Phone — visual-only confirmation === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="90" width="120" height="200" rx="8" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="184" y="140" width="92" height="44" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="194" y="150" width="50" height="4" rx="2" fill={border} opacity="0.3" />
          <rect x="194" y="160" width="70" height="4" rx="2" fill={border} opacity="0.2" />
          <rect x="230" y="170" width="36" height="10" rx="3" fill={border} opacity="0.4" />
          <rect x="216" y="278" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />

          {/* === RIGHT: Phone — pin action with haptic pulse rings === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="670" y="90" width="120" height="200" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="684" y="140" width="92" height="44" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="694" y="150" width="50" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="694" y="160" width="70" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="730" y="170" width="36" height="10" rx="3" fill={accent} />
          <circle cx="748" cy="175" r="16" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.35" />
          <circle cx="748" cy="175" r="26" stroke={accent} strokeWidth="0.8" fill="none" opacity="0.2" />
          <circle cx="748" cy="175" r="36" stroke={accent} strokeWidth="0.5" fill="none" opacity="0.1" />
          <path d="M662 150 C658 162, 658 178, 662 190" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M654 142 C648 158, 648 182, 654 198" stroke={accent} strokeWidth="1" fill="none" opacity="0.4" strokeLinecap="round" />
          <path d="M798 150 C802 162, 802 178, 798 190" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M806 142 C812 158, 812 182, 806 198" stroke={accent} strokeWidth="1" fill="none" opacity="0.4" strokeLinecap="round" />
          <rect x="716" y="278" width="28" height="3" rx="1.5" fill={accent} opacity="0.3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 70 — Offline Mode: error state vs graceful offline with cached session */
    case 70:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Phone — offline error state === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="170" y="90" width="120" height="200" rx="8" fill="white" stroke={border} strokeWidth="1.5" />
          <path d="M210 165 C196 165, 192 154, 200 150 C200 140, 214 137, 222 144 C228 138, 242 140, 242 150 C252 150, 252 165, 242 165 Z" stroke={muted} strokeWidth="1.2" fill={surfAlt} />
          <line x1="218" y1="150" x2="232" y2="162" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="232" y1="150" x2="218" y2="162" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="198" y="178" width="64" height="4" rx="2" fill="#dc2626" opacity="0.3" />
          <rect x="206" y="188" width="48" height="3" rx="2" fill={muted} opacity="0.2" />
          <rect x="216" y="278" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />

          {/* === RIGHT: Phone — cached data still available offline === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          <rect x="670" y="90" width="120" height="200" rx="8" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="670" y="90" width="120" height="16" rx="8" fill="#ea580c" opacity="0.1" />
          <rect x="700" y="95" width="60" height="4" rx="2" fill="#ea580c" opacity="0.4" />
          <rect x="684" y="118" width="92" height="24" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="124" width="50" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="692" y="132" width="70" height="3" rx="2" fill={accent} opacity="0.15" />
          <rect x="684" y="150" width="92" height="24" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="156" width="40" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="692" y="164" width="60" height="3" rx="2" fill={accent} opacity="0.15" />
          <rect x="684" y="182" width="92" height="24" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="188" width="60" height="4" rx="2" fill={accent} opacity="0.3" />
          <rect x="692" y="196" width="50" height="3" rx="2" fill={accent} opacity="0.15" />
          <rect x="684" y="218" width="92" height="14" rx="4" fill={accent} opacity="0.08" stroke={accent} strokeWidth="0.8" />
          <rect x="692" y="222" width="50" height="4" rx="2" fill={accent} opacity="0.2" />
          <rect x="716" y="278" width="28" height="3" rx="1.5" fill={accent} opacity="0.3" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="100" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 71 — Live Voice Conversation: no web equivalent vs live voice+vision session */
    case 71:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: No web equivalent — request/response only === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="90" y="120" width="160" height="30" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="106" y="130" width="100" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="200" y="164" width="160" height="30" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="216" y="174" width="120" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="90" y="208" width="140" height="30" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="106" y="218" width="80" height="5" rx="2" fill={border} opacity="0.25" />
          <rect x="200" y="252" width="60" height="20" rx="8" fill={surfAlt} stroke={border} strokeWidth="0.8" />
          <circle cx="218" cy="262" r="2" fill={border} opacity="0.3" />
          <circle cx="230" cy="262" r="2" fill={border} opacity="0.25" />
          <circle cx="242" cy="262" r="2" fill={border} opacity="0.2" />

          {/* === RIGHT: Live voice conversation with waveform and vision === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Live session indicator */}
          <rect x="680" y="82" width="100" height="18" rx="9" fill={accent} opacity="0.1" stroke={accent} strokeWidth="1" />
          <circle cx="696" cy="91" r="4" fill="#16a34a" />
          <rect x="706" y="88" width="50" height="5" rx="2" fill={accent} opacity="0.5" />
          {/* Large waveform — voice active */}
          <rect x="610" y="130" width="240" height="60" rx="6" fill={accent} opacity="0.04" />
          {[0,1,2,3,4,5,6,7,8,9,10].map(i => {
            const h = [10, 20, 32, 16, 38, 24, 30, 12, 34, 18, 14][i];
            return <rect key={i} x={624 + i * 20} y={160 - h / 2} width="8" height={h} rx="4" fill={accent} opacity={0.3 + (h / 38) * 0.5} />;
          })}
          {/* Camera frame with LIVE badge */}
          <rect x="610" y="204" width="100" height="60" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <path d="M616 210 L616 216 L622 216" stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M704 210 L704 216 L698 216" stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M616 258 L616 252 L622 252" stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M704 258 L704 252 L698 252" stroke={accent} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <rect x="686" y="208" width="24" height="10" rx="3" fill="#dc2626" opacity="0.8" />
          {/* Real-time transcript */}
          <rect x="724" y="212" width="130" height="5" rx="2" fill={accent} opacity="0.3" />
          <rect x="724" y="224" width="100" height="5" rx="2" fill={accent} opacity="0.2" />
          <rect x="724" y="236" width="110" height="5" rx="2" fill={accent} opacity="0.15" />
          <rect x="724" y="248" width="80" height="5" rx="2" fill={accent} opacity="0.1" />
          {/* Prompt bar with mic and send */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.25" />
          <circle cx="840" cy="333" r="8" fill={accent} opacity="0.3" />
          <rect x="837" y="327" width="6" height="10" rx="3" fill={accent} />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 72 — Conversational Wizard: steps as response cards in the stream */
    case 72:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="20" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="520" y="20" width="420" height="360" rx="10" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={primary}>Today</text>
          <text x="730" y="46" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill={accent}>New</text>
          <text x="480" y="204" textAnchor="middle" fontSize="18" fill={muted}>→</text>

          {/* === LEFT: Traditional modal wizard === */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="white" stroke={border} strokeWidth="1.5" />
          {/* Dim overlay */}
          <rect x="60" y="66" width="340" height="280" rx="6" fill="black" opacity="0.06" />
          {/* Modal wizard — all steps trapped inside */}
          <rect x="120" y="100" width="220" height="200" rx="8" fill="white" stroke={border} strokeWidth="2" />
          {/* Step indicators */}
          {[0,1,2].map(i => (
            <g key={i}>
              {i < 2 && <line x1={188 + i * 60} y1="130" x2={208 + i * 60} y2="130" stroke={border} strokeWidth="1" opacity="0.4" />}
              <circle cx={176 + i * 60} cy="130" r="12" fill={i === 0 ? border : surfAlt} opacity={i === 0 ? 0.3 : 1} stroke={border} strokeWidth="1.5" />
            </g>
          ))}
          {/* Form fields — no context */}
          <rect x="144" y="160" width="172" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="144" y="186" width="172" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="144" y="212" width="172" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Buttons */}
          <rect x="220" y="244" width="50" height="16" rx="5" fill="white" stroke={border} strokeWidth="1.5" />
          <rect x="282" y="244" width="50" height="16" rx="5" fill={border} />

          {/* === RIGHT: Steps streamed as conversation cards === */}
          <rect x="560" y="66" width="340" height="280" rx="6" fill="white" stroke={accent} strokeWidth="1" />
          {/* Step 1 — completed, with AI context */}
          <rect x="580" y="80" width="280" height="52" rx="6" fill="white" stroke={accent} strokeWidth="1.2" />
          <circle cx="596" cy="98" r="8" fill={accent} opacity="0.25" />
          <rect x="612" y="88" width="70" height="6" rx="2" fill={accent} opacity="0.4" />
          <rect x="612" y="100" width="200" height="5" rx="2" fill={accent} opacity="0.12" />
          <rect x="612" y="112" width="120" height="10" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.8" />
          {/* Green check */}
          <circle cx="844" cy="98" r="7" fill="#16a34a" opacity="0.2" />
          <path d="M840 98 L843 101 L849 95" stroke="#16a34a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Step 2 — active, AI provides reasoning */}
          <rect x="580" y="142" width="280" height="66" rx="6" fill="white" stroke={accent} strokeWidth="2" />
          <circle cx="596" cy="162" r="8" fill={accent} opacity="0.3" />
          <rect x="612" y="152" width="90" height="6" rx="2" fill={accent} opacity="0.5" />
          {/* AI reasoning line */}
          <rect x="612" y="164" width="230" height="5" rx="2" fill={accent} opacity="0.1" />
          {/* Inline field */}
          <rect x="612" y="178" width="180" height="14" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Confirm chip */}
          <rect x="800" y="178" width="44" height="14" rx="7" fill={accent} />
          {/* Step 3 — upcoming */}
          <rect x="580" y="218" width="280" height="34" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.6" opacity="0.3" />
          <circle cx="596" cy="232" r="8" fill={accent} opacity="0.08" />
          <rect x="612" y="228" width="60" height="5" rx="2" fill={accent} opacity="0.06" />
          {/* Summary card — faded */}
          <rect x="580" y="262" width="280" height="26" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.4" opacity="0.2" />
          {/* Prompt bar */}
          <rect x="580" y="322" width="300" height="22" rx="11" fill="white" stroke={accent} strokeWidth="1.5" />
          <rect x="600" y="330" width="80" height="6" rx="3" fill={primary} opacity="0.2" />
          <circle cx="866" cy="333" r="8" fill={accent} />
          <path d="M866 338 L866 329 M863 332 L866 328 L869 332" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    default:
      return null;
  }
}
