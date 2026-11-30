 // Recuperamos el carrito guardado en LocalStorage
let carrito = JSON.parse(localStorage.getItem("moonveil-carrito")) || [];

// Elementos del carrito
const panelCarrito = document.querySelector("#carrito-panel");
const overlayCarrito = document.querySelector("#carrito-overlay");
const botonAbrirCarrito = document.querySelector("#abrir-carrito");
const botonCerrarCarrito = document.querySelector("#cerrar-carrito");

// Abrir el carrito
function abrirCarrito() {
    panelCarrito.classList.add("activo");
    overlayCarrito.classList.add("activo");
}

// Cerrar el carrito
function cerrarCarrito() {
    panelCarrito.classList.remove("activo");
    overlayCarrito.classList.remove("activo");
}

// Eventos para abrir y cerrar
botonAbrirCarrito.addEventListener("click", abrirCarrito);
botonCerrarCarrito.addEventListener("click", cerrarCarrito);
overlayCarrito.addEventListener("click", cerrarCarrito);

// Agregar productos al carrito
function configurarAgregarAlCarrito(productos) {

    const contenedor = document.querySelector("#contenedor-productos");

    contenedor.addEventListener("click", (event) => {

        const boton = event.target.closest(".boton-carrito");

        if (!boton) return;

        const nombre = boton.dataset.nombre;

        const productoSeleccionado = productos.find(
            producto => producto.nombre === nombre
        );

        if (!productoSeleccionado) return;

        const productoEnCarrito = carrito.find(
            producto => producto.nombre === nombre
        );

        if (productoEnCarrito) {
            productoEnCarrito.cantidad++;
        } else {
            carrito.push({
                ...productoSeleccionado,
                cantidad: 1
            });
        }

        // Guardamos el carrito y actualizamos su contenido
        guardarCarrito();
        actualizarContadorCarrito();
        mostrarCarrito();
        calcularTotal();
        mostrarNotificacion(nombre);
    });
}

// Guardar el carrito en LocalStorage
function guardarCarrito() {
    localStorage.setItem("moonveil-carrito", JSON.stringify(carrito));
}

// Mostrar una notificación al agregar un producto
function mostrarNotificacion(nombreProducto) {

    const notificacion = document.querySelector("#notificacion-toast");

    notificacion.textContent = `${nombreProducto} agregado al carrito ♡`;
    notificacion.classList.add("activa");

    setTimeout(() => {
        notificacion.classList.remove("activa");
    }, 2500);
}

// Actualizar el contador del carrito
function actualizarContadorCarrito() {

    const contador = document.querySelector("#contador-carrito");

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    contador.textContent = cantidadTotal;
}

// Calcular el total de la compra
function calcularTotal() {

    const total = carrito.reduce(
        (acumulado, producto) => {
            return acumulado + Number(producto.precio) * producto.cantidad;
        },
        0
    );

    const elementoTotal = document.querySelector("#carrito-total");

    elementoTotal.textContent = `$${total.toFixed(2)}`;
}

// Simular la finalización de la compra
function finalizarCompra() {

    if (carrito.length === 0) {
        alert("Tu carrito está vacío ♡");
        return;
    }

    const confirmar = confirm(
        `¿Deseás confirmar tu compra por $${carrito.reduce(
            (total, producto) => total + Number(producto.precio) * producto.cantidad,
            0
        ).toFixed(2)}?`
    );

    if (!confirmar) return;

    alert("¡Gracias por tu compra! Esperamos verte pronto ♡");

    carrito = [];

    guardarCarrito();
    actualizarContadorCarrito();
    mostrarCarrito();
    calcularTotal();

    cerrarCarrito();
}

// Evento para finalizar la compra
document.querySelector("#finalizar-compra").addEventListener("click", finalizarCompra);

// Mostrar los productos dentro del carrito
function mostrarCarrito() {

    const contenedor = document.querySelector("#carrito-productos");

    contenedor.innerHTML = "";

    // Comprobar si el carrito está vacío
    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío ♡</p>";
        return;
    }

    // Recorrer los productos del carrito
    carrito.forEach(producto => {

        const item = document.createElement("div");
        item.classList.add("carrito-item");

        item.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="carrito-item-info">
                <h3>${producto.nombre}</h3>
                <p>$${Number(producto.precio).toFixed(2)}</p>

                <div class="carrito-cantidad">
                    <button type="button" class="disminuir-cantidad" data-nombre="${producto.nombre}" aria-label="Disminuir cantidad">−</button>

                    <span>${producto.cantidad}</span>

                    <button type="button" class="aumentar-cantidad" data-nombre="${producto.nombre}" aria-label="Aumentar cantidad">+</button>
                </div>

                <button type="button" class="eliminar-producto" data-nombre="${producto.nombre}">
                    Eliminar
                </button>
            </div>
        `;

        contenedor.appendChild(item);
    });
}

// Modificar cantidades y eliminar productos
document.querySelector("#carrito-productos").addEventListener("click", (event) => {

    const botonAumentar = event.target.closest(".aumentar-cantidad");
    const botonDisminuir = event.target.closest(".disminuir-cantidad");
    const botonEliminar = event.target.closest(".eliminar-producto");

    if (botonAumentar) {
        const nombre = botonAumentar.dataset.nombre;
        const producto = carrito.find(item => item.nombre === nombre);

        if (producto) {
            producto.cantidad++;
        }
    }

    if (botonDisminuir) {
        const nombre = botonDisminuir.dataset.nombre;
        const producto = carrito.find(item => item.nombre === nombre);

        if (producto) {
            producto.cantidad--;

            if (producto.cantidad <= 0) {
                carrito = carrito.filter(item => item.nombre !== nombre);
            }
        }
    }

    if (botonEliminar) {
        const nombre = botonEliminar.dataset.nombre;
        carrito = carrito.filter(item => item.nombre !== nombre);
    }

    // Guardamos y actualizamos los cambios
    if (botonAumentar || botonDisminuir || botonEliminar) {
        guardarCarrito();
        actualizarContadorCarrito();
        mostrarCarrito();
        calcularTotal();
    }
});

// Inicializar el carrito al cargar la página
actualizarContadorCarrito();
mostrarCarrito();
calcularTotal();

