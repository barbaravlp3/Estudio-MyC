
import api from './axios';

// Iniciar sesión
export const iniciarSesion = async (datos) => {
    const respuesta = await api.post(
        '/index.php?recurso=autenticacion&ruta=login',
        datos
    );

    return respuesta.data;
};

// Cerrar sesión
export const cerrarSesion = async () => {
    const respuesta = await api.post(
        '/index.php?recurso=autenticacion&ruta=logout'
    );

    return respuesta.data;
};

// Consultar usuario autenticado
export const obtenerUsuarioActual = async () => {
    const respuesta = await api.get(
        '/index.php?recurso=autenticacion&ruta=usuario'
    );

    return respuesta.data;
};
