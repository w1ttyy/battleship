import Gameboard from "./gameboard.js";

export default class Player {
  gameboard = new Gameboard();

  #attacks = new Set();

  constructor(type) {
    this.type = type;
  }

  getRandomMove() {
    let row = Math.floor(Math.random() * 10);
    let col = Math.floor(Math.random() * 10);

    let key = `${row}` + "," + `${col}`;

    while (this.#attacks.has(key)) {
      row = Math.floor(Math.random() * 10);
      col = Math.floor(Math.random() * 10);

      key = `${row},${col}`;
    }

    this.#attacks.add(key);

    return [row, col];
  }
}
