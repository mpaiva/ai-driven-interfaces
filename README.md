# Rethinking the Web Interface for the Age of AI

A UX dissertation proposing a bottom-up, intent-driven layout model where AI builds the interface in response to the user — replacing the 30-year-old header/nav/main/footer paradigm.

**Authors:** Marcelo Paiva, Naomi Durman, and Badredine Aniba — ClearCo

---

## Try the Prototype

No install, no build tools, no terminal required.

1. **Live demo:** [ai-interface-thesis.netlify.app](https://ai-interface-thesis.netlify.app)
2. **Open locally:** Download this repository and open `prototype/ai_interface_prototype.html` in any browser. That's it.

---

## What's Inside

| Folder | What it contains | Who it's for |
|--------|-----------------|--------------|
| `prototype/` | Interactive HTML prototype — all interactions working | Everyone (just open in a browser) |
| `dissertation/` | Full dissertation text in Markdown (10 sections + appendixes) | Readers, reviewers, researchers |
| `slides/` | Slide deck source in Markdown | Presenters |
| `website/` | Astro-powered site deployed to Netlify | Developers |

---

## The Core Idea

Web interfaces have not fundamentally changed since the 1990s. The same four-region structure — banner, navigation, main content, footer — has persisted across three decades of design evolution. CSS layouts, responsive design, component systems, and design tokens have all improved the *implementation* of this inherited architecture. None of them questioned whether the architecture itself was still the right one.

AI changes this. For the first time, an interface can accept a natural language expression of intent, interpret it, and compose a response specific to the user's actual goal in the actual moment. Nothing needs to be pre-authored for every possible state because the interface is no longer broadcasting possibilities — it is responding to a person.

This dissertation proposes a new spatial and structural model built for that reality: a **bottom-up, demand-driven layout** where the prompt input is the primary entry point, AI output builds upward, and every other interface element exists as a consequence of the user's expressed intent.

---

## The 5-Region Layout Model

The interface replaces the traditional header/nav/main/footer with 5 semantic regions:

| Region | Purpose |
|--------|---------|
| **AI Output** (center) | Generative response stream — grows upward |
| **Left Panel** | Response table of contents, pinned cards |
| **Right Panel** | Filters, auxiliary views |
| **Prompt Input** (bottom) | Primary interaction surface — always anchored at the bottom |
| **Control Center** (bottom) | Navigation, notifications, user session |

No `<header>`. No `<footer>`. Those carry spatial assumptions that conflict with this model.

---

## Design Resources

- **Figma file:** [AI-Driven Interfaces](https://www.figma.com/design/Ssddg83FlaQUKgF5OxYHEz/AI-drive-interfaces) — slide deck + 6 annotated interaction states
- **Pattern catalog:** 72 AI interface design patterns documented in the appendixes
- **Live site:** [ai-interface-thesis.netlify.app](https://ai-interface-thesis.netlify.app)

---

## Contributing

We welcome contributions from designers, researchers, and UX practitioners. **No coding required.**

You can edit dissertation sections and slides directly in your browser using GitHub's built-in editor. See [CONTRIBUTING.md](CONTRIBUTING.md) for a step-by-step guide.

---

## License

This work is licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](LICENSE).

You are free to share and adapt this material with appropriate credit.

---

## Citation

```bibtex
@mastersthesis{paiva2025rethinking,
  title     = {Rethinking the Web Interface for the Age of AI},
  author    = {Paiva, Marcelo and Durman, Naomi and Aniba, Badredine},
  year      = {2025},
  type      = {UX Dissertation},
  institution = {ClearCo},
  url       = {https://ai-interface-thesis.netlify.app}
}
```
