//Video 17 - Arreglos en JavaScript

//Declaracion de un arreglo
let numeros = [15,80,650,50,30,-10];
document.write('Elementos: '+ numeros + '<br>');
document.write('Primer elemento: ', numeros[0], '<br>');
numeros[0] = 14; //Modificar elemento
document.write('El primer elmento ha sido modificado:', numeros, '<br>');
document.write('------------------------<br>');

let frutas = ['manzana', 'pera', 'naranja', 'mangos'];
document.write('Elementos: '+ frutas + '<br>');

// Metodos de los arreglos

// Ver cantidad de elementos 
document.write('Cantidad de elementos: ', frutas.length, '<br>'); 
document.write('Cantidad de elementos: ', numeros.length, '<br>'); 

// Saber ultimo elemento de mi arreglo
document.write('Ultimo elemento: ', numeros[numeros.length -1], '<br>');

// Saber ultimo elementos en arrays de tipo texto
document.write('En srting: ', numeros.toString(), '<br>');

// Unir tipos de array 
let letras = ['a','b','c'];
let numeros2 = [1,2,3];
document.write('Alfanumerico: ', letras.concat(numeros2), '<br>');

// Borrar el ultimo elemento de mi array
numeros.pop();
document.write(numeros, '<br>');

// Agregar elemento al final de array
numeros.push(500);
document.write(numeros, '<br>');

// Eliminar el primer elemento del array
numeros.shift();
document.write(numeros, '<br>');

//Insertar elemento al inicio del array
numeros.unshift(1000);
document.write(numeros, '<br>');

// Eliminar elementos de un array en una posicion determinada
numeros.splice(2,3);// (posicion, numero de elementos a eliminar)
document.write(numeros, '<br>');

// Copiar un array
let cantidades = [100,200,500,600,800];
let copia = cantidades.slice(1,4); // Posicion inicial, posicion final (no incluida)
document.write('Array copia: ', copia, '<br>');

// Ordenar alfabeticamente el array
document.write(frutas.sort(), '<br>'); 

// Ver los arrays en reversa
document.write(frutas.reverse(), '<br>');   













