
const API_URL = (
    import.meta.env.VITE_API_URL || ''
).replace(/\/+$/, '');

export async function apiFetch(endpoint, options = {}) {

    if (!API_URL) {
        throw new Error(
            'No está configurada VITE_API_URL.'
        );
    }

    const token = localStorage.getItem('token');

    const headers = new Headers(options.headers || {});

    headers.set('Accept', 'application/json');

    if (options.body) {
        headers.set('Content-Type', 'application/json');
    }

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers
        });
    } catch {
        throw new Error(
            'No se pudo conectar con el backend. Comprueba Render o Spring Boot.'
        );
    }

    // Token vencido o inválido.
    if (response.status === 401) {

        const esLogin = endpoint.includes('/api/auth/login');
        const tieneToken = Boolean(token);

        if (tieneToken && !esLogin) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            localStorage.removeItem('rolActivo');
            localStorage.removeItem('idRolActivo');

            window.location.replace('/login.html');
        }

        let errorData = {};

        try {
            errorData = await response.json();
        } catch {}

        throw new Error(
            errorData.message || 'Credenciales incorrectas o sesión vencida.'
        );
    }

    if (response.status === 403) {
        throw new Error(
            'No tienes permisos para realizar esta operación.'
        );
    }

    if (response.status === 204) {
        return null;
    }

    let data;

    try {
        const tipo = response.headers.get('content-type') || '';

        data = tipo.includes('application/json')
            ? await response.json()
            : await response.text();

    } catch {
        throw new Error('Respuesta inválida del servidor.');
    }

    if (!response.ok) {
        const mensaje = typeof data === 'object' && data !== null
            ? data.message || data.mensaje || data.error
            : data;

        throw new Error(mensaje || 'Error en la solicitud.');
    }

    return data;
}

export const api = {

    get: endpoint => apiFetch(endpoint),

    post: (endpoint, body) => apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(body)
    }),

    put: (endpoint, body) => apiFetch(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body)
    }),

    delete: endpoint => apiFetch(endpoint, {
        method: 'DELETE'
    })
};
