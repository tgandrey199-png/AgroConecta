
import { esquemas } from './esquemas.js';
import { cerrarSesion } from './auth.js';

// Convertir nombres técnicos en nombres legibles
export function nombreBonito(texto) {
    return String(texto || '')
        .replaceAll('_', ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

// Obtener etiquetas de los campos
export function etiqueta(campo) {
    return nombreBonito(campo);
}

// Evitar que los datos se interpreten como HTML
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
    const tabla = new URLSearchParams(location.search).get('tabla');

    return tabla && Object.hasOwn(esquemas, tabla)
        ? tabla
        : 'Agricultores';
}

// Crear menú de módulos permitidos
export function pintarMenu(modulosPermitidos = Object.keys(esquemas)) {
    const nav = document.querySelector('#menuModulos');

    if (!nav) return;

    const moduloActual = tablaActual();

    // Comprobar que los módulos existan en el esquema
    const modulos = modulosPermitidos.filter(tabla =>
        typeof tabla === 'string' &&
        Object.hasOwn(esquemas, tabla)
    );

    if (modulos.length === 0) {
        nav.innerHTML = `
            <p class="empty-state">
                No hay módulos disponibles.
            </p>
        `;
        return;
    }

    nav.innerHTML = modulos.map(tabla => `
        <a
            class="side-link"
            href="/modulo.html?tabla=${encodeURIComponent(tabla)}"
            ${tabla === moduloActual ? 'aria-current="page"' : ''}
        >
            ▸ <span>${escapar(nombreBonito(tabla))}</span>
        </a>
    `).join('');
}

// Cerrar sesión y eliminar los datos de acceso
export function salir() {
    const boton = document.querySelector('#salir');

    if (!boton) return;

    boton.addEventListener('click', evento => {
        evento.preventDefault();
        cerrarSesion();
    });
}

// Mostrar valores de los registros
export function valorCampo(campo, valor) {
    if (valor === null || valor === undefined || valor === '') {
        return '—';
    }

    return escapar(valor);
}

