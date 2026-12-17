let game;

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const backButton = document.getElementById("back-button");
const backgroundMusic = document.getElementById("background-music"); //https://stackoverflow.com/questions/6529645/how-to-add-background-music-to-a-web-page
backgroundMusic.volume = 0.3
backgroundMusic.currentTime = 30;

function startGame() {
  if (game) {
    game.stop();
  }

  game = new Game();
  game.start();

  backgroundMusic.play().catch(function (error) {
    console.log("Background music could not start:", error);
  });
}

startButton.addEventListener("click", function () {
  startGame();
});

restartButton.addEventListener("click", function () {
  startGame();
});

backButton.addEventListener("click", function () {
  if (game) {
    game.stop();
    game.gameContainer.style.display = "none";
    game.gameEndScreen.style.display = "none";
    game.introScreen.style.display = "block";
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    game = null;
  }
});

window.addEventListener("keydown", function (event) {
  if (game && game.gameIsOver && (event.key === "r" || event.key === "R")) {
    startGame();
    return;
  }

  if (!game || !game.player || game.gameIsOver) {
    return;
  }

  const speed = 4;

  // Keep arrow keys in the game instead of scrolling the page.
  if (event.key === "ArrowLeft" || event.key === "ArrowRight" ||
    event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
  }
  if (event.key === "ArrowLeft") {
    game.player.directionX = -speed;
  }
  if (event.key === "ArrowRight") {
    game.player.directionX = speed;
  }
  if (event.key === "ArrowUp") {
    game.player.directionY = -speed;
  }
  if (event.key === "ArrowDown") {
    game.player.directionY = speed;
  }
  if (event.key === "s" || event.key === "S") {
    game.isSpraying = true;
  }
  if (game && game.player && !game.gameIsOver &&
    (event.key === "p" || event.key === "P")) {
  game.isPaused = !game.isPaused;
  if (game.isPaused) {
    game.pauseScreen.style.display = "block";
  } else {
    game.pauseScreen.style.display = "none";
  }
  return;
}
});

window.addEventListener("keyup", function (event) {
  if (game && game.player && !game.gameIsOver &&
    (event.key === "p" || event.key === "P")) {
    game.isPaused = !game.isPaused;
    return;
  }

  if (!game || !game.player || game.gameIsOver) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    game.player.directionX = 0;
  }
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    game.player.directionY = 0;
  }
  if (event.key === "s" || event.key === "S") {
    game.isSpraying = false;
  }
});
