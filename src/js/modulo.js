
import { esquemas } from './esquemas.js';
import { obtenerRegistros } from './datos.js';

import {
    pintarMenu,
    salir,
    tablaActual,
    nombreBonito,
    etiqueta,
    escapar,
    valorCampo
} from './comun.js';

import {
    protegerPagina,
    obtenerRol
} from './proteccion.js';

import {
    obtenerModulosPermitidos,
    tieneAccesoModulo
} from './permisos.js';

// Inicializar el módulo
document.addEventListener('DOMContentLoaded', () => {

    if (!protegerPagina()) return;

    salir();

    const rol = obtenerRol();
    const modulosPermitidos = obtenerModulosPermitidos(rol);

    pintarMenu(modulosPermitidos);

    iniciarModulo(rol);
});

// Identificar campos que no deben mostrarse
function esCampoSensible(campo) {

    const nombre = String(campo || '').toLowerCase();

    return (
        nombre.includes('contraseña') ||
        nombre.includes('contrasena') ||
        nombre.includes('password') ||
        nombre.includes('token')
    );
}

// Obtener elementos HTML
function iniciarModulo(rol) {

    const tabla = tablaActual();
    const campos = esquemas[tabla];

    const titulo = document.querySelector('#tituloModulo');
    const sub = document.querySelector('#subtituloModulo');
    const contenedor = document.querySelector('#contenidoModulo');
    const bus = document.querySelector('#busqueda');
    const add = document.querySelector('#agregarRegistro');

    if (!titulo || !sub || !contenedor) {
        console.error('No se encontraron los elementos HTML del módulo.');
        return;
    }

    function mostrarMensaje(mensaje, tipo = 'empty-state') {
        contenedor.innerHTML = `
            <div class="${tipo}">
                ${escapar(mensaje)}
            </div>
        `;
    }

    function ocultarAgregar() {
        if (add) {
            add.style.display = 'none';
        }
    }

    // Comprobar que existe el módulo
    if (!campos || !Array.isArray(campos)) {

        titulo.textContent = 'Módulo no encontrado';
        sub.textContent = 'No se encontró el módulo solicitado.';

        ocultarAgregar();

        mostrarMensaje('La tabla solicitada no existe en el modelo.');

        return;
    }

    // Comprobar permisos
    if (!tieneAccesoModulo(rol, tabla)) {

        document.title = 'AgroVerde | Acceso restringido';

        titulo.textContent = 'Acceso restringido';

        sub.textContent =
            'Tu tipo de cuenta no tiene acceso a este módulo.';

        ocultarAgregar();

        mostrarMensaje(
            'No tienes permisos para consultar este módulo.'
        );

        return;
    }

    // Configurar encabezados
    document.title = `AgroVerde | ${nombreBonito(tabla)}`;

    titulo.textContent = nombreBonito(tabla);

    sub.textContent =
        `Administración de ${nombreBonito(tabla).toLowerCase()}. Campos: ${campos.length}.`;

    // Desactivar creación hasta definir permisos específicos
    ocultarAgregar();

    // Mostrar únicamente campos no sensibles
    const camposVisibles = campos.filter(campo =>
        !esCampoSensible(campo)
    );

    let registros = [];

    // Dibujar tabla
    function renderizarTabla() {

        const busqueda = bus?.value.trim().toLowerCase() || '';

        const lista = registros.filter(registro =>
            Object.values(registro).some(valor =>
                String(valor ?? '').toLowerCase().includes(busqueda)
            )
        );

        if (lista.length === 0) {

            mostrarMensaje(
                registros.length === 0
                    ? 'No hay registros disponibles en este módulo.'
                    : 'No se encontraron registros con esa búsqueda.'
            );

            return;
        }

        // Identificar clave primaria
        const pk = campos[0];

        contenedor.innerHTML = `
            <table>
                <thead>
                    <tr>
                        ${camposVisibles.map(campo => `
                            <th>${escapar(etiqueta(campo))}</th>
                        `).join('')}

                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    ${lista.map(registro => `
                        <tr>
                            ${camposVisibles.map(campo => `
                                <td>${valorCampo(campo, registro[campo])}</td>
                            `).join('')}

                            <td>
                                <a
                                    class="table-action"
                                    href="/detalle.html?tabla=${encodeURIComponent(tabla)}&id=${encodeURIComponent(registro[pk])}"
                                >
                                    Ver detalle →
                                </a>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // Cargar información desde la API
    async function cargarRegistros() {

        mostrarMensaje('Cargando registros...');

        try {

            registros = await obtenerRegistros(tabla);

            if (!Array.isArray(registros)) {
                throw new Error(
                    'La respuesta de la API no tiene un formato válido.'
                );
            }

            renderizarTabla();

        } catch (error) {

            console.error('Error al cargar el módulo:', error);

            mostrarMensaje(
                error.message || 'No fue posible cargar la información.',
                'error-state'
            );
        }
    }

    // Buscar registros
    if (bus) {
        bus.addEventListener('input', renderizarTabla);
    }

    // Primera carga
    cargarRegistros();
}

