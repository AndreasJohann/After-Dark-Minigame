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
  }

  start() {
    this.introScreen.style.display = "none";
    this.gameContainer.style.display = "block";
    this.gameEndScreen.style.display = "none";

    const playerWidth = 60;
    const playerHeight = 90;
    const startLeft = (this.gameScreen.offsetWidth - playerWidth) / 2;
    const startTop = this.gameScreen.offsetHeight - playerHeight - 10;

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
  } // start() ends here

  gameLoop() {
    if (this.gameIsOver) {
      clearInterval(this.gameIntervalId);
      return;
    }

    this.update();
  }

  update() {
    this.player.move();
  }

  endGame() {
    // Win and loss screens come later.
  }
}