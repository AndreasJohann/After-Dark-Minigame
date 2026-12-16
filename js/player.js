class Player {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.directionY = 0;
    this.element = document.createElement('img') //Creates an <img> element in JavaScript. It is not on the page yet.

    this.element.src = "./images/Player.png"
    this.element.style.position = 'absolute'
    this.element.style.width = `${this.width}px`
    this.element.style.height = `${this.height}px`
    this.element.style.top = `${this.top}px`
    this.element.style.left = `${this.left}px`
    this.gameScreen.appendChild(this.element) //Finally inserts the image into #game-screen
    }

  move() {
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
}

updatePosition() {
    this.element.style.left = `${this.left}px`
    this.element.style.top = `${this.top}px`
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
