//Video 24 - Ciclo for in
//Sirve para recorrer las propiedades de un objeto

/*let palabra= 'JavaScript';

palabra = ['J','a','v','a','S','c','r','i','p','t'];


for(let f in palabra){
    document.write(palabra[f]);
    document.write('<br>');
}*/

let palabra = 'murcielago';
let vocal = 0;

for (let f in palabra){
    if(palabra[f] == 'a' || palabra[f] == 'e' || palabra[f] == 'i' || palabra[f] == 'o' || palabra[f] == 'u'){
        vocal++;

    }
}
document.write('Cantidad de vocales: ', vocal, '<br>');