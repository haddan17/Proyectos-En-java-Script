class Animales{
    constructor(nombre, peso, edad){
        this.nombre = nombre;
        this.peso = peso;
        this.edad= edad;

    }
    informacion(){
        return `${this.nombre}-${this.peso}kg-${this.edad}años`;

    }
}
class Perro extends Animales{
    constructor(nombre, peso, edad, raza){
        super(nombre, peso, edad);
        this.raza = raza;

    }

    informacion(){
        return `${this.nombre}-${this.peso}kg-${this.edad}años -${this.raza}`;


    }
}
class Gato extends Animales{
    constructor(nombre, peso, edad, sexo){
        super(nombre, peso, edad);
        this.sexo = sexo;
    }
    informacion(){
        return `${this.nombre}-${this.peso}kg-${this.edad}años -${this.sexo}`;


    }
}
class Conejo extends Animales{
    constructor(nombre, peso, edad, color){
        super(nombre, peso, edad);
        this.color = color;
    }
    informacion(){
        return `${this.nombre}-${this.peso}kg-${this.edad}años -${this.color}`;


    }
}
let perro1 = new Perro('Said',12,3, 'Pastor Aleman');
let gato1 = new Gato('Michi',5,2,'Macho');
let conejo1 = new Conejo('Bunny',3,1,'Marron');
let animales = [perro1, gato1, conejo1];

function MostrarAnimales(){
    let lista = document.getElementById('listaAnimales');
    
    for(let animal of animales){
        let item = document.createElement('li');
        item.innerText = animal.informacion();
        lista.appendChild(item);
    }
}
//Video 55