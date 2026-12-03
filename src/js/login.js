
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
    mensaje.classList.remove('error-state');

    if (tipo) {
        mensaje.classList.add(tipo);
    }
}

// Cargar roles desde la base de datos
async function cargarRoles() {
    if (!selectorRol) return;

    try {
        selectorRol.disabled = true;

        selectorRol.innerHTML = `
            <option value="">Cargando roles...</option>
        `;

        const roles = await obtenerRegistros('Roles');

        selectorRol.innerHTML = `
            <option value="">Selecciona tu tipo de cuenta</option>
        `;

        if (!Array.isArray(roles) || roles.length === 0) {
            throw new Error('No hay roles registrados en el sistema.');
        }

        roles.forEach(rol => {
            const id = rol.IDRol;
            const nombre = rol.Nombre_rol;

            if (id === null || id === undefined || !nombre) {
                return;
            }

            const opcion = document.createElement('option');

            opcion.value = id;
            opcion.textContent = nombre;

            selectorRol.appendChild(opcion);
        });

        if (selectorRol.options.length <= 1) {
            throw new Error('No se encontraron roles válidos.');
        }

        selectorRol.disabled = false;

        mostrarMensaje('Selecciona tu tipo de cuenta para continuar.');

    } catch (error) {
        console.error('Error al cargar los roles:', error);

        selectorRol.innerHTML = `
            <option value="">No se pudieron cargar los roles</option>
        `;

        mostrarMensaje(
            error.message || 'No fue posible cargar los roles.',
            'error-state'
        );
    }
}

// Inicializar formulario
if (form) {

    // Cargar los roles al abrir el login
    cargarRoles();

    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        if (!form.reportValidity()) return;

        const correo = form.elements.namedItem('correo')?.value.trim();
        const contrasena = form.elements.namedItem('contrasena')?.value;
        const idRol = selectorRol?.value;

        // Validar los campos
        if (!correo || !contrasena || !idRol) {
            mostrarMensaje(
                'Completa todos los campos y selecciona un rol.',
                'error-state'
            );

            return;
        }

        try {

            // Desactivar botón durante la autenticación
            if (botonLogin) {
                botonLogin.disabled = true;
                botonLogin.textContent = 'Verificando...';
            }

            mostrarMensaje('Verificando tus credenciales...');

            // Iniciar sesión con el rol seleccionado
            await iniciarSesion(
                correo,
                contrasena,
                idRol
            );

            // Redirigir al distribuidor de paneles
            window.location.replace('home.html');

        } catch (error) {

            console.error('Error al iniciar sesión:', error);

            mostrarMensaje(
                error.message || 'No fue posible iniciar sesión.',
                'error-state'
            );

            // Reactivar botón
            if (botonLogin) {
                botonLogin.disabled = false;
                botonLogin.textContent = 'Entrar al sistema →';
            }
        }
    });

} else {
    console.error('No se encontró el formulario #loginForm.');
}
