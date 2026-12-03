
import { obtenerUsuarios } from './datos.js';

import {
    pintarMenu,
    salir,
    escapar
} from './comun.js';

// Inicializar elementos generales
document.addEventListener('DOMContentLoaded', () => {
    pintarMenu();
    salir();
    iniciarUsuarios();
});

// Obtener elementos HTML
const contenedor = document.querySelector('#tablaUsuarios');
const busqueda = document.querySelector('#busqueda');

let usuarios = [];

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo = 'empty-state') {

    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="${tipo}">
            ${escapar(mensaje)}
        </div>
    `;
}

// Renderizar tabla de usuarios
function renderizarUsuarios() {

    if (!contenedor) return;

    const consulta = busqueda?.value.trim().toLowerCase() || '';

    // Filtrar usuarios
    const lista = usuarios.filter(usuario => {

        const texto = [
            usuario.IDUsuario,
            usuario.Nombre_usuario,
            usuario.Correo,
            usuario.Telefono,
            usuario.Estado_cuenta
        ]
        .map(valor => String(valor ?? ''))
        .join(' ')
        .toLowerCase();

        return texto.includes(consulta);
    });

    // Comprobar resultados
    if (lista.length === 0) {

        mostrarMensaje(
            usuarios.length === 0
                ? 'No hay usuarios registrados.'
                : 'No se encontraron usuarios con esa búsqueda.'
        );

        return;
    }

    // Construir tabla
    contenedor.innerHTML = `
        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Estado</th>
                    <th>Acción</th>
                </tr>
            </thead>

            <tbody>

                ${lista.map(usuario => `
                    <tr>

                        <td>
                            ${escapar(usuario.IDUsuario)}
                        </td>

                        <td>
                            ${escapar(usuario.Nombre_usuario)}
                        </td>

                        <td>
                            ${escapar(usuario.Correo)}
                        </td>

                        <td>
                            ${escapar(usuario.Telefono)}
                        </td>

                        <td>
                            ${escapar(usuario.Estado_cuenta)}
                        </td>

                        <td>
                            <a
                                class="table-action"
                                href="detalle.html?tabla=Usuario&id=${encodeURIComponent(usuario.IDUsuario ?? '')}"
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

// Cargar usuarios desde la API
async function cargarUsuarios() {

    mostrarMensaje('Cargando usuarios...');

    try {

        usuarios = await obtenerUsuarios();

        if (!Array.isArray(usuarios)) {
            throw new Error(
                'La respuesta de la API no tiene un formato válido.'
            );
        }

        renderizarUsuarios();

    } catch (error) {

        console.error('Error al cargar usuarios:', error);

        mostrarMensaje(
            error.message || 'No fue posible cargar los usuarios.',
            'error-state'
        );
    }
}

// Inicializar módulo de usuarios
function iniciarUsuarios() {

    if (!contenedor) {
        console.error('No se encontró el elemento #tablaUsuarios.');
        return;
    }

    // Activar búsqueda
    if (busqueda) {
        busqueda.addEventListener('input', renderizarUsuarios);
    }

    // Primera carga
    cargarUsuarios();
}
