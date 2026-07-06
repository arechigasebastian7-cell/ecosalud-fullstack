const fs = require("fs");
const path = require("path");

describe("Prueba automatizada 2: Front-end", () => {
  test("La página principal contiene título, formulario y tabla", () => {
    const html = fs.readFileSync(path.join(__dirname, "../public/index.html"), "utf8");

    expect(html).toContain("EcoSalud");
    expect(html).toContain("productoForm");
    expect(html).toContain("tablaProductos");
  });
});
