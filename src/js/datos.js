
import { esquemas } from './esquemas.js';
import { api } from './api.js';

// Obtener los nombres de los módulos
export async function obtenerTablas() {
    return Object.keys(esquemas);
}

// Validar que el módulo exista
function validarTabla(tabla) {
    if (
        typeof tabla !== 'string' ||
        !Object.prototype.hasOwnProperty.call(esquemas, tabla)
    ) {
        throw new Error('El módulo solicitado no existe.');
    }
}

// Validar identificadores
function validarId(id) {
    if (
        id === null ||
        id === undefined ||
        String(id).trim() === ''
    ) {
        throw new Error(
            'El identificador del registro es obligatorio.'
        );
    }
}

// Obtener todos los registros
export async function obtenerRegistros(tabla) {
    validarTabla(tabla);

    const respuesta = await api.get(
        `/api/${encodeURIComponent(tabla)}`
    );

    if (Array.isArray(respuesta)) {
        return respuesta;
    }

    if (Array.isArray(respuesta?.registros)) {
        return respuesta.registros;
    }

    if (Array.isArray(respuesta?.content)) {
        return respuesta.content;
    }

    if (Array.isArray(respuesta?.data)) {
        return respuesta.data;
    }

    throw new Error(
        'El backend devolvió un formato de registros no reconocido.'
    );
}

// Obtener un registro por ID
export async function obtenerRegistro(tabla, id) {
    validarTabla(tabla);
    validarId(id);

    return await api.get(
        `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`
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

// Crear o actualizar un registro
export async function guardarRegistro(tabla, registro, id = null) {
    validarTabla(tabla);

    if (
        !registro ||
        typeof registro !== 'object' ||
        Array.isArray(registro)
    ) {
        throw new Error('Los datos del registro no son válidos.');
    }

    if (id !== null && id !== undefined) {
        validarId(id);

        return await api.put(
            `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`,
            registro
        );
    }

    return await api.post(
        `/api/${encodeURIComponent(tabla)}`,
        registro
    );
}

// Eliminar un registro
export async function eliminarRegistro(tabla, id) {
    validarTabla(tabla);
    validarId(id);

    await api.delete(
        `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`
    );

    return true;
}


