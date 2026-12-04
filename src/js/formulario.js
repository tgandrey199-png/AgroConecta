
import { esquemas } from './esquemas.js';

import {
    obtenerRegistro,
    guardarRegistro
} from './datos.js';

import {
    nombreBonito,
    etiqueta,
    escapar,
    pintarMenu,
    salir
} from './comun.js';

import {
    protegerPagina,
    obtenerRol
} from './proteccion.js';

import {
    obtenerModulosPermitidos,
    tieneAccesoModulo
} from './permisos.js';

// Obtener parámetros de la URL
const parametros = new URLSearchParams(location.search);

const tabla = parametros.get('tabla') || 'Agricultores';
const id = parametros.get('id');

const campos = esquemas[tabla];

// Obtener elementos HTML
const form = document.querySelector('#registroForm');
const contenedor = document.querySelector('#camposFormulario');
const titulo = document.querySelector('#tituloFormulario');
const msg = document.querySelector('#mensaje');
const volver = document.querySelector('#volver');
const cancelar = document.querySelector('#cancelar');

// Configurar enlaces de regreso
const urlVolver = `/modulo.html?tabla=${encodeURIComponent(tabla)}`;

if (volver) volver.href = urlVolver;
if (cancelar) cancelar.href = urlVolver;

// Mostrar mensajes
function mostrarMensaje(mensaje, tipo = '') {

    if (!msg) return;

    msg.textContent = mensaje;
    msg.classList.remove('error-state');

    if (tipo) {
        msg.classList.add(tipo);
    }
}

// Identificar campos sensibles
function esCampoSensible(campo) {

    const nombre = String(campo || '').toLowerCase();

    return (
        nombre.includes('contraseña') ||
        nombre.includes('contrasena') ||
        nombre.includes('password') ||
        nombre.includes('token')
    );
}

// Identificar el tipo de campo
function obtenerTipo(campo) {

    if (/fecha/i.test(campo)) return 'date';

    if (/correo|email/i.test(campo)) return 'email';

    if (/contraseña|contrasena|password/i.test(campo)) {
        return 'password';
    }

    if (/telefono|cp|codigo_postal/i.test(campo)) {
        return 'text';
    }

    if (
        /^(Cantidad|Precio|Monto|Importe|Superficie|Duracion|Litros|Temperatura|Humedad|Velocidad|Costo|Calificacion)/i.test(campo)
    ) {
        return 'number';
    }

    return 'text';
}

// Identificar campos obligatorios
function esObligatorio(campo) {

    return [
        'Nombre_usuario',
        'Nombre',
        'Nombre_producto',
        'Correo'
    ].includes(campo);
}

// Construir cada campo del formulario
function crearCampo(campo, registro = {}) {

    const valor = registro[campo] ?? '';
    const tipo = obtenerTipo(campo);

    const esContrasena = tipo === 'password';

    const requerido = esObligatorio(campo)
        && !(esContrasena && id);

    const etiquetaCampo = etiqueta(campo);

    if (esContrasena) {

        return `
            <div class="field">

                <label for="f_${campo}">
                    ${escapar(etiquetaCampo)}
                </label>

                <input
                    id="f_${campo}"
                    name="${campo}"
                    type="password"
                    autocomplete="new-password"
                    placeholder="${id
                        ? 'Dejar vacío para conservar la contraseña actual'
                        : 'Ingresa una contraseña'}"
                    ${requerido ? 'required' : ''}
                >

            </div>
        `;
    }

    const esTextoLargo =
        /descripcion|observaciones|justificacion|comentarios/i.test(campo);

    if (esTextoLargo) {

        return `
            <div class="field">

                <label for="f_${campo}">
                    ${escapar(etiquetaCampo)}
                </label>

                <textarea
                    id="f_${campo}"
                    name="${campo}"
                    rows="3"
                    ${requerido ? 'required' : ''}
                >${escapar(valor)}</textarea>

            </div>
        `;
    }

    return `
        <div class="field">

            <label for="f_${campo}">
                ${escapar(etiquetaCampo)}
            </label>

            <input
                id="f_${campo}"
                name="${campo}"
                type="${tipo}"
                value="${escapar(valor)}"
                ${tipo === 'number' ? 'step="any"' : ''}
                ${requerido ? 'required' : ''}
            >

        </div>
    `;
}

// Deshabilitar formulario
function deshabilitarFormulario() {

    if (form) {
        form.querySelectorAll('input, textarea, select, button')
            .forEach(elemento => {
                elemento.disabled = true;
            });
    }
}

// Mostrar acceso restringido
function mostrarAccesoRestringido() {

    if (titulo) {
        titulo.textContent = 'Acceso restringido';
    }

    if (contenedor) {
        contenedor.textContent =
            'Tu tipo de cuenta no tiene permiso para modificar este módulo.';
    }

    mostrarMensaje(
        'La creación y edición están deshabilitadas temporalmente.',
        'error-state'
    );

    deshabilitarFormulario();
}

// Inicializar formulario
async function iniciar() {

    if (!protegerPagina()) return;

    const rol = obtenerRol();

    const modulosPermitidos = obtenerModulosPermitidos(rol);

    pintarMenu(modulosPermitidos);
    salir();

    if (!form || !contenedor || !titulo || !msg) {

        console.error(
            'No se encontraron los elementos del formulario.'
        );

        return;
    }

    if (!campos || !Array.isArray(campos)) {

        titulo.textContent = 'Formulario no disponible';
        contenedor.textContent = 'No existe el módulo solicitado.';

        deshabilitarFormulario();
        return;
    }

    if (!tieneAccesoModulo(rol, tabla)) {

        mostrarAccesoRestringido();
        return;
    }

    // Temporalmente no permitir creación ni edición
    mostrarAccesoRestringido();
}

// Iniciar cuando el documento esté listo
document.addEventListener('DOMContentLoaded', iniciar);

