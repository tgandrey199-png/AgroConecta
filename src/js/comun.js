
import { esquemas } from './esquemas.js';
import { cerrarSesion } from './auth.js';

// Convertir nombres técnicos en nombres legibles
export function nombreBonito(texto) {

    return String(texto || '')
        .replaceAll('_', ' ')
        .replace(/([a-záéíóúñ])([A-ZÁÉÍÓÚÑ])/g, '$1 $2')
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

// Obtener etiquetas de los campos
export function etiqueta(campo) {
    return nombreBonito(campo);
}

// Escapar caracteres para evitar interpretar datos como HTML
export function escapar(valor) {

    return String(valor ?? '—').replace(/[&<>"']/g, caracter => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[caracter]);
}

// Obtener el módulo solicitado en la URL
export function tablaActual() {

    const parametros = new URLSearchParams(location.search);
    const tabla = parametros.get('tabla');

    return tabla && Object.hasOwn(esquemas, tabla)
        ? tabla
        : 'Agricultores';
}

// Crear menú de módulos permitidos
export function pintarMenu(
    modulosPermitidos = Object.keys(esquemas)
) {

    const nav = document.querySelector('#menuModulos');

    if (!nav) {
        console.warn(
            'No se encontró el elemento #menuModulos.'
        );
        return;
    }

    const moduloActual = tablaActual();

    // Validar módulos y eliminar duplicados
    const modulos = [...new Set(modulosPermitidos)].filter(tabla =>
        typeof tabla === 'string' &&
        Object.hasOwn(esquemas, tabla)
    );

    // Mostrar mensaje si no hay módulos
    if (modulos.length === 0) {

        nav.innerHTML = `
            <p class="empty-state">
                No hay módulos disponibles.
            </p>
        `;

        return;
    }

    // Construir menú lateral
    nav.innerHTML = modulos.map(tabla => {

        const activo = tabla === moduloActual;

        return `
            <a
                class="side-link"
                href="/modulo.html?tabla=${encodeURIComponent(tabla)}"
                ${activo ? 'aria-current="page"' : ''}
            >
                <span aria-hidden="true">▸</span>
                <span>${escapar(nombreBonito(tabla))}</span>
            </a>
        `;
    }).join('');
}

// Configurar cierre de sesión
export function salir() {

    const boton = document.querySelector('#salir');

    if (!boton) return;

    // Evitar registrar varias veces el mismo evento
    if (boton.dataset.eventoRegistrado === 'true') {
        return;
    }

    boton.dataset.eventoRegistrado = 'true';

    boton.addEventListener('click', evento => {

        evento.preventDefault();

        // Eliminar token y datos locales del usuario
        cerrarSesion();

        // Regresar al inicio de sesión
        window.location.replace('/login.html');
    });
}

// Mostrar valores de los registros
export function valorCampo(campo, valor) {

    if (
        valor === null ||
        valor === undefined ||
        valor === ''
    ) {
        return '—';
    }

    return escapar(valor);
}
