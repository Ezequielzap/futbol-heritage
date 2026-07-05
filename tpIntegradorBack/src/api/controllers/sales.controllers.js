/*================================
    Controladores de Ventas
*================================*/

import salesModels from "../models/sales.models.js";


////////////////////
// post venta

export const createSale = async (req, res) => {

    try {
        const { nombre_usuario, precioTotal, productos } = req.body;

        const [rows] = await salesModels.InsertSale(nombre_usuario, precioTotal);

        const saleId = rows.insertId;

        for (const producto of productos) {

            for (let i = 0; i < producto.cantidad; i++) {

                await salesModels.InsertProductSale(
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