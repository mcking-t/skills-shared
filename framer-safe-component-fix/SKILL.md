---
name: framer-safe-component-fix
description: Safely diagnose and fix Framer custom code component layout bugs. Use when Codex is working on Framer custom components with scroll bugs, width jumping, overflow, viewport height problems, mobile Safari layout issues, responsive breakage, or component sizing problems. Focuses on small Framer-safe CSS/layout fixes while preserving visual design and avoiding API, Stripe, checkout, pricing, auth, email, validation, and business-rule logic.
---

# Framer Safe Component Fix

## Core Rule

Identify the exact layout or CSS cause before editing. Make the smallest safe change that fixes the Framer component behavior without changing product logic, copy, visual direction, or unrelated code.

## Diagnosis Workflow

1. Inspect the component structure, styles, props, and Framer-specific sizing assumptions.
2. Reproduce or reason through the failing state: desktop, mobile, scroll container, iframe/canvas preview, published site, or mobile Safari.
3. Name the most likely root cause before editing, such as `100vw` overflow, fixed pixel width, missing `min-width: 0`, unsafe `height: 100vh`, nested scroll container, absolute positioning escaping the frame, transform-created containing block, or unbounded children.
4. Patch only the layout/CSS surface needed for that cause.
5. Re-check that the component still behaves like a Framer component: responsive sizing, clean overflow, no unexpected page-level scroll locking, and no design drift.

## Safe Fix Preferences

- Prefer `width: 100%`, `max-width: 100%`, `box-sizing: border-box`, `min-width: 0`, and `overflow: hidden/clip` on the smallest relevant container.
- Prefer `min-height`, `svh`, `dvh`, or container-relative sizing over brittle `100vh` when mobile browser chrome can change viewport height.
- Prefer local wrapper fixes over global CSS changes.
- Prefer preserving Framer controls, property controls, props, variants, and exported component names.
- Prefer transform/opacity animation fixes over animating layout properties when motion contributes to jumping.
- Keep layout fixes compatible with Framer's canvas and published runtime.

## Do Not Touch

Do not change API logic, Stripe logic, checkout logic, pricing logic, auth/access logic, email logic, validation logic, analytics, entitlement checks, feature gating, or business rules unless the user explicitly asks for that separate change.

## Code Output

When modifying code for the user to paste into Framer, return full, complete replacement files. Never return snippets, partial patches, or "replace this section" instructions unless the user explicitly asks for snippets.

## Final Response Checklist

Include:

- The root cause identified.
- The smallest fix made.
- Any assumptions.
- A Framer testing checklist for desktop canvas, desktop preview/published page, mobile width, mobile Safari if relevant, and scroll/overflow behavior.
