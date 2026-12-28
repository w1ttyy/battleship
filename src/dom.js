const SHIP_STATES = ["ship", "hit"];

function getVisibleState(gameboard, row, col, hideShips) {
  if (row < 0 || row > 9 || col < 0 || col > 9) {
    return "empty";
  }

  const state = gameboard.getCellState([row, col]);

  if (hideShips && state === "ship") {
    return "empty";
  }
  return state;
}

function isShipPart(gameboard, row, col, hideShips) {
  const state = getVisibleState(gameboard, row, col, hideShips);
  return SHIP_STATES.includes(state);
}

function getShipShape(gameboard, row, col, hideShips) {
  const left = isShipPart(gameboard, row, col - 1, hideShips);
  const right = isShipPart(gameboard, row, col + 1, hideShips);
  const up = isShipPart(gameboard, row - 1, col, hideShips);
  const down = isShipPart(gameboard, row + 1, col, hideShips);

  if (left || right) {
    if (!left) return ["horizontal", "start"];
    if (!right) return ["horizontal", "end"];
    return ["horizontal", "middle"];
  }

  if (up || down) {
    if (!up) return ["vertical", "start"];
    if (!down) return ["vertical", "end"];
    return ["vertical", "middle"];
  }

  return ["single"];
}

export function renderBoard(container, gameboard, hideShips, lastShot = null) {
  container.textContent = "";

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const button = document.createElement("button");
      button.classList.add("cell");
      button.dataset.row = row;
      button.dataset.col = col;

      const state = getVisibleState(gameboard, row, col, hideShips);
      button.classList.add(state);

      if (SHIP_STATES.includes(state)) {
        button.classList.add(...getShipShape(gameboard, row, col, hideShips));
      }
      if (lastShot !== null && lastShot[0] === row && lastShot[1] === col) {
        button.classList.add("last-shot");
      }

      button.setAttribute(
        "aria-label",
        `Row ${row + 1}, column ${col + 1}: ${state}`,
      );
      container.append(button);
    }
  }
}

export function clearPreview(container) {
  const cells = container.querySelectorAll(".preview-valid, .preview-invalid");

  cells.forEach((cell) => {
    cell.classList.remove("preview-valid", "preview-invalid");
  });
}

export function showPreview(container, cells, isValid) {
  clearPreview(container);
  const className = isValid ? "preview-valid" : "preview-invalid";
  for (const [row, col] of cells) {
    const cell = container.querySelector(
      `[data-row="${row}"][data-col="${col}"]`,
    );
    if (cell !== null) {
      cell.classList.add(className);
    }
  }
}
