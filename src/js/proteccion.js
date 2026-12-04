
import {
    tieneSesion,
    obtenerUsuario,
    obtenerRol,
    cerrarSesion
} from './auth.js';

// Normalizar roles igual que en auth.js
function normalizarRol(rol) {

    const roles = {
        admin: 'administrador',
        administrador: 'administrador',
        agricultores: 'productoragricola',
        agricultor: 'productoragricola',
        productoragricola: 'productoragricola',
        comprador: 'comprador',
        compradores: 'comprador'
    };

    const clave = String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]/g, '');

    return roles[clave] || clave;
}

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
export function obtenerRolActual() {
    return obtenerRol();
}

// Mantener compatibilidad con otros archivos
export { obtenerRol };

// Comprobar permisos según el nombre del rol
export function tienePermiso(rolesPermitidos = []) {

    if (!Array.isArray(rolesPermitidos)) {
        return false;
    }

    const rol = normalizarRol(obtenerRol());

    if (!rol) {
        return false;
    }

    return rolesPermitidos.some(permitido =>
        normalizarRol(permitido) === rol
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
