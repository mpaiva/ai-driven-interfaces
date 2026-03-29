# Slide Deck Narrative Review

**Reviewer perspective:** UX practitioners, product designers, and design system leads at SaaS companies who are being asked to "add AI" to their products and are looking for a framework to think about it.

---

## What works well

**The opening is strong.** Slide 1 ("The Web Has Not Changed") is the right starting point. It names the thing everyone has felt but not articulated: that we have been building the same layout for 30 years. This creates immediate recognition and trust.

**The spatial argument is clear.** Slides 2-6 build a logical chain: blank slate, prompt at bottom, content upward, controls at bottom, three-column canvas. Each step follows from the last. This is the strongest section of the deck.

**The accessibility slides are the differentiator.** Slides 9-11 are what set this apart from every other "AI interface" talk. The argument that skip links are an apology for bad architecture — and that the new model eliminates the need for them — is the kind of insight that makes people rethink everything.

**Slide 12 answers the right objection.** "What about all the UI patterns we already have?" is the first question a senior designer will ask. Answering it before the conclusion is the right move.

---

## Recommendations for improvement

### 1. The cover slide needs a hook, not just a title

**Current:** Title + subtitle + author name. This is a title card, not a hook.

**Problem:** The audience doesn't yet know why they should care. A subtitle about "bottom-anchored, intent-driven interfaces" is jargon to someone who just sat down.

**Recommendation:** Add a provocative opening line that creates tension:

> "Every app you've ever designed uses the same layout.
> Banner. Navigation. Main content. Footer.
> What if AI means we don't need any of it?"

Then the title and author. The illustration (blank slate prototype) already supports this — the audience sees the answer before they hear the argument.

### 2. Slide 2 tries to do two things at once

**Current:** "Deconstruct Everything" introduces both the hypothesis (strip to minimum) AND the concept of canvas vs. page.

**Problem:** These are two different ideas. The hypothesis is "start from zero." The canvas concept is a specific answer to what you build from zero. Combining them makes neither land.

**Recommendation:** Split the message. Slide 2 should be purely about the question: *What if you started with nothing?* The blank slate illustration already carries this. The canvas concept can emerge naturally in slide 6 where it already lives.

Suggested slide 2 text:

> "What if you started with nothing?
> No banner. No navigation. No dashboard. No assumptions.
> Just a prompt and a person."

### 3. Slide 3 buries the Fitts's Law argument

**Current:** The speaker notes reference Fitts's Law and bottom placement, but the slide text doesn't make this argument explicitly.

**Problem:** "The prompt is the primary interaction surface" is an assertion. Why should the audience believe it? The Fitts's Law argument (bottom of screen = large target, always reachable by thumb on mobile, anchored permanently) is the *evidence*. It should be in the slide, not hiding in notes.

**Recommendation:** Add one line to the visible slide text:

> "On mobile, the bottom of the screen is where your thumb already is. On desktop, it's the one edge that never moves. Fitts's Law says: put the most important thing where it's easiest to reach."

### 4. The transition from "what" to "how" needs a beat

**Current:** Slides 2-6 describe the model. Slide 7 jumps to generative UI. There's no pause to let the spatial model sink in before adding the AI composition layer.

**Problem:** The audience is still processing "content flows upward" and "three-column canvas" when they're suddenly asked to think about MCP tools and runtime UI composition.

**Recommendation:** Add a brief recap/transition moment between slides 6 and 7. This could be a simple text slide:

> "That's the spatial model: prompt at the bottom, content upward, controls below, workspace on the sides.
> Now: what fills the canvas?"

This gives the audience permission to consolidate what they've learned before the next concept layer.

### 5. Slide 7 assumes too much MCP knowledge

**Current:** "The AI fetches real data via MCP tools and composes fully functional UI components from the design system."

**Problem:** Most UX practitioners don't know what MCP is. Even developers may not. The slide uses it as a given when it needs a one-line explanation.

**Recommendation:** Add context:

> "MCP (Model Context Protocol) connects the AI to your real data — your ATS, your HRIS, your pipeline. The AI doesn't make up answers. It queries real systems and composes real components with real data."

### 6. Slides 9-11 (accessibility) should be framed as a competitive advantage, not a compliance topic

**Current:** The section label says "Accessibility" which, for many in the audience, triggers thoughts of compliance checklists and WCAG audits.

**Problem:** The actual argument is much more powerful than compliance. It's that the new model is *structurally* more accessible — that good architecture eliminates the need for workarounds. That's a design argument, not a compliance argument.

**Recommendation:** Reframe the section. Instead of "Section 09 - Accessibility," use something like:

> "Section 09 - Why this is better for everyone"

Or even more directly:

> "The old model needs skip links as a workaround. This model doesn't need them at all. That's not an accessibility feature. That's better architecture."

The word "accessibility" can appear in the body, but the framing should be about architectural superiority, not about meeting requirements.

### 7. Slide 13 ends with a list instead of a feeling

**Current:** The conclusion is a progression list: "Blank slate -> Prompt input -> Dynamic output -> Persistent canvas -> Bottom-anchored control"

**Problem:** This is a summary, not a closing. The audience already knows this progression from having just watched 12 slides. Ending with a recap makes the talk feel like it ran out of energy.

**Recommendation:** End with a forward-looking statement that invites action. The dissertation's Section 9 has great closing language:

> "The web was built to deliver documents.
> AI interfaces deliver responses.
> We're still pouring responses into document containers.
> It's time to build something that fits."

Or even simpler:

> "The teams that build the first generation of native AI interfaces will define the conventions everyone else follows.
> This is an invitation to be one of those teams."

### 8. Missing: a "before and after" comparison slide

**Current:** The deck describes the new model but never shows a direct side-by-side of old vs. new in a single slide (except partially in slide 9 for skip links).

**Problem:** A side-by-side comparison is the single most persuasive visual in any "paradigm shift" presentation. The audience needs to see the contrast in one view.

**Recommendation:** Add a comparison slide early (after slide 1 or after slide 6) that shows:

Left side: Traditional SaaS app (banner, nav, dashboard, footer)
Right side: The new model (blank slate with prompt, or three-column canvas)

Label: "Supply-side vs. demand-side"

This gives the audience a visual anchor they can carry through the rest of the talk.

### 9. Speaker notes should include timing and transition cues

**Current:** Speaker notes contain content elaborations but no guidance on pacing or transitions.

**Recommendation:** Add timing targets (e.g., "2 min" per slide) and transition phrases:

> "Now that we've established the spatial model, let's look at what the AI actually puts on the canvas..."

This helps if Marcelo or someone else presents the deck live.

---

## Suggested revised slide order

| # | Title | Change |
|---|-------|--------|
| 0 | Cover | Add provocative hook before title |
| 1 | The Web Has Not Changed | Keep as-is (strong opener) |
| NEW | Supply-Side vs. Demand-Side | Side-by-side comparison visual |
| 2 | What If You Started With Nothing? | Simplified, remove canvas concept |
| 3 | The Prompt is the Entry Point | Add Fitts's Law argument to visible text |
| 4 | Content Flows Upward | Keep as-is |
| 5 | The Bottom Bar as Control Center | Keep as-is |
| 6 | A Three-Column Living Canvas | Keep as-is |
| NEW | Transition: "Now what fills the canvas?" | Brief recap + transition |
| 7 | The AI Composes the Interface | Add MCP context line |
| 8 | Pin It. Keep It. Come Back to It. | Keep as-is |
| 9 | Skip Links Are an Apology | Reframe section as "better architecture" not "accessibility" |
| 10 | New Landmarks for a New World | Keep as-is |
| 11 | Every Response is a Chapter | Keep as-is |
| 12 | It Hosts Existing Patterns | Keep as-is |
| 13 | From Pages to Canvases | Replace list with forward-looking invitation |

---

## Summary

The deck has a strong core argument and a clear logical progression. The main gaps are:
1. **The opening needs a hook** (not just a title)
2. **The "why should I believe this" evidence** (Fitts's Law) is hidden in notes
3. **The accessibility section is undersold** — it's the best part but is framed as compliance
4. **The closing is a summary when it should be a call to action**
5. **A before/after comparison slide would dramatically strengthen the pitch**

The content is there. The narrative just needs sharper transitions, bolder framing, and an ending that makes people want to build this.
