class Police {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 1;
    this.element = null;
  }

  move() {
    // TODO: Move along a predictable route and turn around at its ends.
  }

  updatePosition() {
    // TODO: Show the new position on the police DOM element.
  }
}
