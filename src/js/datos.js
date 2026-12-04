
import { esquemas } from './esquemas.js';
import { api } from './api.js';

// Rutas que realmente existen en el backend actual.
const rutasAPI = {
    Roles: '/api/auth/roles',
    Usuario: '/api/usuarios',
    Productos: '/api/productos',
    Cultivos: '/api/cultivos',
    Pedidos: '/api/pedidos'
};

function validarTabla(tabla) {

    if (!Object.prototype.hasOwnProperty.call(esquemas, tabla)) {
        throw new Error('El módulo no existe.');
    }

    if (!rutasAPI[tabla]) {
        throw new Error(
            `El módulo ${tabla} todavía no tiene endpoints en el backend.`
        );
    }
}

function validarId(id) {
    if (id === null || id === undefined || String(id).trim() === '') {
        throw new Error('El identificador es obligatorio.');
    }
}

export async function obtenerTablas() {
    return Object.keys(esquemas);
}

export async function obtenerRegistros(tabla) {

    validarTabla(tabla);

    const respuesta = await api.get(rutasAPI[tabla]);

    if (Array.isArray(respuesta)) return respuesta;

    if (Array.isArray(respuesta?.registros)) return respuesta.registros;

    if (Array.isArray(respuesta?.content)) return respuesta.content;

    throw new Error('Formato de respuesta no reconocido.');
}

export async function obtenerRegistro(tabla, id) {

    validarTabla(tabla);
    validarId(id);

    return api.get(
        `${rutasAPI[tabla]}/${encodeURIComponent(id)}`
    );
}

export async function obtenerUsuarios() {
    return obtenerRegistros('Usuario');
}

export async function obtenerUsuario(id) {
    return obtenerRegistro('Usuario', id);
}

export async function guardarRegistro(tabla, registro, id = null) {

    validarTabla(tabla);

    if (!registro || typeof registro !== 'object' || Array.isArray(registro)) {
        throw new Error('Registro inválido.');
    }

    if (id !== null) {
        validarId(id);

        return api.put(
            `${rutasAPI[tabla]}/${encodeURIComponent(id)}`,
            registro
        );
    }

    return api.post(rutasAPI[tabla], registro);
}

export async function eliminarRegistro(tabla, id) {

    validarTabla(tabla);
    validarId(id);

    await api.delete(
        `${rutasAPI[tabla]}/${encodeURIComponent(id)}`
    );

    return true;
}
