////////////////////
// Importaciones
import express from "express"; // traemos express para crear el servidor
import environments from "./src/api/config/environments.js";
import cors from "cors";
import { loggerURL } from "./src/api/middlewares/middlewares.js";
import { authRoutes, productRoutes, viewRoutes, userRoutes,saleRoutes } from "./src/api/routes/index.js";
import { __dirname, join } from "./src/api/utils/index.js";
import session from "express-session";


//Archivo principal , funcion principal : levantar servidor , configurar herramientas y coordinar el trafico de datos
//mapa de rutas

////////////////////
// Config
const {port,session_key} = environments;
const app = express(); 
const PORT = port;
app.set("view engine", "ejs"); // Configuramos EJS como motor de plantillas
app.set("views", join(__dirname, "src/views"));


////////////////////
// Middlewares
// Los middlewares de aplicacion se ejecutan en TODAS las solicitudes
app.use(cors()); // Middleware CORS basico para permitir todas las solicitudes , sin este saltan las politicas de privacidad 

app.use(loggerURL); // Middleware logger para poder ver en consola toda la actividad de nuestro servidor

/* Middleware para parsear JSON en las solicitudes POST y PUT
Sin este middleware express no parsear la informacion en el request.body
Parsea peticiones con el Content-Type application/json, guardando la informacion en el req.body*/
app.use(express.json());

// Middleware para parsear info enviada con <forms>
app.use(express.urlencoded({ extended: true }));

// Middleware para servir archivos estaticos
app.use(express.static(join(__dirname, "src/public")));
// Gracias a esto, podremos acceder a un fichero CSS poniendo localhost:3000/css/styles.css



/////////////////////////
// Middleware de sesion
app.use(session({
    secret: session_key, // Firmamos las cookies para evitar manipulacion (protegemos la sesion con una contraseña)
    resave: false, // Evitamos guardar la sesion si no hubo cambios
    saveUninitialized: true // No guardamos sesiones vacias
}))




////////////////////
// Endpoints

// primer paso

// Si alguien pide algo relacionado a los productos, se lo deriva a productRoutes
app.use("/api/products", productRoutes); // cualquier peticion que se haga a esta ruta se le pasara a product routes donde express buscara q tipo de peticion es
                                         // // Redirige todo lo que vaya a /api/products hacia la API REST de productos

// Gracias a las rutas evitamos escribir lo de abajo e invocar middlewares y controladores

// Rutas de vistas
// Si entran a ver la página principal de la tienda, se los manda a viewRoutes
app.use("/dashboard", viewRoutes); // esto NO es una api,ya que es una ruta de vista

//Rutas de usuarios
// si interactuan con los usuarios va a userRoutes
app.use("/api/users", userRoutes); // la api de usuarios,datos puros

//rutas de autenticacion
//si quiere loguearse lo manda a authroutes
app.use("/login", authRoutes); // la api de login,datos puros 

//Rutas de ventas
// Si interactuan con las ventas va a saleroutes
app.use("/api/sales", saleRoutes); // la api de ventas,datos puros 


app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`) //encendemos el servidor en el puerto 3000,
                                                           //ahora el servidor se quedara escuchando cualquier interaccion del usuario con el front
})