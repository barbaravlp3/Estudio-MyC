
const verificarRol = (rolesPermitidos) => {
    return (req, res, next) => {

        if (!req.usuario) {
            return res.status(401).json({
                mensaje: 'Debe iniciar sesión para acceder'
            });
        }

        if (!rolesPermitidos.includes(req.usuario.Rol)) {
            return res.status(403).json({
                mensaje: 'No tiene permisos para realizar esta operación'
            });
        }

        next();
    };
};

export default verificarRol;
