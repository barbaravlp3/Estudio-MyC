:::writing{variant="document" id="63821"}
# EstudioMYC

Sistema de gestión para un estudio jurídico. Permite administrar clientes, expedientes, juzgados y usuarios mediante una interfaz web con acceso según el rol.

## Tecnologías utilizadas

### Frontend
- React 19
- Vite
- JavaScript
- Axios
- CSS

### Backend
- PHP 8
- MySQL
- PDO
- Sesiones PHP
- Control de acceso por roles

## Funcionalidades

### Clientes
- Alta, consulta y modificación de clientes.
- Administración de personas físicas y jurídicas.
- Baja lógica de registros.

### Expedientes
- Alta, consulta, modificación y gestión de expedientes.
- Asociación con juzgados.
- Vinculación de clientes con expedientes.
- Identificación de la parte demandante.

### Juzgados
- Alta, consulta, modificación y baja de juzgados.

### Gestión de usuarios
- Registro e inicio de sesión.
- Administración de usuarios.
- Aprobación y rechazo de solicitudes de administradores.
- Baja y reactivación de cuentas.

## Roles y permisos

**ADMINISTRADOR**
- Acceso a Clientes.
- Acceso a Expedientes.
- Acceso a Juzgados.
- Acceso a Gestión de Usuarios.

**ABOGADO**
- Acceso a Expedientes.

Las solicitudes de registro con rol ADMINISTRADOR requieren aprobación de un administrador existente.

## Estructura del proyecto

```text
EstudioMYC/
├── backend-api/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── index.php
├── database/
│   └── MYC.sql
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   └── vistas/
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y ejecución

### Requisitos
- AMPPS o un entorno equivalente.
- Apache.
- PHP 8 o superior.
- MySQL.
- Node.js y npm.

### 1. Base de datos

1. Iniciar Apache y MySQL.
2. Abrir phpMyAdmin.
3. Importar el archivo `database/MYC.sql`.
4. Verificar que se haya creado la base de datos `MYC`.

### 2. Configuración del backend

Verificar los datos de conexión en:

`backend-api/config/db.php`

La configuración debe coincidir con las credenciales del servidor MySQL local.

### 3. Instalación del frontend

Desde la carpeta principal del proyecto, ejecutar:

```bash
npm install
```

### 4. Iniciar la aplicación

Ejecutar:

```bash
npm run dev
```

Abrir en el navegador la dirección local que informa Vite, habitualmente:

`http://localhost:5173`

El backend PHP se ejecuta mediante Apache dentro de AMPPS.

## Cuentas de prueba

| Rol | Correo electrónico | Contraseña |
|---|---|---|
| Administrador | admin.myc@gmail.com | 12345678 |
| Abogado | luis.abogado@gmail.com | 87654321 |

Estas credenciales son exclusivamente para pruebas y demostración local.

## Base de datos

El proyecto incluye el archivo SQL para crear la estructura de la base de datos y cargar los registros de usuarios de prueba.

---

**EstudioMYC — Sistema de gestión jurídica.**
:::s