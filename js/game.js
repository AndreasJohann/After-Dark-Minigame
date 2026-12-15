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

    this.update();
  }

  update() {
    this.player.move();
  }

  findNearbyWall(){
    const closeHorizontally =
  playerRect.right >= wallRect.left - 20 &&
  playerRect.left <= wallRect.right + 20;

const closeVertically =
  playerRect.bottom >= wallRect.top - 20 &&
  playerRect.top <= wallRect.bottom + 20;
  }

  endGame() {
    // Win and loss screens come later.
  }
}