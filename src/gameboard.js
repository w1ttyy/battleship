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

  receiveAttack(coords) {
    const row = coords[0];
    const col = coords[1];

    const target = this.#board[row][col];

    if (target !== null) {
      target.hit();
      return "hit";
    } else {
      this.#missedAttacks.push([row, col]);
      return "miss";
    }
  }

  placeShip(length, coords, direction) {
    const row = coords[0];
    const col = coords[1];

    const ship = new Ship(length);

    for (let i = 0; i < length; i++) {
      if (direction === "horizontal") {
        this.#board[row][col + i] = ship;
      } else if (direction === "vertical") {
        this.#board[row + i][col] = ship;
      }
    }
    this.#ships.push(ship);
  }

  allShipsSunk() {
    return this.#ships.every((ship) => ship.isSunk());
  }

  getMissedAttacks() {
    return [...this.#missedAttacks];
  }

  getCellState([row, col]) {
    return "empty";
  }
}
