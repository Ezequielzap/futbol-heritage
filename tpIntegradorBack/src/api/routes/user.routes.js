/*========================
    Rutas de usuario
========================*/

import { Router } from "express";
import { createAdminUser } from "../controllers/user.controllers.js"; //traemos createadminuser del controlador
const router = Router(); //router examina el metodo http que llego y la ruta especifica evitando tener miles de rutas amontonadas en el archivo principa



// POST user
router.post("/", createAdminUser);//cuando llegue una peticion post , router lo delegara a createadminuser


export default router;