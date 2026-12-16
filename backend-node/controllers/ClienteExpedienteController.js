
import relacion from '../models/ClienteExpediente.js';
import cliente from '../models/Cliente.js';
import expediente from '../models/Expediente.js';

class ClienteExpedienteController {

    // GET: obtener los clientes relacionados con un expediente
    async listar(req, res) {
        try {
            const { idExpediente } = req.params;

            const expedienteExistente = await expediente.obtenerPorId(idExpediente);

            if (!expedienteExistente) {
                return res.status(404).json({
                    error: 'Expediente no encontrado'
                });
            }

            const clientes = await relacion.obtenerPorExpediente(idExpediente);

            return res.json(clientes);

        } catch (error) {
            console.error('Error al obtener clientes del expediente:', error);

            return res.status(500).json({
                error: 'No se pudieron obtener los clientes del expediente'
            });
        }
    }

    // POST: guardar los clientes relacionados con un expediente
    async guardar(req, res) {
        try {
            const { idExpediente } = req.params;
            const { clientes } = req.body;

            if (!Array.isArray(clientes)) {
                return res.status(400).json({
                    error: 'Los datos de los clientes no son válidos'
                });
            }

            // Verificar que el expediente exista y esté activo
            const expedienteExistente = await expediente.obtenerPorId(idExpediente);

            if (!expedienteExistente) {
                return res.status(404).json({
                    error: 'El expediente no existe o está dado de baja'
                });
            }

            const idsClientes = [];

            // Validar cada cliente
            for (const item of clientes) {

                if (
                    !item ||
                    typeof item !== 'object' ||
                    Array.isArray(item) ||
                    !Number.isInteger(Number(item.idCliente)) ||
                    Number(item.idCliente) <= 0 ||
                    ![0, 1, '0', '1'].includes(item.Demandante)
                ) {
                    return res.status(400).json({
                        error: 'Cada cliente debe tener un ID válido y especificar si es demandante'
                    });
                }

                const idCliente = Number(item.idCliente);

                // Evitar clientes duplicados
                if (idsClientes.includes(idCliente)) {
                    return res.status(400).json({
                        error: 'No se puede relacionar dos veces al mismo cliente con un expediente'
                    });
                }

                idsClientes.push(idCliente);

                // Verificar que el cliente exista y esté activo
                const clienteActivo = await cliente.obtenerPorId(idCliente);

                if (!clienteActivo) {
                    return res.status(400).json({
                        error: 'Uno de los clientes seleccionados no existe o está dado de baja'
                    });
                }
            }

            // Guardar todas las relaciones
            await relacion.guardarRelaciones(idExpediente, clientes);

            return res.json({
                mensaje: 'Clientes relacionados con el expediente correctamente'
            });

        } catch (error) {
            console.error('Error al guardar relaciones del expediente:', error);

            return res.status(500).json({
                error: 'No se pudieron guardar las relaciones del expediente'
            });
        }
    }
}

export default new ClienteExpedienteController();
