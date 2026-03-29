---
title: "The Tool Layer: MCP"
order: 14
slug: "the-tool-layer"
type: "slide"
---
# The Tool Layer: MCP

> Section 07b · How AI Connects to Real Data

The AI needs access to your real systems — your ATS, your HRIS, your pipeline. MCP (Model Context Protocol) is the open standard that makes this work.

An MCP server exposes tools: `get_candidates`, `list_requisitions`, `update_status`. The AI reads the available tools, picks the right ones for the user's intent, calls them, and composes the response from real data.

Without the tool layer, the AI is a chatbot. With it, the AI is an interface.

---

*Speaker notes: 2 min. MCP is to AI interfaces what REST APIs are to web apps — the connection between the frontend and the data. UX teams need to participate in tool design: tool names, descriptions, and permissions directly affect what the AI can do for users. Transition: "And when the AI generates something the user wants to keep..."*
