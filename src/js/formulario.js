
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
const urlVolver = tabla === 'Usuario'
    ? '/usuarios.html'
    : `/modulo.html?tabla=${encodeURIComponent(tabla)}`;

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

    const nombre = campo.toLowerCase();

    return (
        nombre.includes('contraseña') ||
        nombre.includes('password') ||
        nombre.includes('token')
    );
}

// Identificar el tipo de campo
function obtenerTipo(campo) {

    if (/fecha/i.test(campo)) return 'date';

    if (/correo|email/i.test(campo)) return 'email';

    if (/contraseña|password/i.test(campo)) return 'password';

    if (/telefono|cp|codigo_postal/i.test(campo)) return 'text';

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

    // Campo de contraseña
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

    // Campo de texto largo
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

    // Campos normales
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
        'No tienes autorización para realizar esta operación.',
        'error-state'
    );

    deshabilitarFormulario();
}

// Inicializar formulario
async function iniciar() {

    // Comprobar sesión
    if (!protegerPagina()) return;

    // Obtener rol
    const rol = obtenerRol();

    // Obtener módulos permitidos
    const modulosPermitidos = obtenerModulosPermitidos(rol);

    // Configurar menú y cierre de sesión
    pintarMenu(modulosPermitidos);
    salir();

    if (!form || !contenedor || !titulo || !msg) {

        console.error(
            'No se encontraron los elementos del formulario.'
        );

        return;
    }

    // Comprobar que el módulo exista
    if (!campos || !Array.isArray(campos)) {

        titulo.textContent = 'Formulario no disponible';
        contenedor.textContent = 'No existe el módulo solicitado.';

        deshabilitarFormulario();
        return;
    }

    // Comprobar permisos del usuario
    if (!tieneAccesoModulo(rol, tabla)) {

        mostrarAccesoRestringido();
        return;
    }

    // Configurar título
    titulo.textContent =
        `${id ? 'Editar' : 'Agregar'} ${nombreBonito(tabla).toLowerCase()}`;

    document.title = `AgroVerde | ${titulo.textContent}`;

    // Cargar información y construir formulario
    await iniciarFormulario();

    // Configurar evento de guardado
    configurarGuardado();
}

// Cargar información y construir formulario
async function iniciarFormulario() {

    try {

        mostrarMensaje(id ? 'Cargando información...' : '');

        let registro = {};

        // Consultar registro si se está editando
        if (id) {

            registro = await obtenerRegistro(tabla, id);

            if (!registro) {
                throw new Error(
                    'No se encontró el registro solicitado.'
                );
            }
        }

        // No permitir modificar la clave primaria
        // ni mostrar campos sensibles
        const camposFormulario = campos.filter(
            campo =>
                campo !== campos[0] &&
                !esCampoSensible(campo)
        );

        contenedor.innerHTML = camposFormulario
            .map(campo => crearCampo(campo, registro))
            .join('');

        mostrarMensaje('');

    } catch (error) {

        console.error('Error al cargar formulario:', error);

        mostrarMensaje(
            error.message || 'No se pudo cargar el formulario.',
            'error-state'
        );

        deshabilitarFormulario();
    }
}

// Configurar guardado
function configurarGuardado() {

    if (!form) return;

    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        if (!form.reportValidity()) return;

        const boton = form.querySelector('button[type="submit"]');

        try {

            mostrarMensaje('Guardando información...');

            if (boton) boton.disabled = true;

            const formulario = new FormData(form);
            const objeto = {};

            for (const [campo, valor] of formulario.entries()) {

                // No enviar contraseñas vacías al editar
                if (
                    /contraseña|password/i.test(campo) &&
                    id &&
                    !valor.trim()
                ) {
                    continue;
                }

                objeto[campo] = valor;
            }

            // Enviar información a la API
            await guardarRegistro(tabla, objeto, id);

            mostrarMensaje('Registro guardado correctamente.');

            setTimeout(() => {
                location.href = urlVolver;
            }, 1000);

        } catch (error) {

            console.error('Error al guardar:', error);

            mostrarMensaje(
                error.message || 'No se pudo guardar el registro.',
                'error-state'
            );

            if (boton) boton.disabled = false;
        }
    });
}

// Iniciar cuando el documento esté listo
document.addEventListener('DOMContentLoaded', iniciar);

