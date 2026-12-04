
import { esquemas } from './esquemas.js';

// Módulos permitidos para cada rol
export const permisos = {

    // Administrador: acceso a todos los módulos
    administrador: Object.keys(esquemas),

    // Productor agrícola
    productoragricola: [
        'Agricultores',
        'Localidades',
        'Terrenos',
        'Cultivos',
        'Tipo_Cultivo',
        'Cosechas',
        'Incidencias',
        'Insumos',
        'Insumo_Cultivo',
        'Consumo_Agua',
        'Condiciones_Climaticas',
        'Recomendaciones',
        'Publicaciones',
        'Productos'
    ],

    // Comprador
    comprador: [
        'Clientes',
        'Tipo_Comprador',
        'Publicaciones',
        'Productos',
        'Pedidos',
        'Pagos',
        'Entregas',
        'Evaluaciones',
        'Historial_Precios'
    ],

    // Supervisor
    supervisor: [
        'Agricultores',
        'Localidades',
        'Terrenos',
        'Cultivos',
        'Cosechas',
        'Incidencias',
        'Recomendaciones',
        'Consumo_Agua',
        'Condiciones_Climaticas',
        'Publicaciones',
        'Productos',
        'Inventario',
        'Pedidos',
        'Entregas'
    ]
};

// Normalizar nombre del rol
export function normalizarRol(rol) {

    return String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
}

// Obtener módulos permitidos
export function obtenerModulosPermitidos(rol) {

    const nombreRol = normalizarRol(rol);

    const modulos = permisos[nombreRol] || [];

    // Comprobar que los módulos existan en esquemas.js
    return [...new Set(modulos)].filter(
        modulo => Object.prototype.hasOwnProperty.call(esquemas, modulo)
    );
}

// Comprobar acceso a un módulo
export function tieneAccesoModulo(rol, tabla) {

    if (!tabla || typeof tabla !== 'string') {
        return false;
    }

    return obtenerModulosPermitidos(rol).includes(tabla);
}

