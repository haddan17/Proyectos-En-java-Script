//VIDEO 22 - BUCLE DO WHILE
//El bucle do while se ejecuta al menos una vez, y luego evalua la condicion
/*let valor; 


do {
    valor = parseInt(prompt('Ingrese valor 1 para salir: '));
    document.write('El valor ingresado es: ', valor , '<br>' );

} while (valor != 1);
document.write('FIN DEL BUCLE'); */

let usuario, clave, control;

control = 0;
usuario = prompt('Ingrese usuario: ');
clave = prompt('Ingrese su clave: ');

do {
    if (clave != 'MIacceso33%'){
    clave = prompt('Clave incorrecta\n',
                    'Intente de nuevo');
                    control = 0;
    }else{
        control = 1;
    }
    
} while (control != 1);
document.write('ACCESO CORRECTO!');