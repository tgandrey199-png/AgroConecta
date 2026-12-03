
import { iniciarSesion } from './auth.js';

const form = document.querySelector('#loginForm');
const mensaje = document.querySelector('#mensaje');

if (form) {
    form.addEventListener('submit', async evento => {
        evento.preventDefault();

        if (!form.reportValidity()) return;

        const correo = form.correo.value.trim();
        const contrasena = form.contrasena.value;

        if (!correo || !contrasena) return;

        const boton = form.querySelector('button[type="submit"]');

        try {
            if (boton) boton.disabled = true;

            if (mensaje) {
                mensaje.textContent = 'Verificando credenciales...';
                mensaje.classList.remove('error-state');
            }

            await iniciarSesion(correo, contrasena);

            location.href = 'home.html';

        } catch (error) {
            console.error('Error al iniciar sesión:', error);

            if (mensaje) {
                mensaje.textContent =
                    error.message || 'Correo o contraseña incorrectos.';

                mensaje.classList.add('error-state');
            }

            if (boton) boton.disabled = false;
        }
    });
}
