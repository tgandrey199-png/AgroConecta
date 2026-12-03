
import { iniciarSesion } from './auth.js';

// Obtener elementos HTML
const form = document.querySelector('#loginForm');
const mensaje = document.querySelector('#mensaje');

// Mostrar mensajes
function mostrarMensaje(texto, tipo = '') {

    if (!mensaje) return;

    mensaje.textContent = texto;

    mensaje.classList.remove('error-state');

    if (tipo) {
        mensaje.classList.add(tipo);
    }
}

// Inicializar formulario de inicio de sesión
if (form) {

    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        // Validar campos
        if (!form.reportValidity()) return;

        const correo = form.elements.namedItem('correo')?.value.trim();
        const contrasena = form.elements.namedItem('contrasena')?.value;

        if (!correo || !contrasena) {

            mostrarMensaje(
                'Ingresa tu correo y contraseña.',
                'error-state'
            );

            return;
        }

        const boton = form.querySelector('button[type="submit"]');

        try {

            // Desactivar botón
            if (boton) boton.disabled = true;

            mostrarMensaje('Verificando credenciales...');

            // Autenticar usuario mediante auth.js
            await iniciarSesion(correo, contrasena);

            // Redirigir al panel principal
            location.href = 'home.html';

        } catch (error) {

            console.error('Error al iniciar sesión:', error);

            mostrarMensaje(
                error.message || 'Correo o contraseña incorrectos.',
                'error-state'
            );

            // Reactivar botón
            if (boton) boton.disabled = false;
        }
    });

} else {

    console.error('No se encontró el formulario #loginForm.');
}
