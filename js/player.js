class Player {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.directionY = 0;
    this.element = null;
  }

  move() {
    // TODO: Change position and keep the player inside the game screen.
  }

  updatePosition() {
    // TODO: Show the new position on the player's DOM element.
  }
}
