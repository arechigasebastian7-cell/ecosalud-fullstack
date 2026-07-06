const request = require("supertest");
const app = require("../src/server");

describe("Prueba automatizada 1: API básica", () => {
  test("GET /health debe responder estado OK", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.estado).toBe("OK");
  });

  test("GET /api/productos debe regresar una lista de productos", async () => {
    const response = await request(app).get("/api/productos");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
