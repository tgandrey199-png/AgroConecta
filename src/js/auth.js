
import { api } from './api.js';

// Iniciar sesión
export async function iniciarSesion(usuario, contrasena) {

    const respuesta = await api.post('/api/auth/login', {
        usuario,
        contrasena
    });

    // Validar respuesta del servidor
    if (!respuesta || !respuesta.token) {
        throw new Error(
            'La API no devolvió un token válido.'
        );
    }

    // Guardar token de autenticación
    localStorage.setItem('token', respuesta.token);

    // Guardar información del usuario
    if (respuesta.usuario) {
        localStorage.setItem(
            'usuario',
            JSON.stringify(respuesta.usuario)
        );
    } else {
        localStorage.removeItem('usuario');
    }

    return respuesta;
}

// Cerrar sesión
export function cerrarSesion() {

    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = '/login.html';
}

// Obtener usuario autenticado
export function obtenerUsuario() {

    const usuario = localStorage.getItem('usuario');

    if (!usuario) return null;

    try {
        return JSON.parse(usuario);
    } catch (error) {

        console.error(
            'Error al recuperar los datos del usuario:',
            error
        );

        localStorage.removeItem('usuario');

        return null;
    }
}

// Comprobar si existe una sesión
export function tieneSesion() {

    return Boolean(
        localStorage.getItem('token')
    );
}

