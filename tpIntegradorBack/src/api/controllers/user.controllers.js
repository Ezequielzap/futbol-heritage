/*================================
    Controladores de usuarios
*================================*/


//gestionan peticiones y respuestas 

import userModels from "../models/user.models.js";
import bcrypt from "bcrypt";

////////////////////
// Create admin user
export const createAdminUser = async (req, res) => {
    try {
        console.log("--- DATOS RECIBIDOS EN EL REGISTRO ---");
        console.table(req.body); 

        const { nombre, email, password } = req.body;

        const saltRounds = 10; 
        const hashedPassword = await bcrypt.hash(password, saltRounds); 
        const [rows] = await userModels.insertAdminUser(nombre, email, hashedPassword);
    
        res.status(201).json({
            message: `Usuario creado con exito con id ${rows.insertId}`,
            productId: rows.insertId 
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error interno del servidor al crear usuarios"
        });
    }
}