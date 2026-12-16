
import jwt from 'jsonwebtoken';

const autenticar = (req, res, next) => {
    try {
        const encabezado = req.headers.authorization;

        if (!encabezado || !encabezado.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'No se proporcionó un token de acceso'
            });
        }

        const token = encabezado.split(' ')[1];

        const datosToken = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.usuario = {
            IdUsuario: datosToken.IdUsuario,
            Rol: datosToken.Rol
        };

        next();

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                mensaje: 'El token ha vencido. Inicie sesión nuevamente'
            });
        }

        return res.status(401).json({
            mensaje: 'Token inválido o no autorizado'
        });
    }
};

export default autenticar;