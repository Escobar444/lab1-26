"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class usuario {
    constructor(nombre, apellido, telefono, correo, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.edad = edad;
    }
}
let L = new usuario('isaac', 'escobar', 909090, 'hola@gmail.com', 20);
console.log(L);
/////
class producto {
    constructor(nombre, precio, descuento, cantidad) {
        this.des = 0.5;
        this.porc = 1;
        this.nombre = nombre;
        this.precio = precio;
        this.descuento = descuento;
        this.cantidad = cantidad;
    }
}
/*Codifique un Ejercicio en el cual se pueda verificar la edad de una persona
utilizando solamente la fecha de nacimiento, y calcular su estado por medio de la
edad, si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre
adolescente, mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de
30 a 50 = adulto, de 50 en adelante = adulto mayor.
 */
class persona {
    constructor(nombre, fechaNacimiento) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }
    calcularEdad() {
        if (this.fechaNacimiento >= 0 && this.fechaNacimiento <= 2) {
            console.log('bebe');
        }
        else if (this.fechaNacimiento > 2 && this.fechaNacimiento <= 10) {
            console.log('niño/niña');
        }
        else if (this.fechaNacimiento > 10 && this.fechaNacimiento <= 14) {
            console.log('pre adolescente');
        }
        else if (this.fechaNacimiento > 14 && this.fechaNacimiento <= 17) {
            console.log('adolescente');
        }
        else if (this.fechaNacimiento >= 18 && this.fechaNacimiento <= 30) {
            console.log('joven');
        }
        else if (this.fechaNacimiento > 30 && this.fechaNacimiento <= 50) {
            console.log('adulto');
        }
        else if (this.fechaNacimiento > 50) {
            console.log('adulto mayor');
        }
    }
}
let p = new persona('isaac', 20);
p.calcularEdad();
//# sourceMappingURL=index.js.map