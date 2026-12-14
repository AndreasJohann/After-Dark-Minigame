let game;

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

startButton.addEventListener("click", function () {
  game = new Game();
  game.start();
});

restartButton.addEventListener("click", function () {
  // TODO: Reset the old round and start a fresh one.
});

window.addEventListener("keydown", function (event) {
  // TODO: Set movement direction or start spraying based on event.key.
});

window.addEventListener("keyup", function (event) {
  // TODO: Stop movement or spraying when a key is released.
});
