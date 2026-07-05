/*================================
    Controladores de autenticacion
*================================*/

// Importamos el modelo de usuarios para poder usar las consultas para el login
import UserModels from "../models/user.models.js"

import bcrypt from "bcrypt"; //importamos bycrypt para comparar de forma segura lo que escribe el usuario con lo que esta guardado


// Vista login
export const loginView = (req, res) => {
    res.render("login", { // Aca renderizamos la vista login.ejs pasandole las variables title y about
        title: "Login",
        about: "Introduzca sus credenciales"
    })
}



// Funcionalidad login
export const loginUser = async (req, res) => { //asincronica ya que conectarse a la bd y comparar toma tiempo y no queremos colgar el servidor

    try {

        // Obtenemos el email y el password del formulario y hacemos destructuring
        const { email, password } = req.body; // action="/login" method="POST"> con POST mandamos los datos en el cuerpo de la petcion HTTP

        // Evitamos consulta innecesaria
        if (!email || !password) {
            return res.render("login", {
                title: "Login",
                about: "Introduzca sus credenciales",
                error: "Todos los campos son obligatorios"
            })
        }

        // Bcrypt 1 -> Solo pedimos el email
        const [rows] = await UserModels.selectAdminUsers(email); //llamamos a la bd a ver si hay un user con el mismo email

        // En caso de que no existan los usuarios
        if (rows.length === 0) {
            return res.render("login", {
                title: "Login",
                about: "Introduzca sus credenciales",
                error: "Credenciales incorrectas"
            })
        }

        // Obtenemos el usuario,guardando su info en user 
        const user = rows[0];
        console.table(user);

        // Bcrypt 2 -> Ahora que tenemos el usuario guardado en user, comparamos los hasheos
        const match = await bcrypt.compare(password, user.password);
        console.log(match); // Si coinciden los datos, devuelve true

        // Si hubiera match, continuamos con el login
        if (match) { //esto esta en true siga a delante
            // Guardar la sesion
            req.session.user = {
                id: user.id,
                nombre: user.nombre,
                email: user.email
            }
    
            // Redirigir a dashboard
            res.redirect("/dashboard/index"); // En lugar de renderizar con res.render("") -> aca redirigimos a una URL

            
        } else {
            // En caso de que no coincidan los hashes
            return res.render("login", {
                title: "Login",
                about: "Introduzca sus credenciales",
                error: "Contraseña invalida"
            })

        }

    } catch (error) {
        console.log(error);
    }
}



//////////////////////
// Destruir la sesion
export const loginDestroy = (req, res) => {

    // Destruimos la sesion,le ordenamos al servidor borrar por completo la session actual de la memoria
    req.session.destroy((err) => {

        // En caso de error,recibe un callback si el servidor falla intentando borrar la session
        if (err) {
            console.log("Error al destruir la sesion: ", err);

            return res.status(500).json({
                message: "Error al destruir la sesion"
            })
        };

        // Destruida la sesion, redirigimos al login 
        res.redirect("/login");
    })
}