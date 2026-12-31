# Retargeting Ad Kit

A Granular **creator resource** by [@buildwithomar](https://github.com/buildwithomar).

Build a set of polished **1:1 (square) HTML retargeting ads** that share one design system,
then export them to crisp 1080×1080 PNGs. Every ad is a single self-contained `.html` file that
renders correctly at any size (container-query sizing), so one file works as a gallery thumbnail
*and* as a full-res export.

## What's in this resource

| File | Purpose |
|------|---------|
| `manifest.json` | Library metadata (id, tags, tile, seed prompt). |
| `RESOURCE.md` | The binding style contract an agent follows when building ads. |
| `template/` | The files copied into a project when the resource is installed. |
| `template/index.html` | Live gallery of every ad in the set. |
| `template/html/ad-1x1-template.html` | The reusable ad shell — copy per ad. |
| `template/tokens.css` | Documented design tokens. |
| `template/README.md` | Quickstart for the person using the kit. |

## Design system

- **One canvas:** a square `.stage` with `container-type:size`; all inner units are `cqw`.
- **Shared shell on every ad:** layered dot-grid background, display headline with a highlight
  swipe, frosted-glass chips, and a gradient pill CTA.
- **Show, don't tell:** the middle dramatizes a feature (analytics panel, heatmap, A/B pair…).
- **Brand-neutral by default:** open Google Fonts + pure-CSS mocks; re-skin via `--accent`,
  `--accent2`, and `--hl`.

## License

MIT — see [LICENSE](LICENSE).
