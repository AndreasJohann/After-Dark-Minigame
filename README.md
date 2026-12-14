# After Dark

A small browser game project for Ironhack Module 1.

## The idea

Move through one city block and paint three walls while avoiding a police patrol.
Paint all three walls to win. Getting caught ends the round.

## Current status

This repository contains a learning scaffold, not a finished game. The HTML has
the start, play and end screens. The Start game button opens the play screen.
The player, patrol, painting, win/loss logic and restart are marked as TODOs.

## Controls planned for the game

- Arrow keys: move.
- E: paint when close to a wall.

## Files

| File | Responsibility |
| --- | --- |
| `index.html` | Screens, controls and three wall targets. |
| `styles/style.css` | Initial layout; visual design to be added later. |
| `js/script.js` | Buttons and keyboard events. |
| `js/game.js` | Game state, loop and rules. |
| `js/player.js` | Player position and movement. |
| `js/police.js` | Patrol position and movement. |
| `images/` | Original or properly licensed game art. |

## Development order

1. Make the player visible and movable inside the game screen.
2. Make one wall paintable, then use the same behavior for all three.
3. Add a visible patrol and an understandable way to get caught.
4. Add win/loss screens and a working restart.
5. Test a complete round, then develop the visual direction.

The race car lab is a learning reference for the screen structure, DOM elements,
classes and game loop: https://github.com/AndreasJohann/lab-dom-race-car
