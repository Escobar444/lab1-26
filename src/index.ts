class usuario {
nombre: string;
apellido: string;
telefono: number;
correo: string;
private edad:number;

constructor(nombre:string,apellido:string,telefono:number,correo:string,edad:number){
    this.nombre=nombre
    this.apellido=apellido
    this.telefono=telefono
    this.correo=correo
    this.edad=edad
}

}

let L = new usuario('isaac','escobar',909090,'hola@gmail.com',20)
console.log(L)

/*Codifique un Ejercicio donde se evalué el precio a pagar por un producto, los
atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar un
parámetro descuento que seria un porcentaje, el parámetro se debe de enviar en la
función no debe de inicializarse con el objeto. El método que cree debe de mostrar el
siguiente mensaje:
****Cantidad de producto: cantidad*****
****Precio: $Precio******
****Descuento: $descuento****
****Iva: $iva****
****Total a pagar*******/
class producto {
    nombre:string;
    precio: number;
    descuento: number;
    cantidad:number;
constructor(nombre:string,precio:number,descuento:number,cantidad:number){
    this.nombre=nombre
    this.precio=precio
    this.descuento=descuento
    this.cantidad=cantidad
}

}
let T = new producto('camisa',100,0.15,2)
console.log(T)


//////////////////////

class persona {
    nombre:string;
    fechaNacimiento: number;
constructor(nombre:string,fechaNacimiento:number){
    this.nombre=nombre
    this.fechaNacimiento=fechaNacimiento
}
calcularEdad():void{
    if (this.fechaNacimiento >= 0 && this.fechaNacimiento <= 2) {
        console.log('bebe') 
    } else if (this.fechaNacimiento > 2 && this.fechaNacimiento <= 10) {
        console.log('niño/niña')
    } else if (this.fechaNacimiento > 10 && this.fechaNacimiento <= 14) {
        console.log('pre adolescente')
    } else if (this.fechaNacimiento > 14 && this.fechaNacimiento <= 17) {
        console.log('adolescente')
    } else if (this.fechaNacimiento >= 18 && this.fechaNacimiento <= 30) {
        console.log('joven')
    } else if (this.fechaNacimiento > 30 && this.fechaNacimiento <= 50) {
        console.log('adulto')
    } else if (this.fechaNacimiento > 50) {
        console.log('adulto mayor')
    }
}
}

let p = new persona('isaac',20)
p.calcularEdad()