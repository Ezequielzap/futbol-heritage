//variables globales

const contenedorProductos = document.getElementById("contenedor-productos");//captura los elementos html, el contenedor donde se inyecta el producto
const getProductForm = document.getElementById("getProduct-form"); //formulario de busqueda
const urlBase = "http://localhost:3000/api/products";


//solicitud para traer datos

// cada vez que algo falle limpia la pantalla y clava el cartel html dinamico
function mostrarError(message) {
    contenedorProductos.innerHTML = `
        <p class="mensaje mensaje-error">${message}</p>
    `;
}


getProductForm.addEventListener("submit", async event => {
    event.preventDefault(); // Evitamos el envio por defecto de los formularios html

    console.log(event.target); // Apunto al elemento que activo el evento (hago referencia al propio formulario) <form id="getProduct-form">...</form>

    // Extraemos el id del producto,entrando al formulario y buscando el cuadro de texto
    const idProd = event.target.idProd.value.trim(); //extraemos el texto escrito en value y le quitamos espacios con trim


    // Tambien filtramos en el cliente en caso de que no haya un id valido
    if (!idProd) {
        mostrarError("Ingresá un ID valido");
        return;
    }


    try {
        // Hacemos el fetch a /api/products pasandole el valor del id
        //guardamos en una variable la response que nos da fecht
        //response = info del producto
        const response = await fetch(`${urlBase}/${idProd}`);

        // Transformamos la informacion JSON del producto en un objeto JS
        const data = await response.json();

        // Evaluamos si el servidor no respondio un ok
        if (!response.ok) {
            mostrarError(data.message);
            return;
        }

        console.log(data.payload[0]); // Aca extraigo directamente el objeto (devuelve un solo objeto en un array de objetos)


        // Guardo el objeto en una variable y se la paso a la funcion mostrarProducto para que muestre la url
        const producto = data.payload[0];
        console.log(producto); 
        
        mostrarProducto(producto); // gracias a datos.payload ahora vamos a poder usar producto.id,producto.nombre,etc 
        

    } catch (error) {
        console.error("Error al obtener el producto: ", error);
        
        mostrarError("error", "Error de conexion con el servidor");
    }
});

function mostrarProducto(producto) { //recibe el objeto producto de la peticion y lo dibujamos
    console.table(producto); // Recibimos correctamente el producto en esta funcion

    //generamos un bloque de etiquetas html
    let htmlProducto = `
        <ul>
            <li class="lista-producto">
                <img src="${producto.img}" alt="${producto.nombre}">
                <p>${producto.id} / Nombre:${producto.nombre}  / <strong>Precio: ${producto.precio}</strong></p>
            </li>
        </ul>
    `;

    contenedorProductos.innerHTML = htmlProducto; //pisamos el contenido del viejo contenedor productos 
}   