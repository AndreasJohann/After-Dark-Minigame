class Game {
  constructor() {
    this.introScreen = document.getElementById("game-intro");
    this.gameContainer = document.getElementById("game-container");
    this.gameScreen = document.getElementById("game-screen");
    this.gameEndScreen = document.getElementById("game-end");
    this.sprayMessage = document.getElementById("spray-message");
    this.paintedCountElement = document.getElementById("painted-count");
    this.endTitle = document.getElementById("end-title");
    this.endMessage = document.getElementById("end-message");

    this.player = null;
    this.police = null;
    // Each wall keeps its own picture and painted state for this round.
    this.walls = [
      {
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
      }
    ];
    this.paintedCount = 0;
    this.gameIsOver = false;
    this.gameIntervalId = null;
    this.isSpraying = false;
    this.activeWall = null;
    this.sprayFrames = 0;
  }

  start() {
    this.introScreen.style.display = "none";
    this.gameContainer.style.display = "block";
    this.gameEndScreen.style.display = "none";
    this.sprayMessage.innerText = "Hold S near a wall";
    this.paintedCountElement.innerText = "0";

    // The wall elements survive between rounds, so reset their artwork too.
    for (let i = 0; i < this.walls.length; i++) {
      const wall = this.walls[i];
      wall.element.innerText = "Wall " + (i + 1);
      wall.element.style.backgroundImage = "none";
    }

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

    const policeWidth = 42;
    const policeHeight = 85;
    this.police = new Police(
      this.gameScreen,
      2,
      this.gameScreen.offsetHeight - policeHeight - 2,
      policeWidth,
      policeHeight
    );

    this.gameIntervalId = setInterval(() => {
      this.gameLoop();
    }, 1000 / 60);
  }

  // Stop the previous round before restarting or returning to the desk.
  stop() {
    clearInterval(this.gameIntervalId);
    if (this.player) {
      this.gameScreen.removeChild(this.player.element);
      this.player = null;
    }
    if (this.police) {
      this.gameScreen.removeChild(this.police.element);
      this.police = null;
    }
  }

  gameLoop() {
    if (this.gameIsOver) {
      return;
    }
    this.update();
  }

  update() {
    this.player.move();
    this.police.move();

    if (this.isCaught()) {
      this.endGame(false);
      return;
    }

    this.updateSpraying();
  }

  isCaught() {
    const playerRect = this.player.element.getBoundingClientRect();
    const policeRect = this.police.element.getBoundingClientRect();

    return playerRect.left < policeRect.right &&
      playerRect.right > policeRect.left &&
      playerRect.top < policeRect.bottom &&
      playerRect.bottom > policeRect.top;
  }

  findNearbyWall() {
    // Both rectangles use window coordinates, even though the CRT scales.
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

  updateSpraying() {
    const nearbyWall = this.findNearbyWall();

    // Releasing S or leaving the wall's area resets this attempt.
    if (!this.isSpraying || nearbyWall === null) {
      this.activeWall = null;
      this.sprayFrames = 0;
      this.sprayMessage.innerText = "Hold S near a wall";
      return;
    }

    if (this.activeWall !== nearbyWall) {
      this.activeWall = nearbyWall;
      this.sprayFrames = 0;
    }

    // About 60 updates per second: 300 updates are roughly five seconds.
    this.sprayFrames += 1;
    const percent = Math.floor(this.sprayFrames / 300 * 100);
    this.sprayMessage.innerText =
      "Spraying " + this.activeWall.element.id + ": " + percent + "%";

    if (this.sprayFrames === 300) {
      const wall = this.activeWall;
      wall.painted = true;
      wall.element.innerText = "";
      wall.element.style.backgroundImage = 'url("' + wall.imageSource + '")';
      this.paintedCount += 1;
      this.paintedCountElement.innerText = this.paintedCount;
      this.activeWall = null;
      this.sprayFrames = 0;
      this.sprayMessage.innerText = "Wall painted!";

      if (this.paintedCount === this.walls.length) {
        this.endGame(true);
      }
    }
  }

  endGame(didWin) {
    this.gameIsOver = true;
    this.isSpraying = false;
    clearInterval(this.gameIntervalId);
    this.gameContainer.style.display = "none";
    this.gameEndScreen.style.display = "block";
    this.endTitle.innerText = didWin ? "You made it!" : "You got busted!";
    this.endMessage.innerText = didWin
      ? "All three walls are painted."
      : "The cop caught you. Try again!";
  }
}
