
import { api } from "./api.js";

export async function iniciarSesion(usuario, contrasena) {
    const respuesta = await api.post("/api/auth/login", {
        usuario,
        contrasena
    });

    if (!respuesta.token) {
        throw new Error("La API no devolvió un token válido.");
    }

    localStorage.setItem("token", respuesta.token);

    if (respuesta.usuario) {
        localStorage.setItem(
            "usuario",
            JSON.stringify(respuesta.usuario)
        );
    }

    return respuesta;
}

export function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.href = "/login.html";
}

export function obtenerUsuario() {
    const usuario = localStorage.getItem("usuario");

    return usuario ? JSON.parse(usuario) : null;
}

export function tieneSesion() {
    return Boolean(localStorage.getItem("token"));
}
