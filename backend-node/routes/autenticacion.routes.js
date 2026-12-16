
import express from 'express';
import autenticacionController from '../controllers/AutenticacionController.js';
import autenticar from '../middlewares/autenticar.middleware.js';

const router = express.Router();

// Iniciar sesión (público)
router.post('/login', autenticacionController.login);

// Cerrar sesión (requiere token)
router.post('/logout', autenticar, autenticacionController.logout);

// Obtener usuario autenticado (requiere token)
router.get('/me', autenticar, autenticacionController.usuarioActual);

export default router;