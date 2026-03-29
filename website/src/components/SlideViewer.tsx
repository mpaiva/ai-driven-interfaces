import { useState, useEffect, useCallback } from 'preact/hooks';

interface Slide {
  order: number;
  title: string;
  content: string;
}

interface Props {
  slides: Slide[];
}

function SlideIllustration({ order }: { order: number }) {
  const shared = {
    bg: 'var(--color-surface-alt)',
    border: 'var(--color-border)',
    accent: 'var(--color-accent)',
    muted: 'var(--color-text-muted)',
    text: 'var(--color-primary)',
  };

  const illustrations: Record<number, () => preact.JSX.Element> = {
    0: () => (
      // Cover: simple centered prompt bar
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="80" y="100" width="240" height="36" rx="18" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="200" y="122" text-anchor="middle" fill={shared.muted} font-size="12" font-family="var(--font-sans)">What do you need?</text>
        <circle cx="300" cy="118" r="10" fill={shared.accent} />
        <path d="M296 118 L304 118 M300 114 L300 122" stroke="white" stroke-width="2" />
      </svg>
    ),
    1: () => (
      // Traditional layout: banner, nav, main, footer
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="40" y="16" width="320" height="208" rx="4" fill="none" stroke={shared.border} stroke-width="1.5" />
        <rect x="40" y="16" width="320" height="32" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="56" y="37" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Logo</text>
        <rect x="40" y="52" width="320" height="20" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="200" y="66" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Home &nbsp; Products &nbsp; About &nbsp; Contact</text>
        <rect x="52" y="84" width="296" height="104" rx="2" fill="none" stroke={shared.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="200" y="140" text-anchor="middle" fill={shared.muted} font-size="11" font-family="var(--font-sans)">Main content</text>
        <rect x="40" y="196" width="320" height="28" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="200" y="214" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Footer &copy; 2025</text>
        <text x="200" y="10" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Same layout since 1995</text>
      </svg>
    ),
    2: () => (
      // Blank slate: just a prompt
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="40" y="16" width="320" height="208" rx="4" fill="none" stroke={shared.border} stroke-width="1.5" />
        <rect x="80" y="180" width="240" height="32" rx="16" fill="none" stroke={shared.accent} stroke-width="2" />
        <circle cx="296" cy="196" r="10" fill={shared.accent} />
        <path d="M292 196 L300 196 M296 192 L296 200" stroke="white" stroke-width="2" />
        <text x="200" y="200" text-anchor="middle" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Ask anything...</text>
        <text x="200" y="110" text-anchor="middle" fill={shared.border} font-size="24" font-family="var(--font-sans)" font-weight="300">Nothing yet.</text>
      </svg>
    ),
    3: () => (
      // Prompt as entry point with conversation starters
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="80" y="180" width="240" height="32" rx="16" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="200" y="200" text-anchor="middle" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Type your intent...</text>
        {[0,1,2].map(i => (
          <rect key={i} x={80 + i * 86} y={140} width={78} height={26} rx={13} fill="none" stroke={shared.accent} stroke-width="1.5" opacity="0.6" />
        ))}
        <text x="119" y="157" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">Show pipeline</text>
        <text x="205" y="157" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">Open roles</text>
        <text x="291" y="157" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">New req</text>
        <text x="200" y="128" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Try one of these to get started</text>
      </svg>
    ),
    4: () => (
      // Content flows upward
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="80" y="200" width="240" height="28" rx="14" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="200" y="218" text-anchor="middle" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Prompt input</text>
        {[0,1,2].map(i => (
          <g key={i}>
            <rect x="100" y={150 - i * 52} width="200" height="40" rx="4" fill="none" stroke={shared.border} stroke-width="1.5" opacity={1 - i * 0.25} />
            <text x="200" y={174 - i * 52} text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Response {3 - i}</text>
          </g>
        ))}
        <path d="M200 86 L200 36" stroke={shared.accent} stroke-width="1.5" stroke-dasharray="4 3" />
        <path d="M196 42 L200 32 L204 42" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <text x="220" y="56" fill={shared.accent} font-size="9" font-family="var(--font-sans)">grows up</text>
      </svg>
    ),
    5: () => (
      // Bottom bar as control center
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="40" y="16" width="320" height="208" rx="4" fill="none" stroke={shared.border} stroke-width="1.5" />
        <rect x="40" y="188" width="320" height="36" rx="4" fill={shared.bg} stroke={shared.accent} stroke-width="2" />
        {['Reqs', 'Pipeline', 'Reports', 'Settings'].map((label, i) => (
          <g key={i}>
            <circle cx={100 + i * 70} cy={202} r={8} fill="none" stroke={shared.accent} stroke-width="1.5" />
            <text x={100 + i * 70} y={220} text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-sans)">{label}</text>
          </g>
        ))}
        <rect x="100" y="100" width="200" height="80" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1" stroke-dasharray="4 2" />
        <path d="M200 188 L200 180" stroke={shared.accent} stroke-width="1.5" />
        <path d="M196 182 L200 176 L204 182" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <text x="200" y="144" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Panel slides up</text>
      </svg>
    ),
    6: () => (
      // Three-column canvas
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="40" y="16" width="80" height="176" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="80" y="108" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">TOC &amp;</text>
        <text x="80" y="120" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Pins</text>
        <rect x="128" y="16" width="144" height="176" rx="4" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="200" y="108" text-anchor="middle" fill={shared.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">AI Output</text>
        <rect x="280" y="16" width="80" height="176" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="320" y="108" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Filters &amp;</text>
        <text x="320" y="120" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Tools</text>
        <rect x="40" y="200" width="320" height="28" rx="4" fill={shared.bg} stroke={shared.accent} stroke-width="1.5" />
        <text x="200" y="218" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">Control Center</text>
      </svg>
    ),
    7: () => (
      // Generative UI: prompt → MCP tool → rendered card
      <svg viewBox="0 0 400 280" class="w-full" aria-hidden="true">
        {/* Step 1: Prompt */}
        <rect x="20" y="230" width="360" height="34" rx="17" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="40" y="251" fill={shared.text} font-size="10" font-family="var(--font-sans)">"Show me the top candidate for senior engineer"</text>
        <circle cx="362" cy="247" r="10" fill={shared.accent} />
        <path d="M358 247 L366 247 M362 243 L362 251" stroke="white" stroke-width="1.5" />

        {/* Arrow up from prompt */}
        <path d="M200 226 L200 206" stroke={shared.accent} stroke-width="1.5" />
        <path d="M196 210 L200 202 L204 210" fill="none" stroke={shared.accent} stroke-width="1.5" />

        {/* Step 2: MCP tool call */}
        <rect x="120" y="174" width="160" height="26" rx="4" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="134" y="191" fill={shared.accent} font-size="8" font-family="var(--font-mono)">MCP</text>
        <text x="162" y="191" fill={shared.muted} font-size="8" font-family="var(--font-sans)">→ fetch candidate data</text>

        {/* Arrow up from MCP to card */}
        <path d="M200 170 L200 150" stroke={shared.accent} stroke-width="1.5" />
        <path d="M196 154 L200 146 L204 154" fill="none" stroke={shared.accent} stroke-width="1.5" />

        {/* Step 3: Rendered card — the main visual */}
        <rect x="40" y="10" width="320" height="134" rx="10" fill="none" stroke={shared.accent} stroke-width="2" />

        {/* Card header with avatar */}
        <circle cx="80" cy="46" r="20" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="80" y="51" text-anchor="middle" fill={shared.accent} font-size="13" font-family="var(--font-sans)" font-weight="600">MP</text>
        <text x="112" y="38" fill={shared.text} font-size="13" font-family="var(--font-sans)" font-weight="700">Maria Pereira</text>
        <text x="112" y="54" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Sr. Engineer · 94% match</text>

        {/* Progress bar for match score */}
        <rect x="112" y="62" width="120" height="5" rx="2.5" fill={shared.border} opacity="0.4" />
        <rect x="112" y="62" width="113" height="5" rx="2.5" fill={shared.accent} />

        {/* Skill pills */}
        <rect x="58" y="82" width="56" height="22" rx="11" fill={shared.accent} opacity="0.12" />
        <text x="86" y="97" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">React</text>
        <rect x="120" y="82" width="38" height="22" rx="11" fill={shared.accent} opacity="0.12" />
        <text x="139" y="97" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">Go</text>
        <rect x="164" y="82" width="62" height="22" rx="11" fill={shared.accent} opacity="0.12" />
        <text x="195" y="97" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">Python</text>
        <rect x="232" y="82" width="36" height="22" rx="11" fill={shared.accent} opacity="0.12" />
        <text x="250" y="97" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">AI</text>
        <rect x="274" y="82" width="70" height="22" rx="11" fill={shared.accent} opacity="0.12" />
        <text x="309" y="97" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)">TypeScript</text>

        {/* Footer row */}
        <line x1="58" y1="114" x2="342" y2="114" stroke={shared.border} stroke-width="1" />
        <text x="58" y="132" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Available in 2 weeks</text>

        {/* Action buttons */}
        <rect x="262" y="120" width="44" height="18" rx="9" fill="none" stroke={shared.accent} stroke-width="1" />
        <text x="284" y="133" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">Pin</text>
        <rect x="310" y="120" width="32" height="18" rx="9" fill={shared.accent} />
        <text x="326" y="133" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)">View</text>
      </svg>
    ),
    8: () => (
      // Pin to canvas
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        <rect x="140" y="40" width="120" height="60" rx="4" fill="none" stroke={shared.border} stroke-width="1.5" />
        <text x="200" y="74" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Candidate card</text>
        <path d="M248" y="56" fill={shared.accent} />
        <text x="246" y="56" fill={shared.accent} font-size="14">&#9733;</text>
        <path d="M140 70 L80 130" stroke={shared.accent} stroke-width="1.5" stroke-dasharray="4 3" />
        <rect x="30" y="120" width="100" height="50" rx="4" fill={shared.bg} stroke={shared.accent} stroke-width="2" />
        <text x="80" y="142" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)" font-weight="600">Pinned</text>
        <text x="80" y="156" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Stays on canvas</text>
        <text x="200" y="220" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Pins persist across conversations</text>
      </svg>
    ),
    9: () => (
      // Skip links evolved: side-by-side comparison, old vs new
      <svg viewBox="0 0 400 270" class="w-full" aria-hidden="true">
        {/* Labels */}
        <text x="110" y="14" text-anchor="middle" fill="#b91c1c" font-size="10" font-family="var(--font-sans)" font-weight="600">Traditional layout</text>
        <text x="290" y="14" text-anchor="middle" fill={shared.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">Bottom-up layout</text>

        {/* OLD: nav on top blocks keyboard users */}
        <rect x="30" y="24" width="160" height="210" rx="6" fill="none" stroke="#b91c1c" stroke-width="1.5" opacity="0.7" />

        {/* Top nav bar — the barrier */}
        <rect x="30" y="24" width="160" height="32" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5" opacity="0.8" />
        <text x="110" y="44" text-anchor="middle" fill="#b91c1c" font-size="9" font-family="var(--font-sans)" font-weight="500">Navigation bar</text>

        {/* Skip link band */}
        <rect x="42" y="60" width="136" height="18" rx="3" fill="#fef2f2" stroke="#b91c1c" stroke-width="1" stroke-dasharray="3 2" />
        <text x="110" y="73" text-anchor="middle" fill="#b91c1c" font-size="7" font-family="var(--font-sans)">← "Skip to content" link needed</text>

        {/* Arrow showing keyboard user must pass nav */}
        <path d="M110 56 L110 60" stroke="#b91c1c" stroke-width="1.5" />
        <path d="M52 86 L52 106" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="3 2" />
        <path d="M48 102 L52 110 L56 102" fill="none" stroke="#b91c1c" stroke-width="1.5" />

        {/* Content area */}
        <rect x="42" y="86" width="136" height="100" rx="3" fill="none" stroke={shared.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="110" y="140" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Content area</text>

        {/* Footer */}
        <rect x="30" y="200" width="160" height="34" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="110" y="221" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Footer</text>

        {/* Problem callout */}
        <text x="110" y="252" text-anchor="middle" fill="#b91c1c" font-size="9" font-family="var(--font-sans)" font-weight="500">Keyboard users hit nav first</text>

        {/* NEW: nav at bottom, nothing to skip */}
        <rect x="210" y="24" width="160" height="210" rx="6" fill="none" stroke={shared.accent} stroke-width="2" />

        {/* Prompt at top — first thing you reach */}
        <rect x="224" y="34" width="132" height="28" rx="14" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="290" y="52" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="500">Prompt input</text>
        <text x="224" y="76" fill={shared.muted} font-size="7" font-family="var(--font-sans)">← Focus lands here on load</text>

        {/* Content area — open, nothing blocking */}
        <rect x="222" y="86" width="136" height="100" rx="3" fill="none" stroke={shared.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="290" y="130" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">AI output</text>
        <text x="290" y="146" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">(grows upward)</text>

        {/* Bottom nav — below content */}
        <rect x="210" y="198" width="160" height="36" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="1.5" />
        {['Reqs', 'Pipe', 'Reports', 'More'].map((label, i) => (
          <text key={i} x={234 + i * 38} y={220} text-anchor="middle" fill={shared.accent} font-size="7" font-family="var(--font-sans)">{label}</text>
        ))}

        {/* Solution callout */}
        <text x="290" y="252" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="500">Nothing to skip past</text>

        {/* VS divider */}
        <text x="200" y="138" text-anchor="middle" fill={shared.muted} font-size="10" font-family="var(--font-sans)" font-weight="700">vs</text>
      </svg>
    ),
  };

  // Default illustration for slides without a custom one
  const defaultIllustration = () => (
    <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
      <rect x="100" y="60" width="200" height="120" rx="8" fill="none" stroke={shared.border} stroke-width="1.5" stroke-dasharray="6 3" />
      <text x="200" y="125" text-anchor="middle" fill={shared.muted} font-size="11" font-family="var(--font-sans)">Slide {order}</text>
    </svg>
  );

  const render = illustrations[order] || defaultIllustration;
  return <div class="w-full mx-auto">{render()}</div>;
}

export default function SlideViewer({ slides }: Props) {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slide = slides[current];
  const total = slides.length;

  const prev = useCallback(() => setCurrent(i => Math.max(0, i - 1)), []);
  const next = useCallback(() => setCurrent(i => Math.min(total - 1, i + 1)), [total]);

  const toggleFullscreen = useCallback(() => {
    const el = document.getElementById('slide-viewer');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
      if (e.key === 'Home') { e.preventDefault(); setCurrent(0); }
      if (e.key === 'End') { e.preventDefault(); setCurrent(total - 1); }
      if (e.key === 'f' || e.key === 'F') { toggleFullscreen(); }
      if (e.key === 'Escape' && isFullscreen) { setIsFullscreen(false); }
    }
    function onFsChange() {
      setIsFullscreen(!!document.fullscreenElement);
    }
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [prev, next, total, isFullscreen, toggleFullscreen]);

  // Parse markdown content into HTML-safe text
  function renderContent(md: string) {
    // Strip speaker notes and sketch placeholders
    const lines = md.split('\n').filter(line =>
      !line.startsWith('*Speaker notes:') &&
      !line.startsWith('**Sketch') &&
      !line.startsWith('*Speaker') &&
      line.trim() !== '---'
    );

    return lines.map((line, i) => {
      if (line.startsWith('# ')) return null; // Title already shown
      if (line.startsWith('> ')) return <p key={i} class="text-sm text-[var(--color-accent)] mb-3 italic">{line.slice(2)}</p>;
      if (line.startsWith('| ')) {
        // Table row — render as-is in a code-like block
        return <p key={i} class="font-mono text-xs text-[var(--color-text-muted)]">{line}</p>;
      }
      if (line.trim() === '') return null;

      // Bold text
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={i} class="text-[var(--color-text)] mb-2 leading-relaxed">
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={j} class="text-[var(--color-primary)] font-semibold">{part.slice(2, -2)}</strong>
              : part
          )}
        </p>
      );
    });
  }

  return (
    <div
      id="slide-viewer"
      class={`rounded-xl border border-[var(--color-border)] overflow-hidden ${isFullscreen ? 'bg-[var(--color-surface)] flex flex-col' : ''}`}
      role="region"
      aria-roledescription="slide viewer"
      aria-label={`Slide ${current + 1} of ${total}: ${slide.title}`}
    >
      {/* Slide content */}
      <div class={`${isFullscreen ? 'flex-1 flex items-center justify-center p-8 md:p-16' : 'p-6 md:p-10'}`}>
        <div class={`${isFullscreen ? 'max-w-4xl w-full' : ''}`}>
          {/* Illustration */}
          <div class={`mb-6 ${isFullscreen ? 'mb-10' : ''}`}>
            <SlideIllustration order={slide.order} />
          </div>

          {/* Title */}
          <h2 class={`font-bold text-[var(--color-primary)] mb-4 ${isFullscreen ? 'text-3xl md:text-5xl' : 'text-xl md:text-2xl'}`}>
            {slide.title}
          </h2>

          {/* Body */}
          <div class={`${isFullscreen ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>
            {renderContent(slide.content)}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div class="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]">
        <button
          onClick={prev}
          disabled={current === 0}
          class="px-3 py-1.5 rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous slide"
        >
          &larr; Prev
        </button>

        <div class="flex items-center gap-3">
          <span class="text-sm text-[var(--color-text-muted)]" aria-live="polite">
            {current + 1} / {total}
          </span>
          <button
            onClick={toggleFullscreen}
            class="px-3 py-1.5 rounded-md text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen (or press F)'}
          >
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
        </div>

        <button
          onClick={next}
          disabled={current === total - 1}
          class="px-3 py-1.5 rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Next slide"
        >
          Next &rarr;
        </button>
      </div>

      {/* Keyboard hint */}
      {!isFullscreen && (
        <p class="text-center text-xs text-[var(--color-text-muted)] py-2 border-t border-[var(--color-border)]">
          Use arrow keys to navigate &middot; Press F for fullscreen
        </p>
      )}
    </div>
  );
}
