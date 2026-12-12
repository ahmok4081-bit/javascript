const { add } = require("./math");

test("adds two numbers", () => {
    expect(add(5, 3)).toBe(8);
});