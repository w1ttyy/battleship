import Ship from "./ship.js";

const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export const FLEET = [5, 4, 3, 3, 2];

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

  #isInBounds([r, c]) {
    return r >= 0 && r <= 9 && c >= 0 && c <= 9;
  }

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

  canPlaceShip(length, [row, col], direction) {
    const cells = this.#getShipCells(length, [row, col], direction);

    const isOutOfBounds = cells.some(([r, c]) => {
      return !this.#isInBounds([r, c]);
    });
    if (isOutOfBounds) {
      return false;
    }

    const isOverlapping = cells.some(([r, c]) => this.#board[r][c] !== null);
    if (isOverlapping) {
      return false;
    }

    const isTouching = cells.some(([r, c]) => {
      return DIRECTIONS.some(([dr, dc]) => {
        const [nr, nc] = [r + dr, c + dc];
        return this.#isInBounds([nr, nc]) && this.#board[nr][nc] !== null;
      });
    });
    if (isTouching) {
      return false;
    }

    return true;
  }

  placeShip(length, [row, col], direction) {
    const cells = this.#getShipCells(length, [row, col], direction);

    if (!this.canPlaceShip(length, [row, col], direction)) {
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

  placeShipsRandomly() {
    for (const length of FLEET) {
      let placed = false;
      while (!placed) {
        const row = Math.floor(Math.random() * 10);
        const col = Math.floor(Math.random() * 10);

        const directionNum = Math.random();
        const direction = directionNum < 0.5 ? "horizontal" : "vertical";
        placed = this.placeShip(length, [row, col], direction);
      }
    }
  }
}
