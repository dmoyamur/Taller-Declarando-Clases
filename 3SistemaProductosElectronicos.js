class Producto {
    constructor(nombre, precio, marca){
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    }
    descripcion(){
        console.log(`El computador ${this.nombre}, de marca ${this.marca}, cuesta ${this.precio}`)
    }
}

class Telefono extends Producto{
    constructor(nombre, precio, marca, almacenamiento, ram){
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram
    }
    descripcion(){
        console.log(`El teléfono ${this.nombre}, de marca ${this.marca}, tiene un almacenamiento de ${this.almacenamiento} GB, una capacidad de ${this.ram} de RAM y cuesta ${this.precio}`)
    }
}

class Laptop extends Producto{
    constructor(nombre, precio, marca, procesador, pulgadas){
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    }
    descripcion(){
        console.log(`El portátil ${this.nombre}, de marca ${this.marca}, tiene un procesador de ${this.procesador}, una pantalla de ${this.pulgadas}" y cuesta ${this.precio}`)
    }
}

const producto1 = new Producto ("Equipo Escritorio", 2700000, "HP");
const telefono1 = new Telefono ("Edge 50 Fusion", 900000, "Motorola", 256, 512);
const laptop1 = new Laptop ("IdeaPad", 2300000, "Lenovo", "IntelCore I5", 17);

producto1.descripcion();
telefono1.descripcion();
laptop1.descripcion();