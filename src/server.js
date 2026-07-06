require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "../public")));

// Si no existe DATABASE_URL, el proyecto usa memoria local para que funcione rápido.
let useDatabase = Boolean(process.env.DATABASE_URL);
let pool = null;

if (useDatabase) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL
  });
}

// Datos de respaldo para demostración y pruebas.
let productosMemoria = [
  { id: 1, nombre: "Botella reutilizable", categoria: "Sustentable", precio: 120, stock: 20 },
  { id: 2, nombre: "Bolsa ecológica", categoria: "Sustentable", precio: 45, stock: 50 },
  { id: 3, nombre: "Kit de reciclaje", categoria: "Hogar", precio: 250, stock: 10 }
];

function validarProducto(data) {
  const errores = [];

  if (!data.nombre || typeof data.nombre !== "string" || data.nombre.trim().length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
  }

  if (!data.categoria || typeof data.categoria !== "string" || data.categoria.trim().length < 3) {
    errores.push("La categoría debe tener al menos 3 caracteres.");
  }

  if (data.precio === undefined || Number(data.precio) < 0) {
    errores.push("El precio debe ser mayor o igual a 0.");
  }

  if (data.stock === undefined || Number(data.stock) < 0) {
    errores.push("El stock debe ser mayor o igual a 0.");
  }

  return errores;
}

app.get("/health", (req, res) => {
  res.json({
    estado: "OK",
    servicio: "EcoSalud API",
    baseDatos: useDatabase ? "PostgreSQL" : "Memoria local",
    fecha: new Date().toISOString()
  });
});

app.get("/api/productos", async (req, res) => {
  try {
    if (useDatabase) {
      const result = await pool.query("SELECT * FROM productos ORDER BY id ASC");
      return res.json(result.rows);
    }

    return res.json(productosMemoria);
  } catch (error) {
    return res.status(500).json({ error: "Error al consultar productos." });
  }
});

app.post("/api/productos", async (req, res) => {
  const errores = validarProducto(req.body);
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  const nuevoProducto = {
    nombre: req.body.nombre.trim(),
    categoria: req.body.categoria.trim(),
    precio: Number(req.body.precio),
    stock: Number(req.body.stock)
  };

  try {
    if (useDatabase) {
      const result = await pool.query(
        "INSERT INTO productos (nombre, categoria, precio, stock) VALUES ($1, $2, $3, $4) RETURNING *",
        [nuevoProducto.nombre, nuevoProducto.categoria, nuevoProducto.precio, nuevoProducto.stock]
      );

      return res.status(201).json(result.rows[0]);
    }

    const id = productosMemoria.length + 1;
    const productoGuardado = { id, ...nuevoProducto };
    productosMemoria.push(productoGuardado);

    return res.status(201).json(productoGuardado);
  } catch (error) {
    return res.status(500).json({ error: "Error al guardar producto." });
  }
});

app.delete("/api/productos/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID inválido." });
  }

  try {
    if (useDatabase) {
      const result = await pool.query("DELETE FROM productos WHERE id = $1 RETURNING *", [id]);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Producto no encontrado." });
      }

      return res.json({ mensaje: "Producto eliminado correctamente." });
    }

    const existe = productosMemoria.some((producto) => producto.id === id);
    if (!existe) {
      return res.status(404).json({ error: "Producto no encontrado." });
    }

    productosMemoria = productosMemoria.filter((producto) => producto.id !== id);
    return res.json({ mensaje: "Producto eliminado correctamente." });
  } catch (error) {
    return res.status(500).json({ error: "Error al eliminar producto." });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor disponible en http://localhost:${PORT}`);
  });
}

module.exports = app;
