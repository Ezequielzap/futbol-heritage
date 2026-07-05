/*================================
    Controladores de Ventas
*================================*/

import salesModels from "../models/sales.models.js";


////////////////////
// post venta

export const createSale = async (req, res) => {

    try {
        const { nombre_usuario, precioTotal, productos } = req.body; //destructuring y extraccion de datos del cuerpo de la peticion

        const [rows] = await salesModels.InsertSale(nombre_usuario, precioTotal);  //se registra la venta general en la base de datos,generando una fila en la tabla de ventas

        const saleId = rows.insertId; //Guarda inmediatamente el numero de id autoincremental que la base de datos le asigno a esta venta especifica

        for (const producto of productos) { //Por cada tipo de producto empieza a recorrer la lista de productos que envio el frontend

            for (let i = 0; i < producto.cantidad; i++) { //Este bucle se repite tantas veces como indique la propiedad cantidad de ese producto en particular

                await salesModels.InsertProductSale( //se hace una inserccion a la tabla venta_products y le pasamos el saleid y productoid
                    saleId,
                    producto.id
                );

            }

        }
        res.status(201).json({ 
            message: `Venta creada con éxito con id ${rows.insertId}`,
            saleId: rows.insertId // Optimizacion 4: Devolvemos info util como el nuevo id creado
        });

    }
    catch (error) {
        console.log(error);

        // Optimizacion 2: Devolvemos errores 500
        res.status(500).json({
            message: "Error interno del servidor al crear la venta"
        })
    }

}