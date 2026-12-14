class Game {
  constructor() {
    this.introScreen = document.getElementById("game-intro");
    // #startScreen is the outer desk scene; it stays visible while monitor screens change.
    this.gameContainer = document.getElementById("game-container");
    this.gameScreen = document.getElementById("game-screen");
    this.gameEndScreen = document.getElementById("game-end");
    this.player = null;
    this.police = null;
    this.walls = [];
    this.paintedCount = 0;
    this.gameIsOver = false;
    this.gameIntervalId = null;
  }

  start() {
    this.introScreen.style.display = "none";
    this.gameContainer.style.display = "block";
    this.gameEndScreen.style.display = "none";

    // Create player and start the game loop.
  }

  gameLoop() {
    // Call update() and stop the loop when the game ends.
  }

  update() {
    // Move the player and police, then check game rules.
  }

  endGame() {
    // Stop play and show a result on the end screen.
  }
}
