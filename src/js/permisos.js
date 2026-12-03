
import { esquemas } from './esquemas.js';

export const permisos = {

    administrador: Object.keys(esquemas),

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

export function obtenerModulosPermitidos(rol) {

    const nombreRol = String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');

    return permisos[nombreRol] || [];
}

export function tieneAccesoModulo(rol, tabla) {
    return obtenerModulosPermitidos(rol).includes(tabla);
}
