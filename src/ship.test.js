import Ship from "./ship.js";

describe("Ship", () => {
  test("stores its length", () => {
    expect(new Ship(3).length).toBe(3);
  });
  test("is not sunk when created", () => {
    expect(new Ship(3).isSunk()).toBe(false);
  });
});
