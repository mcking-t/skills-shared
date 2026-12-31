# Retargeting Ad Kit

Build a set of polished **1:1 square HTML ads** that share one design system, then view them
all in a live gallery. Every ad is one self-contained `.html` file that looks right at any
size and exports to a crisp 1080×1080 PNG.

## What's here

```
ads/
├─ index.html                  ← the gallery (open this)
├─ tokens.css                  ← design tokens, documented
├─ README.md                   ← you are here
└─ html/
   └─ ad-1x1-template.html     ← copy this per ad
```

## Make an ad

1. Copy `html/ad-1x1-template.html` to `html/ad-1x1-<feature>.html`.
2. Change the headline (`h1`) — put the highlight (`.hl`) on the one key word.
3. Replace the `.mock` middle with a mock that *shows* your feature in action.
4. Update the CTA label.
5. Add a card for it in `index.html`.

Keep the shared parts (dot-grid background, display headline + highlight, glass chips, gradient
CTA, `cqw` sizing) so the whole set reads as one campaign.

## Guardrails (keep every ad platform-safe)

- **Text ≤ 20% of the square.** Meta/Facebook penalise text-heavy images. Picture the ad as a 5×5
  grid — all text (headline + CTA + chip + copy in the mock) should fill **≤ 5 of the 25 cells**.
  Keep the headline to 2–3 short lines and let the visual do the talking.
- **Balance: Title ▸ Visual ▸ CTA.** Title on top, visual (chip + mock) optically centered, CTA
  bottom-right — with roughly **equal breathing room above and below** the visual. The template's
  `.mid { flex:1; justify-content:center }` keeps this automatic; if a mock gets too tall, shrink
  the mock rather than crowding the title or CTA.

## Brand it

- Display font: replace `--disp` and its `@font-face` with your brand face. Don't commit a
  licensed font to a shared/published set.
- Images: drop them in `assets/<brand>/` and reference from your ads.
- Colors: the kit is brand-neutral out of the box. Change `--hl` (highlight swipe) and
  `--accent` / `--accent2` (CTA) to re-skin everything to your brand.

## Export to PNG

Render the `.html` at 1080×1080 (headless browser / screenshot tool) into `png/`. PNGs are
derived artifacts — keep working from the HTML, and keep PNGs out of the gallery.
