/*let boton = document.getElementById("Boton1");  
let div = document.getElementById("div1");
let enlace = document.getElementById("enlace1");

function bloqueo_enlace(event){
    event.preventDefault();
    alert("El enlace ha sido bloqueado");
}
function mostrarmensaje(event){
    alert(event.target);//target es el elemento que disparo el evento
    alert(event.currentTarget);//current target es el elemento al que se le asigno el evento
}

video 63


div1.addEventListener("click",mostrarmensaje);
enlace.addEventListener("click",bloqueo_enlace);*/

/*Video 64

let texto1 = document.getElementById("mitexto");
//keyCode para bloquear las teclas que no quieres que el usuario presione
function verifica_numero(event){
    if(event.keyCode < 48 || event.keyCode > 57){
        event.preventDefault();

    };
};
texto1.addEventListener('keydown',verifica_numero);

texto1.addEventListener('keyup',function(event){// keyup se activa cuando se suelta la tecla
    console.log('Entrada del usuario: '+  event.target.value);

})

texto1.addEventListener('keypress',function(event){// keypress se activa cuando se presiona la tecla
    console.log('CAracter ingresado: '+event.key);

})*/

/*
// EVENTOS DE MOUSE EN PAGINAS WEB VIDEO NUMERO 65

let menu = document.getElementById("mimenu");
let boton = document.getElementById("miboton");

boton.addEventListener('mouseover', function(){
    menu.style.display = 'block';// Escuchador evento del boton al darle click ejecuta una funcion para mostrar la lista

});

boton.addEventListener('mouseout', function(){ // Realiza una funcionalidad cuando se quite el raton del boton
    menu.style.display = 'none';

});

boton.addEventListener('mouseout', function(){ 
    menu.style.display = 'none';

});

document.addEventListener('mousemove', function(event){
        console.log('Posicion X: '+ event.clientX + '-' + 'Posicion Y: '+event.clientY);
});*/

/*
//EVENTOS EN TIEMPO REAL VIDEO NUMERO 66 permiten actualizar el sitio web sin cargar la ventana
let socket = new WebSocket('ws://localhost:8080');
let mensajeingresado = document.getElementById('mensajeIngresado');
let botonenviar = document.getElementById('botonenviar');

function mostrarMensajes(contenido){
    let contenedorMensajes = document.getElementById('mensajeschat');
    let elementoMensaje =  document.createElement('p');
    elementoMensaje.innerText = contenido;
    contenedorMensajes.appendChild(elementoMensaje);
}
botonenviar.onclick = function(){
    let mensaje = mensajeingresado.value;
    mostrarMensajes(mensaje);
    socket.send(mensaje);
    
};
socket.onmessage = function(event){
    let mensaje = event.data;
    mostrarMensajes(mensaje);
}
*/

/* 
//Video 67
let audio = document.getElementById('audio');
let listacanciones = document.getElementById('Listacanciones');

listacanciones.addEventListener('change', cambiarCancion);
function cambiarCancion(){
    let cancionElegida  = listacanciones.value;
    audio.src = cancionElegida;
    audio.onplay();
    let eventio = new CustomEvent('CambioDeCancion');
    audio.dispatchEvent(evento);
}
audio.addEventListener('CambioDeCancion', MostrarCancion());

function MostrarCancion(){
    console.log('Cancion Actual:'+ listacanciones.value);

}
*/
