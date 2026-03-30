### Pattern 72 — Conversational Wizard

Traditional form: No conventional equivalent. Multi-step wizards present all steps inside a single modal or full-page flow. The user must complete steps in sequence within a contained UI, and the system provides no reasoning for why each field is needed or what values might be appropriate.

Friction: The modal wizard is a black box. The user fills fields without context. If they need to reference other data, they must minimize or cancel the wizard. The wizard's state is ephemeral — if the user navigates away, progress is lost. Screen reader users are trapped in a focus loop for the duration of the flow.

In the new model: The AI decomposes the wizard into a series of response cards in the conversation stream. Each step appears as its own card with context and reasoning. "Onboard a new employee" produces:

- Step 1 card: "What role is this for?" with suggestion chips pulled from open requisitions. If the user mentioned a role earlier in the session, the AI pre-fills it.
- Step 2 card: "Got it — Senior Engineer. Here's the team and manager I found." with a pre-populated card the user can edit inline or confirm.
- Step 3 card: "Equipment and access. Based on Engineering team defaults, I'd recommend these." with a checklist pre-filled from team patterns, editable before confirming.
- Summary card: All steps collapsed into a confirmation view with edit links back to each step.

Each step is a permanent record in the conversation. The user can scroll back to review any step without losing state. Steps can be non-linear — the user can say "skip equipment for now" and return later. The summary card is pinnable to the canvas for reference during the onboarding process.

The AI provides reasoning at each step: "Based on your last 3 Senior Engineer hires, the typical salary range is $140-165K" or "The Engineering team uses MacBook Pro and AWS access by default." This transforms a rote form-filling exercise into a guided conversation with institutional knowledge.

Accessibility note: Each step card follows standard response section semantics — `<section>` with `tabindex="-1"`, heading as the step title, content in reading order. No focus trapping. The user navigates steps the same way they navigate any response in the TOC. Screen reader users hear each step as a natural part of the conversation flow rather than being trapped in a modal for an extended interaction.
