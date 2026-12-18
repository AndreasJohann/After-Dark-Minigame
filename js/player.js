class Player {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.directionY = 0;
    this.facing = "right";
    this.animationFrame = -1;
    this.animationTicks = 0;
    this.isRunning = false;
    this.isSpraying = false;
    this.showingSpray = false;
    this.runImage = new Image();
    this.runImage.src = "./images/player-run-atlas.webp";
    this.sprayImage = new Image();
    this.sprayImage.src = "./images/player-spray.webp";
    this.element = document.createElement('div') // The sprite is drawn as a background in this box.

    this.element.setAttribute("role", "img");
    this.element.setAttribute("aria-label", "Player");
    this.element.style.backgroundImage = 'url("./images/Player.png")';
    this.element.style.backgroundSize = "100% 100%";
    this.element.style.backgroundRepeat = "no-repeat";
    this.element.style.position = 'absolute'
    this.element.style.width = `${this.width}px`
    this.element.style.height = `${this.height}px`
    this.element.style.top = `${this.top}px`
    this.element.style.left = `${this.left}px`
    this.gameScreen.appendChild(this.element) // Finally inserts the player into #game-screen
    }

  move() {
    const previousLeft = this.left;
    const previousTop = this.top;
    this.left += this.directionX; //  Add horizontal / vertically movement to the current position. Positive moves right; negative moves left; zero means no horizontal/vertically movement. * Positive top moves down, because screen coordinates start at the top-left.
    this.top += this.directionY;  

    if (this.left <= 2) { // Keep the player at least a bit from the left / Top  edge.
        this.left = 2;
    }
    if (this.top < 2) {
        this.top = 2;
    }

    // Calculate the furthest allowed left / top position. Subtract the player’s width so its right side stays inside the screen, then subtract the 10px gap.
    if (this.left > this.gameScreen.offsetWidth - this.width - 2) {
        this.left = this.gameScreen.offsetWidth - this.width - 2;
    }

    // handles bottom side
    if (this.top > this.gameScreen.offsetHeight - this.height - 2) {
        this.top = this.gameScreen.offsetHeight - this.height - 2;
    }
    this.updatePosition()
    this.updateAnimation(this.left !== previousLeft || this.top !== previousTop)
}

updatePosition() {
    this.element.style.left = `${this.left}px`
    this.element.style.top = `${this.top}px`
}

updateAnimation(isMoving) {
  if (this.isSpraying) {
    if (!this.showingSpray) {
      this.element.style.backgroundImage = 'url("./images/player-spray.webp")';
      this.element.style.backgroundSize = "100% 100%";
      this.element.style.backgroundPosition = "center";
      this.element.style.filter = "";
    }
    this.showingSpray = true;
    this.isRunning = false;
    this.animationFrame = -1;
    this.animationTicks = 0;
    return;
  }

  if (!isMoving) {
    if (this.isRunning || this.showingSpray) {
      this.element.style.backgroundImage = 'url("./images/Player.png")';
      this.element.style.backgroundSize = "100% 100%";
      this.element.style.backgroundPosition = "center";
      this.element.style.filter = "";
      this.isRunning = false;
      this.animationFrame = -1;
      this.animationTicks = 0;
    }
    this.showingSpray = false;
    return;
  }

  this.showingSpray = false;

  if (this.directionX < 0 && this.facing !== "left") {
    this.facing = "left";
    this.animationTicks = 6;
  }
  if (this.directionX > 0 && this.facing !== "right") {
    this.facing = "right";
    this.animationTicks = 6;
  }

  if (!this.isRunning) {
    this.isRunning = true;
    this.animationTicks = 6;
  }

  this.animationTicks += 1;
  if (this.animationTicks < 6) {
    return;
  }
  this.animationTicks = 0;

  this.animationFrame += 1;
  if (this.animationFrame === 8) {
    this.animationFrame = 0;
  }

  // Eight frames per direction: four across the first row, four across the next.
  let column = this.animationFrame;
  let row = 0;
  if (column >= 4) {
    column -= 4;
    row = 1;
  }
  if (this.facing === "right") {
    row += 2;
  }

  this.element.style.backgroundImage = 'url("./images/player-run-atlas.webp")';
  this.element.style.backgroundSize = "400% 400%";
  this.element.style.backgroundPosition =
    `${column * 100 / 3}% ${row * 100 / 3}%`;
  this.element.style.filter = "brightness(0.55)";
}

didCollide(cop) {
  const playerRect = this.element.getBoundingClientRect();
  const copRect = cop.element.getBoundingClientRect();

  return playerRect.left < copRect.right &&
    playerRect.right > copRect.left &&
    playerRect.top < copRect.bottom &&
    playerRect.bottom > copRect.top;
}
}
