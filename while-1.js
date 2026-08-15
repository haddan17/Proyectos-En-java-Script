//CICLO  WHILE VIDEO 21
/*
let f = 10;

while (f >= 0) {
    document.write("Vuelta no. ",f,'<br>');
    f--;
    
    
}
document.write('FIN DEL BUCLE');
*/

let f = 1;
let suma = 0;
let valor;

while (f <= 5){
    valor = parseInt(prompt('Ingrese  valor: '));
    suma = suma + valor;
    f++;

}
document.write("La suma es: ", suma, '<br>');