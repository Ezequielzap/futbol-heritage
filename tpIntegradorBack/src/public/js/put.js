//variables locales
const contenedorProductos = document.getElementById("contenedor-productos"); //captura los elementos html, el contenedor donde se inyecta el producto
const getProductForm = document.getElementById("getProduct-form");
const contenedorForm = document.getElementById("contenedor-form");
const urlBase = "http://localhost:3000/api/products";

//solicitud para editar datos

// el mensaje de exito o error visualmente ,cada vez que algo falle limpia la pantalla
function mostrarMensaje(type, message) {
    contenedorProductos.innerHTML = `
        <p class="mensaje mensaje-${type}">${message}</p>
    `;
}

//recibimos el arreglo de errores recorremos cada uno acumulando etiquetas html y los estampamos
function mostrarListaErrores(array) {
    let htmlErrores = "";
    array.forEach(error => {
        htmlErrores+= `<p class="mensaje mensaje-error">${error}</p>`
    });
    contenedorForm.innerHTML = htmlErrores;
}

getProductForm.addEventListener("submit", async event => {
    event.preventDefault(); //Evitamos el envio por defecto HTML del formulario

    // Extraemos el id del producto,entrando al formulario y buscando el cuadro de texto
    const idProd = event.target.idProd.value.trim(); //extraemos el texto escrito en value y le quitamos espacios con trim

    // Tambien filtramos en el cliente en caso de que no haya un id valid
    if (!idProd) {
        mostrarMensaje("error", "Ingresá un ID valido");
        return;
    }
    
    try {
        // Hacemos el fetch a /api/products pasandole el valor del id
        const response = await fetch(`${urlBase}/${idProd}`);
        console.log(response);

        // Procesamos los datos que devuelve el servidor
        const datos = await response.json();

            // Evaluamos si el servidor no respondio un ok
            if (!response.ok) {
            mostrarMensaje("error", datos.message);
            return;
        }
        console.log(datos);

        

        const producto = datos.payload[0];  // Guardo el objeto en una variable 
      

        console.log(producto); 

        renderizarProducto(producto); //y se la paso a la funcion mostrarProducto para que muestre la url

    } catch (error) {
        console.error("error", "Error al obtener el producto");

        mostrarMensaje("error", "Error de conexion con el servidor");
    }
});

function renderizarProducto(producto) { //recibe el objeto producto de la peticion y lo dibujamos
    //dibujamos la tarjeta del producto encontrado y agregamos un boton especial llamado updateproduct
    let htmlProducto = `
    <ul>
        <li class="lista-producto">
            <img src="${producto.img}" alt="${producto.nombre}">
            <p>Id: ${producto.id} / Nombre: ${producto.nombre} / <strong>Precio: $${producto.precio}</strong></p>
            <input type="button" id="updateProduct-button" value="Actualizar Producto">
        </li>
    </ul>
    `;

    contenedorProductos.innerHTML = htmlProducto; //pisamos el contenido del viejo contenedor productos 

    const deleteProductButton = document.getElementById("updateProduct-button"); //como se creo el boton updateproduct arriba le colgamos un evento

    deleteProductButton.addEventListener("click", event => { //capturamos el submit del formulario para modificar producto
        event.stopPropagation(); // Evitamos el envio por defecto de los formularios html

        const confirmacion = confirm("Querés actualizar este producto?"); //ventana emergente si da aceptar es true si da cancelar es false
        console.log(confirmacion);

        if(!confirmacion) { //si la eliminacion se cancelo mostramos un alert
            alert("Eliminacion cancelada");
        } else {
            crearFormularioPut(event, producto); //si no llamamos a la funcion y lo borramos
        }
    });
}

// Funcion para realizar una operacion put/update
async function crearFormularioPut(event, producto) {

    event.stopPropagation();// Evitamos el envio por defecto de los formularios html
    console.table(producto);

    //creamos el formulario escondiendo el id
    let updateFormHTML = `
        <hr>
        <form id="updateProduct-form" class="form-alta">
            <input type="hidden" name="id" value="${producto.id}">

            <label for="nameProd">Nombre</label>
            <input type="text" name="name" id="nameProd" value="${producto.nombre}" required>

            <label for="imageProd">Imagen</label>
            <input type="text" name="image" id="imageProd" value="${producto.img}" required>

            <label for="categoryProd">Categoria</label>
            <select name="category" id="categoryProd" required>
                <option value="pelota" ${producto.categoria === 'pelota' ? 'selected' : ''}>pelota</option>
                <option value="botin" ${producto.categoria === 'botin' ? 'selected' : ''}>botin</option>
            </select>

            <label for="priceProd">Precio</label>
            <input type="number" name="price" id="priceProd" value="${producto.precio}" required>

            <label for="activeProd">Estado en Tienda</label>
            <select name="activo" id="activeProd">
                <option value="1" ${producto.activo == 1 ? 'selected' : ''}>Activo</option>
                <option value="0" ${producto.activo == 0 ? 'selected' : ''}>Inactivo</option>
            </select>
            
            <div>
                <input type="submit" value="Actualizar producto">
            </div>
        </form>
    `;

    contenedorForm.innerHTML = updateFormHTML;  //pisamos el contenido del viejo contenedor productos 

    const updateProductForm = document.getElementById("updateProduct-form"); //como creamos un nuevo boton arriba hay que colgarle un evento

    // Capturamos el evento de envio de nuestro nuevo formulario creado dinamicamente
    updateProductForm.addEventListener("submit", event => {
        actualizarProducto(event); // Hacemos la llamada para enviar estos datos
    });
}

// Enviaremos los datos del formulario al servidor
async function actualizarProducto(event) {
    event.preventDefault(); // Evitamos el envio por defecto del formulario

    // Recogemos los datos del formulario en un objeto FormData
    const formData = new FormData(event.target); 

    // Parseamos a un objeto JS literal
    const data = Object.fromEntries(formData.entries()); 

    // Optimizaciones de tipos de datos antes de enviar
    data.price = Number(data.price);
    data.activo = Number(data.activo); // Convertimos el "1" o "0" del select a número puro

    try { //enviamos la peticion utilizando put al verbo correcto de api rest 
        const response = await fetch("http://localhost:3000/api/products/",{
            method: "PUT",
            headers: {
                "Content-Type": "application/json" //lo enviaremos en json
            },
            body: JSON.stringify(data) // lo parseamos a json
        });

        console.log(response);

        const result = await response.json(); //esperamos y transformamos la respuesta del servidor
        console.log(result);

        // Si el backend rechaza los cambios por ejemplo, porque fallo el middleware de validación del backend, limpia el formulario, renderiza la lista de errores que vinieron del servidor y detiene el flujo
        if (!response.ok) {
            console.log(`Lista de errores: \n ${result.listaErrores ? result.listaErrores.length : 0}`);
            contenedorForm.innerHTML = "";
            if (result.listaErrores) {
                mostrarListaErrores(result.listaErrores);
            }
            mostrarMensaje("error", result.message);
            return;
        }

        // Si todo sale bien, limpiamos los formularios viejos y damos el mensaje de éxito
        getProductForm.reset(); // Limpia el buscador de ID
        contenedorForm.innerHTML = ""; //limpia el contenedor
        mostrarMensaje("exito", result.message);
        console.log(result.message);

    } catch (error) {
        console.error(error);
        mostrarMensaje("error", "Error de conexión al intentar actualizar");
    }
}