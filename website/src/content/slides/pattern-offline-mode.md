---
title: "Pattern: Offline Mode"
order: 42
slug: "pattern-offline-mode"
type: "slide"
---
# Offline Mode

> Pattern 20 · Mobile

**Today:** Offline means an error state. Most SaaS apps show nothing when disconnected.

**In the new model:** Three layers persist offline: the session canvas with all responses and pins, the response history as a read-only library, and a prompt queue that submits on reconnection.

---

*Speaker notes: 30 sec. Quick comparison. Emphasize that offline is a graceful degradation with three tiers, not a binary failure state.*
