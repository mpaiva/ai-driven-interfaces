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

function PatternCard({ pattern, isOpen, onToggle }: { pattern: Pattern; isOpen: boolean; onToggle: () => void }) {
  return (
    <div class="border border-[var(--color-border)] rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        class="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-[var(--color-surface-alt)] transition-colors"
        aria-expanded={isOpen}
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="shrink-0 text-xs font-mono text-[var(--color-text-muted)] w-6 text-right">{pattern.number}</span>
          <span class="font-medium text-[var(--color-primary)] truncate">{pattern.name}</span>
        </div>
        <span class="shrink-0 text-xs px-2 py-0.5 rounded-full bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]">
          {pattern.categoryName}
        </span>
      </button>

      {isOpen && (
        <div class="px-4 pb-4 pt-1 border-t border-[var(--color-border)] space-y-3 text-sm">
          {pattern.traditional && (
            <div>
              <p class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">How it works today</p>
              <p class="text-[var(--color-text)]">{pattern.traditional}</p>
            </div>
          )}
          {pattern.friction && (
            <div>
              <p class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">What is awkward about it</p>
              <p class="text-[var(--color-text)]">{pattern.friction}</p>
            </div>
          )}
          {pattern.newModel && (
            <div>
              <p class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">How it works in the new model</p>
              <p class="text-[var(--color-text)]">{pattern.newModel}</p>
            </div>
          )}
          {pattern.accessibility && (
            <div>
              <p class="font-semibold text-[var(--color-primary)] text-xs uppercase tracking-wider mb-1">Accessibility</p>
              <p class="text-[var(--color-text)]">{pattern.accessibility}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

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

      {/* Pattern list */}
      <div class="space-y-2">
        {filtered.map(pattern => (
          <PatternCard
            key={pattern.number}
            pattern={pattern}
            isOpen={openPatterns.has(pattern.number)}
            onToggle={() => togglePattern(pattern.number)}
          />
        ))}
        {filtered.length === 0 && (
          <p class="text-center py-12 text-[var(--color-text-muted)]">
            No patterns match your search. Try different keywords or clear the filter.
          </p>
        )}
      </div>
    </div>
  );
}
