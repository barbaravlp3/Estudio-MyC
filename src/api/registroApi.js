
import api from './axios';

// Registrar un nuevo usuario
export const registrarUsuario = async (datos) => {
    const respuesta = await api.post(
        '/index.php?recurso=registro&ruta=registrar',
        datos
    );

    return respuesta.data;
};
