/*================================
    Modelos de productos 
*================================*/

//La carpeta models contiene las funciones encargadas de interactuar con la base de datos mediante consultas SQL. El controlador las utiliza para obtener, insertar, modificar o eliminar información

import connection from "../database/db.js";



// Seleccionar todos los productos (SOLO ACTIVOS)
const selectAllProducts = () => {
    const sql = "SELECT id, nombre, precio, img ,categoria FROM products WHERE activo = 1"; //guardamos en una variable de texto la consulta sql exacta que vamos a pedir
    return connection.query(sql); //devolvemos los arreglos con las filas de la tabla y metadatos
}



// Seleccionar producto por id
const selectProductById = (id) => {
    const sql = "SELECT id, nombre, precio, img FROM products WHERE id = ?"; //en vez de traer todos,traemos solo los que tengan ese id
    return connection.query(sql, [id]); //devolvemos los arreglos con las filas de la tabla y metadatos
}



// Crear nuevo producto
const insertProduct = (cleanName, image, category, price) => {
    const sql = "INSERT INTO products (nombre, img, categoria, precio) VALUES (?, ?, ?, ?)"; //nuevo producto por lo tanto debemos pasarle 4 tipos de datos
    //hacemos arrancar la comunicacion
    return connection.query(sql, [cleanName, image, category, price]); // devolvemos Una promesa que contiene un objeto de estadísticas de inserción
}



// Modificar producto
const updateProduct = (name, image, price, category, activo, id) => {
    let sql = `UPDATE products SET nombre = ?, img = ?, precio = ?, categoria = ?, activo = ? WHERE id = ?`; // modificamos el registro en la bd que tenga el id que solicitamos en especifico
    //hacemos arrancar la comunicacion
    return connection.query(sql, [name, image, price, category, activo, id]); // devolvemos Una promesa con un objeto de estadísticas de actualización.
}



// Eliminar producto
const deleteProduct = (id) => {
    const sql = "DELETE FROM products WHERE id = ?"; //borra el que coincida con el id que pusimos
    return connection.query(sql, [id]); // Una promesa con un objeto de estadísticas de borrado.
}


//exportamos estas funciones para poder usarlas en los controladores
export default {
    selectAllProducts,
    selectProductById,
    insertProduct,
    updateProduct,
    deleteProduct
}