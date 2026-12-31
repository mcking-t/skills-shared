# Retargeting Ad Kit — binding contract

This resource builds a **set of 1:1 (square) HTML retargeting ads** that all share one
design system, plus a **live gallery** to view them. Each ad is a single self-contained
`.html` file that renders at any size and exports cleanly to a 1080×1080 PNG. These rules
are BINDING for ad work in this project.

## What ships

Copied into the project as `ads/` (never clobber — see below):

- `ads/index.html` — the gallery. Live iframe preview + "Open" link for every ad.
- `ads/html/ad-1x1-template.html` — the reusable ad shell. Copy it per ad; never edit in place.
- `ads/tokens.css` — the design tokens, documented. Reference only; each ad inlines its own copy so it stays portable/exportable.
- `ads/README.md` — quickstart for humans.

## Setting up (detect FIRST — never clobber)

Before writing anything, check whether `<project>/ads/` already exists:

1. **No `ads/` yet** → copy `template/` from this resource to `<project>/ads/`.
2. **`ads/` exists** → do NOT re-scaffold. Tell the user it's set up and offer to add new ads
   into the existing set.

**Never overwrite an existing ad.** Copy the template to a new filename; extend the gallery,
don't replace it. Git is the safety net.

## The rules of the kit

1. **One canvas.** Every ad is a single `.html` file whose root is `.stage` — a `min(100vw,100vh)`
   square with `container-type:size`. **All sizing uses `cqw` units** (container-query width), so
   one file is correct at gallery-thumbnail size AND at 1080px export. Never use `px` for ad layout.

2. **One family, many ads.** Keep the shared shell on every ad so the set reads as one campaign:
   - the layered background — `.dot-grid` + `.fade` + `.dot-lite`,
   - the display `h1` with a `.hl` highlight swipe on the key word,
   - glass UI chips/pills/legends (frosted `backdrop-filter`),
   - the gradient pill `.cta` bottom-right.
   Only the **middle** changes per ad: the headline copy, the product mock, and the CTA label.

3. **Show the feature, don't describe it.** The middle should *dramatize* the feature in a mock
   product page — e.g. a heatmap overlay with live cursors, an A/B pair with a winner, an analytics
   panel. Build mocks from CSS/SVG or project assets, not stock screenshots.

4. **Brand-neutral by default.** The template uses Google Fonts (Space Grotesk display + Inter body)
   and pure-CSS mocks so it works for anyone out of the box. To brand it, swap the `--disp` font and
   drop images into `ads/assets/<brand>/`. **Never bundle a licensed font in a shared/published set.**

5. **The gallery is the index.** Every ad file MUST have a card in `ads/index.html`. If it's not in
   the gallery, it doesn't exist. Keep captions short (feature name + one-line benefit).

6. **Export is a step, not the source.** PNGs are derived artifacts. Keep them out of the gallery and
   out of any motion/sequence — always work from the live HTML. Put exports in `ads/png/` if needed.

7. **Text stays under 20% of the surface (Meta/Facebook rule).** Ad platforms penalise or reject
   creatives where text covers too much of the image. Treat **20% of the square** as a hard ceiling.
   - "Text" = the headline, the CTA label, chip/legend labels, and any words rendered inside the mock
     that read as ad copy. Product-mock micro-copy that's clearly UI (nav items, tiny labels) is
     lower risk but still counts toward the feel.
   - Practical guide: think of the square as a 5×5 grid (25 cells); the combined bounding boxes of
     text should fill **no more than 5 cells**. The `h1` is the biggest spender — keep it to 2–3
     short lines, and let the **visual** carry the message.
   - Before shipping an ad, **estimate the text coverage and FLAG it** to the user if it looks over
     ~20% ("heads up: this may exceed Facebook's 20% text guideline"), and propose a trim (shorter
     headline, drop the chip, or scale the CTA down).

8. **Layout balance — Title ▸ Visual ▸ CTA, with even breathing room.** Every ad reads top-to-bottom
   in that order and must feel vertically balanced:
   - **Title** anchored at the top, **Visual** (chip + mock/UI) centered, **CTA** at the bottom-right.
   - The gap **above** the centered visual (title → visual) and the gap **below** it (visual → CTA)
     should be roughly equal — the visual sits in an optically centered band, not crammed against the
     title or the CTA. The template does this with `.mid { flex:1; justify-content:center }` inside a
     flex-column `.stage`; keep that structure so balance holds at any size.
   - Respect the `6.5cqw` stage padding as a consistent margin on all four edges; don't let any element
     touch the canvas edge.
   - If a mock is so tall it kills the top/bottom breathing room, shrink the mock — never remove the
     title or CTA to make room.

## Authoring one ad (the loop)

1. Copy `ads/html/ad-1x1-template.html` → `ads/html/ad-1x1-<feature>.html`.
2. Rewrite the `h1` (put the `.hl` swipe on the one word that carries the message).
3. Replace the `.mock` middle with this feature's dramatization; keep background, chips, and `.cta`.
4. Update the CTA label to the action for this feature.
5. Add a card for it in `ads/index.html`.
6. **Pre-ship check:** confirm the order reads Title ▸ Visual ▸ CTA with balanced top/bottom spacing
   (rule 8), and estimate text coverage — FLAG the user if it looks over ~20% (rule 7).
7. `set_preview` the gallery so the user sees it, then commit.

## Secrets & assets

Brand fonts and product art live in `ads/assets/` (committed) — API keys, tokens, or any secret
belong in Granular's Vault, never in these files. Never echo a secret into an ad or the gallery.
