import Gameboard from "./gameboard.js";

describe("Gameboard", () => {
  test("reports a miss when attacking an empty cell", () => {
    const gameboard = new Gameboard();

    expect(gameboard.recieiveAttack([1, 1])).toBe("miss");
  });
});
