# EstudioMYC

Sistema web de gestión para un estudio jurídico. Permite administrar clientes, expedientes, juzgados y usuarios mediante una interfaz web con acceso según el rol.

## Tecnologías utilizadas

### Frontend
- React 19
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Node.js
- Express
- MySQL
- mysql2
- Autenticación mediante JWT
- Encriptación de contraseñas con bcryptjs
- Control de acceso según roles

## Funcionalidades

### Clientes
- Alta, consulta y modificación de clientes.
- Administración de personas físicas y jurídicas.
- Baja lógica de registros.

### Expedientes
- Alta, consulta y modificación de expedientes.
- Asociación con juzgados.
- Vinculación de clientes con expedientes.
- Identificación de la parte demandante.
- Registro de fechas de inicio y finalización.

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
- Acceso al módulo Expedientes.
- Gestión de expedientes y de sus vinculaciones con clientes y juzgados.

Las solicitudes de registro con rol ADMINISTRADOR requieren aprobación de un administrador existente.

## Estructura del proyecto

```text
EstudioMYC/
├── backend-node/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
├── database/
│   └── MYC.sql
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── contexto/
│   └── vistas/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Requisitos

- Node.js y npm.
- MySQL.
- Un navegador web.

## Instalación y ejecución

### 1. Base de datos

1. Iniciar el servidor MySQL.
2. Abrir phpMyAdmin o un cliente MySQL.
3. Importar `database/MYC.sql`.
4. Verificar que se haya creado la base de datos `MYC`.

### 2. Configuración del backend

Configurar las variables de conexión a MySQL en:

`backend-node/.env`

No publicar este archivo ni compartir sus credenciales.

### 3. Instalar dependencias

Desde la carpeta principal:

```bash
npm install
```

Desde `backend-node`:

```bash
npm install
```

### 4. Iniciar el backend

Desde la carpeta `backend-node`:

```bash
npm start
```

El servidor se ejecuta en:

`http://localhost:4801`

### 5. Iniciar el frontend

Desde la carpeta principal:

```bash
npm run dev
```

Abrir la dirección local informada por Vite, habitualmente:

`http://localhost:5173`

## Cuentas de prueba

| Rol | Correo electrónico | Contraseña |
|---|---|---|
| Administrador | admin.myc@gmail.com | 12345678 |
| Abogado | luis.abogado@gmail.com | 87654321 |

Estas credenciales son exclusivamente para pruebas y demostración local.

## Base de datos

El proyecto incluye `database/MYC.sql`, que contiene la estructura de las tablas y los registros de prueba necesarios para iniciar la aplicación.

---

**EstudioMYC — Sistema de gestión jurídica.**