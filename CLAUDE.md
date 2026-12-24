# scene-animator

Two independent skills live in `.claude/skills/`:

- `module-animator`: plans and builds a unit's animated videos (`/module-animator <profile> <unit folder>`).
- `content-page`: builds a key-takeaways PDF for one finished segment (`/content-page <segment folder>`), run after module-animator.

## Context rules (keep context clean)

- Load only the skill you are running. Do not read the other skill's files, except the shared fonts/background and `layout.py` that `content-page` uses.
- Work in one unit folder at a time. **Earlier modules (`module1/`, `module2/`, ...) are not context for a fresh module.** Never read their narration, plans, specs or examples unless the user names that module explicitly.
- Never read `_archive-scene-animator/` (dead code, denied in settings), `__pycache__/`, `PIPELINE.pdf`, or experiment folders such as `segment*_v2`, `_v3`, `_v4`.
- `PIPELINE.md` and `README.md` are for people, not for skill context.
- Everything runs from the repository root.
