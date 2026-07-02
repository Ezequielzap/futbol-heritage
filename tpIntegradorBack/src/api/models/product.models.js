/*================================
    Modelos de productos 
*================================*/

import connection from "../database/db.js";

////////////////////
// Seleccionar todos los productos
const selectAllProducts = () => {
    // Usamos: id, nombre, precio, img
    const sql = "SELECT id, nombre, precio, img FROM products";
    return connection.query(sql);
}


////////////////////
// Seleccionar producto por id
const selectProductById = (id) => {
    // Usamos: id, nombre, precio, img
    const sql = "SELECT id, nombre, precio, img FROM products WHERE id = ?";
    
    return connection.query(sql, [id]);
}


////////////////////
// Crear nuevo producto
const insertProduct = (cleanName, image, category, price) => {
    // Cambiado 'category' de SQL a 'categoria' (como está en tu phpMyAdmin)
    const sql = "INSERT INTO products (nombre, img, categoria, precio) VALUES (?, ?, ?, ?)";

    return connection.query(sql, [cleanName, image, category, price]);
}


////////////////////
// Modificar producto
const updateProduct = (name, image, price, category, id) => {
    
    let sql = `UPDATE products SET nombre = ?, img = ?, precio = ?, categoria = ? WHERE id = ?`;
    
    return connection.query(sql, [name, image, price, category, id]); 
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