
import express from 'express';
import clienteExpedienteController from '../controllers/ClienteExpedienteController.js';
import autenticar from '../middlewares/autenticar.middleware.js';
import verificarRol from '../middlewares/verificarRol.middleware.js';

const router = express.Router();

// Requiere autenticación y uno de los dos roles
router.use(autenticar, verificarRol(['ADMINISTRADOR', 'ABOGADO']));

// Consultar los clientes asociados a un expediente
router.get('/expedientes/:idExpediente/clientes', clienteExpedienteController.listar);

// Guardar las relaciones entre clientes y expediente
router.post('/expedientes/:idExpediente/clientes', clienteExpedienteController.guardar);

export default router;
