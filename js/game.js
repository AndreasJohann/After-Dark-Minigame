class Game {
  constructor() {
    this.introScreen = document.getElementById("game-intro");
    this.gameContainer = document.getElementById("game-container");
    this.gameScreen = document.getElementById("game-screen");
    this.gameEndScreen = document.getElementById("game-end");
    this.sprayMessage = document.getElementById("spray-message");
    this.paintedCountElement = document.getElementById("painted-count");
    this.wantedImage = document.getElementById("wanted-image");
    this.endArt = document.getElementById("end-art");
    this.pauseScreen = document.getElementById("pause-screen");

    this.player = null;
    this.police = [];
    // Keep these objects for the whole round, so painted state and identity persist.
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
      },
      {
        element: document.getElementById("wall-4"),
        imageSource: "images/Neon-Nachtfuchs über Berlins Skyline.png",
        painted: false
      },
      {
        element: document.getElementById("wall-5"),
        imageSource: "images/Neon-Wildstyle auf Berliner Beton.png",
        painted: false
      },
      {
        element: document.getElementById("wall-6"),
        imageSource: "images/Grungiges Neon-1UP-Graffiti-Mural.png",
        painted: false
      }
    ];
    this.paintedCount = 0;
    this.gameIsOver = false;
    this.gameIntervalId = null;
    this.isSpraying = false;
    this.activeWall = null;
    this.sprayFrames = 0;
    this.isPaused = false;
    this.wantedStars = 0;
    this.hitCooldown = 0;
    this.canBeCaught = true;
    this.bustedTimeoutId = null;
  }

  start() {
    this.introScreen.style.display = "none";
    this.gameContainer.style.display = "block";
    this.gameScreen.style.display = "flex";
    this.gameEndScreen.style.display = "none";
    this.pauseScreen.style.display = "none";
    this.sprayMessage.innerText = "Hold S near a wall";
    this.paintedCountElement.innerText = "0";
    this.updateWantedImage();

    // The wall elements stay in the page, so clear the old artwork for a new round.
    for (let i = 0; i < this.walls.length; i++) {
      const wall = this.walls[i];
      wall.element.innerText = "Wall " + (i + 1);
      wall.element.style.backgroundImage = "";
      wall.element.style.backgroundSize = "";
      wall.element.style.backgroundRepeat = "";
    }

    const playerWidth = 75;
    const playerHeight = 120;
    const startLeft = (this.gameScreen.offsetWidth - playerWidth) / 2;
    const startTop = this.gameScreen.offsetHeight - playerHeight - 2;

    this.player = new Player(
      this.gameScreen,
      startLeft,
      startTop,
      playerWidth,
      playerHeight);

    const copWidth = 66;
    const copHeight = 100;

    const rightEdge = this.gameScreen.offsetWidth - copWidth - 2;
    const bottomEdge = this.gameScreen.offsetHeight - copHeight - 2;

    this.police.push(new Police(
      this.gameScreen, 2, bottomEdge, copWidth, copHeight
    ));

    this.police.push(new Police(
      this.gameScreen, rightEdge, bottomEdge / 2, copWidth, copHeight
    ));

    this.police.push(new Police(
      this.gameScreen, rightEdge / 2, 2, copWidth, copHeight
    ));

    // https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
    this.gameIntervalId = setInterval(() => {
      this.gameLoop();
    }, 1000 / 60)
  }

  gameLoop() {
    if (this.gameIsOver) {
      clearInterval(this.gameIntervalId);
      return;
    }

    if (this.isPaused) {
      return;
    }

    this.update();
  }

  update() {
    this.player.move();

    if (this.hitCooldown > 0) {
      this.hitCooldown -= 1;
    }

    let touchingCop = false;

    for (let i = 0; i < this.police.length; i++) {
      const cop = this.police[i];
      cop.move();

      if (this.player.didCollide(cop)) {
        touchingCop = true;
      }
    }

    // The player must leave the cops and wait two seconds before another hit.
    if (!touchingCop && this.hitCooldown === 0) {
      this.canBeCaught = true;
    }

    if (touchingCop && this.canBeCaught) {
      this.wantedStars += 1;
      this.canBeCaught = false;
      this.hitCooldown = 120;
      this.updateWantedImage();

      if (this.wantedStars === 3) {
        this.gameIsOver = true;
        this.sprayMessage.innerText = "Busted!";
        // Let the player see the third star before showing the loss screen.
        this.bustedTimeoutId = setTimeout(() => {
          this.endGame(false);
        }, 800);
        return;
      }

      this.sprayMessage.innerText = "Police spotted you!";
    }

    this.updateSpraying();
  }

  updateWantedImage() {
    this.wantedImage.src = "images/wanted-" + this.wantedStars + ".png";
    this.wantedImage.alt = "Wanted level: " + this.wantedStars + " of 3 stars";
  }

  findNearbyWall() {
    // Both rectangles use window coordinates with the method of https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect 
    const playerRectangle = this.player.element.getBoundingClientRect();

    for (let i = 0; i < this.walls.length; i++) {
      const wall = this.walls[i];

      if (!wall.painted) {
        const wallRect = wall.element.getBoundingClientRect();

        const closeHorizontally =
          playerRectangle.right >= wallRect.left - 20 &&
          playerRectangle.left <= wallRect.right + 20;

        const closeVertically =
          playerRectangle.bottom >= wallRect.top - 20 &&
          playerRectangle.top <= wallRect.bottom + 20;

        if (closeHorizontally && closeVertically) {
          return wall;
        }
      }
    }

    return null;
  }

  updateSpraying() {
    if (this.paintedCount === this.walls.length) {
      this.sprayMessage.innerText = "All six walls painted!";
      return;
    }

    const nearbyWall = this.findNearbyWall();

    // Releasing S or leaving the wall's area resets this attempt.
    if (!this.isSpraying || nearbyWall === null) {
      this.activeWall = null;
      this.sprayFrames = 0;
      // this.sprayMessage.innerText = "Spray all three walls!";
      return;
    }

    // A different wall starts a new attempt.
    if (this.activeWall !== nearbyWall) {
      this.activeWall = nearbyWall;
      this.sprayFrames = 0;
    }

    if (this.sprayFrames < 180) {
      this.sprayFrames += 1;
    }

    const percent = Math.floor(this.sprayFrames / 180 * 100);
    this.sprayMessage.innerText =
      "Spraying " + this.activeWall.element.id + ": " + percent + "%";

    if (this.sprayFrames === 180) {
      const wall = this.activeWall;
      wall.painted = true;
      wall.element.innerText = "";
      wall.element.style.backgroundImage = 'url("' + wall.imageSource + '")';
      this.paintedCount += 1;
      if (this.paintedCount === this.walls.length) {
        this.endGame(true);
        return;
      }
      this.paintedCountElement.innerText = this.paintedCount;
      this.activeWall = null;
      this.sprayFrames = 0;
      //this.sprayMessage.innerText = "Wall painted!";
    }
  }

  stop() {
    clearInterval(this.gameIntervalId);
    clearTimeout(this.bustedTimeoutId);

    if (this.player) {
      this.player.element.remove();
    }

    for (let i = 0; i < this.police.length; i++) {
      this.police[i].element.remove();
    }
  }

  endGame(didWin) {
    this.gameIsOver = true;
    clearInterval(this.gameIntervalId);

    if (didWin) {
      this.endArt.src = "images/winscreen-artwork.png";
      this.endArt.alt = "You won";
    } else {
      this.endArt.src = "images/losescreen-artwork.png";
      this.endArt.alt = "You got busted";
    }

    this.gameScreen.style.display = "none";
    this.gameEndScreen.style.display = "block";
  }
}