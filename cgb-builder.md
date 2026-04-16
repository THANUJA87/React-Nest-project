# cgb-builder

Automated polyglot code graph builder for AI-ready context bundles.

`cgb-builder` scans your codebase, builds a persistent dependency/call/inheritance
graph, and generates compact Markdown context bundles (about 1,000-5,000 tokens)
that give AI coding assistants exactly the structural context they need, instead
of dumping entire files.

## Expected Artifacts

- Graph store: `.cgb/graph.db` (SQLite, machine-readable)
- Prompt-ready output: `.cgb/context-bundle.md` (human + AI readable)

## Why This Matters

- Better prompts with architectural context
- Lower token usage vs raw file dumps
- Repeatable, updatable context snapshots as code changes

## Recommended Prompt Pattern

Attach or paste the Markdown bundle (not the DB), then ask:

"Use this code graph bundle as source of truth for structure and dependencies.
Propose changes that preserve the current architecture and file boundaries."
