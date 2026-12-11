import Player from "./player.js";
import Gameboard from "./gameboard.js";

describe("Player", () => {
  test("has its own gameboard", () => {
    const player = new Player("human");

    expect(player.gameboard).toBeInstanceOf(Gameboard);
  });
  test("stores its type", () => {
    const player1 = new Player("human");
    const player2 = new Player("computer");

    expect(player1.type).toBe("human");
    expect(player2.type).toBe("computer");
  });
});
