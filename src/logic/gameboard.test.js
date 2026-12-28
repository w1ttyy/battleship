import Gameboard from "./gameboard.js";

describe("Gameboard", () => {
  test("reports a miss when attacking an empty cell", () => {
    const gameboard = new Gameboard();

    expect(gameboard.receiveAttack([1, 1])).toBe("miss");
  });
  test("reports a hit when attacking a ship", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [1, 1], "horizontal");

    expect(gameboard.receiveAttack([1, 1])).toBe("hit");
  });
  test("ship is placed horizontally", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(3, [0, 0], "horizontal");

    expect(gameboard.receiveAttack([0, 2])).toBe("hit");
    expect(gameboard.receiveAttack([2, 0])).toBe("miss");
  });
  test("ship is placed vertically", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(3, [0, 0], "vertical");

    expect(gameboard.receiveAttack([2, 0])).toBe("hit");
    expect(gameboard.receiveAttack([0, 2])).toBe("miss");
  });
  test("reports not all ships sunk when a ship is not hit", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [0, 0], "horizontal");

    expect(gameboard.allShipsSunk()).toBe(false);
  });
  test("reports all ships sunk when every ship is hit", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [0, 0], "horizontal");
    gameboard.receiveAttack([0, 0]);

    expect(gameboard.allShipsSunk()).toBe(true);
  });
  test("reports not all ships sunk when some ship is hit", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, [0, 0], "horizontal");
    gameboard.placeShip(1, [5, 5], "horizontal");
    gameboard.receiveAttack([0, 0]);

    expect(gameboard.allShipsSunk()).toBe(false);
  });
  test("has no missed attacks when created", () => {
    const gameboard = new Gameboard();

    expect(gameboard.getMissedAttacks()).toEqual([]);
  });
  test("records a missed attack when attacking an empty cell", () => {
    const gameboard = new Gameboard();

    gameboard.receiveAttack([0, 0]);
    expect(gameboard.getMissedAttacks()).toEqual([[0, 0]]);
  });
  test("does not allow missed attacks to be modified from outside", () => {
    const gameboard = new Gameboard();

    const missed = gameboard.getMissedAttacks();
    missed.push([9, 9]);

    expect(gameboard.getMissedAttacks()).toEqual([]);
  });
  test("cell is empty when gameboard is created", () => {
    const gameboard = new Gameboard();

    expect(gameboard.getCellState([0, 0])).toBe("empty");
  });
  test("cell contains ship when ship is placed", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(1, [0, 0], "horizontal");

    expect(gameboard.getCellState([0, 0])).toBe("ship");
  });
  test("cell contains miss when attacking empty cell", () => {
    const gameboard = new Gameboard();

    gameboard.receiveAttack([0, 0]);

    expect(gameboard.getCellState([0, 0])).toBe("miss");
  });
  test("cell contains hit when attacking placed ship", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(1, [0, 0], "horizontal");
    gameboard.receiveAttack([0, 0]);

    expect(gameboard.getCellState([0, 0])).toBe("hit");
  });
  test("returns true when ship is placed successfully", () => {
    const gameboard = new Gameboard();

    expect(gameboard.placeShip(1, [0, 0], "horizontal")).toBe(true);
  });
  test("returns false when horizontal ship is placed out of gameboard", () => {
    const gameboard = new Gameboard();

    expect(gameboard.placeShip(3, [0, 8], "horizontal")).toBe(false);
  });
  test("returns false when vertical ship is placed out of gameboard", () => {
    const gameboard = new Gameboard();

    expect(gameboard.placeShip(3, [8, 0], "vertical")).toBe(false);
  });
  test("returns false when ships overlap", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(3, [0, 2], "vertical");

    expect(gameboard.placeShip(3, [0, 0], "horizontal")).toBe(false);
    expect(gameboard.getCellState([0, 0])).toBe("empty");
  });
  test("returns false when ships touch end to end", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(3, [0, 0], "horizontal");

    expect(gameboard.placeShip(3, [0, 3], "horizontal")).toBe(false);
  });
  test("returns false when ships touch at corners", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(3, [0, 0], "horizontal");

    expect(gameboard.placeShip(3, [1, 3], "vertical")).toBe(false);
  });
  test("returns true when ships are separated by one cell", () => {
    const gameboard = new Gameboard();

    gameboard.placeShip(3, [0, 0], "horizontal");

    expect(gameboard.placeShip(3, [2, 0], "horizontal")).toBe(true);
  });
  test("places the full fleet randomly", () => {
    const gameboard = new Gameboard();
    gameboard.placeShipsRandomly();
    let shipCells = 0;
    for (let row = 0; row <= 9; row++) {
      for (let col = 0; col <= 9; col++) {
        if (gameboard.getCellState([row, col]) === "ship") {
          shipCells++;
        }
      }
    }
    expect(shipCells).toBe(17);
  });
  test("canPlaceShip returns true for valid  position without placing the ship", () => {
    const gameboard = new Gameboard();
    expect(gameboard.canPlaceShip(3, [0, 0], "horizontal")).toBe(true);
    expect(gameboard.getCellState([0, 0])).toBe("empty");
  });
  test("canPlaceShip returns false for an invalid postion", () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(3, [0, 0], "horizontal");
    expect(gameboard.canPlaceShip(3, [0, 8], "horizontal")).toBe(false);
    expect(gameboard.canPlaceShip(3, [0, 2], "horizontal")).toBe(false);
    expect(gameboard.canPlaceShip(3, [1, 3], "horizontal")).toBe(false);
  });
});
