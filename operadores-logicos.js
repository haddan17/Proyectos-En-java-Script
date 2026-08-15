// Operador && (Y)
/*let continente, edad;
continente = prompt('INGRESE UN CONTINENTE...');
edad = prompt('INGRESE SU EDAD...');

if (continente == 'America ' && edad >=18) {
    document.write('Eres un adulto americano');
    
}else{
    document.write('o no eres adulto, o no eres americano');
}*/

let dia, mes , anio;
dia = prompt('INGRESE EL DIA...');
mes= prompt('INGRESE MES...');
anio = prompt('INGRESE EL ANIO');

if (mes == 1 || mes == 2 || mes == 3) {
    document.write('Pertenece al primer trimestre');
    
}else{
    document.write("No pertenece al primer trimestre");
}
