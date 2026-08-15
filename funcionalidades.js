// Funcionalidades break y continue - video 25

/*for(let f = 0; f < 10; f++){
    document.write(f, "<br>");

    if(f == 3){
        document.write("Se detuvo la ejecucion en el numero 3 <br>");
        break;
    }
}*/

let palabra = 'JavaScript';
resultado ='';

for(let f in palabra){
    if(palabra[f] == 'a'){
        continue;
    }else{
        resultado += palabra[f];
    }
}
document.write(resultado);