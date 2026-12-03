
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

import { obtenerModulosPermitidos } from './permisos.js';

if (!protegerPagina()) {
    throw new Error('No existe una sesión activa');
}

function normalizarRol(texto) {
    return String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
}

const rol = obtenerRol();

if (normalizarRol(rol) !== 'comprador') {
    window.location.replace('/home.html');
} else {
    iniciarPanel();
}

function iniciarPanel() {
    const usuario = usuarioActual();

    const nombre = usuario?.Nombre_usuario ||
                   usuario?.nombre_usuario ||
                   usuario?.nombre ||
                   'Comprador';

    const bienvenida = document.querySelector('#bienvenida');
    const contenedor = document.querySelector('#todosModulos');

    if (bienvenida) {
        bienvenida.textContent = `Bienvenido, ${nombre}`;
    }

    const modulos = obtenerModulosPermitidos(rol);

    pintarMenu(modulos);
    salir();

    if (!contenedor) return;

    contenedor.innerHTML = modulos.map(tabla => `
        <article class="module-card">
            <h3>${escapar(nombreBonito(tabla))}</h3>
            <p>Consulta y gestión de información comercial</p>
            <a href="/modulo.html?tabla=${encodeURIComponent(tabla)}">
                Abrir módulo
            </a>
        </article>
    `).join('');
}
