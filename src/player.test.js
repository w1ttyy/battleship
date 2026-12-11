import Player from "./player.js";
import Gameboard from "./gameboard.js";

describe("Player", () => {
  test("has its own gameboard", () => {
    const player = new Player("human");

    expect(player.gameboard).toBeInstanceOf(Gameboard);
  });
});
