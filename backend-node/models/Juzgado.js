
import conexion from '../config/db.js';

class Juzgado {

    // Obtener todos los juzgados
    async obtenerTodos() {
        const [filas] = await conexion.execute(
            `SELECT *
             FROM juzgado
             ORDER BY NroJuzgado ASC`
        );

        return filas;
    }

    // Obtener un juzgado por ID
    async obtenerPorId(id) {
        const [filas] = await conexion.execute(
            `SELECT *
             FROM juzgado
             WHERE Id = ?`,
            [id]
        );

        return filas[0] || null;
    }

    // Registrar un juzgado
    async crear(datos) {
        const {
            NroJuzgado,
            NombreJuzgado,
            Jueztram,
            Secretario,
            Telefono
        } = datos;

        const [resultado] = await conexion.execute(
            `INSERT INTO juzgado (
                NroJuzgado,
                NombreJuzgado,
                Jueztram,
                Secretario,
                Telefono
            ) VALUES (?, ?, ?, ?, ?)`,
            [
                NroJuzgado,
                NombreJuzgado,
                Jueztram || null,
                Secretario || null,
                Telefono || null
            ]
        );

        return resultado.insertId;
    }

    // Modificar un juzgado
    async actualizar(id, datos) {
        const {
            NroJuzgado,
            NombreJuzgado,
            Jueztram,
            Secretario,
            Telefono
        } = datos;

        const [resultado] = await conexion.execute(
            `UPDATE juzgado SET
                NroJuzgado = ?,
                NombreJuzgado = ?,
                Jueztram = ?,
                Secretario = ?,
                Telefono = ?
             WHERE Id = ?`,
            [
                NroJuzgado,
                NombreJuzgado,
                Jueztram || null,
                Secretario || null,
                Telefono || null,
                id
            ]
        );

        return resultado.affectedRows;
    }

    // Eliminar físicamente un juzgado
    async eliminar(id) {
        const [resultado] = await conexion.execute(
            `DELETE FROM juzgado
             WHERE Id = ?`,
            [id]
        );

        return resultado.affectedRows;
    }
}

export default new Juzgado();
