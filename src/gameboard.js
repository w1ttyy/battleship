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

  receiveAttack(coords) {
    const row = coords[0];
    const col = coords[1];

    if (this.#board[row][col] !== null) {
      return "hit";
    } else return "miss";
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
  }

  allShipsSunk() {
    return false;
  }
}
