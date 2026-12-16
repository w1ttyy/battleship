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
    if (direction === "horizontal" && col + length - 1 > 9) {
      return false;
    } else if (direction === "vertical" && row + length - 1 > 9) {
      return false;
    }

    for (let i = 0; i < length; i++) {
      if (direction === "horizontal" && this.#board[row][col + i] !== null) {
        return false;
      } else if (
        direction === "vertical" &&
        this.#board[row + i][col] !== null
      ) {
        return false;
      }
    }

    const ship = new Ship(length);

    for (let i = 0; i < length; i++) {
      if (direction === "horizontal") {
        this.#board[row][col + i] = ship;
      } else if (direction === "vertical") {
        this.#board[row + i][col] = ship;
      }
    }
    this.#ships.push(ship);
    return true;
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
