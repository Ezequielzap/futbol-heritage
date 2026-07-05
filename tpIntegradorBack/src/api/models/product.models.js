/*================================
    Modelos de productos 
*================================*/

import connection from "../database/db.js";


////////////////////
// Seleccionar todos los productos (SOLO ACTIVOS)
const selectAllProducts = () => {
    // Filtrado para que en el frontend solo aparezcan los activos
    const sql = "SELECT id, nombre, precio, img ,categoria FROM products WHERE activo = 1";
    return connection.query(sql);
}

////////////////////
// Seleccionar producto por id
const selectProductById = (id) => {
    const sql = "SELECT id, nombre, precio, img FROM products WHERE id = ?";
    return connection.query(sql, [id]);
}

////////////////////
// Crear nuevo producto
const insertProduct = (cleanName, image, category, price) => {
    const sql = "INSERT INTO products (nombre, img, categoria, precio) VALUES (?, ?, ?, ?)";
    return connection.query(sql, [cleanName, image, category, price]);
}

////////////////////
// Modificar producto
const updateProduct = (name, image, price, category, activo, id) => {
    // Agregamos 'activo = ?' a la consulta SQL
    let sql = `UPDATE products SET nombre = ?, img = ?, precio = ?, categoria = ?, activo = ? WHERE id = ?`;
    return connection.query(sql, [name, image, price, category, activo, id]); 
}

////////////////////
// Eliminar producto
const deleteProduct = (id) => {
    const sql = "DELETE FROM products WHERE id = ?";
    return connection.query(sql, [id]);
}

export default {
    selectAllProducts,
    selectProductById,
    insertProduct,
    updateProduct,
    deleteProduct
}