// Funciones con return video - 28
let resultado
function suma(a, b){
    resultado = a + b;
    return resultado;


}
document.writeln(suma(40, 200));// 90
document.writeln("<br>");

function saludar(){
    return "Hola que tal";
}
var mensaje = saludar(0);
document.writeln(mensaje);//Hola que tal


function vercolor(valor){
    valor = parseInt(prompt('ingrese el valor 1/3:  '));
    switch(valor){
        case 1:
            return 'ROJO';
        case 2:
            return 'VERDE';
        case 3:
            return 'AMARILLO';
        default:
            return 'Valor incorrecto';
    }

}
alert(vercolor());

// Las funciones pueden devolver cualquier tipo de dato