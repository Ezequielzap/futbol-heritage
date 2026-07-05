/*================================
    Controladores de productos
*================================*/

//Porque en el patrón MVC el controlador debe encargarse únicamente de la lógica de la petición y la respuesta. Toda la comunicación con la base de datos se centraliza en los modelos, logrando un código más organizado, reutilizable y fácil de mantener."

//gestionan peticiones y respuestas 

import ProductModels from "../models/product.models.js";


// Get all products , api rest implementtada en la ruta y ejecutada en controlador,cerebro de la api rest

export const getAllProducts = async (req, res) => { //funcion flecha que express necesita obligadatoriamente
    //manejamos los errores
    try {
        //usamos destructuring              //consulta
        const [rows, fields] = await ProductModels.selectAllProducts(); // aca espera la respuesta que le dara la base de datos mediante await en selectallproducts, va a buscar los productos

        // promesa fullfilled pero no hay productos
        if (rows.length === 0) {
            return res.status(404).json({
               message: "No se encontraron productos" 
            });
        }

        // la request fue exitosa!
        res.status(200).json({
            payload: rows,
            total: rows.length // Metadata util para el front
        });

    } catch (error) { //promesa rejected
        console.log(error); // La consola del servidor nos mostrara cual fue el error cuando nos comunicamos con la BBDD

        // Devolvemos errores 500
        res.status(500).json({
            message: "Error interno del servidor al obtener productos"
        })
    }
}



// Get product by id

export const getProductById = async (req, res) => {

    //manejo de errores con try catch
    try {

        // Gracias al middleware validateId ya valido este dato y lo recibo en req.id
        // const id = req.params.id; -> este id se encuentra dentro de req.id
        
        const [rows] = await ProductModels.selectProductById(req.id); //guardamos en rows lo que nos mande la base de datos en un id especifico

        // Optimizacion 4: Devolvemos error 404 si no hay productos con ese id
        if (rows.length === 0) {
            return res.status(404).json({
                message: `No se encontraron productos con id ${req.id} `
            });
        }
    
        res.status(200).json({
            payload: rows
        })

    } catch (error) {
        console.log(error);

        // Optimizacion 2: Devolvemos errores 500
        res.status(500).json({
            message: "Error interno del servidor al obtener productos"
        })
    }
}



// Create product

export const createProduct = async (req, res) => {

    // manejo de errores con try catch por q la peticion puede fallar
    try {
        // Gracias al middleware router.use(express.json()) -> Recibimos un objeto JS ya parseado
    
        // Extraemos los valores que vienen en el CUERPO (body) de la peticion http (HTTP Request)

        //inspeccion de datos
        console.log(req.body);    
        console.table(req.body);

        const { name, image, category, price } = req.body; //destructuring nos arramos hacer uno para cada uno

        // Sanitizamos los strings antes de insertarlos, para normalizar los datos , o sea borramos los espacios vacios
        const cleanName = name.trim();


        const [rows] = await ProductModels.insertProduct(cleanName, image, category, price); //le pasamos los datosque extraimos del formulario para sean creados
    
        // 201 Created con exito
        res.status(201).json({
            message: `Producto creado con exito con id ${rows.insertId}`, //inster id = numero de id que se le asigno al nuevo registro
            productId: rows.insertId // devolvemos info util como el nuevo id creado osea solo dira 2, se vera en result
        });

    } catch (error) {
        console.log(error);

        // Optimizacion 2: Devolvemos errores 500
        res.status(500).json({
            message: "Error interno del servidor al crear productos"
        })
    }
}





// Modify product

export const modifyProduct = async (req, res) => {
    // manejo de errores con try catch por q la peticion puede fallar
    try {
        // destructuring,extraemos el cuerpo de la peticion de los datos del formulario y los guardamos en variables
        const { id, name, image, price, category, activo } = req.body;

        // guardamos en result los datos destructuring.  el activo,Se lo pasamos al modelo convirtiéndolo a Número (0 o 1)
        const [result] = await ProductModels.updateProduct(name, image, price, category, Number(activo), id);

        // Si affectedRows es 0 , significa que el id no existia en la base de datos
        if (result.changedRows === 0) {
            return res.status(404).json({
                message: `No se actualizo el producto`
            })
        }
        
        // Si todo salio bien, respondemos con 200 ok y un json de exito
        return res.status(200).json({
            message: "Producto actualizado correctamente"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error interno del servidor al modificar el producto"
        });
    }
}





// Remove product
export const removeProduct = async (req, res) => {
    
    // manejo de errores con try catch por q la peticion puede fallar
    try {

        // El middleware ya valida y anexa el id en req.id

        // no usamos rows por una razon muy simpl no hay filas que recibir
        
        await ProductModels.deleteProduct(req.id); // esperamos la respuesta que nos dara la bd , le pasamos el id especifico
        
        res.status(200).json({
            message: `Producto con id ${req.id} eliminado correctamente`
        });
        
    } catch (error) {
        console.log(error);
        // Devolvemos errores 500
        res.status(500).json({
            message: "Error interno del servidor al eliminar productos"
        })
    }
}