
import cliente from '../models/Cliente.js';

class ClienteController {

    // GET: listar todos los clientes activos
    async listar(req, res) {
        try {
            const clientes = await cliente.obtenerTodos();

            return res.json(clientes);

        } catch (error) {
            console.error('Error al listar clientes:', error);

            return res.status(500).json({
                error: 'Error al consultar los clientes'
            });
        }
    }

    // GET: obtener un cliente por ID
    async obtener(req, res) {
        try {
            const id = Number(req.params.id);

            const clienteEncontrado = await cliente.obtenerPorId(id);

            if (!clienteEncontrado) {
                return res.status(404).json({
                    error: 'Cliente no encontrado'
                });
            }

            return res.json(clienteEncontrado);

        } catch (error) {
            console.error('Error al obtener cliente:', error);

            return res.status(500).json({
                error: 'Error al consultar el cliente'
            });
        }
    }

    // POST: registrar un cliente
    async crear(req, res) {
        try {
            const datos = req.body;

            if (
                !datos ||
                !datos.TipoPersona ||
                !datos.TipoDni ||
                !datos.ApellidoRsocial
            ) {
                return res.status(400).json({
                    error: 'Faltan datos obligatorios'
                });
            }

            const id = await cliente.crear(datos);

            return res.status(201).json({
                mensaje: 'Cliente registrado correctamente',
                id
            });

        } catch (error) {
            console.error('Error al crear cliente:', error);

            return res.status(500).json({
                error: 'Error al registrar el cliente'
            });
        }
    }

    // PUT: modificar un cliente
    async actualizar(req, res) {
        try {
            const id = Number(req.params.id);
            const datos = req.body;

            if (
                !datos ||
                !datos.TipoPersona ||
                !datos.TipoDni ||
                !datos.ApellidoRsocial
            ) {
                return res.status(400).json({
                    error: 'Faltan datos obligatorios'
                });
            }

            const actualizado = await cliente.actualizar(id, datos);

            if (!actualizado) {
                return res.status(404).json({
                    error: 'No se pudo modificar el cliente'
                });
            }

            return res.json({
                mensaje: 'Cliente modificado correctamente'
            });

        } catch (error) {
            console.error('Error al modificar cliente:', error);

            return res.status(500).json({
                error: 'Error al modificar el cliente'
            });
        }
    }

    // DELETE: dar de baja a un cliente
    async eliminar(req, res) {
        try {
            const id = Number(req.params.id);

            const eliminado = await cliente.darDeBaja(id);

            if (!eliminado) {
                return res.status(404).json({
                    error: 'No se pudo dar de baja al cliente'
                });
            }

            return res.json({
                mensaje: 'Cliente dado de baja correctamente'
            });

        } catch (error) {
            console.error('Error al dar de baja cliente:', error);

            return res.status(500).json({
                error: 'Error al dar de baja al cliente'
            });
        }
    }
}

export default new ClienteController();
