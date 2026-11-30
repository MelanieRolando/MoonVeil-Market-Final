document.addEventListener("DOMContentLoaded", async () => {

    const productos = await obtenerProductos();
    console.log("Identificadores recibidos:", productos.map(producto => ({
    nombre: producto.nombre,
    id: producto.id
})));
console.log("Primer producto completo:", productos[0]);
console.log("Campos disponibles:", Object.keys(productos[0]));

    console.log("Cantidad de productos:", productos.length);

    configurarFiltros(productos);
    configurarAgregarAlCarrito(productos);

    const productosDestacados = productos.filter(producto => producto.destacado);

    mostrarProductos(productosDestacados);

});
