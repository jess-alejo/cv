---
title: "The Cheapest Model Can Be the Expensive Choice"
date: 2026-12-29
hook: "Vercel launched Auto Routing in public beta on December 26. Model choice is now an infrastructure decision, and the prompt cache changes the cost."
outline:
  - "What launched. Send a request to vercel/auto. A decision model rates its difficulty. The gateway then ranks models by capability first and cache-adjusted price second."
  - "Why the cache matters. A prompt cache belongs to one model. In a worked example from OpenChamber, which sells its own router, a turn with no cache costs about 6-11 times a turn with a warm cache."
  - "Where routing saves money. Route subagents first, because they start with no cache to lose. In long sessions, Vercel keeps the conversation on the same model while its cache is warm. If you build your own routing, you need to handle that yourself."
  - "What you give up. The model can change once the cache expires, and the model list can change as new models launch. Log the model that served each request, and run your evaluations against that log."
  - "The correct metric. Measure cost per finished task, not cost per token."
sources:
  - title: "Vercel: Auto Routing is now available on AI Gateway"
    url: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
  - title: "OpenChamber: Model routing for coding agents"
    url: "https://openchamber.dev/blog/model-routing-coding-agents/"
---
