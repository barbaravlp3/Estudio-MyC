
import juzgado from '../models/Juzgado.js';

class JuzgadoController {

    // GET: listar todos los juzgados
    async listar(req, res) {
        try {
            const juzgados = await juzgado.obtenerTodos();

            return res.json(juzgados);

        } catch (error) {
            console.error('Error al listar juzgados:', error);

            return res.status(500).json({
                error: 'No se pudieron obtener los juzgados'
            });
        }
    }

    // GET: obtener un juzgado por ID
    async obtener(req, res) {
        try {
            const id = Number(req.params.id);
            const juzgadoEncontrado = await juzgado.obtenerPorId(id);

            if (!juzgadoEncontrado) {
                return res.status(404).json({
                    error: 'Juzgado no encontrado'
                });
            }

            return res.json(juzgadoEncontrado);

        } catch (error) {
            console.error('Error al obtener juzgado:', error);

            return res.status(500).json({
                error: 'No se pudo obtener el juzgado'
            });
        }
    }

    // POST: registrar un juzgado
    async crear(req, res) {
        const datos = req.body;

        if (
            !datos ||
            !datos.NroJuzgado ||
            !datos.NombreJuzgado
        ) {
            return res.status(400).json({
                error: 'El número y el nombre del juzgado son obligatorios'
            });
        }

        try {
            const id = await juzgado.crear(datos);

            return res.status(201).json({
                mensaje: 'Juzgado registrado correctamente',
                id
            });

        } catch (error) {
            console.error('Error al registrar juzgado:', error);

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    error: 'No se pudo registrar el juzgado. El número ya está registrado.'
                });
            }

            return res.status(500).json({
                error: 'No se pudo registrar el juzgado'
            });
        }
    }

    // PUT: modificar un juzgado
    async actualizar(req, res) {
        const id = Number(req.params.id);
        const datos = req.body;

        if (
            !datos ||
            !datos.NroJuzgado ||
            !datos.NombreJuzgado
        ) {
            return res.status(400).json({
                error: 'El número y el nombre del juzgado son obligatorios'
            });
        }

        try {
            const juzgadoEncontrado = await juzgado.obtenerPorId(id);

            if (!juzgadoEncontrado) {
                return res.status(404).json({
                    error: 'Juzgado no encontrado'
                });
            }

            await juzgado.actualizar(id, datos);

            return res.json({
                mensaje: 'Juzgado modificado correctamente'
            });

        } catch (error) {
            console.error('Error al modificar juzgado:', error);

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    error: 'No se pudo modificar el juzgado. El número ya está registrado.'
                });
            }

            return res.status(500).json({
                error: 'No se pudo modificar el juzgado'
            });
        }
    }

    // DELETE: eliminar un juzgado
    async eliminar(req, res) {
        try {
            const id = Number(req.params.id);
            const juzgadoEncontrado = await juzgado.obtenerPorId(id);

            if (!juzgadoEncontrado) {
                return res.status(404).json({
                    error: 'Juzgado no encontrado'
                });
            }

            await juzgado.eliminar(id);

            return res.json({
                mensaje: 'Juzgado eliminado correctamente'
            });

        } catch (error) {
            console.error('Error al eliminar juzgado:', error);

            if (
                error.code === 'ER_ROW_IS_REFERENCED_2' ||
                error.code === 'ER_ROW_IS_REFERENCED'
            ) {
                return res.status(409).json({
                    error: 'No se puede eliminar este juzgado porque está relacionado con uno o más expedientes.'
                });
            }

            return res.status(500).json({
                error: 'No se pudo eliminar el juzgado'
            });
        }
    }
}

export default new JuzgadoController();
