
import { obtenerUsuarios } from './datos.js';

import {
    pintarMenu,
    salir,
    escapar
} from './comun.js';

import {
    protegerPagina,
    obtenerRol
} from './proteccion.js';

import {
    tieneAccesoModulo,
    obtenerModulosPermitidos
} from './permisos.js';

// Elementos HTML
const contenedor = document.querySelector('#tablaUsuarios');
const busqueda = document.querySelector('#busqueda');

let usuarios = [];

// Inicializar página
document.addEventListener('DOMContentLoaded', iniciarUsuarios);

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo = 'empty-state') {
    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="${tipo}">
            ${escapar(mensaje)}
        </div>
    `;
}

// Filtrar y mostrar usuarios
function renderizarUsuarios() {
    if (!contenedor) return;

    const consulta = busqueda?.value.trim().toLowerCase() || '';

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

    if (lista.length === 0) {
        mostrarMensaje(
            usuarios.length === 0
                ? 'No hay usuarios registrados.'
                : 'No se encontraron usuarios con esa búsqueda.'
        );
        return;
    }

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
                        <td>${escapar(usuario.IDUsuario)}</td>
                        <td>${escapar(usuario.Nombre_usuario)}</td>
                        <td>${escapar(usuario.Correo)}</td>
                        <td>${escapar(usuario.Telefono)}</td>
                        <td>${escapar(usuario.Estado_cuenta)}</td>
                        <td>
                            <a
                                class="table-action"
                                href="/detalle.html?tabla=Usuario&id=${encodeURIComponent(usuario.IDUsuario ?? '')}"
                            >
                                Ver detalle
                            </a>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Consultar usuarios
async function cargarUsuarios() {
    mostrarMensaje('Cargando usuarios...');

    try {
        const respuesta = await obtenerUsuarios();

        if (!Array.isArray(respuesta)) {
            throw new Error('La API devolvió un formato de datos no válido.');
        }

        usuarios = respuesta;
        renderizarUsuarios();

    } catch (error) {
        console.error('Error al cargar usuarios:', error);

        mostrarMensaje(
            error.message || 'No fue posible cargar los usuarios.',
            'error-state'
        );
    }
}

// Inicializar módulo
function iniciarUsuarios() {
    if (!protegerPagina()) return;

    const rol = obtenerRol();

    pintarMenu(obtenerModulosPermitidos(rol));
    salir();

    if (!contenedor) {
        console.error('No se encontró el elemento #tablaUsuarios.');
        return;
    }

    // Solo el administrador puede consultar este módulo
    if (!tieneAccesoModulo(rol, 'Usuario')) {
        mostrarMensaje(
            'No tienes permiso para consultar los usuarios.',
            'error-state'
        );
        return;
    }

    if (busqueda) {
        busqueda.addEventListener('input', renderizarUsuarios);
    }

    cargarUsuarios();
}
