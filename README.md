# After Dark

After Dark is a Minigame I created all by myself during the Fullstack Development course of Ironhack. It is essentially a browser game, set inside a melancholic, retro, graffiti scene, taking shape inside inside a CRT monitor. 

🎮 **[Play After Dark](https://andreasjohann.github.io/After-Dark-Minigame/)**

## The idea

The objective of the game is to spray all six walls. For this you have to move close to a wall and hold S until the spray progress reaches 100%. If you leave the wall or switch to another one before, that attempt starts over at the new wall. There are also three cops running around randomly which are the enemies of this game. Everytime a cop comes too close to you, a wanted star is added. At a total of three stars, you get busted and you lost the game

## Controls 

| **Control = Action** |

| Arrow keys = Move |

| S = Spray graffiti |

| P = Pause or resume |

| R = Restart after the game ends |

## Files

The game uses HTML, CSS, and vanilla JavaScript, with no external libraries or so.
- `index.html` contains the start, gameplay, pause, and end screens.
- `styles/style.css` places the playable area inside the CRT artwork and styles the interface.
- `js/game.js` manages the game loop, walls, wanted stars, and win/loss rules.
- `js/player.js` handles player movement and collision detection.
- `js/police.js` handles patrol movement and random direction changes.
- `js/script.js` connects the buttons, keyboard controls, and background music.

## Design and learning

I wanted the game to feel like an interactive piece of the monitor artwork. The screen, messages, characters, and buttons are HTML elements placed over the CRT image. Building it helped me practise CSS positioning, responsive sizing, JavaScript classes, arrays, the game loop, collision checks, and DOM updates.
The offset button outline was adapted from [CSS Scan’s button examples](https://getcssscan.com/css-buttons-examples). 
The [Ironhack DOM race car lab](https://github.com/AndreasJohann/lab-dom-race-car) was a reference for the game structure.

Created by me, for you to enjoy <3
