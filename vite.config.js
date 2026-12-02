import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: { rollupOptions: { input: ['index.html','login.html','home.html','usuarios.html',
    'modulo.html','detalle.html','formulario.html'] } }
});
