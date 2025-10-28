const fnSoma = require("../javascript/soma");

test("Soma de 1 + 2 é igual a 3",() => {
    expect(fnSoma(1, 2)).toBe(3);
});