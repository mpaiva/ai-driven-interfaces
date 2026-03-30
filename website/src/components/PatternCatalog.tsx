import { useState, useMemo } from 'preact/hooks';
import data from '../data/patterns.json';

interface Pattern {
  number: number;
  name: string;
  category: string;
  categoryName: string;
  traditional: string;
  friction: string;
  newModel: string;
  accessibility: string;
}

interface Category {
  key: string;
  label: string;
}

const { categories, patterns } = data as { categories: Category[]; patterns: Pattern[] };

/* ---------------------------------------------------------------------------
 * Category Illustrations — small wide banner SVGs (240x80)
 * Uses CSS variable colors for theme compatibility
 * -------------------------------------------------------------------------*/
function CategoryIllustration({ categoryKey }: { categoryKey: string }) {
  const accent = 'var(--color-accent)';
  const border = 'var(--color-border)';
  const muted = 'var(--color-text-muted)';
  const surfAlt = 'var(--color-surface-alt)';
  const primary = 'var(--color-primary)';

  const svgProps = {
    viewBox: '0 0 240 80',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    class: 'w-full max-w-[240px] h-auto',
    'aria-hidden': 'true' as const,
  };

  switch (categoryKey) {
    /* Established: modal, table, form icons side by side */
    case 'Established':
      return (
        <svg {...svgProps}>
          {/* Modal dialog */}
          <rect x="10" y="12" width="56" height="56" rx="4" stroke={border} strokeWidth="1.5" fill={surfAlt} />
          <rect x="18" y="20" width="40" height="4" rx="1" fill={muted} />
          <rect x="18" y="28" width="32" height="3" rx="1" fill={border} />
          <rect x="30" y="54" width="24" height="8" rx="2" fill={accent} opacity="0.6" />
          {/* Table */}
          <rect x="82" y="12" width="68" height="56" rx="4" stroke={border} strokeWidth="1.5" fill={surfAlt} />
          <line x1="82" y1="26" x2="150" y2="26" stroke={border} strokeWidth="1" />
          <line x1="82" y1="40" x2="150" y2="40" stroke={border} strokeWidth="1" />
          <line x1="82" y1="54" x2="150" y2="54" stroke={border} strokeWidth="1" />
          <line x1="110" y1="12" x2="110" y2="68" stroke={border} strokeWidth="1" />
          {/* Form */}
          <rect x="166" y="12" width="64" height="56" rx="4" stroke={border} strokeWidth="1.5" fill={surfAlt} />
          <rect x="174" y="20" width="24" height="3" rx="1" fill={muted} />
          <rect x="174" y="27" width="48" height="10" rx="2" stroke={border} strokeWidth="1" fill="none" />
          <rect x="174" y="43" width="24" height="3" rx="1" fill={muted} />
          <rect x="174" y="50" width="48" height="10" rx="2" stroke={border} strokeWidth="1" fill="none" />
        </svg>
      );

    /* A — Output & Content: share, copy, download icons */
    case 'A':
      return (
        <svg {...svgProps}>
          {/* Share icon */}
          <circle cx="50" cy="28" r="5" stroke={accent} strokeWidth="1.5" fill="none" />
          <circle cx="30" cy="40" r="5" stroke={accent} strokeWidth="1.5" fill="none" />
          <circle cx="50" cy="52" r="5" stroke={accent} strokeWidth="1.5" fill="none" />
          <line x1="45" y1="30" x2="35" y2="38" stroke={accent} strokeWidth="1.5" />
          <line x1="35" y1="42" x2="45" y2="50" stroke={accent} strokeWidth="1.5" />
          {/* Copy icon */}
          <rect x="96" y="24" width="24" height="30" rx="3" stroke={muted} strokeWidth="1.5" fill="none" />
          <rect x="102" y="18" width="24" height="30" rx="3" stroke={accent} strokeWidth="1.5" fill={surfAlt} />
          {/* Download icon */}
          <line x1="180" y1="24" x2="180" y2="48" stroke={accent} strokeWidth="2" />
          <polyline points="170,40 180,50 190,40" stroke={accent} strokeWidth="2" fill="none" />
          <line x1="166" y1="56" x2="194" y2="56" stroke={accent} strokeWidth="2" />
        </svg>
      );

    /* B — Navigation: breadcrumb trail with arrows */
    case 'B':
      return (
        <svg {...svgProps}>
          <rect x="10" y="30" width="40" height="16" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <text x="30" y="42" textAnchor="middle" fontSize="8" fill={muted}>Home</text>
          <polyline points="56,38 62,38" stroke={muted} strokeWidth="1.5" />
          <polyline points="60,34 64,38 60,42" stroke={muted} strokeWidth="1.5" fill="none" />
          <rect x="70" y="30" width="52" height="16" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <text x="96" y="42" textAnchor="middle" fontSize="8" fill={muted}>Section</text>
          <polyline points="128,38 134,38" stroke={muted} strokeWidth="1.5" />
          <polyline points="132,34 136,38 132,42" stroke={muted} strokeWidth="1.5" fill="none" />
          <rect x="142" y="30" width="52" height="16" rx="3" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <text x="168" y="42" textAnchor="middle" fontSize="8" fill={accent}>Current</text>
        </svg>
      );

    /* C — Data Interaction: inline edit field with pencil */
    case 'C':
      return (
        <svg {...svgProps}>
          <rect x="30" y="26" width="140" height="28" rx="4" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <text x="44" y="44" fontSize="10" fill={primary}>John Doe</text>
          <line x1="30" y1="54" x2="170" y2="54" stroke="none" />
          {/* Pencil icon */}
          <g transform="translate(188, 30)">
            <path d="M0 16 L12 4 L16 8 L4 20 Z" stroke={accent} strokeWidth="1.5" fill="none" />
            <path d="M12 4 L14 2 L18 6 L16 8" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.3" />
            <line x1="0" y1="20" x2="4" y2="20" stroke={accent} strokeWidth="1.5" />
          </g>
        </svg>
      );

    /* D — Workspace: undo arrow and history list */
    case 'D':
      return (
        <svg {...svgProps}>
          {/* Undo arrow */}
          <path d="M40 28 C40 20, 60 16, 70 24" stroke={accent} strokeWidth="2" fill="none" />
          <polyline points="36,22 40,28 46,24" stroke={accent} strokeWidth="2" fill="none" />
          {/* History list */}
          <rect x="100" y="16" width="120" height="48" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <circle cx="114" cy="28" r="3" fill={accent} opacity="0.5" />
          <rect x="122" y="26" width="60" height="4" rx="1" fill={muted} />
          <circle cx="114" cy="40" r="3" fill={border} />
          <rect x="122" y="38" width="48" height="4" rx="1" fill={border} />
          <circle cx="114" cy="52" r="3" fill={border} />
          <rect x="122" y="50" width="54" height="4" rx="1" fill={border} />
        </svg>
      );

    /* E — Collaboration: two person icons with shared link */
    case 'E':
      return (
        <svg {...svgProps}>
          {/* Person 1 */}
          <circle cx="60" cy="28" r="10" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M48 56 C48 44, 72 44, 72 56" stroke={accent} strokeWidth="1.5" fill="none" />
          {/* Person 2 */}
          <circle cx="180" cy="28" r="10" stroke={primary} strokeWidth="1.5" fill="none" />
          <path d="M168 56 C168 44, 192 44, 192 56" stroke={primary} strokeWidth="1.5" fill="none" />
          {/* Link chain */}
          <rect x="98" y="33" width="20" height="10" rx="5" stroke={muted} strokeWidth="1.5" fill="none" />
          <rect x="112" y="33" width="20" height="10" rx="5" stroke={muted} strokeWidth="1.5" fill="none" />
          <line x1="72" y1="38" x2="98" y2="38" stroke={border} strokeWidth="1" strokeDasharray="3,2" />
          <line x1="132" y1="38" x2="168" y2="38" stroke={border} strokeWidth="1" strokeDasharray="3,2" />
        </svg>
      );

    /* F — Forms & Input: labeled input field */
    case 'F':
      return (
        <svg {...svgProps}>
          <rect x="40" y="16" width="160" height="12" rx="0" fill="none" />
          <text x="48" y="26" fontSize="9" fill={muted} fontWeight="600">Label</text>
          <rect x="40" y="32" width="160" height="28" rx="4" stroke={border} strokeWidth="1.5" fill={surfAlt} />
          <text x="52" y="50" fontSize="10" fill={primary} opacity="0.5">Placeholder...</text>
          <line x1="48" y1="52" x2="48" y2="40" stroke={accent} strokeWidth="1.5" opacity="0.6" />
        </svg>
      );

    /* G — Feedback & Status: loading / progress bar */
    case 'G':
      return (
        <svg {...svgProps}>
          {/* Progress bar track */}
          <rect x="30" y="32" width="180" height="12" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Progress bar fill */}
          <rect x="30" y="32" width="115" height="12" rx="6" fill={accent} opacity="0.6" />
          {/* Percentage */}
          <text x="152" y="42" fontSize="8" fill={accent}>64%</text>
          {/* Dots loading indicator */}
          <circle cx="90" cy="60" r="3" fill={muted} opacity="0.3" />
          <circle cx="102" cy="60" r="3" fill={muted} opacity="0.6" />
          <circle cx="114" cy="60" r="3" fill={muted} opacity="1" />
        </svg>
      );

    /* H — Accessibility: focus ring around element */
    case 'H':
      return (
        <svg {...svgProps}>
          <rect x="60" y="20" width="120" height="36" rx="6" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <text x="120" y="42" textAnchor="middle" fontSize="10" fill={primary}>Button</text>
          {/* Focus ring */}
          <rect x="56" y="16" width="128" height="44" rx="8" stroke={accent} strokeWidth="2" fill="none" strokeDasharray="6,3" />
          {/* Outer glow ring */}
          <rect x="52" y="12" width="136" height="52" rx="10" stroke={accent} strokeWidth="1" fill="none" opacity="0.3" />
        </svg>
      );

    /* I — Settings: gear + toggle */
    case 'I':
      return (
        <svg {...svgProps}>
          {/* Gear */}
          <circle cx="60" cy="40" r="12" stroke={muted} strokeWidth="1.5" fill="none" />
          <circle cx="60" cy="40" r="5" stroke={muted} strokeWidth="1.5" fill={surfAlt} />
          {/* Gear teeth (simplified) */}
          <line x1="60" y1="24" x2="60" y2="20" stroke={muted} strokeWidth="3" />
          <line x1="60" y1="56" x2="60" y2="60" stroke={muted} strokeWidth="3" />
          <line x1="44" y1="40" x2="40" y2="40" stroke={muted} strokeWidth="3" />
          <line x1="76" y1="40" x2="80" y2="40" stroke={muted} strokeWidth="3" />
          {/* Toggle switch */}
          <rect x="130" y="30" width="48" height="20" rx="10" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1.5" />
          <circle cx="166" cy="40" r="8" fill={accent} />
        </svg>
      );

    /* J — AI-Native: prompt bar with suggestion dropdown */
    case 'J':
      return (
        <svg {...svgProps}>
          {/* Prompt bar */}
          <rect x="20" y="14" width="200" height="24" rx="12" stroke={accent} strokeWidth="1.5" fill={surfAlt} />
          <text x="34" y="30" fontSize="9" fill={muted}>Ask anything...</text>
          <circle cx="204" cy="26" r="6" fill={accent} opacity="0.5" />
          <polyline points="201,26 204,29 207,26" stroke="white" strokeWidth="1.2" fill="none" />
          {/* Suggestion dropdown */}
          <rect x="20" y="42" width="200" height="32" rx="4" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="28" y="48" width="120" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="28" y="56" width="100" height="4" rx="1" fill={muted} opacity="0.5" />
          <rect x="28" y="64" width="110" height="4" rx="1" fill={muted} opacity="0.5" />
        </svg>
      );

    /* K — Trust & Safety: shield with checkmark */
    case 'K':
      return (
        <svg {...svgProps}>
          <path
            d="M120 12 L150 24 L150 48 C150 60, 136 70, 120 74 C104 70, 90 60, 90 48 L90 24 Z"
            stroke={accent}
            strokeWidth="2"
            fill={accent}
            opacity="0.1"
          />
          <path
            d="M120 12 L150 24 L150 48 C150 60, 136 70, 120 74 C104 70, 90 60, 90 48 L90 24 Z"
            stroke={accent}
            strokeWidth="2"
            fill="none"
          />
          <polyline points="108,42 116,52 134,34" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* L — Multimodal: microphone + camera */
    case 'L':
      return (
        <svg {...svgProps}>
          {/* Microphone */}
          <rect x="52" y="20" width="16" height="28" rx="8" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M44 44 C44 54, 76 54, 76 44" stroke={accent} strokeWidth="1.5" fill="none" />
          <line x1="60" y1="54" x2="60" y2="62" stroke={accent} strokeWidth="1.5" />
          <line x1="52" y1="62" x2="68" y2="62" stroke={accent} strokeWidth="1.5" />
          {/* Camera */}
          <rect x="152" y="28" width="40" height="28" rx="4" stroke={muted} strokeWidth="1.5" fill="none" />
          <circle cx="172" cy="42" r="8" stroke={muted} strokeWidth="1.5" fill="none" />
          <circle cx="172" cy="42" r="3" fill={muted} opacity="0.4" />
          <path d="M160 28 L164 20 L180 20 L184 28" stroke={muted} strokeWidth="1.5" fill="none" />
        </svg>
      );

    /* M — Mobile: phone outline with bottom sheet */
    case 'M':
      return (
        <svg {...svgProps}>
          <rect x="88" y="4" width="64" height="72" rx="8" stroke={border} strokeWidth="2" fill={surfAlt} />
          {/* Notch */}
          <rect x="108" y="8" width="24" height="4" rx="2" fill={border} />
          {/* Bottom sheet */}
          <rect x="92" y="42" width="56" height="30" rx="4" fill={accent} opacity="0.1" stroke={accent} strokeWidth="1" />
          <rect x="110" y="46" width="20" height="3" rx="1.5" fill={muted} />
          <rect x="100" y="54" width="40" height="3" rx="1" fill={border} />
          <rect x="100" y="62" width="36" height="3" rx="1" fill={border} />
        </svg>
      );

    default:
      return null;
  }
}

/* ---------------------------------------------------------------------------
 * Pattern Illustrations — before/after SVGs (320x100) for slide-matched patterns
 * -------------------------------------------------------------------------*/
function PatternIllustration({ patternNumber }: { patternNumber: number }) {
  const accent = 'var(--color-accent)';
  const border = 'var(--color-border)';
  const muted = 'var(--color-text-muted)';
  const surfAlt = 'var(--color-surface-alt)';
  const primary = 'var(--color-primary)';

  const svgProps = {
    viewBox: '0 0 480 200',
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

    /* 1 — Modal Dialog: before/after, presentation quality */
    case 1:
      return (
        <svg {...svgProps}>
          {/* Panel backgrounds */}
          <rect x="8" y="6" width="214" height="188" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.75" opacity="0.4" />
          <rect x="258" y="6" width="214" height="188" rx="6" fill={surfAlt} stroke={accent} strokeWidth="0.75" opacity="0.5" />
          {/* Labels */}
          <text x="115" y="17" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="5" fontWeight="700" fill={muted}>Today</text>
          <text x="365" y="17" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="5" fontWeight="700" fill={accent}>New</text>
          {/* Arrow */}
          <text x="240" y="102" textAnchor="middle" fontSize="10" fill={muted}>→</text>

          {/* === LEFT: Traditional === */}
          {/* Page with header + nav */}
          <rect x="24" y="26" width="182" height="152" rx="3" fill="white" stroke={border} strokeWidth="0.5" />
          <rect x="24" y="26" width="182" height="12" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="30" y="30" width="18" height="4" rx="1" fill={border} opacity="0.4" />
          <rect x="24" y="40" width="182" height="9" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {['Home','Jobs','Reports'].map((l,i) => (
            <text key={i} x={52 + i * 44} y={47} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>{l}</text>
          ))}
          {/* Page content + trigger button */}
          <rect x="34" y="56" width="60" height="3" rx="1" fill={border} opacity="0.12" />
          <rect x="34" y="64" width="36" height="8" rx="2" fill={border} opacity="0.15" stroke={border} strokeWidth="0.5" />
          <text x="52" y="70" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>+ New Req</text>
          {/* Dim overlay */}
          <rect x="24" y="26" width="182" height="152" rx="3" fill="black" opacity="0.06" />
          {/* Modal */}
          <rect x="65" y="54" width="100" height="82" rx="4" fill="white" stroke={border} strokeWidth="0.75" />
          <text x="75" y="64" fontFamily="var(--font-sans)" fontSize="4.5" fontWeight="700" fill={primary}>New Requisition</text>
          <line x1="73" y1="68" x2="157" y2="68" stroke={border} strokeWidth="0.5" />
          <text x="75" y="76" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Job Title</text>
          <rect x="75" y="78" width="80" height="8" rx="1.5" fill="white" stroke={border} strokeWidth="0.5" />
          <text x="75" y="96" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Department</text>
          <rect x="75" y="98" width="80" height="8" rx="1.5" fill="white" stroke={border} strokeWidth="0.5" />
          <rect x="109" y="114" width="24" height="8" rx="2" fill="white" stroke={border} strokeWidth="0.5" />
          <text x="121" y="120" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Cancel</text>
          <rect x="137" y="114" width="24" height="8" rx="2" fill={border} opacity="0.5" />
          <text x="149" y="120" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill="white">Submit</text>
          {/* Focus problem annotation */}
          <text x="73" y="148" fontFamily="var(--font-sans)" fontSize="3" fill={muted} opacity="0.6">Focus returns where?</text>

          {/* === RIGHT: AI-Driven === */}
          {/* Clean canvas */}
          <rect x="274" y="26" width="182" height="152" rx="3" fill="white" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          {/* Light canvas content */}
          <rect x="284" y="34" width="50" height="3" rx="1" fill={accent} opacity="0.05" />
          <rect x="284" y="40" width="120" height="2" rx="1" fill={accent} opacity="0.03" />
          {/* Modal over canvas */}
          <rect x="315" y="38" width="100" height="86" rx="4" fill="white" stroke={accent} strokeWidth="0.75" />
          <text x="325" y="49" fontFamily="var(--font-sans)" fontSize="4.5" fontWeight="700" fill={primary}>New Requisition</text>
          <line x1="323" y1="53" x2="407" y2="53" stroke={accent} strokeWidth="0.5" opacity="0.3" />
          <text x="325" y="61" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Job Title</text>
          <rect x="325" y="63" width="80" height="8" rx="1.5" fill="white" stroke={accent} strokeWidth="0.5" />
          <text x="329" y="69" fontFamily="var(--font-sans)" fontSize="3" fill={primary}>Senior Engineer</text>
          <text x="325" y="81" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Department</text>
          <rect x="325" y="83" width="80" height="8" rx="1.5" fill="white" stroke={accent} strokeWidth="0.5" />
          <text x="329" y="89" fontFamily="var(--font-sans)" fontSize="3" fill={primary}>Engineering</text>
          <rect x="361" y="99" width="24" height="8" rx="2" fill="white" stroke={accent} strokeWidth="0.5" />
          <text x="373" y="105" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill={muted}>Cancel</text>
          <rect x="389" y="99" width="24" height="8" rx="2" fill={accent} />
          <text x="401" y="105" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="3" fill="white" fontWeight="600">Submit</text>
          {/* Focus return annotation */}
          <path d="M373 110 Q380 126 400 134 Q418 138 430 140" fill="none" stroke={accent} strokeWidth="0.5" strokeDasharray="2 2" opacity="0.4" />
          <text x="320" y="130" fontFamily="var(--font-sans)" fontSize="3" fill={accent} fontWeight="600" opacity="0.6">focus → prompt</text>
          {/* Prompt bar */}
          <rect x="284" y="166" width="162" height="12" rx="6" fill="white" stroke={accent} strokeWidth="0.75" />
          <text x="294" y="174" fontFamily="var(--font-sans)" fontSize="3.5" fill={primary} opacity="0.6">create a requisition</text>
          <circle cx="440" cy="172" r="4" fill={accent} />
          <path d="M440 175 L440 170 M438 171.5 L440 169 L442 171.5" stroke="white" strokeWidth="0.75" strokeLinecap="round" fill="none" />
        </svg>
      );

    /* 2 — Multi-Step Wizard: three numbered circles with connecting lines */
    case 2:
      return (
        <svg {...svgProps}>
          {[0, 1, 2].map(i => {
            const cx = 80 + i * 80;
            const isActive = i === 1;
            const isDone = i === 0;
            return (
              <g key={i}>
                {i < 2 && <line x1={cx + 16} y1="50" x2={cx + 64} y2="50" stroke={isDone ? accent : border} strokeWidth="2" />}
                <circle cx={cx} cy="50" r="16" fill={isDone || isActive ? accent : surfAlt} opacity={isDone || isActive ? 0.2 : 1} stroke={isDone || isActive ? accent : border} strokeWidth="1.5" />
                <text x={cx} y="55" textAnchor="middle" fontSize="12" fill={isDone || isActive ? accent : muted} fontWeight="600">{i + 1}</text>
              </g>
            );
          })}
        </svg>
      );

    /* 3 — Data Table: unfiltered rows vs filtered with accent */
    case 3:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: plain rows */}
          {[0, 1, 2, 3].map(i => (
            <rect key={i} x="16" y={22 + i * 16} width="120" height="12" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          ))}
          {/* Right: filtered — some rows highlighted */}
          {[0, 1, 2, 3].map(i => (
            <rect key={i} x="176" y={22 + i * 16} width="120" height="12" rx="2"
              fill={i === 1 || i === 3 ? accent : surfAlt}
              opacity={i === 1 || i === 3 ? 0.2 : 1}
              stroke={i === 1 || i === 3 ? accent : border}
              strokeWidth={i === 1 || i === 3 ? '1' : '0.5'}
            />
          ))}
        </svg>
      );

    /* 4 — Side Drawer: main area with panel sliding from right */
    case 4:
      return (
        <svg {...svgProps}>
          {/* Main area */}
          <rect x="20" y="10" width="180" height="80" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="32" y="24" width="100" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="32" y="34" width="120" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="32" y="44" width="80" height="4" rx="1" fill={muted} opacity="0.2" />
          {/* Side drawer panel */}
          <rect x="210" y="10" width="90" height="80" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="222" y="24" width="60" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="222" y="34" width="50" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="222" y="44" width="55" height="4" rx="1" fill={accent} opacity="0.3" />
          {/* Arrow indicator */}
          <polyline points="206,50 214,50" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    /* 5 — Toast Notification: small rounded rect in corner with dismiss X */
    case 5:
      return (
        <svg {...svgProps}>
          {/* App background */}
          <rect x="20" y="10" width="280" height="80" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Notification bar at bottom */}
          <rect x="80" y="68" width="160" height="18" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <circle cx="92" cy="77" r="4" fill={accent} opacity="0.4" />
          <rect x="102" y="74" width="80" height="4" rx="1" fill={muted} opacity="0.5" />
          {/* X dismiss */}
          <line x1="222" y1="73" x2="228" y2="81" stroke={muted} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="228" y1="73" x2="222" y2="81" stroke={muted} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    /* 6 — Form: stacked input fields with labels */
    case 6:
      return (
        <svg {...svgProps}>
          <rect x="60" y="8" width="200" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="76" y={18 + i * 24} width="30" height="4" rx="1" fill={muted} opacity="0.5" />
              <rect x="76" y={24 + i * 24} width="168" height="14" rx="3" stroke={border} strokeWidth="1" fill="none" />
            </g>
          ))}
        </svg>
      );

    /* 7 — Breadcrumb vs TOC */
    case 7:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: breadcrumb */}
          <rect x="12" y="40" width="30" height="12" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="27" y="49" textAnchor="middle" fontSize="6" fill={muted}>Home</text>
          <text x="47" y="49" fontSize="8" fill={border}>&gt;</text>
          <rect x="54" y="40" width="40" height="12" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="74" y="49" textAnchor="middle" fontSize="6" fill={muted}>Page</text>
          <text x="99" y="49" fontSize="8" fill={border}>&gt;</text>
          <rect x="106" y="40" width="40" height="12" rx="2" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.5" />
          <text x="126" y="49" textAnchor="middle" fontSize="6" fill={accent}>Here</text>
          {/* Right: TOC list */}
          <rect x="176" y="24" width="120" height="56" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <text x="184" y={38 + i * 13} fontSize="7" fill={i === 2 ? accent : muted}>{i + 1}.</text>
              <rect x="196" y={32 + i * 13} width={60 + (i % 2) * 16} height="4" rx="1" fill={i === 2 ? accent : muted} opacity={i === 2 ? 0.6 : 0.3} />
            </g>
          ))}
        </svg>
      );

    /* 8 — Contextual Menu: card with visible action buttons */
    case 8:
      return (
        <svg {...svgProps}>
          <rect x="60" y="10" width="200" height="50" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="76" y="22" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="76" y="30" width="120" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Action buttons row */}
          {[0, 1, 2].map(i => (
            <rect key={i} x={80 + i * 56} y="68" width="44" height="16" rx="8" fill={i === 0 ? accent : surfAlt} opacity={i === 0 ? 0.2 : 1} stroke={i === 0 ? accent : border} strokeWidth="1" />
          ))}
        </svg>
      );

    /* 9 — Tabs: tabbed component */
    case 9:
      return (
        <svg {...svgProps}>
          <rect x="40" y="20" width="240" height="68" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Tab bar */}
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x={48 + i * 72} y="20" width="64" height="18" rx="0" fill={i === 0 ? surfAlt : 'none'} stroke={i === 0 ? accent : border} strokeWidth={i === 0 ? '1.5' : '0.5'} />
              <rect x={60 + i * 72} y="27" width="40" height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.6 : 0.3} />
            </g>
          ))}
          {/* Tab content */}
          <rect x="56" y="48" width="160" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="56" y="58" width="120" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="56" y="68" width="140" height="4" rx="1" fill={muted} opacity="0.2" />
        </svg>
      );

    /* 10 — Confirmation Dialog: alertdialog with specific action */
    case 10:
      return (
        <svg {...svgProps}>
          <rect x="60" y="12" width="200" height="72" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Warning icon */}
          <polygon points="160,24 170,42 150,42" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1" />
          <text x="160" y="39" textAnchor="middle" fontSize="9" fill={accent} fontWeight="bold">!</text>
          {/* Description */}
          <rect x="96" y="50" width="128" height="4" rx="1" fill={muted} opacity="0.4" />
          {/* Buttons */}
          <rect x="96" y="62" width="56" height="14" rx="4" fill={accent} opacity="0.6" />
          <rect x="160" y="62" width="56" height="14" rx="4" stroke={border} strokeWidth="1" fill="none" />
        </svg>
      );

    /* ===== CATEGORY A — Output & Content Actions (11 is B, so these map to patterns sharing numbers with Established) ===== */
    /* Note: patterns 1-6 in Category A share numbers with Established. The switch matches by number. */
    /* These are already covered by cases 1-6 above for Established patterns. */

    /* ===== CATEGORY B — Navigation & Wayfinding (11-12) ===== */

    /* 11 — Command Palette: box with search and list */
    case 11:
      return (
        <svg {...svgProps}>
          <rect x="60" y="10" width="200" height="80" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Search bar */}
          <rect x="76" y="20" width="168" height="16" rx="4" stroke={border} strokeWidth="1" fill="none" />
          <text x="86" y="31" fontSize="8" fill={muted}>/</text>
          <rect x="96" y="26" width="60" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Results list */}
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="76" y={42 + i * 14} width="168" height="10" rx="2" fill={i === 0 ? accent : 'none'} opacity={i === 0 ? 0.1 : 1} stroke={i === 0 ? accent : 'none'} strokeWidth="0.5" />
              <rect x="84" y={44 + i * 14} width={80 - i * 10} height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.6 : 0.3} />
            </g>
          ))}
        </svg>
      );

    /* 12 — Search Within Session: magnifier with results */
    case 12:
      return (
        <svg {...svgProps}>
          {/* Magnifier icon */}
          <circle cx="80" cy="42" r="16" stroke={accent} strokeWidth="2" fill="none" />
          <line x1="92" y1="54" x2="104" y2="66" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Results */}
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="140" y={26 + i * 20} width="140" height="14" rx="3" fill={surfAlt} stroke={i === 0 ? accent : border} strokeWidth={i === 0 ? '1' : '0.5'} />
              <rect x="148" y={31 + i * 20} width={60 + i * 10} height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.5 : 0.3} />
            </g>
          ))}
        </svg>
      );

    /* 13 — Inline Edit: form fields vs confirmation card */
    case 13:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: form fields */}
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="16" y={24 + i * 22} width="24" height="4" rx="1" fill={muted} opacity="0.5" />
              <rect x="16" y={30 + i * 22} width="120" height="14" rx="3" stroke={border} strokeWidth="1" fill="none" />
            </g>
          ))}
          {/* Right: confirmation card */}
          <rect x="176" y="22" width="128" height="60" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <polyline points="228,40 236,50 252,34" stroke={accent} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x="240" y="68" textAnchor="middle" fontSize="8" fill={accent}>Saved</text>
        </svg>
      );

    /* 14 — Bulk Select: checkboxes with selection */
    case 14:
      return (
        <svg {...svgProps}>
          {[0, 1, 2, 3].map(i => {
            const y = 16 + i * 20;
            const checked = i === 0 || i === 2;
            return (
              <g key={i}>
                <rect x="60" y={y} width="14" height="14" rx="2" fill={checked ? accent : 'none'} opacity={checked ? 0.2 : 1} stroke={checked ? accent : border} strokeWidth="1.5" />
                {checked && <polyline points={`63,${y + 7} 66,${y + 10} 71,${y + 4}`} stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <rect x="84" y={y + 3} width={120 + (i % 2) * 20} height="4" rx="1" fill={checked ? accent : muted} opacity={checked ? 0.5 : 0.3} />
              </g>
            );
          })}
        </svg>
      );

    /* 15 — Drag and Drop Reorder: items with drag handle bars */
    case 15:
      return (
        <svg {...svgProps}>
          {[0, 1, 2, 3].map(i => {
            const y = 14 + i * 20;
            const isDragging = i === 1;
            return (
              <g key={i}>
                <rect x="60" y={y} width="200" height="16" rx="3" fill={surfAlt} stroke={isDragging ? accent : border} strokeWidth={isDragging ? '1.5' : '0.5'} opacity={isDragging ? 0.9 : 1} />
                {/* Drag handle */}
                <rect x="68" y={y + 4} width="2" height="8" rx="1" fill={isDragging ? accent : muted} opacity="0.5" />
                <rect x="73" y={y + 4} width="2" height="8" rx="1" fill={isDragging ? accent : muted} opacity="0.5" />
                {/* Content */}
                <rect x="84" y={y + 5} width={80 + (i % 3) * 20} height="4" rx="1" fill={muted} opacity="0.3" />
              </g>
            );
          })}
        </svg>
      );

    /* 16 — Column Visibility Toggle: toggles for columns */
    case 16:
      return (
        <svg {...svgProps}>
          <rect x="60" y="10" width="200" height="80" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {['Name', 'Role', 'Salary', 'Start'].map((label, i) => {
            const y = 22 + i * 18;
            const on = i !== 2;
            return (
              <g key={i}>
                <rect x="76" y={y} width="24" height="12" rx="6" fill={on ? accent : border} opacity={on ? 0.4 : 0.2} />
                <circle cx={on ? 94 : 82} cy={y + 6} r="4.5" fill={on ? accent : muted} opacity={on ? 0.8 : 0.4} />
                <text x="112" y={y + 9} fontSize="7" fill={on ? primary : muted} opacity={on ? 0.8 : 0.4}>{label}</text>
              </g>
            );
          })}
        </svg>
      );

    /* 17 — Data Export: download arrow with format options */
    case 17:
      return (
        <svg {...svgProps}>
          {/* Download arrow */}
          <line x1="100" y1="20" x2="100" y2="52" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <polyline points="88,42 100,54 112,42" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          <line x1="82" y1="60" x2="118" y2="60" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Format chips */}
          {['CSV', 'PDF', 'XLSX'].map((fmt, i) => (
            <g key={i}>
              <rect x={158 + i * 44} y="36" width="36" height="18" rx="4" fill={surfAlt} stroke={i === 0 ? accent : border} strokeWidth={i === 0 ? '1.5' : '1'} />
              <text x={176 + i * 44} y="49" textAnchor="middle" fontSize="7" fill={i === 0 ? accent : muted}>{fmt}</text>
            </g>
          ))}
        </svg>
      );

    /* 18 — Record Detail Expand/Collapse: expandable row */
    case 18:
      return (
        <svg {...svgProps}>
          {/* Collapsed row */}
          <rect x="40" y="12" width="240" height="16" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="54" y="18" width="100" height="4" rx="1" fill={muted} opacity="0.3" />
          <text x="268" y="23" textAnchor="middle" fontSize="8" fill={muted}>+</text>
          {/* Expanded row */}
          <rect x="40" y="34" width="240" height="16" rx="3" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="54" y="40" width="100" height="4" rx="1" fill={accent} opacity="0.4" />
          <text x="268" y="45" textAnchor="middle" fontSize="8" fill={accent}>−</text>
          {/* Expanded detail */}
          <rect x="40" y="50" width="240" height="36" rx="3" fill={surfAlt} stroke={accent} strokeWidth="0.5" opacity="0.6" />
          <rect x="54" y="58" width="160" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="54" y="68" width="120" height="4" rx="1" fill={muted} opacity="0.2" />
        </svg>
      );

    /* 19 — Undo/Redo: Ctrl+Z vs activity log */
    case 19:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: Ctrl+Z keystroke */}
          <rect x="36" y="34" width="32" height="20" rx="4" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <text x="52" y="48" textAnchor="middle" fontSize="8" fill={muted}>Ctrl</text>
          <text x="76" y="48" fontSize="10" fill={muted}>+</text>
          <rect x="86" y="34" width="24" height="20" rx="4" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <text x="98" y="48" textAnchor="middle" fontSize="8" fill={muted}>Z</text>
          {/* Right: activity log */}
          <rect x="176" y="22" width="128" height="60" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <circle cx="188" cy={36 + i * 16} r="3" fill={i === 0 ? accent : border} opacity={i === 0 ? 0.6 : 0.4} />
              <rect x="196" y={34 + i * 16} width={60 + i * 10} height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.5 : 0.3} />
            </g>
          ))}
        </svg>
      );

    /* ===== CATEGORY D — Workspace & Session (20-24) ===== */

    /* 20 — Session History: list with timestamps */
    case 20:
      return (
        <svg {...svgProps}>
          <rect x="60" y="8" width="200" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <circle cx="80" cy={24 + i * 18} r="3" fill={i === 0 ? accent : border} opacity={i === 0 ? 0.7 : 0.3} />
              {i < 3 && <line x1="80" y1={27 + i * 18} x2="80" y2={39 + i * 18} stroke={border} strokeWidth="0.5" />}
              <rect x="92" y={21 + i * 18} width={70 - i * 8} height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.5 : 0.3} />
              <text x="230" y={26 + i * 18} textAnchor="end" fontSize="6" fill={muted} opacity="0.4">{['2:14 PM', '1:30 PM', '12:45 PM', '11:00 AM'][i]}</text>
            </g>
          ))}
        </svg>
      );

    /* 21 — Save / Export Conversation: save icon with document */
    case 21:
      return (
        <svg {...svgProps}>
          {/* Floppy/save icon */}
          <rect x="110" y="20" width="40" height="40" rx="4" stroke={accent} strokeWidth="2" fill="none" />
          <rect x="118" y="20" width="24" height="16" rx="0" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="118" y="42" width="24" height="14" rx="2" fill={accent} opacity="0.15" />
          {/* Document icon */}
          <rect x="180" y="24" width="32" height="40" rx="3" stroke={muted} strokeWidth="1.5" fill="none" />
          <rect x="188" y="34" width="16" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="188" y="42" width="12" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="188" y="50" width="14" height="3" rx="1" fill={muted} opacity="0.3" />
          {/* Arrow between */}
          <line x1="156" y1="42" x2="174" y2="42" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="170,38 176,42 170,46" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    /* 22 — Split View / Compare: two columns side by side */
    case 22:
      return (
        <svg {...svgProps}>
          <rect x="30" y="12" width="120" height="76" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="42" y="24" width="60" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="42" y="34" width="80" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="42" y="44" width="70" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="170" y="12" width="120" height="76" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="182" y="24" width="60" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="182" y="34" width="80" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="182" y="44" width="70" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Divider */}
          <line x1="160" y1="18" x2="160" y2="82" stroke={border} strokeWidth="1" strokeDasharray="3,3" />
        </svg>
      );

    /* 23 — Fullscreen / Focus Mode: expand arrows */
    case 23:
      return (
        <svg {...svgProps}>
          <rect x="80" y="20" width="160" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="96" y="36" width="100" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="96" y="46" width="80" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="96" y="56" width="90" height="4" rx="1" fill={muted} opacity="0.2" />
          {/* Expand arrows at corners */}
          <polyline points="86,28 80,22 80,32" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="234,28 240,22 240,32" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="86,72 80,78 80,68" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="234,72 240,78 240,68" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    /* 24 — Zoom and Pan: magnifier with +/- */
    case 24:
      return (
        <svg {...svgProps}>
          <circle cx="140" cy="44" r="24" stroke={accent} strokeWidth="2" fill="none" />
          <line x1="158" y1="62" x2="176" y2="80" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          {/* Plus inside */}
          <line x1="132" y1="44" x2="148" y2="44" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="140" y1="36" x2="140" y2="52" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Scale indicator */}
          <rect x="200" y="38" width="60" height="12" rx="3" fill={surfAlt} stroke={border} strokeWidth="1" />
          <text x="230" y="47" textAnchor="middle" fontSize="7" fill={muted}>150%</text>
        </svg>
      );

    /* ===== CATEGORY E — Collaboration (25-29) ===== */

    /* 25 — Share Link: URL card with copy and share */
    case 25:
      return (
        <svg {...svgProps}>
          {/* URL card */}
          <rect x="60" y="20" width="200" height="60" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Link icon */}
          <rect x="76" y="38" width="24" height="10" rx="5" stroke={accent} strokeWidth="1.5" fill="none" />
          <rect x="90" y="42" width="24" height="10" rx="5" stroke={accent} strokeWidth="1.5" fill="none" />
          {/* URL text */}
          <rect x="122" y="40" width="80" height="8" rx="3" fill={border} opacity="0.3" />
          <text x="126" y="47" fontSize="6" fill={muted} fontFamily="var(--font-mono)">app.co/share/r3k...</text>
          {/* Copy button */}
          <rect x="210" y="36" width="36" height="16" rx="4" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <text x="228" y="47" textAnchor="middle" fontSize="6" fill={accent} fontFamily="var(--font-sans)">Copy</text>
          {/* Share network dots */}
          <circle cx="80" y="70" r="2" fill={accent} opacity="0.4" />
          <circle cx="100" y="70" r="2" fill={accent} opacity="0.3" />
          <circle cx="120" y="70" r="2" fill={accent} opacity="0.2" />
        </svg>
      );

    /* 26 — Share Session: two people with connection */
    case 26:
      return (
        <svg {...svgProps}>
          {/* Person 1 */}
          <circle cx="100" cy="36" r="10" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.15" />
          <circle cx="100" cy="33" r="4" fill={accent} opacity="0.5" />
          <path d="M92 42 C92 38, 108 38, 108 42" fill={accent} opacity="0.3" />
          {/* Person 2 */}
          <circle cx="220" cy="36" r="10" stroke={primary} strokeWidth="1.5" fill={primary} opacity="0.15" />
          <circle cx="220" cy="33" r="4" fill={primary} opacity="0.5" />
          <path d="M212 42 C212 38, 228 38, 228 42" fill={primary} opacity="0.3" />
          {/* Connection line */}
          <line x1="112" y1="36" x2="208" y2="36" stroke={border} strokeWidth="1" strokeDasharray="4,3" />
          {/* Live indicator */}
          <circle cx="160" cy="36" r="4" fill="#22c55e" />
          {/* Session label */}
          <rect x="120" y="58" width="80" height="16" rx="8" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="160" y="69" textAnchor="middle" fontSize="7" fill={muted}>Shared</text>
        </svg>
      );

    /* 27 — Assign to Teammate: person icon with assignment */
    case 27:
      return (
        <svg {...svgProps}>
          {/* Card */}
          <rect x="60" y="14" width="200" height="48" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="76" y="26" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="76" y="36" width="120" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Person icon / assignee */}
          <circle cx="160" cy="78" r="10" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1.5" />
          <circle cx="160" cy="75" r="3.5" fill={accent} opacity="0.5" />
          <path d="M153 82 C153 78, 167 78, 167 82" fill={accent} opacity="0.3" />
          {/* Arrow from card to person */}
          <line x1="160" y1="62" x2="160" y2="66" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="156,64 160,68 164,64" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    /* 28 — Comment Thread: speech bubbles */
    case 28:
      return (
        <svg {...svgProps}>
          {/* Bubble 1 */}
          <rect x="60" y="14" width="120" height="30" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="74" y="24" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="74" y="32" width="60" height="4" rx="1" fill={muted} opacity="0.3" />
          <polygon points="80,44 88,44 76,54" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Bubble 2 */}
          <rect x="140" y="52" width="120" height="30" rx="8" fill={surfAlt} stroke={primary} strokeWidth="1" />
          <rect x="154" y="62" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="154" y="70" width="50" height="4" rx="1" fill={muted} opacity="0.3" />
        </svg>
      );

    /* 29 — Version History: branching timeline */
    case 29:
      return (
        <svg {...svgProps}>
          {/* Main branch line */}
          <line x1="100" y1="16" x2="100" y2="84" stroke={accent} strokeWidth="2" />
          {[0, 1, 2, 3].map(i => (
            <circle key={i} cx="100" cy={22 + i * 20} r="4" fill={i === 0 ? accent : surfAlt} stroke={accent} strokeWidth="1.5" />
          ))}
          {/* Branch */}
          <line x1="104" y1="42" x2="160" y2="42" stroke={primary} strokeWidth="1.5" />
          <circle cx="160" cy="42" r="4" fill={primary} opacity="0.3" stroke={primary} strokeWidth="1.5" />
          {/* Labels */}
          <rect x="170" y="36" width="80" height="12" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="176" y="45" fontSize="6" fill={muted}>v2 — Mar 28</text>
        </svg>
      );

    /* ===== CATEGORY F — Forms & Input (30-35) ===== */

    /* 30 — Autofill / Suggestions: sparkle on input field */
    case 30:
      return (
        <svg {...svgProps}>
          <rect x="60" y="30" width="200" height="20" rx="4" stroke={border} strokeWidth="1" fill="none" />
          <rect x="72" y="38" width="80" height="4" rx="1" fill={muted} opacity="0.2" />
          {/* Sparkle */}
          <g transform="translate(240, 26)">
            <line x1="0" y1="-8" x2="0" y2="8" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="-8" y1="0" x2="8" y2="0" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="-5" y1="-5" x2="5" y2="5" stroke={accent} strokeWidth="1" strokeLinecap="round" />
            <line x1="5" y1="-5" x2="-5" y2="5" stroke={accent} strokeWidth="1" strokeLinecap="round" />
          </g>
          {/* Suggestion dropdown */}
          <rect x="60" y="52" width="200" height="30" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" opacity="0.8" />
          <rect x="72" y="60" width="120" height="4" rx="1" fill={accent} opacity="0.3" />
          <rect x="72" y="70" width="100" height="4" rx="1" fill={accent} opacity="0.2" />
        </svg>
      );

    /* 31 — File Upload: drop zone with cloud and file */
    case 31:
      return (
        <svg {...svgProps}>
          {/* Drop zone */}
          <rect x="60" y="10" width="200" height="80" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" strokeDasharray="6 3" />
          {/* Cloud with upload arrow */}
          <path d="M135 50 C120 50, 116 38, 128 34 C128 24, 144 20, 152 28 C160 22, 174 24, 174 34 C185 34, 185 50, 174 50 Z" stroke={accent} strokeWidth="1.2" fill="white" />
          <line x1="155" y1="56" x2="155" y2="38" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <polyline points="149,44 155,38 161,44" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* File icon */}
          <rect x="88" y="30" width="20" height="26" rx="2" fill="white" stroke={border} strokeWidth="1" />
          <polyline points="100,30 100,36 108,36" stroke={border} strokeWidth="1" fill="none" />
          <rect x="92" y="42" width="12" height="2" rx="1" fill={border} opacity="0.4" />
          <rect x="92" y="48" width="8" height="2" rx="1" fill={border} opacity="0.3" />
          {/* Label */}
          <text x="160" y="72" textAnchor="middle" fontSize="7" fill={muted} fontFamily="var(--font-sans)">Drop file or browse</text>
        </svg>
      );

    /* 32 — Date Picker: calendar grid */
    case 32:
      return (
        <svg {...svgProps}>
          <rect x="80" y="8" width="160" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Month header */}
          <rect x="100" y="14" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          {/* Day grid */}
          {[0, 1, 2, 3].map(row =>
            [0, 1, 2, 3, 4, 5, 6].map(col => {
              const x = 90 + col * 20;
              const y = 28 + row * 16;
              const isSelected = row === 1 && col === 3;
              return (
                <rect key={`${row}-${col}`} x={x} y={y} width="14" height="12" rx={isSelected ? 6 : 2}
                  fill={isSelected ? accent : 'none'} opacity={isSelected ? 0.3 : 1}
                  stroke={isSelected ? accent : border} strokeWidth={isSelected ? '1' : '0.3'} />
              );
            })
          )}
        </svg>
      );

    /* 33 — Rich Text Editor: toolbar with formatting options */
    case 33:
      return (
        <svg {...svgProps}>
          <rect x="40" y="10" width="240" height="80" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Toolbar */}
          <rect x="40" y="10" width="240" height="18" rx="0" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="54" y="23" fontSize="9" fill={muted} fontWeight="bold">B</text>
          <text x="72" y="23" fontSize="9" fill={muted} fontStyle="italic">I</text>
          <text x="88" y="23" fontSize="9" fill={muted} textDecoration="underline">U</text>
          <line x1="100" y1="14" x2="100" y2="24" stroke={border} strokeWidth="0.5" />
          <rect x="108" y="16" width="16" height="3" rx="1" fill={muted} opacity="0.4" />
          <rect x="108" y="21" width="12" height="3" rx="1" fill={muted} opacity="0.3" />
          {/* Text content */}
          <rect x="54" y="38" width="180" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="54" y="48" width="160" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="54" y="58" width="140" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="54" y="68" width="170" height="4" rx="1" fill={muted} opacity="0.2" />
        </svg>
      );

    /* 34 — Inline Validation: check and X on fields */
    case 34:
      return (
        <svg {...svgProps}>
          {/* Valid field */}
          <rect x="60" y="16" width="160" height="18" rx="4" stroke="#22c55e" strokeWidth="1.5" fill="none" />
          <polyline points="228,20 234,28 244,16" stroke="#22c55e" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Invalid field */}
          <rect x="60" y="44" width="160" height="18" rx="4" stroke="#ef4444" strokeWidth="1.5" fill="none" />
          <line x1="230" y1="48" x2="242" y2="60" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="242" y1="48" x2="230" y2="60" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          {/* Error message */}
          <text x="60" y="76" fontSize="7" fill="#ef4444">This field is required</text>
        </svg>
      );

    /* 35 — Field-Level Help: question mark with description */
    case 35:
      return (
        <svg {...svgProps}>
          {/* Field */}
          <rect x="60" y="20" width="30" height="4" rx="1" fill={muted} opacity="0.5" />
          <rect x="60" y="28" width="200" height="18" rx="4" stroke={border} strokeWidth="1" fill="none" />
          {/* Question mark icon */}
          <circle cx="270" cy="37" r="8" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <text x="270" y="41" textAnchor="middle" fontSize="10" fill={accent} fontWeight="bold">?</text>
          {/* Help description below */}
          <rect x="60" y="52" width="200" height="24" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="72" y="60" width="160" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="72" y="67" width="120" height="3" rx="1" fill={muted} opacity="0.2" />
        </svg>
      );

    /* ===== CATEGORY G — Feedback & Status (36-41) ===== */

    /* 36 — Loading Skeleton: realistic skeleton screen with shimmer */
    case 36:
      return (
        <svg {...svgProps}>
          <rect x="40" y="10" width="240" height="80" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Avatar skeleton */}
          <circle cx="68" cy="34" r="14" fill={muted} opacity="0.12" />
          {/* Name bar */}
          <rect x="90" y="26" width="80" height="8" rx="4" fill={muted} opacity="0.15" />
          {/* Subtitle bar */}
          <rect x="90" y="40" width="50" height="6" rx="3" fill={muted} opacity="0.1" />
          {/* Content bars */}
          <rect x="56" y="58" width="200" height="6" rx="3" fill={muted} opacity="0.1" />
          <rect x="56" y="70" width="160" height="6" rx="3" fill={muted} opacity="0.08" />
          {/* Shimmer sweep — diagonal band */}
          <rect x="130" y="10" width="30" height="80" rx="0" fill="white" opacity="0.15" transform="skewX(-15)" />
        </svg>
      );

    /* 37 — Progress Indicator: progress bar */
    case 37:
      return (
        <svg {...svgProps}>
          {/* Track */}
          <rect x="40" y="42" width="240" height="12" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Fill */}
          <rect x="40" y="42" width="156" height="12" rx="6" fill={accent} opacity="0.4" />
          {/* Percentage */}
          <text x="160" y="68" textAnchor="middle" fontSize="10" fill={accent}>65%</text>
          {/* Label */}
          <text x="160" y="34" textAnchor="middle" fontSize="7" fill={muted}>Exporting candidates...</text>
        </svg>
      );

    /* 38 — Error State: X circle with error card */
    case 38:
      return (
        <svg {...svgProps}>
          <rect x="60" y="12" width="200" height="72" rx="8" fill={surfAlt} stroke="#ef4444" strokeWidth="1.5" />
          {/* X circle */}
          <circle cx="160" cy="36" r="12" stroke="#ef4444" strokeWidth="2" fill="#ef4444" opacity="0.1" />
          <line x1="154" y1="30" x2="166" y2="42" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="166" y1="30" x2="154" y2="42" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          {/* Error text */}
          <rect x="100" y="56" width="120" height="4" rx="1" fill={muted} opacity="0.4" />
          {/* Retry button */}
          <rect x="128" y="66" width="64" height="14" rx="4" fill="#ef4444" opacity="0.15" stroke="#ef4444" strokeWidth="1" />
          <text x="160" y="76" textAnchor="middle" fontSize="7" fill="#ef4444">Retry</text>
        </svg>
      );

    /* 39 — Success Confirmation: check circle */
    case 39:
      return (
        <svg {...svgProps}>
          <rect x="60" y="12" width="200" height="72" rx="8" fill={surfAlt} stroke="#22c55e" strokeWidth="1.5" />
          {/* Check circle */}
          <circle cx="160" cy="38" r="14" stroke="#22c55e" strokeWidth="2" fill="#22c55e" opacity="0.1" />
          <polyline points="150,38 157,46 172,32" stroke="#22c55e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Success text */}
          <rect x="110" y="60" width="100" height="4" rx="1" fill={muted} opacity="0.4" />
          {/* Undo link */}
          <text x="160" y="76" textAnchor="middle" fontSize="7" fill={accent}>Undo?</text>
        </svg>
      );

    /* 40 — AI Thinking / Reasoning: animated thinking dots with steps */
    case 40:
      return (
        <svg {...svgProps}>
          <rect x="40" y="12" width="240" height="76" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Steps */}
          {['Searching...', 'Fetching 3 profiles...', 'Generating...'].map((label, i) => {
            const done = i < 2;
            return (
              <g key={i}>
                <circle cx="60" cy={28 + i * 22} r="4" fill={done ? accent : 'none'} stroke={done ? accent : border} strokeWidth="1.5" opacity={done ? 0.5 : 1} />
                {done && <polyline points={`57,${28 + i * 22} 59,${30 + i * 22} 63,${26 + i * 22}`} stroke={done ? accent : muted} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <text x="72" y={31 + i * 22} fontSize="7" fill={done ? accent : muted} opacity={done ? 0.7 : 0.4}>{label}</text>
              </g>
            );
          })}
          {/* Thinking dots */}
          {[0, 1, 2].map(i => (
            <circle key={i} cx={230 + i * 10} cy="72" r="2.5" fill={accent} opacity={0.3 + i * 0.2} />
          ))}
        </svg>
      );

    /* 41 — Rate Limit / Quota Warning: clock with quota bar */
    case 41:
      return (
        <svg {...svgProps}>
          {/* Clock */}
          <circle cx="100" cy="50" r="20" stroke={accent} strokeWidth="2" fill="none" />
          <line x1="100" y1="50" x2="100" y2="38" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="100" y1="50" x2="110" y2="50" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          {/* Quota bar */}
          <rect x="150" y="38" width="120" height="10" rx="5" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="150" y="38" width="100" height="10" rx="5" fill="#eab308" opacity="0.4" />
          <text x="210" y="60" textAnchor="middle" fontSize="7" fill="#eab308">80% used</text>
        </svg>
      );

    /* ===== CATEGORY H — Accessibility & Orientation (42-46) ===== */

    /* 42 — Spatial Orientation: mini layout diagram with state announcement */
    case 42:
      return (
        <svg {...svgProps}>
          {/* Mini 5-region layout */}
          <rect x="30" y="14" width="100" height="72" rx="4" fill="none" stroke={border} strokeWidth="1" />
          <rect x="30" y="14" width="24" height="52" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="56" y="14" width="48" height="52" rx="0" fill="none" stroke={accent} strokeWidth="1" />
          <rect x="106" y="14" width="24" height="52" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="30" y="68" width="100" height="18" rx="2" fill={surfAlt} stroke={accent} strokeWidth="0.5" />
          {/* Speech bubble announcement */}
          <rect x="148" y="16" width="140" height="52" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <polygon points="145,40 155,36 155,44" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <text x="158" y="32" fontSize="6" fill={primary} fontFamily="var(--font-sans)">4 responses</text>
          <text x="158" y="44" fontSize="6" fill={muted} fontFamily="var(--font-sans)">Left: 2 pinned · Right: closed</text>
          <text x="158" y="56" fontSize="6" fill={muted} fontFamily="var(--font-sans)">Prompt input focused</text>
          {/* Keyboard shortcut */}
          <rect x="178" y="74" width="80" height="14" rx="3" fill={accent} opacity="0.1" />
          <text x="218" y="84" textAnchor="middle" fontSize="6" fill={accent} fontFamily="var(--font-mono)">Ctrl + /</text>
        </svg>
      );

    /* 43 — Landmark Navigation: brackets with region labels */
    case 43:
      return (
        <svg {...svgProps}>
          {/* Regions as labeled brackets */}
          {[
            { x: 20, w: 70, label: 'Left panel' },
            { x: 100, w: 120, label: 'AI output' },
            { x: 230, w: 70, label: 'Right panel' },
          ].map((r, i) => (
            <g key={i}>
              <rect x={r.x} y="20" width={r.w} height="50" rx="4" fill={surfAlt} stroke={i === 1 ? accent : border} strokeWidth={i === 1 ? '1.5' : '1'} strokeDasharray={i === 1 ? 'none' : '4,3'} />
              <text x={r.x + r.w / 2} y="50" textAnchor="middle" fontSize="7" fill={i === 1 ? accent : muted}>{r.label}</text>
            </g>
          ))}
          {/* Bottom bar */}
          <rect x="20" y="76" width="280" height="14" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="160" y="86" textAnchor="middle" fontSize="6" fill={muted}>Control center</text>
        </svg>
      );

    /* 44 — Reading Mode: 3-column collapses to focused single column */
    case 44:
      return (
        <svg {...svgProps}>
          {/* Before: 3-column */}
          <rect x="20" y="10" width="110" height="72" rx="4" fill="none" stroke={border} strokeWidth="1" />
          <rect x="20" y="10" width="24" height="72" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" opacity="0.5" />
          <rect x="46" y="10" width="60" height="72" rx="0" fill="none" stroke={border} strokeWidth="0.5" />
          <rect x="108" y="10" width="22" height="72" rx="2" fill={surfAlt} stroke={border} strokeWidth="0.5" opacity="0.5" />
          <text x="76" y="50" textAnchor="middle" fontSize="6" fill={muted}>3-col</text>
          {/* Arrow */}
          <text x="148" y="50" textAnchor="middle" fontSize="12" fill={accent}>→</text>
          {/* After: single focused column */}
          <rect x="174" y="10" width="120" height="72" rx="4" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {[0,1,2,3,4].map(i => (
            <rect key={i} x="190" y={22 + i * 12} width={88 - (i % 2) * 16} height="4" rx="1" fill={accent} opacity={0.25 - i * 0.03} />
          ))}
          <text x="234" y="94" textAnchor="middle" fontSize="6" fill={accent}>Focused reading</text>
        </svg>
      );

    /* 45 — Focus Indicator: element with visible focus ring */
    case 45:
      return (
        <svg {...svgProps}>
          {/* Button without focus */}
          <rect x="40" y="36" width="80" height="28" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="56" y="47" width="48" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Button with focus ring */}
          <rect x="180" y="36" width="80" height="28" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          <rect x="176" y="32" width="88" height="36" rx="9" stroke={accent} strokeWidth="2" strokeDasharray="none" fill="none" opacity="0.5" />
          <rect x="196" y="47" width="48" height="4" rx="1" fill={accent} opacity="0.5" />
        </svg>
      );

    /* 46 — Reduced Motion: motion toggle icon */
    case 46:
      return (
        <svg {...svgProps}>
          {/* Motion waves (crossed out) */}
          <path d="M110 30 C120 20, 120 60, 110 50" stroke={muted} strokeWidth="1.5" fill="none" />
          <path d="M120 26 C134 16, 134 64, 120 54" stroke={muted} strokeWidth="1.5" fill="none" />
          <path d="M130 22 C148 10, 148 70, 130 58" stroke={muted} strokeWidth="1.5" fill="none" />
          {/* Strike-through */}
          <line x1="100" y1="60" x2="150" y2="20" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Label */}
          <text x="200" y="44" textAnchor="middle" fontSize="8" fill={muted}>prefers-</text>
          <text x="200" y="56" textAnchor="middle" fontSize="8" fill={accent}>reduced-motion</text>
        </svg>
      );

    /* ===== CATEGORY I — Settings & Preferences (47-50) ===== */

    /* 47 — User Preferences Panel: panel with toggles */
    case 47:
      return (
        <svg {...svgProps}>
          <rect x="60" y="8" width="200" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="160" y="22" textAnchor="middle" fontSize="8" fill={primary} fontWeight="600">Preferences</text>
          {[0, 1, 2].map(i => {
            const y = 32 + i * 20;
            const on = i !== 1;
            return (
              <g key={i}>
                <rect x="76" y={y} width="100" height="4" rx="1" fill={muted} opacity="0.4" />
                <rect x="210" y={y - 3} width="24" height="12" rx="6" fill={on ? accent : border} opacity={on ? 0.4 : 0.2} />
                <circle cx={on ? 228 : 216} cy={y + 3} r="4.5" fill={on ? accent : muted} opacity={on ? 0.8 : 0.4} />
              </g>
            );
          })}
        </svg>
      );

    /* 48 — Theme Toggle: sun and moon */
    case 48:
      return (
        <svg {...svgProps}>
          {/* Sun */}
          <circle cx="110" cy="50" r="14" fill={accent} opacity="0.2" stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
            const angle = (i * 45) * Math.PI / 180;
            const x1 = 110 + Math.cos(angle) * 20;
            const y1 = 50 + Math.sin(angle) * 20;
            const x2 = 110 + Math.cos(angle) * 24;
            const y2 = 50 + Math.sin(angle) * 24;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="1.5" strokeLinecap="round" />;
          })}
          {/* Divider */}
          <line x1="160" y1="30" x2="160" y2="70" stroke={border} strokeWidth="1" />
          {/* Moon */}
          <circle cx="210" cy="50" r="14" fill={primary} opacity="0.2" stroke={primary} strokeWidth="1.5" />
          <circle cx="220" cy="42" r="12" fill={surfAlt} />
        </svg>
      );

    /* 49 — Notification Preferences: bell with settings */
    case 49:
      return (
        <svg {...svgProps}>
          {/* Bell */}
          <path d="M150 24 C150 16, 170 16, 170 24 L172 44 L148 44 Z" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.15" />
          <circle cx="160" cy="48" r="3" fill={accent} opacity="0.4" />
          <line x1="146" y1="44" x2="174" y2="44" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          {/* Settings toggles */}
          {[0, 1, 2].map(i => {
            const y = 58 + i * 14;
            const on = i !== 2;
            return (
              <g key={i}>
                <rect x="100" y={y} width="50" height="3" rx="1" fill={muted} opacity="0.3" />
                <rect x="200" y={y - 2} width="20" height="8" rx="4" fill={on ? accent : border} opacity={on ? 0.4 : 0.2} />
                <circle cx={on ? 216 : 204} cy={y + 2} r="3" fill={on ? accent : muted} opacity={on ? 0.8 : 0.4} />
              </g>
            );
          })}
        </svg>
      );

    /* 50 — AI Behavior Settings: slider controls */
    case 50:
      return (
        <svg {...svgProps}>
          <rect x="60" y="8" width="200" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="160" y="22" textAnchor="middle" fontSize="7" fill={primary} fontWeight="600">AI Behavior</text>
          {['Verbosity', 'Format', 'Transparency'].map((label, i) => {
            const y = 34 + i * 20;
            const pos = [0.7, 0.4, 0.9][i];
            return (
              <g key={i}>
                <text x="76" y={y + 3} fontSize="6" fill={muted}>{label}</text>
                <rect x="140" y={y} width="100" height="4" rx="2" fill={border} opacity="0.3" />
                <rect x="140" y={y} width={100 * pos} height="4" rx="2" fill={accent} opacity="0.4" />
                <circle cx={140 + 100 * pos} cy={y + 2} r="5" fill={accent} opacity="0.7" stroke={accent} strokeWidth="1" />
              </g>
            );
          })}
        </svg>
      );

    /* ===== CATEGORY J — AI-Native (51-55) ===== */

    /* 51 — Prompt Suggestion: search dropdown vs AI suggestion */
    case 51:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: search dropdown */}
          <rect x="12" y="22" width="130" height="16" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          <text x="24" y="33" fontSize="7" fill={muted}>Search...</text>
          <rect x="12" y="40" width="130" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {[0, 1, 2].map(i => (
            <rect key={i} x="20" y={46 + i * 12} width={80 + i * 10} height="4" rx="1" fill={muted} opacity="0.3" />
          ))}
          {/* Right: AI suggestion dropdown */}
          <rect x="170" y="22" width="138" height="16" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <text x="182" y="33" fontSize="7" fill={muted}>Ask AI...</text>
          <rect x="170" y="40" width="138" height="44" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" opacity="0.8" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <circle cx="182" cy={50 + i * 14} r="2.5" fill={accent} opacity={0.7 - i * 0.2} />
              <rect x="190" y={48 + i * 14} width={90 - i * 12} height="4" rx="1" fill={accent} opacity={0.4 - i * 0.1} />
            </g>
          ))}
        </svg>
      );

    /* 52 — Follow-Up Chips: dead end vs chips below response */
    case 52:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: dead end — response block, nothing below */}
          <rect x="16" y="22" width="120" height="40" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="24" y="30" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="24" y="38" width="96" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="24" y="46" width="60" height="4" rx="1" fill={muted} opacity="0.3" />
          <text x="76" y="80" textAnchor="middle" fontSize="7" fill={border}>...</text>
          {/* Right: chips below response */}
          <rect x="176" y="22" width="128" height="30" rx="4" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="184" y="30" width="80" height="3" rx="1" fill={muted} opacity="0.4" />
          <rect x="184" y="37" width="96" height="3" rx="1" fill={muted} opacity="0.3" />
          {/* Chips */}
          <rect x="176" y="58" width="50" height="16" rx="8" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <rect x="232" y="58" width="60" height="16" rx="8" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <rect x="176" y="78" width="56" height="16" rx="8" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
        </svg>
      );

    /* 53 — Confidence: three cards with green/yellow/red indicators */
    case 53:
      return (
        <svg {...svgProps}>
          {[0, 1, 2].map(i => {
            const x = 16 + i * 100;
            const colors = ['#22c55e', '#eab308', '#ef4444'];
            return (
              <g key={i}>
                <rect x={x} y="20" width="88" height="56" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
                <rect x={x + 8} y="30" width="50" height="4" rx="1" fill={muted} opacity="0.4" />
                <rect x={x + 8} y="38" width="68" height="4" rx="1" fill={muted} opacity="0.3" />
                {/* Confidence indicator */}
                <circle cx={x + 74} cy="62" r="5" fill={colors[i]} opacity="0.7" />
                <rect x={x + 8} y="58" width="50" height="4" rx="1" fill={colors[i]} opacity="0.2" />
              </g>
            );
          })}
        </svg>
      );

    /* 54 — Source Attribution: numbered superscripts with citations */
    case 54:
      return (
        <svg {...svgProps}>
          <rect x="40" y="10" width="240" height="50" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          {/* Text with superscript citations */}
          <rect x="56" y="22" width="100" height="4" rx="1" fill={muted} opacity="0.4" />
          <text x="162" y="24" fontSize="6" fill={accent} fontWeight="bold">1</text>
          <rect x="56" y="32" width="140" height="4" rx="1" fill={muted} opacity="0.3" />
          <text x="202" y="34" fontSize="6" fill={accent} fontWeight="bold">2</text>
          <rect x="56" y="42" width="80" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Sources panel */}
          <rect x="40" y="64" width="240" height="28" rx="4" fill={surfAlt} stroke={accent} strokeWidth="0.5" opacity="0.8" />
          <text x="52" y="76" fontSize="6" fill={accent} fontWeight="bold">1</text>
          <rect x="62" y="72" width="100" height="3" rx="1" fill={muted} opacity="0.3" />
          <text x="52" y="86" fontSize="6" fill={accent} fontWeight="bold">2</text>
          <rect x="62" y="82" width="80" height="3" rx="1" fill={muted} opacity="0.3" />
        </svg>
      );

    /* 55 — Clarifying Question: question bubble with option chips */
    case 55:
      return (
        <svg {...svgProps}>
          {/* Question bubble */}
          <rect x="40" y="8" width="240" height="36" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <text x="60" y="22" fontSize="7" fill={primary}>Which did you mean?</text>
          <rect x="60" y="28" width="160" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Option chips */}
          <rect x="60" y="52" width="80" height="18" rx="9" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <text x="100" y="64" textAnchor="middle" fontSize="7" fill={accent}>Option A</text>
          <rect x="150" y="52" width="80" height="18" rx="9" fill={accent} opacity="0.15" stroke={accent} strokeWidth="0.8" />
          <text x="190" y="64" textAnchor="middle" fontSize="7" fill={accent}>Option B</text>
          {/* Free text */}
          <rect x="60" y="78" width="170" height="14" rx="7" stroke={border} strokeWidth="1" fill="none" />
          <text x="72" y="88" fontSize="6" fill={muted}>Or type your own...</text>
        </svg>
      );

    /* ===== CATEGORY K — Trust & Safety (56-60) ===== */

    /* 56 — Sensitive Action: generic confirm vs detailed confirmation */
    case 56:
      return (
        <svg {...svgProps}>
          {divider}{labels}
          {/* Left: "Are you sure?" */}
          <rect x="16" y="24" width="120" height="52" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <text x="76" y="46" textAnchor="middle" fontSize="8" fill={muted}>Are you sure?</text>
          <rect x="32" y="54" width="36" height="14" rx="3" fill={border} opacity="0.3" />
          <text x="50" y="64" textAnchor="middle" fontSize="7" fill={muted}>No</text>
          <rect x="76" y="54" width="36" height="14" rx="3" fill={accent} opacity="0.5" />
          <text x="94" y="64" textAnchor="middle" fontSize="7" fill="white">Yes</text>
          {/* Right: detailed confirmation */}
          <rect x="176" y="20" width="128" height="64" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <rect x="186" y="28" width="80" height="4" rx="1" fill={primary} opacity="0.5" />
          <rect x="186" y="36" width="108" height="3" rx="1" fill={muted} opacity="0.4" />
          <rect x="186" y="42" width="96" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="186" y="48" width="100" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="186" y="60" width="48" height="16" rx="4" fill={accent} opacity="0.6" />
          <text x="210" y="72" textAnchor="middle" fontSize="7" fill="white">Confirm</text>
          <rect x="240" y="60" width="48" height="16" rx="4" stroke={border} strokeWidth="1" fill="none" />
          <text x="264" y="72" textAnchor="middle" fontSize="7" fill={muted}>Cancel</text>
        </svg>
      );

    /* 57 — Audit Log: list with timestamps */
    case 57:
      return (
        <svg {...svgProps}>
          <rect x="40" y="8" width="240" height="84" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <text x="160" y="22" textAnchor="middle" fontSize="7" fill={primary} fontWeight="600">Audit Log</text>
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <text x="56" y={38 + i * 16} fontSize="6" fill={muted} opacity="0.5">{['14:12', '14:10', '13:55', '13:40'][i]}</text>
              <rect x="90" y={33 + i * 16} width={120 - i * 10} height="4" rx="1" fill={i === 0 ? accent : muted} opacity={i === 0 ? 0.5 : 0.3} />
              <circle cx="260" cy={36 + i * 16} r="3" fill={i === 0 ? accent : border} opacity={i === 0 ? 0.5 : 0.2} />
            </g>
          ))}
        </svg>
      );

    /* 58 — Data Permission: lock/unlock indicator */
    case 58:
      return (
        <svg {...svgProps}>
          {/* Locked */}
          <rect x="66" y="44" width="28" height="22" rx="4" fill={muted} opacity="0.15" stroke={muted} strokeWidth="1.5" />
          <path d="M72 44 L72 36 C72 28, 88 28, 88 36 L88 44" stroke={muted} strokeWidth="1.5" fill="none" />
          <circle cx="80" cy="54" r="2" fill={muted} />
          <text x="80" y="80" textAnchor="middle" fontSize="7" fill={muted}>Read</text>
          {/* Unlocked */}
          <rect x="206" y="44" width="28" height="22" rx="4" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1.5" />
          <path d="M212 44 L212 36 C212 28, 228 28, 228 36 L228 32" stroke={accent} strokeWidth="1.5" fill="none" />
          <circle cx="220" cy="54" r="2" fill={accent} />
          <text x="220" y="80" textAnchor="middle" fontSize="7" fill={accent}>Read+Write</text>
          {/* Divider */}
          <line x1="160" y1="24" x2="160" y2="76" stroke={border} strokeWidth="0.5" strokeDasharray="3,3" />
        </svg>
      );

    /* 59 — Hallucination: warning badge on response card */
    case 59:
      return (
        <svg {...svgProps}>
          <rect x="40" y="16" width="240" height="64" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="52" y="28" width="140" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="52" y="36" width="180" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="52" y="44" width="160" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Warning badge */}
          <g transform="translate(232, 52)">
            <rect x="0" y="0" width="36" height="18" rx="9" fill="#eab308" opacity="0.2" stroke="#eab308" strokeWidth="1" />
            <text x="18" y="13" textAnchor="middle" fontSize="8" fill="#eab308" fontWeight="bold">!!</text>
          </g>
          {/* Warning triangle overlay */}
          <g transform="translate(252, 8)">
            <polygon points="10,0 20,18 0,18" fill="#eab308" opacity="0.8" />
            <text x="10" y="16" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">!</text>
          </g>
        </svg>
      );

    /* 60 — Consent Gate: checkbox list with confirm */
    case 60:
      return (
        <svg {...svgProps}>
          <rect x="60" y="8" width="200" height="84" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" />
          <text x="160" y="22" textAnchor="middle" fontSize="7" fill={primary} fontWeight="600">Consent Required</text>
          {[0, 1, 2].map(i => {
            const y = 30 + i * 16;
            const checked = i < 2;
            return (
              <g key={i}>
                <rect x="76" y={y} width="12" height="12" rx="2" fill={checked ? accent : 'none'} opacity={checked ? 0.2 : 1} stroke={checked ? accent : border} strokeWidth="1" />
                {checked && <polyline points={`79,${y + 6} 81,${y + 9} 85,${y + 3}`} stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />}
                <rect x="96" y={y + 3} width={80 + i * 10} height="4" rx="1" fill={muted} opacity="0.4" />
              </g>
            );
          })}
          {/* Confirm button */}
          <rect x="120" y="76" width="80" height="14" rx="4" fill={accent} opacity="0.5" />
          <text x="160" y="86" textAnchor="middle" fontSize="7" fill="white">Confirm</text>
        </svg>
      );

    /* ===== CATEGORY L — Multimodal Input (61-64) ===== */

    /* 61 — Voice Input: waveform visualization */
    case 61:
      return (
        <svg {...svgProps}>
          <rect x="20" y="20" width="280" height="56" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Microphone icon */}
          <rect x="34" y="34" width="10" height="18" rx="5" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M30 50 C30 56, 48 56, 48 50" stroke={accent} strokeWidth="1" fill="none" />
          <line x1="39" y1="56" x2="39" y2="62" stroke={accent} strokeWidth="1" />
          {/* Waveform bars */}
          {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i => {
            const h = [8, 16, 24, 18, 28, 14, 22, 10, 26, 20, 12, 24, 16, 28, 14, 8][i];
            const x = 64 + i * 14;
            return <rect key={i} x={x} y={48 - h / 2} width="6" height={h} rx="3" fill={accent} opacity={0.3 + (h / 28) * 0.5} />;
          })}
        </svg>
      );

    /* 62 — Image Upload as Prompt Context: image icon with upload arrow */
    case 62:
      return (
        <svg {...svgProps}>
          {/* Image frame */}
          <rect x="80" y="14" width="80" height="60" rx="6" stroke={accent} strokeWidth="1.5" fill={surfAlt} />
          {/* Mountain/landscape icon */}
          <polygon points="90,60 110,38 125,52 135,42 150,60" stroke={accent} strokeWidth="1" fill={accent} opacity="0.15" />
          <circle cx="100" cy="30" r="6" fill={accent} opacity="0.3" />
          {/* Upload arrow */}
          <line x1="200" y1="64" x2="200" y2="30" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <polyline points="190,40 200,28 210,40" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Prompt bar hint */}
          <rect x="80" y="80" width="160" height="12" rx="6" fill={surfAlt} stroke={border} strokeWidth="0.5" />
        </svg>
      );

    /* 63 — Screen Region Reference: crosshair on screen */
    case 63:
      return (
        <svg {...svgProps}>
          {/* Screen */}
          <rect x="60" y="10" width="200" height="70" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Content blocks */}
          <rect x="76" y="22" width="80" height="20" rx="3" fill={muted} opacity="0.1" stroke={border} strokeWidth="0.5" />
          <rect x="168" y="22" width="76" height="20" rx="3" fill={muted} opacity="0.1" stroke={border} strokeWidth="0.5" />
          <rect x="76" y="50" width="168" height="20" rx="3" fill={muted} opacity="0.1" stroke={border} strokeWidth="0.5" />
          {/* Crosshair */}
          <line x1="160" y1="28" x2="160" y2="48" stroke={accent} strokeWidth="1.5" />
          <line x1="150" y1="38" x2="170" y2="38" stroke={accent} strokeWidth="1.5" />
          <circle cx="160" cy="38" r="8" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.1" />
          {/* Selection highlight */}
          <rect x="146" y="22" width="30" height="20" rx="2" stroke={accent} strokeWidth="1.5" fill={accent} opacity="0.08" strokeDasharray="3,2" />
        </svg>
      );

    /* 64 — Drag to Prompt: card dragged to input bar */
    case 64:
      return (
        <svg {...svgProps}>
          {/* Card being dragged */}
          <rect x="60" y="10" width="80" height="36" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1.5" opacity="0.8" />
          <rect x="72" y="20" width="50" height="4" rx="1" fill={accent} opacity="0.4" />
          <rect x="72" y="28" width="40" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Drag arrow */}
          <path d="M120 50 C140 60, 150 70, 160 76" stroke={accent} strokeWidth="1.5" fill="none" strokeDasharray="4,3" />
          <polyline points="156,72 162,78 154,78" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Prompt bar */}
          <rect x="80" y="76" width="200" height="16" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {/* Reference chip in prompt */}
          <rect x="90" y="79" width="50" height="10" rx="5" fill={accent} opacity="0.2" stroke={accent} strokeWidth="0.5" />
          <text x="115" y="87" textAnchor="middle" fontSize="5" fill={accent}>Maria S.</text>
        </svg>
      );

    /* ===== CATEGORY M — Mobile (65-71) ===== */

    /* 65 — Swipe to Dismiss: card with arrow gesture */
    case 65:
      return (
        <svg {...svgProps}>
          {/* Card */}
          <rect x="80" y="20" width="160" height="40" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="96" y="32" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="96" y="42" width="60" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Swipe arrow */}
          <line x1="240" y1="40" x2="280" y2="40" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <polyline points="272,34 282,40 272,46" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Ghost card fading */}
          <rect x="130" y="20" width="160" height="40" rx="6" stroke={accent} strokeWidth="0.5" fill="none" opacity="0.2" strokeDasharray="4,3" />
          {/* Dismiss label */}
          <text x="160" y="78" textAnchor="middle" fontSize="7" fill={muted}>Swipe to dismiss</text>
        </svg>
      );

    /* 66 — Long Press Context Menu: card with action sheet */
    case 66:
      return (
        <svg {...svgProps}>
          {/* Card */}
          <rect x="80" y="8" width="160" height="30" rx="6" fill={surfAlt} stroke={border} strokeWidth="1" />
          <rect x="96" y="18" width="80" height="4" rx="1" fill={muted} opacity="0.4" />
          <rect x="96" y="26" width="60" height="4" rx="1" fill={muted} opacity="0.3" />
          {/* Long press indicator */}
          <circle cx="260" cy="23" r="6" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <circle cx="260" cy="23" r="2" fill={accent} opacity="0.4" />
          {/* Action sheet below */}
          <rect x="80" y="44" width="160" height="48" rx="6" fill={surfAlt} stroke={accent} strokeWidth="1" />
          {['Pin', 'Share', 'Delete'].map((label, i) => (
            <g key={i}>
              <rect x="88" y={50 + i * 14} width="144" height="10" rx="3" fill={i === 0 ? accent : 'none'} opacity={i === 0 ? 0.1 : 1} />
              <text x="160" y={58 + i * 14} textAnchor="middle" fontSize="7" fill={i === 2 ? '#ef4444' : (i === 0 ? accent : muted)}>{label}</text>
            </g>
          ))}
        </svg>
      );

    /* 67 — Bottom Sheet Snap Points: panel with three snap lines */
    case 67:
      return (
        <svg {...svgProps}>
          {/* Phone frame */}
          <rect x="100" y="4" width="120" height="92" rx="8" fill={surfAlt} stroke={border} strokeWidth="1" />
          {/* Bottom sheet */}
          <rect x="100" y="40" width="120" height="56" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1.5" />
          {/* Handle */}
          <rect x="148" y="44" width="24" height="3" rx="1.5" fill={accent} opacity="0.4" />
          {/* Content lines */}
          <rect x="116" y="54" width="80" height="4" rx="1" fill={muted} opacity="0.3" />
          <rect x="116" y="64" width="60" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="116" y="74" width="70" height="4" rx="1" fill={muted} opacity="0.2" />
          {/* Snap indicators */}
          {[36, 56, 80].map((y, i) => (
            <line key={i} x1="226" y1={y} x2="240" y2={y} stroke={accent} strokeWidth="1" opacity={0.3 + i * 0.2} strokeDasharray="2,2" />
          ))}
        </svg>
      );

    /* 68 — Pull to Refresh: phone with pull-down gesture */
    case 68:
      return (
        <svg {...svgProps}>
          {/* Phone frame */}
          <rect x="120" y="4" width="80" height="92" rx="8" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="146" y="84" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />
          {/* Pull arrow on screen */}
          <line x1="160" y1="16" x2="160" y2="36" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <polyline points="153,30 160,38 167,30" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Refresh circle */}
          <path d="M150 46 A12 12 0 1 1 170 46" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polyline points="170,41 170,48 164,48" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Content lines below */}
          <rect x="132" y="62" width="56" height="4" rx="1" fill={muted} opacity="0.2" />
          <rect x="136" y="72" width="48" height="4" rx="1" fill={muted} opacity="0.15" />
        </svg>
      );

    /* 69 — Haptic Feedback: phone with pin action and pulse rings */
    case 69:
      return (
        <svg {...svgProps}>
          {/* Phone */}
          <rect x="120" y="8" width="80" height="84" rx="8" fill={surfAlt} stroke={border} strokeWidth="1.5" />
          <rect x="146" y="78" width="28" height="3" rx="1.5" fill={border} opacity="0.3" />
          {/* Card on screen with pin button */}
          <rect x="130" y="20" width="60" height="32" rx="3" fill="white" stroke={accent} strokeWidth="0.8" />
          <rect x="136" y="26" width="30" height="4" rx="1" fill={accent} opacity="0.2" />
          <rect x="136" y="34" width="40" height="3" rx="1" fill={muted} opacity="0.15" />
          {/* Pin button highlighted */}
          <rect x="170" y="40" width="16" height="8" rx="4" fill={accent} />
          <text x="178" y="47" textAnchor="middle" fontSize="4" fill="white">Pin</text>
          {/* Pulse rings from the pin tap */}
          <circle cx="178" cy="44" r="14" stroke={accent} strokeWidth="1" fill="none" opacity="0.3" />
          <circle cx="178" cy="44" r="22" stroke={accent} strokeWidth="0.8" fill="none" opacity="0.15" />
          {/* Vibration lines */}
          <path d="M112 32 C108 40, 108 52, 112 60" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M104 26 C98 38, 98 54, 104 66" stroke={accent} strokeWidth="1" fill="none" opacity="0.4" strokeLinecap="round" />
          <path d="M208 32 C212 40, 212 52, 208 60" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M216 26 C222 38, 222 54, 216 66" stroke={accent} strokeWidth="1" fill="none" opacity="0.4" strokeLinecap="round" />
        </svg>
      );

    /* 70 — Offline Mode: cloud with X and cached data */
    case 70:
      return (
        <svg {...svgProps}>
          {/* Cloud shape */}
          <path d="M110 50 C90 50, 85 35, 100 30 C100 18, 120 14, 130 24 C140 16, 160 18, 160 30 C175 30, 175 50, 160 50 Z" stroke={muted} strokeWidth="1.5" fill={surfAlt} />
          {/* X on cloud */}
          <line x1="125" y1="32" x2="145" y2="46" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="145" y1="32" x2="125" y2="46" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          {/* Cached data lines */}
          <rect x="190" y="22" width="80" height="10" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="196" y="25" width="40" height="3" rx="1" fill={muted} opacity="0.3" />
          <rect x="190" y="38" width="80" height="10" rx="3" fill={surfAlt} stroke={border} strokeWidth="0.5" />
          <rect x="196" y="41" width="50" height="3" rx="1" fill={muted} opacity="0.3" />
          {/* Cached label */}
          <text x="230" y="62" textAnchor="middle" fontSize="6" fill={muted}>Cached</text>
          {/* Offline label */}
          <text x="135" y="66" textAnchor="middle" fontSize="7" fill="#ef4444">Offline</text>
        </svg>
      );

    /* 71 — Live Voice: voice + vision session indicator */
    case 71:
      return (
        <svg {...svgProps}>
          <rect x="40" y="14" width="240" height="68" rx="8" fill={surfAlt} stroke={accent} strokeWidth="1" opacity="0.8" />
          {/* Microphone */}
          <rect x="60" y="32" width="12" height="22" rx="6" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M54 50 C54 58, 78 58, 78 50" stroke={accent} strokeWidth="1" fill="none" />
          {/* Plus */}
          <text x="96" y="50" fontSize="14" fill={muted}>+</text>
          {/* Eye / vision */}
          <ellipse cx="130" cy="46" rx="16" ry="10" stroke={primary} strokeWidth="1.5" fill="none" />
          <circle cx="130" cy="46" r="5" fill={primary} opacity="0.3" stroke={primary} strokeWidth="1" />
          {/* Session indicator */}
          <rect x="170" y="34" width="90" height="24" rx="12" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
          <circle cx="184" cy="46" r="4" fill="#22c55e" />
          <text x="196" y="50" fontSize="8" fill={accent}>Live session</text>
        </svg>
      );

    default:
      return null;
  }
}


/* ---------------------------------------------------------------------------
 * Pattern Card — individual expandable pattern
 * -------------------------------------------------------------------------*/
function PatternCard({ pattern, isOpen, onToggle }: { pattern: Pattern; isOpen: boolean; onToggle: () => void }) {
  return (
    <div class="border border-[var(--color-border)] rounded-lg overflow-hidden">
      <h3 class="m-0">
        <button
          onClick={onToggle}
          class="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-[var(--color-surface-alt)] transition-colors"
          aria-expanded={isOpen}
        >
          <div class="flex items-center gap-3 min-w-0">
            <span class="shrink-0 text-xs font-mono text-[var(--color-text-muted)] w-6 text-right">{pattern.number}</span>
            <span class="font-medium text-[var(--color-primary)] truncate text-base">{pattern.name}</span>
          </div>
          <span class="shrink-0 text-xs px-2 py-0.5 rounded-full bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]">
            {pattern.categoryName}
          </span>
        </button>
      </h3>

      {isOpen && (
        <div class="px-5 pb-5 pt-3 border-t border-[var(--color-border)] space-y-4 text-sm">
          {/* Pattern illustration (only for slide-matched patterns) */}
          <PatternIllustrationBlock patternNumber={pattern.number} />

          {pattern.traditional && (
            <div>
              <h4 class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">How it works today</h4>
              <p class="text-[var(--color-text)]">{pattern.traditional}</p>
            </div>
          )}
          {pattern.friction && (
            <div>
              <h4 class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">What is awkward about it</h4>
              <p class="text-[var(--color-text)]">{pattern.friction}</p>
            </div>
          )}
          {pattern.newModel && (
            <div>
              <h4 class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">How it works in the new model</h4>
              <p class="text-[var(--color-text)]">{pattern.newModel}</p>
            </div>
          )}
          {pattern.accessibility && (
            <div>
              <h4 class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">Accessibility</h4>
              <p class="text-[var(--color-text)]">{pattern.accessibility}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* Wrapper that only renders if there is an illustration */
function PatternIllustrationBlock({ patternNumber }: { patternNumber: number }) {
  const illustration = PatternIllustration({ patternNumber });
  if (!illustration) return null;
  return (
    <div class="py-3 flex justify-center opacity-70 hover:opacity-100 transition-opacity">
      <div class="w-full max-w-md">
        {illustration}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Main Catalog
 * -------------------------------------------------------------------------*/
export default function PatternCatalog() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [openPatterns, setOpenPatterns] = useState<Set<number>>(new Set());

  const filtered = useMemo(() => {
    let result = patterns;
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.traditional.toLowerCase().includes(q) ||
        p.newModel.toLowerCase().includes(q) ||
        p.accessibility.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, activeCategory]);

  function togglePattern(num: number) {
    setOpenPatterns(prev => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  }

  function expandAll() {
    setOpenPatterns(new Set(filtered.map(p => p.number)));
  }

  function collapseAll() {
    setOpenPatterns(new Set());
  }

  return (
    <div>
      {/* Search */}
      <div class="mb-4">
        <label for="pattern-search" class="sr-only">Search patterns</label>
        <input
          id="pattern-search"
          type="search"
          placeholder="Search by name or keyword..."
          value={search}
          onInput={(e) => setSearch((e.target as HTMLInputElement).value)}
          class="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2"
        />
      </div>

      {/* Category filters */}
      <div class="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          onClick={() => setActiveCategory(null)}
          class={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
            !activeCategory
              ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
              : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]'
          }`}
        >
          All ({patterns.length})
        </button>
        {categories.map(cat => {
          const count = patterns.filter(p => p.category === cat.key).length;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(activeCategory === cat.key ? null : cat.key)}
              class={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                activeCategory === cat.key
                  ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                  : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Category illustration banner — shown when a category is active */}
      {activeCategory && (
        <div class="mb-4 flex justify-center py-3 rounded-lg bg-[var(--color-surface-alt)] border border-[var(--color-border)] opacity-60">
          <CategoryIllustration categoryKey={activeCategory} />
        </div>
      )}

      {/* Controls */}
      <div class="mb-4 flex items-center justify-between text-sm">
        <p class="text-[var(--color-text-muted)]" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'pattern' : 'patterns'}
          {activeCategory && ` in ${categories.find(c => c.key === activeCategory)?.label}`}
          {search && ` matching "${search}"`}
        </p>
        <div class="flex gap-2">
          <button
            onClick={expandAll}
            class="text-[var(--color-accent)] hover:underline"
          >
            Expand all
          </button>
          <span class="text-[var(--color-border)]">|</span>
          <button
            onClick={collapseAll}
            class="text-[var(--color-accent)] hover:underline"
          >
            Collapse all
          </button>
        </div>
      </div>

      {/* Pattern list — grouped by category with semantic headings */}
      <div class="space-y-10">
        {(() => {
          if (filtered.length === 0) {
            return (
              <p class="text-center py-12 text-[var(--color-text-muted)]">
                No patterns match your search. Try different keywords or clear the filter.
              </p>
            );
          }

          // Group filtered patterns by category, preserving order
          const grouped: { key: string; label: string; items: Pattern[] }[] = [];
          const seen = new Set<string>();
          for (const p of filtered) {
            if (!seen.has(p.category)) {
              seen.add(p.category);
              grouped.push({
                key: p.category,
                label: p.categoryName,
                items: filtered.filter(x => x.category === p.category),
              });
            }
          }

          return grouped.map(group => (
            <section key={group.key} aria-labelledby={`cat-${group.key}`}>
              <h2
                id={`cat-${group.key}`}
                class="text-lg font-bold text-[var(--color-primary)] mb-1"
              >
                {group.label}
              </h2>
              <p class="text-sm text-[var(--color-text-muted)] mb-4">
                {group.items.length} {group.items.length === 1 ? 'pattern' : 'patterns'}
              </p>
              <div class="space-y-3">
                {group.items.map(pattern => (
                  <PatternCard
                    key={pattern.number}
                    pattern={pattern}
                    isOpen={openPatterns.has(pattern.number)}
                    onToggle={() => togglePattern(pattern.number)}
                  />
                ))}
              </div>
            </section>
          ));
        })()}
      </div>
    </div>
  );
}
