
import {
    protegerPagina,
    usuarioActual,
    obtenerRol
} from './proteccion.js';

import {
    pintarMenu,
    salir,
    nombreBonito,
    escapar
} from './comun.js';

import { esquemas } from './esquemas.js';

// Normalizar nombre del rol
function normalizarRol(rol) {
    return String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
}

// Inicializar panel del administrador
function iniciarPanel() {

    // Comprobar sesión
    if (!protegerPagina()) return;

    // Comprobar rol
    const rol = obtenerRol();

    if (normalizarRol(rol) !== 'administrador') {
        window.location.replace('/home.html');
        return;
    }

    // Obtener usuario
    const usuario = usuarioActual();

    const nombre =
        usuario?.Nombre_usuario ||
        usuario?.nombre_usuario ||
        usuario?.nombre ||
        'Administrador';

    // Obtener elementos HTML
    const bienvenida = document.querySelector('#bienvenida');
    const contenedor = document.querySelector('#todosModulos');

    // Mostrar bienvenida
    if (bienvenida) {
        bienvenida.textContent = `¡Bienvenido, ${nombre}!`;
    }

    // Configurar menú y cierre de sesión
    pintarMenu(Object.keys(esquemas));
    salir();

    if (!contenedor) {
        console.error(
            'No se encontró el contenedor #todosModulos.'
        );
        return;
    }

    // Obtener todos los módulos registrados
    const modulos = Object.keys(esquemas);

    if (modulos.length === 0) {
        contenedor.innerHTML = `
            <div class="empty-state">
                No hay módulos registrados en el sistema.
            </div>
        `;
        return;
    }

    // Mostrar tarjetas de módulos
    contenedor.innerHTML = modulos.map(tabla => `
        <article class="module-card">

            <h3>
                ${escapar(nombreBonito(tabla))}
            </h3>

            <p>
                Administración de registros
            </p>

            <a href="/modulo.html?tabla=${encodeURIComponent(tabla)}">
                Abrir módulo
            </a>

        </article>
    `).join('');
}

// Ejecutar cuando el documento esté listo
document.addEventListener(
    'DOMContentLoaded',
    iniciarPanel
);
