
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

function normalizarRol(rol) {
    const roles = {
        admin: 'administrador',
        administrador: 'administrador',
        agricultores: 'productoragricola',
        agricultor: 'productoragricola',
        productoragricola: 'productoragricola',
        compradores: 'comprador',
        comprador: 'comprador'
    };

    const clave = String(rol || '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]/g, '');

    return roles[clave] || clave;
}

export async function iniciarSesion(correo, contrasena) {

    const respuesta = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: correo,
            password: contrasena
        })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.message ||
            datos.detail ||
            'No se pudo iniciar sesión'
        );
    }

    if (!datos.token || !datos.user) {
        throw new Error('La respuesta del servidor no contiene el token o el usuario.');
    }

    const usuarioNormalizado = {
        ...datos.user,
        rol: normalizarRol(
            datos.user.role ||
            datos.user.rol ||
            datos.user.nombre_rol
        )
    };

    localStorage.setItem('token', datos.token);
    localStorage.setItem('usuario', JSON.stringify(usuarioNormalizado));

    return usuarioNormalizado;
}

export function tieneSesion() {
    return Boolean(localStorage.getItem('token'));
}

export function obtenerUsuario() {

    const usuario = localStorage.getItem('usuario');

    if (!usuario) return null;

    try {
        const datos = JSON.parse(usuario);

        return {
            ...datos,
            rol: normalizarRol(
                datos.role ||
                datos.rol ||
                datos.nombre_rol
            )
        };

    } catch {
        cerrarSesion();
        return null;
    }
}

export function obtenerToken() {
    return localStorage.getItem('token');
}

export function cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

export function obtenerRol() {

    const usuario = obtenerUsuario();

    return usuario ? usuario.rol : null;
}
