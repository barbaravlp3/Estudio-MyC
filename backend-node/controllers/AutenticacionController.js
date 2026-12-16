
import usuario from '../models/Usuario.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AutenticacionController {

    // INICIAR SESIÓN
    async login(req, res) {
        try {
            const { Email, Contrasena } = req.body;

            if (!Email || !Contrasena) {
                return res.status(400).json({
                    mensaje: 'Email y contraseña son obligatorios'
                });
            }

            const email = Email.trim().toLowerCase();

            const datosUsuario = await usuario.obtenerPorEmail(email);

            if (!datosUsuario || Number(datosUsuario.Estado) !== 1) {
                return res.status(401).json({
                    mensaje: 'Email o contraseña incorrectos'
                });
            }

            const contrasenaValida = await bcrypt.compare(
                Contrasena,
                datosUsuario.Contrasena
            );

            if (!contrasenaValida) {
                return res.status(401).json({
                    mensaje: 'Email o contraseña incorrectos'
                });
            }

            if (!['ADMINISTRADOR', 'ABOGADO'].includes(datosUsuario.Rol)) {
                return res.status(403).json({
                    mensaje: 'Rol de usuario no autorizado'
                });
            }

            const token = jwt.sign(
                {
                    IdUsuario: datosUsuario.IdUsuario,
                    Rol: datosUsuario.Rol
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '2h'
                }
            );

            const respuestaUsuario = {
                IdUsuario: datosUsuario.IdUsuario,
                Nombre: datosUsuario.Nombre,
                Apellido: datosUsuario.Apellido,
                Email: datosUsuario.Email,
                Rol: datosUsuario.Rol
            };

            return res.json({
                success: true,
                mensaje: 'Inicio de sesión exitoso',
                datosUsuario: respuestaUsuario,
                token
            });

        } catch (error) {
            console.error('Error al iniciar sesión:', error);

            return res.status(500).json({
                mensaje: 'Error interno al iniciar sesión'
            });
        }
    }

    // CERRAR SESIÓN
    async logout(req, res) {
        return res.json({
            success: true,
            mensaje: 'Sesión cerrada correctamente'
        });
    }

    // OBTENER USUARIO ACTUAL
    async usuarioActual(req, res) {
        try {
            const datosUsuario = await usuario.obtenerPorId(
                req.usuario.IdUsuario
            );

            if (!datosUsuario || Number(datosUsuario.Estado) !== 1) {
                return res.status(401).json({
                    mensaje: 'La sesión no es válida'
                });
            }

            return res.json({
                success: true,
                datosUsuario: {
                    IdUsuario: datosUsuario.IdUsuario,
                    Nombre: datosUsuario.Nombre,
                    Apellido: datosUsuario.Apellido,
                    Email: datosUsuario.Email,
                    Rol: datosUsuario.Rol
                }
            });

        } catch (error) {
            console.error('Error al obtener usuario:', error);

            return res.status(500).json({
                mensaje: 'Error al consultar el usuario'
            });
        }
    }
}

export default new AutenticacionController();
