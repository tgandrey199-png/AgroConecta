import { obtenerUsuarios } from './datos.js';
import { pintarMenu,salir,escapar } from './comun.js';
pintarMenu();salir();let usuarios=await 
obtenerUsuarios();const cont=document.querySelector('#tablaUsuarios'),bus=document.querySelector('#busqueda');
function render(){const q=bus.value.toLowerCase();
    const lista=usuarios.filter(u=>[u.Nombre_usuario,u.Correo,u.Telefono,u.Estado_cuenta]
        .join(' ').toLowerCase().includes(q));if(!lista.length){cont.innerHTML='<div class="empty-state"><b>No hay usuarios para mostrar</b>Agrega un usuario o cambia tu búsqueda.</div>';
            return;}cont.innerHTML=`<table><thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Estado</th><th>Acción</th></tr></thead><tbody>${lista.
                map(u=>`<tr><td>${escapar(u.IDUsuario)}</td><td>${escapar(u.Nombre_usuario)}</td><td>${
                    escapar(u.Correo)}</td><td>${escapar(u.Telefono)}</td><td>${
                        escapar(u.Estado_cuenta)}</td><td><a class="table-action" href="detalle.html?tabla=Usuario&id=${u.IDUsuario}">Ver detalle →</a></td></tr>`)
                        .join('')}</tbody></table>`;}bus.addEventListener('input',render);render();