
import expediente from '../models/Expediente.js';
import cliente from '../models/Cliente.js';
import juzgado from '../models/Juzgado.js';

class ExpedienteController {

    // GET: listar expedientes activos
    async listar(req, res) {
        try {
            const expedientes = await expediente.obtenerTodos();
            return res.json(expedientes);

        } catch (error) {
            console.error('Error al listar expedientes:', error);

            return res.status(500).json({
                mensaje: 'No se pudieron obtener los expedientes'
            });
        }
    }

    // GET: datos auxiliares necesarios para gestionar expedientes
    async datosFormulario(req, res) {
        try {
            const [clientes, juzgados] = await Promise.all([
                cliente.obtenerTodos(),
                juzgado.obtenerTodos()
            ]);

            const clientesDisponibles = clientes.map(item => ({
                Id: item.Id,
                TipoPersona: item.TipoPersona,
                ApellidoRsocial: item.ApellidoRsocial,
                Nombres: item.Nombres
            }));

            const juzgadosDisponibles = juzgados.map(item => ({
                Id: item.Id,
                NroJuzgado: item.NroJuzgado,
                NombreJuzgado: item.NombreJuzgado
            }));

            return res.json({
                clientes: clientesDisponibles,
                juzgados: juzgadosDisponibles
            });

        } catch (error) {
            console.error('Error al cargar datos del formulario:', error);

            return res.status(500).json({
                mensaje: 'No se pudieron obtener los datos necesarios para gestionar expedientes'
            });
        }
    }

    // GET: obtener un expediente por ID
    async obtener(req, res) {
        try {
            const { id } = req.params;
            const datosExpediente = await expediente.obtenerPorId(id);

            if (!datosExpediente) {
                return res.status(404).json({
                    mensaje: 'Expediente no encontrado'
                });
            }

            return res.json(datosExpediente);

        } catch (error) {
            console.error('Error al obtener expediente:', error);

            return res.status(500).json({
                mensaje: 'No se pudo obtener el expediente'
            });
        }
    }

    // POST: registrar un expediente
    async crear(req, res) {
        try {
            const {
                TipoExpediente,
                NroExpediente,
                Caratula,
                FechaInicio,
                Estado
            } = req.body;

            if (
                !TipoExpediente ||
                !NroExpediente ||
                !Caratula ||
                !FechaInicio ||
                !Estado
            ) {
                return res.status(400).json({
                    mensaje: 'Faltan datos obligatorios del expediente'
                });
            }

            const id = await expediente.crear(req.body);

            return res.status(201).json({
                mensaje: 'Expediente registrado correctamente',
                id
            });

        } catch (error) {
            console.error('Error al registrar expediente:', error);

            return res.status(500).json({
                mensaje: 'No se pudo registrar el expediente. Verificá los datos y las relaciones con los juzgados.'
            });
        }
    }

    // PUT: modificar un expediente
    async actualizar(req, res) {
        try {
            const { id } = req.params;

            const {
                TipoExpediente,
                NroExpediente,
                Caratula,
                FechaInicio,
                Estado
            } = req.body;

            if (
                !TipoExpediente ||
                !NroExpediente ||
                !Caratula ||
                !FechaInicio ||
                !Estado
            ) {
                return res.status(400).json({
                    mensaje: 'Faltan datos obligatorios del expediente'
                });
            }

            const existente = await expediente.obtenerPorId(id);

            if (!existente) {
                return res.status(404).json({
                    mensaje: 'Expediente no encontrado'
                });
            }

            await expediente.actualizar(id, req.body);

            return res.json({
                mensaje: 'Expediente modificado correctamente'
            });

        } catch (error) {
            console.error('Error al modificar expediente:', error);

            return res.status(500).json({
                mensaje: 'No se pudo modificar el expediente'
            });
        }
    }

    // DELETE: dar de baja un expediente
    async eliminar(req, res) {
        try {
            const { id } = req.params;
            const existente = await expediente.obtenerPorId(id);

            if (!existente) {
                return res.status(404).json({
                    mensaje: 'Expediente no encontrado'
                });
            }

            await expediente.darDeBaja(id);

            return res.json({
                mensaje: 'Expediente dado de baja correctamente'
            });

        } catch (error) {
            console.error('Error al dar de baja expediente:', error);

            return res.status(500).json({
                mensaje: 'No se pudo dar de baja el expediente'
            });
        }
    }
}

export default new ExpedienteController();
