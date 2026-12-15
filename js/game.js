class Game {
  constructor() {
    this.introScreen = document.getElementById("game-intro");
    this.gameContainer = document.getElementById("game-container");
    this.gameScreen = document.getElementById("game-screen");
    this.gameEndScreen = document.getElementById("game-end");

    this.player = null;
    this.police = null;
    this.walls = [];
    this.paintedCount = 0;
    this.gameIsOver = false;
    this.gameIntervalId = null;
    this.isSpraying = false;
    this.activeWall = null;
    this.sprayFrames = 0;
    this.sprayMessage = document.getElementById("spray-message");
  }

  start() {
    this.introScreen.style.display = "none";
    this.gameContainer.style.display = "block";
    this.gameEndScreen.style.display = "none";

    const playerWidth = 66;
    const playerHeight = 100;
    const startLeft = (this.gameScreen.offsetWidth - playerWidth) / 2;
    const startTop = this.gameScreen.offsetHeight - playerHeight - 2;

    this.player = new Player(
      this.gameScreen,
      startLeft,
      startTop,
      playerWidth,
      playerHeight
    );

    this.gameIntervalId = setInterval(() => {
      this.gameLoop();
    }, 1000 / 60);
  }

  gameLoop() {
    if (this.gameIsOver) {
      clearInterval(this.gameIntervalId);
      return;
    }

    this.update();
  }

  this.walls = [{
  element: document.getElementById("wall-1"),
  imageSource: "images/Graffiti left_ BANGME Kinder ziehen 1UP-Graffiti auf.png",
  painted: false
},
{
  element: document.getElementById("wall-2"),
  imageSource: "images/Graffiti middle_ Punk-Mona-Lisa im Neon-Graffiti-Mural.png",
  painted: false
},
{
  element: document.getElementById("wall-3"),
  imageSource: "images/Graffiti right_Bard Simpson Neon-Graffiti-Mural.png",
  painted: false
}]

update() {
  this.player.move()
  this.updateSpraying()
}

findNearbyWall() {
  const playerRect = this.player.element.getBoundingClientRect();

  for (let i = 0; i < this.walls.length; i++) {
    const wall = this.walls[i];

    if (!wall.painted) {
      const wallRect = wall.element.getBoundingClientRect();

      const closeHorizontally =
        playerRect.right >= wallRect.left - 20 &&
        playerRect.left <= wallRect.right + 20;

      const closeVertically =
        playerRect.bottom >= wallRect.top - 20 &&
        playerRect.top <= wallRect.bottom + 20;

      if (closeHorizontally && closeVertically) {
        return wall;
      }
    }
  }

  return null;
}

endGame() {
  // Win and loss screens come later.
}
}