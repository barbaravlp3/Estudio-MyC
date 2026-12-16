
import conexion from '../config/db.js';

class Expediente {

    // Obtener todos los expedientes activos con información del juzgado
    async obtenerTodos() {
        const [filas] = await conexion.execute(
            `SELECT
                e.*,
                j.NombreJuzgado
             FROM Expedientes e
             LEFT JOIN Juzgado j
                ON e.Juzgado = j.NroJuzgado
             WHERE e.FechaBaja IS NULL
             ORDER BY e.Id DESC`
        );

        return filas;
    }

    // Obtener un expediente por ID con información del juzgado
    async obtenerPorId(id) {
        const [filas] = await conexion.execute(
            `SELECT
                e.*,
                j.NombreJuzgado
             FROM Expedientes e
             LEFT JOIN Juzgado j
                ON e.Juzgado = j.NroJuzgado
             WHERE e.Id = ?
             AND e.FechaBaja IS NULL`,
            [id]
        );

        return filas[0] || null;
    }

    // Registrar un expediente
    async crear(datos) {
        const {
            TipoExpediente,
            NroExpediente,
            Juzgado,
            Caratula,
            FechaInicio,
            TipoJuicio,
            Acargode,
            FechaFin,
            Estado
        } = datos;

        const [resultado] = await conexion.execute(
            `INSERT INTO Expedientes (
                TipoExpediente,
                NroExpediente,
                Juzgado,
                Caratula,
                FechaInicio,
                TipoJuicio,
                Acargode,
                FechaFin,
                Estado,
                FechaBaja
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
            [
                TipoExpediente,
                NroExpediente,
                Juzgado || null,
                Caratula,
                FechaInicio,
                TipoJuicio || null,
                Acargode || null,
                FechaFin || null,
                Estado
            ]
        );

        return resultado.insertId;
    }

    // Modificar un expediente activo
    async actualizar(id, datos) {
        const {
            TipoExpediente,
            NroExpediente,
            Juzgado,
            Caratula,
            FechaInicio,
            TipoJuicio,
            Acargode,
            FechaFin,
            Estado
        } = datos;

        const [resultado] = await conexion.execute(
            `UPDATE Expedientes SET
                TipoExpediente = ?,
                NroExpediente = ?,
                Juzgado = ?,
                Caratula = ?,
                FechaInicio = ?,
                TipoJuicio = ?,
                Acargode = ?,
                FechaFin = ?,
                Estado = ?
             WHERE Id = ?
             AND FechaBaja IS NULL`,
            [
                TipoExpediente,
                NroExpediente,
                Juzgado || null,
                Caratula,
                FechaInicio,
                TipoJuicio || null,
                Acargode || null,
                FechaFin || null,
                Estado,
                id
            ]
        );

        return resultado.affectedRows;
    }

    // Dar de baja un expediente (baja lógica)
    async darDeBaja(id) {
        const [resultado] = await conexion.execute(
            `UPDATE Expedientes
             SET FechaBaja = CURDATE()
             WHERE Id = ?
             AND FechaBaja IS NULL`,
            [id]
        );

        return resultado.affectedRows;
    }
}

export default new Expediente();
