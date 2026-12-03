
import { esquemas } from './esquemas.js';

import {
    pintarMenu,
    salir,
    nombreBonito,
    escapar
} from './comun.js';

import {
    protegerPagina,
    obtenerUsuario
} from './proteccion.js';

// Verificar que exista una sesión
protegerPagina();

// Configurar menú y botón de salida
pintarMenu();
salir();

// Elementos HTML
const contenedor = document.querySelector('#todosModulos');
const bienvenida = document.querySelector('#bienvenida');

// Mostrar información del usuario
const usuario = obtenerUsuario();

if (bienvenida) {
    bienvenida.textContent = usuario
        ? `Bienvenido, ${usuario.Nombre_usuario || usuario.nombre || usuario.correo || 'usuario'}`
        : 'Bienvenido a AgroVerde';
}

// Mostrar módulos
function mostrarModulos() {

    if (!contenedor) {
        console.error('No se encontró el contenedor de módulos.');
        return;
    }

    const modulos = Object.keys(esquemas);

    if (modulos.length === 0) {
        contenedor.innerHTML = `
            <div class="empty-state">
                No hay módulos disponibles.
            </div>
        `;
        return;
    }

    contenedor.innerHTML = modulos.map(tabla => `
        <a
            class="module-tile"
            href="modulo.html?tabla=${encodeURIComponent(tabla)}"
        >
            <span>${escapar(nombreBonito(tabla))}</span>
            <span>→</span>
        </a>
    `).join('');
}

mostrarModulos();
