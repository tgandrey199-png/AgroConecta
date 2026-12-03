import { esquemas } 
from './esquemas.js';
import { obtenerRegistro,guardarRegistro } 
from './datos.js';
import { nombreBonito,etiqueta,escapar } 
from './comun.js';const p=new URLSearchParams(location.search),
tabla=p.get('tabla')||'Agricultores',id=p.get('id'),
campos=esquemas[tabla],
form=document.querySelector('#registroForm'),
contenedor=document.querySelector('#camposFormulario'),
titulo=document.querySelector('#tituloFormulario'),msg=document.querySelector('#mensaje'),
volver=document.querySelector('#volver'),
cancelar=document.querySelector('#cancelar');
const urlVolver=tabla==='Usuario'?'usuarios.html':
`modulo.html?tabla=${encodeURIComponent(tabla)}`;
volver.href=cancelar.href=urlVolver;if(!campos)
    {titulo.textContent='Formulario no disponible';
        contenedor.textContent='No existe el módulo solicitado.';form.remove();}
        else{titulo.textContent=(id?'Editar ':'Agregar ')+nombreBonito(tabla).toLowerCase();
            let registro=id?await obtenerRegistro(tabla,id):{};
            if(id&&!registro){form.innerHTML='<div class="empty-state">El registro que intentas editar no existe.</div>';}
            else{contenedor.innerHTML=campos.filter(c=>c!==campos[0]).map(c=>{const val=registro?.[c]??'';
                const tipo=/fecha/i.test(c)?'date':/correo/i.test(c)?'email':/contraseña/i.test(c)?'password':/telefono|cp|codigo_postal/
                i.test(c)?'text':/descripcion|observaciones|justificacion/
                i.test(c)?'textarea':'text';
                return `<div class="field"><label for="f_${c}">${escapar(etiqueta(c))}
                </label>${tipo==='textarea'?`<textarea id="f_${c}" name="${c}" rows="3">${escapar(val)}
                </textarea>`:`<input id="f_${c}" name="${c}" type="${tipo}" value="${escapar(val)}" ${c==='Correo'?'':' '} ${c==='Nombre_usuario'||c==='Nombre'||c==='Nombre_producto'?'required':''}>`}
                </div>`;}).join('');form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())
                    return;const fd=new FormData(form),obj={};
                    for(const [k,v] of fd.entries())obj[k]=v;
                    try{await guardarRegistro(tabla,obj,id);msg.textContent='Registro guardado correctamente. (Los datos de esta maqueta viven en memoria.)';
                        setTimeout(()=>location.href=urlVolver,700);}catch(err){msg.textContent=err.message;}});}}