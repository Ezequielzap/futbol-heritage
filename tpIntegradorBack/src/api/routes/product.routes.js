/*========================
    Rutas producto
========================*/

import { Router } from "express";
import { validateId, validateProduct } from "../middlewares/middlewares.js";
import { createProduct, getAllProducts, getProductById, modifyProduct, removeProduct } from "../controllers/product.controllers.js";
const router = Router();

// GET all products 
router.get("/", getAllProducts);


// GET product by id  //middleware     //callback de modelo
router.get("/:id", validateId, getProductById);


// POST product  //middleware     //callback de modelo
router.post("/", validateProduct, createProduct);


// PUT product  //middleware     //callback de modelo
router.put("/", validateProduct, modifyProduct);



// DELETE product    //middleware //callback de modelo
router.delete("/:id", validateId, removeProduct);


export default router;