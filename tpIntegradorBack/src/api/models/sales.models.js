/*================================
    Modelos de Ventas
*================================*/

import connection from "../database/db.js";


const InsertSale = (nombre_usuario, precioTotal) => {
    const sql = `INSERT INTO sales (nombre_usuario, fecha, precio_total) VALUES (?, NOW(), ?)`;
    return connection.query(sql, [nombre_usuario, precioTotal]);
}


//crear la product_venta
const InsertProductSale = (id_sale, id_product) => {

    const sql = `
        INSERT INTO products_sale(id_sale, id_product) VALUES (?, ?)`;

    return connection.query(sql, [
        id_sale,
        id_product
    ]);

}

export default {
    InsertSale,
    InsertProductSale
}