import Player from "./player.js";
import Gameboard from "./gameboard.js";

describe("Player", () => {
  test("has its own gameboard", () => {
    const player = new Player("human");

    expect(player.gameboard).toBeInstanceOf(Gameboard);
  });
  test("stores its type", () => {
    const human = new Player("human");
    const computer = new Player("computer");

    expect(human.type).toBe("human");
    expect(computer.type).toBe("computer");
  });
  test("returns a move within the board", () => {
    const computer = new Player("computer");

    const [row, col] = computer.getRandomMove();

    expect(row).toBeGreaterThanOrEqual(0);
    expect(row).toBeLessThanOrEqual(9);
    expect(col).toBeGreaterThanOrEqual(0);
    expect(col).toBeLessThanOrEqual(9);
  });
  test("never returns the same move twice", () => {
    const computer = new Player("computer");

    const moves = new Set();
    for (let i = 0; i < 100; i++) {
      const [row, col] = computer.getRandomMove();
      const key = `${row},${col}`;

      moves.add(key);
    }

    expect(moves.size).toBe(100);
  });
});
