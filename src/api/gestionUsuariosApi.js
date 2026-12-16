
import api from './axios';

// Obtener todos los usuarios
export const obtenerUsuarios = async () => {
    const respuesta = await api.get('/gestion-usuarios');

    return respuesta.data;
};

// Aprobar o rechazar una solicitud de administrador
export const resolverSolicitud = async (idUsuario, accion) => {
    const respuesta = await api.put(
        `/gestion-usuarios/resolver/${idUsuario}`,
        { accion }
    );

    return respuesta.data;
};

// Dar de baja o reactivar una cuenta
export const cambiarEstadoCuenta = async (idUsuario, accion) => {
    const respuesta = await api.put(
        `/gestion-usuarios/estado/${idUsuario}`,
        { accion }
    );

    return respuesta.data;
};
