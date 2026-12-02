# AgroVerde

Sistema de gestión agrícola para administrar usuarios, agricultores, terrenos, cultivos, productos, inventario, pedidos y las demás tablas del modelo de datos.

## Pantallas
- `index.html`: portada.
- `login.html`: inicio de sesión de demostración.
- `home.html`: dashboard con acceso a los módulos.
- `usuarios.html`: listado de usuarios.
- `modulo.html?tabla=NombreTabla`: listado dinámico de cada tabla.
- `detalle.html?tabla=NombreTabla&id=1`: detalle de un registro.
- `formulario.html?tabla=NombreTabla`: formulario para agregar o editar.

## Ejecutar
```bash
npm install
npm run dev
```
Para compilar:
```bash
npm run build
```

## Datos
Los arreglos de objetos y funciones asíncronas están en `src/js/datos.js`. Los nombres de tablas y atributos se encuentran en `src/js/esquemas.js`.

## Nota
Es una maqueta de frontend: los datos de ejemplo se conservan en memoria mientras la página está abierta y se reinician al recargar. El login solo valida que se completen los campos; todavía no autentica contra una API.
