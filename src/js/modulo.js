import { esquemas } 
from './esquemas.js';
import { obtenerRegistros } 
from './datos.js';
import { pintarMenu,salir,tablaActual,nombreBonito,etiqueta,escapar } 
from './comun.js';pintarMenu();salir();
const tabla=tablaActual(),
campos=esquemas[tabla],titulo=document.querySelector('#tituloModulo'),
sub=document.querySelector('#subtituloModulo'),
contenedor=document.querySelector('#contenidoModulo'),
bus=document.querySelector('#busqueda'),
add=document.querySelector('#agregarRegistro');
if(!campos){titulo.textContent='Módulo no encontrado';contenedor.innerHTML=
    '<div class="empty-state">La tabla solicitada no existe en el modelo.</div>';}
    else{document.title=`AgroVerde | ${nombreBonito(tabla)}`;
    titulo.textContent=nombreBonito(tabla);
    sub.textContent=`Administración de ${nombreBonito(tabla).toLowerCase()}. Campos: ${campos.length}.`;
    add.href=`formulario.html?tabla=${encodeURIComponent(tabla)}`;
    const registros=await obtenerRegistros(tabla);
    function render(){const q=bus.value.toLowerCase();
        const lista=registros.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));
        if(!lista.length){contenedor.innerHTML='<div class="empty-state"><b>No hay registros disponibles</b>Cuando existan datos, aparecerán en esta tabla.</div>';
            return;}const pk=campos[0];contenedor.innerHTML=`<table><thead>
            <tr>${campos.filter(c=>c!=='Contraseña').map(c=>`<th>${escapar(etiqueta(c))}</th>`).
            join('')}<th>Acciones</th></tr></thead>
            <tbody>${lista.map(r=>`<tr>${campos.filter(c=>c!=='Contraseña').map(c=>`<td>${escapar(r[c])}
            </td>`).join('')}<td><a class="table-action" href="detalle.html?tabla=${encodeURIComponent(tabla)}
            &id=${encodeURIComponent(r[pk])}">Ver detalle →</a></td></tr>`).join('')}
            </tbody></table>`;}bus.addEventListener('input',render);render();}