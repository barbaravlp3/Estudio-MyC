
import usuario from '../models/Usuario.js';
import bcrypt from 'bcryptjs';

class RegistroController {

    async registrar(req, res) {
        try {
            const {
                Nombre,
                Apellido,
                Email,
                Contrasena,
                Rol
            } = req.body;

            // Validar campos obligatorios
            if (!Nombre || !Apellido || !Email || !Contrasena || !Rol) {
                return res.status(400).json({
                    mensaje: 'Todos los campos son obligatorios'
                });
            }

            // Normalizar datos
            const nombre = Nombre.trim();
            const apellido = Apellido.trim();
            const email = Email.trim().toLowerCase();

            // Validar que los campos de texto no estén vacíos
            if (!nombre || !apellido || !email || !Contrasena) {
                return res.status(400).json({
                    mensaje: 'Todos los campos son obligatorios'
                });
            }

            // Validar formato de email
            const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!emailValido) {
                return res.status(400).json({
                    mensaje: 'El formato del email no es válido'
                });
            }

            // Validar longitud de contraseña
            if (Contrasena.length < 8) {
                return res.status(400).json({
                    mensaje: 'La contraseña debe tener al menos 8 caracteres'
                });
            }

            // Validar rol
            if (!['ADMINISTRADOR', 'ABOGADO'].includes(Rol)) {
                return res.status(400).json({
                    mensaje: 'El rol seleccionado no es válido'
                });
            }

            // Comprobar si el email ya existe
            const usuarioExistente = await usuario.obtenerPorEmail(email);

            if (usuarioExistente) {
                return res.status(409).json({
                    mensaje: 'Ya existe una cuenta registrada con ese email'
                });
            }

            // Generar hash de contraseña
            const contrasenaHash = await bcrypt.hash(Contrasena, 10);

            // Definir estado según el rol
            const estado = Rol === 'ADMINISTRADOR' ? 2 : 1;

            // Crear usuario
            const idUsuario = await usuario.crear({
                Nombre: nombre,
                Apellido: apellido,
                Email: email,
                Contrasena: contrasenaHash,
                Rol,
                Estado: estado
            });

            return res.status(201).json({
                success: true,
                mensaje: Rol === 'ADMINISTRADOR'
                    ? 'Solicitud de administrador enviada. Requiere aprobación.'
                    : 'Registro exitoso. Ya puede iniciar sesión.',
                IdUsuario: idUsuario
            });

        } catch (error) {
            console.error('Error al registrar usuario:', error);

            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'Ya existe una cuenta registrada con ese email'
                });
            }

            return res.status(500).json({
                mensaje: 'Error interno al registrar usuario'
            });
        }
    }
}

export default new RegistroController();