
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export async function apiFetch(endpoint, options = {}) {

    // Comprobar que exista la URL del backend
    if (!API_URL) {
        throw new Error(
            'No está configurada la URL del backend. Revisa tu archivo .env.local.'
        );
    }

    const token = localStorage.getItem('token');

    // Preparar encabezados
    const headers = new Headers(options.headers || {});

    // Agregar Content-Type cuando se envía información
    if (options.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    // Solicitar respuesta JSON por defecto
    if (!headers.has('Accept')) {
        headers.set('Accept', 'application/json');
    }

    // Enviar token de autenticación
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers
        });
    } catch (error) {
        console.error('Error de conexión:', error);

        throw new Error(
            'No se pudo conectar con el backend. Comprueba que Java Spring Boot esté funcionando.'
        );
    }

    // Sesión vencida o token inválido
    if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');

        window.location.replace('/login.html');

        throw new Error(
            'Tu sesión ha expirado. Inicia sesión nuevamente.'
        );
    }

    // Usuario sin permisos
    if (response.status === 403) {
        throw new Error(
            'No tienes permisos para realizar esta operación.'
        );
    }

    // Respuestas sin contenido
    if (response.status === 204) {
        return null;
    }

    // Leer respuesta del backend
    const contentType = response.headers.get('content-type') || '';

    let data = null;

    try {
        if (contentType.includes('application/json')) {
            data = await response.json();
        } else {
            data = await response.text();
        }
    } catch (error) {
        throw new Error(
            'El backend devolvió una respuesta que no se pudo interpretar.'
        );
    }

    // Manejar errores HTTP
    if (!response.ok) {
        const mensaje =
            typeof data === 'object' && data !== null
                ? data.message ||
                  data.mensaje ||
                  data.error ||
                  'Error en la solicitud.'
                : data || 'Error en la solicitud.';

        throw new Error(String(mensaje));
    }

    return data;
}

// Métodos para comunicarse con Java
export const api = {

    get: (endpoint) => apiFetch(endpoint),

    post: (endpoint, body) => apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(body)
    }),

    put: (endpoint, body) => apiFetch(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body)
    }),

    delete: (endpoint) => apiFetch(endpoint, {
        method: 'DELETE'
    })

};
