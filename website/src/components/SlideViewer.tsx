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
        <path d={`M${x0 + 343} ${y + 14} L${x0 + 349} ${y + 14} M${x0 + 346} ${y + 11} L${x0 + 346} ${y + 17}`} stroke="white" stroke-width="1.5" />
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
    1: () => (
      // Traditional layout: banner, nav, main, footer
      <svg viewBox="0 0 400 260" class="w-full" aria-hidden="true">
        <text x="200" y="14" text-anchor="middle" fill={F.muted} font-size="9" font-family="var(--font-sans)">Same layout since 1995</text>
        <rect x="40" y="22" width="320" height="220" rx="6" fill="none" stroke={F.border} stroke-width="1.5" />
        {/* Banner */}
        <rect x="40" y="22" width="320" height="30" rx="6" fill={F.bg} stroke={F.border} stroke-width="1" />
        <rect x="52" y="30" width="40" height="14" rx="2" fill={F.border} opacity="0.5" />
        <text x="60" y="40" fill={F.muted} font-size="7" font-family="var(--font-sans)">Logo</text>
        <text x="280" y="40" fill={F.muted} font-size="7" font-family="var(--font-sans)">Sign in</text>
        <text x="320" y="40" fill={F.muted} font-size="7" font-family="var(--font-sans)">Help</text>
        {/* Nav bar */}
        <rect x="40" y="54" width="320" height="22" fill={F.bg} stroke={F.border} stroke-width="1" />
        {['Home', 'Dashboard', 'Reports', 'Settings', 'Users'].map((l, i) => (
          <text key={i} x={80 + i * 60} y={69} text-anchor="middle" fill={F.muted} font-size="7.5" font-family="var(--font-sans)">{l}</text>
        ))}
        {/* Main content */}
        <rect x="52" y="86" width="296" height="120" rx="3" fill="none" stroke={F.border} stroke-width="1" stroke-dasharray="4 2" />
        <text x="200" y="146" text-anchor="middle" fill={F.muted} font-size="10" font-family="var(--font-sans)">Pre-authored main content</text>
        <text x="200" y="160" text-anchor="middle" fill={F.border} font-size="8" font-family="var(--font-sans)">The system decides what you see</text>
        {/* Footer */}
        <rect x="40" y="214" width="320" height="28" rx="6" fill={F.bg} stroke={F.border} stroke-width="1" />
        <text x="200" y="232" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)">Footer · Legal · Contact · Privacy</text>
      </svg>
    ),
    2: () => (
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
    3: () => (
      // Prompt as entry point with conversation starters
      <svg viewBox="0 0 400 300" class="w-full" aria-hidden="true">
        <AppFrame h={300}>
          <text x="200" y="105" text-anchor="middle" fill={F.text} font-size="12" font-family="var(--font-sans)" font-weight="700">What do you need today?</text>
          <text x="200" y="122" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Ask anything or start with one of these</text>
          {/* 2x2 conversation starters */}
          {[['Open requisitions', 'Find candidates'], ['Hiring pipeline', 'Candidate profile']].map((row, ri) =>
            row.map((label, ci) => {
              const cx = 148 + ci * 104;
              const cy = 136 + ri * 32;
              return (
                <g key={`${ri}-${ci}`}>
                  <rect x={cx} y={cy} width={96} height={24} rx="12" fill="none" stroke={F.border} stroke-width="1.2" />
                  <text x={cx + 48} y={cy + 16} text-anchor="middle" fill={F.text} font-size="8" font-family="var(--font-sans)">{label}</text>
                </g>
              );
            })
          )}
          {/* Annotation arrow pointing to starters */}
          <path d="M120 155 L144 155" stroke={F.accent} stroke-width="1.2" stroke-dasharray="3 2" />
          <text x="52" y="152" fill={F.accent} font-size="7" font-family="var(--font-sans)">Conversation</text>
          <text x="52" y="162" fill={F.accent} font-size="7" font-family="var(--font-sans)">starters</text>
          <PromptBar y={242} />
          <BottomBar y={272} />
        </AppFrame>
      </svg>
    ),
    4: () => (
      // Content flows upward from the prompt
      <svg viewBox="0 0 400 300" class="w-full" aria-hidden="true">
        <AppFrame h={300}>
          {/* Response sections stacking upward */}
          {['Open Requisitions', 'Pipeline Summary', 'Top Candidate'].map((label, i) => (
            <g key={i}>
              <rect x="60" y={70 + i * 52} width="280" height="42" rx="4" fill="none" stroke={F.border} stroke-width={1.2} opacity={1 - i * 0.15} />
              <text x="74" y={88 + i * 52} fill={F.text} font-size="9" font-family="var(--font-sans)" font-weight="600">{label}</text>
              <rect x="74" y={94 + i * 52} width="180" height="6" rx="3" fill={F.bg} stroke="none" />
              <rect x="74" y={94 + i * 52} width={120 - i * 30} height="6" rx="3" fill={F.border} opacity="0.4" />
            </g>
          ))}
          {/* Arrow showing upward direction */}
          <path d="M360 180 L360 60" stroke={F.accent} stroke-width="1.5" stroke-dasharray="4 3" />
          <path d="M356 68 L360 56 L364 68" fill="none" stroke={F.accent} stroke-width="1.5" />
          <text x="356" y="50" text-anchor="end" fill={F.accent} font-size="8" font-family="var(--font-sans)" font-weight="500">newest</text>
          <text x="356" y="195" text-anchor="end" fill={F.muted} font-size="7" font-family="var(--font-sans)">oldest</text>
          <PromptBar y={242} />
          <BottomBar y={272} />
        </AppFrame>
      </svg>
    ),
    5: () => (
      // Bottom bar as control center with panel sliding up
      <svg viewBox="0 0 400 300" class="w-full" aria-hidden="true">
        <AppFrame h={300}>
          {/* Dimmed canvas behind */}
          <text x="200" y="60" text-anchor="middle" fill={F.border} font-size="9" font-family="var(--font-sans)">Canvas (behind panel)</text>
          {/* Panel sliding up from bottom bar */}
          <rect x="20" y="90" width="360" height="148" rx="8" fill={F.bg} stroke={F.accent} stroke-width="2" />
          <text x="40" y="112" fill={F.text} font-size="10" font-family="var(--font-sans)" font-weight="700">Requisitions</text>
          <text x="360" y="112" text-anchor="end" fill={F.muted} font-size="8" font-family="var(--font-sans)">4 open</text>
          <line x1="32" y1="120" x2="368" y2="120" stroke={F.border} stroke-width="1" />
          {/* List items inside panel */}
          {['Senior Engineer — Engineering', 'Product Designer — Product', 'Data Analyst — Analytics', 'DevOps Lead — Infrastructure'].map((item, i) => (
            <g key={i}>
              <text x="40" y={140 + i * 24} fill={F.text} font-size="8" font-family="var(--font-sans)">{item}</text>
              <rect x="320" y={130 + i * 24} width="40" height="14" rx="7" fill={F.accent} opacity="0.12" />
              <text x="340" y={140 + i * 24} text-anchor="middle" fill={F.accent} font-size="6.5" font-family="var(--font-sans)">View</text>
            </g>
          ))}
          {/* Arrow from bottom bar to panel */}
          <path d="M100 268 L100 242" stroke={F.accent} stroke-width="1.5" />
          <path d="M96 246 L100 238 L104 246" fill="none" stroke={F.accent} stroke-width="1.5" />
          <PromptBar y={242} />
          <BottomBar y={272} />
        </AppFrame>
      </svg>
    ),
    6: () => (
      // Three-column canvas with side panels visible
      <svg viewBox="0 0 400 300" class="w-full" aria-hidden="true">
        <AppFrame h={300}>
          {/* Left panel */}
          <rect x="20" y="10" width="80" height="228" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
          <text x="60" y="30" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)" font-weight="600">RESPONSE TOC</text>
          {['Open roles', 'Pipeline', 'Candidate'].map((l, i) => (
            <g key={i}>
              <text x="30" y={50 + i * 18} fill={i === 0 ? F.accent : F.muted} font-size="7" font-family="var(--font-sans)">{i+1}. {l}</text>
            </g>
          ))}
          <line x1="20" y1="100" x2="100" y2="100" stroke={F.border} stroke-width="0.5" />
          <text x="60" y="116" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)" font-weight="600">PINNED</text>
          <rect x="28" y="124" width="64" height="36" rx="3" fill="none" stroke={F.accent} stroke-width="1" />
          <text x="60" y="146" text-anchor="middle" fill={F.accent} font-size="6.5" font-family="var(--font-sans)">Maria P.</text>

          {/* Center: AI output */}
          <rect x="104" y="10" width="192" height="228" rx="0" fill="none" stroke={F.accent} stroke-width="1.5" />
          <rect x="114" y="24" width="172" height="50" rx="4" fill="none" stroke={F.border} stroke-width="1" />
          <text x="124" y="42" fill={F.text} font-size="9" font-family="var(--font-sans)" font-weight="600">Open Requisitions</text>
          <rect x="124" y="50" width="140" height="6" rx="3" fill={F.border} opacity="0.3" />
          <rect x="124" y="60" width="100" height="6" rx="3" fill={F.border} opacity="0.2" />
          <rect x="114" y="82" width="172" height="50" rx="4" fill="none" stroke={F.border} stroke-width="1" />
          <text x="124" y="100" fill={F.text} font-size="9" font-family="var(--font-sans)" font-weight="600">Pipeline Summary</text>
          <rect x="124" y="108" width="150" height="6" rx="3" fill={F.border} opacity="0.3" />
          <rect x="124" y="118" width="80" height="6" rx="3" fill={F.border} opacity="0.2" />

          {/* Right panel */}
          <rect x="300" y="10" width="80" height="228" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
          <text x="340" y="30" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)" font-weight="600">FILTERS</text>
          <rect x="308" y="40" width="64" height="14" rx="3" fill="none" stroke={F.border} stroke-width="1" />
          <text x="340" y="50" text-anchor="middle" fill={F.muted} font-size="6" font-family="var(--font-sans)">Department</text>
          <rect x="308" y="60" width="64" height="14" rx="3" fill="none" stroke={F.border} stroke-width="1" />
          <text x="340" y="70" text-anchor="middle" fill={F.muted} font-size="6" font-family="var(--font-sans)">Status</text>

          <PromptBar y={242} />
          <BottomBar y={272} />
        </AppFrame>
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
      // Pin to canvas — card in center, pinned copy in left panel
      <svg viewBox="0 0 400 300" class="w-full" aria-hidden="true">
        <AppFrame h={300}>
          {/* Left panel */}
          <rect x="20" y="10" width="80" height="228" rx="0" fill={F.bg} stroke={F.border} stroke-width="1" />
          <text x="60" y="28" text-anchor="middle" fill={F.muted} font-size="7" font-family="var(--font-sans)" font-weight="600">PINNED</text>
          {/* Pinned card in left panel */}
          <rect x="28" y="38" width="64" height="42" rx="3" fill="none" stroke={F.accent} stroke-width="2" />
          <circle cx="44" cy="52" r="8" fill={F.bg} stroke={F.border} stroke-width="1" />
          <text x="44" y="55" text-anchor="middle" fill={F.accent} font-size="5" font-family="var(--font-sans)" font-weight="600">MP</text>
          <text x="58" y="52" fill={F.text} font-size="6" font-family="var(--font-sans)" font-weight="600">Maria P.</text>
          <text x="58" y="62" fill={F.muted} font-size="5" font-family="var(--font-sans)">94% match</text>
          <text x="60" y="76" text-anchor="middle" fill={F.accent} font-size="5" font-family="var(--font-sans)" font-weight="500">Pinned</text>

          {/* Center: AI output with card */}
          <rect x="104" y="10" width="276" height="228" rx="0" fill="none" stroke={F.border} stroke-width="1" />
          {/* A candidate card in the response */}
          <rect x="124" y="40" width="220" height="80" rx="6" fill="none" stroke={F.border} stroke-width="1.5" />
          <circle cx="148" cy="64" r="12" fill={F.bg} stroke={F.border} stroke-width="1" />
          <text x="148" y="68" text-anchor="middle" fill={F.accent} font-size="8" font-family="var(--font-sans)" font-weight="600">MP</text>
          <text x="168" y="60" fill={F.text} font-size="9" font-family="var(--font-sans)" font-weight="700">Maria Pereira</text>
          <text x="168" y="73" fill={F.muted} font-size="7.5" font-family="var(--font-sans)">Sr. Engineer · 94% match</text>
          {/* Pin button highlighted */}
          <rect x="306" y="50" width="30" height="16" rx="8" fill={F.accent} />
          <text x="321" y="62" text-anchor="middle" fill="white" font-size="7" font-family="var(--font-sans)">Pin</text>
          {/* Skill pills */}
          {['React', 'Go', 'AI'].map((s, i) => (
            <g key={i}>
              <rect x={134 + i * 42} y={88} width={36} height={14} rx="7" fill={F.accent} opacity="0.12" />
              <text x={152 + i * 42} y={98} text-anchor="middle" fill={F.accent} font-size="6.5" font-family="var(--font-sans)">{s}</text>
            </g>
          ))}

          {/* Arrow from card to left panel */}
          <path d="M124 70 L96 58" stroke={F.accent} stroke-width="2" stroke-dasharray="4 3" />
          <path d="M100 54 L92 56 L98 62" fill="none" stroke={F.accent} stroke-width="2" />

          {/* Annotation */}
          <text x="200" y="150" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">Pinned cards stay in the left panel</text>
          <text x="200" y="164" text-anchor="middle" fill={F.muted} font-size="8" font-family="var(--font-sans)">across conversations</text>

          <PromptBar y={242} />
          <BottomBar y={272} />
        </AppFrame>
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
