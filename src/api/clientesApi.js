
import api from './axios';

// Obtener todos los clientes
export const obtenerClientes = async () => {
    const respuesta = await api.get('/index.php?recurso=clientes');
    return respuesta.data;
};

// Registrar un cliente
export const crearCliente = async (datos) => {
    const respuesta = await api.post(
        '/index.php?recurso=clientes',
        datos
    );
    return respuesta.data;
};

// Obtener un cliente por ID
export const obtenerCliente = async (id) => {
    const respuesta = await api.get(
        `/index.php?recurso=clientes&ruta=${id}`
    );
    return respuesta.data;
};

// Modificar un cliente
export const actualizarCliente = async (id, datos) => {
    const respuesta = await api.put(
        `/index.php?recurso=clientes&ruta=${id}`,
        datos
    );
    return respuesta.data;
};

// Dar de baja un cliente
export const eliminarCliente = async (id) => {
    const respuesta = await api.delete(
        `/index.php?recurso=clientes&ruta=${id}`
    );
    return respuesta.data;
};
