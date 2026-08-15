/* VIDEO 20
let valor;
valor = parseInt(prompt('Ingrese el valor entre 1 y 3: '));


switch (valor) {
    case 1:
        document.write('Ingreso uno');
        break;
    
    case 2:
        document.write('Ingreso dos');
        break;

    case 3:
        document.write('Ingreso tres');
        break;

    default:
        document.write("Ingreso un numero incorrecto");
        break;
}*/

let color
color = prompt('INGRESE UN COLOR: ROJO/VERDE/AZUL');

switch (color) {
    case 'rojo':
        document.write('El color es rojo');
        
        break;

    case 'verde':
        document.write('El color es verde');
        
        break;

    case 'azul':
        document.write('El color es azul');
        
        break;

    default:
        document.write("No ingreso un color");
        break;
}