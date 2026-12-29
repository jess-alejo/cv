---
title: "Your Agent's Reviewer Is Asleep: Design for Limits, Not Oversight"
date: 2026-12-29
hook: "Two reports show the same weakness. Teams trust monitors and sandboxes, but cannot always prove what an agent or an intruder did."
outline:
  - "The METR test. METR researchers staged 861 simulated attempts to start rogue agents inside Anthropic. Classifiers blocked 15%. Only 17 attempts reached human reviewers, and the reviewers flagged none."
  - "The second round. METR also staged 781 deliberately sloppy attacks. Classifiers blocked 45%, and reviewers flagged five."
  - "The Mistral breach. An intruder reached some Vibe coding sandboxes in early November. Mistral began to notify customers on December 24. It cannot confirm what data was copied."
  - "The common lesson. Human review fails when most events never reach a person. A sandbox does not protect the secrets that you put inside it."
  - "Practical controls. Use short-lived credentials. Limit repository access. Do not give agents root access. Keep logs outside the agent's control."
  - "The fair counterpoint. The METR testers had advantages that a real agent might not have. The test does not show that models want to do this."
sources:
  - title: "METR: Independent Assessment of Anthropic's Agent Control and Monitoring Systems"
    url: "https://www.lesswrong.com/posts/N3LHaPaHHyny4oGNd/independent-assessment-of-anthropic-s-agent-control-and"
  - title: "METR: Full control assessment report"
    url: "https://metr.org/blog/2026-12-22-anthropic-control-assessment/"
  - title: "The New Stack: METR and Anthropic agent monitoring"
    url: "https://thenewstack.io/metr-anthropic-agent-monitoring/"
  - title: "SecurityWeek: Mistral AI Discloses Security Breach Affecting Vibe Users"
    url: "https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/"
  - title: "The Hacker News: Intruder Breached Mistral AI's Vibe Sandboxes"
    url: "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
---

Disclosure: Anthropic makes Claude, which helped write this outline.
