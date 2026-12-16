
import usuario from '../models/Usuario.js';

class GestionUsuariosController {

    // GET: listar usuarios
    async listar(req, res) {
        try {
            const usuarios = await usuario.obtenerTodos();

            return res.json({
                usuarios
            });

        } catch (error) {
            console.error('Error al listar usuarios:', error);

            return res.status(500).json({
                mensaje: 'Error al consultar los usuarios'
            });
        }
    }

    // PUT: aprobar o rechazar una solicitud
    async resolverSolicitud(req, res) {
        try {
            const idUsuario = Number(req.params.id);
            const { accion } = req.body || {};

            if (!['aprobar', 'rechazar'].includes(accion)) {
                return res.status(400).json({
                    error: 'La acción solicitada no es válida.'
                });
            }

            // Buscar el usuario
            const usuarioEncontrado = await usuario.obtenerPorId(idUsuario);

            if (!usuarioEncontrado) {
                return res.status(404).json({
                    error: 'El usuario no existe.'
                });
            }

            // Verificar que sea una solicitud de administrador pendiente
            if (
                usuarioEncontrado.Rol !== 'ADMINISTRADOR' ||
                Number(usuarioEncontrado.Estado) !== 2
            ) {
                return res.status(400).json({
                    error: 'El usuario no tiene una solicitud pendiente.'
                });
            }

            // Aprobar: Estado 1 / Rechazar: Estado 3
            const nuevoEstado = accion === 'aprobar' ? 1 : 3;

            await usuario.actualizarEstado(idUsuario, nuevoEstado);

            return res.json({
                mensaje: accion === 'aprobar'
                    ? 'Solicitud de administrador aprobada correctamente.'
                    : 'Solicitud de administrador rechazada correctamente.'
            });

        } catch (error) {
            console.error('Error al resolver solicitud:', error);

            return res.status(500).json({
                mensaje: 'Error al resolver la solicitud'
            });
        }
    }

    // PUT: dar de baja o reactivar una cuenta
    async cambiarEstadoCuenta(req, res) {
        try {
            const idUsuario = Number(req.params.id);
            const { accion } = req.body || {};

            // Evitar que el administrador se dé de baja a sí mismo
            if (Number(req.usuario.IdUsuario) === idUsuario) {
                return res.status(400).json({
                    error: 'No podés dar de baja tu propia cuenta.'
                });
            }

            if (!['dar_baja', 'reactivar'].includes(accion)) {
                return res.status(400).json({
                    error: 'La acción solicitada no es válida.'
                });
            }

            // Buscar el usuario
            const usuarioEncontrado = await usuario.obtenerPorId(idUsuario);

            if (!usuarioEncontrado) {
                return res.status(404).json({
                    error: 'El usuario no existe.'
                });
            }

            const estadoActual = Number(usuarioEncontrado.Estado);
            let nuevoEstado;

            if (accion === 'dar_baja') {

                if (estadoActual !== 1) {
                    return res.status(400).json({
                        error: 'Solo se pueden dar de baja cuentas activas.'
                    });
                }

                nuevoEstado = 0;

            } else {

                if (estadoActual !== 0) {
                    return res.status(400).json({
                        error: 'Solo se pueden reactivar cuentas dadas de baja.'
                    });
                }

                nuevoEstado = 1;
            }

            await usuario.actualizarEstado(idUsuario, nuevoEstado);

            return res.json({
                mensaje: accion === 'dar_baja'
                    ? 'La cuenta fue dada de baja correctamente.'
                    : 'La cuenta fue reactivada correctamente.'
            });

        } catch (error) {
            console.error('Error al cambiar estado de cuenta:', error);

            return res.status(500).json({
                mensaje: 'Error al cambiar el estado de la cuenta'
            });
        }
    }
}

export default new GestionUsuariosController();
