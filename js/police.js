class Police {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 1;

    // A simple temporary cop; an illustrated character can replace it later.
    this.element = document.createElement("div");
    this.element.className = "police";
    this.element.innerText = "COP";
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.updatePosition();
    this.gameScreen.appendChild(this.element);
  }

  move() {
    // Patrol from one edge of the game screen to the other.
    this.left += this.directionX;
    if (this.left >= this.gameScreen.offsetWidth - this.width - 2) {
      this.left = this.gameScreen.offsetWidth - this.width - 2;
      this.directionX = -1;
    }
    if (this.left <= 2) {
      this.left = 2;
      this.directionX = 1;
    }
    this.updatePosition();
  }

  updatePosition() {
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
  }
}
