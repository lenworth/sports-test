# Sports Academy Games — AI-Driven Math Game Prototype

Candidate assessment deliverable: an **AI-first game development pipeline** and a **playable gamified math game** modeled after [sportsacademygames.com](https://sportsacademygames.com).

## What's Included

| Deliverable | Location |
|-------------|----------|
| AI development pipeline (Cursor Skill) | `.cursor/skills/math-game-pipeline/` |
| Workflow documentation | `docs/WORKFLOW.md` |
| Phase 1 — Skill File | `games/asteroid-math-rescue/skill-file.md` |
| Phase 2 — Design Brief | `games/asteroid-math-rescue/design-brief.md` |
| Phase 3 — AI-generated assets | `games/asteroid-math-rescue/assets/` |
| Phase 4 — Playable prototype | `games/asteroid-math-rescue/` |

## Play the Game

**Asteroid Math Rescue** — blast falling asteroids labeled with math answers. Shoot the correct one before they reach your ship!

```bash
cd games/asteroid-math-rescue
npx serve .
```

Open `http://localhost:3000` and press **Space** to play.

### Controls
- **Move:** A/D or ←/→ (desktop) · tap left/right (mobile)
- **Fire:** Space (desktop) · Fire button (mobile)

## 4-Phase AI Workflow

```
Phase 1: Skill File      → Define math rules, gameplay loop, win conditions
Phase 2: Design Brief    → UI/UX, HUD, asset prompts
Phase 3: AI Assets       → Generate sprites via AI (100% AI-generated)
Phase 4: Assembly        → Combine into playable HTML5 Canvas game (~30 min)
```

See [docs/WORKFLOW.md](docs/WORKFLOW.md) for the full pipeline with KPIs and tool stack.

## AI Tools Used

- **Cursor Agent** — pipeline skill, code generation, assembly
- **GenerateImage** — spaceship and asteroid sprites
- **Claude** — game logic and design brief authoring

## Architecture Highlights

- **Adaptive math engine** — difficulty scales with player accuracy (Tier 1–3)
- **Reusable `math.js`** — shared across future games
- **Native multiplayer-ready** — `MultiplayerRoom` WebSocket stub for race mode
- **Zero build step** — vanilla HTML5 Canvas, instant deploy

## Create Another Game

Tell Cursor: *"Use the math-game-pipeline skill to create [game name]."*

The skill at `.cursor/skills/math-game-pipeline/SKILL.md` walks through all 4 phases with templates.
