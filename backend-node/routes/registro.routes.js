
import express from 'express';
import registroController from '../controllers/RegistroController.js';

const router = express.Router();

// Registrar un usuario (público)
router.post('/', registroController.registrar);

export default router;