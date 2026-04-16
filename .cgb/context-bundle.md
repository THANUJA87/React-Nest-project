# CGB Context Bundle

Generated from `.cgb/graph.db` (SQLite graph store).

## What This Is

This is the AI-ready Markdown output of `cgb-builder`: a compact structural context
bundle extracted from the code graph, intended for prompt injection into coding assistants.

## Project Snapshot

- **Language:** JavaScript (React + Vite)
- **Graph tables:** `files`, `nodes`, `edges`, `embeddings`, `communities`
- **Counts:**
  - files: 13
  - nodes: 18
  - edges: 20
  - communities: 0

## Entry Flow

`src/main.jsx` -> `src/App.jsx` -> `components/layout` + `components/sections`

## Key Architectural Structure

- `src/main.jsx` bootstraps React root and imports `src/App.jsx` and `src/index.css`.
- `src/App.jsx` owns only app-level loading state and composes:
  - `src/components/layout/Header.jsx`
  - `src/components/sections/MainContent.jsx`
- `src/components/sections/MainContent.jsx` composes:
  - `HeroSection`
  - `FeaturesSection`
  - `HowItWorksSection`
  - `CtaSection`
- `src/constants/content.js` stores shared static content arrays and nav links.

## High-Signal Dependency Edges

- `App.jsx` imports `Header.jsx` and `MainContent.jsx`.
- `FeaturesSection.jsx` imports `content.js`, `FeatureCard.jsx`, `FeatureSkeletonCard.jsx`.
- `HowItWorksSection.jsx` imports `content.js`, `StepCard.jsx`.
- `Header.jsx` imports `content.js`.
- `main.jsx` imports React, React DOM, `App.jsx`, and `index.css`.

## Top Files By Graph Activity

1. `src/main.jsx` (nodes: 3, edges: 4)
2. `vite.config.js` (nodes: 3, edges: 2)
3. `src/App.jsx` (nodes: 2, edges: 3)
4. `src/components/cards/FeatureCard.jsx` (nodes: 2, edges: 1)
5. `src/components/sections/MainContent.jsx` (nodes: 1, edges: 4)

## Prompt-Ready Context (Copy/Paste)

Use this project as a React component-composition architecture.
Keep `App.jsx` thin (state + composition only), place section UI under
`src/components/sections`, reusable cards under `src/components/cards`,
and static content under `src/constants/content.js`.
When editing features or steps, prefer changing `content.js` and section/card components
instead of expanding `App.jsx`.

## Notes

- `.cgb/graph.db` is a binary SQLite store and is not prompt-friendly directly.
- This `.md` file is the format you should provide to AI tools.
