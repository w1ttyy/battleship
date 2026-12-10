import Ship from "./ship.js";

describe("Ship", () => {
  test("stores its length", () => {
    expect(new Ship(3).length).toBe(3);
  });
  test("is not sunk when created", () => {
    expect(new Ship(3).isSunk()).toBe(false);
  });
  test("is sunk after being hit once", () => {
    const ship = new Ship(1);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
  test("is not sunk when hits are fewer than its length", () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  });
  test("stays sunk when hit more times than its length", () => {
    const ship = new Ship(1);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});
