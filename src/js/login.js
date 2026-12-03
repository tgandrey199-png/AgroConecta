const form=document.querySelector('#loginForm');
form.addEventListener('submit',e=>{e.preventDefault();
    if(!form.reportValidity())return;const correo=form.correo.value.trim();const pass=form.contrasena.value.trim();
    if(!correo||!pass)return;sessionStorage.setItem('agroverde_usuario',correo);location.href='home.html';});