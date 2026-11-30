function mostrarProductos(productos) {

    const contenedor = document.querySelector("#contenedor-productos");

    // Limpiamos el contenedor antes de mostrar los productos
    contenedor.innerHTML = "";

    productos.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
                class="producto-imagen"
                loading="lazy"
            >

            <div class="producto-info">

                <span class="categoria-producto">
                    ${producto.categoria}
                </span>

                <h3>${producto.nombre}</h3>

                <p class="descripcion">
                    ${producto.descripcion}
                </p>

                <div class="producto-compra">

                    <span class="precio">
                        $${Number(producto.precio).toFixed(2)}
                    </span>

                    <button
                        class="boton-carrito"
                        type="button"
                        data-nombre="${producto.nombre}"
                    >
                        <i class="fas fa-cart-plus"></i>
                        Agregar
                    </button>

                </div>

            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}

// Configuramos los filtros de categorías
function configurarFiltros(productos) {

    const navegacion = document.querySelector(".categorias");

    navegacion.addEventListener("click", (event) => {

        const enlace = event.target.closest("[data-categoria]");

        if (!enlace) return;

        event.preventDefault();

        const categoria = enlace.dataset.categoria;

        let productosFiltrados;

        if (categoria === "destacados") {

            productosFiltrados = productos.filter(
                producto => producto.destacado
            );

        } else {

            productosFiltrados = productos.filter(
                producto => producto.categoria === categoria
            );
        }

        mostrarProductos(productosFiltrados);

        // Actualizamos la categoría seleccionada
        document.querySelectorAll(".categorias a").forEach(enlace => {
            enlace.classList.remove("activo");
        });

        enlace.classList.add("activo");
    });
}

