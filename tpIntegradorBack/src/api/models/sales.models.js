/*================================
    Modelos de Ventas
*================================*/

import connection from "../database/db.js";


const InsertSale = (nombre_usuario, precioTotal) => { //Recibe el nombre_usuario y el precioTotal que el controlador extrajo del req.body
    const sql = `INSERT INTO sales (nombre_usuario, fecha, precio_total) VALUES (?, NOW(), ?)`; //insertamos los datos en la tabla sales y usamos now para mostrar el momento exacto
    return connection.query(sql, [nombre_usuario, precioTotal]); //Usa los signos de pregunta ? para el nombre y el precio total, pasandolos en el array final
}


//crear la product_venta
const InsertProductSale = (id_sale, id_product) => { 

    //Prepara un INSERT en la tabla intermedia o pivote llamada products_sale
    const sql = `
        INSERT INTO products_sale(id_sale, id_product) VALUES (?, ?)`;

    return connection.query(sql, [ //Reemplaza los ? con id_sale, id_product de forma totalmente segura contra Inyecciones SQL
        id_sale,
        id_product
    ]);

}

export default {
    InsertSale,
    InsertProductSale
}