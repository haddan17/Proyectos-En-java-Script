let nombre, edad;
nombre = prompt('Ingrese su nombre... ');
edad = prompt('Ingrese su edad...');
edad = parseInt(edad);//Lo que se va a ingresar se entiende como numero entero 

    if (edad >= 18) {
        document.write('Bienvenido!','<br>', nombre);
        
    }else{
       if (edad < 18) {
        document.write(nombre, ' Eres menor de edad')
        
       }else{
        document.write('No haz ingresado ningun dato');
       }
    }