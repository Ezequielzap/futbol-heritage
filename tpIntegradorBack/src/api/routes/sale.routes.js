import { Router } from "express";
import { createSale } from "../controllers/sales.controllers.js";

const router = Router(); //router examina el metodo http que llego y la ruta especifica evitando tener miles de rutas amontonadas en el archivo principa

router.post("/", createSale); //cuando llegue una peticion post , router lo delegara a createsale

export default router;