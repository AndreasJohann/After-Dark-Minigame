class Police {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 1.5;
    this.directionY = 1.5;
    this.element = document.createElement('img');

    this.element.src = "./images/Cop.png";
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
    this.gameScreen.appendChild(this.element);
    this.element.className = "cop";
  }

  move() {
    // Manchmal eine neue Richtung wählen
    if (Math.random() < 0.01) {
      if (Math.random() < 0.5) {
        this.directionX = -1;
      } else {
        this.directionX = 1;
      }

      if (Math.random() < 0.5) {
        this.directionY = -1;
      } else {
        this.directionY = 1;
      }
    }
    this.left += this.directionX;
    this.top += this.directionY;

    const leftEdge = 10;
    const topEdge = 10;
    const rightEdge = this.gameScreen.offsetWidth - this.width - 10;
    const bottomEdge = this.gameScreen.offsetHeight - this.height - 10;

    if (this.left >= rightEdge || this.left <= leftEdge) {
      this.directionX = -this.directionX;
    }

    if (this.top >= bottomEdge || this.top <= topEdge) {
      this.directionY = -this.directionY;
    }

    this.left = Math.max(leftEdge, Math.min(this.left, rightEdge));
    this.top = Math.max(topEdge, Math.min(this.top, bottomEdge));

    this.updatePosition();
  }

  updatePosition() {
    this.element.style.left = `${this.left}px`
    this.element.style.top = `${this.top}px`
  }
}