
import { esquemas } from './esquemas.js';

import {
    pintarMenu,
    salir,
    nombreBonito,
    escapar
} from './comun.js';

import {
    protegerPagina,
    usuarioActual
} from './proteccion.js';

// Verificar que exista una sesión
protegerPagina();

// Configurar menú y botón de salida
pintarMenu();
salir();

// Obtener elementos HTML
const contenedor = document.querySelector('#todosModulos');
const bienvenida = document.querySelector('#bienvenida');

// Mostrar información del usuario
const usuario = usuarioActual();

if (bienvenida) {

    const nombreUsuario = usuario
        ? usuario.Nombre_usuario ||
          usuario.nombre ||
          usuario.correo ||
          'usuario'
        : null;

    bienvenida.textContent = nombreUsuario
        ? `Bienvenido, ${nombreUsuario}`
        : 'Bienvenido a AgroVerde';
}

// Mostrar módulos disponibles
function mostrarModulos() {

    if (!contenedor) {
        console.error('No se encontró el contenedor de módulos.');
        return;
    }

    const modulos = Object.keys(esquemas);

    // Comprobar que existan módulos
    if (modulos.length === 0) {

        contenedor.innerHTML = `
            <div class="empty-state">
                No hay módulos disponibles.
            </div>
        `;

        return;
    }

    // Construir tarjetas de módulos
    contenedor.innerHTML = modulos.map(tabla => `
        <a
            class="module-tile"
            href="modulo.html?tabla=${encodeURIComponent(tabla)}"
        >
            <span>
                ${escapar(nombreBonito(tabla))}
            </span>

            <span>→</span>
        </a>
    `).join('');
}

// Inicializar panel principal
mostrarModulos();
