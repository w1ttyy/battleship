import Player from "./logic/player.js";
import { renderBoard } from "./dom.js";
import Gameboard from "./logic/gameboard.js";

const COMPUTER_DELAY = 1000;

export function startGame() {
  const humanBoard = document.querySelector("#player-board");
  const computerBoard = document.querySelector("#computer-board");
  const winnerAnnouncement = document.querySelector("#message");
  const startBtn = document.querySelector("#start-btn");
  const randomizeBtn = document.querySelector("#randomize-btn");
  const newGameBtn = document.querySelector("#new-game-btn");

  let human = null;
  let computer = null;
  let phase = null;

  function resetGame() {
    phase = "setup";
    human = new Player("human");
    computer = new Player("computer");
    human.gameboard.placeShipsRandomly();
    computer.gameboard.placeShipsRandomly();

    renderBoard(humanBoard, human.gameboard, false);
    renderBoard(computerBoard, computer.gameboard, true);

    startBtn.disabled = false;
    randomizeBtn.disabled = false;

    newGameBtn.hidden = true;

    winnerAnnouncement.textContent = "Randomize your fleet, then press Start";
  }

  newGameBtn.addEventListener("click", resetGame);

  randomizeBtn.addEventListener("click", () => {
    if (phase !== "setup") {
      return;
    }
    human.gameboard = new Gameboard();
    human.gameboard.placeShipsRandomly();
    renderBoard(humanBoard, human.gameboard, false);
  });

  startBtn.addEventListener("click", () => {
    phase = "playing";
    startBtn.disabled = true;
    randomizeBtn.disabled = true;
    winnerAnnouncement.textContent = "Fire at the enemy board";
  });

  computerBoard.addEventListener("click", (event) => {
    if (phase !== "playing") {
      return;
    }

    const cell = event.target;

    if (!cell.classList.contains("cell")) {
      return;
    }
    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    const cellState = computer.gameboard.getCellState([row, col]);

    if (cellState === "hit" || cellState === "miss") {
      return;
    }

    computer.gameboard.receiveAttack([row, col]);
    renderBoard(computerBoard, computer.gameboard, true);

    if (computer.gameboard.allShipsSunk()) {
      winnerAnnouncement.textContent = "Player wins the game!";
      newGameBtn.hidden = false;
      phase = "over";
      return;
    }

    phase = "computer-turn";
    winnerAnnouncement.textContent = "Enemy is aiming...";
    setTimeout(computerTurn, COMPUTER_DELAY);
  });

  function computerTurn() {
    const move = computer.getRandomMove();
    const result = human.gameboard.receiveAttack(move);
    renderBoard(humanBoard, human.gameboard, false, move);
    if (human.gameboard.allShipsSunk()) {
      winnerAnnouncement.textContent = "Computer wins the game!";
      newGameBtn.hidden = false;
      phase = "over";
      return;
    }
    phase = "playing";
    if (result === "hit") {
      winnerAnnouncement.textContent = "Enemy hit your ship! Your turn.";
    } else {
      winnerAnnouncement.textContent = "Enemy missed. Your turn.";
    }
  }

  resetGame();
}
