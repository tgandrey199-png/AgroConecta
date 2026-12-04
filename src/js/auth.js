
import { api } from './api.js';

// Iniciar sesión
export async function iniciarSesion(usuario, contrasena, idRol) {

    if (!usuario || !contrasena || !idRol) {
        throw new Error(
            'Debes proporcionar usuario, contraseña y rol.'
        );
    }

    const respuesta = await api.post('/api/auth/login', {
        usuario,
        contrasena,
        idRol: Number(idRol)
    });

    // Validar respuesta del servidor
    if (!respuesta || !respuesta.token) {
        throw new Error(
            'La API no devolvió un token válido.'
        );
    }

    if (!respuesta.usuario) {
        throw new Error(
            'El backend no devolvió la información del usuario.'
        );
    }

    const rol =
        respuesta.usuario.rol ||
        respuesta.usuario.Rol ||
        respuesta.usuario.Nombre_rol ||
        respuesta.usuario.nombre_rol ||
        '';

    const idRolServidor =
        respuesta.usuario.idRol ??
        respuesta.usuario.IDRol ??
        null;

    // Guardar sesión
    localStorage.setItem('token', respuesta.token);

    localStorage.setItem(
        'usuario',
        JSON.stringify(respuesta.usuario)
    );

    localStorage.setItem('rolActivo', rol);

    if (idRolServidor !== null) {
        localStorage.setItem(
            'idRolActivo',
            String(idRolServidor)
        );
    } else {
        localStorage.removeItem('idRolActivo');
    }

    return respuesta;
}

// Cerrar sesión
export function cerrarSesion() {

    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    localStorage.removeItem('rolActivo');
    localStorage.removeItem('idRolActivo');

    window.location.replace('/login.html');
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

// Obtener rol activo
export function obtenerRolActivo() {

    const usuario = obtenerUsuario();

    return (
        usuario?.rol ||
        usuario?.Rol ||
        usuario?.Nombre_rol ||
        usuario?.nombre_rol ||
        localStorage.getItem('rolActivo') ||
        null
    );
}

// Obtener ID del rol activo
export function obtenerIdRolActivo() {

    const usuario = obtenerUsuario();

    return (
        usuario?.idRol ??
        usuario?.IDRol ??
        localStorage.getItem('idRolActivo') ??
        null
    );
}

// Comprobar si existe una sesión
export function tieneSesion() {

    return Boolean(localStorage.getItem('token'));
}
