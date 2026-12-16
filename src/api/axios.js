
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:4801/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Enviar el token JWT automáticamente en las peticiones
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;