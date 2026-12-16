
import express from 'express';
import clienteController from '../controllers/ClienteController.js';
import autenticar from '../middlewares/autenticar.middleware.js';
import verificarRol from '../middlewares/verificarRol.middleware.js';

const router = express.Router();

// Todas las operaciones requieren rol ADMINISTRADOR
router.use(autenticar, verificarRol(['ADMINISTRADOR']));

// Listar clientes
router.get('/', clienteController.listar);

// Consultar un cliente
router.get('/:id', clienteController.obtener);

// Registrar un cliente
router.post('/', clienteController.crear);

// Modificar un cliente
router.put('/:id', clienteController.actualizar);

// Dar de baja un cliente
router.delete('/:id', clienteController.eliminar);

export default router;
