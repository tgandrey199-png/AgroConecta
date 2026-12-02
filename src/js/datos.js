
import { esquemas } from './esquemas.js';
import { api } from './api.js';

// Obtener los nombres de los módulos registrados
export async function obtenerTablas() {
    return Object.keys(esquemas);
}

// Consultar todos los registros de un módulo
export async function obtenerRegistros(tabla) {
    if (!esquemas[tabla]) {
        throw new Error('Módulo no encontrado');
    }

    const respuesta = await api.get(
        `/api/${encodeURIComponent(tabla)}`
    );

    if (Array.isArray(respuesta)) {
        return respuesta;
    }

    if (Array.isArray(respuesta.registros)) {
        return respuesta.registros;
    }

    if (Array.isArray(respuesta.content)) {
        return respuesta.content;
    }

    return [];
}

// Consultar un registro por su ID
export async function obtenerRegistro(tabla, id) {
    if (!esquemas[tabla]) {
        throw new Error('Módulo no encontrado');
    }

    return await api.get(
        `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`
    );
}

// Consultar usuarios
export async function obtenerUsuarios() {
    return obtenerRegistros('Usuario');
}

// Consultar un usuario
export async function obtenerUsuario(id) {
    return obtenerRegistro('Usuario', id);
}

// Registrar o actualizar información
export async function guardarRegistro(tabla, registro, id = null) {
    if (!esquemas[tabla]) {
        throw new Error('Módulo no encontrado');
    }

    if (id !== null) {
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
    if (!esquemas[tabla]) {
        throw new Error('Módulo no encontrado');
    }

    await api.delete(
        `/api/${encodeURIComponent(tabla)}/${encodeURIComponent(id)}`
    );

    return true;
}
