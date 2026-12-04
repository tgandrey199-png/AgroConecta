
import { esquemas } from './esquemas.js';
import { api } from './api.js';

// Rutas disponibles en el backend actual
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

    if (
        id === null ||
        id === undefined ||
        String(id).trim() === ''
    ) {
        throw new Error('El identificador es obligatorio.');
    }
}

// Obtener nombres de todos los módulos
export async function obtenerTablas() {
    return Object.keys(esquemas);
}

// Obtener registros de un módulo
export async function obtenerRegistros(tabla) {

    validarTabla(tabla);

    const respuesta = await api.get(rutasAPI[tabla]);

    if (Array.isArray(respuesta)) return respuesta;

    if (Array.isArray(respuesta?.registros)) {
        return respuesta.registros;
    }

    if (Array.isArray(respuesta?.content)) {
        return respuesta.content;
    }

    throw new Error('Formato de respuesta no reconocido.');
}

// Obtener un registro por ID
export async function obtenerRegistro(tabla, id) {

    validarTabla(tabla);
    validarId(id);

    return api.get(
        `${rutasAPI[tabla]}/${encodeURIComponent(id)}`
    );
}

// Obtener usuarios
export async function obtenerUsuarios() {
    return obtenerRegistros('Usuario');
}

// Obtener un usuario
export async function obtenerUsuario(id) {
    return obtenerRegistro('Usuario', id);
}

// Guardar un registro
export async function guardarRegistro(tabla, registro, id = null) {

    validarTabla(tabla);

    if (tabla === 'Roles') {
        throw new Error(
            'Los roles se consultan desde el backend, pero no se pueden modificar desde este módulo.'
        );
    }

    if (tabla === 'Usuario') {
        throw new Error(
            'El backend actual no permite crear ni modificar usuarios desde este endpoint.'
        );
    }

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

// Eliminar un registro
export async function eliminarRegistro(tabla, id) {

    validarTabla(tabla);
    validarId(id);

    if (tabla === 'Roles' || tabla === 'Usuario') {
        throw new Error(
            'El backend actual no permite eliminar registros de este módulo.'
        );
    }

    await api.delete(
        `${rutasAPI[tabla]}/${encodeURIComponent(id)}`
    );

    return true;
}
