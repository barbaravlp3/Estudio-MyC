
import express from 'express';
import expedienteController from '../controllers/ExpedienteController.js';
import autenticar from '../middlewares/autenticar.middleware.js';
import verificarRol from '../middlewares/verificarRol.middleware.js';

const router = express.Router();

// Todas las operaciones requieren autenticación
router.use(autenticar, verificarRol(['ADMINISTRADOR', 'ABOGADO']));

// Datos auxiliares para el formulario de expedientes
router.get('/datos-formulario', expedienteController.datosFormulario);

// Listar expedientes
router.get('/', expedienteController.listar);

// Consultar un expediente por ID
router.get('/:id', expedienteController.obtener);

// Registrar un expediente
router.post('/', expedienteController.crear);

// Modificar un expediente
router.put('/:id', expedienteController.actualizar);

// Dar de baja un expediente
router.delete('/:id', expedienteController.eliminar);

export default router;
