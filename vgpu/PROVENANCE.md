# vgpu skill provenance

Prepared: 2026-10-10. This directory is a reviewed, local adaptation of Vercel Labs' vgpu skill.
It adds reusable agent guidance; it does not contain the vgpu runtime or install dependencies.

- Official repository: https://github.com/vercel-labs/vgpu
- Branch observed: `canary`
- Pinned commit: `9c23f6c02db06cff4a4c4d38656c0e6f1bda203f`
- Upstream skill: https://github.com/vercel-labs/vgpu/blob/9c23f6c02db06cff4a4c4d38656c0e6f1bda203f/skills/vgpu/SKILL.md
- Upstream documentation files: `skills/vgpu/` at the same commit.
- License: MIT, Copyright (c) 2025 Vercel, Inc.; full notice retained in [LICENSE](LICENSE).
- Updates: manual review and explicit replacement. No upstream installer or automatic update is configured.

## Local adaptations

The entrypoint retains the upstream version-neutral docs routing and all eight focused Markdown
references. Reference paths remain unchanged.

1. Replace the unpinned skill-install command with this provenance link and scope guidance.
2. Remove package-execution fallbacks for documentation lookup and automatic `@latest` selection.
   Resolve existing project versions locally. When project installation is authorized and no
   version is selected, verify and record an exact official stable version before adding it.
3. Replace optional MCP startup guidance with project-local CLI lookup; persistent integration
   remains a separate requested action.
4. Qualify disposable cleanup in the Blender recovery reference with deletion authorization.
5. Add this provenance file and retain the complete upstream MIT license.

## Authority and verification

The pinned canary snapshot identifies these skill files, not the API version to use in a project.
The project's manifest, lockfile, resolved CLI and bundled documentation remain the runtime
authority. A newer canary guide is not evidence that an older runtime supports an API.

The task-local preparation manifest records upstream Git blob identities and SHA-256 hashes of
the exact raw and reviewed files. Static review covers relative-link completeness, source
identity, frontmatter, and local adaptations. No installer, GPU rendering, Blender bake or
runtime package execution forms part of this skill setup.
