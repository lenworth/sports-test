# Skill File: Asteroid Math Rescue

## Overview
- **Slug:** `asteroid-math-rescue`
- **Base mechanic:** Classic asteroid shooter (Asteroids / Space Invaders hybrid)
- **Math focus:** K–8 arithmetic — addition, subtraction, multiplication, division
- **Target session:** 5 min per round; designed for 25 min/day practice

## Session Structure
| Phase | Duration | Description |
|-------|----------|-------------|
| Warm-up | 30s | 3 slow asteroids, addition only |
| Main | 4 min | 8 waves, escalating speed + operations |
| Boss wave | 30s | 5 fast asteroids, mixed operations |

## Math Rules
- **Operations:** `+`, `-`, `×`, `÷` (division yields whole numbers only)
- **Number range:** Tier 1: 1–20, Tier 2: 1–50, Tier 3: 1–100
- **Adaptive:** Tier up at 75% accuracy over last 8 answers; tier down at 45%
- **Distractors:** Correct answer ±1, ±2, and operand-swap mistakes (e.g. 7+5 → 12, 11, 13, 10)

## Gameplay Loop
1. Display equation at top of screen (e.g. `7 + 5 = ?`)
2. Spawn 4 asteroids drifting down, each labeled with a possible answer
3. Player moves ship left/right, fires laser upward
4. Hitting correct asteroid → explosion, +points, streak++
5. Hitting wrong asteroid or asteroid reaches bottom → lose life, streak reset
6. Clear all asteroids in wave → brief pause, next wave with +speed

## Win / Lose
- **Win:** Complete wave 10 (boss wave)
- **Lose:** 3 lives depleted

## Multiplayer Hook
- **Mode:** Race — two players share the same equation; first correct shot wins the point
- **Win condition:** Highest score after 20 shared problems
- **Architecture:** `MultiplayerRoom` broadcasts `newProblem` and `playerHit` events

## Scoring
- Correct hit: +100 base × streak multiplier (max 5×)
- Speed bonus: +50 if hit within 3 seconds of wave start
- Wave clear bonus: +200
- Incorrect: −1 life, streak reset to 1
