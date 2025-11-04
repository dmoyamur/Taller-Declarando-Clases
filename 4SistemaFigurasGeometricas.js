class Figura {
    constructor(color){
        this.color = color;
    }
    area(){
        this.area = 0
        console.log(`Esta figura de color ${this.color} no tiene área definida`)
    }
}

class Rectangulo extends Figura{
    constructor(color, base, altura){
        super(color);
        this.base = base;
        this.altura = altura;
    }
    area(){
        this.area = this.altura*this.base
        console.log(`El área del Rectángulo ${this.color} es ${this.area}`)
    }
}

class Circulo extends Figura{
    constructor(color, radio){
        super(color);
        this.radio = radio
    }
    area(){
        this.area = 3.1416*Math.sqrt(this.radio)
        console.log(`El área del Círculo ${this.color} es ${this.area}`)
    }
}

const figura1 = new Figura("Rojo")
const rectangulo1 = new Rectangulo("Azul",5,4);
const circulo1 = new Circulo("Verde",20)

figura1.area();
rectangulo1.area();
circulo1.area();