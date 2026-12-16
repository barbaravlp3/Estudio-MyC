
import api from './axios';

// Obtener todos los expedientes
export const obtenerExpedientes = async () => {
    const respuesta = await api.get('/expedientes');
    return respuesta.data;
};

// Obtener datos auxiliares para el formulario
export const obtenerDatosFormularioExpedientes = async () => {
    const respuesta = await api.get('/expedientes/datos-formulario');
    return respuesta.data;
};

// Obtener un expediente por ID
export const obtenerExpediente = async (id) => {
    const respuesta = await api.get(`/expedientes/${id}`);
    return respuesta.data;
};

// Registrar un expediente
export const crearExpediente = async (datos) => {
    const respuesta = await api.post('/expedientes', datos);
    return respuesta.data;
};

// Modificar un expediente
export const actualizarExpediente = async (id, datos) => {
    const respuesta = await api.put(`/expedientes/${id}`, datos);
    return respuesta.data;
};

// Dar de baja un expediente
export const eliminarExpediente = async (id) => {
    const respuesta = await api.delete(`/expedientes/${id}`);
    return respuesta.data;
};
