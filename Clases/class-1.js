// Clases en JavaScript video numero 30
class Persona{ //Declaramos la clase primero
    nombre = 'Homero'; //Atributos
    apellido = 'Simpson';
    direccion = 'Calle Falsa 123';
    telefono = '555-5555';
    email = 'Valenciahaddan@gmail.com';

    // Metodos son usados por el objeto (acciones del objeto)
    trabajar(){
        return 'Trabajando...';
        
    }

    estudiar(){
        return 'Estudiando...';

    }

}

// crear un objeto para una clase
const homero = new Persona();// Instancia de la clase (crear un objero)
const bart = new Persona();
const lenny = new Persona();
document.write(homero.nombre+' '+ homero.apellido,'<br>'); // Acceder a los atributos
document.write(homero.trabajar(),'<br>'); // Acceder a los metodos
document.write('<br>'); 
document.write('<br>'); 
document.write('<br>'); 
document.write('Bart',' ', bart.apellido,'<br>'); // Acceder a los atributos
document.write('Esta: ', bart.estudiar());
document.write('<br>'); 
document.write('<br>'); 
document.write('<br>'); 
document.write('Lenny',' ', lenny.trabajar,'<br>'); // Acceder a los atributos