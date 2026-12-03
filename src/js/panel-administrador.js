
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

// Comprobar sesión
if (!protegerPagina()) {
    throw new Error('No existe una sesión activa');
}

// Comprobar que el usuario sea administrador
const rol = obtenerRol();

const normalizar = texto => String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '');

if (normalizar(rol) !== 'administrador') {
    window.location.replace('/home.html');
} else {
    iniciarPanel();
}

function iniciarPanel() {
    const usuario = usuarioActual();
    const nombre = usuario?.Nombre_usuario ||
                  usuario?.nombre_usuario ||
                  usuario?.nombre ||
                  'Administrador';

    const bienvenida = document.querySelector('#bienvenida');
    const contenedor = document.querySelector('#todosModulos');

    if (bienvenida) {
        bienvenida.textContent = `Bienvenido, ${nombre}`;
    }

    // Mostrar todos los módulos
    pintarMenu(Object.keys(esquemas));
    salir();

    if (!contenedor) return;

    contenedor.innerHTML = Object.keys(esquemas).map(tabla => `
        <article class="module-card">
            <h3>${escapar(nombreBonito(tabla))}</h3>
            <p>Administración de registros</p>
            <a href="/modulo.html?tabla=${encodeURIComponent(tabla)}">
                Abrir módulo
            </a>
        </article>
    `).join('');
}
