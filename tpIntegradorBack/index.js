////////////////////
// Importaciones
import express from "express";
import environments from "./src/api/config/environments.js";
import cors from "cors";
import { loggerURL } from "./src/api/middlewares/middlewares.js";
import { authRoutes, productRoutes, viewRoutes, userRoutes,saleRoutes } from "./src/api/routes/index.js";
import { __dirname, join } from "./src/api/utils/index.js";
import session from "express-session";
const {port,session_key} = environments;


////////////////////
// Config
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


/*
Paso 1: Al hacer un login exitoso, creo una sesion

Paso 2: Con esta sesion creada redirijo a dashboard y ahi ya puedo navegar

Paso 3: Crearemos el middleware requireLogin para proteger las rutas y en cada llamada chequear si hay una sesion

Paso 4: Crear el boton para logout y redirigir a login
keep


npm i express-session


*/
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

//cualquier petición cuya URL comience con /api/products será derivada al archivo productRoutes, donde Express buscará la ruta específica (GET, POST, PUT, DELETE, y ejecutará el controlador correspondiente.
app.use("/api/products", productRoutes); 

// Gracias a las rutas evitamos escribir lo de abajo e invocar middlewares y controladores
// app.get("/api/products", getAllP...)
// app.get("/api/products/:id", validateId, getAllP...)
// app.post("/api/products", getAllP...)
// app.put("/api/products", getAllP...)
// app.put("/api/products/:id", validateId, getAllP...)

// Rutas de vistas
app.use("/dashboard", viewRoutes);

//Rutas de usuarios
app.use("/api/users", userRoutes);

//rutas de autenticacion
app.use("/login", authRoutes);

//Rutas de ventas
app.use("/api/sales", saleRoutes);



app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})