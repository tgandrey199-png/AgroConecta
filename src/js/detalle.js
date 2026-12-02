import { esquemas } from './esquemas.js';
import { obtenerRegistro } from './datos.js';
import { nombreBonito,etiqueta,escapar } from 
'./comun.js';const p=new URLSearchParams(location.search),tabla=p.get('tabla')||'Agricultores',id=p.get('id'),
campos=esquemas[tabla],titulo=document.querySelector('#tituloDetalle'),
cont=document.querySelector('#contenidoDetalle'),
volver=document.querySelector('#volver');volver.href=tabla==='Usuario'?'usuarios.html':`modulo.html?tabla=${encodeURIComponent(tabla)}`;
if(!campos||!id){titulo.textContent='Registro no disponible';cont.innerHTML=
    '<div class="empty-state">No se indicó un módulo o identificador válido.</div>'
    ;}else{titulo.textContent=nombreBonito(tabla);const r=await 
        obtenerRegistro(tabla,id);if(!r){cont.innerHTML=
            '<div class="empty-state"><b>Este registro no existe</b>Puede que haya sido eliminado o que el enlace sea incorrecto.</div>';
        }else{cont.innerHTML=`<div class="detail-grid">${campos.filter(c=>c!=='Contraseña')
            .map(c=>`<div class="detail-item"><small>${escapar(etiqueta(c))}</small>
            <b>${escapar(r[c])}</b></div>`).join('')}</div><div class="form-actions">
            <a class="btn btn-primary" href="formulario.html?tabla=${encodeURIComponent(tabla)}&id=${encodeURIComponent(id)}">Editar registro</a></div>`;}}