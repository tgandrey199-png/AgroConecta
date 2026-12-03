
import { obtenerUsuarios } from './datos.js';
import {
    pintarMenu,
    salir,
    escapar
} from './comun.js';

pintarMenu();
salir();

const contenedor = document.querySelector('#tablaUsuarios');
const busqueda = document.querySelector('#busqueda');

let usuarios = [];

function mostrarMensaje(mensaje, tipo = 'empty-state') {
    if (!contenedor) return;

    contenedor.innerHTML =
        `<div class="${tipo}">${escapar(mensaje)}</div>`;
}

function renderizarUsuarios() {
    if (!contenedor || !busqueda) return;

    const consulta = busqueda.value.trim().toLowerCase();

    const lista = usuarios.filter(usuario => {
        const texto = [
            usuario.Nombre_usuario,
            usuario.Correo,
            usuario.Telefono,
            usuario.Estado_cuenta
        ].join(' ').toLowerCase();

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
                            <a class="table-action"
                               href="detalle.html?tabla=Usuario&id=${encodeURIComponent(usuario.IDUsuario)}">
                                Ver detalle →
                            </a>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function cargarUsuarios() {
    mostrarMensaje('Cargando usuarios...');

    try {
        usuarios = await obtenerUsuarios();

        if (!Array.isArray(usuarios)) {
            throw new Error('La respuesta de la API no es válida.');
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

if (busqueda) {
    busqueda.addEventListener('input', renderizarUsuarios);
}

cargarUsuarios();
