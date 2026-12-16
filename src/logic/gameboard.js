import Ship from "./ship.js";

export default class Gameboard {
  //10x10 gameboard array
  #board = [
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null, null, null],
  ];

  #ships = [];

  #missedAttacks = [];

  #attacks = new Set();

  receiveAttack([row, col]) {
    const key = `${row},${col}`;
    this.#attacks.add(key);
    const target = this.#board[row][col];

    if (target !== null) {
      target.hit();
      return "hit";
    } else {
      this.#missedAttacks.push([row, col]);
      return "miss";
    }
  }

  placeShip(length, [row, col], direction) {
    const cells = this.#getShipCells(length, [row, col], direction);

    const isOutOfBounds = cells.some(([r, c]) => r > 9 || c > 9);
    if (isOutOfBounds) {
      return false;
    }

    const isOverlapping = cells.some(([r, c]) => this.#board[r][c] !== null);
    if (isOverlapping) {
      return false;
    }

    const ship = new Ship(length);
    cells.forEach(([r, c]) => {
      this.#board[r][c] = ship;
    });
    this.#ships.push(ship);
    return true;
  }

  #getShipCells(length, [row, col], direction) {
    const cells = [];

    for (let i = 0; i < length; i++) {
      if (direction === "horizontal") {
        cells.push([row, col + i]);
      } else if (direction === "vertical") {
        cells.push([row + i, col]);
      }
    }

    return cells;
  }

  allShipsSunk() {
    return this.#ships.every((ship) => ship.isSunk());
  }

  getMissedAttacks() {
    return [...this.#missedAttacks];
  }

  getCellState([row, col]) {
    const key = `${row},${col}`;

    if (this.#attacks.has(key)) {
      if (this.#board[row][col] !== null) {
        return "hit";
      } else {
        return "miss";
      }
    } else if (this.#board[row][col] !== null) {
      return "ship";
    } else {
      return "empty";
    }
  }
}
