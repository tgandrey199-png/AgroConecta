
import { tieneSesion, obtenerUsuario } from "./auth.js";

export function protegerPagina() {
    if (!tieneSesion()) {
        window.location.href = "/login.html";
        return;
    }
}

export function obtenerRol() {
    const usuario = obtenerUsuario();
    return usuario?.rol || null;
}

export function tienePermiso(rolesPermitidos) {
    const rol = obtenerRol();

    return rolesPermitidos.includes(rol);
}
