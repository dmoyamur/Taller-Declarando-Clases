console.log ("Ejercicio 1: Sistema Básico de Vehículos ")
class Vehiculo {
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    };
    obtenerDetalles(){
        console.log(`La marca del vehículo es ${this.marca}, el modelo es ${this.modelo} y el año es ${this.año}`)
    }
}

class Coche extends Vehiculo{
    constructor(marca, modelo, año, puertas){
        super(marca, modelo, año)
        this.puertas = puertas
    }
    obtenerDetallesCoche(){
        console.log(`La marca del vehículo es ${this.marca}, el modelo es ${this.modelo} y el año es ${this.año} y tiene ${this.puertas} puertas`)
    }
}

const coche1 = new Coche("Chevrolet", 2024, 2025, 4);
coche1.obtenerDetallesCoche();

class Moto extends Vehiculo{
    constructor(marca, modelo, año, cilindrada){
        super(marca, modelo, año)
        this.cilindrada = cilindrada
    }
    obtenerDetallesMoto(){
        console.log(`La marca del vehículo es ${this.marca}, el modelo es ${this.modelo} y el año es ${this.año} y tiene ${this.cilindrada} de cilindrada`)
    }
}

const moto1 = new Moto("AKT", 2014, 2015, 250);
moto1.obtenerDetallesMoto();

