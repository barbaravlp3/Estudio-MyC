
import express from 'express';
import gestionUsuariosController from '../controllers/GestionUsuariosController.js';
import autenticar from '../middlewares/autenticar.middleware.js';
import verificarRol from '../middlewares/verificarRol.middleware.js';

const router = express.Router();

// Todas las operaciones requieren autenticación y rol ADMINISTRADOR
router.use(autenticar, verificarRol(['ADMINISTRADOR']));

// Listar usuarios
router.get('/', gestionUsuariosController.listar);

// Aprobar o rechazar solicitudes de administrador
router.put('/resolver/:id', gestionUsuariosController.resolverSolicitud);

// Dar de baja o reactivar cuentas
router.put('/estado/:id', gestionUsuariosController.cambiarEstadoCuenta);

export default router;