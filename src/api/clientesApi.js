
import api from './axios';

// Obtener todos los clientes
export const obtenerClientes = async () => {
    const respuesta = await api.get('/clientes');
    return respuesta.data;
};

// Registrar un cliente
export const crearCliente = async (datos) => {
    const respuesta = await api.post('/clientes', datos);
    return respuesta.data;
};

// Obtener un cliente por ID
export const obtenerCliente = async (id) => {
    const respuesta = await api.get(`/clientes/${id}`);
    return respuesta.data;
};

// Modificar un cliente
export const actualizarCliente = async (id, datos) => {
    const respuesta = await api.put(`/clientes/${id}`, datos);
    return respuesta.data;
};

// Dar de baja un cliente
export const eliminarCliente = async (id) => {
    const respuesta = await api.delete(`/clientes/${id}`);
    return respuesta.data;
};

