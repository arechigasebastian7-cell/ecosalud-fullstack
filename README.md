# EcoSalud Full Stack - Actividad II

Proyecto base para Visual Studio Code. Incluye:

- Front-end en HTML, CSS y JavaScript.
- Back-end con Node.js + Express.
- Base de datos SQL propuesta: PostgreSQL.
- Seguridad básica con Helmet, CORS y validación de entradas.
- Tres pruebas automatizadas con Jest y Supertest.
- Archivo `database.sql` para crear la base de datos.
- Flujo sugerido de Git con ramas.

## Cómo correr el proyecto

1. Abre esta carpeta en Visual Studio Code.
2. Abre la terminal.
3. Ejecuta:

```bash
npm install
npm start
```

4. Abre en el navegador:

```text
http://localhost:3000
```

## Cómo correr pruebas automatizadas

```bash
npm test
```

También puedes correr cada bloque:

```bash
npm run test:api
npm run test:ui
npm run test:security
```

## Git sugerido

```bash
git init
git add .
git commit -m "Inicio del proyecto EcoSalud"

git checkout -b develop
git checkout -b feature/frontend-mejoras
git add .
git commit -m "Mejora del front-end"

git checkout develop
git merge feature/frontend-mejoras

git checkout -b feature/pruebas
git add .
git commit -m "Agrega pruebas automatizadas"

git checkout develop
git merge feature/pruebas

git checkout main
git merge develop
```

## Recuperar una versión anterior

```bash
git log --oneline
git checkout <ID_DEL_COMMIT>
```

Para volver a la versión actual:

```bash
git checkout main
```

## Subir a GitHub

```bash
git remote add origin https://github.com/TU-USUARIO/ecosalud-fullstack.git
git branch -M main
git push -u origin main
```
