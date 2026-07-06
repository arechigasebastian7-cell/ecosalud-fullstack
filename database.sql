-- Base de datos SQL seleccionada: PostgreSQL
-- Ejecutar en pgAdmin o terminal psql.

CREATE DATABASE ecosalud;

-- Conectarse a la base:
-- \c ecosalud;

CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
    stock INTEGER NOT NULL CHECK (stock >= 0),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO productos (nombre, categoria, precio, stock) VALUES
('Botella reutilizable', 'Sustentable', 120.00, 20),
('Bolsa ecológica', 'Sustentable', 45.00, 50),
('Kit de reciclaje', 'Hogar', 250.00, 10);
