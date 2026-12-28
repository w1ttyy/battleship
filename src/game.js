import Player from "./logic/player.js";
import { clearPreview, renderBoard, showPreview } from "./dom.js";
import Gameboard, { FLEET } from "./logic/gameboard.js";

const COMPUTER_DELAY = 1000;

export function startGame() {
  const humanBoard = document.querySelector("#player-board");
  const computerBoard = document.querySelector("#computer-board");
  const winnerAnnouncement = document.querySelector("#message");
  const startBtn = document.querySelector("#start-btn");
  const randomizeBtn = document.querySelector("#randomize-btn");
  const newGameBtn = document.querySelector("#new-game-btn");
  const rotateBtn = document.querySelector("#rotate-btn");

  let human = null;
  let computer = null;
  let phase = null;
  let shipIndex = null;
  let direction = null;

  function updateSetup() {
    const allPlaced = shipIndex === FLEET.length;
    startBtn.disabled = !allPlaced;
    rotateBtn.disabled = allPlaced;
    if (allPlaced) {
      winnerAnnouncement.textContent = "Fleet ready. Press start!";
    } else {
      winnerAnnouncement.textContent = `Place ship of length ${FLEET[shipIndex]} ${direction}`;
    }
  }

  function resetGame() {
    phase = "setup";
    human = new Player("human");
    computer = new Player("computer");
    computer.gameboard.placeShipsRandomly();
    shipIndex = 0;
    direction = "horizontal";

    renderBoard(humanBoard, human.gameboard, false);
    renderBoard(computerBoard, computer.gameboard, true);

    randomizeBtn.disabled = false;

    newGameBtn.hidden = true;

    updateSetup();
  }

  newGameBtn.addEventListener("click", resetGame);

  randomizeBtn.addEventListener("click", () => {
    if (phase !== "setup") {
      return;
    }
    human.gameboard = new Gameboard();
    human.gameboard.placeShipsRandomly();
    shipIndex = FLEET.length;
    updateSetup();
    renderBoard(humanBoard, human.gameboard, false);
  });

  startBtn.addEventListener("click", () => {
    phase = "playing";
    startBtn.disabled = true;
    randomizeBtn.disabled = true;
    winnerAnnouncement.textContent = "Fire at the enemy board";
  });

  rotateBtn.addEventListener("click", () => {
    if (phase !== "setup") {
      return;
    }
    direction = direction === "horizontal" ? "vertical" : "horizontal";
    updateSetup();
  });

  humanBoard.addEventListener("click", (event) => {
    if (phase !== "setup" || shipIndex === FLEET.length) {
      return;
    }
    const cell = event.target;

    if (!cell.classList.contains("cell")) {
      return;
    }

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    const placed = human.gameboard.placeShip(
      FLEET[shipIndex],
      [row, col],
      direction,
    );

    if (!placed) {
      winnerAnnouncement.textContent = "Ship can not be placed there!";
      return;
    }
    shipIndex++;

    renderBoard(humanBoard, human.gameboard, false);

    updateSetup();
  });

  humanBoard.addEventListener("mouseover", (event) => {
    if (phase !== "setup" || shipIndex === FLEET.length) {
      return;
    }
    const cell = event.target;

    if (!cell.classList.contains("cell")) {
      return;
    }

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    const cells = human.gameboard.getShipCells(
      FLEET[shipIndex],
      [row, col],
      direction,
    );
    const isValid = human.gameboard.canPlaceShip(
      FLEET[shipIndex],
      [row, col],
      direction,
    );
    showPreview(humanBoard, cells, isValid);
  });

  humanBoard.addEventListener("mouseleave", () => {
    clearPreview(humanBoard);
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
