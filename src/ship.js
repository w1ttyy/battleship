export default class Ship {
  constructor(length) {
    this.length = length;
  }

  #hits = 0;

  isSunk() {
    return this.#hits >= this.length;
  }

  hit() {
    this.#hits += 1;
  }
}
