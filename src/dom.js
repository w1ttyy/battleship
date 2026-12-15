export function renderBoard(container, gameboard, hideShips) {
  container.textContent = "";

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const button = document.createElement("button");
      button.classList.add("cell");
      button.dataset.row = row;
      button.dataset.col = col;

      let cellState = gameboard.getCellState([row, col]);

      if (hideShips === true && cellState === "ship") {
        cellState = "empty";
      }
      button.classList.add(cellState);

      container.append(button);
    }
  }
}
