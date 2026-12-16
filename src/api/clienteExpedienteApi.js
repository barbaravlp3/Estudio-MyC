

import api from './axios';

// Obtener los clientes asociados a un expediente
export const obtenerClientesExpediente = async (idExpediente) => {
    const respuesta = await api.get(
        `/expedientes/${idExpediente}/clientes`
    );

    return respuesta.data;
};

// Guardar los clientes asociados a un expediente
export const guardarClientesExpediente = async (idExpediente, clientes) => {
    const respuesta = await api.post(
        `/expedientes/${idExpediente}/clientes`,
        { clientes }
    );

    return respuesta.data;
};
