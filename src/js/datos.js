
import { esquemas } from './esquemas.js';
import { api } from './api.js';

// Obtener los nombres de los módulos registrados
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

// Validar datos de un registro
function validarRegistro(registro) {

    if (
        !registro ||
        typeof registro !== 'object' ||
        Array.isArray(registro)
    ) {
        throw new Error(
            'Los datos del registro no son válidos.'
        );
    }
}

// Obtener todos los registros de un módulo
export async function obtenerRegistros(tabla) {

    validarTabla(tabla);

    const respuesta = await api.get(
        `/api/${encodeURIComponent(tabla)}`
    );

    // Respuesta directa en forma de arreglo
    if (Array.isArray(respuesta)) {
        return respuesta;
    }

    // Respuesta dentro de la propiedad registros
    if (Array.isArray(respuesta?.registros)) {
        return respuesta.registros;
    }

    // Respuesta paginada
    if (Array.isArray(respuesta?.content)) {
        return respuesta.content;
    }

    // Respuesta dentro de data
    if (Array.isArray(respuesta?.data)) {
        return respuesta.data;
    }

    throw new Error(
        'El backend devolvió un formato de registros no reconocido.'
    );
}

// Obtener un registro por su identificador
export async function obtenerRegistro(tabla, id) {

    validarTabla(tabla);
    validarId(id);

    return await api.get(
        `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`
    );
}

// Obtener todos los usuarios
export async function obtenerUsuarios() {
    return await obtenerRegistros('Usuario');
}

// Obtener un usuario por su identificador
export async function obtenerUsuario(id) {
    return await obtenerRegistro('Usuario', id);
}

// Crear o actualizar un registro
export async function guardarRegistro(
    tabla,
    registro,
    id = null
) {

    validarTabla(tabla);
    validarRegistro(registro);

    // Actualizar registro existente
    if (id !== null && id !== undefined) {

        validarId(id);

        return await api.put(
            `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`,
            registro
        );
    }

    // Crear registro nuevo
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


