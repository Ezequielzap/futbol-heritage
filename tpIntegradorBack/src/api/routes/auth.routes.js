/*========================
    Rutas autenticacion
========================*/

import { Router } from "express"; //traemos la mina app de express 
import { loginDestroy ,loginUser, loginView } from "../controllers/auth.controllers.js"; //traemos las funciones del controlador
const router = Router(); //router examina el metodo http que llego y la ruta especifica evitando tener miles de rutas amontonadas en el archivo principa




// Vista login
router.get("/", loginView); //Registra una ruta con el metodo GET. Cuando un usuario navega a la URL raíz de este modulo


// Funcionalidad login
router.post("/", loginUser) //Registra una ruta con el método POST. Cuando un usuario escriba su email y contraseña en el formulario


// Funcionalidad logout
router.post("/destroy", loginDestroy); //Registra una ruta con el método POST. Cuando un usuario toca cerrar sesion 



export default router;