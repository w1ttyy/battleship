import Ship from "./ship.js";

describe("Ship", () => {
  test("stores its length", () => {
    expect(new Ship(3).length).toBe(3);
  });
});
