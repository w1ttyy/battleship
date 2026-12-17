import Player from "./logic/player";
import { renderBoard } from "./dom";

export function startGame() {
  const humanBoard = document.querySelector("#player-board");
  const computerBoard = document.querySelector("#computer-board");
  const winnerAnnouncement = document.querySelector("#message");

  let gameOver = false;

  const human = new Player("human");
  const computer = new Player("computer");

  human.gameboard.placeShipsRandomly();
  computer.gameboard.placeShipsRandomly();

  renderBoard(humanBoard, human.gameboard, false);
  renderBoard(computerBoard, computer.gameboard, true);

  computerBoard.addEventListener("click", (event) => {
    if (gameOver) {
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
      gameOver = true;
      return;
    }

    human.gameboard.receiveAttack(computer.getRandomMove());
    renderBoard(humanBoard, human.gameboard, false);
    if (human.gameboard.allShipsSunk()) {
      winnerAnnouncement.textContent = "Computer wins the game!";
      gameOver = true;
      return;
    }
  });
}
