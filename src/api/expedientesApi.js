
import api from './axios';

// Obtener todos los expedientes
export const obtenerExpedientes = async () => {
    const respuesta = await api.get(
        '/index.php?recurso=expedientes'
    );
    return respuesta.data;
};

// Obtener un expediente por ID
export const obtenerExpediente = async (id) => {
    const respuesta = await api.get(
        `/index.php?recurso=expedientes&ruta=${id}`
    );
    return respuesta.data;
};

// Registrar un expediente
export const crearExpediente = async (datos) => {
    const respuesta = await api.post(
        '/index.php?recurso=expedientes',
        datos
    );
    return respuesta.data;
};

// Modificar un expediente
export const actualizarExpediente = async (id, datos) => {
    const respuesta = await api.put(
        `/index.php?recurso=expedientes&ruta=${id}`,
        datos
    );
    return respuesta.data;
};

// Dar de baja un expediente
export const eliminarExpediente = async (id) => {
    const respuesta = await api.delete(
        `/index.php?recurso=expedientes&ruta=${id}`
    );
    return respuesta.data;
};