import { esquemas } 
from './esquemas.js';
import { pintarMenu,salir,nombreBonito,escapar } 
from './comun.js';pintarMenu();salir();
const cont=document.querySelector('#todosModulos');cont.innerHTML=Object.keys(esquemas).map(t=>
    `<a class="module-tile" href="modulo.html?tabla=${encodeURIComponent(t)}">
    <span>${escapar(nombreBonito(t))}</span><span>→</span></a>`).join('');