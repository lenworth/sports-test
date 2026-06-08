# Design Brief: Asteroid Math Rescue

## Visual Identity
- **Palette:** Deep space `#0a0e27`, nebula purple `#6c5ce7`, star cyan `#00cec9`, accent orange `#fdcb6e`, danger red `#ff6b6b`
- **Tone:** Arcade space adventure — bright, readable, energetic
- **Font:** Fredoka (headings) + Nunito (HUD numbers)

## Layout
```
┌──────────────────────────────────────────┐
│ ⭐ 2,400   🔥 x3   ❤️❤️❤️   WAVE 4/10    │
├──────────────────────────────────────────┤
│           7 + 5 = ?                      │  ← Equation banner
│                                          │
│    (48)      (12)      (11)      (13)    │  ← Answer asteroids
│         ↓        ↓        ↓        ↓     │
│                                          │
│              🚀                          │  ← Player ship
├──────────────────────────────────────────┤
│   ◀ A/D or swipe     SPACE to fire       │
└──────────────────────────────────────────┘
```

## HUD Elements
| Element | Position | Content |
|---------|----------|---------|
| Score | Top-left | ⭐ {score} |
| Streak | Top-center-left | 🔥 x{multiplier} |
| Lives | Top-center-right | 3 heart icons |
| Wave | Top-right | WAVE {n}/10 |
| Equation | Below HUD | Large centered problem |

## Screens
1. **Start** — "Asteroid Math Rescue" title, pulsing Play button, grade level badge
2. **Playing** — Starfield canvas, HUD, equation banner
3. **Wave clear** — "WAVE CLEAR!" flash, +bonus points, 1.5s auto-continue
4. **Victory** — Trophy, final score, accuracy %, Play Again
5. **Game over** — Sad ship, stats, Play Again

## Asset List
| File | AI Prompt | Size |
|------|-----------|------|
| `spaceship.png` | Cute cartoon spaceship, side view facing up, blue/orange, flat vector, transparent bg | 80×80 |
| `asteroid.png` | Round bumpy gray-brown space rock, cartoon style, transparent bg | 64×64 |
| `explosion` | Code-generated particle burst | — |
| `starfield` | Code-generated parallax stars | — |

## Animations (Code-Generated)
- Laser beam: cyan rectangle with glow trail
- Correct hit: orange particle explosion + score popup float
- Wrong hit: red flash + screen shake
- Streak 3+: ship glow pulse
- Background: slow parallax star drift

## Controls
- **Desktop:** A/D or ←/→ move, SPACE fire
- **Mobile:** Touch left/right halves to move, tap Fire button
- Auto-fire option: hold SPACE for rapid fire (cooldown 250ms)

## Audio (Future)
- Laser pew, explosion boom, correct chime, wave-clear fanfare
