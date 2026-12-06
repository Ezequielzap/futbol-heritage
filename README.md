# Futbol Heritage — Tienda Online Full-Stack

Aplicación web Full-Stack de e-commerce y gestión de inventario desarrollada con **Node.js**, **Express**, **MySQL** y **EJS**, acompañada de una tienda cliente en **HTML5, CSS3 y JavaScript Vanilla**. Implementa una arquitectura modular **MVC** con API REST, pool de conexiones relacionales, manejo de sesiones y panel administrativo renderizado en servidor.

<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black" alt="EJS" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white" alt="CSS3" />
</p>

---

## Funcionalidades Principales

### Tienda Cliente (`frontend/`)
- Catálogo interactivo de productos consumiendo la API REST del backend.
- Carrito de compras, cálculo de totales y registro de ventas contra MySQL.
- Pantalla de inicio de sesión para acceso al flujo de compra.

### Backend API REST y Panel Administrativo (`tpIntegradorBack/`)
- **Arquitectura MVC en Express 5:** Separación estricta de rutas (`routes`), controladores (`controllers`), modelos SQL (`models`) y middlewares personalizados (`loggerURL`).
- **Persistencia en MySQL con Connection Pool:** Uso de `mysql2/promise` con `createPool()` para reutilizar conexiones concurrentes y ejecutar consultas asíncronas seguras con `async/await`.
- **Seguridad y Sesiones:** Autenticación con contraseñas encriptadas mediante `bcrypt` y manejo de sesiones firmadas con `express-session`.
- **Dashboard SSR con EJS (`/dashboard`):** Panel administrativo con plantillas parciales reutilizables (`head`, `nav`, `footer`) para consultar, crear, editar y eliminar productos (`GET`, `POST`, `PUT`, `DELETE`).

---

## Estructura del Proyecto

```text
futbol-heritage/
├── frontend/                         # Tienda cliente (HTML5, CSS3 y JS Vanilla)
│   ├── assets/                       # Recursos gráficos y logotipo
│   ├── css/                          # Estilos de la tienda
│   ├── index.html                    # Vista principal de la tienda
│   └── index.js                      # Lógica cliente y consumo de API
└── tpIntegradorBack/                 # Servidor Node.js + Express + EJS + MySQL
    ├── index.js                      # Configuración del servidor, middlewares y rutas base
    ├── .env.example                  # Plantilla de variables de entorno
    └── src/
        ├── api/
        │   ├── config/               # Lectura centralizada de variables de entorno
        │   ├── controllers/          # auth, product, sales, user y view controllers
        │   ├── database/             # Pool de conexiones MySQL (mysql2/promise)
        │   ├── middlewares/          # Middlewares de logging y validación
        │   ├── models/               # Consultas SQL para productos, usuarios y ventas
        │   ├── routes/               # Enrutadores modulares REST y de vistas
        │   └── utils/                # Utilidades de rutas de archivos
        ├── public/                   # Scripts y estilos estáticos del dashboard
        └── views/                    # Vistas EJS (index, login, get, post, put, delete y partials)
```

---

## Rutas Principales

| Prefijo | Tipo | Descripción |
| :--- | :---: | :--- |
| `/api/products` | API REST | Consulta, alta, modificación y baja de productos |
| `/api/users` | API REST | Gestión y registro de usuarios |
| `/api/sales` | API REST | Registro y consulta de ventas realizadas |
| `/login` | Auth | Autenticación e inicio/cierre de sesión |
| `/dashboard` | Vistas EJS | Panel administrativo renderizado en servidor |

---

## Ejecución en Entorno Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/Ezequielzap/futbol-heritage.git
cd futbol-heritage
```

### 2. Configurar y levantar el Backend
```bash
cd tpIntegradorBack
npm install
```
Creá un archivo `.env` tomando como base `.env.example` con tus credenciales locales de MySQL y una `SESSION_KEY`:
```bash
cp .env.example .env
npm run dev
```
El servidor quedará escuchando en el puerto configurado (`http://localhost:3100` por defecto).

### 3. Abrir el Frontend
Abrí `frontend/index.html` mediante Live Server (o cualquier servidor estático local) para interactuar con la tienda conectada al backend.

---

## Autores

Proyecto desarrollado de forma colaborativa por **Hernán Ezequiel Zapata** ([@Ezequielzap](https://github.com/Ezequielzap)) junto a [@ianvillan11](https://github.com/ianvillan11).
