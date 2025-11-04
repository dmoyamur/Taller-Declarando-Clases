console.log ("\n Ejercicio 2: Sistema de empleados")
class Empleado{
    constructor (nombre, edad, salarioBase){
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    };
    calcularSalario(){
        console.log(`El salario base es $ ${this.salarioBase}`)
    };
};

class Gerente extends Empleado{
    constructor(nombre, edad, salarioBase, bonificacion){
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
        this.salariogerente = this.salarioBase + this.bonificacion
    };
    calcularSalario(){
        console.log(`El salario del gerente es $ ${this.salariogerente}`);
    };
};

class Desarrollador extends Empleado{
    constructor(nombre, edad, salarioBase, lenguaje){
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
    };
};

const gerente1 = new Gerente ("Andres", 30, 2000000, 800000)
gerente1.calcularSalario();
const desarrollador1 = new Desarrollador("María", 25, 1400000, "Java");
desarrollador1.calcularSalario();