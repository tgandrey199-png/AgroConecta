
import {
    tieneSesion,
    obtenerUsuario,
    cerrarSesion
} from './auth.js';

// Verificar que exista una sesión activa
export function protegerPagina() {
    if (!tieneSesion()) {
        window.location.replace('/login.html');
        return false;
    }

    return true;
}

// Obtener información del usuario
export function usuarioActual() {
    return obtenerUsuario();
}

// Obtener el rol del usuario
export function obtenerRol() {
    const usuario = obtenerUsuario();

    return (
        usuario?.rol ||
        usuario?.Rol ||
        usuario?.Nombre_rol ||
        usuario?.nombre_rol ||
        null
    );
}

// Comprobar permisos según el rol
export function tienePermiso(rolesPermitidos = []) {
    if (!Array.isArray(rolesPermitidos)) {
        return false;
    }

    const rol = obtenerRol();

    if (typeof rol !== 'string' || !rol.trim()) {
        return false;
    }

    return rolesPermitidos.some(permitido =>
        typeof permitido === 'string' &&
        permitido.toLowerCase() === rol.trim().toLowerCase()
    );
}

// Proteger una sección según los roles autorizados
export function protegerPorRol(rolesPermitidos = []) {
    if (!protegerPagina()) {
        return false;
    }

    if (!tienePermiso(rolesPermitidos)) {
        window.location.replace('/home.html');
        return false;
    }

    return true;
}

// Cerrar sesión
export function salirDelSistema() {
    cerrarSesion();
}
