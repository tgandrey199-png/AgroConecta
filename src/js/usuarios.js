
import { esquemas } from './esquemas.js';
import { obtenerRegistro } from './datos.js';
import {
    nombreBonito,
    etiqueta,
    escapar
} from './comun.js';

const parametros = new URLSearchParams(location.search);
const tabla = parametros.get('tabla') || 'Agricultores';
const id = parametros.get('id');

const campos = esquemas[tabla];
const titulo = document.querySelector('#tituloDetalle');
const contenedor = document.querySelector('#contenidoDetalle');
const volver = document.querySelector('#volver');

if (volver) {
    volver.href = tabla === 'Usuario'
        ? 'usuarios.html'
        : `modulo.html?tabla=${encodeURIComponent(tabla)}`;
}

function mostrarMensaje(mensaje, tipo = 'empty-state') {
    contenedor.innerHTML = `<div class="${tipo}">${escapar(mensaje)}</div>`;
}

async function cargarDetalle() {
    if (!titulo || !contenedor) {
        console.error('No se encontraron los elementos del detalle.');
        return;
    }

    if (!campos || !id) {
        titulo.textContent = 'Registro no disponible';
        mostrarMensaje('No se indicó un módulo o identificador válido.');
        return;
    }

    titulo.textContent = nombreBonito(tabla);
    document.title = `AgroVerde | ${nombreBonito(tabla)}`;

    mostrarMensaje('Cargando información...');

    try {
        const registro = await obtenerRegistro(tabla, id);

        if (!registro) {
            mostrarMensaje('Este registro no existe o fue eliminado.');
            return;
        }

        const camposVisibles = campos.filter(campo =>
            !campo.toLowerCase().includes('contraseña')
        );

        contenedor.innerHTML = `
            <div class="detail-grid">
                ${camposVisibles.map(campo => `
                    <div class="detail-item">
                        <small>${escapar(etiqueta(campo))}</small>
                        <b>${escapar(registro[campo] ?? '—')}</b>
                    </div>
                `).join('')}
            </div>

            <div class="form-actions">
                <a class="btn btn-primary"
                   href="formulario.html?tabla=${encodeURIComponent(tabla)}&id=${encodeURIComponent(id)}">
                   Editar registro
                </a>
            </div>
        `;
    } catch (error) {
        console.error('Error al cargar el detalle:', error);
        mostrarMensaje(
            error.message || 'No fue posible cargar el registro.',
            'error-state'
        );
    }
}

cargarDetalle();
