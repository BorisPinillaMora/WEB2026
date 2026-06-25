let productosGlobal = [];

fetch("data/productos.json")
    .then(response => response.json())
    .then(productos => {

        productosGlobal = productos;

        mostrarProductos(productos);

    });

function mostrarProductos(productos) {

    const contenedor =
        document.getElementById("contenedorProductos");

    productos.forEach(producto => {

        contenedor.innerHTML += `
        
        <div class="card">
    <img
        src="${producto.imagen}"
        alt="${producto.nombre}"
        class="producto-img"
    >

    <h3>${producto.nombre}</h3>

    <p>
        Categoría:
        ${producto.categoria}
    </p>

    <p>
        Precio:
        $${producto.precio}
    </p>

    <p>
        Stock:
        ${producto.stock}
    </p>

    <input
        type="number"
        min="0"
        max="${producto.stock}"
        value="0"
        id="cantidad-${producto.id}"
        onchange="calcularTotal()">

        </div>
        
        `;
    });
}

function calcularTotal() {

    let total = 0;
    let resumen = "";

    productosGlobal.forEach(producto => {

        let cantidad = Number(
            document.getElementById(
                `cantidad-${producto.id}`
            ).value
        );

        if (cantidad > 0) {

            let subtotal =
                cantidad * producto.precio;

            total += subtotal;

            resumen += `
${producto.nombre}
Cantidad: ${cantidad}
Subtotal: $${subtotal}

`;
        }
    });

    document.getElementById(
        "totalCompra"
    ).innerText =
        `Total: $${total}`;

    document.getElementById(
        "detalleCompra"
    ).value =
        resumen + `\nTOTAL: $${total}`;
}

document
.getElementById("formCompra")
.addEventListener("submit", function(e){

    let nombre =
        document.getElementById(
            "nombreCliente"
        ).value.trim();

    let correo =
        document.getElementById(
            "correoCliente"
        ).value.trim();

    let total = 0;

    productosGlobal.forEach(producto => {

        total += Number(
            document.getElementById(
                `cantidad-${producto.id}`
            ).value
        );
    });

    if(nombre === ""){

        alert("Ingrese nombre");
        e.preventDefault();
        return;
    }

    if(correo === ""){

        alert("Ingrese correo");
        e.preventDefault();
        return;
    }

    if(total === 0){

        alert(
            "Seleccione al menos un producto"
        );

        e.preventDefault();
    }

});