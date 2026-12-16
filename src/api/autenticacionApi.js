
import api from './axios';

// Iniciar sesión
export const iniciarSesion = async (datos) => {
    const respuesta = await api.post('/auth/login', datos);

    // Guardar el token JWT para las siguientes peticiones
    sessionStorage.setItem('token', respuesta.data.token);

    return respuesta.data;
};

// Cerrar sesión
export const cerrarSesion = async () => {
    try {
        const respuesta = await api.post('/auth/logout');
        return respuesta.data;
    } finally {
        // Eliminar el token incluso si falla la petición
        sessionStorage.removeItem('token');
    }
};

// Obtener los datos del usuario autenticado
export const obtenerUsuarioActual = async () => {
    const respuesta = await api.get('/auth/me');
    return respuesta.data;
};