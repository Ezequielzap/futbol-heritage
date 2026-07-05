/*================================
    Modelos de usuario
*================================*/

import connection from "../database/db.js"; //Importa el objeto connection (o el Pool de conexiones) que configuramos previamente en la carpeta database este objeto es el que tiene el "cable" tendido hacia la base de datos

// Nuevo modelo con bcrypt, solo necesitamos el mail
const selectAdminUsers = (email) => { //funcion que invoca el controlador de login,recibimos el email que escribieron en el frontend
        
    const sql = "SELECT * FROM users where email = ? "; //seleccionamos todos los ambios donde el email sea...

    return connection.query(sql, [email]); //Envia la consulta a la base de datos reemplazando de forma segura el ? con el valor real de la variable emai
}

////////////////////
// Crear usuarios admin
const insertAdminUser = (nombre, email, password) => { //datos que hicimos destructuring y vinieron en la req body que nos mando el controlador

    const sql = "INSERT into users (nombre, email, password) VALUES (?, ?, ?)"; //seleccionamos las coincidencias en los 3 apartados

    return connection.query(sql, [nombre, email, password]); //Envia la consulta a la base de datos reemplazando de forma segura el ? con el valor real de las variable 
}


export default {
    selectAdminUsers,
    insertAdminUser
}