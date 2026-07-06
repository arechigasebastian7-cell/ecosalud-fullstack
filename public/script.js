const tablaProductos = document.getElementById("tablaProductos");
const productoForm = document.getElementById("productoForm");
const mensaje = document.getElementById("mensaje");

async function cargarProductos() {
  const respuesta = await fetch("/api/productos");
  const productos = await respuesta.json();

  tablaProductos.innerHTML = "";

  productos.forEach((producto) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${producto.id}</td>
      <td>${producto.nombre}</td>
      <td>${producto.categoria}</td>
      <td>$${Number(producto.precio).toFixed(2)}</td>
      <td>${producto.stock}</td>
      <td><button onclick="eliminarProducto(${producto.id})">Eliminar</button></td>
    `;

    tablaProductos.appendChild(fila);
  });
}

productoForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const producto = {
    nombre: document.getElementById("nombre").value,
    categoria: document.getElementById("categoria").value,
    precio: document.getElementById("precio").value,
    stock: document.getElementById("stock").value
  };

  const respuesta = await fetch("/api/productos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(producto)
  });

  if (respuesta.ok) {
    mensaje.textContent = "Producto agregado correctamente.";
    productoForm.reset();
    cargarProductos();
  } else {
    mensaje.textContent = "No se pudo agregar el producto. Verifica los campos.";
  }
});

async function eliminarProducto(id) {
  const respuesta = await fetch(`/api/productos/${id}`, {
    method: "DELETE"
  });

  if (respuesta.ok) {
    mensaje.textContent = "Producto eliminado correctamente.";
    cargarProductos();
  } else {
    mensaje.textContent = "No se pudo eliminar el producto.";
  }
}

cargarProductos();
