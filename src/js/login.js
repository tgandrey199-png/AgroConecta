
import { iniciarSesion } from './auth.js';
import { obtenerRegistros } from './datos.js';

// Obtener elementos HTML
const form = document.querySelector('#loginForm');
const mensaje = document.querySelector('#mensaje');
const selectorRol = document.querySelector('#rol');
const botonLogin = document.querySelector('#btnLogin');

// Mostrar mensajes
function mostrarMensaje(texto, tipo = '') {
    if (!mensaje) return;

    mensaje.textContent = texto;

    mensaje.classList.remove(
        'error-state',
        'success-state'
    );

    if (tipo) {
        mensaje.classList.add(tipo);
    }
}

// Cargar roles desde la base de datos
async function cargarRoles() {

    if (!selectorRol) return;

    selectorRol.disabled = true;

    selectorRol.innerHTML = `
        <option value="">Cargando roles...</option>
    `;

    try {

        const roles = await obtenerRegistros('Roles');

        if (!Array.isArray(roles) || roles.length === 0) {
            throw new Error(
                'No hay roles registrados en el sistema.'
            );
        }

        // Limpiar selector
        selectorRol.innerHTML = `
            <option value="">Selecciona tu tipo de cuenta</option>
        `;

        // Agregar roles disponibles
        roles.forEach(rol => {

            const id = rol.IDRol ?? rol.idRol;
            const nombre = rol.Nombre_rol ?? rol.nombre_rol;

            if (
                id === null ||
                id === undefined ||
                !nombre
            ) {
                return;
            }

            const opcion = document.createElement('option');

            opcion.value = id;
            opcion.textContent = nombre;

            selectorRol.appendChild(opcion);
        });

        if (selectorRol.options.length <= 1) {
            throw new Error(
                'No se encontraron roles válidos.'
            );
        }

        selectorRol.disabled = false;

        mostrarMensaje(
            'Selecciona tu tipo de cuenta para continuar.'
        );

    } catch (error) {

        console.error(
            'Error al cargar los roles:',
            error
        );

        selectorRol.innerHTML = `
            <option value="">No se pudieron cargar los roles</option>
        `;

        selectorRol.disabled = true;

        mostrarMensaje(
            error.message || 'No fue posible cargar los roles.',
            'error-state'
        );
    }
}

// Inicializar formulario
async function iniciarLogin() {

    if (!form) {
        console.error(
            'No se encontró el formulario #loginForm.'
        );
        return;
    }

    if (!selectorRol) {
        console.error(
            'No se encontró el selector #rol.'
        );
        return;
    }

    // Cargar roles
    await cargarRoles();

    // Escuchar envío del formulario
    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        // Validar campos HTML
        if (!form.reportValidity()) return;

        // Obtener valores
        const correo = form.elements
            .namedItem('correo')
            ?.value.trim();

        const contrasena = form.elements
            .namedItem('contrasena')
            ?.value;

        const idRol = selectorRol.value;

        // Validar información
        if (!correo || !contrasena || !idRol) {

            mostrarMensaje(
                'Completa todos los campos y selecciona un rol.',
                'error-state'
            );

            return;
        }

        try {

            // Desactivar controles
            if (botonLogin) {
                botonLogin.disabled = true;
                botonLogin.textContent = 'Verificando...';
            }

            selectorRol.disabled = true;

            mostrarMensaje(
                'Verificando tus credenciales...'
            );

            // Autenticar usuario
            await iniciarSesion(
                correo,
                contrasena,
                idRol
            );

            // Redirigir al distribuidor de paneles
            window.location.replace('/home.html');

        } catch (error) {

            console.error(
                'Error al iniciar sesión:',
                error
            );

            mostrarMensaje(
                error.message ||
                'No fue posible iniciar sesión.',
                'error-state'
            );

            // Reactivar controles
            if (botonLogin) {
                botonLogin.disabled = false;
                botonLogin.textContent = 'Entrar al sistema →';
            }

            selectorRol.disabled = false;
        }
    });
}

// Ejecutar cuando el documento esté listo
document.addEventListener(
    'DOMContentLoaded',
    iniciarLogin
);

