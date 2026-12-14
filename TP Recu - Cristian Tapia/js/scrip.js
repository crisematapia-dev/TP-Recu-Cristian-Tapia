const menu = document.getElementById("menu-lateral");
const fondo = document.getElementById("fondo-menu");
const abrir = document.querySelector(".menu-hamburguesa");
const cerrar = document.getElementById("cerrar-menu");
const btnLogin = document.getElementById("btn-login");
const btnRegistro = document.getElementById("btn-registro");
const formularioLogin = document.getElementById("formulario-login");
const formularioRegistro = document.getElementById("formulario-registro");

abrir.onclick = () =>{

    menu.classList.add("activo");
    fondo.classList.add("activo");

}

cerrar.onclick = () =>{

    menu.classList.remove("activo");
    fondo.classList.remove("activo");

}

fondo.onclick = () =>{

    menu.classList.remove("activo");
    fondo.classList.remove("activo");

}

if (btnLogin && btnRegistro && formularioLogin && formularioRegistro) {

    btnLogin.addEventListener("click", function () {

        formularioLogin.style.display = "flex";
        formularioRegistro.style.display = "none";

        btnLogin.classList.add("activo");
        btnRegistro.classList.remove("activo");

    });

    btnRegistro.addEventListener("click", function () {

        formularioLogin.style.display = "none";
        formularioRegistro.style.display = "flex";

        btnLogin.classList.remove("activo");
        btnRegistro.classList.add("activo");

    });

}