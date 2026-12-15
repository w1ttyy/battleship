export function renderBoard(container) {
  container.textContent = "";

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const button = document.createElement("button");
      button.classList.add("cell");
      button.dataset.row = row;
      button.dataset.col = col;
      container.append(button);
    }
  }
}
