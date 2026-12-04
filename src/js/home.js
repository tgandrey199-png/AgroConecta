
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
    comprador: '/panels/comprador.html',
    supervisor: '/panels/supervisor.html'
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

    // Verificar que exista una sesión
    if (!protegerPagina()) return;

    // Configurar botón de cierre de sesión
    salir();

    // Obtener información del usuario
    const usuario = usuarioActual();
    const rol = obtenerRol();

    // Obtener elementos HTML
    const bienvenida = document.querySelector('#bienvenida');
    const rolUsuario = document.querySelector('#rolUsuario');
    const avatar = document.querySelector('.avatar');
    const contenedor = document.querySelector('#todosModulos');

    // Obtener nombre del usuario
    const nombre =
        usuario?.name ||
        usuario?.nombre ||
        usuario?.Nombre_usuario ||
        usuario?.nombre_usuario ||
        'Usuario';

    // Mostrar bienvenida
    if (bienvenida) {
        bienvenida.textContent = `¡Bienvenido, ${nombre}!`;
    }

    // Mostrar rol
    if (rolUsuario) {
        rolUsuario.textContent = rol || 'Rol no identificado';
    }

    // Mostrar inicial del usuario
    if (avatar) {
        avatar.textContent = nombre.charAt(0).toUpperCase();
    }

    // Normalizar rol
    const rolNormalizado = normalizarRol(rol);

    // Buscar panel correspondiente
    const destino = paneles[rolNormalizado];

    // Validar que el usuario tenga un panel asignado
    if (!destino) {

        if (contenedor) {
            contenedor.innerHTML = `
                <div class="empty-state">
                    No tienes un panel asignado.
                    Contacta con el administrador.
                </div>
            `;
        }

        console.error(
            'No se encontró un panel para el rol:',
            rol
        );

        return;
    }

    // Redirigir al panel correspondiente
    window.location.replace(destino);
}

// Ejecutar cuando el documento esté listo
document.addEventListener('DOMContentLoaded', iniciarHome);
