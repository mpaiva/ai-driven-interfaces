---
title: "Pattern: Undo / Redo"
order: 29
slug: "pattern-undo-redo"
type: "slide"
---
# Undo / Redo

> Pattern 8 · Workspace

**Today:** Ctrl+Z undoes the last action in the current context. History is linear and session-scoped.

**In the new model:** Every AI action is logged in the audit trail. The user can reverse any action from the log — even days later — if it has an available undo operation.

---

*Speaker notes: 30 sec. Quick comparison. Emphasize that undo becomes persistent and non-linear — any action, any time, not just the last one.*
