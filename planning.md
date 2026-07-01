# 2D Mario-Style Platformer Plan

## Goal
Build a simple side-scrolling platformer with Mario-like movement, a few compact levels, basic enemies, collectible rewards, and clear win/loss conditions.

## Core Player Loop
1. Start a level.
2. Move, jump, and avoid hazards.
3. Collect coins or items for score and optional rewards.
4. Reach the level exit.
5. Repeat until the final level is cleared or the player loses all lives.

## Movement Rules
- Left/right movement with acceleration and friction.
- Jump with variable height based on button hold time.
- Coyote time and jump buffering for forgiving controls.
- Optional sprint button for faster traversal.
- Gravity and terminal fall speed tuned for readable platforming.

## Level Structure
- Use short levels with a clear start, midpoints, and a visible goal.
- Mix flat ground, gaps, moving platforms, enemy patrol zones, and hidden rewards.
- Introduce one new idea per level, then combine earlier ideas later.
- Include checkpoints only if levels become long enough to justify them.

## Enemy Behavior
- Goomba-style patrol enemy:
  - Walks back and forth on platforms.
  - Turns around at edges and walls.
  - Defeated by jumping on top.
- Optional second enemy type:
  - Moves in a fixed pattern or jumps at intervals.
  - Forces timing and positioning instead of simple stomping.

## Collectibles
- Coins for score and player feedback.
- A rarer power-up or bonus item for extra lives, temporary invincibility, or stronger jumps.
- Hidden blocks or secret alcoves for exploration.

## Win and Loss Conditions
- Win a level by reaching the flag, door, or exit pipe.
- Win the game by clearing the final level.
- Lose a life on enemy collision, hazardous terrain, or falling off the map.
- End the game when all lives are gone, with optional continue or restart flow.

## Lightweight Implementation Roadmap
1. Build the player controller, camera follow, and collision handling.
2. Implement a simple tile-based level format and loading pipeline.
3. Add one enemy type with patrol and stomp defeat logic.
4. Add collectibles, score tracking, lives, and UI feedback.
5. Create 2-3 test levels that gradually increase difficulty.
6. Add win/loss screens and basic restart flow.
7. Tune movement, jumps, enemy spacing, and level pacing after playtesting.

## Out of Scope For v1
- Large open worlds.
- Complex power-up chains.
- Multiple character classes.
- Online multiplayer.
- Full editor tooling.

