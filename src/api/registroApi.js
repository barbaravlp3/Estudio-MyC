
import api from './axios';

// Registrar un usuario
export const registrarUsuario = async (datos) => {
    const respuesta = await api.post('/registro', datos);

    return respuesta.data;
};
