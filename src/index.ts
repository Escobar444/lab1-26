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

//////////////////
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
CalcularTotal():void{
    let descuentoAplicado = this.precio * this.descuento;
    let precioConDescuento = this.precio - descuentoAplicado;
    let iva = precioConDescuento * 0.16;
    let total = precioConDescuento + iva;
    console.log(`****Cantidad de producto: ${this.cantidad}*****`);
    console.log(`****Precio: $${this.precio}******`);
    console.log(`****Descuento: $${descuentoAplicado}****`);
    console.log(`****Iva: $${iva}****`);
    console.log(`****Total a pagar: $${total}*********`);
}

}
let T = new producto('camisa',100,0.15,2)
console.log(T.CalcularTotal())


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