
import conexion from '../config/db.js';

class Usuario {

    // Buscar un usuario por su email
    async obtenerPorEmail(email) {
        const [filas] = await conexion.execute(
            `SELECT IdUsuario, Nombre, Apellido, Email,
                    Contrasena, Rol, Estado
             FROM usuarios
             WHERE Email = ?
             LIMIT 1`,
            [email]
        );

        return filas[0] || null;
    }

    // Registrar un nuevo usuario
    async crear(datos) {
        const {
            Nombre,
            Apellido,
            Email,
            Contrasena,
            Rol,
            Estado
        } = datos;

        const [resultado] = await conexion.execute(
            `INSERT INTO usuarios
                (Nombre, Apellido, Email, Contrasena, Rol, Estado)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [Nombre, Apellido, Email, Contrasena, Rol, Estado]
        );

        return resultado.insertId;
    }

    // Obtener todos los usuarios para gestión administrativa
    async obtenerTodos() {
        const [filas] = await conexion.execute(
            `SELECT IdUsuario, Nombre, Apellido, Email,
                    Rol, Estado, FechaAlta
             FROM usuarios
             ORDER BY FechaAlta DESC`
        );

        return filas;
    }

    // Buscar un usuario por su identificador
    async obtenerPorId(id) {
        const [filas] = await conexion.execute(
            `SELECT IdUsuario, Nombre, Apellido, Email,
                    Rol, Estado, FechaAlta
             FROM usuarios
             WHERE IdUsuario = ?
             LIMIT 1`,
            [id]
        );

        return filas[0] || null;
    }

    // Actualizar el estado de una cuenta
    async actualizarEstado(id, estado) {
        const [resultado] = await conexion.execute(
            `UPDATE usuarios
             SET Estado = ?
             WHERE IdUsuario = ?`,
            [estado, id]
        );

        return resultado.affectedRows;
    }
}

export default new Usuario();
