---
name: math-game-pipeline
description: Rapid AI-driven pipeline for Sports Academy gamified math games. Use when creating new math games, generating skill files, design briefs, or assembling playable prototypes in under 30 minutes.
---

# Math Game Pipeline

High-velocity workflow for turning classic game mechanics into gamified math learning experiences.

## KPI Targets

| Metric | Target |
|--------|--------|
| Production velocity | 5 games/day, ~30 min each |
| Asset generation | 100% AI-generated |
| Architecture | Native multiplayer-ready |

## 4-Phase Workflow

```
Phase 1: Skill File     → games/{slug}/skill-file.md
Phase 2: Design Brief   → games/{slug}/design-brief.md
Phase 3: AI Assets      → games/{slug}/assets/
Phase 4: Assembly       → games/{slug}/index.html + js/
```

### Phase 1: Skill File (Game Logic)

Create `games/{slug}/skill-file.md` using [skill-file-template.md](templates/skill-file-template.md).

Define:
- Session length and wave structure
- Math problem types, difficulty scaling, and adaptive rules
- Core gameplay loop and win/lose conditions
- Multiplayer hooks (if applicable)

### Phase 2: Design Brief

Create `games/{slug}/design-brief.md` using [design-brief-template.md](templates/design-brief-template.md).

Derive from the skill file:
- UI layout, HUD elements, color palette
- Sprite/asset list with AI generation prompts
- Screen flow (start → play → results)
- Kid-friendly visual tone

### Phase 3: AI Asset Generation

Generate all assets via AI tools. Suggested stack:

| Asset type | Tool | Notes |
|------------|------|-------|
| Sprites | Cursor GenerateImage / Ludo AI | Flat vector, transparent bg |
| Backgrounds | GenerateImage | 16:9, dark/neon for contrast |
| UI icons | GenerateImage or inline SVG | Keep consistent palette |
| Audio | ElevenLabs / Suno (optional) | Short SFX only |

Save to `games/{slug}/assets/`. Never use manual pixel art.

### Phase 4: Assembly & Deployment

Stack: **Vanilla HTML5 Canvas** (zero build step, instant deploy).

```
games/{slug}/
├── index.html      # Entry point
├── css/game.css    # HUD + overlays
├── js/
│   ├── math.js     # Problem generation
│   ├── game.js     # Core loop
│   └── main.js     # Init + screens
└── assets/         # AI-generated sprites
```

Assembly checklist:
- [ ] Math engine matches skill file rules
- [ ] HUD shows score, lives, streak, timer
- [ ] Wave difficulty scales per skill file
- [ ] Start screen + game over + results screen
- [ ] Keyboard + touch controls
- [ ] Multiplayer stub in `js/multiplayer.js` (WebSocket-ready)

Serve locally: `npx serve games/{slug}` or open `index.html` directly.

## Game Selection Heuristics

Pick mechanics kids already love:
- Asteroid shooter → blast rocks with correct answers
- Bubble shooter → match answer bubbles
- Tower defense → solve to place towers
- Racing → faster answers = faster car
- Sports (soccer, basketball) → score by solving

Always math-ify the **core action**, not a sidebar quiz.

## Math Problem Engine Rules

```javascript
// Difficulty tiers — adapt per player accuracy
const TIERS = {
  1: { ops: ['+', '-'], range: [1, 20] },
  2: { ops: ['+', '-', '×'], range: [1, 12] },
  3: { ops: ['+', '-', '×', '÷'], range: [2, 50] },
};
```

- 70%+ accuracy over 10 problems → tier up
- Below 50% → tier down
- Always include 3–4 multiple-choice distractors near the correct answer

## Multiplayer Architecture (Native-Ready)

Even single-player prototypes must include:

```javascript
// js/multiplayer.js — stub for future WebSocket room
export class MultiplayerRoom {
  constructor(roomId) { this.roomId = roomId; this.players = []; }
  broadcast(event, data) { /* WebSocket send */ }
  onPlayerAnswer(playerId, correct, timeMs) { /* race logic */ }
}
```

Race modes: fastest correct answer wins the action (battleship shot, goal, etc.).

## Speed Tips

1. Reuse `js/math.js` across games — only swap mechanics
2. Generate all asset prompts in Phase 2, batch in Phase 3
3. Canvas primitives for particles/effects; AI only for hero sprites
4. Copy nearest existing game folder, rename, swap skill file
5. Ship playable in 30 min; polish in a second pass
