
import { esquemas } from './esquemas.js';
import { obtenerRegistro } from './datos.js';

import {
    nombreBonito,
    etiqueta,
    escapar,
    valorCampo,
    pintarMenu,
    salir
} from './comun.js';

import {
    protegerPagina,
    obtenerRol
} from './proteccion.js';

import {
    obtenerModulosPermitidos,
    tieneAccesoModulo
} from './permisos.js';

// Obtener parámetros de la URL
const parametros = new URLSearchParams(location.search);

const tabla = parametros.get('tabla') || 'Agricultores';
const id = parametros.get('id');

// Obtener esquema del módulo
const campos = esquemas[tabla];

// Obtener elementos HTML
const titulo = document.querySelector('#tituloDetalle');
const contenedor = document.querySelector('#contenidoDetalle');
const volver = document.querySelector('#volver');

// Configurar enlace para regresar
const urlVolver = tabla === 'Usuario'
    ? '/usuarios.html'
    : `/modulo.html?tabla=${encodeURIComponent(tabla)}`;

if (volver) {
    volver.href = urlVolver;
}

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo = 'empty-state') {
    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="${tipo}">
            ${escapar(mensaje)}
        </div>
    `;
}

// Identificar campos sensibles
function esCampoSensible(campo) {
    const nombre = String(campo)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    return (
        nombre.includes('contrasena') ||
        nombre.includes('password') ||
        nombre.includes('token')
    );
}

// Mostrar acceso restringido
function mostrarAccesoRestringido() {
    if (titulo) {
        titulo.textContent = 'Acceso restringido';
    }

    mostrarMensaje(
        'Tu tipo de cuenta no tiene permiso para consultar este módulo.'
    );
}

// Cargar información del registro
async function cargarDetalle() {

    // Comprobar sesión
    if (!protegerPagina()) return;

    // Obtener rol
    const rol = obtenerRol();

    // Obtener módulos permitidos
    const modulosPermitidos = obtenerModulosPermitidos(rol);

    // Configurar menú y cierre de sesión
    pintarMenu(modulosPermitidos);
    salir();

    if (!titulo || !contenedor) {
        console.error('No se encontraron los elementos del detalle.');
        return;
    }

    // Validar módulo e identificador
    if (!campos || !Array.isArray(campos) || !id) {
        titulo.textContent = 'Registro no disponible';

        mostrarMensaje(
            'No se indicó un módulo o identificador válido.'
        );

        return;
    }

    // Comprobar permisos
    if (!tieneAccesoModulo(rol, tabla)) {
        mostrarAccesoRestringido();
        return;
    }

    // Configurar encabezado
    titulo.textContent = nombreBonito(tabla);

    document.title =
        `AgroVerde | Detalle de ${nombreBonito(tabla)}`;

    mostrarMensaje('Cargando información...');

    try {

        // Consultar registro mediante la API
        const registro = await obtenerRegistro(tabla, id);

        if (!registro || typeof registro !== 'object') {
            mostrarMensaje(
                'Este registro no existe. Puede que haya sido eliminado o que el enlace sea incorrecto.'
            );

            return;
        }

        // Ocultar información sensible
        const camposVisibles = campos.filter(
            campo => !esCampoSensible(campo)
        );

        // Mostrar información
        contenedor.innerHTML = `
            <div class="detail-grid">

                ${camposVisibles.map(campo => `
                    <div class="detail-item">

                        <small>
                            ${escapar(etiqueta(campo))}
                        </small>

                        <b>
                            ${valorCampo(campo, registro[campo])}
                        </b>

                    </div>
                `).join('')}

            </div>
        `;

    } catch (error) {

        console.error('Error al cargar el detalle:', error);

        mostrarMensaje(
            error.message ||
            'No fue posible cargar la información del registro.',
            'error-state'
        );
    }
}

// Inicializar cuando el documento esté listo
document.addEventListener(
    'DOMContentLoaded',
    cargarDetalle
);
