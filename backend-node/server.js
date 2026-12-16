
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Importar las rutas
import autenticacionRoutes from './routes/autenticacion.routes.js';
import registroRoutes from './routes/registro.routes.js';
import gestionUsuariosRoutes from './routes/gestionUsuarios.routes.js';
import clientesRoutes from './routes/clientes.routes.js';
import juzgadosRoutes from './routes/juzgados.routes.js';
import expedientesRoutes from './routes/expedientes.routes.js';
import clienteExpedienteRoutes from './routes/clienteExpediente.routes.js';

dotenv.config();

const app = express();

// Configuración de CORS
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174'
    ],
    credentials: true
}));

// Permitir recibir datos JSON
app.use(express.json());

// Ruta inicial de prueba
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de EstudioMYC funcionando correctamente'
    });
});

// Registrar las rutas de la API
app.use('/api/auth', autenticacionRoutes);
app.use('/api/registro', registroRoutes);
app.use('/api/gestion-usuarios', gestionUsuariosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/juzgados', juzgadosRoutes);
app.use('/api/expedientes', expedientesRoutes);
app.use('/api', clienteExpedienteRoutes);

// Ruta para recursos inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'La ruta solicitada no existe'
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 4801;

app.listen(PORT, () => {
    console.log(`Servidor EstudioMYC ejecutándose en http://localhost:${PORT}`);
});
