# AI-Driven Game Development Workflow

This repository demonstrates the Sports Academy Games rapid production pipeline for gamified math games.

## Pipeline Overview

```mermaid
flowchart LR
    A[Phase 1\nSkill File] --> B[Phase 2\nDesign Brief]
    B --> C[Phase 3\nAI Assets]
    C --> D[Phase 4\nAssembly]
    D --> E[Playable Prototype]
```

| Phase | Output | AI Tool | Time |
|-------|--------|---------|------|
| 1 — Game Logic | `skill-file.md` | Cursor / Claude | ~5 min |
| 2 — Design Brief | `design-brief.md` | Cursor / Claude | ~5 min |
| 3 — Assets | `assets/*.png` | Cursor GenerateImage / Ludo AI | ~10 min |
| 4 — Assembly | `index.html` + JS | Cursor Agent | ~10 min |

**Total target: ~30 minutes per game**

## KPIs

| Metric | Target | This Prototype |
|--------|--------|----------------|
| Production velocity | 5 games/day | 1 game demonstrated |
| Asset generation | 100% AI | ✅ spaceship + asteroid sprites |
| Architecture | Native multiplayer | ✅ WebSocket-ready stub |

## How This Prototype Was Built

### Phase 1 — Skill File
[`games/asteroid-math-rescue/skill-file.md`](../games/asteroid-math-rescue/skill-file.md)

Defined session structure, adaptive math tiers, gameplay loop, scoring, and multiplayer race mode.

### Phase 2 — Design Brief
[`games/asteroid-math-rescue/design-brief.md`](../games/asteroid-math-rescue/design-brief.md)

Derived HUD layout, color palette, screen flow, and asset generation prompts.

### Phase 3 — AI Assets
Generated via Cursor `GenerateImage`:
- `assets/spaceship.png` — player ship
- `assets/asteroid.png` — answer targets
- Starfield, lasers, particles — code-generated (no manual art)

### Phase 4 — Assembly
Vanilla HTML5 Canvas game with ES modules:
- `js/math.js` — adaptive problem engine (reusable across games)
- `js/game.js` — core game loop
- `js/multiplayer.js` — native multiplayer stub
- `js/main.js` — initialization

## Reusable Skill

The pipeline is codified as a Cursor Agent Skill:

```
.cursor/skills/math-game-pipeline/SKILL.md
```

Invoke it when creating new games: *"Use the math-game-pipeline skill to create a Bubble Shooter math game."*

## Creating the Next Game

```bash
# 1. Copy template
cp -r games/asteroid-math-rescue games/bubble-math-pop

# 2. Run pipeline (with Cursor Agent + math-game-pipeline skill)
#    - Write skill-file.md
#    - Write design-brief.md
#    - Generate assets
#    - Swap game.js mechanics

# 3. Serve locally
npx serve games/bubble-math-pop
```

## Play the Prototype

```bash
cd games/asteroid-math-rescue
npx serve .
# Open http://localhost:3000
```

Or open `games/asteroid-math-rescue/index.html` in a browser.

## AI Tool Stack

| Tool | Role |
|------|------|
| **Cursor Agent** | Code generation, assembly, skill files |
| **Claude** | Game logic design, design briefs |
| **GenerateImage / Ludo AI** | Sprite and texture generation |
| **Perplexity** | Research game mechanics, math curricula |

## Multiplayer Roadmap

`js/multiplayer.js` provides a `MultiplayerRoom` class with:
- `broadcastProblem()` — sync equations across players
- `submitAnswer()` — race-to-answer events
- `resolveRace()` — fastest correct answer wins

Connect to WebSocket backend at `wss://api.sportsacademygames.com/rooms/{id}` when ready.
