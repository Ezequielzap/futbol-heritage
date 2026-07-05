//variables globales
const contenedorProductos = document.getElementById("contenedor-productos"); //mapea los elementos del html al js,el contenedor donde se inyectara el resultado
const getProductForm = document.getElementById("getProduct-form"); //el formulario de busqueda
const urlBase = "http://localhost:3000/api/products"; //url donde esta escuchando el servidor

//solicitud para eliminar datos

//  Mostramos el mensaje de exito o error visualmente
function mostrarMensaje(type, message) {
    contenedorProductos.innerHTML = ` 
        <p class="mensaje mensaje-${type}">${message}</p>
    `; //borra todo lo que hay en pantalla en el contenedor y dibuja un parrafo de texto
}

getProductForm.addEventListener("submit", async event => { //capturamos el momento en el que el usuario pincha en el boton
    event.preventDefault(); //Evitamos el envio por defecto HTML del formulario

    // Extraemos el id del producto,entrando al formulario y buscando el cuadro de texto
    const idProd = event.target.idProd.value.trim(); //extraemos el texto escrito en value y le quitamos espacios con trim

    // Tambien filtramos en el cliente en caso de que no haya un id valido
    if (!idProd) {
        mostrarError("Ingresá un ID valido");
        return;
    }
    
    try {
        // Vamos a hacer el fetch a una URL personalizada
        const response = await fetch(`${urlBase}/${idProd}`);
        console.log(response);

        // Procesamos los datos que devuelve el servidor y los convertimos en un objeto javascript 
        const datos = await response.json(); //guardamos en datos la respuesta que envio el controlador de node
        console.log(datos);

        //Evaluamos si el servidor no respondio un ok
        if (!response.ok) {
            mostrarMensaje("error", datos.message);
            return;
        }

        const producto = datos.payload[0]; // extraemos el objeto puro que llego,haciendo que no tenga corchetes sea simplemente texto limpio(devuelve un solo objeto en un array de objetos)


        console.log(producto);

        renderizarProducto(producto); // gracias a datos.payload ahora vamos a poder usar producto.id,producto.nombre,etc 

    } catch (error) {
        console.error("Error al obtener el producto");

        mostrarMensaje("error", "Error de conexion con el servidor");
    }
});

function renderizarProducto(producto) {

    //generamos un bloque de texto HTML , para que el usuario pueda verlo
    let htmlProducto = `
    <ul>
        <li class="lista-producto">
            <img src="${producto.img}" alt="${producto.nombre}">
            <p>Id: ${producto.id} / Nombre: ${producto.nombre} / <strong>Precio: $${producto.precio}</strong></p>
            <input type="button" id="deleteProduct-button" value="Eliminar Producto">
        </li>
    </ul>
    `;

    contenedorProductos.innerHTML = htmlProducto;

    const deleteProductButton = document.getElementById("deleteProduct-button"); //como se creo el boton deleteproduct arriba le colgamos un evento

    //escuchamos a la hora de tocar click en deleteproduct-button
    deleteProductButton.addEventListener("click", event => {
        event.stopPropagation();

        const confirmacion = confirm("Querés eliminar este producto?"); //ventana emergente si da aceptar es true si da cancelar es false

        // Evalua la respuesta si cancelo, manda un aviso informativo,Si confirmo invoca inmediatamente a la función asincrona encargada de destruirlo pasándole el id
        if(!confirmacion) {
            alert("Eliminacion cancelada");
        } else {
            eliminarProducto(producto.id);
        }
    });
}

// Funcion para realizar una operacion delete

//le disparamos a la url que queremos hacer una peticion delete,por lo tanto se encargara el archivo de rutas mediante router para guiarlo a su endpoint
async function eliminarProducto(id) {
    try {
        const response = await fetch(`${urlBase}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();//Espera y parsea la respuesta json que preparo el backend,donde venia el texto "producto con id X eliminado correctamente"

        if (!response.ok) { // si fallo mostramos el mensaje de error
            console.error(result.message); 
            mostrarMensaje("error", result.message);
            return; //detenemos la funcion 
        }

        mostrarMensaje("exito", result.message);// si devolvio un 200 y estampamos un mensaje de exito

    } catch (error) { //Red de contencion o por si el servidor colapsa o se cae internet en medio de la operación de borrado
        console.error("Error en la solicitud DELETE: ", error);
        alert("Ocurrio un error al eliminar un producto");
    }
}