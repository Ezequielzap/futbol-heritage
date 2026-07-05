/*========================
    Rutas vistas
========================*/

import { Router } from "express";
import { deleteView, getView, indexView, postView, putView } from "../controllers/view.controllers.js"; //traemos las funciones de controlador
import { requireLogin } from "../middlewares/middlewares.js"; //traemos require login de los middlewares
const router = Router(); //router examina el metodo http que llego y la ruta especifica evitando tener miles de rutas amontonadas en el archivo principa


//requireLogin es la funcion intermedia su unico trabajo es revisar si el usuario está logueado

router.get("/index", requireLogin, indexView); //quiere acceder al index por lo tanto primero debe loguearse,despues router lo delega a indexview

router.get("/consultar", requireLogin, getView); //quiere acceder al consultar por lo tanto primero debe loguearse,despues router lo delega a getview

router.get("/crear", requireLogin, postView); //quiere acceder al crear por lo tanto primero debe loguearse,despues router lo delega a postview

router.get("/modificar", requireLogin, putView); //quiere acceder al modificar por lo tanto primero debe loguearse,despues router lo delega a putview

router.get("/eliminar", requireLogin, deleteView)// quiere acceder a eliminar por lo tanto primero debe loguearse, ddespues router lo delega a deleteview

export default router;