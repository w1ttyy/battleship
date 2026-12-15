export default class Ship {
  #hits = 0;
  constructor(length) {
    this.length = length;
  }
  isSunk() {
    return this.#hits >= this.length;
  }

  hit() {
    this.#hits += 1;
  }
}
