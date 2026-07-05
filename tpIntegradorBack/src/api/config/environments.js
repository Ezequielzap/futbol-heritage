//configuracion centralizada de las variables de entorno,cumple la funcion de ser un intermediario para tapar los archivos del .env

// Importamos el modulo dotenv para leer y exportar las variables de .env
import dotenv from "dotenv";

// Leemos las variables de entorno del archivo .env
dotenv.config(); // el valor de estas variables ya es accesible desde process.env.NOMBRE_VARIABLE

// Exporta estos valores como objetos, pero de forma anonima,para que el resto de la aplicacion lo use de forma segura
export default {
    port: process.env.PORT || 3100, //respaldo,si llamo a process.env.PORT y la variable no existiera la app se romperia directamente
    session_key: process.env.SESSION_KEY,
    database: {
        host: process.env.DB_HOST,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    }
}