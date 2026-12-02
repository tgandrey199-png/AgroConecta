import { esquemas } from './esquemas.js';
export function nombreBonito(t){return (t||'').replaceAll('_',' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/\b\w/g,c=>c.toUpperCase());}
export function etiqueta(c){return nombreBonito(c);}
export function escapar(v){return String(v??'—').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
export function tablaActual(){return new URLSearchParams(location.search).get('tabla')||'Agricultores';}
export function pintarMenu(){const nav=document.querySelector('#menuModulos');if(!nav)return;nav.innerHTML=Object.keys(esquemas).map(t=>
    `<a class="side-link" href="modulo.html?tabla=${encodeURIComponent(t)}">▸ <span>${escapar(nombreBonito(t))}</span></a>`).join('');}
export function salir(){document.querySelector('#salir')?.addEventListener('click',()=>{location.href='login.html';});}
export function valorCampo(c,v){if(v===null||v===undefined||v==='')return '—';return escapar(v);}
