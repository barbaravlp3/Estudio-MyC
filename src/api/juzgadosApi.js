
import api from './axios';

// Obtener todos los juzgados
export const obtenerJuzgados = async () => {
    const respuesta = await api.get('/index.php?recurso=juzgados');
    return respuesta.data;
};

// Obtener un juzgado por ID
export const obtenerJuzgado = async (id) => {
    const respuesta = await api.get(
        `/index.php?recurso=juzgados&ruta=${id}`
    );
    return respuesta.data;
};

// Registrar un juzgado
export const crearJuzgado = async (datos) => {
    const respuesta = await api.post(
        '/index.php?recurso=juzgados',
        datos
    );
    return respuesta.data;
};

// Modificar un juzgado
export const actualizarJuzgado = async (id, datos) => {
    const respuesta = await api.put(
        `/index.php?recurso=juzgados&ruta=${id}`,
        datos
    );
    return respuesta.data;
};

// Eliminar un juzgado
export const eliminarJuzgado = async (id) => {
    const respuesta = await api.delete(
        `/index.php?recurso=juzgados&ruta=${id}`
    );
    return respuesta.data;
};
