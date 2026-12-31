# skills-shared

A shared, generic skills library for Claude Code, Codex, Cursor-style agents, and similar coding agents.

This repository is a **read-only shared copy**. It is maintained by the owner. Do not treat it as a writable upstream, and do not expect local edits here to be kept.

## Layout

Each skill lives in its own folder. A skill folder contains a `SKILL.md` file and, when needed, scripts, references, templates, and assets:

```
skills-shared/
  frontend-design/
    SKILL.md
  playwright/
    SKILL.md
    ...
  scroll-beat-kit/
    SKILL.md
    template/
    ...
```

Read `SKILL.md` first. Follow any relative paths it names inside that same folder.

## Copy skills into your own setup

Copy one or more skill folders into the skills directory your agent already uses. Keep the folder name and its internal files together.

Examples:

```bash
# Project-local skills folder
mkdir -p .agents/skills
cp -R frontend-design playwright .agents/skills/

# User-level Claude Code skills
mkdir -p ~/.claude/skills
cp -R frontend-design ~/.claude/skills/

# User-level Codex skills
mkdir -p ~/.codex/skills
cp -R frontend-design ~/.codex/skills/

# User-level Cursor skills
mkdir -p ~/.cursor/skills
cp -R frontend-design ~/.cursor/skills/
```

Use the destination your agent actually loads. After copying, start a new session so the agent can pick up the new `SKILL.md` files.

Copy only the skills you need. Do not edit files in this shared repository; copy a skill into your own repo or agent skills folder first, then customize the copy.
