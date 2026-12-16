
import conexion from '../config/db.js';

class ClienteExpediente {

    // Obtener los clientes relacionados con un expediente
    async obtenerPorExpediente(idExpediente) {
        const [filas] = await conexion.execute(
            `SELECT
                c.Id,
                c.TipoPersona,
                c.TipoDni,
                c.ApellidoRsocial,
                c.Nombres,
                c.Domicilio,
                c.Telefono,
                c.Email,
                ce.Demandante
             FROM Cliente_Expediente ce
             INNER JOIN Clientes c
                ON ce.idCliente = c.Id
             WHERE ce.idExpediente = ?
             ORDER BY c.ApellidoRsocial ASC`,
            [idExpediente]
        );

        return filas;
    }

    // Guardar las relaciones de clientes con un expediente
    async guardarRelaciones(idExpediente, clientes) {
        const conexionTransaccion = await conexion.getConnection();

        try {
            await conexionTransaccion.beginTransaction();

            // Eliminar las relaciones anteriores
            await conexionTransaccion.execute(
                `DELETE FROM Cliente_Expediente
                 WHERE idExpediente = ?`,
                [idExpediente]
            );

            // Insertar las nuevas relaciones
            for (const cliente of clientes) {
                await conexionTransaccion.execute(
                    `INSERT INTO Cliente_Expediente (
                        idCliente,
                        idExpediente,
                        Demandante
                    ) VALUES (?, ?, ?)`,
                    [
                        cliente.idCliente,
                        idExpediente,
                        cliente.Demandante
                    ]
                );
            }

            await conexionTransaccion.commit();

            return true;

        } catch (error) {
            await conexionTransaccion.rollback();
            throw error;

        } finally {
            conexionTransaccion.release();
        }
    }
}

export default new ClienteExpediente();
