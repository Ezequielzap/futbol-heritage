/*========================
    Rutas producto
========================*/

import { Router } from "express";
import { validateId, validateProduct } from "../middlewares/middlewares.js";
import { createProduct, getAllProducts, getProductById, modifyProduct, removeProduct } from "../controllers/product.controllers.js";
const router = Router(); //creando una instancia de esa mini-app exclusiva para los productos,pudiendo registrar rutas independientes

//que quiere hacer el cliente en esta url?

// GET all products , api rest implementtada en la ruta y ejecutada en controlador
router.get("/", getAllProducts); // router ve que url llega  y que maniobra quiere hacer


// GET product by id  //middleware     //callback de controlador
router.get("/:id", validateId, getProductById);


// POST product  //middleware     //callback de controlador
router.post("/", validateProduct, createProduct);


// PUT product  //middleware     //callback de controlador
router.put("/", validateProduct, modifyProduct);



// DELETE product    //middleware //callback de controlador
router.delete("/:id", validateId, removeProduct);

//router examina el metodo http que llego y la ruta especifica

// Exportamos el enrutador para que el index.js principal pueda usarlo
export default router;