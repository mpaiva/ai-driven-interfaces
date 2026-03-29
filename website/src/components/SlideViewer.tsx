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
    10: () => (
      // New landmark vocabulary: 5-region layout with HTML labels
      <svg viewBox="0 0 400 260" class="w-full" aria-hidden="true">
        {/* Frame */}
        <rect x="60" y="10" width="280" height="210" rx="6" fill="none" stroke={shared.border} stroke-width="1.5" />

        {/* Left panel */}
        <rect x="60" y="10" width="70" height="170" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="95" y="55" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-mono)">&lt;section&gt;</text>
        <text x="95" y="68" text-anchor="middle" fill={shared.text} font-size="8" font-family="var(--font-sans)" font-weight="500">Left panel</text>
        <text x="95" y="82" text-anchor="middle" fill={shared.muted} font-size="6.5" font-family="var(--font-sans)">Pins &amp; TOC</text>

        {/* Center: AI output (main) */}
        <rect x="134" y="10" width="136" height="170" rx="0" fill="none" stroke={shared.accent} stroke-width="2" />
        <text x="202" y="55" text-anchor="middle" fill={shared.accent} font-size="7" font-family="var(--font-mono)">&lt;main&gt;</text>
        <text x="202" y="70" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="600">AI Output</text>
        <text x="202" y="84" text-anchor="middle" fill={shared.muted} font-size="6.5" font-family="var(--font-sans)">aria-label="AI output"</text>

        {/* Right panel */}
        <rect x="274" y="10" width="66" height="170" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1.5" />
        <text x="307" y="55" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-mono)">&lt;section&gt;</text>
        <text x="307" y="68" text-anchor="middle" fill={shared.text} font-size="8" font-family="var(--font-sans)" font-weight="500">Right panel</text>
        <text x="307" y="82" text-anchor="middle" fill={shared.muted} font-size="6.5" font-family="var(--font-sans)">Filters</text>

        {/* Prompt input */}
        <rect x="134" y="184" width="136" height="36" rx="6" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <text x="202" y="200" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-mono)">&lt;section&gt;</text>
        <text x="202" y="213" text-anchor="middle" fill={shared.text} font-size="8" font-family="var(--font-sans)" font-weight="500">Prompt input</text>

        {/* Bottom bar / control center */}
        <rect x="60" y="184" width="70" height="36" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="1.5" />
        <text x="95" y="200" text-anchor="middle" fill={shared.accent} font-size="7" font-family="var(--font-mono)">&lt;nav&gt;</text>
        <text x="95" y="212" text-anchor="middle" fill={shared.accent} font-size="7" font-family="var(--font-sans)" font-weight="500">Control</text>

        <rect x="274" y="184" width="66" height="36" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="307" y="206" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-sans)">User</text>

        {/* Callout */}
        <text x="200" y="248" text-anchor="middle" fill={shared.text} font-size="9" font-family="var(--font-sans)">No &lt;header&gt; or &lt;footer&gt; — only &lt;section&gt; with aria-label</text>
      </svg>
    ),
    11: () => (
      // Response history as TOC: left panel with numbered anchors
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        {/* Left panel — TOC */}
        <rect x="20" y="10" width="120" height="200" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="2" />
        <text x="80" y="30" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="600">Response TOC</text>
        <line x1="32" y1="38" x2="128" y2="38" stroke={shared.border} stroke-width="1" />

        {/* TOC items */}
        {['Open roles', 'Pipeline stats', 'Top candidate', 'Salary data'].map((label, i) => (
          <g key={i}>
            <text x="38" y={58 + i * 28} fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="600">{i + 1}.</text>
            <text x="52" y={58 + i * 28} fill={i === 2 ? shared.accent : shared.muted} font-size="8.5" font-family="var(--font-sans)" font-weight={i === 2 ? '600' : '400'} text-decoration={i === 2 ? 'none' : 'none'}>{label}</text>
            {i === 2 && <rect x="30" y={46 + i * 28} width="106" height="16" rx="3" fill={shared.accent} opacity="0.08" />}
          </g>
        ))}

        {/* Connecting lines to center */}
        <path d="M140 100 L160 100" stroke={shared.accent} stroke-width="1.5" stroke-dasharray="3 2" />

        {/* Center panel — response sections */}
        <rect x="160" y="10" width="220" height="200" rx="6" fill="none" stroke={shared.border} stroke-width="1.5" />

        {/* Response sections stacked */}
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <rect x="172" y={22 + i * 46} width="196" height="38" rx="4" fill="none" stroke={i === 2 ? shared.accent : shared.border} stroke-width={i === 2 ? 2 : 1} />
            <text x="182" y={38 + i * 46} fill={i === 2 ? shared.accent : shared.text} font-size="9" font-family="var(--font-sans)" font-weight="600">
              {'H1: ' + ['Open roles', 'Pipeline stats', 'Top candidate', 'Salary data'][i]}
            </text>
            <text x="182" y={52 + i * 46} fill={shared.muted} font-size="7" font-family="var(--font-sans)">tabindex="-1" · each response is a chapter</text>
          </g>
        ))}

        {/* Label */}
        <text x="200" y="232" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Click TOC item → focus jumps to that response section</text>
      </svg>
    ),
    12: () => (
      // Coexistence: modal floating over the canvas
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        {/* Canvas behind (dimmed) */}
        <rect x="30" y="10" width="340" height="190" rx="6" fill="none" stroke={shared.border} stroke-width="1.5" opacity="0.4" />
        <rect x="30" y="168" width="340" height="32" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1" opacity="0.4" />
        <text x="200" y="80" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)" opacity="0.4">Canvas (behind)</text>

        {/* Modal overlay */}
        <rect x="80" y="30" width="240" height="160" rx="10" fill={shared.bg} stroke={shared.accent} stroke-width="2" />

        {/* Modal header */}
        <text x="100" y="54" fill={shared.text} font-size="11" font-family="var(--font-sans)" font-weight="700">Create Requisition</text>
        <text x="304" y="54" text-anchor="end" fill={shared.muted} font-size="10" font-family="var(--font-sans)">Step 1 of 3</text>

        <line x1="92" y1="64" x2="308" y2="64" stroke={shared.border} stroke-width="1" />

        {/* Form fields */}
        <text x="100" y="84" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Job title</text>
        <rect x="100" y="88" width="200" height="22" rx="4" fill="none" stroke={shared.border} stroke-width="1" />
        <text x="108" y="103" fill={shared.text} font-size="9" font-family="var(--font-sans)">Senior Engineer</text>

        <text x="100" y="124" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Department</text>
        <rect x="100" y="128" width="200" height="22" rx="4" fill="none" stroke={shared.border} stroke-width="1" />
        <text x="108" y="143" fill={shared.text} font-size="9" font-family="var(--font-sans)">Engineering</text>

        {/* Buttons */}
        <rect x="206" y="160" width="46" height="20" rx="4" fill="none" stroke={shared.border} stroke-width="1" />
        <text x="229" y="174" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Cancel</text>
        <rect x="258" y="160" width="46" height="20" rx="4" fill={shared.accent} />
        <text x="281" y="174" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)">Next</text>

        {/* Arrow from prompt to modal */}
        <path d="M200 208 L200 194" stroke={shared.accent} stroke-width="1.5" />
        <path d="M196 198 L200 190 L204 198" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <rect x="100" y="210" width="200" height="24" rx="12" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <text x="200" y="226" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">"Create a new requisition"</text>
      </svg>
    ),
    13: () => (
      // From pages to canvases: transformation arrow
      <svg viewBox="0 0 400 240" class="w-full" aria-hidden="true">
        {/* Left: old page model */}
        <rect x="20" y="30" width="130" height="160" rx="6" fill="none" stroke={shared.border} stroke-width="1.5" />
        <rect x="20" y="30" width="130" height="24" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="85" y="46" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Banner</text>
        <rect x="20" y="56" width="130" height="16" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="85" y="68" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-sans)">Nav</text>
        <rect x="28" y="78" width="114" height="76" rx="2" fill="none" stroke={shared.border} stroke-width="1" stroke-dasharray="3 2" />
        <text x="85" y="120" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)">Static page</text>
        <rect x="20" y="162" width="130" height="28" rx="6" fill={shared.bg} stroke={shared.border} stroke-width="1" />
        <text x="85" y="180" text-anchor="middle" fill={shared.muted} font-size="7" font-family="var(--font-sans)">Footer</text>

        <text x="85" y="210" text-anchor="middle" fill={shared.muted} font-size="9" font-family="var(--font-sans)" font-weight="500">Documents</text>

        {/* Arrow */}
        <path d="M164 110 L236 110" stroke={shared.accent} stroke-width="2" />
        <path d="M230 106 L238 110 L230 114" fill="none" stroke={shared.accent} stroke-width="2" />

        {/* Right: new canvas model */}
        <rect x="250" y="30" width="130" height="160" rx="6" fill="none" stroke={shared.accent} stroke-width="2" />

        {/* Three columns */}
        <rect x="250" y="30" width="30" height="126" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="1" opacity="0.5" />
        <rect x="282" y="30" width="68" height="126" rx="0" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <rect x="352" y="30" width="28" height="126" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="1" opacity="0.5" />

        {/* Labels */}
        <text x="316" y="80" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">AI output</text>
        <path d="M316 86 L316 68" stroke={shared.accent} stroke-width="1" stroke-dasharray="2 2" />
        <path d="M313 72 L316 66 L319 72" fill="none" stroke={shared.accent} stroke-width="1" />

        {/* Prompt */}
        <rect x="266" y="160" width="98" height="22" rx="11" fill="none" stroke={shared.accent} stroke-width="1.5" />
        <text x="315" y="175" text-anchor="middle" fill={shared.accent} font-size="7" font-family="var(--font-sans)">Prompt</text>

        {/* Control center */}
        <rect x="250" y="160" width="130" height="30" rx="6" fill={shared.bg} stroke={shared.accent} stroke-width="1.5" />

        <text x="315" y="210" text-anchor="middle" fill={shared.accent} font-size="9" font-family="var(--font-sans)" font-weight="600">Responses</text>

        {/* Bottom labels */}
        <text x="85" y="232" text-anchor="middle" fill={shared.muted} font-size="8" font-family="var(--font-sans)">Pre-authored, static</text>
        <text x="315" y="232" text-anchor="middle" fill={shared.accent} font-size="8" font-family="var(--font-sans)">Composed on demand</text>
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
    // Strip speaker notes, sketch placeholders, dividers, and table syntax
    const lines = md.split('\n').filter(line =>
      !line.startsWith('*Speaker notes:') &&
      !line.startsWith('**Sketch') &&
      !line.startsWith('*Speaker') &&
      !line.startsWith('**Landmark') &&
      line.trim() !== '---' &&
      !/^\|[-| ]+\|$/.test(line.trim()) // table separator rows like |---|---|
    );

    // Collect table rows to render as a proper table
    const elements: preact.JSX.Element[] = [];
    let tableRows: string[][] = [];

    function flushTable() {
      if (tableRows.length === 0) return;
      const headers = tableRows[0];
      const body = tableRows.slice(1);
      elements.push(
        <table key={`tbl-${elements.length}`} class="w-full text-sm mb-4 border-collapse">
          <thead>
            <tr>
              {headers.map((h, j) => (
                <th key={j} class="text-left px-3 py-1.5 font-semibold text-[var(--color-primary)] border-b border-[var(--color-border)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} class="px-3 py-1.5 text-[var(--color-text)] border-b border-[var(--color-border)]">
                    {cell.startsWith('`') && cell.endsWith('`')
                      ? <code class="text-xs font-mono bg-[var(--color-surface-alt)] px-1 py-0.5 rounded">{cell.slice(1, -1)}</code>
                      : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
      tableRows = [];
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Table row
      if (line.startsWith('| ')) {
        const cells = line.split('|').slice(1, -1).map(c => c.trim());
        tableRows.push(cells);
        continue;
      }

      flushTable();

      if (line.startsWith('# ')) continue; // Title already shown in header
      if (line.startsWith('> ')) {
        elements.push(<p key={i} class="text-sm text-[var(--color-accent)] mb-3 italic">{line.slice(2)}</p>);
        continue;
      }
      if (line.trim() === '') continue;

      // Inline code and bold
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      elements.push(
        <p key={i} class="text-[var(--color-text)] mb-2 leading-relaxed">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**'))
              return <strong key={j} class="text-[var(--color-primary)] font-semibold">{part.slice(2, -2)}</strong>;
            if (part.startsWith('`') && part.endsWith('`'))
              return <code key={j} class="text-xs font-mono bg-[var(--color-surface-alt)] px-1 py-0.5 rounded">{part.slice(1, -1)}</code>;
            return part;
          })}
        </p>
      );
    }
    flushTable();

    return elements;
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
