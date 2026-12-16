class Police {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = Math.floor(Math.random() * 300 + 70);
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 1;
    this.directionY = 0;
    this.element = document.createElement("div");

    //this.element.src = "./images/redCar.png";
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
    this.gameScreen.appendChild(this.element);
  }

  updatePosition() {
    // Update the Cops position based on the properties left and top
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
  }

  move() {
    // Update the Cops position on the screen
    this.left = this.directionX
    this.top = this.directionY
    this.updatePosition();
  }
}
