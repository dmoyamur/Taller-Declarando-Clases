class Animal{
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }
    emitirSonido(){
        console.log(`${this.nombre}, tiene ${this.edad} años y emite un sonido`)
    }
}

class Perro extends Animal{
    constructor(nombre, edad){
        super(nombre,edad)
    }
    emitirSonido(){
        console.log(`El perro ${this.nombre}, tiene ${this.edad} años, ladra, hace Guau Guau`)
    }
}

class Gato extends Animal{
    constructor(nombre, edad){
        super(nombre, edad);
    }
    emitirSonido(){
        console.log(`El gato ${this.nombre}, tiene ${this.edad} años, maulla y hace Miau Miau`)
    }
}

const perro1 = new Perro("Toby",3);
const gato1 = new Gato("Zeus",5);

perro1.emitirSonido();
gato1.emitirSonido();