let game;

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const backButton = document.getElementById("back-button");

function startGame() {
  if (game) {
    clearInterval(game.gameIntervalId);
    // TODO: Remove old player/cop elements and reset wall artwork before a new round.
  }

  game = new Game();
  game.start();
}

startButton.addEventListener("click", function () {
  startGame();
});

restartButton.addEventListener("click", function () {
  startGame();
});

backButton.addEventListener("click", function () {
  if (game) {
    clearInterval(game.gameIntervalId);
    game.gameContainer.style.display = "none";
    game.gameEndScreen.style.display = "none";
    game.introScreen.style.display = "block";
    game = null;
  }
});

window.addEventListener("keydown", function (event) {
  if (game && game.gameIsOver && (event.key === "r" || event.key === "R")) {
    startGame();
  }

  // TODO: While a round is active, use event.key for movement and spraying.
});
