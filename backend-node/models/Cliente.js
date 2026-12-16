
import conexion from '../config/db.js';

class Cliente {

    // Obtener todos los clientes activos
    async obtenerTodos() {
        const [filas] = await conexion.execute(
            `SELECT *
             FROM Clientes
             WHERE Fbaja IS NULL
             ORDER BY ApellidoRsocial ASC`
        );

        return filas;
    }

    // Obtener un cliente por su ID
    async obtenerPorId(id) {
        const [filas] = await conexion.execute(
            `SELECT *
             FROM Clientes
             WHERE Id = ? AND Fbaja IS NULL`,
            [id]
        );

        return filas[0] || null;
    }

    // Registrar un cliente
    async crear(datos) {
        const {
            TipoPersona,
            TipoDni,
            ApellidoRsocial,
            Nombres,
            Domicilio,
            Telefono,
            Email,
            Localidad,
            Cpostal,
            Fnacimiento
        } = datos;

        const [resultado] = await conexion.execute(
            `INSERT INTO Clientes (
                TipoPersona,
                TipoDni,
                ApellidoRsocial,
                Nombres,
                Domicilio,
                Telefono,
                Email,
                Localidad,
                Cpostal,
                Fnacimiento,
                Falta
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE())`,
            [
                TipoPersona,
                TipoDni,
                ApellidoRsocial,
                Nombres || null,
                Domicilio || null,
                Telefono || null,
                Email || null,
                Localidad || null,
                Cpostal || null,
                Fnacimiento || null
            ]
        );

        return resultado.insertId;
    }

    // Modificar un cliente
    async actualizar(id, datos) {
        const {
            TipoPersona,
            TipoDni,
            ApellidoRsocial,
            Nombres,
            Domicilio,
            Telefono,
            Email,
            Localidad,
            Cpostal,
            Fnacimiento
        } = datos;

        const [resultado] = await conexion.execute(
            `UPDATE Clientes SET
                TipoPersona = ?,
                TipoDni = ?,
                ApellidoRsocial = ?,
                Nombres = ?,
                Domicilio = ?,
                Telefono = ?,
                Email = ?,
                Localidad = ?,
                Cpostal = ?,
                Fnacimiento = ?
             WHERE Id = ? AND Fbaja IS NULL`,
            [
                TipoPersona,
                TipoDni,
                ApellidoRsocial,
                Nombres || null,
                Domicilio || null,
                Telefono || null,
                Email || null,
                Localidad || null,
                Cpostal || null,
                Fnacimiento || null,
                id
            ]
        );

        return resultado.affectedRows;
    }

    // Dar de baja a un cliente (baja lógica)
    async darDeBaja(id) {
        const [resultado] = await conexion.execute(
            `UPDATE Clientes
             SET Fbaja = CURDATE()
             WHERE Id = ? AND Fbaja IS NULL`,
            [id]
        );

        return resultado.affectedRows;
    }
}

export default new Cliente();
