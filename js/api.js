// Obtenemos los productos desde MockAPI
async function obtenerProductos() {
    try {
        const respuesta = await fetch(
            "https://6b0c7b194c1437f1e5157508.mockapi.io/productos"
        );

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los productos");
        }

        const productos = await respuesta.json();

        console.log("Productos de MoonVeil Market:", productos);

        return productos;

    } catch (error) {
        console.error("Error al cargar los productos:", error);
        return [];
    }
}
