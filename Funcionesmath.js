//Redondear a siguiente numero en decimal .5
var precio = Math.round(399.53);
document.write('Precio redonceado: ', precio);
document.write('<br>');

//Redondear sin importar el decimal pero hacia arriba
var precio = Math.ceil(299.9);
document.write('Precio redondeado: ', precio);
document.write('<br>');

//Redondea el sin importar el decimal pero hacia abajo
var precio = Math.floor(540.9);
document.write('Precio redondeado: ', precio);
document.write('<br>');

//Calcular el seno de un angulo
var seno = Math.sin(45);
document.write('El seno de 45 es: ', seno);
document.write('<br>');

//Calcular el exponencial de un numero
var expo = Math.exp(2);
document.write('El exponencial de 2 es: ', expo);
document.write('<br>');

//Calcular el logaritmo de un numero 
var logaritmo = Math.log(10);
document.write('El logaritmo de 10 es: ', logaritmo);
document.write('<br>'); 

// Calcular el valor absoluto de un numero
var absoluto = Math.abs(-10);
document.write('El valor absoluto de -10 es: ', absoluto);
document.write('<br>');

// Calcular el valor maximo de  una secuencia numerica
var maximo = Math.max(10,50,600,1,8);
document.write('El mayor valor es: ',maximo); //Busca el maximo valor
document.write('<br>');

// Calcular el valor minimo de una secuencia numerica
var menor  = Math.min(10,50,600,1,8);
document.write('El menor valor es: ',menor); //Busca el minimo valor
document.write('<br>');

// Traer en pantalla un valor aleatotrio
var aleatorio = Math.round(Math.random()*10);
document.write('Valor aleatorio: ', aleatorio);
document.write('<br>');

// Raiz cuadrada de un numero
var raiz = Math.sqrt(81);
document.write('La raiz cuadrada de 81 es: ', raiz);
document.write('<br>');

//Exponente de un numero

var exponente = Math.pow(4,2);
document.write('4 elevado a la 2 es: ', exponente);
document.write('<br>');

