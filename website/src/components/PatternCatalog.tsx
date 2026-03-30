import { useState, useMemo } from 'preact/hooks';
import data from '../data/patterns.json';
import { PatternIllustration } from './PatternIllustrations';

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

/* PatternIllustration extracted to PatternIllustrations.tsx */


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
    <div class="py-3 flex justify-center opacity-80 hover:opacity-100 transition-opacity">
      <div class="w-full max-w-2xl">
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
