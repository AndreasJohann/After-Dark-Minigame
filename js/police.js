class Police {
  constructor(gameScreen, left, top, width, height) {
    this.gameScreen = gameScreen;
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 1;
    this.directionY = 0;
    this.element = document.createElement('img');

    this.element.src = "./images/Cop.png";
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
    this.gameScreen.appendChild(this.element);
  }

  move() {
    //this.left += this.directionX;

    this.left = Math.random() * (this.gameScreen.offsetWidth - this.width-20);
    this.top = Math.random() * (this.gameScreen.offsetHeight - this.height-20);
  
    const leftEdge = 10;
    const topEdge = 10;
    const rightEdge = this.gameScreen.offsetWidth - this.width - 10;
    const buttomEdge = this.gameScreen.offsetWidth - this.width - 10;
  
    if (this.left >= rightEdge) {
      this.left = rightEdge;
      this.directionX = -this.directionX;
    }
  
    if (this.left <= leftEdge) {
      this.left = leftEdge;
      this.directionX = -this.directionX;
    }

    if (this.top >= buttomEdge) {
      this.top = buttomEdge;
      this.directionY = -this.directionY;
    }
  
    if (this.top <= topEdge) {
      this.top = topEdge;
      this.directionY = -this.directionY;
    }
  
    this.updatePosition();
  }

updatePosition() {
  this.element.style.left = `${this.left}px`
  this.element.style.top = `${this.top}px`
}
}