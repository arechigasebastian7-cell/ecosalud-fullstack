const request = require("supertest");
const app = require("../src/server");

describe("Prueba automatizada 3: Seguridad y validación", () => {
  test("No debe aceptar productos incompletos", async () => {
    const response = await request(app)
      .post("/api/productos")
      .send({
        nombre: "X",
        categoria: "",
        precio: -10,
        stock: -1
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.errores.length).toBeGreaterThan(0);
  });

  test("Debe incluir encabezado de seguridad generado por Helmet", async () => {
    const response = await request(app).get("/health");

    expect(response.headers["x-content-type-options"]).toBe("nosniff");
  });
});
