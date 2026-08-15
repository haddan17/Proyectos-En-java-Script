// Clase date facilita manejo de fechas video 31
const fechaactual = new Date();

document.write(fechaactual,'<br>');

let fecha = new Date();
document.write('Hoy es: ', fecha.getDate(),'<br>');
document.write('El mes es: ', fecha.getMonth()+1,'<br>');
document.write('El anio es: ', fecha.getFullYear(),'<br>');
document.write('La hora es: ', fecha.getHours(),':',
                               fecha.getMinutes(),':',
                               fecha.getSeconds(),'<br>');

