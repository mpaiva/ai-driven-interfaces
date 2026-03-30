# Illustration Design Guidelines

Lessons learned from iterating on the slide deck and pattern catalog with Marcelo Paiva.

## Core Principles

### 1. The prototype is the source of truth
Every illustration that shows the AI interface must match the actual prototype layout: prompt bar at the bottom, bottom bar with AI badge / Recruiting / icons / MP avatar, conversation starters centered in the blank slate. When in doubt, screenshot the prototype and match it.

### 2. Diagrammatic, not literal
Use colored placeholder rectangles instead of actual text inside UI elements. No "Senior Engineer" in form fields — use a colored bar. No "Cancel" in buttons — use a filled/outlined rectangle. The shapes communicate structure; the text descriptions beside the illustration provide the detail.

### 3. Before/after is the default format
Every pattern illustration shows "Today" on the left and "New" on the right, separated by an arrow. The audience instantly understands the comparison without reading anything.

### 4. The prompt bar is always at the bottom
On the "New" side, the prompt bar must appear at the bottom of the panel. This is the single most important visual rule — it reinforces the dissertation's core thesis. The prompt bar has: rounded rect, text placeholder bar, send circle with up-arrow.

### 5. No captions inside or below the illustration
The pattern name, category, and description are already shown in the card UI. The illustration should communicate visually without text labels. Panel labels ("Today" / "New") and the arrow are the only text.

---

## Technical Specifications

### ViewBox and Sizing
- **ViewBox:** `960 x 400` for all pattern illustrations
- **Container:** `max-w-2xl` wrapper, renders at ~672px max
- **Aspect ratio:** ~2.4:1 (wide landscape)

### Layout Grid
```
Left panel:   x=20,  y=20,  w=420, h=360, rx=10
Arrow:        x=480, y=204, fontSize=18
Right panel:  x=520, y=20,  w=420, h=360, rx=10

Left content: x=60,  y=66,  w=340, h=280, rx=6  (page/app frame)
Right content: x=560, y=66, w=340, h=280, rx=6  (canvas frame)

Prompt bar:   x=580, y=322, w=300, h=22,  rx=11
Send circle:  cx=866, cy=333, r=8
```

### Colors
| Variable | Usage | Side |
|----------|-------|------|
| `surfAlt` | Panel backgrounds, form field fills | Both |
| `border` | Strokes, placeholder bars, nav items | Left (Today) |
| `muted` | Labels, annotations, arrows | Both |
| `primary` | "Today" label, title bars, text content | Both |
| `accent` | Strokes, highlights, active elements, buttons | Right (New) |

### Opacity Scale
| Opacity | Usage |
|---------|-------|
| 1.0 | Panel backgrounds, "Today"/"New" labels |
| 0.5-0.7 | Title bars, active elements, heading bars |
| 0.3-0.4 | Step indicators, field highlights |
| 0.15-0.25 | Content placeholder bars, inactive elements |
| 0.06-0.08 | Dim overlays, upcoming/faded elements |
| **Never below 0.06** | |

### Stroke Widths
| Width | Usage |
|-------|-------|
| 2 | Modal/card borders (primary focus element) |
| 1.5 | Panel backgrounds, active buttons, prompt bar |
| 1-1.2 | Secondary cards, form field borders |
| 0.5-0.8 | Divider lines, inactive elements |

### Text
| Size | Usage |
|------|-------|
| 11 | "Today" and "New" panel labels |
| 18 | Arrow between panels |
| 8 | Annotations (used sparingly) |
| 7 | Small labels (if absolutely needed) |
| **Font:** | `fontFamily="var(--font-sans)"` |
| **Weight:** | 700 for labels, 600 for emphasis |

### Buttons
- Height: 16px
- Border radius: rx=5
- Gap between buttons: 12px minimum
- Left side: `fill="white" stroke={border}` / `fill={border}`
- Right side: `fill="white" stroke={accent}` / `fill={accent}`

### Element Count
- Target: 25-35 elements per illustration
- Minimum: 20 (anything less looks sparse)
- Maximum: 45 (anything more gets noisy)

---

## Pattern-Specific Rules

### Established Patterns (1-10)
- Left: show a realistic page with header bar, nav bar, content
- Right: show the AI canvas with the component floating over it
- The key message: same component, different way to reach it

### AI-Native Patterns (51-55)
- Left: "No equivalent" — show a mostly empty or generic panel
- Right: the AI feature as the star
- Use accent color more prominently

### Trust & Safety (56-60)
- Warning: `#ea580c` (orange)
- Verified: `#16a34a` (green)
- Error/danger: `#dc2626` (red)
- Always pair with accent as the primary highlight

### Multimodal (61-64, 71)
- Voice: waveform bars (8-12 vertical rectangles with varying heights)
- Vision: camera frame rectangle with LIVE badge
- Show mic and send buttons in the prompt bar

### Mobile (65-70)
- Show phone frame: `rx=8`, width ~80, height ~92
- Bottom sheet: three snap positions (peek/half/full)
- Touch gestures: dashed arrow paths

---

## Quality Checklist

Before committing any illustration, verify:

- [ ] ViewBox is 960x400
- [ ] "Today" and "New" labels present at y=46
- [ ] Arrow at x=480, y=204
- [ ] Left side uses border/muted colors only
- [ ] Right side uses accent color
- [ ] Prompt bar at bottom of right side with send circle
- [ ] No text inside UI elements (buttons, fields, etc.)
- [ ] No captions below the panels
- [ ] Panel backgrounds at full opacity (no reduced opacity on panels)
- [ ] Modal/card strokes at 2
- [ ] Minimum opacity 0.06 for any visible element
- [ ] Buttons well-spaced (12px+ gap)
- [ ] 25-35 elements total
- [ ] Builds clean: `npx astro build`

---

## JSX/SVG Attribute Reference

Always use camelCase in Preact JSX:
```
strokeWidth (not stroke-width)
strokeLinecap (not stroke-linecap)
strokeLinejoin (not stroke-linejoin)
strokeDasharray (not stroke-dasharray)
textAnchor (not text-anchor)
fontFamily (not font-family)
fontSize (not font-size)
fontWeight (not font-weight)
```

Colors are JS string variables, not CSS var() calls:
```tsx
const accent = 'var(--color-accent)';
// Use as: fill={accent}  NOT  fill="var(--color-accent)"
```
