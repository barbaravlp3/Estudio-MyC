
import express from 'express';
import juzgadoController from '../controllers/JuzgadoController.js';
import autenticar from '../middlewares/autenticar.middleware.js';
import verificarRol from '../middlewares/verificarRol.middleware.js';

const router = express.Router();

// Todas las operaciones requieren rol ADMINISTRADOR
router.use(autenticar, verificarRol(['ADMINISTRADOR']));

// Listar juzgados
router.get('/', juzgadoController.listar);

// Consultar un juzgado
router.get('/:id', juzgadoController.obtener);

// Registrar un juzgado
router.post('/', juzgadoController.crear);

// Modificar un juzgado
router.put('/:id', juzgadoController.actualizar);

// Eliminar un juzgado
router.delete('/:id', juzgadoController.eliminar);

export default router;
