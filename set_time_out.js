let elementoSegundos = document.getElementById("tiempoelegido").value;
let elementotextoAlarma = document.getElementById("textoalarma");
let elementoSonidoAlarma = document.getElementById("audioalarma");

function comenzarTiempo(){
    setTimeout(tiempocumplido, 1000 * elementoSegundos);//Temporizador 

}
function tiempocumplido(){
    elementotextoAlarma.style.color = "blue";
    elementoSonidoAlarma.play();
}//Video 47

function comenzarReloj(){
    setInterval(tictac, 1000);

}
function tictac(){
    let tiempoActual = new Date();
    let hora = tiempoActual.getHours();
    let minutos = String(tiempoActual.getMinutes()).padStart(2,'0');
    let seg = String(tiempoActual.getSeconds()).padStart(2,'0');

    let textoHora = (hora + ':' + minutos + ':' + seg);
    elementotextoAlarma.textContent = textoHora;
}