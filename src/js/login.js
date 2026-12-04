
import { iniciarSesion } from './auth.js';

const form = document.querySelector('#loginForm');
const mensaje = document.querySelector('#mensaje');
const selectorRol = document.querySelector('#rol');
const botonLogin = document.querySelector('#btnLogin');

function mostrarMensaje(texto, tipo = '') {

    if (!mensaje) return;

    mensaje.textContent = texto;

    mensaje.classList.remove('error-state', 'success-state');

    if (tipo) mensaje.classList.add(tipo);
}

async function iniciarLogin() {

    if (!form) return;

    // El rol se obtiene automáticamente desde el backend.
    // Ya no es necesario seleccionarlo.
    if (selectorRol) {
        selectorRol.required = false;
        selectorRol.removeAttribute('required');
        selectorRol.innerHTML =
            '<option value="">El sistema detectará tu rol automáticamente</option>';
        selectorRol.disabled = true;
    }

    form.addEventListener('submit', async evento => {

        evento.preventDefault();

        if (!form.reportValidity()) return;

        const correo = form.elements.namedItem('correo').value.trim();
        const contrasena = form.elements.namedItem('contrasena').value;

        if (!correo || !contrasena) {
            mostrarMensaje('Ingresa tu correo y contraseña.', 'error-state');
            return;
        }

        try {

            if (botonLogin) {
                botonLogin.disabled = true;
                botonLogin.textContent = 'Verificando...';
            }

            mostrarMensaje('Conectando con AgroConecta...');

            // Se envían únicamente correo y contraseña.
            await iniciarSesion(correo, contrasena);

            window.location.replace('/home.html');

        } catch (error) {

            mostrarMensaje(error.message, 'error-state');

            if (botonLogin) {
                botonLogin.disabled = false;
                botonLogin.textContent = 'Entrar al sistema →';
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', iniciarLogin);
