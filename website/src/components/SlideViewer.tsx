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

  // Reusable pieces matching the actual prototype UI
  const F = shared; // shorthand
  const W = 400; // viewBox width
  // Bottom bar: AI badge, module name, 5 icons, user avatar
  function BottomBar({ y, w = W }: { y: number; w?: number }) {
    const x0 = (w - 360) / 2;
    return (
      <g>
        <rect x={x0} y={y} width="360" height="26" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
        <circle cx={x0 + 14} cy={y + 13} r="8" fill={F.accent} />
        <text x={x0 + 14} y={y + 17} text-anchor="middle" fill="white" font-size="6" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x={x0 + 30} y={y + 17} fill={F.text} font-size="8" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        {/* Icon placeholders */}
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={x0 + 200 + i * 26} cy={y + 13} r="6" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx={x0 + 346} cy={y + 13} r="8" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x={x0 + 346} y={y + 17} text-anchor="middle" fill={F.muted} font-size="6" font-family="var(--font-sans)" font-weight="600">MP</text>
      </g>
    );
  }
  // Prompt bar: list icon, input field, send button
  function PromptBar({ y, w = W, placeholder = 'Ask anything... (/ for commands, ↑↓ for history)' }: { y: number; w?: number; placeholder?: string }) {
    const x0 = (w - 360) / 2;
    return (
      <g>
        <rect x={x0} y={y} width="360" height="28" rx="0" fill="none" stroke={F.border} stroke-width="1" />
        {/* List icon */}
        <rect x={x0 + 8} y={y + 8} width="12" height="12" rx="2" fill="none" stroke={F.border} stroke-width="1" />
        <line x1={x0 + 11} y1={y + 12} x2={x0 + 17} y2={y + 12} stroke={F.border} stroke-width="1" />
        <line x1={x0 + 11} y1={y + 16} x2={x0 + 17} y2={y + 16} stroke={F.border} stroke-width="1" />
        {/* Input area */}
        <text x={x0 + 30} y={y + 18} fill={F.muted} font-size="7" font-family="var(--font-sans)">{placeholder}</text>
        {/* Send button */}
        <circle cx={x0 + 346} cy={y + 14} r="9" fill={F.accent} />
        <path d={`M${x0 + 346} ${y + 18} L${x0 + 346} ${y + 10} M${x0 + 343} ${y + 13} L${x0 + 346} ${y + 9} L${x0 + 349} ${y + 13}`} stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      </g>
    );
  }
  // App frame: outer border with canvas area
  function AppFrame({ children, h = 240 }: { children: preact.ComponentChildren; h?: number }) {
    const x0 = (W - 360) / 2;
    return (
      <g>
        <rect x={x0} y="10" width="360" height={h - 20} rx="6" fill="none" stroke={F.border} stroke-width="1.5" />
        {children}
      </g>
    );
  }

  const illustrations: Record<number, () => preact.JSX.Element> = {
    0: () => (
      // Cover: the actual blank slate — matches prototype proportions
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* === Canvas area (large empty space + centered content) === */}

        {/* Centered blank slate */}
        <text x="240" y="175" text-anchor="middle" fill={F.text} font-size="16" font-family="var(--font-sans)" font-weight="700">What do you need today?</text>
        <text x="240" y="198" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">Ask anything or start with one of these</text>

        {/* Conversation starters — 2x2 grid, tighter horizontal gap */}
        {[['Open requisitions', 'Find candidates'], ['Hiring pipeline', 'Candidate profile']].map((row, ri) =>
          row.map((label, ci) => {
            const cx = 155 + ci * 104;
            const cy = 218 + ri * 36;
            return (
              <g key={`${ri}-${ci}`}>
                <rect x={cx} y={cy} width={98} height={28} rx="14" fill="none" stroke={F.border} stroke-width="1.2" />
                <text x={cx + 49} y={cy + 18} text-anchor="middle" fill={F.text} font-size="9" font-family="var(--font-sans)">{label}</text>
              </g>
            );
          })
        )}

        {/* === Prompt bar — separated by top border === */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        {/* List icon */}
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        {/* Placeholder text */}
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        {/* Send button */}
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        {/* Up arrow */}
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* === Bottom bar — separated by top border === */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        {/* AI badge */}
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        {/* Module name */}
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {/* Nav icons — centered cluster */}
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        {/* User avatar */}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    2: () => (
      // Traditional layout: banner, nav, main, footer
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="20" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">Same layout since 1995</text>
        <rect x="60" y="32" width="360" height="322" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />
        {/* Banner */}
        <rect x="60" y="32" width="360" height="44" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <rect x="76" y="42" width="48" height="20" rx="3" fill={F.border} opacity="0.5" />
        <text x="86" y="56" fill={F.muted} font-size="8" font-family="var(--font-sans)">Logo</text>
        <text x="328" y="56" fill={F.muted} font-size="8" font-family="var(--font-sans)">Sign in</text>
        <text x="378" y="56" fill={F.muted} font-size="8" font-family="var(--font-sans)">Help</text>
        {/* Nav bar */}
        <rect x="60" y="78" width="360" height="32" fill={F.bg} stroke={F.border} stroke-width="1" />
        {['Home', 'Dashboard', 'Reports', 'Settings', 'Users'].map((l, i) => (
          <text key={i} x={108 + i * 66} y={98} text-anchor="middle" fill={F.muted} font-size="8.5" font-family="var(--font-sans)">{l}</text>
        ))}
        {/* Main content */}
        <rect x="76" y="122" width="328" height="176" rx="4" fill="none" stroke={F.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="240" y="210" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)">Pre-authored main content</text>
        <text x="240" y="230" text-anchor="middle" fill={F.border} font-size="9" font-family="var(--font-sans)">The system decides what you see</text>
        {/* Footer */}
        <rect x="60" y="310" width="360" height="44" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="240" y="336" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Footer · Legal · Contact · Privacy</text>
      </svg>
    ),
    3: () => (
      // Supply-Side vs Demand-Side comparison
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* === LEFT SIDE: Traditional SaaS === */}
        <rect x="16" y="28" width="196" height="280" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Banner with logo */}
        <rect x="16" y="28" width="196" height="32" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <rect x="26" y="36" width="36" height="16" rx="3" fill={F.border} opacity="0.5" />
        <text x="34" y="48" fill={F.muted} font-size="6" font-family="var(--font-sans)">Logo</text>
        <text x="180" y="48" fill={F.muted} font-size="6" font-family="var(--font-sans)">Sign in</text>

        {/* Nav bar */}
        <rect x="16" y="62" width="196" height="22" fill={F.bg} stroke={F.border} stroke-width="1" />
        {['Home', 'Dash', 'Reports', 'Settings'].map((l, i) => (
          <text key={i} x={42 + i * 46} y={77} text-anchor="middle" fill={F.muted} font-size="6.5" font-family="var(--font-sans)">{l}</text>
        ))}

        {/* Dashboard with sidebar and widget boxes */}
        <rect x="16" y="86" width="44" height="178" fill={F.bg} stroke={F.border} stroke-width="0.75" />
        {[0,1,2,3].map(i => (
          <rect key={i} x="22" y={96 + i * 42} width="32" height="8" rx="2" fill={F.border} opacity="0.4" />
        ))}

        {/* Widget boxes in main area */}
        {[[64, 92, 68, 48], [138, 92, 68, 48], [64, 148, 68, 48], [138, 148, 68, 48]].map(([x,y,w,h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx="4" fill="none" stroke={F.border} stroke-width="1" />
            <rect x={x+6} y={y+8} width={w-12} height="6" rx="3" fill={F.border} opacity="0.3" />
            <rect x={x+6} y={y+20} width={w-20} height="6" rx="3" fill={F.border} opacity="0.2" />
          </g>
        ))}

        {/* Footer */}
        <rect x="16" y="268" width="196" height="40" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="114" y="292" text-anchor="middle" fill={F.muted} font-size="6" font-family="var(--font-sans)">Footer - Legal - Privacy - Contact</text>

        {/* Label */}
        <text x="114" y="326" text-anchor="middle" fill={F.text} font-size="11" font-family="var(--font-sans)" font-weight="700">Supply-side</text>
        <text x="114" y="342" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">System decides what you see</text>

        {/* === VS DIVIDER === */}
        <text x="240" y="178" text-anchor="middle" fill={F.muted} font-size="14" font-family="var(--font-sans)" font-weight="700">vs</text>

        {/* === RIGHT SIDE: New model blank slate === */}
        <rect x="268" y="28" width="196" height="280" rx="8" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Large empty canvas */}
        <text x="366" y="130" text-anchor="middle" fill={F.text} font-size="11" font-family="var(--font-sans)" font-weight="700">What do you need?</text>
        <text x="366" y="148" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)">Ask anything or start with one of these</text>

        {/* Conversation starters */}
        {['Open requisitions', 'Find candidates', 'Hiring pipeline'].map((label, i) => (
          <g key={i}>
            <rect x={306 + (i % 2) * 62} y={160 + Math.floor(i / 2) * 26} width={56} height={20} rx="10" fill="none" stroke={F.border} stroke-width="1" />
            <text x={334 + (i % 2) * 62} y={174 + Math.floor(i / 2) * 26} text-anchor="middle" fill={F.text} font-size="6" font-family="var(--font-sans)">{label}</text>
          </g>
        ))}

        {/* Prompt bar */}
        <line x1="268" y1="246" x2="464" y2="246" stroke={F.border} stroke-width="1" />
        <rect x="278" y="252" width="16" height="16" rx="3" fill="none" stroke={F.border} stroke-width="1" />
        <text x="302" y="264" fill={F.muted} font-size="6" font-family="var(--font-sans)">Ask anything...</text>
        <circle cx="452" cy="260" r="8" fill={F.accent} />
        <path d="M452 264 L452 257 M449 260 L452 256 L455 260" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="268" y1="276" x2="464" y2="276" stroke={F.border} stroke-width="1" />
        <circle cx="282" cy="290" r="8" fill={F.accent} />
        <text x="282" y="294" text-anchor="middle" fill="white" font-size="6" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="296" y="294" fill={F.text} font-size="7" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={370 + (i - 2) * 18} cy={290} r="6" fill="none" stroke={F.border} stroke-width="1" />
        ))}
        <circle cx="452" cy="290" r="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="452" y="294" text-anchor="middle" fill={F.muted} font-size="6" font-family="var(--font-sans)" font-weight="600">MP</text>

        {/* Label */}
        <text x="366" y="326" text-anchor="middle" fill={F.accent} font-size="11" font-family="var(--font-sans)" font-weight="700">Demand-side</text>
        <text x="366" y="342" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">You say what you need</text>

        {/* Title */}
        <text x="240" y="370" text-anchor="middle" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="500">Two models of interface design</text>
      </svg>
    ),
    6: () => (
      // Blank slate: empty canvas, same frame as slide 0
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Empty canvas — message centered */}
        <text x="240" y="175" text-anchor="middle" fill={F.border} font-size="18" font-family="var(--font-sans)" font-weight="300">The interface has no opinion</text>
        <text x="240" y="200" text-anchor="middle" fill={F.border} font-size="18" font-family="var(--font-sans)" font-weight="300">until you speak.</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    7: () => (
      // Prompt as entry point with conversation starters
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Centered blank slate content */}
        <text x="240" y="135" text-anchor="middle" fill={F.text} font-size="14" font-family="var(--font-sans)" font-weight="700">What do you need today?</text>
        <text x="240" y="156" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything or start with one of these</text>

        {/* 2x2 conversation starters */}
        {[['Open requisitions', 'Find candidates'], ['Hiring pipeline', 'Candidate profile']].map((row, ri) =>
          row.map((label, ci) => {
            const cx = 155 + ci * 104;
            const cy = 172 + ri * 36;
            return (
              <g key={`${ri}-${ci}`}>
                <rect x={cx} y={cy} width={98} height={28} rx="14" fill="none" stroke={F.border} stroke-width="1.2" />
                <text x={cx + 49} y={cy + 18} text-anchor="middle" fill={F.text} font-size="8.5" font-family="var(--font-sans)">{label}</text>
              </g>
            );
          })
        )}

        {/* Annotation arrow pointing to starters */}
        <path d="M128 200 L151 200" stroke={F.accent} stroke-width="1.2" stroke-dasharray="3 2" />
        <text x="50" y="196" fill={F.accent} font-size="8" font-family="var(--font-sans)">Conversation</text>
        <text x="50" y="208" fill={F.accent} font-size="8" font-family="var(--font-sans)">starters</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    8: () => (
      // Content flows upward from the prompt
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Response sections stacking upward */}
        {['Open Requisitions', 'Pipeline Summary', 'Top Candidate'].map((label, i) => (
          <g key={i}>
            <rect x="72" y={60 + i * 72} width="336" height="58" rx="5" fill="none" stroke={F.border} stroke-width={1.2} opacity={1 - i * 0.15} />
            <text x="90" y={84 + i * 72} fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">{label}</text>
            <rect x="90" y={92 + i * 72} width="216" height="8" rx="4" fill={F.bg} stroke="none" />
            <rect x="90" y={92 + i * 72} width={144 - i * 36} height="8" rx="4" fill={F.border} opacity="0.4" />
          </g>
        ))}

        {/* Arrow showing upward direction */}
        <path d="M432 240 L432 50" stroke={F.accent} stroke-width="1.5" stroke-dasharray="4 3" />
        <path d="M428 58 L432 46 L436 58" fill="none" stroke={F.accent} stroke-width="1.5" />
        <text x="428" y="40" text-anchor="end" fill={F.accent} font-size="9" font-family="var(--font-sans)" font-weight="500">newest</text>
        <text x="428" y="260" text-anchor="end" fill={F.muted} font-size="8" font-family="var(--font-sans)">oldest</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    9: () => (
      // Bottom bar as control center with panel sliding up, icons in nav
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Dimmed canvas behind */}
        <text x="240" y="50" text-anchor="middle" fill={F.border} font-size="10" font-family="var(--font-sans)" font-style="italic">Canvas (behind panel)</text>

        {/* Panel sliding up from the Reqs icon */}
        <rect x="24" y="72" width="432" height="224" rx="10" fill={F.bg} stroke={F.accent} stroke-width="2" />
        <text x="48" y="100" fill={F.text} font-size="13" font-family="var(--font-sans)" font-weight="700">Requisitions</text>
        <text x="432" y="100" text-anchor="end" fill={F.muted} font-size="10" font-family="var(--font-sans)">4 open</text>
        <line x1="40" y1="112" x2="440" y2="112" stroke={F.border} stroke-width="1" />

        {/* List items */}
        {['Senior Engineer — Engineering', 'Product Designer — Product', 'Data Analyst — Analytics', 'DevOps Lead — Infrastructure'].map((item, i) => (
          <g key={i}>
            <text x="48" y={142 + i * 38} fill={F.text} font-size="10" font-family="var(--font-sans)">{item}</text>
            <rect x="384" y={128 + i * 38} width="48" height="22" rx="11" fill={F.accent} opacity="0.12" />
            <text x="408" y={143 + i * 38} text-anchor="middle" fill={F.accent} font-size="8.5" font-family="var(--font-sans)">View</text>
          </g>
        ))}

        {/* Arrow from first icon up to panel */}
        <path d="M176 348 L176 300" stroke={F.accent} stroke-width="1.5" />
        <path d="M172 304 L176 296 L180 304" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar with icons */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        {/* AI badge */}
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        {/* Module name */}
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>

        {/* Icon 1: Requisitions (list/document) — highlighted as active */}
        <circle cx="176" cy="360" r="10" fill={F.accent} opacity="0.12" stroke={F.accent} stroke-width="1.5" />
        <rect x="172" y="355" width="8" height="2" rx="1" fill={F.accent} />
        <rect x="172" y="359" width="8" height="2" rx="1" fill={F.accent} />
        <rect x="172" y="363" width="6" height="2" rx="1" fill={F.accent} />

        {/* Icon 2: Candidates (person) */}
        <circle cx="208" cy="360" r="10" fill="none" stroke={F.border} stroke-width="1.2" />
        <circle cx="208" cy="356" r="3" fill="none" stroke={F.muted} stroke-width="1" />
        <path d="M202 366 Q205 361 208 361 Q211 361 214 366" fill="none" stroke={F.muted} stroke-width="1" />

        {/* Icon 3: Filter (funnel) */}
        <circle cx="240" cy="360" r="10" fill="none" stroke={F.border} stroke-width="1.2" />
        <path d="M234 355 L246 355 L242 361 L242 366 L238 366 L238 361 Z" fill="none" stroke={F.muted} stroke-width="1" />

        {/* Icon 4: Notifications (bell) */}
        <circle cx="272" cy="360" r="10" fill="none" stroke={F.border} stroke-width="1.2" />
        <path d="M268 362 Q268 354 272 354 Q276 354 276 362 L268 362" fill="none" stroke={F.muted} stroke-width="1" />
        <line x1="270" y1="365" x2="274" y2="365" stroke={F.muted} stroke-width="1" />

        {/* Icon 5: Theme (sun/moon) */}
        <circle cx="304" cy="360" r="10" fill="none" stroke={F.border} stroke-width="1.2" />
        <circle cx="304" cy="360" r="4" fill="none" stroke={F.muted} stroke-width="1" />

        {/* User avatar */}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    10: () => (
      // Three-column canvas with side panels visible
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Left panel */}
        <rect x="16" y="6" width="100" height="300" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="66" y="30" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">RESPONSE TOC</text>
        {['Open roles', 'Pipeline', 'Candidate'].map((l, i) => (
          <g key={i}>
            <text x="28" y={54 + i * 22} fill={i === 0 ? F.accent : F.muted} font-size="8" font-family="var(--font-sans)">{i+1}. {l}</text>
          </g>
        ))}
        <line x1="16" y1="120" x2="116" y2="120" stroke={F.border} stroke-width="0.5" />
        <text x="66" y="140" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">PINNED</text>
        <rect x="26" y="150" width="80" height="46" rx="4" fill="none" stroke={F.accent} stroke-width="1" />
        <text x="66" y="178" text-anchor="middle" fill={F.accent} font-size="7.5" font-family="var(--font-sans)">Maria P.</text>

        {/* Center: AI output */}
        <rect x="120" y="6" width="240" height="300" rx="0" fill="none" stroke={F.accent} stroke-width="1.5" />
        <rect x="132" y="24" width="216" height="66" rx="5" fill="none" stroke={F.border} stroke-width="1" />
        <text x="144" y="46" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Open Requisitions</text>
        <rect x="144" y="54" width="168" height="8" rx="4" fill={F.border} opacity="0.3" />
        <rect x="144" y="68" width="120" height="8" rx="4" fill={F.border} opacity="0.2" />
        <rect x="132" y="100" width="216" height="66" rx="5" fill="none" stroke={F.border} stroke-width="1" />
        <text x="144" y="122" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Pipeline Summary</text>
        <rect x="144" y="130" width="180" height="8" rx="4" fill={F.border} opacity="0.3" />
        <rect x="144" y="144" width="96" height="8" rx="4" fill={F.border} opacity="0.2" />

        {/* Right panel */}
        <rect x="364" y="6" width="100" height="300" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="414" y="30" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">FILTERS</text>
        <rect x="374" y="42" width="80" height="18" rx="4" fill="none" stroke={F.border} stroke-width="1" />
        <text x="414" y="55" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)">Department</text>
        <rect x="374" y="66" width="80" height="18" rx="4" fill="none" stroke={F.border} stroke-width="1" />
        <text x="414" y="79" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)">Status</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    12: () => (
      // Transition: What fills the canvas?
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Left panel — faded/empty */}
        <rect x="16" y="6" width="100" height="300" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" opacity="0.35" />
        <text x="66" y="150" text-anchor="middle" fill={F.border} font-size="20" font-family="var(--font-sans)" font-weight="300" opacity="0.4">...</text>

        {/* Center column — question mark state */}
        <rect x="120" y="6" width="240" height="300" rx="0" fill="none" stroke={F.accent} stroke-width="1.5" opacity="0.6" />
        <text x="240" y="140" text-anchor="middle" fill={F.accent} font-size="64" font-family="var(--font-sans)" font-weight="200" opacity="0.5">?</text>
        <text x="240" y="180" text-anchor="middle" fill={F.muted} font-size="11" font-family="var(--font-sans)">What fills the canvas?</text>
        <text x="240" y="200" text-anchor="middle" fill={F.border} font-size="9" font-family="var(--font-sans)">The AI generates UI on demand</text>

        {/* Three dots suggesting anticipation */}
        {[0,1,2].map(i => (
          <circle key={i} cx={224 + i * 16} cy={230} r="3" fill={F.accent} opacity={0.2 + i * 0.15} />
        ))}

        {/* Right panel — faded/empty */}
        <rect x="364" y="6" width="100" height="300" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" opacity="0.35" />
        <text x="414" y="150" text-anchor="middle" fill={F.border} font-size="20" font-family="var(--font-sans)" font-weight="300" opacity="0.4">...</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    13: () => (
      // Generative UI: prompt → MCP tool → rendered card
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Step 1: Prompt */}
        <rect x="24" y="314" width="432" height="46" rx="23" fill="none" stroke={F.accent} stroke-width="2" />
        <text x="48" y="342" fill={F.text} font-size="11" font-family="var(--font-sans)">"Show me the top candidate for senior engineer"</text>
        <circle cx="434" cy="337" r="13" fill={F.accent} />
        <path d="M434 342 L434 333 M430 336 L434 332 L438 336" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Arrow up from prompt */}
        <path d="M240 308 L240 284" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 288 L240 280 L244 288" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* Step 2: MCP tool call */}
        <rect x="144" y="248" width="192" height="30" rx="5" fill={F.bg} stroke={F.border} stroke-width="1.5" />
        <text x="160" y="268" fill={F.accent} font-size="9" font-family="var(--font-mono)">MCP</text>
        <text x="194" y="268" fill={F.muted} font-size="9" font-family="var(--font-sans)">→ fetch candidate data</text>

        {/* Arrow up from MCP to card */}
        <path d="M240 244 L240 216" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 220 L240 212 L244 220" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* Step 3: Rendered card — the main visual */}
        <rect x="48" y="14" width="384" height="194" rx="12" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Card header with avatar */}
        <circle cx="96" cy="60" r="24" fill={F.bg} stroke={F.border} stroke-width="1.5" />
        <text x="96" y="66" text-anchor="middle" fill={F.accent} font-size="15" font-family="var(--font-sans)" font-weight="600">MP</text>
        <text x="134" y="50" fill={F.text} font-size="15" font-family="var(--font-sans)" font-weight="700">Maria Pereira</text>
        <text x="134" y="70" fill={F.muted} font-size="11" font-family="var(--font-sans)">Sr. Engineer · 94% match</text>

        {/* Progress bar for match score */}
        <rect x="134" y="80" width="144" height="6" rx="3" fill={F.border} opacity="0.4" />
        <rect x="134" y="80" width="135" height="6" rx="3" fill={F.accent} />

        {/* Skill pills */}
        <rect x="70" y="104" width="68" height="26" rx="13" fill={F.accent} opacity="0.12" />
        <text x="104" y="121" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)">React</text>
        <rect x="144" y="104" width="46" height="26" rx="13" fill={F.accent} opacity="0.12" />
        <text x="167" y="121" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)">Go</text>
        <rect x="196" y="104" width="74" height="26" rx="13" fill={F.accent} opacity="0.12" />
        <text x="233" y="121" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)">Python</text>
        <rect x="276" y="104" width="44" height="26" rx="13" fill={F.accent} opacity="0.12" />
        <text x="298" y="121" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)">AI</text>
        <rect x="326" y="104" width="84" height="26" rx="13" fill={F.accent} opacity="0.12" />
        <text x="368" y="121" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)">TypeScript</text>

        {/* Footer row */}
        <line x1="70" y1="148" x2="410" y2="148" stroke={F.border} stroke-width="1" />
        <text x="70" y="170" fill={F.muted} font-size="10" font-family="var(--font-sans)">Available in 2 weeks</text>

        {/* Action buttons */}
        <rect x="314" y="158" width="52" height="22" rx="11" fill="none" stroke={F.accent} stroke-width="1" />
        <text x="340" y="173" text-anchor="middle" fill={F.accent} font-size="9" font-family="var(--font-sans)">Pin</text>
        <rect x="372" y="158" width="40" height="22" rx="11" fill={F.accent} />
        <text x="392" y="173" text-anchor="middle" fill="white" font-size="9" font-family="var(--font-sans)">View</text>
      </svg>
    ),
    14: () => (
      // MCP Tool Layer: prompt → MCP → data → component
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Flow: User → AI → MCP → Database → Component */}

        {/* Step labels on the left */}
        <text x="30" y="44" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">USER</text>
        <text x="30" y="120" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">AI</text>
        <text x="30" y="200" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MCP</text>
        <text x="30" y="280" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">DATA</text>
        <text x="30" y="355" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">UI</text>

        {/* User prompt */}
        <rect x="70" y="26" width="380" height="32" rx="16" fill="none" stroke={F.border} stroke-width="1.5" />
        <text x="86" y="47" fill={F.text} font-size="9" font-family="var(--font-sans)">"Show me the top candidate for senior engineer"</text>
        <circle cx="432" cy="42" r="10" fill={F.accent} />
        <path d="M432 47 L432 38 M428 41 L432 37 L436 41" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Arrow down */}
        <path d="M240 60 L240 80" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 76 L240 84 L244 76" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* AI reasoning */}
        <rect x="70" y="90" width="380" height="44" rx="6" fill={F.bg} stroke={F.accent} stroke-width="1.5" />
        <text x="86" y="110" fill={F.accent} font-size="9" font-family="var(--font-sans)" font-weight="600">AI reads available tools and picks:</text>
        <text x="86" y="126" fill={F.text} font-size="9" font-family="var(--font-mono)">get_candidates(&#123; role: "sr_eng", sort: "match", limit: 1 &#125;)</text>

        {/* Arrow down */}
        <path d="M240 136 L240 160" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 156 L240 164 L244 156" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* MCP Server */}
        <rect x="70" y="170" width="180" height="44" rx="6" fill={F.bg} stroke={F.border} stroke-width="1.5" />
        <rect x="78" y="178" width="32" height="16" rx="3" fill={F.accent} opacity="0.15" />
        <text x="94" y="190" text-anchor="middle" fill={F.accent} font-size="7" font-family="var(--font-mono)" font-weight="600">MCP</text>
        <text x="118" y="190" fill={F.text} font-size="9" font-family="var(--font-sans)">Candidate Server</text>
        <text x="86" y="206" fill={F.muted} font-size="8" font-family="var(--font-sans)">get_candidates, get_profile...</text>

        {/* Other MCP servers */}
        <rect x="270" y="170" width="180" height="44" rx="6" fill={F.bg} stroke={F.border} stroke-width="1" opacity="0.5" />
        <rect x="278" y="178" width="32" height="16" rx="3" fill={F.accent} opacity="0.1" />
        <text x="294" y="190" text-anchor="middle" fill={F.accent} font-size="7" font-family="var(--font-mono)" opacity="0.6">MCP</text>
        <text x="318" y="190" fill={F.muted} font-size="9" font-family="var(--font-sans)">Requisition Server</text>
        <text x="286" y="206" fill={F.muted} font-size="8" font-family="var(--font-sans)" opacity="0.6">list_reqs, create_req...</text>

        {/* Arrow down */}
        <path d="M160 216 L160 240" stroke={F.accent} stroke-width="1.5" />
        <path d="M156 236 L160 244 L164 236" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* Database response */}
        <rect x="70" y="250" width="380" height="44" rx="6" fill="none" stroke={F.border} stroke-width="1.5" />
        <text x="86" y="270" fill={F.muted} font-size="8" font-family="var(--font-sans)">Returns structured data:</text>
        <text x="86" y="286" fill={F.text} font-size="9" font-family="var(--font-mono)">&#123; name: "Maria Pereira", match: 94, skills: ["React", "Go", "AI"] &#125;</text>

        {/* Arrow down */}
        <path d="M240 296 L240 320" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 316 L240 324 L244 316" fill="none" stroke={F.accent} stroke-width="1.5" />

        {/* Rendered component */}
        <rect x="70" y="330" width="380" height="38" rx="8" fill="none" stroke={F.accent} stroke-width="2" />
        <circle cx="96" cy="349" r="12" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="96" y="353" text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
        <text x="116" y="345" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="700">Maria Pereira</text>
        <text x="116" y="360" fill={F.muted} font-size="8" font-family="var(--font-sans)">Sr. Engineer · 94% match</text>
        <rect x="340" y="340" width="40" height="18" rx="9" fill={F.accent} opacity="0.12" />
        <text x="360" y="353" text-anchor="middle" fill={F.accent} font-size="7.5" font-family="var(--font-sans)">React</text>
        <rect x="384" y="340" width="28" height="18" rx="9" fill={F.accent} opacity="0.12" />
        <text x="398" y="353" text-anchor="middle" fill={F.accent} font-size="7.5" font-family="var(--font-sans)">Go</text>
        <rect x="416" y="340" width="24" height="18" rx="9" fill={F.accent} opacity="0.12" />
        <text x="428" y="353" text-anchor="middle" fill={F.accent} font-size="7.5" font-family="var(--font-sans)">AI</text>
      </svg>
    ),
    15: () => (
      // Pin to canvas — card in center, pinned copy in left panel
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* App frame */}
        <rect x="16" y="6" width="448" height="368" rx="10" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Left panel */}
        <rect x="16" y="6" width="100" height="300" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="66" y="28" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">PINNED</text>
        {/* Pinned card in left panel */}
        <rect x="26" y="38" width="80" height="56" rx="4" fill="none" stroke={F.accent} stroke-width="2" />
        <circle cx="44" cy="56" r="10" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="44" y="60" text-anchor="middle" fill={F.accent} font-size="6" font-family="var(--font-sans)" font-weight="600">MP</text>
        <text x="62" y="56" fill={F.text} font-size="7" font-family="var(--font-sans)" font-weight="600">Maria P.</text>
        <text x="62" y="68" fill={F.muted} font-size="6" font-family="var(--font-sans)">94% match</text>
        <text x="66" y="88" text-anchor="middle" fill={F.accent} font-size="6" font-family="var(--font-sans)" font-weight="500">Pinned</text>

        {/* Center: AI output with card */}
        <rect x="120" y="6" width="344" height="300" rx="0" fill="none" stroke={F.border} stroke-width="1" />
        {/* A candidate card in the response */}
        <rect x="144" y="40" width="288" height="108" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />
        <circle cx="174" cy="72" r="16" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="174" y="76" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">MP</text>
        <text x="200" y="66" fill={F.text} font-size="11" font-family="var(--font-sans)" font-weight="700">Maria Pereira</text>
        <text x="200" y="82" fill={F.muted} font-size="9" font-family="var(--font-sans)">Sr. Engineer · 94% match</text>
        {/* Pin button highlighted */}
        <rect x="384" y="56" width="38" height="20" rx="10" fill={F.accent} />
        <text x="403" y="70" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)">Pin</text>
        {/* Skill pills */}
        {['React', 'Go', 'AI'].map((s, i) => (
          <g key={i}>
            <rect x={160 + i * 52} y={100} width={44} height={18} rx="9" fill={F.accent} opacity="0.12" />
            <text x={182 + i * 52} y={113} text-anchor="middle" fill={F.accent} font-size="7.5" font-family="var(--font-sans)">{s}</text>
          </g>
        ))}

        {/* Arrow from card to left panel */}
        <path d="M144 78 L112 64" stroke={F.accent} stroke-width="2" stroke-dasharray="4 3" />
        <path d="M116 60 L108 62 L114 68" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Annotation */}
        <text x="240" y="190" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Pinned cards stay in the left panel</text>
        <text x="240" y="206" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">across conversations</text>

        {/* Prompt bar */}
        <line x1="16" y1="306" x2="464" y2="306" stroke={F.border} stroke-width="1" />
        <rect x="32" y="316" width="20" height="20" rx="4" fill="none" stroke={F.border} stroke-width="1.2" />
        <line x1="37" y1="323" x2="47" y2="323" stroke={F.border} stroke-width="1" />
        <line x1="37" y1="328" x2="47" y2="328" stroke={F.border} stroke-width="1" />
        <text x="64" y="330" fill={F.muted} font-size="9" font-family="var(--font-sans)">Ask anything... (/ for commands, ↑↓ for history)</text>
        <circle cx="448" cy="326" r="12" fill={F.accent} />
        <path d="M448 331 L448 322 M444 325 L448 321 L452 325" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

        {/* Bottom bar */}
        <line x1="16" y1="346" x2="464" y2="346" stroke={F.border} stroke-width="1" />
        <circle cx="36" cy="360" r="10" fill={F.accent} />
        <text x="36" y="364" text-anchor="middle" fill="white" font-size="8" font-family="var(--font-sans)" font-weight="700">AI</text>
        <text x="54" y="364" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Recruiting</text>
        <text x="114" y="364" fill={F.muted} font-size="8" font-family="var(--font-sans)">&#8964;</text>
        {[0,1,2,3,4].map(i => (
          <circle key={i} cx={240 + (i - 2) * 32} cy={360} r="9" fill="none" stroke={F.border} stroke-width="1.2" />
        ))}
        <circle cx="448" cy="360" r="10" fill={F.bg} stroke={F.border} stroke-width="1.2" />
        <text x="448" y="364" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
      </svg>
    ),
    17: () => (
      // Skip links evolved: side-by-side comparison, old vs new
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Labels */}
        <text x="128" y="20" text-anchor="middle" fill="#b91c1c" font-size="11" font-family="var(--font-sans)" font-weight="600">Traditional layout</text>
        <text x="352" y="20" text-anchor="middle" fill={F.accent} font-size="11" font-family="var(--font-sans)" font-weight="600">Bottom-up layout</text>

        {/* OLD: nav on top blocks keyboard users */}
        <rect x="32" y="34" width="192" height="296" rx="8" fill="none" stroke="#b91c1c" stroke-width="1.5" opacity="0.7" />

        {/* Top nav bar — the barrier */}
        <rect x="32" y="34" width="192" height="46" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5" opacity="0.8" />
        <text x="128" y="62" text-anchor="middle" fill="#b91c1c" font-size="10" font-family="var(--font-sans)" font-weight="500">Navigation bar</text>

        {/* Skip link band */}
        <rect x="46" y="86" width="164" height="24" rx="4" fill="#fef2f2" stroke="#b91c1c" stroke-width="1" stroke-dasharray="3 2" />
        <text x="128" y="103" text-anchor="middle" fill="#b91c1c" font-size="8" font-family="var(--font-sans)">← "Skip to content" link needed</text>

        {/* Arrow showing keyboard user must pass nav */}
        <path d="M128 80 L128 86" stroke="#b91c1c" stroke-width="1.5" />
        <path d="M58 118 L58 148" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="3 2" />
        <path d="M54 144 L58 152 L62 144" fill="none" stroke="#b91c1c" stroke-width="1.5" />

        {/* Content area */}
        <rect x="46" y="118" width="164" height="148" rx="4" fill="none" stroke={F.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="128" y="196" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">Content area</text>

        {/* Footer */}
        <rect x="32" y="280" width="192" height="50" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="128" y="310" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Footer</text>

        {/* Problem callout */}
        <text x="128" y="354" text-anchor="middle" fill="#b91c1c" font-size="10" font-family="var(--font-sans)" font-weight="500">Keyboard users hit nav first</text>

        {/* NEW: nav at bottom, nothing to skip */}
        <rect x="256" y="34" width="192" height="296" rx="8" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Prompt at top — first thing you reach */}
        <rect x="274" y="46" width="156" height="36" rx="18" fill="none" stroke={F.accent} stroke-width="2" />
        <text x="352" y="70" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="500">Prompt input</text>
        <text x="274" y="100" fill={F.muted} font-size="8" font-family="var(--font-sans)">← Focus lands here on load</text>

        {/* Content area — open, nothing blocking */}
        <rect x="270" y="118" width="164" height="148" rx="4" fill="none" stroke={F.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="352" y="186" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">AI output</text>
        <text x="352" y="204" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">(grows upward)</text>

        {/* Bottom nav — below content */}
        <rect x="256" y="278" width="192" height="52" rx="8" fill={F.bg} stroke={F.accent} stroke-width="1.5" />
        {['Reqs', 'Pipe', 'Reports', 'More'].map((label, i) => (
          <text key={i} x={284 + i * 46} y={310} text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-sans)">{label}</text>
        ))}

        {/* Solution callout */}
        <text x="352" y="354" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="500">Nothing to skip past</text>

        {/* VS divider */}
        <text x="240" y="196" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)" font-weight="700">vs</text>
      </svg>
    ),
    18: () => (
      // New landmark vocabulary: accurate 5-region layout
      // Three columns on top, full-width prompt bar, full-width control center
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Outer frame */}
        <rect x="30" y="10" width="420" height="330" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* === Row 1: Three columns (top area) === */}

        {/* Left panel */}
        <rect x="30" y="10" width="100" height="230" rx="8" fill={F.bg} stroke={F.border} stroke-width="1.5" />
        <text x="80" y="55" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-mono)">&lt;section&gt;</text>
        <text x="80" y="74" text-anchor="middle" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Left panel</text>
        <text x="80" y="92" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">aria-label=</text>
        <text x="80" y="104" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">"Left panel"</text>
        <text x="80" y="130" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">TOC + Pins</text>

        {/* Center: AI output */}
        <rect x="134" y="10" width="212" height="230" rx="0" fill="none" stroke={F.accent} stroke-width="2" />
        <text x="240" y="55" text-anchor="middle" fill={F.accent} font-size="9" font-family="var(--font-mono)" font-weight="600">&lt;main&gt;</text>
        <text x="240" y="76" text-anchor="middle" fill={F.accent} font-size="12" font-family="var(--font-sans)" font-weight="700">AI Output</text>
        <text x="240" y="96" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">aria-label="AI output"</text>
        <text x="240" y="130" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Response stream</text>

        {/* Right panel */}
        <rect x="350" y="10" width="100" height="230" rx="8" fill={F.bg} stroke={F.border} stroke-width="1.5" />
        <text x="400" y="55" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-mono)">&lt;section&gt;</text>
        <text x="400" y="74" text-anchor="middle" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Right panel</text>
        <text x="400" y="92" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">aria-label=</text>
        <text x="400" y="104" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">"Right panel"</text>
        <text x="400" y="130" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Filters</text>

        {/* === Row 2: Prompt input — full width === */}
        <rect x="30" y="244" width="420" height="48" rx="0" fill="none" stroke={F.accent} stroke-width="1.5" />
        <text x="240" y="265" text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-mono)">&lt;section aria-label="Prompt input"&gt;</text>
        <text x="240" y="282" text-anchor="middle" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">Prompt input</text>

        {/* === Row 3: Control center — full width === */}
        <rect x="30" y="296" width="420" height="44" rx="8" fill={F.bg} stroke={F.accent} stroke-width="1.5" />
        <text x="240" y="314" text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-mono)">&lt;nav aria-label="Control center"&gt;</text>
        <text x="240" y="332" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">Control center — navigation, notifications, session</text>

        {/* Callout */}
        <text x="240" y="366" text-anchor="middle" fill={F.text} font-size="10" font-family="var(--font-sans)">No &lt;header&gt; or &lt;footer&gt; — only &lt;section&gt; and &lt;nav&gt; with aria-label</text>
      </svg>
    ),
    19: () => (
      // Response history as TOC: left panel with numbered anchors
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Left panel — TOC */}
        <rect x="24" y="16" width="144" height="316" rx="8" fill={F.bg} stroke={F.accent} stroke-width="2" />
        <text x="96" y="44" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">Response TOC</text>
        <line x1="38" y1="56" x2="154" y2="56" stroke={F.border} stroke-width="1" />

        {/* TOC items */}
        {['Open roles', 'Pipeline stats', 'Top candidate', 'Salary data'].map((label, i) => (
          <g key={i}>
            <text x="46" y={86 + i * 44} fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">{i + 1}.</text>
            <text x="62" y={86 + i * 44} fill={i === 2 ? F.accent : F.muted} font-size="9.5" font-family="var(--font-sans)" font-weight={i === 2 ? '600' : '400'}>{label}</text>
            {i === 2 && <rect x="36" y={70 + i * 44} width="126" height="24" rx="4" fill={F.accent} opacity="0.08" />}
          </g>
        ))}

        {/* Connecting lines to center */}
        <path d="M168 156 L192 156" stroke={F.accent} stroke-width="1.5" stroke-dasharray="3 2" />

        {/* Center panel — response sections */}
        <rect x="192" y="16" width="264" height="316" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />

        {/* Response sections stacked */}
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <rect x="206" y={32 + i * 72} width="236" height="60" rx="5" fill="none" stroke={i === 2 ? F.accent : F.border} stroke-width={i === 2 ? 2 : 1} />
            <text x="220" y={56 + i * 72} fill={i === 2 ? F.accent : F.text} font-size="10" font-family="var(--font-sans)" font-weight="600">
              {'H1: ' + ['Open roles', 'Pipeline stats', 'Top candidate', 'Salary data'][i]}
            </text>
            <text x="220" y={76 + i * 72} fill={F.muted} font-size="8" font-family="var(--font-sans)">tabindex="-1" · each response is a chapter</text>
          </g>
        ))}

        {/* Label */}
        <text x="240" y="364" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Click TOC item → focus jumps to that response section</text>
      </svg>
    ),
    20: () => (
      // Coexistence: modal floating over the canvas
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Canvas behind (dimmed) */}
        <rect x="36" y="16" width="408" height="300" rx="8" fill="none" stroke={F.border} stroke-width="1.5" opacity="0.4" />
        <rect x="36" y="266" width="408" height="50" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" opacity="0.4" />
        <text x="240" y="126" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)" opacity="0.4">Canvas (behind)</text>

        {/* Modal overlay */}
        <rect x="96" y="48" width="288" height="252" rx="12" fill={F.bg} stroke={F.accent} stroke-width="2" />

        {/* Modal header */}
        <text x="120" y="80" fill={F.text} font-size="13" font-family="var(--font-sans)" font-weight="700">Create Requisition</text>
        <text x="364" y="80" text-anchor="end" fill={F.muted} font-size="11" font-family="var(--font-sans)">Step 1 of 3</text>

        <line x1="110" y1="94" x2="370" y2="94" stroke={F.border} stroke-width="1" />

        {/* Form fields */}
        <text x="120" y="122" fill={F.muted} font-size="9" font-family="var(--font-sans)">Job title</text>
        <rect x="120" y="128" width="240" height="30" rx="5" fill="none" stroke={F.border} stroke-width="1" />
        <text x="130" y="148" fill={F.text} font-size="10" font-family="var(--font-sans)">Senior Engineer</text>

        <text x="120" y="178" fill={F.muted} font-size="9" font-family="var(--font-sans)">Department</text>
        <rect x="120" y="184" width="240" height="30" rx="5" fill="none" stroke={F.border} stroke-width="1" />
        <text x="130" y="204" fill={F.text} font-size="10" font-family="var(--font-sans)">Engineering</text>

        {/* Buttons */}
        <rect x="247" y="248" width="56" height="28" rx="5" fill="none" stroke={F.border} stroke-width="1" />
        <text x="275" y="266" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Cancel</text>
        <rect x="310" y="248" width="56" height="28" rx="5" fill={F.accent} />
        <text x="338" y="266" text-anchor="middle" fill="white" font-size="9" font-family="var(--font-sans)">Next</text>

        {/* Arrow from prompt to modal */}
        <path d="M240 332 L240 304" stroke={F.accent} stroke-width="1.5" />
        <path d="M236 308 L240 300 L244 308" fill="none" stroke={F.accent} stroke-width="1.5" />
        <rect x="120" y="336" width="240" height="32" rx="16" fill="none" stroke={F.accent} stroke-width="1.5" />
        <text x="240" y="357" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">"Create a new requisition"</text>
      </svg>
    ),
    4: () => (
      // From pages to canvases: transformation arrow
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* Left: old page model */}
        <rect x="24" y="48" width="156" height="254" rx="8" fill="none" stroke={F.border} stroke-width="1.5" />
        <rect x="24" y="48" width="156" height="38" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="102" y="72" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Banner</text>
        <rect x="24" y="88" width="156" height="26" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="102" y="106" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Nav</text>
        <rect x="34" y="122" width="136" height="120" rx="3" fill="none" stroke={F.border} stroke-width="1" stroke-dasharray="3 2" />
        <text x="102" y="188" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">Static page</text>
        <rect x="24" y="256" width="156" height="46" rx="8" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="102" y="284" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Footer</text>

        <text x="102" y="328" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)" font-weight="500">Documents</text>

        {/* Arrow */}
        <path d="M196 174 L284 174" stroke={F.accent} stroke-width="2" />
        <path d="M278 170 L286 174 L278 178" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Right: new canvas model */}
        <rect x="300" y="48" width="156" height="254" rx="8" fill="none" stroke={F.accent} stroke-width="2" />

        {/* Three columns */}
        <rect x="300" y="48" width="36" height="200" rx="8" fill={F.bg} stroke={F.accent} stroke-width="1" opacity="0.5" />
        <rect x="338" y="48" width="82" height="200" rx="0" fill="none" stroke={F.accent} stroke-width="1.5" />
        <rect x="422" y="48" width="34" height="200" rx="8" fill={F.bg} stroke={F.accent} stroke-width="1" opacity="0.5" />

        {/* Labels */}
        <text x="379" y="126" text-anchor="middle" fill={F.accent} font-size="9" font-family="var(--font-sans)">AI output</text>
        <path d="M379 132 L379 110" stroke={F.accent} stroke-width="1" stroke-dasharray="2 2" />
        <path d="M376 114 L379 108 L382 114" fill="none" stroke={F.accent} stroke-width="1" />

        {/* Prompt */}
        <rect x="320" y="254" width="118" height="32" rx="16" fill="none" stroke={F.accent} stroke-width="1.5" />
        <text x="379" y="274" text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-sans)">Prompt</text>

        {/* Control center */}
        <rect x="300" y="254" width="156" height="48" rx="8" fill={F.bg} stroke={F.accent} stroke-width="1.5" />

        <text x="378" y="328" text-anchor="middle" fill={F.accent} font-size="10" font-family="var(--font-sans)" font-weight="600">Responses</text>

        {/* Bottom labels */}
        <text x="102" y="362" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Pre-authored, static</text>
        <text x="378" y="362" text-anchor="middle" fill={F.accent} font-size="9" font-family="var(--font-sans)">Composed on demand</text>
      </svg>
    ),
    23: () => (
      // 20 pattern examples — numbered grid
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        {/* 4x5 grid of pattern numbers */}
        {Array.from({length: 20}, (_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = 80 + col * 80;
          const cy = 60 + row * 80;
          // Highlight a few to show variety
          const highlights = new Set([0, 4, 9, 11, 13, 16, 19]);
          const isHL = highlights.has(i);
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="26" fill={isHL ? F.accent : 'none'} fill-opacity={isHL ? 0.1 : 0} stroke={isHL ? F.accent : F.border} stroke-width={isHL ? 2 : 1.2} />
              <text x={cx} y={cy + 5} text-anchor="middle" fill={isHL ? F.accent : F.muted} font-size="12" font-family="var(--font-sans)" font-weight={isHL ? '700' : '400'}>{i + 1}</text>
            </g>
          );
        })}
        {/* Bottom label */}
        <text x="240" y="360" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">20 examples from the full catalog of 71 patterns</text>
      </svg>
    ),
    22: () => (
      // 71 Patterns overview — grid of category labels
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="30" text-anchor="middle" fill={F.text} font-size="14" font-family="var(--font-sans)" font-weight="700">71 Patterns Across 14 Categories</text>

        {/* Grid of category pills */}
        {[
          ['Established (10)', 'Output & Content (6)', 'Navigation (6)', 'Data Interaction (6)'],
          ['Workspace (6)', 'Collaboration (6)', 'Forms & Input (6)', 'Feedback & Status (6)'],
          ['Accessibility (6)', 'Settings (6)', 'AI-Native (5)', 'Trust & Safety (5)'],
          ['Multimodal (6)', 'Mobile (6)', '', ''],
        ].map((row, ri) =>
          row.map((label, ci) => {
            if (!label) return null;
            const x = 28 + ci * 114;
            const y = 52 + ri * 46;
            const isNew = label.includes('AI-Native') || label.includes('Trust') || label.includes('Multimodal') || label.includes('Mobile');
            return (
              <g key={`${ri}-${ci}`}>
                <rect x={x} y={y} width={108} height={36} rx="6" fill={isNew ? F.accent : F.bg} fill-opacity={isNew ? 0.1 : 1} stroke={isNew ? F.accent : F.border} stroke-width={isNew ? 1.5 : 1} />
                <text x={x + 54} y={y + 22} text-anchor="middle" fill={isNew ? F.accent : F.text} font-size="8" font-family="var(--font-sans)" font-weight="500">{label}</text>
              </g>
            );
          })
        )}

        {/* Legend */}
        <rect x="140" y="244" width="12" height="12" rx="2" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="158" y="254" fill={F.muted} font-size="8" font-family="var(--font-sans)">Adapted from existing</text>
        <rect x="280" y="244" width="12" height="12" rx="2" fill={F.accent} fill-opacity="0.1" stroke={F.accent} stroke-width="1" />
        <text x="298" y="254" fill={F.muted} font-size="8" font-family="var(--font-sans)">New for AI interfaces</text>

        {/* Bottom callout */}
        <text x="240" y="290" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Each pattern: how it works today, what is awkward, how it works in the new model, accessibility notes</text>
      </svg>
    ),

    1: () => (
      // Section divider: The Problem
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="140" text-anchor="middle" fill={F.border} font-size="90" font-family="var(--font-sans)" font-weight="700">1</text>
        <text x="240" y="200" text-anchor="middle" fill={F.text} font-size="24" font-family="var(--font-sans)" font-weight="700">The Problem</text>
        <line x1="210" y1="216" x2="270" y2="216" stroke={F.accent} stroke-width="3" stroke-linecap="round" />
        <text x="240" y="248" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)">What's wrong with the interface we've been building for 30 years</text>
      </svg>
    ),
    5: () => (
      // Section divider: The Model
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="140" text-anchor="middle" fill={F.border} font-size="90" font-family="var(--font-sans)" font-weight="700">2</text>
        <text x="240" y="200" text-anchor="middle" fill={F.text} font-size="24" font-family="var(--font-sans)" font-weight="700">The Model</text>
        <line x1="210" y1="216" x2="270" y2="216" stroke={F.accent} stroke-width="3" stroke-linecap="round" />
        <text x="240" y="248" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)">A new spatial architecture built from the prompt up</text>
      </svg>
    ),
    11: () => (
      // Section divider: The AI Layer
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="140" text-anchor="middle" fill={F.border} font-size="90" font-family="var(--font-sans)" font-weight="700">3</text>
        <text x="240" y="200" text-anchor="middle" fill={F.text} font-size="24" font-family="var(--font-sans)" font-weight="700">The AI Layer</text>
        <line x1="210" y1="216" x2="270" y2="216" stroke={F.accent} stroke-width="3" stroke-linecap="round" />
        <text x="240" y="248" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)">What the AI puts on the canvas and how users keep it</text>
      </svg>
    ),
    16: () => (
      // Section divider: Built for Everyone
      <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
        <text x="240" y="140" text-anchor="middle" fill={F.border} font-size="90" font-family="var(--font-sans)" font-weight="700">4</text>
        <text x="240" y="200" text-anchor="middle" fill={F.text} font-size="24" font-family="var(--font-sans)" font-weight="700">Built for Everyone</text>
        <line x1="210" y1="216" x2="270" y2="216" stroke={F.accent} stroke-width="3" stroke-linecap="round" />
        <text x="240" y="248" text-anchor="middle" fill={F.muted} font-size="12" font-family="var(--font-sans)">Why this model is more accessible by design</text>
      </svg>
    ),
  };

  // Default illustration for slides without a custom one
  const defaultIllustration = () => (
    <svg viewBox="0 0 480 380" class="w-full" aria-hidden="true">
      <rect x="120" y="95" width="240" height="190" rx="10" fill="none" stroke={F.border} stroke-width="1.5" stroke-dasharray="6 3" />
      <text x="240" y="198" text-anchor="middle" fill={F.muted} font-size="13" font-family="var(--font-sans)">Slide {order}</text>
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
  const dividerOrders = new Set([1, 5, 11, 16, 21]);
  const isDivider = dividerOrders.has(slide.order);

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
      {isDivider ? (
        /* Section dividers: centered, full-width, no illustration */
        <div class={`flex items-center justify-center ${isFullscreen ? 'flex-1 p-8 md:p-16' : 'py-16 md:py-24 px-6'}`}>
          <div class="text-center max-w-xl">
            <p class={`text-[var(--color-primary)] font-bold mb-4 ${isFullscreen ? 'text-8xl md:text-[10rem]' : 'text-6xl md:text-8xl'}`}>
              {({1:'1', 5:'2', 11:'3', 16:'4', 21:'5'} as Record<number,string>)[slide.order] || ''}
            </p>
            <h2 class={`font-bold text-[var(--color-primary)] mb-3 ${isFullscreen ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>
              {slide.title}
            </h2>
            <div class="w-16 h-0.5 bg-[var(--color-accent)] mx-auto mb-4 rounded-full" />
            <div class={`text-[var(--color-text-muted)] ${isFullscreen ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>
              {renderContent(slide.content)}
            </div>
          </div>
        </div>
      ) : (
        /* Content slides: illustration left, text right (stacks on mobile) */
        <div class={`${isFullscreen ? 'flex-1 flex items-center justify-center p-6 md:p-12' : 'p-4 md:p-8'}`}>
          <div class={`flex flex-col md:flex-row gap-6 md:gap-8 items-start ${isFullscreen ? 'max-w-6xl w-full' : 'w-full'}`}>
            {/* Illustration (left) */}
            <div class={`w-full md:w-1/2 shrink-0 ${isFullscreen ? 'md:w-[55%]' : ''}`}>
              <div class="aspect-video">
                <SlideIllustration order={slide.order} />
              </div>
            </div>

            {/* Text content (right) */}
            <div class="w-full md:w-1/2 flex flex-col justify-center">
              <h2 class={`font-bold text-[var(--color-primary)] mb-3 ${isFullscreen ? 'text-2xl md:text-4xl' : 'text-lg md:text-xl'}`}>
                {slide.title}
              </h2>
              <div class={`${isFullscreen ? 'text-base md:text-lg' : 'text-sm'}`}>
                {renderContent(slide.content)}
              </div>
            </div>
          </div>
        </div>
      )}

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
