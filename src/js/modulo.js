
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

    // Comprobar sesión
    if (!protegerPagina()) return;

    // Configurar cierre de sesión
    salir();

    // Obtener rol
    const rol = obtenerRol();

    // Obtener módulos permitidos
    const modulosPermitidos = obtenerModulosPermitidos(rol);

    // Crear menú según el rol
    pintarMenu(modulosPermitidos);

    // Iniciar módulo solicitado
    iniciarModulo(rol);

});

// Obtener elementos HTML
function iniciarModulo(rol) {

    const tabla = tablaActual();
    const campos = esquemas[tabla];

    const titulo = document.querySelector('#tituloModulo');
    const sub = document.querySelector('#subtituloModulo');
    const contenedor = document.querySelector('#contenidoModulo');
    const bus = document.querySelector('#busqueda');
    const add = document.querySelector('#agregarRegistro');

    // Comprobar elementos necesarios
    if (!titulo || !sub || !contenedor) {
        console.error('No se encontraron los elementos HTML del módulo.');
        return;
    }

    // Mostrar mensajes
    function mostrarMensaje(mensaje, tipo = 'empty-state') {
        contenedor.innerHTML = `
            <div class="${tipo}">
                ${escapar(mensaje)}
            </div>
        `;
    }

    // Ocultar botón agregar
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

    // Comprobar permisos del usuario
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

    // Configurar botón agregar
    if (add) {
        add.href = `/formulario.html?tabla=${encodeURIComponent(tabla)}`;
        add.style.display = '';
    }

    // Ocultar campos sensibles
    const camposVisibles = campos.filter(campo =>
        !campo.toLowerCase().includes('contraseña') &&
        !campo.toLowerCase().includes('password') &&
        !campo.toLowerCase().includes('token')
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

        // Comprobar si existen registros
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

        // Construir tabla HTML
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


