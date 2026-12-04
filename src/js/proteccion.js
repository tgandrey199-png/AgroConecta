
import {
    tieneSesion,
    obtenerUsuario,
    obtenerRolActivo,
    obtenerIdRolActivo,
    cerrarSesion
} from './auth.js';

// Normalizar nombres de roles
function normalizarRol(rol) {
    return String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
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
export function obtenerRol() {
    return obtenerRolActivo();
}

// Obtener ID del rol activo
export function obtenerIdRol() {
    return obtenerIdRolActivo();
}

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

// Comprobar permisos según el ID del rol
export function tieneIdRolPermitido(idsPermitidos = []) {

    if (!Array.isArray(idsPermitidos)) {
        return false;
    }

    const idRol = obtenerIdRol();

    if (idRol === null || idRol === undefined) {
        return false;
    }

    return idsPermitidos.some(
        id => String(id) === String(idRol)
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

// Proteger una sección según los ID de rol autorizados
export function protegerPorIdRol(idsPermitidos = []) {

    if (!protegerPagina()) {
        return false;
    }

    if (!tieneIdRolPermitido(idsPermitidos)) {
        window.location.replace('/home.html');
        return false;
    }

    return true;
}

// Cerrar sesión
export function salirDelSistema() {
    cerrarSesion();
}
