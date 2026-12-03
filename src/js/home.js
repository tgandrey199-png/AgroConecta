
import {
    protegerPagina,
    usuarioActual,
    obtenerRol
} from './proteccion.js';

import {
    salir
} from './comun.js';

const paneles = {
    administrador: '/panels/administrador.html',
    productoragricola: '/panels/productor.html',
    comprador: '/panels/comprador.html',
    supervisor: '/panels/supervisor.html'
};

function normalizarRol(rol) {
    return String(rol || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, '');
}

function iniciarHome() {

    if (!protegerPagina()) return;

    // Configurar cierre de sesión
    salir();

    const usuario = usuarioActual();
    const rol = obtenerRol();

    const bienvenida = document.querySelector('#bienvenida');
    const rolUsuario = document.querySelector('#rolUsuario');
    const avatar = document.querySelector('.avatar');
    const contenedor = document.querySelector('#todosModulos');

    const nombre =
        usuario?.Nombre_usuario ||
        usuario?.nombre_usuario ||
        usuario?.nombre ||
        'usuario';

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

        console.error('Rol no reconocido:', rol);
        return;
    }

    window.location.replace(destino);
}

iniciarHome();
