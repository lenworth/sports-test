# Design Brief: {Game Name}

## Visual Identity
- **Palette:** {primary, secondary, accent, bg}
- **Tone:** Kid-friendly, high contrast, arcade energy
- **Font:** Rounded sans-serif (Nunito, Fredoka)

## Layout
```
┌─────────────────────────────────┐
│  SCORE   STREAK   LIVES   WAVE  │  ← HUD bar
├─────────────────────────────────┤
│                                 │
│         GAME CANVAS             │
│                                 │
├─────────────────────────────────┤
│  ◀ LEFT    FIRE ▲    RIGHT ▶    │  ← Mobile controls
└─────────────────────────────────┘
```

## HUD Elements
| Element | Position | Content |
|---------|----------|---------|
| Score | Top-left | Current points |
| Streak | Top-center | Combo multiplier |
| Lives | Top-right | Hearts/shields |
| Problem | Center-top | Current equation |
| Wave | Top-right | Wave N/10 |

## Screens
1. **Start** — Title, Play button, difficulty badge
2. **Playing** — Canvas + HUD
3. **Wave clear** — Brief celebration overlay
4. **Game over** — Score, accuracy %, Play again

## Asset List
| File | Prompt | Size |
|------|--------|------|
| `hero.png` | {AI prompt} | 64×64 |
| `enemy.png` | {AI prompt} | 48×48 |
| `bg.png` | {AI prompt} | 1280×720 |

## Animations (Code-Generated)
- Particle burst on correct hit
- Screen shake on damage
- Streak glow pulse

## Audio (Optional)
- `shoot.wav` — laser pew
- `hit.wav` — explosion
- `correct.wav` — chime
