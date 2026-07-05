//variables locales
const contenedorProductos = document.getElementById("contenedor-productos"); //captura los elementos html, el contenedor donde se inyecta el producto
const postProductForm = document.getElementById("postProduct-form"); // seleccion Formulario de productos
const postUserForm = document.getElementById("postUser-form"); // seleciona Formulario de usuarios admin
const urlBase = "http://localhost:3000/api";

//solicitud para crear datos

// Validacion previa de los datos en el cliente
function validarFormulario(data) {
    const errores = [];

    if (!data.name || data.name.trim().length < 2) { //verifica que el nombre no este vacio o si tiene menos de dos letras al quitarle los espacios con trim
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if (!data.price || isNaN(data.price) || Number(data.price) < 0) { //que realmente sea un numero y que no sea un valor negativo
        errores.push("El precio debe ser un numero mayor a 0");
    }

    if (!data.image) { //si no pusiste una imagen
        errores.push("Debe incluirse una imagen");
    }

    if (!data.category) { //si no seleccionaste una categoria
        errores.push("Debe seleccionar una categoria");
    }

    return errores;
}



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
    contenedorProductos.innerHTML = htmlErrores; //pisamos el viejo contenedor
}



// Enviamos al endpoint el nuevo usuario admin

postUserForm.addEventListener("submit", async event => {
    event.preventDefault(); // Evitamos el envio por defecto del formulario

    // Convertimos la data del form en un objeto nativo del DOM, FormData
    const formData = new FormData(event.target);

    // Convertimos el objeto FormData en un objeto literal JS para hacerle luego JSON.stringify() para enviarselo al servidor en el body de la peticion http
    const data = Object.fromEntries(formData.entries());
    console.table(data);
    
    try { //disparamos al cartero fetch hacia el endpoint de usuarios mediante post
        const response = await fetch(`${urlBase}/users`, {
            method: "POST", 
            headers: {
                "Content-Type": "application/json" //avisamos que se prepare para leer json
            },
            body: JSON.stringify(data)//transformamos el objeto js en una cadena json
        });
        
        console.log(response); // Response {type: 'cors', url: 'http://localhost:3000/api/products', redirected: false, status: 200, ok: true, …}

        // Aca transformare la respuesta JSON que devuelve el endpoint: message: "Producto creado con exito"
        const result = await response.json(); // Aca obtenemos la respuesta parseada que me devuelve el servidor osea el 2 

        if (!response.ok) { //si el backend rechazo la creacion 
            
            if (result.listaErrores) { //verifica si el backend le envio una propiedad llamada listaErrores
                mostrarListaErrores(result.listaErrores); //si existe usa la funcion para pintarlos y cortamos con return
                return;
            }

            mostrarMensaje("error", result.message); //si no mostramos un mensaje de error y cortamos con return
            return;
        }

        // En caso de exito, mostramos los siguientes mensajes
        mostrarMensaje("exito", result.message);
        console.log(result.message);

        

    } catch (error) {
        // El console.error es igual al console.log pero nos aparece en rojo en formato visual tipo error
        console.error("Error al enviar los datos ", error);
        mostrarMensaje("error", "Error al procesar la solicitud")
    }
})



// Gestionamos el envio de datos del formulario de producto
postProductForm.addEventListener("submit", async event => { //capturamos el submit del formulario para crear producto
    event.preventDefault(); // Evitamos el envio por defecto de los formularios html

    //agrupamos todos los campos completados dentro de la variable data
    const formData = new FormData(event.target);

    const data = Object.fromEntries(formData.entries());

    // parseamos price antes de enviarlo, porque FormData devuelve todo como strings
    data.price = Number(data.price);

    console.log(data);

    // Llamamos a la fnucion para validar los datos del formulario
    const errores = validarFormulario(data);

    // Si hay errores, mostramos mensaje de error y terminamos aca
    if (errores.length > 0) {
        console.log(errores);
        mostrarListaErrores(errores);
        return;
    }

    
    try { //si pasamos la validacion con cero errores, enviamos una peticion al endpoint api products,esperando la respuesta
        const response = await fetch(`${urlBase}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json" //los datos que estoy enviando son json asi que estate atento 
            },
            body: JSON.stringify(data) //convierto el obj js a json
        });
        
        console.log(response); // Response {type: 'cors', url: 'http://localhost:3000/api/products', redirected: false, status: 200, ok: true, …}

        // Aca transformare la respuesta JSON que devuelve el endpoint: message: "Producto creado con exito"
        const result = await response.json(); // Aca obtenemos la respuesta parseada que me devuelve el servidor

        // Manejamos respuestas no ok del servidor
        if (!response.ok) {
            
            if (result.listaErrores) { // si fallo mostramos el mensaje de error
                mostrarListaErrores(result.listaErrores);
                return; //detenemos todo
            }

            mostrarMensaje("error", result.message);
            return;
        }

        // En caso de exito, mostramos los siguientes mensajes
        mostrarMensaje("exito", result.message);
        console.log(result.message);

    } catch (error) {
        console.error("Error al enviar los datos ", error);
        mostrarMensaje("error", "Error al procesar la solicitud");
    }
});