
import { esquemas } from './esquemas.js';
import { obtenerRegistros } from './datos.js';

import {
    pintarMenu,
    salir,
    tablaActual,
    nombreBonito,
    etiqueta,
    escapar
} from './comun.js';

// Inicializar elementos generales
pintarMenu();
salir();

// Obtener elementos HTML
const tabla = tablaActual();
const campos = esquemas[tabla];

const titulo = document.querySelector('#tituloModulo');
const sub = document.querySelector('#subtituloModulo');
const contenedor = document.querySelector('#contenidoModulo');
const bus = document.querySelector('#busqueda');
const add = document.querySelector('#agregarRegistro');

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo = 'empty-state') {
    contenedor.innerHTML = `
        <div class="${tipo}">
            ${escapar(mensaje)}
        </div>
    `;
}

// Comprobar que existe el módulo
if (!campos) {
    titulo.textContent = 'Módulo no encontrado';
    sub.textContent = 'No se encontró el módulo solicitado.';
    mostrarMensaje('La tabla solicitada no existe en el modelo.');
} else {

    document.title = `AgroVerde | ${nombreBonito(tabla)}`;

    titulo.textContent = nombreBonito(tabla);

    sub.textContent =
        `Administración de ${nombreBonito(tabla).toLowerCase()}. Campos: ${campos.length}.`;

    add.href = `formulario.html?tabla=${encodeURIComponent(tabla)}`;

    // Ocultar campos sensibles
    const camposVisibles = campos.filter(
        campo => !campo.toLowerCase().includes('contraseña')
    );

    let registros = [];

    // Dibujar tabla
    function renderizarTabla() {

        const busqueda = bus.value.trim().toLowerCase();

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
                                <td>${escapar(registro[campo] ?? '')}</td>
                            `).join('')}

                            <td>
                                <a
                                    class="table-action"
                                    href="detalle.html?tabla=${encodeURIComponent(tabla)}&id=${encodeURIComponent(registro[pk])}"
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
                throw new Error('La respuesta de la API no tiene un formato válido.');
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
    bus.addEventListener('input', renderizarTabla);

    // Primera carga
    cargarRegistros();
}
