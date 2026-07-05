/*================================
    Controladores de usuarios
*================================*/




import userModels from "../models/user.models.js"; //traemos el modelo para la comunicacion con la bd
import bcrypt from "bcrypt"; //traemos bcrypt ya que ya que no hay que guardar una contraseña en texto plano hay que encriptarla antes de guardar

////////////////////
// Create admin user
export const createAdminUser = async (req, res) => {
    try {
        console.log("--- DATOS RECIBIDOS EN EL REGISTRO ---");
        console.table(req.body); //imprimimos en una tabla los datos que viajan en el cuerpo de la peticion

        const { nombre, email, password } = req.body; //destructuring y extraemos los datos que el usuario escribio en el formulario de registro

        const saltRounds = 10; //Es el nivel de complejidad o "vueltas" que dará el algoritmo para encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, saltRounds); //Toma la contraseña en texto plano  y le añade caracteres aleatorios,usa await porque es un proceso matematico asincronico
        const [rows] = await userModels.insertAdminUser(nombre, email, hashedPassword);//llamamos la funcnion del modelo y le pasamos los nuevos datos 
    
        res.status(201).json({
            message: `Usuario creado con exito con id ${rows.insertId}`, //Envía un objeto de vuelta al frontend para avisar que todo salió perfecto. Ademas, viaja rows.insertId, que contiene el número de id autoincremental que la base de datos le asigno a este nuevo usuario
            productId: rows.insertId 
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error interno del servidor al crear usuarios"
        });
    }
}