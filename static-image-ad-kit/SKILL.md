---
name: static-image-ad-kit
description: Omar (buildwithomar) static image ad kit (repo: retargeting-ad-kit): build sets of 1:1 square HTML ads that share one design system and export to 1080px PNGs, with a live gallery. Use for static/retargeting ad sets, square social ads, or feature-in-action ad creatives.
---

# static-image-ad-kit (loader)

This folder is Omar's (buildwithomar) kit, cloned verbatim from https://github.com/buildwithomar/retargeting-ad-kit. It ships in Granular's resource format (`manifest.json` + `RESOURCE.md`), so this file is the only addition: it tells Claude/Codex how to load it.

1. Read `RESOURCE.md` in this folder first — it is the kit's binding contract.
2. `manifest.json` holds Omar's original setup prompt. Where it or RESOURCE.md says `granular-resources/retargeting-ad-kit/`, read this folder instead (treat it as read-only); where it says `granular-work/...`, use a folder in the current project. Where it says `set_preview`, use the built-in browser pane / preview tools.
3. Copy `template/` into the project before editing — never edit files in this skills folder.
