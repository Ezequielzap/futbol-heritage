/*========================
    Archivo de barril
========================*/
import productRoutes from "./product.routes.js";
import viewRoutes from "./view.routes.js";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import saleRoutes from "./sale.routes.js";

// Centraliza todas las rutas y las exporta con un nombre
// toda ruta hecha debe pasar primero por aqui para ser exportada

export {
    productRoutes,
    viewRoutes,
    authRoutes,
    userRoutes,
    saleRoutes
}