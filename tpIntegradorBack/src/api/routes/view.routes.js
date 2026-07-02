/*========================
    Rutas vistas
========================*/

import { Router } from "express";
import { deleteView, getView, indexView, postView, putView } from "../controllers/view.controllers.js";
import { requireLogin } from "../middlewares/middlewares.js";
const router = Router();


//requireLogin es la funcion intermedia su unico trabajo es revisar si el usuario está logueado
router.get("/index", requireLogin, indexView);

router.get("/consultar", requireLogin, getView);

router.get("/crear", requireLogin, postView);

router.get("/modificar", requireLogin, putView);

router.get("/eliminar", requireLogin, deleteView)

export default router;