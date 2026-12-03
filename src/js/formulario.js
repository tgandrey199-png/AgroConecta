
import { esquemas } from './esquemas.js';

import {
    obtenerRegistro,
    guardarRegistro
} from './datos.js';

import {
    nombreBonito,
    etiqueta,
    escapar
} from './comun.js';

const parametros = new URLSearchParams(location.search);

const tabla = parametros.get('tabla') || 'Agricultores';
const id = parametros.get('id');

const campos = esquemas[tabla];

const form = document.querySelector('#registroForm');
const contenedor = document.querySelector('#camposFormulario');
const titulo = document.querySelector('#tituloFormulario');
const msg = document.querySelector('#mensaje');
const volver = document.querySelector('#volver');
const cancelar = document.querySelector('#cancelar');

const urlVolver = tabla === 'Usuario'
    ? 'usuarios.html'
    : `modulo.html?tabla=${encodeURIComponent(tabla)}`;

// Configurar enlaces de regreso
volver.href = cancelar.href = urlVolver;

// Comprobar que existan los elementos
if (!form || !contenedor || !titulo || !msg) {
    console.error('No se encontraron los elementos del formulario.');
} else if (!campos) {

    titulo.textContent = 'Formulario no disponible';
    contenedor.textContent = 'No existe el módulo solicitado.';
    form.remove();

} else {

    titulo.textContent =
        `${id ? 'Editar' : 'Agregar'} ${nombreBonito(tabla).toLowerCase()}`;

    document.title = `AgroVerde | ${titulo.textContent}`;

    // Identificar el tipo de campo
    function obtenerTipo(campo) {

        if (/fecha/i.test(campo)) return 'date';

        if (/correo/i.test(campo)) return 'email';

        if (/contraseña/i.test(campo)) return 'password';

        if (/telefono|cp|codigo_postal/i.test(campo)) return 'text';

        if (/^ID[A-Z_]/i.test(campo) || /^(Cantidad|Precio|Monto|Importe|Superficie|Duracion|Litros|Temperatura|Humedad|Velocidad|Costo|Calificacion)/i.test(campo)) {
            return 'number';
        }

        return 'text';
    }

    // Identificar campos que deben ser obligatorios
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
                        placeholder="${id ? 'Dejar vacío para conservar la contraseña actual' : 'Ingresa una contraseña'}"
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

    // Cargar información y construir el formulario
    async function iniciarFormulario() {

        try {

            msg.textContent = id
                ? 'Cargando información...'
                : '';

            let registro = {};

            if (id) {
                registro = await obtenerRegistro(tabla, id);

                if (!registro) {
                    throw new Error('No se encontró el registro solicitado.');
                }
            }

            const camposFormulario = campos.filter(
                campo => campo !== campos[0]
            );

            contenedor.innerHTML = camposFormulario
                .map(campo => crearCampo(campo, registro))
                .join('');

            msg.textContent = '';

        } catch (error) {

            console.error(error);

            msg.textContent =
                error.message || 'No se pudo cargar el formulario.';

            form.querySelector('button[type="submit"]')?.setAttribute(
                'disabled',
                'true'
            );
        }
    }

    // Guardar información
    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        if (!form.reportValidity()) return;

        const boton = form.querySelector('button[type="submit"]');

        try {

            msg.textContent = 'Guardando información...';

            if (boton) boton.disabled = true;

            const formulario = new FormData(form);
            const objeto = {};

            for (const [campo, valor] of formulario.entries()) {

                // Al editar, no enviar contraseñas vacías
                if (
                    campo.toLowerCase().includes('contraseña')
                    && id
                    && !valor.trim()
                ) {
                    continue;
                }

                objeto[campo] = valor;
            }

            await guardarRegistro(tabla, objeto, id);

            msg.textContent = 'Registro guardado correctamente.';

            msg.classList.remove('error-state');

            setTimeout(() => {
                location.href = urlVolver;
            }, 1000);

        } catch (error) {

            console.error('Error al guardar:', error);

            msg.textContent =
                error.message || 'No se pudo guardar el registro.';

            msg.classList.add('error-state');

            if (boton) boton.disabled = false;
        }
    });

    iniciarFormulario();
}
