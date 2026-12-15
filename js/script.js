let game;

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const backButton = document.getElementById("back-button");
const backgroundMusic = document.getElementById("background-music");
backgroundMusic.volume = 0.0;

function startGame() {
  if (game) {
    clearInterval(game.gameIntervalId);
    // TODO: Remove old player/cop elements and reset wall artwork before a new round.
  }

  game = new Game();
  game.start();

  // Start music in response to the Start or Try again click.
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
    clearInterval(game.gameIntervalId);
    game.gameContainer.style.display = "none";
    game.gameEndScreen.style.display = "none";
    game.introScreen.style.display = "flex";
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    game = null;
  }
});

//making her run with the keydown functions 
window.addEventListener("keydown", function (event) {
  if (game && game.gameIsOver && (event.key === "r" || event.key === "R")) {
    startGame();
  }

if(!game || !game.player || game.gameIsOver) {
  return
}
const speed = 4


if (event.key === "ArrowLeft") {
  game.player.directionX = -speed
}
if (event.key === "ArrowRight") {
  game.player.directionX = speed
}
if (event.key === "ArrowUp"){
  game.player.directionY = -speed
}
if (event.key === "ArrowDown"){
  game.player.directionY = speed
}

if (event.key === "s" || event.key === "S") {
  game.isSpraying = true;
}
});

// Without keyup, the last direction would remain set and she would keep walking after you release the key.
window.addEventListener("keyup", function (event) {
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
