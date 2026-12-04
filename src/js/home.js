
import {
    protegerPagina,
    usuarioActual,
    obtenerRol
} from './proteccion.js';

import {
    salir
} from './comun.js';

// Panel correspondiente a cada rol
const paneles = {
    administrador: '/panels/administrador.html',
    productoragricola: '/panels/productor.html',
    comprador: '/panels/comprador.html'
};

// Normalizar el nombre del rol
function normalizarRol(rol) {
    return String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
}

// Inicializar página principal
function iniciarHome() {

    if (!protegerPagina()) return;

    salir();

    const usuario = usuarioActual();
    const rol = obtenerRol();

    const bienvenida = document.querySelector('#bienvenida');
    const rolUsuario = document.querySelector('#rolUsuario');
    const avatar = document.querySelector('.avatar');
    const contenedor = document.querySelector('#todosModulos');

    const nombre =
        usuario?.name ||
        usuario?.nombre ||
        usuario?.Nombre_usuario ||
        usuario?.nombre_usuario ||
        'Usuario';

    if (bienvenida) {
        bienvenida.textContent = `¡Bienvenido, ${nombre}!`;
    }

    if (rolUsuario) {
        rolUsuario.textContent = rol || 'Rol no identificado';
    }

    if (avatar) {
        avatar.textContent = nombre.charAt(0).toUpperCase();
    }

    const rolNormalizado = normalizarRol(rol);
    const destino = paneles[rolNormalizado];

    if (!destino) {

        if (contenedor) {
            contenedor.innerHTML = `
                <div class="empty-state">
                    No tienes un panel asignado.
                    Contacta con el administrador.
                </div>
            `;
        }

        console.error('No se encontró un panel para el rol:', rol);
        return;
    }

    window.location.replace(destino);
}

document.addEventListener('DOMContentLoaded', iniciarHome);
